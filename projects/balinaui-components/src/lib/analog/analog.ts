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

export interface AnalogValue {
  analogType: string;
  minCnt: string;
  breakPoint: string;
  arg1: string;
  maxCnt: string;
  arg3: string;
  arg2: string;
}

export interface AnalogFieldErrors {
  analogType?: string;
  minCnt?: string;
  breakPoint?: string;
  arg1?: string;
  maxCnt?: string;
  arg3?: string;
  arg2?: string;
  overall?: string;
}

export interface AnalogValidationResult {
  valid: boolean;
  errors: AnalogFieldErrors;
}

export type AnalogValidatorFn = (
  value: AnalogValue
) => AnalogFieldErrors | null;

@Component({
  selector: 'brb-analog',
  standalone: true,
  imports: [FieldContainer, Dropdown, TextBox],
  templateUrl: './analog.html',
  styleUrl: './analog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Analog),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: Analog): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => Analog)],
      multi: true
    }
  ]
})
export class Analog implements OnInit, OnChanges, ControlValueAccessor {
  // Container & helper (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() helperText = '';
  @Input() showHelperText = true;

  // Field values
  @Input() analogType = '';
  @Input() minCnt = '';
  @Input() breakPoint = '';
  @Input() arg1 = '';
  @Input() maxCnt = '';
  @Input() arg3 = '';
  @Input() arg2 = '';

  // Dropdown options
  @Input() analogTypeOptions: DropdownOption[] = [];
  @Input() breakPointOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() analogTypeLabel = '';
  @Input() minCntLabel = '';
  @Input() breakPointLabel = '';
  @Input() arg1Label = '';
  @Input() maxCntLabel = '';
  @Input() arg3Label = '';
  @Input() arg2Label = '';

  @Input() analogTypePlaceholder = '';
  @Input() minCntPlaceholder = '';
  @Input() breakPointPlaceholder = '';
  @Input() arg1Placeholder = '';
  @Input() maxCntPlaceholder = '';
  @Input() arg3Placeholder = '';
  @Input() arg2Placeholder = '';

  // Dropdown & input behavior
  @Input() searchableAnalogType = false;
  @Input() searchableBreakPoint = false;
  @Input() numericInputType: 'number' | 'text' = 'number';

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() analogTypeRequired = false;
  @Input() minCntRequired = false;
  @Input() breakPointRequired = false;
  @Input() arg1Required = false;
  @Input() maxCntRequired = false;
  @Input() arg3Required = false;
  @Input() arg2Required = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: AnalogValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() analogTypeError = '';
  @Input() minCntError = '';
  @Input() breakPointError = '';
  @Input() arg1Error = '';
  @Input() maxCntError = '';
  @Input() arg3Error = '';
  @Input() arg2Error = '';
  @Input() errorMessage = '';
  @Input() analogTypeRequiredMessage = '';
  @Input() minCntRequiredMessage = '';
  @Input() breakPointRequiredMessage = '';
  @Input() arg1RequiredMessage = '';
  @Input() maxCntRequiredMessage = '';
  @Input() arg3RequiredMessage = '';
  @Input() arg2RequiredMessage = '';

  // Outputs
  @Output() analogTypeChange = new EventEmitter<string>();
  @Output() minCntChange = new EventEmitter<string>();
  @Output() breakPointChange = new EventEmitter<string>();
  @Output() arg1Change = new EventEmitter<string>();
  @Output() maxCntChange = new EventEmitter<string>();
  @Output() arg3Change = new EventEmitter<string>();
  @Output() arg2Change = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<AnalogValue>();
  @Output() validationChange = new EventEmitter<AnalogValidationResult>();

  // Child dropdown references
  @ViewChild('analogTypeDropdown') analogTypeDropdown?: Dropdown;
  @ViewChild('breakPointDropdown') breakPointDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: AnalogFieldErrors = {};

  private onChange: (value: AnalogValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-analog',
      this.customClass,
      this.disabled ? 'analog-disabled' : '',
      this.readonly ? 'analog-readonly' : '',
      this.hasVisibleError ? 'analog-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): AnalogValue {
    return {
      analogType: this.analogType,
      minCnt: this.minCnt,
      breakPoint: this.breakPoint,
      arg1: this.arg1,
      maxCnt: this.maxCnt,
      arg3: this.arg3,
      arg2: this.arg2
    };
  }

