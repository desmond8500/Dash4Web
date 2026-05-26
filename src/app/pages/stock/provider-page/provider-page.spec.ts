import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProviderPage } from './provider-page';

describe('ProviderPage', () => {
  let component: ProviderPage;
  let fixture: ComponentFixture<ProviderPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProviderPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProviderPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
