import { Component } from "@angular/core";

@Component({
    selector: 'app-footer',
    standalone: true,
    template: `
    <footer class="mainFooter">
    <section>
      <h4 class="centerElement">Mentions légales</h4>
      <h4 class="centerElement">Alan DOMINGUEZ © 2025</h4>
      <h4 class="centerElement">Tous droits réservés</h4>
      <a href="https://www.linkedin.com/in/alan-dominguez-dev/">
        <img class="linkedInImage" src="LinkedInImage.png" alt="Image LinkedIn"/>
      </a>
      <a href="https://github.com/alandominguez6897-sketch">
        <img class="gitHubImage" src="GitHubImage.png" alt="Image GitHub"/>
      </a>
    </section>
</footer>`
})

export class FooterComponent {

}