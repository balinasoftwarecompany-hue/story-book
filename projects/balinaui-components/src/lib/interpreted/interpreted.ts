import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostBinding,
  Input,
  Output
} from '@angular/core';

import { FieldContainer } from '../field-container/field-container';

export interface InterpretedItem {
  label: string;
  value: string;
}

@Component({
  selector: 'brb-interpreted',
  standalone: true,
  imports: [FieldContainer],
  templateUrl: './interpreted.html',
  styleUrl: './interpreted.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Interpreted {
  // Header content (developer-controlled)
  @Input() code = '';
  @Input() subtitle = '';

  // Key-value detail rows
  @Input() items: InterpretedItem[] = [];

  // Matched / highlighted state
  @Input() matched = false;
  @Input() matchBadgeLabel = '';

  // Optional interactive state & customization
  @Input() clickable = false;
  @Input() disabled = false;
  @Input() customClass = '';
  @Input() ariaLabel = '';

  // Outputs
  @Output() matchedChange = new EventEmitter<boolean>();
  @Output() selected = new EventEmitter<MouseEvent>();

  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-interpreted',
      this.customClass,
      this.matched ? 'interpreted-matched' : '',
      this.clickable && !this.disabled ? 'interpreted-clickable' : '',
      this.disabled ? 'interpreted-disabled' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  get hasHeader(): boolean {
    return (
      this.code.trim().length > 0 ||
      this.subtitle.trim().length > 0 ||
      this.showMatchBadge
    );
  }

  get showMatchBadge(): boolean {
    return this.matched && this.matchBadgeLabel.trim().length > 0;
  }

  onCardClick(event: MouseEvent): void {
    if (!this.clickable || this.disabled) {
      return;
    }

    this.selected.emit(event);
    this.matchedChange.emit(!this.matched);
  }

  onCardKeydown(event: KeyboardEvent): void {
    if (!this.clickable || this.disabled) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.matchedChange.emit(!this.matched);
    }
  }
}
