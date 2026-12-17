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
import { Toggle } from '../toggle/toggle';

export interface SamplingConfigValue {
  samplePerSecond: number | null;
  wordPerSample: number | null;
  overlapBits: boolean;
}

export interface SamplingConfigFieldErrors {
  samplePerSecond?: string;
  wordPerSample?: string;
  overlapBits?: string;
  overall?: string;
}

export interface SamplingConfigValidationResult {
  valid: boolean;
  errors: SamplingConfigFieldErrors;
}

export type SamplingConfigValidatorFn = (
  value: SamplingConfigValue
) => SamplingConfigFieldErrors | null;

@Component({
  selector: 'brb-sampling-config',
  standalone: true,
  imports: [FieldContainer, Dropdown, Toggle],
  templateUrl: './sampling-config.html',
  styleUrl: './sampling-config.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SamplingConfig),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: SamplingConfig): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => SamplingConfig)],
      multi: true
    }
  ]
})
export class SamplingConfig implements OnInit, OnChanges, ControlValueAccessor {
  // Optional container title
  @Input() title = '';

  // Selected numeric values
  @Input() samplePerSecond: number | null = 2;
  @Input() wordPerSample: number | null = 1;
  @Input() overlapBits = false;

  // Numeric option configuration
  @Input() maxSamplePerSecond = 64;
  @Input() maxWordPerSample = 3;
  @Input() samplePerSecondOptions?: number[];
  @Input() wordPerSampleOptions?: number[];

  // Word Per Sample value that enables Overlap Bits
  @Input() overlapEnabledWordPerSample = 2;

  // Field labels & placeholders (developer-controlled)
  @Input() samplePerSecondLabel = '';
  @Input() wordPerSampleLabel = '';
  @Input() samplePerSecondPlaceholder = '';
  @Input() wordPerSamplePlaceholder = '';
  @Input() overlapLabel = '';
  @Input() yesLabel = '';
  @Input() noLabel = '';

  // Helper message configuration
  @Input() overlapHelperText = '';
  @Input() showHelperText = true;

  // Dropdown behavior
  @Input() showSamplePerSecond = true;
  @Input() searchableSamplePerSecond = true;
  @Input() searchableWordPerSample = false;

  // State & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';
  @Input() ariaLabel = '';

  // Optional validation & required-field inputs
  @Input() required = false;
  @Input() samplePerSecondRequired = false;
  @Input() wordPerSampleRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: SamplingConfigValidatorFn;

  // Customizable manual error states & validation messages (developer-controlled)
  @Input() samplePerSecondError = '';
  @Input() wordPerSampleError = '';
  @Input() overlapBitsError = '';
  @Input() errorMessage = '';
  @Input() samplePerSecondRequiredMessage = '';
  @Input() wordPerSampleRequiredMessage = '';
  @Input() invalidOptionMessage = '';

  // Outputs
  @Output() samplePerSecondChange = new EventEmitter<number | null>();
  @Output() wordPerSampleChange = new EventEmitter<number | null>();
  @Output() overlapBitsChange = new EventEmitter<boolean>();
  @Output() valueChange = new EventEmitter<SamplingConfigValue>();
  @Output() settingsChange = new EventEmitter<SamplingConfigValue>();
  @Output() validationChange = new EventEmitter<SamplingConfigValidationResult>();

  // Child dropdown references
  @ViewChild('samplePerSecondDropdown')
  samplePerSecondDropdown?: Dropdown;

  @ViewChild('wordPerSampleDropdown')
  wordPerSampleDropdown?: Dropdown;

  // Internal form & validation state
  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: SamplingConfigFieldErrors = {};

