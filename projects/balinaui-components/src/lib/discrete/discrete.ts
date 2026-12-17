import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  forwardRef,
  HostBinding,
  HostListener,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator
} from '@angular/forms';

import { Dropdown, DropdownOption } from '../dropdown/dropdown';
import { FieldContainer } from '../field-container/field-container';
import { TextBox } from '../text-box/text-box';
import { Toggle } from '../toggle/toggle';

export interface DiscreteValue {
  discreteType: string;
  inverted: boolean;
  latch: boolean;
  oneValue: string;
  zeroValue: string;
}

export interface DiscreteFieldErrors {
  discreteType?: string;
  inverted?: string;
  latch?: string;
  oneValue?: string;
  zeroValue?: string;
  overall?: string;
}

export interface DiscreteValidationResult {
  valid: boolean;
  errors: DiscreteFieldErrors;
}

export type DiscreteValidatorFn = (
  value: DiscreteValue
) => DiscreteFieldErrors | null;

@Component({
  selector: 'brb-discrete',
  standalone: true,
  imports: [FieldContainer, Dropdown, TextBox, Toggle],
  templateUrl: './discrete.html',
  styleUrl: './discrete.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Discrete),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: Discrete): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => Discrete)],
      multi: true
    }
  ]
})
export class Discrete implements OnInit, OnChanges, ControlValueAccessor {
  // Container (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';

  // Field values
  @Input() discreteType = '';
  @Input() inverted = false;
  @Input() latch = false;
  @Input() oneValue = '';
  @Input() zeroValue = '';

  // Dropdown options
  @Input() discreteTypeOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() discreteTypeLabel = '';
  @Input() invertedLabel = '';
  @Input() latchLabel = '';
  @Input() oneValueLabel = '';
  @Input() zeroValueLabel = '';
  @Input() yesLabel = '';
  @Input() noLabel = '';

  @Input() discreteTypePlaceholder = '';
  @Input() oneValuePlaceholder = '';
  @Input() zeroValuePlaceholder = '';

  // Dropdown behavior
  @Input() searchableDiscreteType = false;

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() discreteTypeRequired = false;
  @Input() oneValueRequired = false;
  @Input() zeroValueRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: DiscreteValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() discreteTypeError = '';
  @Input() invertedError = '';
  @Input() latchError = '';
  @Input() oneValueError = '';
  @Input() zeroValueError = '';
  @Input() errorMessage = '';
  @Input() discreteTypeRequiredMessage = '';
  @Input() oneValueRequiredMessage = '';
  @Input() zeroValueRequiredMessage = '';

  // Outputs
  @Output() discreteTypeChange = new EventEmitter<string>();
  @Output() invertedChange = new EventEmitter<boolean>();
  @Output() latchChange = new EventEmitter<boolean>();
  @Output() oneValueChange = new EventEmitter<string>();
  @Output() zeroValueChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<DiscreteValue>();
  @Output() validationChange = new EventEmitter<DiscreteValidationResult>();

  // Child dropdown reference
  @ViewChild('discreteTypeDropdown') discreteTypeDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: DiscreteFieldErrors = {};

  private onChange: (value: DiscreteValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-discrete',
      this.customClass,
      this.disabled ? 'discrete-disabled' : '',
      this.readonly ? 'discrete-readonly' : '',
      this.hasVisibleError ? 'discrete-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): DiscreteValue {
    return {
      discreteType: this.discreteType,
      inverted: this.inverted,
      latch: this.latch,
      oneValue: this.oneValue,
      zeroValue: this.zeroValue
    };
  }

  get isDiscreteTypeRequired(): boolean {
    return this.required || this.discreteTypeRequired;
  }

  get isOneValueRequired(): boolean {
    return this.required || this.oneValueRequired;
  }

  get isZeroValueRequired(): boolean {
    return this.required || this.zeroValueRequired;
  }

