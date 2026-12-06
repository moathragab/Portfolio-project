import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  PLATFORM_ID,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { Tilt3dDirective } from '../../shared/directives/tilt-3d.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [Tilt3dDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent implements OnInit {
  protected readonly data = inject(PortfolioDataService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly typedRole = signal('');

  ngOnInit(): void {
    const roles = this.data.personalInfo().roles;
    if (!roles.length) return;

    if (!isPlatformBrowser(this.platformId)) {
      this.typedRole.set(roles[0]);
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const timer = setInterval(() => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        this.typedRole.set(current.slice(0, charIndex));
        if (charIndex === current.length) deleting = true;
      } else {
        charIndex--;
        this.typedRole.set(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
    }, 95);

    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
}