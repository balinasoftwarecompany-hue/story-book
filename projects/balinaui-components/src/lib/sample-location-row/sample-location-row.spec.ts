import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  SampleLocationRow,
  SampleLocationValue
} from './sample-location-row';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SampleLocationRow],
  template: `
    <form [formGroup]="form">
      <brb-sample-location-row
        formControlName="row"
        [required]="true"
        [wordRequiredMessage]="'Word is required.'"
        [subframeRequiredMessage]="'Subframe is required.'"
        [startBitRequiredMessage]="'Start bit is required.'"
        [endBitRequiredMessage]="'End bit is required.'"
      ></brb-sample-location-row>
    </form>
  `
})
class SampleLocationFormHost {
  form = new FormGroup({
    row: new FormControl<SampleLocationValue>({
      sample: '1',
      location: 'LSD',
      word: '12',
      subframe: '1',
      startBit: '1',
      endBit: '12'
    })
  });
}

describe('SampleLocationRow', () => {
  let component: SampleLocationRow;
  let fixture: ComponentFixture<SampleLocationRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SampleLocationRow]
    }).compileComponents();

    fixture = TestBed.createComponent(SampleLocationRow);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.sampleLabel).toBe('');
    expect(component.locationLabel).toBe('');
    expect(component.wordLabel).toBe('');
    expect(component.subframeLabel).toBe('');
    expect(component.startBitLabel).toBe('');
    expect(component.endBitLabel).toBe('');
  });

  it('should emit individual and combined value changes', () => {
    const emitted: SampleLocationValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onWordChange('12');
    component.onSubframeChange('2');
    component.onStartBitChange('1');
    component.onEndBitChange('12');

    expect(component.value).toEqual({
      sample: '',
      location: '',
      word: '12',
      subframe: '2',
      startBit: '1',
      endBit: '12'
    });
    expect(emitted.length).toBe(4);
  });

  it('should validate required fields and expose per-field errors', () => {
    fixture.componentRef.setInput('required', true);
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
      word: 'Word is required.',
      subframe: 'Subframe is required.',
      startBit: 'Start bit is required.',
      endBit: 'End bit is required.'
    });
    expect(
      fixture.nativeElement.classList.contains('sample-location-invalid')
    ).toBe(true);
  });

  it('should block edits when disabled or readonly', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onWordChange('99');
    expect(component.word).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onWordChange('99');
    expect(component.word).toBe('');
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
      fixture.nativeElement.classList.contains('sample-location-bare')
    ).toBe(true);
    expect(
      fixture.nativeElement.querySelector('.sample-location-row')
    ).toBeTruthy();
  });

  it('should reset editable fields and clear validation state', () => {
    fixture.componentRef.setInput('sample', '1');
    fixture.componentRef.setInput('location', 'LSD');
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.onWordChange('12');
    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset();
    fixture.detectChanges();

    expect(component.sample).toBe('1');
    expect(component.location).toBe('LSD');
    expect(component.word).toBe('');
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('SampleLocationRow Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [SampleLocationFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(SampleLocationFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const row = hostFixture.debugElement.children[0].children[0]
      .componentInstance as SampleLocationRow;

    expect(row.sample).toBe('1');
    expect(row.word).toBe('12');
    expect(host.form.valid).toBe(true);

    row.onWordChange('24');
    expect(host.form.controls.row.value?.word).toBe('24');

    host.form.controls.row.disable();
    expect(row.disabled).toBe(true);

    host.form.controls.row.enable();
    row.onWordChange('');
    expect(host.form.controls.row.invalid).toBe(true);
  });
});
