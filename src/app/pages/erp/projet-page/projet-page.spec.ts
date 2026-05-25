import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetPage } from './projet-page';

describe('ProjetPage', () => {
  let component: ProjetPage;
  let fixture: ComponentFixture<ProjetPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjetPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
