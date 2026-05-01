import { Component } from '@angular/core';

@Component({
  selector: 'app-page-demonstrations',
  imports: [],
  templateUrl: './page-demonstrations.html',
  styleUrl: './page-demonstrations.css'
})

export class PageDemonstrations {

  draggables : string[] = [];
  discoveredColors : string[] = [];
  randomColors : [string, number, number, string?][] = [["#E96A4E", 16, 30, "lightred"], ["lightblue", 16, 30], ["lightgreen", 16, 30], ["lightyellow", 16, 30], ["coral", 8, 10], ["orange", 4, 3], ["#9B828A", 1, 1, "lightpurple"]];
  upgradeColors : [string, number, number, string?][] = [["aliceblue", 4, 8], ["antiquewhite", 8, 25], ["aqua", 48, 175], ["aquamarine", 199, 1500], ["royalblue", 600, 5125], ["darkblue", 1536, 14500], ["crimson", 2555, 25000], ["cyan", 300, 2222], ["darkgoldenrod", 10000, 125000], ["snow", 500, 4000], ["purple", 64, 350], ["black", 128, 800], ["lightgrey", 135, 860], ["azure", 7, 13], ["beige", 20, 95], ["brown", 64, 375], ["red", 32, 100], ["chartreuse", 37333, 500000], ["blue", 32, 100], ["green", 32, 100], ["yellow", 32, 100]]
  gotColors : string[] = [];
  
  BASE_RANDOMCOLORTEXT_FRONT = "ACHETER COULEUR (PRIX : ";
  BASE_RANDOMCOLORTEXT_BACK = ")";

  BASE_CHOOSENCOLORTEXT_FRONT = " est apparu (1 in ";
  BASE_CHOOSENCOLORTEXT_BACK = ")";

  BASE_COLORPARAGRAPH_FRONT = " a été choisie, elle est maintenant trouvable (1 in ";
  BASE_COLORPARAGRAPH_BACK = ")";

  BASE_DISCOVEREDCOLORTEXT_FRONT = "Couleurs découvertes (";
  BASE_DISCOVEREDCOLORTEXT_BACK = ")";

  BASE_CASHLABEL = "Argent : ";

  PriceForRandomColor = 15;
  MultiplierForRandomColor = 1.5;

  offsetPosX = 0;
  offsetPosY = 0;

  ClientCash = 0;

  ObjectDragged = false;
  ObjectCanDrop = false;

  SpawnPressed = false;

  OriginalParent : HTMLElement | null = null;

  
  ngOnInit() {
    const RandomColorsList = document.getElementById("RandomColorsList") as HTMLElement;
    const DiscoveredColorLabel = document.getElementById("DiscoveredColorLabel") as HTMLElement;

    this.upgradeColors.forEach(color => {
      const span = document.createElement("span");

      span.style.color = color[0];

      if (color[3]) {
        span.innerText = color[3];
      } else {
        span.innerText = color[0];
      }

      RandomColorsList.appendChild(span);
      RandomColorsList.appendChild(document.createTextNode(", "));
    });

    DiscoveredColorLabel.innerText = `${this.BASE_DISCOVEREDCOLORTEXT_FRONT}${this.discoveredColors.length}/${this.upgradeColors.length + this.randomColors.length}${this.BASE_DISCOVEREDCOLORTEXT_BACK}`;
  }

  OnSellPressed() {
    const DropZone = document.getElementById("DropZone") as HTMLElement;
    const DropZoneRect = DropZone.getBoundingClientRect();

    console.log(this.draggables);

    this.draggables.forEach(id => {
      const FoundElement = document.getElementById(id) as HTMLElement | null;
      if (!FoundElement) return;

      console.log("found element");

      const rect = FoundElement.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const Inside = (
        centerX >= DropZoneRect.left &&
        centerX <= DropZoneRect.right &&
        centerY >= DropZoneRect.top &&
        centerY <= DropZoneRect.bottom
      )

      if (Inside) {
        console.log("inside drop zone");
        for (const color of this.randomColors) {
          const colorName = color[0];
          const colorValue = color[2];
          if (FoundElement.classList.contains(colorName)) {
            this.ClientCash = Math.round(this.ClientCash +(colorValue * 100) / 100);
            console.log(colorValue);
            break;
          }
        }
        
        FoundElement.remove()

        this.draggables = this.draggables.filter(d => d !== id);
      } else {
        console.log(Inside)
      };
    });

    console.log(this.draggables);
    
    const CashLabel = document.getElementById("CashLabel") as HTMLElement;

    CashLabel.innerText = `${this.BASE_CASHLABEL}${this.ClientCash}`;
  }

