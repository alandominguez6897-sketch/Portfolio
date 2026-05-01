import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-page-accueil',
  imports: [FormsModule],
  templateUrl: './page-accueil.html',
  styleUrls: ['./page-accueil.css']
})

export class PageAccueil {

  public constructor(private router : Router) {};

  OnCVPressed() {
    this.router.navigate(['page-cv']);
  }
}