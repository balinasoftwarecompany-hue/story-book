import {ChangeDetectionStrategy,Component,EventEmitter,HostBinding,HostListener,Input,Output} from '@angular/core';

@Component({
  selector: 'brb-parameters-modal',
  standalone: true,
  templateUrl: './parametersmodal.html',
  styleUrl: './parametersmodal.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ParametersModal {

  // Modal visibility
  @Input() open = false;

  // Developer customization
  @Input() customClass = '';

  // Modal configuration
  @Input() closeOnBackdrop = true;
  @Input() closeOnEscape = true;
  @Input() showCloseButton = true;

  @Input() ariaLabel = 'Dialog';

  // Modal state event
  @Output() openedChange = new EventEmitter<boolean>();

  // Preserve default and developer classes
  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-parameters-modal',
      this.customClass
    ]
      .filter(Boolean)
      .join(' ');
  }

  // Request modal closure
  closeModal(): void {
    if (!this.open) return;

    this.openedChange.emit(false);
  }

  // Handle backdrop click
  onBackdropClick(): void {
    if (!this.closeOnBackdrop) return;

    this.closeModal();
  }

  // Prevent clicks inside the modal from reaching backdrop
  onModalClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  // Handle Escape key
  @HostListener('document:keydown', ['$event'])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (!this.open || !this.closeOnEscape) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
    }
  }
}
