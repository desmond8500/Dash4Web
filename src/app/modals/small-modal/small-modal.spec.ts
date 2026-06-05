import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmallModal } from './small-modal';

describe('SmallModal', () => {
  let component: SmallModal;
  let fixture: ComponentFixture<SmallModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmallModal],
    }).compileComponents();

    fixture = TestBed.createComponent(SmallModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
