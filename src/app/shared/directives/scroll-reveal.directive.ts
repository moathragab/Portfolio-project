import {
  DestroyRef,
  Directive,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  Renderer2,
  inject,
  input
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true
})
export class ScrollRevealDirective implements OnInit {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  readonly revealDelay = input<number>(0);

  ngOnInit(): void {
    const element = this.el.nativeElement;
    this.renderer.addClass(element, 'reveal-item');

    if (this.revealDelay() > 0) {
      this.renderer.setStyle(element, 'transition-delay', `${this.revealDelay()}ms`);
    }

    if (!isPlatformBrowser(this.platformId)) {
      this.renderer.addClass(element, 'is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(element, 'is-visible');
            observer.unobserve(element);
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(element);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}