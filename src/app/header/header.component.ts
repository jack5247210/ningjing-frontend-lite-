import { Component, OnInit, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { OilService } from '../oil.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  userName = '';
  isAdmin = false;
  isScrolled = false;
  mobileMenuOpen = false;

  constructor(
    private router: Router,
    private oilService: OilService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.checkLoginStatus();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.checkLoginStatus();
        this.mobileMenuOpen = false;
      });

    window.addEventListener('storage', () => this.checkLoginStatus());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 20;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  checkLoginStatus(): void {
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const adminFlag = localStorage.getItem('isAdmin');
    this.isLoggedIn = !!(token && userId);
    this.isAdmin = adminFlag === 'true';
    this.userName = localStorage.getItem('userName') || '會員';
    this.oilService.refreshCart();
  }

  logout(): void {
    // Clear user-specific cart BEFORE removing userId from localStorage
    this.oilService.clearCart();
    this.authService.clearSession();

    this.isLoggedIn = false;
    this.isAdmin = false;
    this.userName = '';
    this.mobileMenuOpen = false;

    this.oilService.refreshCart();
    this.router.navigateByUrl('/login');
  }
}
