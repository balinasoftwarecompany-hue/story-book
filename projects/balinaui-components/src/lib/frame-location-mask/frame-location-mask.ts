import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  forwardRef,
  HostBinding,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator
} from '@angular/forms';

import { FieldContainer } from '../field-container/field-container';
import { TextBox } from '../text-box/text-box';

export interface FrameLocationMaskValue {
  maskLsb: string;
  maskMsb: string;
}

export interface FrameLocationMaskFieldErrors {
  maskLsb?: string;
  maskMsb?: string;
  overall?: string;
}

export interface FrameLocationMaskValidationResult {
  valid: boolean;
  errors: FrameLocationMaskFieldErrors;
}

export type FrameLocationMaskValidatorFn = (
  value: FrameLocationMaskValue
) => FrameLocationMaskFieldErrors | null;

@Component({
  selector: 'brb-frame-location-mask',
  standalone: true,
  imports: [FieldContainer, TextBox],
  templateUrl: './frame-location-mask.html',
  styleUrl: './frame-location-mask.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FrameLocationMask),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: FrameLocationMask): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => FrameLocationMask)],
      multi: true
    }
  ]
})
export class FrameLocationMask
  implements OnInit, OnChanges, ControlValueAccessor
{
  // Container title & helper (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() helperText = '';
  @Input() showHelperText = true;

  // Field values
  @Input() maskLsb = '';
  @Input() maskMsb = '';

  // Labels & placeholders (developer-controlled)
  @Input() maskLsbLabel = '';
  @Input() maskMsbLabel = '';
  @Input() maskLsbPlaceholder = '';
  @Input() maskMsbPlaceholder = '';

  // Input type
  @Input() inputType: 'text' | 'number' = 'text';

  // Component state & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() maskLsbRequired = false;
  @Input() maskMsbRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: FrameLocationMaskValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() maskLsbError = '';
  @Input() maskMsbError = '';
  @Input() errorMessage = '';
  @Input() maskLsbRequiredMessage = '';
  @Input() maskMsbRequiredMessage = '';

  // Outputs
  @Output() maskLsbChange = new EventEmitter<string>();
  @Output() maskMsbChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<FrameLocationMaskValue>();
  @Output() validationChange =
    new EventEmitter<FrameLocationMaskValidationResult>();

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: FrameLocationMaskFieldErrors = {};

  private onChange: (value: FrameLocationMaskValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-frame-location-mask',
      this.customClass,
      this.disabled ? 'frame-location-mask-disabled' : '',
      this.readonly ? 'frame-location-mask-readonly' : '',
      this.hasVisibleError ? 'frame-location-mask-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): FrameLocationMaskValue {
    return {
      maskLsb: this.maskLsb,
      maskMsb: this.maskMsb
    };
  }

  get hasHelperText(): boolean {
    return this.helperText.trim().length > 0;
  }

  get isMaskLsbRequired(): boolean {
    return this.required || this.maskLsbRequired;
  }

  get isMaskMsbRequired(): boolean {
    return this.required || this.maskMsbRequired;
  }

  get fieldErrors(): FrameLocationMaskFieldErrors {
    const errors: FrameLocationMaskFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (
      key: keyof FrameLocationMaskFieldErrors,
      manual: string
    ): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('maskLsb', this.maskLsbError);
    assign('maskMsb', this.maskMsbError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedMaskLsbError(): string {
    return this.formatDisplayedError(this.fieldErrors.maskLsb);
  }

  get displayedMaskMsbError(): string {
    return this.formatDisplayedError(this.fieldErrors.maskMsb);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasMaskLsbError(): boolean {
    return Boolean(this.fieldErrors.maskLsb);
  }

  get hasMaskMsbError(): boolean {
    return Boolean(this.fieldErrors.maskMsb);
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
      changes['maskLsb'] ||
      changes['maskMsb'] ||
      changes['required'] ||
      changes['maskLsbRequired'] ||
      changes['maskMsbRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['maskLsbError'] ||
      changes['maskMsbError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: FrameLocationMaskValue | null): void {
    if (!value) {
      this.maskLsb = '';
      this.maskMsb = '';
    } else {
      this.maskLsb = value.maskLsb ?? '';
      this.maskMsb = value.maskMsb ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: FrameLocationMaskValue) => void): void {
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
      ? { frameLocationMask: errors }
      : null;
  }

  // Public validate()
  validate(): FrameLocationMaskValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: FrameLocationMaskValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<FrameLocationMaskValue>): void {
    this.maskLsb = initialValue?.maskLsb ?? '';
    this.maskMsb = initialValue?.maskMsb ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.maskLsbChange.emit(this.maskLsb);
    this.maskMsbChange.emit(this.maskMsb);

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

  onMaskLsbChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.maskLsb = value;
    this.maskLsbChange.emit(value);
    this.handleUserInteraction();
  }

  onMaskMsbChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.maskMsb = value;
    this.maskMsbChange.emit(value);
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

  private evaluateComputedErrors(): FrameLocationMaskFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: FrameLocationMaskFieldErrors = {};

    if (this.isMaskLsbRequired && this.maskLsb.trim().length === 0) {
      errors.maskLsb = this.maskLsbRequiredMessage.trim() || '__required__';
    }

    if (this.isMaskMsbRequired && this.maskMsb.trim().length === 0) {
      errors.maskMsb = this.maskMsbRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (
          Object.keys(custom) as Array<keyof FrameLocationMaskFieldErrors>
        ).forEach((key) => {
          if (custom[key] && !errors[key]) {
            errors[key] = custom[key];
          }
        });
      }
    }

    return errors;
  }

  private evaluateAllErrors(): FrameLocationMaskFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: FrameLocationMaskFieldErrors = {};

    const merge = (
      key: keyof FrameLocationMaskFieldErrors,
      manual: string
    ): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('maskLsb', this.maskLsbError);
    merge('maskMsb', this.maskMsbError);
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
