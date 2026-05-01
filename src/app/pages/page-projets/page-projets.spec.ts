import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageProjets } from './page-projets';

describe('PageProjets', () => {
  let component: PageProjets;
  let fixture: ComponentFixture<PageProjets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageProjets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageProjets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
