import { Directive, ElementRef, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[appTilt3d]',
  standalone: true,
  host: {
    '(mousemove)': 'onMouseMove($event)',
    '(mouseleave)': 'onMouseLeave()'
  }
})
export class Tilt3dDirective {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  readonly maxTilt = input<number>(10);

  onMouseMove(event: MouseEvent): void {
    const element = this.el.nativeElement;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * (this.maxTilt() * 2);
    const rotateX = ((0.5 - y / rect.height)) * (this.maxTilt() * 2);

    this.renderer.setStyle(element, 'transition', 'transform 0.1s ease-out');
    this.renderer.setStyle(
      element,
      'transform',
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    );
  }

  onMouseLeave(): void {
    const element = this.el.nativeElement;
    this.renderer.setStyle(element, 'transition', 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)');
    this.renderer.setStyle(element, 'transform', 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  }
}