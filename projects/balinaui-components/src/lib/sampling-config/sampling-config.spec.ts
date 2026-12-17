import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  SamplingConfig,
  SamplingConfigValidationResult,
  SamplingConfigValue
} from './sampling-config';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SamplingConfig],
  template: `
    <form [formGroup]="form">
      <brb-sampling-config
        formControlName="sampling"
        [required]="required"
        [samplePerSecondLabel]="'Sample Per Second'"
        [wordPerSampleLabel]="'Word Per Sample'"
        [overlapLabel]="'overlap bits?'"
        [yesLabel]="'Yes'"
        [noLabel]="'No'"
        [samplePerSecondRequiredMessage]="'Sample Per Second is required.'"
        [wordPerSampleRequiredMessage]="'Word Per Sample is required.'"
      ></brb-sampling-config>
    </form>
  `
})
class ReactiveFormHostComponent {
  required = true;
  form = new FormGroup({
    sampling: new FormControl<SamplingConfigValue>({
      samplePerSecond: 16,
      wordPerSample: 2,
      overlapBits: true
    })
  });
}

describe('SamplingConfig', () => {
  let component: SamplingConfig;
  let fixture: ComponentFixture<SamplingConfig>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SamplingConfig]
    }).compileComponents();

    fixture = TestBed.createComponent(SamplingConfig);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default Sample Per Second to 1..64 and Word Per Sample to 1..3', () => {
    expect(component.samplePerSecondDropdownOptions.length).toBe(64);
    expect(component.samplePerSecondDropdownOptions[0].value).toBe('1');
    expect(component.samplePerSecondDropdownOptions[63].value).toBe('64');

    expect(component.wordPerSampleDropdownOptions.length).toBe(3);
    expect(component.wordPerSampleDropdownOptions.map((o) => o.value)).toEqual([
      '1',
      '2',
      '3'
    ]);
  });

  it('should keep all label inputs empty by default', () => {
    expect(component.samplePerSecondLabel).toBe('');
    expect(component.wordPerSampleLabel).toBe('');
    expect(component.overlapLabel).toBe('');
    expect(component.yesLabel).toBe('');
    expect(component.noLabel).toBe('');
    expect(component.overlapHelperText).toBe('');
  });

  it('should disable overlap bits and display helper text when Word Per Sample is not 2', () => {
    fixture.componentRef.setInput(
      'overlapHelperText',
      'Overlap is only available when Word Per Sample is 2.'
    );
    fixture.detectChanges();

    expect(component.wordPerSample).toBe(1);
    expect(component.isOverlapAvailable).toBe(false);
    expect(component.isOverlapDisabled).toBe(true);

    const helperEl: HTMLElement | null = fixture.nativeElement.querySelector(
      '.sampling-config-helper'
    );
    expect(helperEl?.textContent?.trim()).toBe(
      'Overlap is only available when Word Per Sample is 2.'
    );
  });

  it('should enable overlap bits and hide helper text when Word Per Sample is 2', () => {
    fixture.componentRef.setInput(
      'overlapHelperText',
      'Overlap is only available when Word Per Sample is 2.'
    );
    fixture.detectChanges();

    component.onWordPerSampleChange('2');
    fixture.detectChanges();

    expect(component.isOverlapAvailable).toBe(true);
    expect(component.isOverlapDisabled).toBe(false);
    expect(
      fixture.nativeElement.querySelector('.sampling-config-helper')
    ).toBeNull();
  });

  it('should emit valueChange, settingsChange, and individual field outputs', () => {
    const spsValues: Array<number | null> = [];
    const combinedValues: SamplingConfigValue[] = [];
    const legacyValues: SamplingConfigValue[] = [];

    component.samplePerSecondChange.subscribe((v) => spsValues.push(v));
    component.valueChange.subscribe((v) => combinedValues.push(v));
    component.settingsChange.subscribe((v) => legacyValues.push(v));

    component.onSamplePerSecondChange('64');

    expect(spsValues).toEqual([64]);
    expect(combinedValues).toEqual([
      { samplePerSecond: 64, wordPerSample: 1, overlapBits: false }
    ]);
    expect(legacyValues).toEqual(combinedValues);
  });

  it('should reset overlapBits to false when Word Per Sample changes away from 2', () => {
    const overlapEvents: boolean[] = [];
    component.overlapBitsChange.subscribe((v) => overlapEvents.push(v));

    component.onWordPerSampleChange('2');
    component.onOverlapBitsChange(true);
    expect(component.overlapBits).toBe(true);

    component.onWordPerSampleChange('3');
    expect(component.overlapBits).toBe(false);
    expect(overlapEvents).toEqual([true, false]);
  });

  it('should validate required fields via public validate() and emit validationChange', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('samplePerSecond', null);
    fixture.componentRef.setInput('wordPerSample', null);
    fixture.componentRef.setInput(
      'samplePerSecondRequiredMessage',
      'Sample Per Second is required.'
    );
    fixture.componentRef.setInput(
      'wordPerSampleRequiredMessage',
      'Word Per Sample is required.'
    );
    fixture.detectChanges();

    const results: SamplingConfigValidationResult[] = [];
    component.validationChange.subscribe((r) => results.push(r));

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      samplePerSecond: 'Sample Per Second is required.',
      wordPerSample: 'Word Per Sample is required.'
    });
    expect(results.length).toBe(1);
    expect(
      fixture.nativeElement.classList.contains('sampling-config-invalid')
    ).toBe(true);

    const errorEls: NodeListOf<HTMLElement> =
      fixture.nativeElement.querySelectorAll('.sampling-config-field-error');
    expect(errorEls.length).toBe(2);
  });

  it('should support custom validator functions returning field and overall errors', () => {
    fixture.componentRef.setInput('validator', (val: SamplingConfigValue) => {
      if (val.samplePerSecond === 64 && val.wordPerSample === 3) {
        return {
          overall: 'High rate with 3 words is not supported.'
        };
      }
      return null;
    });
    fixture.componentRef.setInput('samplePerSecond', 64);
    fixture.componentRef.setInput('wordPerSample', 3);
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors.overall).toBe(
      'High rate with 3 words is not supported.'
    );

    const overallEl: HTMLElement | null = fixture.nativeElement.querySelector(
      '.sampling-config-overall-error'
    );
    expect(overallEl?.textContent?.trim()).toBe(
      'High rate with 3 words is not supported.'
    );
  });

  it('should display manual developer-controlled error messages', () => {
    fixture.componentRef.setInput('samplePerSecondError', 'Invalid rate');
    fixture.componentRef.setInput('wordPerSampleError', 'Invalid word count');
    fixture.componentRef.setInput('errorMessage', 'Fix errors above.');
    fixture.detectChanges();

    expect(component.hasSamplePerSecondError).toBe(true);
    expect(component.hasWordPerSampleError).toBe(true);
    expect(component.hasOverallError).toBe(true);
    expect(component.isValid).toBe(false);
    expect(component.fieldErrors).toEqual({
      samplePerSecond: 'Invalid rate',
      wordPerSample: 'Invalid word count',
      overall: 'Fix errors above.'
    });
  });

  it('should block changes in readonly and disabled states', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.classList.contains('sampling-config-readonly')
    ).toBe(true);

    component.onSamplePerSecondChange('64');
    component.onWordPerSampleChange('2');
    expect(component.samplePerSecond).toBe(2);
    expect(component.wordPerSample).toBe(1);

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.classList.contains('sampling-config-disabled')
    ).toBe(true);

    component.onSamplePerSecondChange('32');
    expect(component.samplePerSecond).toBe(2);
  });

  it('should reset values and clear validation errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('samplePerSecond', null);
    fixture.componentRef.setInput('wordPerSample', null);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({
      samplePerSecond: 8,
      wordPerSample: 2,
      overlapBits: true
    });
    fixture.detectChanges();

    expect(component.samplePerSecond).toBe(8);
    expect(component.wordPerSample).toBe(2);
    expect(component.overlapBits).toBe(true);
    expect(component.hasVisibleError).toBe(false);

    component.reset();
    expect(component.samplePerSecond).toBeNull();
    expect(component.wordPerSample).toBeNull();
    expect(component.overlapBits).toBe(false);
  });

  it('should hide Sample Per Second dropdown and skip its validation when showSamplePerSecond is false', () => {
    fixture.componentRef.setInput('showSamplePerSecond', false);
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('samplePerSecond', null);
    fixture.componentRef.setInput('wordPerSample', 2);
    fixture.detectChanges();

    const dropdowns = fixture.nativeElement.querySelectorAll('brb-dropdown');
    expect(dropdowns.length).toBe(1);

    const result = component.validate();
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});

    component.onOverlapBitsChange(true);
    expect(component.overlapBits).toBe(true);
  });

  it('should close open dropdowns on Escape key', () => {
    component.samplePerSecondDropdown?.toggleDropdown();
    expect(component.samplePerSecondDropdown?.isOpen).toBe(true);

    component.onEscapeKey();
    expect(component.samplePerSecondDropdown?.isOpen).toBe(false);
  });
});

