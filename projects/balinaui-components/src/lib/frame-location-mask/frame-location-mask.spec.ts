import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  FrameLocationMask,
  FrameLocationMaskValue
} from './frame-location-mask';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, FrameLocationMask],
  template: `
    <form [formGroup]="form">
      <brb-frame-location-mask
        formControlName="mask"
        [required]="true"
        [maskLsbRequiredMessage]="'Mask LSB is required.'"
        [maskMsbRequiredMessage]="'Mask MSB is required.'"
      ></brb-frame-location-mask>
    </form>
  `
})
class FrameLocationMaskFormHost {
  form = new FormGroup({
    mask: new FormControl<FrameLocationMaskValue>({
      maskLsb: '1',
      maskMsb: '12'
    })
  });
}

describe('FrameLocationMask', () => {
  let component: FrameLocationMask;
  let fixture: ComponentFixture<FrameLocationMask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FrameLocationMask]
    }).compileComponents();

    fixture = TestBed.createComponent(FrameLocationMask);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.title).toBe('');
    expect(component.helperText).toBe('');
    expect(component.maskLsbLabel).toBe('');
    expect(component.maskMsbLabel).toBe('');
  });

  it('should display helperText when provided', () => {
    fixture.componentRef.setInput('helperText', 'Required while overlap is on');
    fixture.detectChanges();

    const helperEl: HTMLElement | null = fixture.nativeElement.querySelector(
      '.frame-location-mask-helper'
    );
    expect(helperEl?.textContent?.trim()).toBe('Required while overlap is on');
  });

  it('should emit individual and combined value changes', () => {
    const emitted: FrameLocationMaskValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onMaskLsbChange('2');
    component.onMaskMsbChange('10');

    expect(component.value).toEqual({ maskLsb: '2', maskMsb: '10' });
    expect(emitted.length).toBe(2);
  });

  it('should validate required fields via validate() and support custom validator', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'maskLsbRequiredMessage',
      'Mask LSB is required.'
    );
    fixture.componentRef.setInput(
      'maskMsbRequiredMessage',
      'Mask MSB is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      maskLsb: 'Mask LSB is required.',
      maskMsb: 'Mask MSB is required.'
    });
    expect(
      fixture.nativeElement.classList.contains('frame-location-mask-invalid')
    ).toBe(true);
  });

  it('should block edits when readonly or disabled', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onMaskLsbChange('5');
    expect(component.maskLsb).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onMaskMsbChange('9');
    expect(component.maskMsb).toBe('');
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({ maskLsb: '1', maskMsb: '8' });
    fixture.detectChanges();

    expect(component.value).toEqual({ maskLsb: '1', maskMsb: '8' });
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('FrameLocationMask Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [FrameLocationMaskFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(FrameLocationMaskFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const mask = hostFixture.debugElement.children[0].children[0]
      .componentInstance as FrameLocationMask;

    expect(mask.maskLsb).toBe('1');
    expect(mask.maskMsb).toBe('12');
    expect(host.form.valid).toBe(true);

    mask.onMaskLsbChange('4');
    expect(host.form.controls.mask.value?.maskLsb).toBe('4');

    host.form.controls.mask.disable();
    expect(mask.disabled).toBe(true);

    host.form.controls.mask.enable();
    mask.onMaskLsbChange('');
    expect(host.form.controls.mask.invalid).toBe(true);
  });
});
