import { Routes } from '@angular/router';
import { PageAccueil } from './pages/page-accueil/page-accueil';
import { PageCv } from './pages/page-cv/page-cv';
import { PageProjets } from './pages/page-projets/page-projets';
import { PageDemonstrations } from './pages/page-demonstrations/page-demonstrations';
import { PageContact } from './pages/page-contact/page-contact';

export const routes: Routes = [
    {path: "page-accueil", component: PageAccueil},
    {path: "page-cv", component: PageCv},
    {path: "page-projets", component: PageProjets},
    {path: "page-demonstrations", component: PageDemonstrations},
    {path: "page-contact", component: PageContact},
];