import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetsPage } from './projets-page';

describe('ProjetsPage', () => {
  let component: ProjetsPage;
  let fixture: ComponentFixture<ProjetsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetsPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjetsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
