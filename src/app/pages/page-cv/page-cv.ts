import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-page-cv',
  imports: [],
  templateUrl: './page-cv.html',
  styleUrl: './page-cv.css'
})
export class PageCv {
  cvUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    const cacheBustedUrl = `CVAlanDominguez.pdf?v=${Date.now()}`;
    this.cvUrl = this.sanitizer.bypassSecurityTrustResourceUrl(cacheBustedUrl);
  }
}
