import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { 
  LucideAngularModule, 
  Search, 
  Bell, 
  Moon, 
  Sun 
} from 'lucide-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, CommonModule, LucideAngularModule],
  template: `
    <div class="app-layout" [class.authenticated]="authService.isLoggedIn()">
      <app-sidebar *ngIf="authService.isLoggedIn()"></app-sidebar>
      
      <div class="main-content">
        <header *ngIf="authService.isLoggedIn()" class="top-header animate-fade-in">
          <div class="search-bar">
            <lucide-icon [name]="SearchIcon"></lucide-icon>
            <input type="text" placeholder="Rechercher un patient, un RDV...">
          </div>
          <div class="header-actions">
            <button class="action-btn">
              <lucide-icon [name]="BellIcon"></lucide-icon>
              <span class="dot"></span>
            </button>
            <button class="action-btn" (click)="toggleTheme()">
              <lucide-icon [name]="isDarkMode ? SunIcon : MoonIcon"></lucide-icon>
            </button>
          </div>
        </header>

        <main [class.p-top]="!authService.isLoggedIn()">
          <router-outlet></router-outlet>
        </main>
        
        <footer class="app-footer">
          &copy; 2026 MedFlow - Système de Gestion Médicale
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      min-height: 100vh;
      transition: all 0.4s ease;
    }

    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      transition: all 0.4s ease;
      margin-left: 0;
    }

    .authenticated .main-content {
      margin-left: var(--sidebar-width);
      padding-left: 20px;
    }

    .top-header {
      padding: 25px 40px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: sticky;
      top: 0;
      z-index: 900;
      background: rgba(248, 250, 252, 0.8);
      backdrop-filter: blur(10px);
    }

    .search-bar {
      position: relative;
      width: 400px;
    }

    .search-bar i {
      position: absolute;
      left: 15px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
    }

    .search-bar input {
      padding-left: 45px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
    }

    .header-actions {
      display: flex;
      gap: 15px;
    }

    .action-btn {
      width: 45px;
      height: 45px;
      border-radius: 14px;
      border: 1px solid var(--glass-border);
      background: white;
      color: var(--text-main);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      transition: all 0.3s;
    }

    .action-btn:hover {
      background: var(--primary);
      color: white;
      transform: translateY(-2px);
    }

    .dot {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 8px;
      height: 8px;
      background: var(--secondary);
      border-radius: 50%;
      border: 2px solid white;
    }

    main {
      flex: 1;
      padding: 20px;
    }

    .p-top {
      padding-top: 60px;
    }

    .app-footer {
      text-align: center;
      padding: 40px;
      color: var(--text-muted);
      font-size: 0.85rem;
      font-weight: 500;
    }
  `]
})
export class AppComponent {
  title = 'MedFlow';
  isDarkMode = false;

  readonly SearchIcon = Search;
  readonly BellIcon = Bell;
  readonly MoonIcon = Moon;
  readonly SunIcon = Sun;

  constructor(public authService: AuthService) { }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    document.body.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
  }
}