  OnSpawnPressed(event : MouseEvent) {
    if (this.SpawnPressed == false) {
      this.SpawnPressed = true;

      const SpawnButton = document.getElementById("SpawnButton") as HTMLElement;

      SpawnButton.style.backgroundColor = "linear-gradient(180deg, var(--accent-2), #eb3525ff)";

      let RandomId = ((Math.random() * 10000) * Math.random()).toString();

      while (this.draggables.includes(RandomId)) {
        RandomId = ((Math.random() * 10000) * Math.random()).toString();
      }

      this.draggables.push(RandomId);
      
      window.setTimeout(() => {
        const NewShape = document.getElementById(RandomId) as HTMLElement;

        let ChoosenColorTable: [string, number, number, string?] | null = null;

        this.randomColors.forEach(color => {
          if (Math.round(Math.random() * color[1]) == Math.round(color[1] / 2)) {
            ChoosenColorTable = color; return;
          }
        })

        if (ChoosenColorTable == null) {
          ChoosenColorTable = this.randomColors[this.randomColors.length - 1];
        }

        let ColorText : string = "";
        let Odds : number = ChoosenColorTable[1];

        if (ChoosenColorTable[3]) {
          ColorText = ChoosenColorTable[3];
        } else {
          ColorText = ChoosenColorTable[0];
        }

        const BlockSpawnedLabel = document.getElementById("BlockSpawnedLabel") as HTMLElement;
        const colorSpan = document.createElement("span");

        BlockSpawnedLabel.innerText = "";

        colorSpan.style.color = ChoosenColorTable[0];
        colorSpan.textContent = ColorText;

        BlockSpawnedLabel.appendChild(colorSpan);
        BlockSpawnedLabel.appendChild(document.createTextNode(`${this.BASE_CHOOSENCOLORTEXT_FRONT}${ChoosenColorTable[1]}${this.BASE_CHOOSENCOLORTEXT_BACK}`));

        NewShape.style.backgroundColor = ChoosenColorTable[0];
        
        NewShape.classList.add(ChoosenColorTable[0]);

        NewShape.id = RandomId;

        this.gotColors.push(ColorText);

        let AmountOfThisColor : number = 0;

        this.gotColors.forEach(ColorStringWithin => {
          if (ColorStringWithin == ColorText) {
            AmountOfThisColor = AmountOfThisColor + 1;
          }
        })

        const colorSpanSecond = colorSpan.cloneNode(true) as HTMLSpanElement;

        if (this.discoveredColors.includes(ColorText) == false) {
            this.discoveredColors.push(ColorText);

          window.setTimeout(() => {

          const NewElement = document.getElementById("NewListElement") as HTMLElement;
          const DiscoveredColorLabel = document.getElementById("DiscoveredColorLabel") as HTMLElement;

          NewElement.appendChild(colorSpanSecond);
          NewElement.appendChild(document.createTextNode(` (1 in ${Odds}) ; `));

          NewElement.id = `FedListElement`;

          DiscoveredColorLabel.innerText = `${this.BASE_DISCOVEREDCOLORTEXT_FRONT}${this.discoveredColors.length}/${this.upgradeColors.length + this.randomColors.length}${this.BASE_DISCOVEREDCOLORTEXT_BACK}`;
          }, 10)
        }

        window.setTimeout(() => {
          const TotalLabel = document.getElementById(`Total${ColorText}`) as HTMLElement;

          TotalLabel.innerText = `TOTAL OBTENU : ${AmountOfThisColor}`;
        }, 10);

      }, 10)

      window.setTimeout(() => {
        this.SpawnPressed = false;

        SpawnButton.style.background = "linear-gradient(180deg, var(--accent-2), #2563eb)";
      }, 500)
    }
  }

  OnDeleteAllPressed(event : MouseEvent) {
    this.draggables.forEach(id => {
      const FoundElement = document.getElementById(id) as HTMLElement | null;

      if (FoundElement) {
        FoundElement.remove();

        this.draggables = this.draggables.filter(draggable => draggable !== id);
      }
    })
  }

