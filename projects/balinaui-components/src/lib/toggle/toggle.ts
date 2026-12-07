import {ChangeDetectionStrategy,Component,EventEmitter,HostBinding,Input,Output} from '@angular/core';

@Component({
  selector: 'brb-toggle',
  standalone: true,
  templateUrl: './toggle.html',
  styleUrl: './toggle.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Toggle {

  // Selected value: true = Yes, false = No
  @Input() value = false;

  // Toggle labels
  @Input() yesLabel = 'Yes';
  @Input() noLabel = 'No';

  // Component configuration
  @Input() disabled = false;
  @Input() customClass = '';
  @Input() ariaLabel = 'Toggle selection';

  // Emit selected value
  @Output() valueChange = new EventEmitter<boolean>();

  // Apply host classes
  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-toggle',
      this.customClass,
      this.disabled ? 'toggle-disabled' : ''
    ].filter(Boolean).join(' ');
  }

  // Select Yes or No
  selectValue(selectedValue: boolean): void {
    if (this.disabled || this.value === selectedValue) {
      return;
    }

    this.valueChange.emit(selectedValue);
  }
}
