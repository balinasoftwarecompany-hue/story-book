import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersModal } from './parametersmodal';

describe('ParametersModal', () => {
  let component: ParametersModal;
  let fixture: ComponentFixture<ParametersModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParametersModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ParametersModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
