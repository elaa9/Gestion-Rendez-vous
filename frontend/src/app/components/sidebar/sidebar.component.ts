import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarDays,
  LogOut,
  Menu,
  X,
  LucideAngularModule,
  HeartPulse
} from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    LucideAngularModule
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  isCollapsed = false;

  readonly LayoutDashboard = LayoutDashboard;
  readonly Users = Users;
  readonly UserRound = UserRound;
  readonly CalendarDays = CalendarDays;
  readonly LogOut = LogOut;
  readonly HeartPulse = HeartPulse;
  readonly Menu = Menu;
  readonly X = X;

  constructor(public authService: AuthService) { }

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
    document.documentElement.style.setProperty('--sidebar-width', this.isCollapsed ? '85px' : '280px');
  }

  onLogout() {
    this.authService.logout();
  }
}
