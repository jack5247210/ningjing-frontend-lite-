import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';
import { OilService } from '../oil.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent {
  constructor(
    private router: Router,
    private authService: AuthService,
    private oilService: OilService
  ) {}

  logout(): void {
    this.oilService.clearCart();
    this.authService.clearSession();
    this.oilService.refreshCart();
    this.router.navigateByUrl('/login');
  }
}