  // ControlValueAccessor callbacks
  private onChange: (value: SamplingConfigValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  // Apply host classes
  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-sampling-config',
      this.customClass,
      this.disabled ? 'sampling-config-disabled' : '',
      this.readonly ? 'sampling-config-readonly' : '',
      this.hasVisibleError ? 'sampling-config-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  // Current combined value
  get value(): SamplingConfigValue {
    return {
      samplePerSecond: this.samplePerSecond,
      wordPerSample: this.wordPerSample,
      overlapBits: this.effectiveOverlapBits
    };
  }

  // Required flags per field
  get isSamplePerSecondRequired(): boolean {
    return this.required || this.samplePerSecondRequired;
  }

  get isWordPerSampleRequired(): boolean {
    return this.required || this.wordPerSampleRequired;
  }

  // Dropdown options for Sample Per Second (defaults to 1..64)
  get samplePerSecondDropdownOptions(): DropdownOption[] {
    const values = this.resolvedSamplePerSecondOptions;

    return values.map((num) => ({
      label: String(num),
      value: String(num)
    }));
  }

  // Dropdown options for Word Per Sample (defaults to 1..3)
  get wordPerSampleDropdownOptions(): DropdownOption[] {
    const values = this.resolvedWordPerSampleOptions;

    return values.map((num) => ({
      label: String(num),
      value: String(num)
    }));
  }

  // String representations for brb-dropdown binding
  get samplePerSecondValue(): string {
    return this.samplePerSecond !== null && this.samplePerSecond !== undefined
      ? String(this.samplePerSecond)
      : '';
  }

  get wordPerSampleValue(): string {
    return this.wordPerSample !== null && this.wordPerSample !== undefined
      ? String(this.wordPerSample)
      : '';
  }

  // Whether overlap bits toggle is available for the current Word Per Sample
  get isOverlapAvailable(): boolean {
    return this.wordPerSample === this.overlapEnabledWordPerSample;
  }

  // Whether overlap bits toggle is disabled
  get isOverlapDisabled(): boolean {
    return this.disabled || !this.isOverlapAvailable;
  }

  // Effective overlap value (always false when unavailable)
  get effectiveOverlapBits(): boolean {
    return this.isOverlapAvailable ? this.overlapBits : false;
  }

  // Helper text visibility check
  get hasHelperText(): boolean {
    return this.overlapHelperText.trim().length > 0;
  }

  // Active merged field errors (manual inputs take precedence over computed errors)
  get fieldErrors(): SamplingConfigFieldErrors {
    const errors: SamplingConfigFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    if (this.showSamplePerSecond) {
      const spsErr =
        this.samplePerSecondError.trim() ||
        (showComputed ? this.computedErrors.samplePerSecond : '') ||
        '';
      if (spsErr) {
        errors.samplePerSecond = spsErr;
      }
    }

    const wpsErr =
      this.wordPerSampleError.trim() ||
      (showComputed ? this.computedErrors.wordPerSample : '') ||
      '';
    if (wpsErr) {
      errors.wordPerSample = wpsErr;
    }

    const overlapErr =
      this.overlapBitsError.trim() ||
      (showComputed ? this.computedErrors.overlapBits : '') ||
      '';
    if (overlapErr) {
      errors.overlapBits = overlapErr;
    }

    const overallErr =
      this.errorMessage.trim() ||
      (showComputed ? this.computedErrors.overall : '') ||
      '';
    if (overallErr) {
      errors.overall = overallErr;
    }

    return errors;
  }

  // Displayable error messages (suppress internal machine keys when no message was provided)
  get displayedSamplePerSecondError(): string {
    const err = this.fieldErrors.samplePerSecond ?? '';
    return this.isInternalErrorKey(err) ? '' : err;
  }

  get displayedWordPerSampleError(): string {
    const err = this.fieldErrors.wordPerSample ?? '';
    return this.isInternalErrorKey(err) ? '' : err;
  }

  get displayedOverlapBitsError(): string {
    const err = this.fieldErrors.overlapBits ?? '';
    return this.isInternalErrorKey(err) ? '' : err;
  }

  get displayedOverallError(): string {
    const err = this.fieldErrors.overall ?? '';
    return this.isInternalErrorKey(err) ? '' : err;
  }

  // Field-level error flags
  get hasSamplePerSecondError(): boolean {
    return Boolean(this.fieldErrors.samplePerSecond);
  }

  get hasWordPerSampleError(): boolean {
    return Boolean(this.fieldErrors.wordPerSample);
  }

  get hasOverlapBitsError(): boolean {
    return Boolean(this.fieldErrors.overlapBits);
  }

  get hasOverallError(): boolean {
    return Boolean(this.fieldErrors.overall);
  }

  get hasVisibleError(): boolean {
    return (
      this.hasSamplePerSecondError ||
      this.hasWordPerSampleError ||
      this.hasOverlapBitsError ||
      this.hasOverallError
    );
  }

  // Overall validity based on current values and all active rules
  get isValid(): boolean {
    return Object.keys(this.evaluateAllErrors()).length === 0;
  }

  ngOnInit(): void {
    this.syncOverlapState();
    this.computedErrors = this.evaluateComputedErrors();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['wordPerSample'] || changes['overlapEnabledWordPerSample']) {
      this.syncOverlapState();
    }

    if (
      changes['samplePerSecond'] ||
      changes['wordPerSample'] ||
      changes['overlapBits'] ||
      changes['showSamplePerSecond'] ||
      changes['required'] ||
      changes['samplePerSecondRequired'] ||
      changes['wordPerSampleRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['samplePerSecondOptions'] ||
      changes['wordPerSampleOptions'] ||
      changes['maxSamplePerSecond'] ||
      changes['maxWordPerSample'] ||
      changes['samplePerSecondError'] ||
      changes['wordPerSampleError'] ||
      changes['overlapBitsError'] ||
      changes['errorMessage'] ||
      changes['samplePerSecondRequiredMessage'] ||
      changes['wordPerSampleRequiredMessage'] ||
      changes['invalidOptionMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor: write value from Angular FormControl
  writeValue(value: SamplingConfigValue | null): void {
    if (value === null || value === undefined) {
      this.samplePerSecond = null;
      this.wordPerSample = null;
      this.overlapBits = false;
    } else {
      this.samplePerSecond =
        value.samplePerSecond !== undefined ? value.samplePerSecond : null;
      this.wordPerSample =
        value.wordPerSample !== undefined ? value.wordPerSample : null;
      this.overlapBits = Boolean(value.overlapBits);
    }

    this.syncOverlapState();
    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  // ControlValueAccessor: register change callback
  registerOnChange(fn: (value: SamplingConfigValue) => void): void {
    this.onChange = fn;
  }

  // ControlValueAccessor: register touched callback
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  // ControlValueAccessor: toggle disabled state from FormControl
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }

  // Validator registration callback for NG_VALIDATORS
  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  // Angular Forms validation hook used by NG_VALIDATORS
  getFormValidationErrors(): ValidationErrors | null {
    const errors = this.evaluateAllErrors();
    return Object.keys(errors).length > 0 ? { samplingConfig: errors } : null;
  }

  // Public validate() method for developer-triggered validation
  validate(): SamplingConfigValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: SamplingConfigValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset() method to reset values and clear validation state
  reset(initialValue?: Partial<SamplingConfigValue>): void {
    this.samplePerSecond =
      initialValue && initialValue.samplePerSecond !== undefined
        ? initialValue.samplePerSecond
        : null;
    this.wordPerSample =
      initialValue && initialValue.wordPerSample !== undefined
        ? initialValue.wordPerSample
        : null;
    this.overlapBits =
      initialValue && initialValue.overlapBits !== undefined
        ? Boolean(initialValue.overlapBits)
        : false;

    this.syncOverlapState();
    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.samplePerSecondDropdown?.closeDropdown();
    this.wordPerSampleDropdown?.closeDropdown();

    this.samplePerSecondChange.emit(this.samplePerSecond);
    this.wordPerSampleChange.emit(this.wordPerSample);
    this.overlapBitsChange.emit(this.effectiveOverlapBits);

    const currentValue = this.value;
    this.onChange(currentValue);
    this.valueChange.emit(currentValue);
    this.settingsChange.emit(currentValue);
    this.onValidatorChange();

    this.validationChange.emit({
      valid: this.isValid,
      errors: this.fieldErrors
    });

    this.cdr.markForCheck();
  }

  // Close open dropdowns when pressing Escape
  @HostListener('keydown.escape')
  onEscapeKey(): void {
    this.samplePerSecondDropdown?.closeDropdown();
    this.wordPerSampleDropdown?.closeDropdown();
  }

  // Handle Sample Per Second selection
  onSamplePerSecondChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }

    const parsed = value === '' ? null : Number(value);
    if (parsed !== null && Number.isNaN(parsed)) {
      return;
    }

    if (parsed === this.samplePerSecond) {
      return;
    }

    this.samplePerSecond = parsed;
    this.samplePerSecondChange.emit(parsed);
    this.handleUserInteraction();
  }

  // Handle Word Per Sample selection
  onWordPerSampleChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }

    const parsed = value === '' ? null : Number(value);
    if (parsed !== null && Number.isNaN(parsed)) {
      return;
    }

    if (parsed === this.wordPerSample) {
      return;
    }

    this.wordPerSample = parsed;
    this.wordPerSampleChange.emit(parsed);

    if (!this.isOverlapAvailable && this.overlapBits) {
      this.overlapBits = false;
      this.overlapBitsChange.emit(false);
    }

    this.handleUserInteraction();
  }