  get fieldErrors(): DiscreteFieldErrors {
    const errors: DiscreteFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (key: keyof DiscreteFieldErrors, manual: string): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('discreteType', this.discreteTypeError);
    assign('inverted', this.invertedError);
    assign('latch', this.latchError);
    assign('oneValue', this.oneValueError);
    assign('zeroValue', this.zeroValueError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedDiscreteTypeError(): string {
    return this.formatDisplayedError(this.fieldErrors.discreteType);
  }

  get displayedInvertedError(): string {
    return this.formatDisplayedError(this.fieldErrors.inverted);
  }

  get displayedLatchError(): string {
    return this.formatDisplayedError(this.fieldErrors.latch);
  }

  get displayedOneValueError(): string {
    return this.formatDisplayedError(this.fieldErrors.oneValue);
  }

  get displayedZeroValueError(): string {
    return this.formatDisplayedError(this.fieldErrors.zeroValue);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasDiscreteTypeError(): boolean {
    return Boolean(this.fieldErrors.discreteType);
  }

  get hasInvertedError(): boolean {
    return Boolean(this.fieldErrors.inverted);
  }

  get hasLatchError(): boolean {
    return Boolean(this.fieldErrors.latch);
  }

  get hasOneValueError(): boolean {
    return Boolean(this.fieldErrors.oneValue);
  }

  get hasZeroValueError(): boolean {
    return Boolean(this.fieldErrors.zeroValue);
  }

  get hasVisibleError(): boolean {
    return Object.keys(this.fieldErrors).length > 0;
  }

  get isValid(): boolean {
    return Object.keys(this.evaluateAllErrors()).length === 0;
  }

  ngOnInit(): void {
    this.computedErrors = this.evaluateComputedErrors();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['discreteType'] ||
      changes['inverted'] ||
      changes['latch'] ||
      changes['oneValue'] ||
      changes['zeroValue'] ||
      changes['required'] ||
      changes['discreteTypeRequired'] ||
      changes['oneValueRequired'] ||
      changes['zeroValueRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['discreteTypeError'] ||
      changes['invertedError'] ||
      changes['latchError'] ||
      changes['oneValueError'] ||
      changes['zeroValueError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: DiscreteValue | null): void {
    if (!value) {
      this.discreteType = '';
      this.inverted = false;
      this.latch = false;
      this.oneValue = '';
      this.zeroValue = '';
    } else {
      this.discreteType = value.discreteType ?? '';
      this.inverted = Boolean(value.inverted);
      this.latch = Boolean(value.latch);
      this.oneValue = value.oneValue ?? '';
      this.zeroValue = value.zeroValue ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: DiscreteValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  getFormValidationErrors(): ValidationErrors | null {
    const errors = this.evaluateAllErrors();
    return Object.keys(errors).length > 0 ? { discrete: errors } : null;
  }

  // Public validate()
  validate(): DiscreteValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: DiscreteValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<DiscreteValue>): void {
    this.discreteType = initialValue?.discreteType ?? '';
    this.inverted =
      initialValue?.inverted !== undefined
        ? Boolean(initialValue.inverted)
        : false;
    this.latch =
      initialValue?.latch !== undefined ? Boolean(initialValue.latch) : false;
    this.oneValue = initialValue?.oneValue ?? '';
    this.zeroValue = initialValue?.zeroValue ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.discreteTypeDropdown?.closeDropdown();

    this.discreteTypeChange.emit(this.discreteType);
    this.invertedChange.emit(this.inverted);
    this.latchChange.emit(this.latch);
    this.oneValueChange.emit(this.oneValue);
    this.zeroValueChange.emit(this.zeroValue);

    const currentValue = this.value;
    this.onChange(currentValue);
    this.valueChange.emit(currentValue);
    this.onValidatorChange();

    this.validationChange.emit({
      valid: this.isValid,
      errors: this.fieldErrors
    });

    this.cdr.markForCheck();
  }

  @HostListener('keydown.escape')
  onEscapeKey(): void {
    this.discreteTypeDropdown?.closeDropdown();
  }

  onDiscreteTypeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.discreteType = value;
    this.discreteTypeChange.emit(value);
    this.handleUserInteraction();
  }

  onInvertedChange(value: boolean): void {
    if (this.disabled || this.readonly || value === this.inverted) {
      return;
    }
    this.inverted = value;
    this.invertedChange.emit(value);
    this.handleUserInteraction();
  }

  onLatchChange(value: boolean): void {
    if (this.disabled || this.readonly || value === this.latch) {
      return;
    }
    this.latch = value;
    this.latchChange.emit(value);
    this.handleUserInteraction();
  }

  onOneValueChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.oneValue = value;
    this.oneValueChange.emit(value);
    this.handleUserInteraction();
  }

  onZeroValueChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.zeroValue = value;
    this.zeroValueChange.emit(value);
    this.handleUserInteraction();
  }

  private handleUserInteraction(): void {
    this.hasInteracted = true;
    this.onTouched();

    const currentValue = this.value;
    this.onChange(currentValue);
    this.valueChange.emit(currentValue);

    if (this.validateOnChange) {
      this.computedErrors = this.evaluateComputedErrors();
      this.validationChange.emit({
        valid: Object.keys(this.evaluateAllErrors()).length === 0,
        errors: this.fieldErrors
      });
    }

    this.onValidatorChange();
    this.cdr.markForCheck();
  }

  private evaluateComputedErrors(): DiscreteFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: DiscreteFieldErrors = {};

    if (
      this.isDiscreteTypeRequired &&
      this.discreteType.trim().length === 0
    ) {
      errors.discreteType =
        this.discreteTypeRequiredMessage.trim() || '__required__';
    }
    if (this.isOneValueRequired && this.oneValue.trim().length === 0) {
      errors.oneValue = this.oneValueRequiredMessage.trim() || '__required__';
    }
    if (this.isZeroValueRequired && this.zeroValue.trim().length === 0) {
      errors.zeroValue =
        this.zeroValueRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (Object.keys(custom) as Array<keyof DiscreteFieldErrors>).forEach(
          (key) => {
            if (custom[key] && !errors[key]) {
              errors[key] = custom[key];
            }
          }
        );
      }
    }

    return errors;
  }

  private evaluateAllErrors(): DiscreteFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: DiscreteFieldErrors = {};

    const merge = (key: keyof DiscreteFieldErrors, manual: string): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('discreteType', this.discreteTypeError);
    merge('inverted', this.invertedError);
    merge('latch', this.latchError);
    merge('oneValue', this.oneValueError);
    merge('zeroValue', this.zeroValueError);
    merge('overall', this.errorMessage);

    return errors;
  }

  private formatDisplayedError(err?: string): string {
    if (!err || err === '__required__') {
      return '';
    }
    return err;
  }
}
