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

export interface ParameterBasicInfoValue {
  mnemonic: string;
  unit: string;
  description: string;
  parameterType: string;
}

export interface ParameterBasicInfoFieldErrors {
  mnemonic?: string;
  unit?: string;
  description?: string;
  parameterType?: string;
  overall?: string;
}

export interface ParameterBasicInfoValidationResult {
  valid: boolean;
  errors: ParameterBasicInfoFieldErrors;
}

export type ParameterBasicInfoValidatorFn = (
  value: ParameterBasicInfoValue
) => ParameterBasicInfoFieldErrors | null;

@Component({
  selector: 'brb-parameter-basic-info',
  standalone: true,
  imports: [NgTemplateOutlet, FieldContainer, Dropdown, TextBox],
  templateUrl: './parameter-basic-info.html',
  styleUrl: './parameter-basic-info.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ParameterBasicInfo),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: ParameterBasicInfo): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => ParameterBasicInfo)],
      multi: true
    }
  ]
})
export class ParameterBasicInfo
  implements OnInit, OnChanges, ControlValueAccessor
{
  // Container & wrapper toggle (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() showContainer = true;

  // Field values
  @Input() mnemonic = '';
  @Input() unit = '';
  @Input() description = '';
  @Input() parameterType = '';

  // Dropdown options
  @Input() unitOptions: DropdownOption[] = [];
  @Input() parameterTypeOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() mnemonicLabel = '';
  @Input() unitLabel = '';
  @Input() descriptionLabel = '';
  @Input() parameterTypeLabel = '';

  @Input() mnemonicPlaceholder = '';
  @Input() unitPlaceholder = '';
  @Input() descriptionPlaceholder = '';
  @Input() parameterTypePlaceholder = '';

  // Dropdown behavior
  @Input() searchableUnit = true;
  @Input() searchableParameterType = false;

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() mnemonicRequired = false;
  @Input() unitRequired = false;
  @Input() descriptionRequired = false;
  @Input() parameterTypeRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: ParameterBasicInfoValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() mnemonicError = '';
  @Input() unitError = '';
  @Input() descriptionError = '';
  @Input() parameterTypeError = '';
  @Input() errorMessage = '';
  @Input() mnemonicRequiredMessage = '';
  @Input() unitRequiredMessage = '';
  @Input() descriptionRequiredMessage = '';
  @Input() parameterTypeRequiredMessage = '';

  // Outputs
  @Output() mnemonicChange = new EventEmitter<string>();
  @Output() unitChange = new EventEmitter<string>();
  @Output() descriptionChange = new EventEmitter<string>();
  @Output() parameterTypeChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<ParameterBasicInfoValue>();
  @Output() validationChange =
    new EventEmitter<ParameterBasicInfoValidationResult>();

  // Child dropdown references
  @ViewChild('unitDropdown') unitDropdown?: Dropdown;
  @ViewChild('parameterTypeDropdown') parameterTypeDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: ParameterBasicInfoFieldErrors = {};

  private onChange: (value: ParameterBasicInfoValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-parameter-basic-info',
      this.customClass,
      this.disabled ? 'parameter-basic-info-disabled' : '',
      this.readonly ? 'parameter-basic-info-readonly' : '',
      !this.showContainer ? 'parameter-basic-info-bare' : '',
      this.hasVisibleError ? 'parameter-basic-info-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): ParameterBasicInfoValue {
    return {
      mnemonic: this.mnemonic,
      unit: this.unit,
      description: this.description,
      parameterType: this.parameterType
    };
  }

  get isMnemonicRequired(): boolean {
    return this.required || this.mnemonicRequired;
  }

  get isUnitRequired(): boolean {
    return this.required || this.unitRequired;
  }

  get isDescriptionRequired(): boolean {
    return this.required || this.descriptionRequired;
  }

  get isParameterTypeRequired(): boolean {
    return this.required || this.parameterTypeRequired;
  }

  get fieldErrors(): ParameterBasicInfoFieldErrors {
    const errors: ParameterBasicInfoFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (
      key: keyof ParameterBasicInfoFieldErrors,
      manual: string
    ): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('mnemonic', this.mnemonicError);
    assign('unit', this.unitError);
    assign('description', this.descriptionError);
    assign('parameterType', this.parameterTypeError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedMnemonicError(): string {
    return this.formatDisplayedError(this.fieldErrors.mnemonic);
  }

  get displayedUnitError(): string {
    return this.formatDisplayedError(this.fieldErrors.unit);
  }

  get displayedDescriptionError(): string {
    return this.formatDisplayedError(this.fieldErrors.description);
  }

  get displayedParameterTypeError(): string {
    return this.formatDisplayedError(this.fieldErrors.parameterType);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasMnemonicError(): boolean {
    return Boolean(this.fieldErrors.mnemonic);
  }

  get hasUnitError(): boolean {
    return Boolean(this.fieldErrors.unit);
  }

  get hasDescriptionError(): boolean {
    return Boolean(this.fieldErrors.description);
  }

  get hasParameterTypeError(): boolean {
    return Boolean(this.fieldErrors.parameterType);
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
      changes['mnemonic'] ||
      changes['unit'] ||
      changes['description'] ||
      changes['parameterType'] ||
      changes['required'] ||
      changes['mnemonicRequired'] ||
      changes['unitRequired'] ||
      changes['descriptionRequired'] ||
      changes['parameterTypeRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['mnemonicError'] ||
      changes['unitError'] ||
      changes['descriptionError'] ||
      changes['parameterTypeError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: ParameterBasicInfoValue | null): void {
    if (!value) {
      this.mnemonic = '';
      this.unit = '';
      this.description = '';
      this.parameterType = '';
    } else {
      this.mnemonic = value.mnemonic ?? '';
      this.unit = value.unit ?? '';
      this.description = value.description ?? '';
      this.parameterType = value.parameterType ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: ParameterBasicInfoValue) => void): void {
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
      ? { parameterBasicInfo: errors }
      : null;
  }

  // Public validate()
  validate(): ParameterBasicInfoValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: ParameterBasicInfoValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<ParameterBasicInfoValue>): void {
    this.mnemonic = initialValue?.mnemonic ?? '';
    this.unit = initialValue?.unit ?? '';
    this.description = initialValue?.description ?? '';
    this.parameterType = initialValue?.parameterType ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.closeAllDropdowns();

    this.mnemonicChange.emit(this.mnemonic);
    this.unitChange.emit(this.unit);
    this.descriptionChange.emit(this.description);
    this.parameterTypeChange.emit(this.parameterType);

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

  onMnemonicChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.mnemonic = value;
    this.mnemonicChange.emit(value);
    this.handleUserInteraction();
  }

  onUnitChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.unit = value;
    this.unitChange.emit(value);
    this.handleUserInteraction();
  }

  onDescriptionChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.description = value;
    this.descriptionChange.emit(value);
    this.handleUserInteraction();
  }

  onParameterTypeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.parameterType = value;
    this.parameterTypeChange.emit(value);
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

  private evaluateComputedErrors(): ParameterBasicInfoFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: ParameterBasicInfoFieldErrors = {};

    if (this.isMnemonicRequired && this.mnemonic.trim().length === 0) {
      errors.mnemonic = this.mnemonicRequiredMessage.trim() || '__required__';
    }
    if (this.isUnitRequired && this.unit.trim().length === 0) {
      errors.unit = this.unitRequiredMessage.trim() || '__required__';
    }
    if (this.isDescriptionRequired && this.description.trim().length === 0) {
      errors.description =
        this.descriptionRequiredMessage.trim() || '__required__';
    }
    if (
      this.isParameterTypeRequired &&
      this.parameterType.trim().length === 0
    ) {
      errors.parameterType =
        this.parameterTypeRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (
          Object.keys(custom) as Array<keyof ParameterBasicInfoFieldErrors>
        ).forEach((key) => {
          if (custom[key] && !errors[key]) {
            errors[key] = custom[key];
          }
        });
      }
    }

    return errors;
  }

  private evaluateAllErrors(): ParameterBasicInfoFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: ParameterBasicInfoFieldErrors = {};

    const merge = (
      key: keyof ParameterBasicInfoFieldErrors,
      manual: string
    ): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('mnemonic', this.mnemonicError);
    merge('unit', this.unitError);
    merge('description', this.descriptionError);
    merge('parameterType', this.parameterTypeError);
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
    this.unitDropdown?.closeDropdown();
    this.parameterTypeDropdown?.closeDropdown();
  }
}
