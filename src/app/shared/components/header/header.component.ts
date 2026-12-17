import { Component, signal } from '@angular/core';
import { MOCK_HEADER_USER } from '../../mocks/header-user.mock';
import { HeaderActionsComponent } from './header-actions/header-actions.component';
import { HeaderBrandComponent } from './header-brand/header-brand.component';
import { HeaderSearchComponent } from './header-search/header-search.component';
import { HeaderUserProfileComponent } from './header-user-profile/header-user-profile.component';

@Component({
  selector: 'app-header',
  imports: [
    HeaderBrandComponent,
    HeaderSearchComponent,
    HeaderActionsComponent,
    HeaderUserProfileComponent,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly currentUser = MOCK_HEADER_USER;
  protected readonly searchQuery = '';
  protected readonly darkTheme = signal(true);
  protected readonly profileMenuOpen = signal(false);

  protected toggleTheme(): void {
    this.darkTheme.update((isDark) => !isDark);
  }

  protected toggleProfileMenu(): void {
    this.profileMenuOpen.update((isOpen) => !isOpen);
  }
}
