import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  ParameterSanityLimits,
  ParameterSanityLimitsValue
} from './parameter-sanity-limits';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ParameterSanityLimits],
  template: `
    <form [formGroup]="form">
      <brb-parameter-sanity-limits
        formControlName="sanity"
        [required]="true"
        [subTypeRequiredMessage]="'Sub Type is required.'"
        [sanityFloorRequiredMessage]="'Sanity Floor is required.'"
        [bufferRequiredMessage]="'Buffer is required.'"
        [sanityCeilingRequiredMessage]="'Sanity Ceiling is required.'"
      ></brb-parameter-sanity-limits>
    </form>
  `
})
class ParameterSanityLimitsFormHost {
  form = new FormGroup({
    sanity: new FormControl<ParameterSanityLimitsValue>({
      subType: 'Standard',
      sanityFloor: '0',
      buffer: 'Buffer 1',
      sanityCeiling: '360'
    })
  });
}

describe('ParameterSanityLimits', () => {
  let component: ParameterSanityLimits;
  let fixture: ComponentFixture<ParameterSanityLimits>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterSanityLimits]
    }).compileComponents();

    fixture = TestBed.createComponent(ParameterSanityLimits);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.subTypeLabel).toBe('');
    expect(component.sanityFloorLabel).toBe('');
    expect(component.bufferLabel).toBe('');
    expect(component.sanityCeilingLabel).toBe('');
  });

  it('should emit field and combined value changes', () => {
    const emitted: ParameterSanityLimitsValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onSubTypeChange('Standard');
    component.onSanityFloorChange('0');
    component.onBufferChange('Buffer 1');
    component.onSanityCeilingChange('360');

    expect(component.value).toEqual({
      subType: 'Standard',
      sanityFloor: '0',
      buffer: 'Buffer 1',
      sanityCeiling: '360'
    });
    expect(emitted.length).toBe(4);
  });

  it('should validate required fields via validate()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'subTypeRequiredMessage',
      'Sub Type is required.'
    );
    fixture.componentRef.setInput(
      'sanityFloorRequiredMessage',
      'Sanity Floor is required.'
    );
    fixture.componentRef.setInput(
      'bufferRequiredMessage',
      'Buffer is required.'
    );
    fixture.componentRef.setInput(
      'sanityCeilingRequiredMessage',
      'Sanity Ceiling is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      subType: 'Sub Type is required.',
      sanityFloor: 'Sanity Floor is required.',
      buffer: 'Buffer is required.',
      sanityCeiling: 'Sanity Ceiling is required.'
    });
    expect(
      fixture.nativeElement.classList.contains(
        'parameter-sanity-limits-invalid'
      )
    ).toBe(true);
  });

  it('should block edits when readonly or disabled', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onSanityFloorChange('10');
    expect(component.sanityFloor).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onSanityCeilingChange('100');
    expect(component.sanityCeiling).toBe('');
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({ sanityFloor: '0', sanityCeiling: '100' });
    fixture.detectChanges();

    expect(component.value).toEqual({
      subType: '',
      sanityFloor: '0',
      buffer: '',
      sanityCeiling: '100'
    });
    expect(component.hasVisibleError).toBe(false);
  });

  it('should render without brb-field-container when showContainer is false', () => {
    fixture.componentRef.setInput('showContainer', false);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('brb-field-container')
    ).toBeNull();
  });
});

describe('ParameterSanityLimits Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterSanityLimitsFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(ParameterSanityLimitsFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const sanity = hostFixture.debugElement.children[0].children[0]
      .componentInstance as ParameterSanityLimits;

    expect(sanity.subType).toBe('Standard');
    expect(sanity.sanityCeiling).toBe('360');
    expect(host.form.valid).toBe(true);

    sanity.onSanityCeilingChange('720');
    expect(host.form.controls.sanity.value?.sanityCeiling).toBe('720');

    host.form.controls.sanity.disable();
    expect(sanity.disabled).toBe(true);

    host.form.controls.sanity.enable();
    sanity.onSanityFloorChange('');
    expect(host.form.controls.sanity.invalid).toBe(true);
  });
});