describe('SamplingConfig Reactive Forms Integration', () => {
  let hostFixture: ComponentFixture<ReactiveFormHostComponent>;
  let hostComponent: ReactiveFormHostComponent;
  let samplingComponent: SamplingConfig;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormHostComponent]
    }).compileComponents();

    hostFixture = TestBed.createComponent(ReactiveFormHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    samplingComponent = hostFixture.debugElement.children[0].children[0]
      .componentInstance as SamplingConfig;
  });

  it('should write initial FormControl value into SamplingConfig', () => {
    expect(samplingComponent.samplePerSecond).toBe(16);
    expect(samplingComponent.wordPerSample).toBe(2);
    expect(samplingComponent.overlapBits).toBe(true);
    expect(hostComponent.form.valid).toBe(true);
  });

  it('should propagate user changes back to the FormControl', () => {
    samplingComponent.onSamplePerSecondChange('64');
    samplingComponent.onWordPerSampleChange('3');
    hostFixture.detectChanges();

    expect(hostComponent.form.controls.sampling.value).toEqual({
      samplePerSecond: 64,
      wordPerSample: 3,
      overlapBits: false
    });
  });

  it('should sync FormControl disabled state via setDisabledState', () => {
    hostComponent.form.controls.sampling.disable();
    hostFixture.detectChanges();
    expect(samplingComponent.disabled).toBe(true);

    hostComponent.form.controls.sampling.enable();
    hostFixture.detectChanges();
    expect(samplingComponent.disabled).toBe(false);
  });

  it('should mark FormControl invalid when required fields are cleared', () => {
    hostComponent.form.controls.sampling.setValue({
      samplePerSecond: null,
      wordPerSample: null,
      overlapBits: false
    });
    hostFixture.detectChanges();

    expect(hostComponent.form.controls.sampling.invalid).toBe(true);
    expect(hostComponent.form.controls.sampling.errors).toEqual({
      samplingConfig: {
        samplePerSecond: 'Sample Per Second is required.',
        wordPerSample: 'Word Per Sample is required.'
      }
    });
  });
});
