import { Component, HostListener } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../Services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  // ✅ AGREGA ESTAS PROPIEDADES
  isNavbarOpen = false;
  isDropdownOpen = false;
  isAdminDropdownOpen = false;
  isUserDropdownOpen = false;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  // ✅ AGREGA ESTOS MÉTODOS
  toggleNavbar(): void {
    this.isNavbarOpen = !this.isNavbarOpen;
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  toggleAdminDropdown(): void {
    this.isAdminDropdownOpen = !this.isAdminDropdownOpen;
    // Cierra otros dropdowns al abrir este
    if (this.isAdminDropdownOpen) {
      this.isUserDropdownOpen = false;
    }
  }

  toggleUserDropdown(): void {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
    // Cierra otros dropdowns al abrir este
    if (this.isUserDropdownOpen) {
      this.isAdminDropdownOpen = false;
    }
  }

  logout(): void {
    // Cierra todos los dropdowns al hacer logout
    this.isDropdownOpen = false;
    this.isAdminDropdownOpen = false;
    this.isUserDropdownOpen = false;
    this.isNavbarOpen = false;
    
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // ✅ Maneja clics fuera de los dropdowns para cerrarlos
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    
    // Cierra dropdowns si se hace clic fuera de ellos
    if (!target.closest('.dropdown')) {
      this.isDropdownOpen = false;
      this.isAdminDropdownOpen = false;
      this.isUserDropdownOpen = false;
    }
    
    // Cierra navbar si se hace clic fuera (en móvil)
    if (!target.closest('.navbar') && !target.closest('.navbar-toggler')) {
      this.isNavbarOpen = false;
    }
  }
}