import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Dits, DitsValue } from './dits';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, Dits],
  template: `
    <form [formGroup]="form">
      <brb-dits
        formControlName="dits"
        [required]="true"
        [ditsTypeRequiredMessage]="'DITS type is required.'"
        [resolutionRequiredMessage]="'Resolution is required.'"
        [lengthRequiredMessage]="'Length is required.'"
      ></brb-dits>
    </form>
  `
})
class DitsFormHost {
  form = new FormGroup({
    dits: new FormControl<DitsValue>({
      ditsType: 'BNR',
      sign: true,
      resolution: '0.05',
      length: '14'
    })
  });
}

describe('Dits', () => {
  let component: Dits;
  let fixture: ComponentFixture<Dits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dits]
    }).compileComponents();

    fixture = TestBed.createComponent(Dits);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.ditsTypeLabel).toBe('');
    expect(component.signLabel).toBe('');
    expect(component.resolutionLabel).toBe('');
    expect(component.lengthLabel).toBe('');
  });

  it('should emit field and combined value changes', () => {
    const emitted: DitsValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onDitsTypeChange('BNR');
    component.onSignChange(false);
    component.onResolutionChange('0.05');
    component.onLengthChange('14');

    expect(component.value).toEqual({
      ditsType: 'BNR',
      sign: false,
      resolution: '0.05',
      length: '14'
    });
    expect(emitted.length).toBe(4);
  });

  it('should validate required fields via validate()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'ditsTypeRequiredMessage',
      'DITS type is required.'
    );
    fixture.componentRef.setInput(
      'resolutionRequiredMessage',
      'Resolution is required.'
    );
    fixture.componentRef.setInput(
      'lengthRequiredMessage',
      'Length is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      ditsType: 'DITS type is required.',
      resolution: 'Resolution is required.',
      length: 'Length is required.'
    });
    expect(fixture.nativeElement.classList.contains('dits-invalid')).toBe(true);
  });

  it('should block edits in readonly and disabled states', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onLengthChange('16');
    expect(component.length).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onResolutionChange('0.1');
    expect(component.resolution).toBe('');
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({ ditsType: 'BNR', sign: true });
    fixture.detectChanges();

    expect(component.value).toEqual({
      ditsType: 'BNR',
      sign: true,
      resolution: '',
      length: ''
    });
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('Dits Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [DitsFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(DitsFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const dits = hostFixture.debugElement.children[0].children[0]
      .componentInstance as Dits;

    expect(dits.ditsType).toBe('BNR');
    expect(dits.sign).toBe(true);
    expect(host.form.valid).toBe(true);

    dits.onLengthChange('16');
    expect(host.form.controls.dits.value?.length).toBe('16');

    host.form.controls.dits.disable();
    expect(dits.disabled).toBe(true);

    host.form.controls.dits.enable();
    dits.onLengthChange('');
    expect(host.form.controls.dits.invalid).toBe(true);
  });
});
