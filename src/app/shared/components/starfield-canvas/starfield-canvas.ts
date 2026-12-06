import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  ViewChild,
  inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

@Component({
  selector: 'app-starfield-canvas',
  standalone: true,
  templateUrl: './starfield-canvas.html',
  styleUrl: './starfield-canvas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StarfieldCanvasComponent implements AfterViewInit {
  @ViewChild('bgCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly ngZone = inject(NgZone);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  private rafId = 0;
  private particles: Particle[] = [];
  private mouse = { x: -9999, y: -9999 };

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.ngZone.runOutsideAngular(() => {
      const canvas = this.canvasRef.nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        this.initParticles(canvas.width, canvas.height);
      };

      const onMouseMove = (e: MouseEvent) => {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      };

      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', onMouseMove);

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.drawParticles(ctx, canvas.width, canvas.height);
        this.rafId = requestAnimationFrame(render);
      };
      render();

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(this.rafId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMouseMove);
      });
    });
  }

  private initParticles(width: number, height: number): void {
    const count = Math.min(75, Math.floor((width * height) / 18000));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() * 2 + 1
    }));
  }

  private drawParticles(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(99, 102, 241, 0.55)';
      ctx.fill();

      // ربط النقاط القريبة من بعضها ومن مؤشر الماوس
      for (let j = i + 1; j < this.particles.length; j++) {
        const q = this.particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(6, 182, 212, ${(1 - dist / 130) * 0.18})`;
          ctx.stroke();
        }
      }

      const mouseDist = Math.hypot(p.x - this.mouse.x, p.y - this.mouse.y);
      if (mouseDist < 160) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(this.mouse.x, this.mouse.y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - mouseDist / 160) * 0.35})`;
        ctx.stroke();
      }
    }
  }
}