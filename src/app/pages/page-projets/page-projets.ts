import { Component } from '@angular/core';

@Component({
  selector: 'app-page-projets',
  imports: [],
  templateUrl: './page-projets.html',
  styleUrl: './page-projets.css'
})

export class PageProjets {
  projectList : [string, string, [string?, string?, string?, string?, string?], string, string, string, string, string][] = [
    [
      "Gleam (non terminé)",
      "Un jeu de survie dans un monde rempli de brouillard. Les joueurs doivent s'aider ou s'entretuer pour survivre et faire face aux créatures que réserve l'environnement autour d'eux.",
      ["GleamScreenshot.svg?v=20260501"],
      "29/10/2024 - 10/11/2024 | 11/2025 - Aujourd'hui",
      "Roblox Studio (lua, luau)",
      "Alpha",
      "1 développeur/constructeur (moi)",
      "https://www.roblox.com/games/93631615124286/Gleam",
    ],
    [
      "KaraKick",
      "Un projet fictif pédagogique qui consiste en la création d'une entreprise qui s'appelle KaraKick qui vend des instrumentales de musiques existantes.",
      ["LogoKaraKick.svg", "KaraKick.png"],
      "05/03/2026 - 02/05/2026",
      "HTML, CSS, PHP, MySQL, Visual Studio Code, Laragon, phpMyAdmin, Figma, Affinity, Notion",
      "Complété",
      "1 créateur (moi)",
      "https://github.com/alandominguez6897-sketch/Site-KaraKick",
    ],
  ];

  requetesList : [string, string, string, [string?, string?, string?, string?, string?], string, string, string, string, string][] = [
    [
      "Merge Cubes (from Blockate) (non terminé)",
      "Recréation d'un jeu créé sur 'Blockate' (jeu Roblox qui permet de créer des mini-jeux très basiques).",
      "Un jeu dans lequel les joueurs fusionnent des cubes pour en créer d'autres, ils peuvent ensuite les vendre et améliorer la machine qui fait apparaître les cubes.",
      ["MergeCubesScreenshot.png", "MergeCubesScreenshot2.png"],
      "05/02/2023 - 06/04/2024 (en pause)",
      "Roblox Studio (lua, luau)",
      "Beta",
      "1 développeur/constructeur (moi)",
      "https://www.roblox.com/games/12392986168/Merge-Cubes-from-Blockate",
    ],
  ];

  contributionsList : [string, string, string, string, [string?, string?, string?, string?], string, string, string][] = [
    [
      "Citadel",
      "Lolovolin (proche)",
      "Programmation d'animations d'objets et création d'animations de personnages 3D.",
      "Recréation d'un monument du jeu-vidéo Half-Life 2 créé par ValVe.",
      ["CitadelScreenshot.png", "CitadelScreenshot2.png", "CitadelScreenshot3.png", "CitadelScreenshot4.png"],
      "03/04/2022 - 10/04/2022",
      "Roblox Studio (lua, luau)",
      "https://www.roblox.com/games/9272302732/Citadel",
    ],
  ];
}