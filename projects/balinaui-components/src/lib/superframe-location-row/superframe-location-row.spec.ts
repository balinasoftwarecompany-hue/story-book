import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  SuperframeLocationRow,
  SuperframeLocationValue
} from './superframe-location-row';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SuperframeLocationRow],
  template: `
    <form [formGroup]="form">
      <brb-superframe-location-row
        formControlName="row"
        [required]="true"
        [superframeCounterRequiredMessage]="'SFC is required.'"
        [wordRequiredMessage]="'Word is required.'"
        [subframeRequiredMessage]="'Subframe is required.'"
        [startBitRequiredMessage]="'Start bit is required.'"
        [endBitRequiredMessage]="'End bit is required.'"
      ></brb-superframe-location-row>
    </form>
  `
})
class SuperframeLocationFormHost {
  form = new FormGroup({
    row: new FormControl<SuperframeLocationValue>({
      superframeCounter: '1',
      location: 'LSD',
      word: '12',
      subframe: '1',
      startBit: '1',
      endBit: '12'
    })
  });
}

describe('SuperframeLocationRow', () => {
  let component: SuperframeLocationRow;
  let fixture: ComponentFixture<SuperframeLocationRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuperframeLocationRow]
    }).compileComponents();

    fixture = TestBed.createComponent(SuperframeLocationRow);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.superframeCounterLabel).toBe('');
    expect(component.locationLabel).toBe('');
    expect(component.wordLabel).toBe('');
    expect(component.subframeLabel).toBe('');
    expect(component.startBitLabel).toBe('');
    expect(component.endBitLabel).toBe('');
  });

  it('should emit superframeCounter and combined value changes', () => {
    const emitted: SuperframeLocationValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onSuperframeCounterChange('4');
    component.onWordChange('12');
    component.onSubframeChange('2');
    component.onStartBitChange('1');
    component.onEndBitChange('12');

    expect(component.value).toEqual({
      superframeCounter: '4',
      location: '',
      word: '12',
      subframe: '2',
      startBit: '1',
      endBit: '12'
    });
    expect(emitted.length).toBe(5);
  });

  it('should validate required fields including superframeCounter', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'superframeCounterRequiredMessage',
      'SFC is required.'
    );
    fixture.componentRef.setInput('wordRequiredMessage', 'Word is required.');
    fixture.componentRef.setInput(
      'subframeRequiredMessage',
      'Subframe is required.'
    );
    fixture.componentRef.setInput(
      'startBitRequiredMessage',
      'Start bit is required.'
    );
    fixture.componentRef.setInput(
      'endBitRequiredMessage',
      'End bit is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      superframeCounter: 'SFC is required.',
      word: 'Word is required.',
      subframe: 'Subframe is required.',
      startBit: 'Start bit is required.',
      endBit: 'End bit is required.'
    });
  });

  it('should block edits when readonly or disabled', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onSuperframeCounterChange('3');
    expect(component.superframeCounter).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onSuperframeCounterChange('3');
    expect(component.superframeCounter).toBe('');
  });

  it('should render without brb-field-container when showContainer is false', () => {
    expect(
      fixture.nativeElement.querySelector('brb-field-container')
    ).toBeTruthy();

    fixture.componentRef.setInput('showContainer', false);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('brb-field-container')
    ).toBeNull();
    expect(
      fixture.nativeElement.classList.contains('superframe-location-bare')
    ).toBe(true);
    expect(
      fixture.nativeElement.querySelector('.superframe-location-row')
    ).toBeTruthy();
  });

  it('should reset fields and clear errors', () => {
    fixture.componentRef.setInput('location', 'LSD');
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.onSuperframeCounterChange('2');
    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset();
    fixture.detectChanges();

    expect(component.superframeCounter).toBe('');
    expect(component.location).toBe('LSD');
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('SuperframeLocationRow Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [SuperframeLocationFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(SuperframeLocationFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const row = hostFixture.debugElement.children[0].children[0]
      .componentInstance as SuperframeLocationRow;

    expect(row.superframeCounter).toBe('1');
    expect(host.form.valid).toBe(true);

    row.onSuperframeCounterChange('8');
    expect(host.form.controls.row.value?.superframeCounter).toBe('8');

    host.form.controls.row.disable();
    expect(row.disabled).toBe(true);

    host.form.controls.row.enable();
    row.onSuperframeCounterChange('');
    expect(host.form.controls.row.invalid).toBe(true);
  });
});