  OnRandomColorPressed() {
    if (this.ClientCash >= this.PriceForRandomColor && this.upgradeColors.length > 0) {
      this.ClientCash = Math.round((this.ClientCash - this.PriceForRandomColor) * 100) / 100;

      this.PriceForRandomColor = Math.round((this.PriceForRandomColor * this.MultiplierForRandomColor) * 100) / 100;


      const CashLabel = document.getElementById("CashLabel") as HTMLElement;

      CashLabel.innerText = `${this.BASE_CASHLABEL}${this.ClientCash}`;


      const BuyRandomColorButton = document.getElementById("BuyRandomColorButton") as HTMLElement;

      BuyRandomColorButton.innerText = `${this.BASE_RANDOMCOLORTEXT_FRONT}${this.PriceForRandomColor}${this.BASE_RANDOMCOLORTEXT_BACK}`;

      const RandomColorParagraph = document.getElementById("RandomColorParagraph") as HTMLElement;
      const span = document.createElement("span");

      RandomColorParagraph.innerText = "";

      let RandomChoosenColorTable = this.upgradeColors[Math.round(Math.random() * this.upgradeColors.length)];

      span.style.color = RandomChoosenColorTable[0]

      if (RandomChoosenColorTable[3]) {
        span.innerText = RandomChoosenColorTable[3];
      } else {
        span.innerText = RandomChoosenColorTable[0];
      }

      RandomColorParagraph.appendChild(span);
      RandomColorParagraph.appendChild(document.createTextNode(`${this.BASE_COLORPARAGRAPH_FRONT}${RandomChoosenColorTable[1]}${this.BASE_COLORPARAGRAPH_BACK}`));

      const InsertIndex = Math.max(0, this.randomColors.length - 1);

      this.randomColors.splice(InsertIndex, 0, [RandomChoosenColorTable[0], RandomChoosenColorTable[1], RandomChoosenColorTable[2], RandomChoosenColorTable[3]]);
      this.upgradeColors = this.upgradeColors.filter(color => color !== RandomChoosenColorTable);

      const RandomColorsList = document.getElementById("RandomColorsList") as HTMLElement;

      while (RandomColorsList.firstChild) {
        RandomColorsList.removeChild(RandomColorsList.firstChild);
      }

      console.log(this.upgradeColors);
      console.log(RandomColorsList.childNodes.length);
      console.log("snapshot: ", Array.from(RandomColorsList.childNodes).map(n => ({type: n.nodeType, text: n.textContent?.trim()})));
    
      this.upgradeColors.forEach(color => {
        const span = document.createElement("span");

        span.style.color = color[0];

        if (color[3]) {
          span.innerText = color[3];
        } else {
          span.innerText = color[0];
        }
        
        RandomColorsList.appendChild(span);
        RandomColorsList.appendChild(document.createTextNode(", "));
      });
    }
  }

  OnDragStart(event : MouseEvent) {
    if (this.ObjectDragged == true) {console.log("rejected"); return;};

    this.ObjectDragged = true;

    const target = event.target as HTMLElement;

    target.style.boxShadow = "0 6px 18px rgba(0.5,0.5,0.5,0.5)";
    target.style.transition = "box-shadow 200ms ease";
    target.style.opacity = "0.95";
    target.style.transform = "scale(1.05)";
    target.style.zIndex = "9999";

    this.OriginalParent = target.parentElement;

    const rect = target.getBoundingClientRect();
    const InitialLeft = rect.left;
    const InitialTop = rect.top;

    this.offsetPosX = event.clientX - InitialLeft;
    this.offsetPosY = event.clientY - InitialTop;

    target.style.position = 'fixed';
    target.style.left = `${InitialLeft}px`;
    target.style.top = `${InitialTop}px`;
    target.style.cursor = 'grabbing';

    target.classList.add("dragging");

    if (this.OriginalParent && this.OriginalParent !== document.body) {
      document.body.appendChild(target);
    }

    const OnMouseMove = (MoveEvent : MouseEvent) => {
      if (this.ObjectDragged == true) {
        target.style.left = `${MoveEvent.clientX - this.offsetPosX}px`;
        target.style.top = `${MoveEvent.clientY - this.offsetPosY}px`;
      }
    };

    const OnDragEnd = () => {
      if (this.ObjectCanDrop == true) {
        this.ObjectCanDrop = false;
        this.ObjectDragged = false;

        target.style.cursor = 'grab';
       
        target.style.boxShadow = "0 6px 18px rgba(0.2,0.2,0.2,0.2)";
        target.style.transition = "box-shadow 200ms ease";
        target.style.opacity = "1";
        target.style.transform = "scale(1.00)";
        target.style.zIndex = "1";

        const DropRect = target.getBoundingClientRect();

        const FinalLeft = DropRect.left + window.scrollX;
        const FinalTop = DropRect.top + window.scrollY;

        target.style.position = 'absolute';
          
        target.style.left = `${FinalLeft}px`;
        target.style.top = `${FinalTop}px`;

        target.classList.remove("dragging");
          
        if (document.body !== target.parentElement) document.body.appendChild(target);
        

        target.style.height = '20px';
        target.style.width = '20px';

        target.style.zIndex = '1';


        window.removeEventListener('mousemove', OnMouseMove);
        window.removeEventListener('mousedown', OnDragEnd);
      }
    };

    window.addEventListener('mousemove', OnMouseMove);
    window.addEventListener('mousedown', OnDragEnd);

    window.setTimeout(() => {
      this.ObjectCanDrop = true;
    }, 250);
  }
}