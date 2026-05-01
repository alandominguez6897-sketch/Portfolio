import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
    selector: 'app-header',
    standalone: true,
    template: `
    <header class="mainHeader">
    <section>
      <h4 class="smallSideMargin mainHeaderLabel">Alan Dominguez</h4>
      <button
        class="hamburgerButton"
        (click)="toggleMobileMenu()"
        [attr.aria-expanded]="isMobileMenuOpen"
        aria-label="Ouvrir ou fermer le menu"
      >
        <span aria-hidden="true">MENU</span>
      </button>
      <nav class="mainNavigation" [class.mobileOpen]="isMobileMenuOpen">
        <button class="accueilButtonPlacementHeader" (click)="OnAccueilPressed()">ACCUEIL</button>
        <button class="projetsButtonPlacementHeader" (click)="OnProjetsPressed()">PROJETS</button>
        <button class="demoButtonPlacementHeader" (click)="OnDemoPressed()">DEMONSTRATIONS</button>
        <button class="contactButtonPlacementHeader" (click)="OnContactPressed()">CONTACT</button>
      </nav>
    </section>
  </header>
  `,
})

export class HeaderComponent {
    isMobileMenuOpen = false;

    public constructor(private router : Router) {};

    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    closeMobileMenu() {
      this.isMobileMenuOpen = false;
    }

    OnAccueilPressed() {
      this.closeMobileMenu();
      this.router.navigate(['page-accueil']);
    }

    OnProjetsPressed() {
      this.closeMobileMenu();
      this.router.navigate(['page-projets']);
    }

    OnContactPressed() {
      this.closeMobileMenu();
      this.router.navigate(['page-contact']);
    }

    OnDemoPressed() {
      this.closeMobileMenu();
      this.router.navigate(['page-demonstrations']);
    }
}