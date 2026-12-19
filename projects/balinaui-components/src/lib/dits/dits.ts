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

export interface DitsValue {
  ditsType: string;
  sign: boolean;
  resolution: string;
  length: string;
}

export interface DitsFieldErrors {
  ditsType?: string;
  sign?: string;
  resolution?: string;
  length?: string;
  overall?: string;
}

export interface DitsValidationResult {
  valid: boolean;
  errors: DitsFieldErrors;
}

export type DitsValidatorFn = (value: DitsValue) => DitsFieldErrors | null;

@Component({
  selector: 'brb-dits',
  standalone: true,
  imports: [FieldContainer, Dropdown, TextBox, Toggle],
  templateUrl: './dits.html',
  styleUrl: './dits.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Dits),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: Dits): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => Dits)],
      multi: true
    }
  ]
})
export class Dits implements OnInit, OnChanges, ControlValueAccessor {
  // Container (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';

  // Field values
  @Input() ditsType = '';
  @Input() sign = true;
  @Input() resolution = '';
  @Input() length = '';

  // Dropdown options
  @Input() ditsTypeOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() ditsTypeLabel = '';
  @Input() signLabel = '';
  @Input() resolutionLabel = '';
  @Input() lengthLabel = '';
  @Input() yesLabel = '';
  @Input() noLabel = '';

  @Input() ditsTypePlaceholder = '';
  @Input() resolutionPlaceholder = '';
  @Input() lengthPlaceholder = '';

  // Dropdown & input behavior
  @Input() searchableDitsType = false;
  @Input() numericInputType: 'number' | 'text' = 'number';

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() ditsTypeRequired = false;
  @Input() resolutionRequired = false;
  @Input() lengthRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: DitsValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() ditsTypeError = '';
  @Input() signError = '';
  @Input() resolutionError = '';
  @Input() lengthError = '';
  @Input() errorMessage = '';
  @Input() ditsTypeRequiredMessage = '';
  @Input() resolutionRequiredMessage = '';
  @Input() lengthRequiredMessage = '';

  // Outputs
  @Output() ditsTypeChange = new EventEmitter<string>();
  @Output() signChange = new EventEmitter<boolean>();
  @Output() resolutionChange = new EventEmitter<string>();
  @Output() lengthChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<DitsValue>();
  @Output() validationChange = new EventEmitter<DitsValidationResult>();

  // Child dropdown reference
  @ViewChild('ditsTypeDropdown') ditsTypeDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: DitsFieldErrors = {};

  private onChange: (value: DitsValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-dits',
      this.customClass,
      this.disabled ? 'dits-disabled' : '',
      this.readonly ? 'dits-readonly' : '',
      this.hasVisibleError ? 'dits-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): DitsValue {
    return {
      ditsType: this.ditsType,
      sign: this.sign,
      resolution: this.resolution,
      length: this.length
    };
  }

  get isDitsTypeRequired(): boolean {
    return this.required || this.ditsTypeRequired;
  }

  get isResolutionRequired(): boolean {
    return this.required || this.resolutionRequired;
  }

  get isLengthRequired(): boolean {
    return this.required || this.lengthRequired;
  }

  get fieldErrors(): DitsFieldErrors {
    const errors: DitsFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (key: keyof DitsFieldErrors, manual: string): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('ditsType', this.ditsTypeError);
    assign('sign', this.signError);
    assign('resolution', this.resolutionError);
    assign('length', this.lengthError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedDitsTypeError(): string {
    return this.formatDisplayedError(this.fieldErrors.ditsType);
  }

  get displayedSignError(): string {
    return this.formatDisplayedError(this.fieldErrors.sign);
  }

  get displayedResolutionError(): string {
    return this.formatDisplayedError(this.fieldErrors.resolution);
  }

  get displayedLengthError(): string {
    return this.formatDisplayedError(this.fieldErrors.length);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasDitsTypeError(): boolean {
    return Boolean(this.fieldErrors.ditsType);
  }

  get hasSignError(): boolean {
    return Boolean(this.fieldErrors.sign);
  }

  get hasResolutionError(): boolean {
    return Boolean(this.fieldErrors.resolution);
  }

  get hasLengthError(): boolean {
    return Boolean(this.fieldErrors.length);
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
      changes['ditsType'] ||
      changes['sign'] ||
      changes['resolution'] ||
      changes['length'] ||
      changes['required'] ||
      changes['ditsTypeRequired'] ||
      changes['resolutionRequired'] ||
      changes['lengthRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['ditsTypeError'] ||
      changes['signError'] ||
      changes['resolutionError'] ||
      changes['lengthError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: DitsValue | null): void {
    if (!value) {
      this.ditsType = '';
      this.sign = false;
      this.resolution = '';
      this.length = '';
    } else {
      this.ditsType = value.ditsType ?? '';
      this.sign = Boolean(value.sign);
      this.resolution = value.resolution ?? '';
      this.length = value.length ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: DitsValue) => void): void {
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
    return Object.keys(errors).length > 0 ? { dits: errors } : null;
  }

  // Public validate()
  validate(): DitsValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: DitsValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<DitsValue>): void {
    this.ditsType = initialValue?.ditsType ?? '';
    this.sign = initialValue?.sign !== undefined ? Boolean(initialValue.sign) : false;
    this.resolution = initialValue?.resolution ?? '';
    this.length = initialValue?.length ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.ditsTypeDropdown?.closeDropdown();

    this.ditsTypeChange.emit(this.ditsType);
    this.signChange.emit(this.sign);
    this.resolutionChange.emit(this.resolution);
    this.lengthChange.emit(this.length);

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
    this.ditsTypeDropdown?.closeDropdown();
  }

  onDitsTypeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.ditsType = value;
    this.ditsTypeChange.emit(value);
    this.handleUserInteraction();
  }

  onSignChange(value: boolean): void {
    if (this.disabled || this.readonly || value === this.sign) {
      return;
    }
    this.sign = value;
    this.signChange.emit(value);
    this.handleUserInteraction();
  }

  onResolutionChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.resolution = value;
    this.resolutionChange.emit(value);
    this.handleUserInteraction();
  }

  onLengthChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.length = value;
    this.lengthChange.emit(value);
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

  private evaluateComputedErrors(): DitsFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: DitsFieldErrors = {};

    if (this.isDitsTypeRequired && this.ditsType.trim().length === 0) {
      errors.ditsType = this.ditsTypeRequiredMessage.trim() || '__required__';
    }
    if (this.isResolutionRequired && this.resolution.trim().length === 0) {
      errors.resolution =
        this.resolutionRequiredMessage.trim() || '__required__';
    }
    if (this.isLengthRequired && this.length.trim().length === 0) {
      errors.length = this.lengthRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (Object.keys(custom) as Array<keyof DitsFieldErrors>).forEach((key) => {
          if (custom[key] && !errors[key]) {
            errors[key] = custom[key];
          }
        });
      }
    }

    return errors;
  }

  private evaluateAllErrors(): DitsFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: DitsFieldErrors = {};

    const merge = (key: keyof DitsFieldErrors, manual: string): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('ditsType', this.ditsTypeError);
    merge('sign', this.signError);
    merge('resolution', this.resolutionError);
    merge('length', this.lengthError);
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