  get hasHelperText(): boolean {
    return this.helperText.trim().length > 0;
  }

  get isAnalogTypeRequired(): boolean {
    return this.required || this.analogTypeRequired;
  }

  get isMinCntRequired(): boolean {
    return this.required || this.minCntRequired;
  }

  get isBreakPointRequired(): boolean {
    return this.required || this.breakPointRequired;
  }

  get isArg1Required(): boolean {
    return this.required || this.arg1Required;
  }

  get isMaxCntRequired(): boolean {
    return this.required || this.maxCntRequired;
  }

  get isArg3Required(): boolean {
    return this.required || this.arg3Required;
  }

  get isArg2Required(): boolean {
    return this.required || this.arg2Required;
  }

  get fieldErrors(): AnalogFieldErrors {
    const errors: AnalogFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (key: keyof AnalogFieldErrors, manual: string): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('analogType', this.analogTypeError);
    assign('minCnt', this.minCntError);
    assign('breakPoint', this.breakPointError);
    assign('arg1', this.arg1Error);
    assign('maxCnt', this.maxCntError);
    assign('arg3', this.arg3Error);
    assign('arg2', this.arg2Error);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedAnalogTypeError(): string {
    return this.formatDisplayedError(this.fieldErrors.analogType);
  }

  get displayedMinCntError(): string {
    return this.formatDisplayedError(this.fieldErrors.minCnt);
  }

  get displayedBreakPointError(): string {
    return this.formatDisplayedError(this.fieldErrors.breakPoint);
  }

  get displayedArg1Error(): string {
    return this.formatDisplayedError(this.fieldErrors.arg1);
  }

  get displayedMaxCntError(): string {
    return this.formatDisplayedError(this.fieldErrors.maxCnt);
  }

  get displayedArg3Error(): string {
    return this.formatDisplayedError(this.fieldErrors.arg3);
  }

  get displayedArg2Error(): string {
    return this.formatDisplayedError(this.fieldErrors.arg2);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasAnalogTypeError(): boolean {
    return Boolean(this.fieldErrors.analogType);
  }

  get hasMinCntError(): boolean {
    return Boolean(this.fieldErrors.minCnt);
  }

  get hasBreakPointError(): boolean {
    return Boolean(this.fieldErrors.breakPoint);
  }

  get hasArg1Error(): boolean {
    return Boolean(this.fieldErrors.arg1);
  }

  get hasMaxCntError(): boolean {
    return Boolean(this.fieldErrors.maxCnt);
  }

  get hasArg3Error(): boolean {
    return Boolean(this.fieldErrors.arg3);
  }

  get hasArg2Error(): boolean {
    return Boolean(this.fieldErrors.arg2);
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
      changes['analogType'] ||
      changes['minCnt'] ||
      changes['breakPoint'] ||
      changes['arg1'] ||
      changes['maxCnt'] ||
      changes['arg3'] ||
      changes['arg2'] ||
      changes['required'] ||
      changes['analogTypeRequired'] ||
      changes['minCntRequired'] ||
      changes['breakPointRequired'] ||
      changes['arg1Required'] ||
      changes['maxCntRequired'] ||
      changes['arg3Required'] ||
      changes['arg2Required'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['analogTypeError'] ||
      changes['minCntError'] ||
      changes['breakPointError'] ||
      changes['arg1Error'] ||
      changes['maxCntError'] ||
      changes['arg3Error'] ||
      changes['arg2Error'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: AnalogValue | null): void {
    if (!value) {
      this.analogType = '';
      this.minCnt = '';
      this.breakPoint = '';
      this.arg1 = '';
      this.maxCnt = '';
      this.arg3 = '';
      this.arg2 = '';
    } else {
      this.analogType = value.analogType ?? '';
      this.minCnt = value.minCnt ?? '';
      this.breakPoint = value.breakPoint ?? '';
      this.arg1 = value.arg1 ?? '';
      this.maxCnt = value.maxCnt ?? '';
      this.arg3 = value.arg3 ?? '';
      this.arg2 = value.arg2 ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: AnalogValue) => void): void {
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
    return Object.keys(errors).length > 0 ? { analog: errors } : null;
  }

  // Public validate()
  validate(): AnalogValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: AnalogValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<AnalogValue>): void {
    this.analogType = initialValue?.analogType ?? '';
    this.minCnt = initialValue?.minCnt ?? '';
    this.breakPoint = initialValue?.breakPoint ?? '';
    this.arg1 = initialValue?.arg1 ?? '';
    this.maxCnt = initialValue?.maxCnt ?? '';
    this.arg3 = initialValue?.arg3 ?? '';
    this.arg2 = initialValue?.arg2 ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.closeAllDropdowns();

    this.analogTypeChange.emit(this.analogType);
    this.minCntChange.emit(this.minCnt);
    this.breakPointChange.emit(this.breakPoint);
    this.arg1Change.emit(this.arg1);
    this.maxCntChange.emit(this.maxCnt);
    this.arg3Change.emit(this.arg3);
    this.arg2Change.emit(this.arg2);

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
    this.closeAllDropdowns();
  }

  onAnalogTypeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.analogType = value;
    this.analogTypeChange.emit(value);
    this.handleUserInteraction();
  }

  onMinCntChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.minCnt = value;
    this.minCntChange.emit(value);
    this.handleUserInteraction();
  }

  onBreakPointChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.breakPoint = value;
    this.breakPointChange.emit(value);
    this.handleUserInteraction();
  }