  // Handle Overlap Bits toggle
  onOverlapBitsChange(value: boolean): void {
    if (this.isOverlapDisabled || this.readonly || value === this.overlapBits) {
      return;
    }

    this.overlapBits = value;
    this.overlapBitsChange.emit(value);
    this.handleUserInteraction();
  }

  private handleUserInteraction(): void {
    this.hasInteracted = true;
    this.onTouched();

    const currentValue = this.value;
    this.onChange(currentValue);
    this.valueChange.emit(currentValue);
    this.settingsChange.emit(currentValue);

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

  private get resolvedSamplePerSecondOptions(): number[] {
    return this.samplePerSecondOptions && this.samplePerSecondOptions.length > 0
      ? this.samplePerSecondOptions
      : this.buildNumberRange(this.maxSamplePerSecond);
  }

  private get resolvedWordPerSampleOptions(): number[] {
    return this.wordPerSampleOptions && this.wordPerSampleOptions.length > 0
      ? this.wordPerSampleOptions
      : this.buildNumberRange(this.maxWordPerSample);
  }

  private evaluateComputedErrors(): SamplingConfigFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: SamplingConfigFieldErrors = {};

    // Sample Per Second validation (only when visible)
    if (this.showSamplePerSecond) {
      if (
        this.isSamplePerSecondRequired &&
        (this.samplePerSecond === null || this.samplePerSecond === undefined)
      ) {
        errors.samplePerSecond =
          this.samplePerSecondRequiredMessage.trim() || '__required__';
      } else if (
        this.samplePerSecond !== null &&
        this.samplePerSecond !== undefined &&
        !this.resolvedSamplePerSecondOptions.includes(this.samplePerSecond)
      ) {
        errors.samplePerSecond =
          this.invalidOptionMessage.trim() || '__invalid_option__';
      }
    }

    // Word Per Sample validation
    if (
      this.isWordPerSampleRequired &&
      (this.wordPerSample === null || this.wordPerSample === undefined)
    ) {
      errors.wordPerSample =
        this.wordPerSampleRequiredMessage.trim() || '__required__';
    } else if (
      this.wordPerSample !== null &&
      this.wordPerSample !== undefined &&
      !this.resolvedWordPerSampleOptions.includes(this.wordPerSample)
    ) {
      errors.wordPerSample =
        this.invalidOptionMessage.trim() || '__invalid_option__';
    }

    // Optional custom developer validator
    if (this.validator) {
      const customErrors = this.validator(this.value);
      if (customErrors) {
        if (customErrors.samplePerSecond && !errors.samplePerSecond) {
          errors.samplePerSecond = customErrors.samplePerSecond;
        }
        if (customErrors.wordPerSample && !errors.wordPerSample) {
          errors.wordPerSample = customErrors.wordPerSample;
        }
        if (customErrors.overlapBits && !errors.overlapBits) {
          errors.overlapBits = customErrors.overlapBits;
        }
        if (customErrors.overall && !errors.overall) {
          errors.overall = customErrors.overall;
        }
      }
    }

    return errors;
  }

  private evaluateAllErrors(): SamplingConfigFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: SamplingConfigFieldErrors = {};

    if (this.showSamplePerSecond) {
      const sps = this.samplePerSecondError.trim() || computed.samplePerSecond;
      if (sps) {
        errors.samplePerSecond = sps;
      }
    }

    const wps = this.wordPerSampleError.trim() || computed.wordPerSample;
    if (wps) {
      errors.wordPerSample = wps;
    }

    const overlap = this.overlapBitsError.trim() || computed.overlapBits;
    if (overlap) {
      errors.overlapBits = overlap;
    }

    const overall = this.errorMessage.trim() || computed.overall;
    if (overall) {
      errors.overall = overall;
    }

    return errors;
  }

  private isInternalErrorKey(value: string): boolean {
    return value === '__required__' || value === '__invalid_option__';
  }

  private syncOverlapState(): void {
    if (!this.isOverlapAvailable && this.overlapBits) {
      this.overlapBits = false;
    }
  }

  private buildNumberRange(max: number): number[] {
    const safeMax = Math.max(1, Math.floor(max));
    return Array.from({ length: safeMax }, (_, index) => index + 1);
  }
}
