import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  ParameterBasicInfo,
  ParameterBasicInfoValue
} from './parameter-basic-info';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ParameterBasicInfo],
  template: `
    <form [formGroup]="form">
      <brb-parameter-basic-info
        formControlName="basicInfo"
        [required]="true"
        [mnemonicRequiredMessage]="'Mnemonic is required.'"
        [unitRequiredMessage]="'Unit is required.'"
        [descriptionRequiredMessage]="'Description is required.'"
        [parameterTypeRequiredMessage]="'Parameter Type is required.'"
      ></brb-parameter-basic-info>
    </form>
  `
})
class ParameterBasicInfoFormHost {
  form = new FormGroup({
    basicInfo: new FormControl<ParameterBasicInfoValue>({
      mnemonic: 'hgd',
      unit: 'deg',
      description: 'sdf',
      parameterType: 'Analog'
    })
  });
}

describe('ParameterBasicInfo', () => {
  let component: ParameterBasicInfo;
  let fixture: ComponentFixture<ParameterBasicInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterBasicInfo]
    }).compileComponents();

    fixture = TestBed.createComponent(ParameterBasicInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.mnemonicLabel).toBe('');
    expect(component.unitLabel).toBe('');
    expect(component.descriptionLabel).toBe('');
    expect(component.parameterTypeLabel).toBe('');
  });

  it('should emit field and combined value changes', () => {
    const emitted: ParameterBasicInfoValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onMnemonicChange('hgd');
    component.onUnitChange('deg');
    component.onDescriptionChange('sdf');
    component.onParameterTypeChange('Analog');

    expect(component.value).toEqual({
      mnemonic: 'hgd',
      unit: 'deg',
      description: 'sdf',
      parameterType: 'Analog'
    });
    expect(emitted.length).toBe(4);
  });

  it('should validate required fields via validate()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'mnemonicRequiredMessage',
      'Mnemonic is required.'
    );
    fixture.componentRef.setInput('unitRequiredMessage', 'Unit is required.');
    fixture.componentRef.setInput(
      'descriptionRequiredMessage',
      'Description is required.'
    );
    fixture.componentRef.setInput(
      'parameterTypeRequiredMessage',
      'Parameter Type is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      mnemonic: 'Mnemonic is required.',
      unit: 'Unit is required.',
      description: 'Description is required.',
      parameterType: 'Parameter Type is required.'
    });
    expect(
      fixture.nativeElement.classList.contains('parameter-basic-info-invalid')
    ).toBe(true);
  });

  it('should block edits when readonly or disabled', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onMnemonicChange('abc');
    expect(component.mnemonic).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onDescriptionChange('xyz');
    expect(component.description).toBe('');
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({ mnemonic: 'ALT', unit: 'ft' });
    fixture.detectChanges();

    expect(component.value).toEqual({
      mnemonic: 'ALT',
      unit: 'ft',
      description: '',
      parameterType: ''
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

describe('ParameterBasicInfo Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [ParameterBasicInfoFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(ParameterBasicInfoFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const info = hostFixture.debugElement.children[0].children[0]
      .componentInstance as ParameterBasicInfo;

    expect(info.mnemonic).toBe('hgd');
    expect(info.unit).toBe('deg');
    expect(host.form.valid).toBe(true);

    info.onMnemonicChange('HDG');
    expect(host.form.controls.basicInfo.value?.mnemonic).toBe('HDG');

    host.form.controls.basicInfo.disable();
    expect(info.disabled).toBe(true);

    host.form.controls.basicInfo.enable();
    info.onMnemonicChange('');
    expect(host.form.controls.basicInfo.invalid).toBe(true);
  });
});
