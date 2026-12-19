import { NgTemplateOutlet } from '@angular/common';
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

export interface ParameterSanityLimitsValue {
  subType: string;
  sanityFloor: string;
  buffer: string;
  sanityCeiling: string;
}

export interface ParameterSanityLimitsFieldErrors {
  subType?: string;
  sanityFloor?: string;
  buffer?: string;
  sanityCeiling?: string;
  overall?: string;
}

export interface ParameterSanityLimitsValidationResult {
  valid: boolean;
  errors: ParameterSanityLimitsFieldErrors;
}

export type ParameterSanityLimitsValidatorFn = (
  value: ParameterSanityLimitsValue
) => ParameterSanityLimitsFieldErrors | null;

@Component({
  selector: 'brb-parameter-sanity-limits',
  standalone: true,
  imports: [NgTemplateOutlet, FieldContainer, Dropdown, TextBox],
  templateUrl: './parameter-sanity-limits.html',
  styleUrl: './parameter-sanity-limits.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ParameterSanityLimits),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: ParameterSanityLimits): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => ParameterSanityLimits)],
      multi: true
    }
  ]
})
export class ParameterSanityLimits
  implements OnInit, OnChanges, ControlValueAccessor
{
  // Container & wrapper toggle (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() showContainer = true;

  // Field values
  @Input() subType = '';
  @Input() sanityFloor = '';
  @Input() buffer = '';
  @Input() sanityCeiling = '';

  // Dropdown options
  @Input() subTypeOptions: DropdownOption[] = [];
  @Input() bufferOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() subTypeLabel = '';
  @Input() sanityFloorLabel = '';
  @Input() bufferLabel = '';
  @Input() sanityCeilingLabel = '';

  @Input() subTypePlaceholder = '';
  @Input() sanityFloorPlaceholder = '';
  @Input() bufferPlaceholder = '';
  @Input() sanityCeilingPlaceholder = '';

  // Dropdown & input behavior
  @Input() searchableSubType = false;
  @Input() searchableBuffer = false;
  @Input() sanityInputType: 'number' | 'text' = 'number';

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() subTypeRequired = false;
  @Input() sanityFloorRequired = false;
  @Input() bufferRequired = false;
  @Input() sanityCeilingRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: ParameterSanityLimitsValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() subTypeError = '';
  @Input() sanityFloorError = '';
  @Input() bufferError = '';
  @Input() sanityCeilingError = '';
  @Input() errorMessage = '';
  @Input() subTypeRequiredMessage = '';
  @Input() sanityFloorRequiredMessage = '';
  @Input() bufferRequiredMessage = '';
  @Input() sanityCeilingRequiredMessage = '';

  // Outputs
  @Output() subTypeChange = new EventEmitter<string>();
  @Output() sanityFloorChange = new EventEmitter<string>();
  @Output() bufferChange = new EventEmitter<string>();
  @Output() sanityCeilingChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<ParameterSanityLimitsValue>();
  @Output() validationChange =
    new EventEmitter<ParameterSanityLimitsValidationResult>();

  // Child dropdown references
  @ViewChild('subTypeDropdown') subTypeDropdown?: Dropdown;
  @ViewChild('bufferDropdown') bufferDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: ParameterSanityLimitsFieldErrors = {};

  private onChange: (value: ParameterSanityLimitsValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-parameter-sanity-limits',
      this.customClass,
      this.disabled ? 'parameter-sanity-limits-disabled' : '',
      this.readonly ? 'parameter-sanity-limits-readonly' : '',
      !this.showContainer ? 'parameter-sanity-limits-bare' : '',
      this.hasVisibleError ? 'parameter-sanity-limits-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): ParameterSanityLimitsValue {
    return {
      subType: this.subType,
      sanityFloor: this.sanityFloor,
      buffer: this.buffer,
      sanityCeiling: this.sanityCeiling
    };
  }

  get isSubTypeRequired(): boolean {
    return this.required || this.subTypeRequired;
  }

  get isSanityFloorRequired(): boolean {
    return this.required || this.sanityFloorRequired;
  }

  get isBufferRequired(): boolean {
    return this.required || this.bufferRequired;
  }

  get isSanityCeilingRequired(): boolean {
    return this.required || this.sanityCeilingRequired;
  }

  get fieldErrors(): ParameterSanityLimitsFieldErrors {
    const errors: ParameterSanityLimitsFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (
      key: keyof ParameterSanityLimitsFieldErrors,
      manual: string
    ): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('subType', this.subTypeError);
    assign('sanityFloor', this.sanityFloorError);
    assign('buffer', this.bufferError);
    assign('sanityCeiling', this.sanityCeilingError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedSubTypeError(): string {
    return this.formatDisplayedError(this.fieldErrors.subType);
  }

  get displayedSanityFloorError(): string {
    return this.formatDisplayedError(this.fieldErrors.sanityFloor);
  }

  get displayedBufferError(): string {
    return this.formatDisplayedError(this.fieldErrors.buffer);
  }

  get displayedSanityCeilingError(): string {
    return this.formatDisplayedError(this.fieldErrors.sanityCeiling);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasSubTypeError(): boolean {
    return Boolean(this.fieldErrors.subType);
  }

  get hasSanityFloorError(): boolean {
    return Boolean(this.fieldErrors.sanityFloor);
  }

  get hasBufferError(): boolean {
    return Boolean(this.fieldErrors.buffer);
  }

  get hasSanityCeilingError(): boolean {
    return Boolean(this.fieldErrors.sanityCeiling);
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
      changes['subType'] ||
      changes['sanityFloor'] ||
      changes['buffer'] ||
      changes['sanityCeiling'] ||
      changes['required'] ||
      changes['subTypeRequired'] ||
      changes['sanityFloorRequired'] ||
      changes['bufferRequired'] ||
      changes['sanityCeilingRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['subTypeError'] ||
      changes['sanityFloorError'] ||
      changes['bufferError'] ||
      changes['sanityCeilingError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: ParameterSanityLimitsValue | null): void {
    if (!value) {
      this.subType = '';
      this.sanityFloor = '';
      this.buffer = '';
      this.sanityCeiling = '';
    } else {
      this.subType = value.subType ?? '';
      this.sanityFloor = value.sanityFloor ?? '';
      this.buffer = value.buffer ?? '';
      this.sanityCeiling = value.sanityCeiling ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: ParameterSanityLimitsValue) => void): void {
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
    return Object.keys(errors).length > 0
      ? { parameterSanityLimits: errors }
      : null;
  }

  // Public validate()
  validate(): ParameterSanityLimitsValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: ParameterSanityLimitsValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<ParameterSanityLimitsValue>): void {
    this.subType = initialValue?.subType ?? '';
    this.sanityFloor = initialValue?.sanityFloor ?? '';
    this.buffer = initialValue?.buffer ?? '';
    this.sanityCeiling = initialValue?.sanityCeiling ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.closeAllDropdowns();

    this.subTypeChange.emit(this.subType);
    this.sanityFloorChange.emit(this.sanityFloor);
    this.bufferChange.emit(this.buffer);
    this.sanityCeilingChange.emit(this.sanityCeiling);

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

  onSubTypeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.subType = value;
    this.subTypeChange.emit(value);
    this.handleUserInteraction();
  }

  onSanityFloorChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.sanityFloor = value;
    this.sanityFloorChange.emit(value);
    this.handleUserInteraction();
  }

  onBufferChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.buffer = value;
    this.bufferChange.emit(value);
    this.handleUserInteraction();
  }

  onSanityCeilingChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.sanityCeiling = value;
    this.sanityCeilingChange.emit(value);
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

  private evaluateComputedErrors(): ParameterSanityLimitsFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: ParameterSanityLimitsFieldErrors = {};

    if (this.isSubTypeRequired && this.subType.trim().length === 0) {
      errors.subType = this.subTypeRequiredMessage.trim() || '__required__';
    }
    if (this.isSanityFloorRequired && this.sanityFloor.trim().length === 0) {
      errors.sanityFloor =
        this.sanityFloorRequiredMessage.trim() || '__required__';
    }
    if (this.isBufferRequired && this.buffer.trim().length === 0) {
      errors.buffer = this.bufferRequiredMessage.trim() || '__required__';
    }
    if (
      this.isSanityCeilingRequired &&
      this.sanityCeiling.trim().length === 0
    ) {
      errors.sanityCeiling =
        this.sanityCeilingRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (
          Object.keys(custom) as Array<keyof ParameterSanityLimitsFieldErrors>
        ).forEach((key) => {
          if (custom[key] && !errors[key]) {
            errors[key] = custom[key];
          }
        });
      }
    }

    return errors;
  }

  private evaluateAllErrors(): ParameterSanityLimitsFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: ParameterSanityLimitsFieldErrors = {};

    const merge = (
      key: keyof ParameterSanityLimitsFieldErrors,
      manual: string
    ): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('subType', this.subTypeError);
    merge('sanityFloor', this.sanityFloorError);
    merge('buffer', this.bufferError);
    merge('sanityCeiling', this.sanityCeilingError);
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
    this.subTypeDropdown?.closeDropdown();
    this.bufferDropdown?.closeDropdown();
  }
}
