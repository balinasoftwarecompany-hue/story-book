import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Analog, AnalogValue } from './analog';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, Analog],
  template: `
    <form [formGroup]="form">
      <brb-analog
        formControlName="analog"
        [required]="true"
        [analogTypeRequiredMessage]="'Analog type is required.'"
        [minCntRequiredMessage]="'MinCnt is required.'"
        [breakPointRequiredMessage]="'Break point is required.'"
        [arg1RequiredMessage]="'Arg 1 is required.'"
        [maxCntRequiredMessage]="'MaxCnt is required.'"
        [arg3RequiredMessage]="'Arg 3 is required.'"
        [arg2RequiredMessage]="'Arg 2 is required.'"
      ></brb-analog>
    </form>
  `
})
class AnalogFormHost {
  form = new FormGroup({
    analog: new FormControl<AnalogValue>({
      analogType: 'Linear',
      minCnt: '0',
      breakPoint: '1',
      arg1: '1.0',
      maxCnt: '4095',
      arg3: '0',
      arg2: '0'
    })
  });
}

describe('Analog', () => {
  let component: Analog;
  let fixture: ComponentFixture<Analog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Analog]
    }).compileComponents();

    fixture = TestBed.createComponent(Analog);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.analogTypeLabel).toBe('');
    expect(component.minCntLabel).toBe('');
    expect(component.breakPointLabel).toBe('');
    expect(component.helperText).toBe('');
  });

  it('should emit field and combined value changes', () => {
    const emitted: AnalogValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onAnalogTypeChange('Linear');
    component.onMinCntChange('0');
    component.onBreakPointChange('1');
    component.onArg1Change('1.0');
    component.onMaxCntChange('4095');
    component.onArg3Change('0');
    component.onArg2Change('0');

    expect(component.value).toEqual({
      analogType: 'Linear',
      minCnt: '0',
      breakPoint: '1',
      arg1: '1.0',
      maxCnt: '4095',
      arg3: '0',
      arg2: '0'
    });
    expect(emitted.length).toBe(7);
  });

  it('should validate required fields via validate()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('analogTypeRequiredMessage', 'Type required');
    fixture.componentRef.setInput('minCntRequiredMessage', 'MinCnt required');
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors.analogType).toBe('Type required');
    expect(result.errors.minCnt).toBe('MinCnt required');
    expect(fixture.nativeElement.classList.contains('analog-invalid')).toBe(
      true
    );
  });

  it('should block edits in readonly and disabled states', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onArg1Change('2.5');
    expect(component.arg1).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onArg1Change('2.5');
    expect(component.arg1).toBe('');
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({ analogType: 'Linear', breakPoint: '1' });
    fixture.detectChanges();

    expect(component.analogType).toBe('Linear');
    expect(component.breakPoint).toBe('1');
    expect(component.arg1).toBe('');
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('Analog Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [AnalogFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(AnalogFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const analog = hostFixture.debugElement.children[0].children[0]
      .componentInstance as Analog;

    expect(analog.analogType).toBe('Linear');
    expect(host.form.valid).toBe(true);

    analog.onMaxCntChange('2048');
    expect(host.form.controls.analog.value?.maxCnt).toBe('2048');

    host.form.controls.analog.disable();
    expect(analog.disabled).toBe(true);

    host.form.controls.analog.enable();
    analog.onMinCntChange('');
    expect(host.form.controls.analog.invalid).toBe(true);
  });
});