  onArg1Change(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.arg1 = value;
    this.arg1Change.emit(value);
    this.handleUserInteraction();
  }

  onMaxCntChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.maxCnt = value;
    this.maxCntChange.emit(value);
    this.handleUserInteraction();
  }

  onArg3Change(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.arg3 = value;
    this.arg3Change.emit(value);
    this.handleUserInteraction();
  }

  onArg2Change(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.arg2 = value;
    this.arg2Change.emit(value);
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

  private evaluateComputedErrors(): AnalogFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: AnalogFieldErrors = {};

    if (this.isAnalogTypeRequired && this.analogType.trim().length === 0) {
      errors.analogType =
        this.analogTypeRequiredMessage.trim() || '__required__';
    }
    if (this.isMinCntRequired && this.minCnt.trim().length === 0) {
      errors.minCnt = this.minCntRequiredMessage.trim() || '__required__';
    }
    if (this.isBreakPointRequired && this.breakPoint.trim().length === 0) {
      errors.breakPoint =
        this.breakPointRequiredMessage.trim() || '__required__';
    }
    if (this.isArg1Required && this.arg1.trim().length === 0) {
      errors.arg1 = this.arg1RequiredMessage.trim() || '__required__';
    }
    if (this.isMaxCntRequired && this.maxCnt.trim().length === 0) {
      errors.maxCnt = this.maxCntRequiredMessage.trim() || '__required__';
    }
    if (this.isArg3Required && this.arg3.trim().length === 0) {
      errors.arg3 = this.arg3RequiredMessage.trim() || '__required__';
    }
    if (this.isArg2Required && this.arg2.trim().length === 0) {
      errors.arg2 = this.arg2RequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (Object.keys(custom) as Array<keyof AnalogFieldErrors>).forEach(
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

  private evaluateAllErrors(): AnalogFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: AnalogFieldErrors = {};

    const merge = (key: keyof AnalogFieldErrors, manual: string): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('analogType', this.analogTypeError);
    merge('minCnt', this.minCntError);
    merge('breakPoint', this.breakPointError);
    merge('arg1', this.arg1Error);
    merge('maxCnt', this.maxCntError);
    merge('arg3', this.arg3Error);
    merge('arg2', this.arg2Error);
    merge('overall', this.errorMessage);

    return errors;
  }

  private formatDisplayedError(err?: string): string {
    if (!err || err === '__required__') {
      return '';
    }
    return err;
  }

  private closeAllDropdowns(): void {
    this.analogTypeDropdown?.closeDropdown();
    this.breakPointDropdown?.closeDropdown();
  }
}
