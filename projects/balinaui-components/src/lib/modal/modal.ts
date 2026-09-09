import {Component,Input,Output,EventEmitter,HostBinding,HostListener} from '@angular/core';

@Component({
  selector: 'brb-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {

  // INPUTS

  @Input() title: string = '';

  @Input() description: string = '';

  @Input() isOpen: boolean = false;

  @Input() customClass: string = '';

  @Input() showCloseButton: boolean = true;

  @Input() closeOnBackdropClick: boolean = true;

  @Input() closeOnEscape: boolean = true;

  @Input() disabled: boolean = false;


  // HOST CLASSES
  @HostBinding('class')
  get hostClasses(): string {

    return [
      this.customClass,

      this.isOpen
        ? 'modal-open'
        : 'modal-closed',

      this.disabled
        ? 'modal-disabled'
        : ''
    ]
      .filter(Boolean)
      .join(' ');
  }

  // EVENTS

  @Output()
  opened = new EventEmitter<void>();

  @Output()
  closed = new EventEmitter<void>();

  @Output()
  backdropClick =
    new EventEmitter<MouseEvent>();


  // OPEN
 
  open(): void {

    if (this.disabled || this.isOpen) {
      return;
    }

    this.isOpen = true;

    this.opened.emit();
  }


  // CLOSE
  close(): void {

    if (this.disabled || !this.isOpen) {
      return;
    }

    this.isOpen = false;

    this.closed.emit();
  }


  // BACKDROP CLICK

  onBackdropClick(
    event: MouseEvent
  ): void {

    if (
      this.disabled ||
      !this.closeOnBackdropClick
    ) {
      return;
    }

    const target =
      event.target as HTMLElement;

    const currentTarget =
      event.currentTarget as HTMLElement;

    if (target === currentTarget) {

      this.backdropClick.emit(event);

      this.close();
    }
  }


  // ESCAPE

  @HostListener(
    'document:keydown.escape'
  )
  onEscape(): void {

    if (
      this.isOpen &&
      this.closeOnEscape &&
      !this.disabled
    ) {

      this.close();
    }
  }
}