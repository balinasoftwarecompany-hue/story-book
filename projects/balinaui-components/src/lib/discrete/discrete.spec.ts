import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Discrete, DiscreteValue } from './discrete';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, Discrete],
  template: `
    <form [formGroup]="form">
      <brb-discrete
        formControlName="discrete"
        [required]="true"
        [discreteTypeRequiredMessage]="'Discrete type is required.'"
        [oneValueRequiredMessage]="'One Value is required.'"
        [zeroValueRequiredMessage]="'Zero Value is required.'"
      ></brb-discrete>
    </form>
  `
})
class DiscreteFormHost {
  form = new FormGroup({
    discrete: new FormControl<DiscreteValue>({
      discreteType: 'Single Bit',
      inverted: false,
      latch: false,
      oneValue: 'Active',
      zeroValue: 'Inactive'
    })
  });
}

describe('Discrete', () => {
  let component: Discrete;
  let fixture: ComponentFixture<Discrete>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Discrete]
    }).compileComponents();

    fixture = TestBed.createComponent(Discrete);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty label defaults', () => {
    expect(component).toBeTruthy();
    expect(component.discreteTypeLabel).toBe('');
    expect(component.invertedLabel).toBe('');
    expect(component.latchLabel).toBe('');
    expect(component.oneValueLabel).toBe('');
    expect(component.zeroValueLabel).toBe('');
  });

  it('should emit field and combined value changes', () => {
    const emitted: DiscreteValue[] = [];
    component.valueChange.subscribe((v) => emitted.push(v));

    component.onDiscreteTypeChange('Single Bit');
    component.onInvertedChange(true);
    component.onLatchChange(true);
    component.onOneValueChange('Active');
    component.onZeroValueChange('Inactive');

    expect(component.value).toEqual({
      discreteType: 'Single Bit',
      inverted: true,
      latch: true,
      oneValue: 'Active',
      zeroValue: 'Inactive'
    });
    expect(emitted.length).toBe(5);
  });

  it('should validate required fields via validate()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput(
      'discreteTypeRequiredMessage',
      'Discrete type is required.'
    );
    fixture.componentRef.setInput(
      'oneValueRequiredMessage',
      'One Value is required.'
    );
    fixture.componentRef.setInput(
      'zeroValueRequiredMessage',
      'Zero Value is required.'
    );
    fixture.detectChanges();

    const result = component.validate();
    fixture.detectChanges();

    expect(result.valid).toBe(false);
    expect(result.errors).toEqual({
      discreteType: 'Discrete type is required.',
      oneValue: 'One Value is required.',
      zeroValue: 'Zero Value is required.'
    });
    expect(fixture.nativeElement.classList.contains('discrete-invalid')).toBe(
      true
    );
  });

  it('should block edits in readonly and disabled states', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    component.onOneValueChange('On');
    expect(component.oneValue).toBe('');

    fixture.componentRef.setInput('readonly', false);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    component.onLatchChange(true);
    expect(component.latch).toBe(false);
  });

  it('should reset values and clear errors via reset()', () => {
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    component.validate();
    expect(component.hasVisibleError).toBe(true);

    component.reset({
      discreteType: 'Single Bit',
      inverted: false,
      latch: false
    });
    fixture.detectChanges();

    expect(component.value).toEqual({
      discreteType: 'Single Bit',
      inverted: false,
      latch: false,
      oneValue: '',
      zeroValue: ''
    });
    expect(component.hasVisibleError).toBe(false);
  });
});

describe('Discrete Reactive Forms Integration', () => {
  it('should sync value, disabled state, and validation with FormControl', async () => {
    await TestBed.configureTestingModule({
      imports: [DiscreteFormHost]
    }).compileComponents();

    const hostFixture = TestBed.createComponent(DiscreteFormHost);
    const host = hostFixture.componentInstance;
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const discrete = hostFixture.debugElement.children[0].children[0]
      .componentInstance as Discrete;

    expect(discrete.discreteType).toBe('Single Bit');
    expect(discrete.oneValue).toBe('Active');
    expect(host.form.valid).toBe(true);

    discrete.onInvertedChange(true);
    expect(host.form.controls.discrete.value?.inverted).toBe(true);

    host.form.controls.discrete.disable();
    expect(discrete.disabled).toBe(true);

    host.form.controls.discrete.enable();
    discrete.onZeroValueChange('');
    expect(host.form.controls.discrete.invalid).toBe(true);
  });
});
