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

export interface SuperframeLocationValue {
  superframeCounter: string;
  location: string;
  word: string;
  subframe: string;
  startBit: string;
  endBit: string;
}

export interface SuperframeLocationFieldErrors {
  superframeCounter?: string;
  location?: string;
  word?: string;
  subframe?: string;
  startBit?: string;
  endBit?: string;
  overall?: string;
}

export interface SuperframeLocationValidationResult {
  valid: boolean;
  errors: SuperframeLocationFieldErrors;
}

export type SuperframeLocationValidatorFn = (
  value: SuperframeLocationValue
) => SuperframeLocationFieldErrors | null;

@Component({
  selector: 'brb-superframe-location-row',
  standalone: true,
  imports: [NgTemplateOutlet, FieldContainer, Dropdown, TextBox],
  templateUrl: './superframe-location-row.html',
  styleUrl: './superframe-location-row.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SuperframeLocationRow),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useFactory: (component: SuperframeLocationRow): Validator => ({
        validate: () => component.getFormValidationErrors(),
        registerOnValidatorChange: (fn: () => void) =>
          component.registerOnValidatorChange(fn)
      }),
      deps: [forwardRef(() => SuperframeLocationRow)],
      multi: true
    }
  ]
})
export class SuperframeLocationRow
  implements OnInit, OnChanges, ControlValueAccessor
{
  // Optional container title & wrapper toggle
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() showContainer = true;

  // Field values
  @Input() superframeCounter = '';
  @Input() location = '';
  @Input() word = '';
  @Input() subframe = '';
  @Input() startBit = '';
  @Input() endBit = '';

  // Dropdown options
  @Input() superframeCounterOptions: DropdownOption[] = [];
  @Input() subframeOptions: DropdownOption[] = [];
  @Input() startBitOptions: DropdownOption[] = [];
  @Input() endBitOptions: DropdownOption[] = [];

  // Labels & placeholders (developer-controlled)
  @Input() superframeCounterLabel = '';
  @Input() locationLabel = '';
  @Input() wordLabel = '';
  @Input() subframeLabel = '';
  @Input() startBitLabel = '';
  @Input() endBitLabel = '';

  @Input() superframeCounterPlaceholder = '';
  @Input() locationPlaceholder = '';
  @Input() wordPlaceholder = '';
  @Input() subframePlaceholder = '';
  @Input() startBitPlaceholder = '';
  @Input() endBitPlaceholder = '';

  // Field-level behavior
  @Input() locationReadonly = true;
  @Input() searchableSuperframeCounter = false;
  @Input() searchableSubframe = false;
  @Input() searchableStartBit = false;
  @Input() searchableEndBit = false;

  // Component state & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() superframeCounterRequired = false;
  @Input() wordRequired = false;
  @Input() subframeRequired = false;
  @Input() startBitRequired = false;
  @Input() endBitRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: SuperframeLocationValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() superframeCounterError = '';
  @Input() locationError = '';
  @Input() wordError = '';
  @Input() subframeError = '';
  @Input() startBitError = '';
  @Input() endBitError = '';
  @Input() errorMessage = '';
  @Input() superframeCounterRequiredMessage = '';
  @Input() wordRequiredMessage = '';
  @Input() subframeRequiredMessage = '';
  @Input() startBitRequiredMessage = '';
  @Input() endBitRequiredMessage = '';

  // Outputs
  @Output() superframeCounterChange = new EventEmitter<string>();
  @Output() locationChange = new EventEmitter<string>();
  @Output() wordChange = new EventEmitter<string>();
  @Output() subframeChange = new EventEmitter<string>();
  @Output() startBitChange = new EventEmitter<string>();
  @Output() endBitChange = new EventEmitter<string>();
  @Output() valueChange = new EventEmitter<SuperframeLocationValue>();
  @Output() validationChange =
    new EventEmitter<SuperframeLocationValidationResult>();

  // Child dropdown references
  @ViewChild('superframeCounterDropdown')
  superframeCounterDropdown?: Dropdown;
  @ViewChild('subframeDropdown') subframeDropdown?: Dropdown;
  @ViewChild('startBitDropdown') startBitDropdown?: Dropdown;
  @ViewChild('endBitDropdown') endBitDropdown?: Dropdown;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: SuperframeLocationFieldErrors = {};

  private onChange: (value: SuperframeLocationValue) => void = () => {};
  private onTouched: () => void = () => {};
  private onValidatorChange: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-superframe-location-row',
      this.customClass,
      this.disabled ? 'superframe-location-disabled' : '',
      this.readonly ? 'superframe-location-readonly' : '',
      !this.showContainer ? 'superframe-location-bare' : '',
      this.hasVisibleError ? 'superframe-location-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): SuperframeLocationValue {
    return {
      superframeCounter: this.superframeCounter,
      location: this.location,
      word: this.word,
      subframe: this.subframe,
      startBit: this.startBit,
      endBit: this.endBit
    };
  }

  get isSuperframeCounterRequired(): boolean {
    return this.required || this.superframeCounterRequired;
  }

  get isWordRequired(): boolean {
    return this.required || this.wordRequired;
  }

  get isSubframeRequired(): boolean {
    return this.required || this.subframeRequired;
  }

  get isStartBitRequired(): boolean {
    return this.required || this.startBitRequired;
  }

  get isEndBitRequired(): boolean {
    return this.required || this.endBitRequired;
  }

  get fieldErrors(): SuperframeLocationFieldErrors {
    const errors: SuperframeLocationFieldErrors = {};
    const showComputed = this.validationTriggered || this.hasInteracted;

    const assign = (
      key: keyof SuperframeLocationFieldErrors,
      manual: string
    ): void => {
      const val =
        manual.trim() || (showComputed ? this.computedErrors[key] : '') || '';
      if (val) {
        errors[key] = val;
      }
    };

    assign('superframeCounter', this.superframeCounterError);
    assign('location', this.locationError);
    assign('word', this.wordError);
    assign('subframe', this.subframeError);
    assign('startBit', this.startBitError);
    assign('endBit', this.endBitError);
    assign('overall', this.errorMessage);

    return errors;
  }

  get displayedSuperframeCounterError(): string {
    return this.formatDisplayedError(this.fieldErrors.superframeCounter);
  }

  get displayedWordError(): string {
    return this.formatDisplayedError(this.fieldErrors.word);
  }

  get displayedSubframeError(): string {
    return this.formatDisplayedError(this.fieldErrors.subframe);
  }

  get displayedStartBitError(): string {
    return this.formatDisplayedError(this.fieldErrors.startBit);
  }

  get displayedEndBitError(): string {
    return this.formatDisplayedError(this.fieldErrors.endBit);
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasSuperframeCounterError(): boolean {
    return Boolean(this.fieldErrors.superframeCounter);
  }

  get hasWordError(): boolean {
    return Boolean(this.fieldErrors.word);
  }

  get hasSubframeError(): boolean {
    return Boolean(this.fieldErrors.subframe);
  }

  get hasStartBitError(): boolean {
    return Boolean(this.fieldErrors.startBit);
  }

  get hasEndBitError(): boolean {
    return Boolean(this.fieldErrors.endBit);
  }

  get hasVisibleError(): boolean {
    return Object.keys(this.fieldErrors).length > 0;
  }

  get hasOpenDropdown(): boolean {
    return Boolean(
      this.superframeCounterDropdown?.isOpen ||
        this.subframeDropdown?.isOpen ||
        this.startBitDropdown?.isOpen ||
        this.endBitDropdown?.isOpen
    );
  }

  get isValid(): boolean {
    return Object.keys(this.evaluateAllErrors()).length === 0;
  }

  ngOnInit(): void {
    this.computedErrors = this.evaluateComputedErrors();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['superframeCounter'] ||
      changes['location'] ||
      changes['word'] ||
      changes['subframe'] ||
      changes['startBit'] ||
      changes['endBit'] ||
      changes['required'] ||
      changes['superframeCounterRequired'] ||
      changes['wordRequired'] ||
      changes['subframeRequired'] ||
      changes['startBitRequired'] ||
      changes['endBitRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['superframeCounterError'] ||
      changes['wordError'] ||
      changes['subframeError'] ||
      changes['startBitError'] ||
      changes['endBitError'] ||
      changes['errorMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: SuperframeLocationValue | null): void {
    if (!value) {
      this.superframeCounter = '';
      this.location = '';
      this.word = '';
      this.subframe = '';
      this.startBit = '';
      this.endBit = '';
    } else {
      this.superframeCounter = value.superframeCounter ?? '';
      this.location = value.location ?? '';
      this.word = value.word ?? '';
      this.subframe = value.subframe ?? '';
      this.startBit = value.startBit ?? '';
      this.endBit = value.endBit ?? '';
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: SuperframeLocationValue) => void): void {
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
      ? { superframeLocation: errors }
      : null;
  }

  // Public validate()
  validate(): SuperframeLocationValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const result: SuperframeLocationValidationResult = {
      valid: Object.keys(errors).length === 0,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialValue?: Partial<SuperframeLocationValue>): void {
    this.superframeCounter = initialValue?.superframeCounter ?? '';
    this.location = initialValue?.location ?? this.location;
    this.word = initialValue?.word ?? '';
    this.subframe = initialValue?.subframe ?? '';
    this.startBit = initialValue?.startBit ?? '';
    this.endBit = initialValue?.endBit ?? '';

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.closeAllDropdowns();

    this.superframeCounterChange.emit(this.superframeCounter);
    this.locationChange.emit(this.location);
    this.wordChange.emit(this.word);
    this.subframeChange.emit(this.subframe);
    this.startBitChange.emit(this.startBit);
    this.endBitChange.emit(this.endBit);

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

  onDropdownOpenedChange(): void {
    this.cdr.markForCheck();
  }

  onSuperframeCounterChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.superframeCounter = value;
    this.superframeCounterChange.emit(value);
    this.handleUserInteraction();
  }

  onLocationChange(value: string): void {
    if (this.disabled || this.readonly || this.locationReadonly) {
      return;
    }
    this.location = value;
    this.locationChange.emit(value);
    this.handleUserInteraction();
  }

  onWordChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.word = value;
    this.wordChange.emit(value);
    this.handleUserInteraction();
  }

  onSubframeChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.subframe = value;
    this.subframeChange.emit(value);
    this.handleUserInteraction();
  }

  onStartBitChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.startBit = value;
    this.startBitChange.emit(value);
    this.handleUserInteraction();
  }

  onEndBitChange(value: string): void {
    if (this.disabled || this.readonly) {
      return;
    }
    this.endBit = value;
    this.endBitChange.emit(value);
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

  private evaluateComputedErrors(): SuperframeLocationFieldErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const errors: SuperframeLocationFieldErrors = {};

    if (
      this.isSuperframeCounterRequired &&
      this.superframeCounter.trim().length === 0
    ) {
      errors.superframeCounter =
        this.superframeCounterRequiredMessage.trim() || '__required__';
    }

    if (this.isWordRequired && this.word.trim().length === 0) {
      errors.word = this.wordRequiredMessage.trim() || '__required__';
    }

    if (this.isSubframeRequired && this.subframe.trim().length === 0) {
      errors.subframe = this.subframeRequiredMessage.trim() || '__required__';
    }

    if (this.isStartBitRequired && this.startBit.trim().length === 0) {
      errors.startBit = this.startBitRequiredMessage.trim() || '__required__';
    }

    if (this.isEndBitRequired && this.endBit.trim().length === 0) {
      errors.endBit = this.endBitRequiredMessage.trim() || '__required__';
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        (
          Object.keys(custom) as Array<keyof SuperframeLocationFieldErrors>
        ).forEach((key) => {
          if (custom[key] && !errors[key]) {
            errors[key] = custom[key];
          }
        });
      }
    }

    return errors;
  }

  private evaluateAllErrors(): SuperframeLocationFieldErrors {
    const computed = this.evaluateComputedErrors();
    const errors: SuperframeLocationFieldErrors = {};

    const merge = (
      key: keyof SuperframeLocationFieldErrors,
      manual: string
    ): void => {
      const val = manual.trim() || computed[key];
      if (val) {
        errors[key] = val;
      }
    };

    merge('superframeCounter', this.superframeCounterError);
    merge('location', this.locationError);
    merge('word', this.wordError);
    merge('subframe', this.subframeError);
    merge('startBit', this.startBitError);
    merge('endBit', this.endBitError);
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
    this.superframeCounterDropdown?.closeDropdown();
    this.subframeDropdown?.closeDropdown();
    this.startBitDropdown?.closeDropdown();
    this.endBitDropdown?.closeDropdown();
  }
}
