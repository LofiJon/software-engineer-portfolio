import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CheckGridComponent } from './components/check-grid/check-grid.component';
import { TranslationService } from './components/services/translation.service';
import { ENV } from './env';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CheckGridComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.component.html'
})
export class AppComponent {
  protected readonly lang = inject(TranslationService);
  protected readonly env = ENV;
  protected readonly menuOpen = signal(false);
  protected readonly links = computed(() => {
    const nav = this.lang.t().nav;
    return [
      { href: '#projects', label: nav.projects },
      { href: '#work', label: nav.work },
      { href: '#about', label: nav.about },
      { href: '#contact', label: nav.contact }
    ];
  });
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  // Static SEO/social tags live in index.html; only the language-dependent ones change here
  private readonly syncMetaTags = effect(() => {
    const { title, description } = this.lang.t().meta;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
  });
}
