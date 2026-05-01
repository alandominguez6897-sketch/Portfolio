import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageDemonstrations } from './page-demonstrations';

describe('PageDemonstrations', () => {
  let component: PageDemonstrations;
  let fixture: ComponentFixture<PageDemonstrations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageDemonstrations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageDemonstrations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
