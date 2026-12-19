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
  QueryList,
  SimpleChanges,
  ViewChildren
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

export interface FrameLocationMaskRow {
  location: string;
  startBit: string;
  endBit: string;
}

export interface FrameLocationMaskRowErrors {
  startBit?: string;
  endBit?: string;
}

export interface FrameLocationMaskErrors {
  rows?: Record<number, FrameLocationMaskRowErrors>;
  overall?: string;
}

export interface FrameLocationMaskValidationResult {
  valid: boolean;
  errors: FrameLocationMaskErrors;
}

export type FrameLocationMaskValidatorFn = (
  rows: FrameLocationMaskRow[]
) => FrameLocationMaskErrors | null;

@Component({
  selector: 'brb-frame-location-mask',
  standalone: true,
  imports: [NgTemplateOutlet, FieldContainer, Dropdown],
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
  // Container title, helper & wrapper toggle (developer-controlled)
  @Input() title = '';
  @Input() ariaLabel = '';
  @Input() helperText = '';
  @Input() showHelperText = true;
  @Input() showContainer = true;

  // Dynamic location rows (e.g. LSD, MSD, or any developer-defined locations)
  @Input() rows: FrameLocationMaskRow[] = [];

  // Dropdown options
  @Input() startBitOptions: DropdownOption[] = [];
  @Input() endBitOptions: DropdownOption[] = [];

  // Column labels & dropdown placeholders (developer-controlled)
  @Input() locationColumnLabel = '';
  @Input() startBitColumnLabel = '';
  @Input() endBitColumnLabel = '';
  @Input() startBitPlaceholder = '';
  @Input() endBitPlaceholder = '';

  // Dropdown behavior
  @Input() searchableStartBit = false;
  @Input() searchableEndBit = false;

  // Component state & customization
  @Input() disabled = false;
  @Input() readonly = false;
  @Input() customClass = '';

  // Optional validation & required-field support
  @Input() required = false;
  @Input() startBitRequired = false;
  @Input() endBitRequired = false;
  @Input() validationEnabled = true;
  @Input() validateOnChange = true;
  @Input() showErrors = true;
  @Input() validator?: FrameLocationMaskValidatorFn;

  // Customizable error states & validation messages (developer-controlled)
  @Input() rowErrors: Record<number, FrameLocationMaskRowErrors> = {};
  @Input() errorMessage = '';
  @Input() startBitRequiredMessage = '';
  @Input() endBitRequiredMessage = '';

  // Outputs
  @Output() rowsChange = new EventEmitter<FrameLocationMaskRow[]>();
  @Output() valueChange = new EventEmitter<FrameLocationMaskRow[]>();
  @Output() validationChange =
    new EventEmitter<FrameLocationMaskValidationResult>();

  // Child dropdown references
  @ViewChildren(Dropdown) dropdowns?: QueryList<Dropdown>;

  private hasInteracted = false;
  private validationTriggered = false;
  private computedErrors: FrameLocationMaskErrors = {};

  private onChange: (value: FrameLocationMaskRow[]) => void = () => {};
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
      !this.showContainer ? 'frame-location-mask-bare' : '',
      this.hasVisibleError ? 'frame-location-mask-invalid' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get value(): FrameLocationMaskRow[] {
    return this.rows.map((row) => ({ ...row }));
  }

  get hasHelperText(): boolean {
    return this.helperText.trim().length > 0;
  }

  get hasColumnHeaders(): boolean {
    return (
      this.locationColumnLabel.trim().length > 0 ||
      this.startBitColumnLabel.trim().length > 0 ||
      this.endBitColumnLabel.trim().length > 0
    );
  }

  get isStartBitRequired(): boolean {
    return this.required || this.startBitRequired;
  }

  get isEndBitRequired(): boolean {
    return this.required || this.endBitRequired;
  }

  get fieldErrors(): FrameLocationMaskErrors {
    const showComputed = this.validationTriggered || this.hasInteracted;
    return this.mergeErrors(showComputed ? this.computedErrors : {});
  }

  get displayedOverallError(): string {
    return this.formatDisplayedError(this.fieldErrors.overall);
  }

  get hasVisibleError(): boolean {
    const errs = this.fieldErrors;
    return Boolean(
      errs.overall || (errs.rows && Object.keys(errs.rows).length > 0)
    );
  }

  get isValid(): boolean {
    const errs = this.evaluateAllErrors();
    return (
      !errs.overall && (!errs.rows || Object.keys(errs.rows).length === 0)
    );
  }

  getRowStartBitError(index: number): string {
    return this.formatDisplayedError(this.fieldErrors.rows?.[index]?.startBit);
  }

  getRowEndBitError(index: number): string {
    return this.formatDisplayedError(this.fieldErrors.rows?.[index]?.endBit);
  }

  hasRowStartBitError(index: number): boolean {
    return Boolean(this.fieldErrors.rows?.[index]?.startBit);
  }

  hasRowEndBitError(index: number): boolean {
    return Boolean(this.fieldErrors.rows?.[index]?.endBit);
  }

  ngOnInit(): void {
    this.computedErrors = this.evaluateComputedErrors();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['rows'] ||
      changes['required'] ||
      changes['startBitRequired'] ||
      changes['endBitRequired'] ||
      changes['validationEnabled'] ||
      changes['validator'] ||
      changes['rowErrors'] ||
      changes['errorMessage'] ||
      changes['startBitRequiredMessage'] ||
      changes['endBitRequiredMessage']
    ) {
      this.computedErrors = this.evaluateComputedErrors();
      this.onValidatorChange();
    }
  }

  // ControlValueAccessor
  writeValue(value: FrameLocationMaskRow[] | null): void {
    if (!Array.isArray(value)) {
      this.rows = [];
    } else {
      this.rows = value.map((row) => ({
        location: row.location ?? '',
        startBit: row.startBit ?? '',
        endBit: row.endBit ?? ''
      }));
    }

    this.computedErrors = this.evaluateComputedErrors();
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: FrameLocationMaskRow[]) => void): void {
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
    const hasErr =
      Boolean(errors.overall) ||
      Boolean(errors.rows && Object.keys(errors.rows).length > 0);
    return hasErr ? { frameLocationMask: errors } : null;
  }

  // Public validate()
  validate(): FrameLocationMaskValidationResult {
    this.validationTriggered = true;
    this.computedErrors = this.evaluateComputedErrors();

    const errors = this.evaluateAllErrors();
    const hasErr =
      Boolean(errors.overall) ||
      Boolean(errors.rows && Object.keys(errors.rows).length > 0);
    const result: FrameLocationMaskValidationResult = {
      valid: !hasErr,
      errors
    };

    this.onTouched();
    this.validationChange.emit(result);
    this.cdr.markForCheck();

    return result;
  }

  // Public reset()
  reset(initialRows?: FrameLocationMaskRow[]): void {
    if (initialRows) {
      this.rows = initialRows.map((row) => ({ ...row }));
    } else {
      this.rows = this.rows.map((row) => ({
        location: row.location,
        startBit: '',
        endBit: ''
      }));
    }

    this.hasInteracted = false;
    this.validationTriggered = false;
    this.computedErrors = this.evaluateComputedErrors();

    this.closeAllDropdowns();

    const currentValue = this.value;
    this.rowsChange.emit(currentValue);
    this.valueChange.emit(currentValue);
    this.onChange(currentValue);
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

  onStartBitChange(index: number, value: string): void {
    if (this.disabled || this.readonly || !this.rows[index]) {
      return;
    }

    this.rows = this.rows.map((row, idx) =>
      idx === index ? { ...row, startBit: value } : row
    );
    this.handleUserInteraction();
  }

  onEndBitChange(index: number, value: string): void {
    if (this.disabled || this.readonly || !this.rows[index]) {
      return;
    }

    this.rows = this.rows.map((row, idx) =>
      idx === index ? { ...row, endBit: value } : row
    );
    this.handleUserInteraction();
  }

  private handleUserInteraction(): void {
    this.hasInteracted = true;
    this.onTouched();

    const currentValue = this.value;
    this.rowsChange.emit(currentValue);
    this.valueChange.emit(currentValue);
    this.onChange(currentValue);

    if (this.validateOnChange) {
      this.computedErrors = this.evaluateComputedErrors();
      this.validationChange.emit({
        valid: this.isValid,
        errors: this.fieldErrors
      });
    }

    this.onValidatorChange();
    this.cdr.markForCheck();
  }

  private evaluateComputedErrors(): FrameLocationMaskErrors {
    if (!this.validationEnabled) {
      return {};
    }

    const rowMap: Record<number, FrameLocationMaskRowErrors> = {};

    this.rows.forEach((row, index) => {
      const rowErr: FrameLocationMaskRowErrors = {};

      if (this.isStartBitRequired && row.startBit.trim().length === 0) {
        rowErr.startBit =
          this.startBitRequiredMessage.trim() || '__required__';
      }

      if (this.isEndBitRequired && row.endBit.trim().length === 0) {
        rowErr.endBit = this.endBitRequiredMessage.trim() || '__required__';
      }

      if (rowErr.startBit || rowErr.endBit) {
        rowMap[index] = rowErr;
      }
    });

    const errors: FrameLocationMaskErrors = {};
    if (Object.keys(rowMap).length > 0) {
      errors.rows = rowMap;
    }

    if (this.validator) {
      const custom = this.validator(this.value);
      if (custom) {
        if (custom.overall) {
          errors.overall = custom.overall;
        }
        if (custom.rows) {
          errors.rows = errors.rows ?? {};
          Object.keys(custom.rows).forEach((key) => {
            const idx = Number(key);
            const customRowErr = custom.rows?.[idx];
            if (customRowErr) {
              errors.rows![idx] = {
                startBit:
                  errors.rows![idx]?.startBit || customRowErr.startBit,
                endBit: errors.rows![idx]?.endBit || customRowErr.endBit
              };
            }
          });
        }
      }
    }

    return errors;
  }

  private evaluateAllErrors(): FrameLocationMaskErrors {
    return this.mergeErrors(this.evaluateComputedErrors());
  }

  private mergeErrors(
    computed: FrameLocationMaskErrors
  ): FrameLocationMaskErrors {
    const errors: FrameLocationMaskErrors = {};
    const mergedRows: Record<number, FrameLocationMaskRowErrors> = {};

    const allIndexes = new Set<number>([
      ...Object.keys(this.rowErrors || {}).map(Number),
      ...Object.keys(computed.rows || {}).map(Number)
    ]);

    allIndexes.forEach((idx) => {
      const manual = this.rowErrors?.[idx];
      const comp = computed.rows?.[idx];
      const startBit = manual?.startBit?.trim() || comp?.startBit || '';
      const endBit = manual?.endBit?.trim() || comp?.endBit || '';
      if (startBit || endBit) {
        mergedRows[idx] = {
          ...(startBit ? { startBit } : {}),
          ...(endBit ? { endBit } : {})
        };
      }
    });

    if (Object.keys(mergedRows).length > 0) {
      errors.rows = mergedRows;
    }

    const overall = this.errorMessage.trim() || computed.overall || '';
    if (overall) {
      errors.overall = overall;
    }

    return errors;
  }

  private formatDisplayedError(err?: string): string {
    if (!err || err === '__required__') {
      return '';
    }
    return err;
  }

  private closeAllDropdowns(): void {
    this.dropdowns?.forEach((dropdown) => dropdown.closeDropdown());
  }
}
