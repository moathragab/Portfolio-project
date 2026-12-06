import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioDataService } from './core/services/portfolio-data.service';
import { ThemeService } from '../app/core/services/theme.service';
import { StarfieldCanvasComponent } from '../app/shared/components/starfield-canvas/starfield-canvas';
import { NavbarComponent } from '../app/features/navbar/navbar';
import { HeroComponent } from '../app/features/hero/hero';
import { SkillsComponent } from '../app/features/skills/skills';
import { ProjectsComponent } from '../app/features/projects/projects';
import { ContactComponent } from '../app/features/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    StarfieldCanvasComponent,
    NavbarComponent,
    HeroComponent,
    SkillsComponent,
    ProjectsComponent,
    ContactComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  protected readonly data = inject(PortfolioDataService);
  protected readonly themeService = inject(ThemeService);
  protected readonly currentYear = new Date().getFullYear();
}