import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  FrameLocationMask,
  FrameLocationMaskRow
} from './frame-location-mask';

const sampleRows: FrameLocationMaskRow[] = [
  { location: 'LSD', startBit: '', endBit: '' },
  { location: 'MSD', startBit: '', endBit: '' }
];

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, FrameLocationMask],
  template: `
    <form [formGroup]="form">
      <brb-frame-location-mask
        formControlName="mask"
        [required]="true"
        [startBitRequiredMessage]="'Start bit is required.'"
        [endBitRequiredMessage]="'End bit is required.'"
      ></brb-frame-location-mask>
    </form>
  `
})
class FrameLocationMaskFormHost {
  form = new FormGroup({
    mask: new FormControl<FrameLocationMaskRow[]>([
      { location: 'LSD', startBit: '1', endBit: '12' },
      { location: 'MSD', startBit: '1', endBit: '8' }
    ])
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
    expect(component.locationColumnLabel).toBe('');
    expect(component.startBitColumnLabel).toBe('');
    expect(component.endBitColumnLabel).toBe('');
  });

  it('should render helperText, column headers, and location rows', () => {
    fixture.componentRef.setInput(
      'helperText',
      'Set a mask start and end bit for each location.'
    );
    fixture.componentRef.setInput('locationColumnLabel', 'Location');
    fixture.componentRef.setInput('startBitColumnLabel', 'Start Bit');
    fixture.componentRef.setInput('endBitColumnLabel', 'End Bit');
    fixture.componentRef.setInput('rows', sampleRows);
    fixture.detectChanges();

    const helperEl: HTMLElement | null = fixture.nativeElement.querySelector(
      '.frame-location-mask-helper'
    );
    const rowEls: NodeListOf<HTMLElement> =
      fixture.nativeElement.querySelectorAll('.frame-location-mask-row');

    expect(helperEl?.textContent?.trim()).toBe(
      'Set a mask start and end bit for each location.'
    );
    expect(rowEls.length).toBe(2);
  });

  it('should emit updated rows when startBit or endBit changes', () => {
    fixture.componentRef.setInput('rows', sampleRows);
    fixture.detectChanges();

    const emitted: FrameLocationMaskRow[][] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onStartBitChange(0, '1');
    component.onEndBitChange(0, '12');

    expect(component.value[0]).toEqual({
      location: 'LSD',
      startBit: '1',
      endBit: '12'
    });
    expect(emitted.length).toBe(2);
  });

  it('should validate required startBit and endBit for each row', () => {
    fixture.componentRef.setInput('rows', sampleRows);
    fixture.componentRef.setInput('required', true);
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
    expect(result.errors.rows?.[0]).toEqual({
      startBit: 'Start bit is required.',
      endBit: 'End bit is required.'
    });
    expect(result.errors.rows?.[1]).toEqual({
      startBit: 'Start bit is required.',
      endBit: 'End bit is required.'
    });
    expect(
      fixture.nativeElement.classList.contains('frame-location-mask-invalid')
    ).toBe(true);
  });

  it('should block edits when readonly or disabled', () => {
    fixture.componentRef.setInput('rows', sampleRows);
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();

    component.onStartBitChange(0, '3');
    expect(component.rows[0].startBit).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    component.onEndBitChange(0, '8');
    expect(component.rows[0].endBit).toBe('');
  });

  it('should reset row bit selections and clear errors via reset()', () => {
    fixture.componentRef.setInput('rows', [
      { location: 'LSD', startBit: '1', endBit: '12' }
    ]);
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.onStartBitChange(0, '');
    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset();
    fixture.detectChanges();

    expect(component.rows).toEqual([
      { location: 'LSD', startBit: '', endBit: '' }
    ]);
    expect(component.hasVisibleError).toBe(false);
  });

  it('should render without brb-field-container when showContainer is false', () => {
    fixture.componentRef.setInput('showContainer', false);
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('brb-field-container')
    ).toBeNull();
    expect(
      fixture.nativeElement.classList.contains('frame-location-mask-bare')
    ).toBe(true);
  });
});

describe('FrameLocationMask Reactive Forms Integration', () => {
  it('should sync rows, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [FrameLocationMaskFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(FrameLocationMaskFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const mask = hostFixture.debugElement.children[0].children[0]
      .componentInstance as FrameLocationMask;

    expect(mask.rows.length).toBe(2);
    expect(mask.rows[0].startBit).toBe('1');
    expect(host.form.valid).toBe(true);

    mask.onEndBitChange(0, '10');
    expect(host.form.controls.mask.value?.[0].endBit).toBe('10');

    host.form.controls.mask.disable();
    expect(mask.disabled).toBe(true);

    host.form.controls.mask.enable();
    mask.onStartBitChange(0, '');
    expect(host.form.controls.mask.invalid).toBe(true);
  });
});
