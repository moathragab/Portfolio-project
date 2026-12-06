import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';
import { Tilt3dDirective } from '../../shared/directives/tilt-3d.directive';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, Tilt3dDirective, ScrollRevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  private readonly data = inject(PortfolioDataService);

  protected readonly selectedCategory = signal<string>('الكل');

  protected readonly categories = computed(() => {
    const unique = new Set(this.data.projects().map(p => p.category));
    return ['الكل', ...unique];
  });

  protected readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    const list = this.data.projects();
    return cat === 'الكل' ? list : list.filter(p => p.category === cat);
  });

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }
}