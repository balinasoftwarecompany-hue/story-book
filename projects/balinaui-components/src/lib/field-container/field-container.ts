import {ChangeDetectionStrategy,Component,HostBinding,Input} from '@angular/core';

@Component({
  selector: 'brb-field-container',
  standalone: true,
  templateUrl: './field-container.html',
  styleUrl: './field-container.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FieldContainer {

  // Optional container title
  @Input() title = '';

  // Developer custom CSS class
  @Input() customClass = '';

  // Optional accessible label when there is no title
  @Input() ariaLabel = '';

  // Apply default and developer classes
  @HostBinding('class')
  get hostClasses(): string {
    return [
      'brb-field-container',
      this.customClass
    ]
      .filter(Boolean)
      .join(' ');
  }

  // Check whether the title exists
  get hasTitle(): boolean {
    return this.title.trim().length > 0;
  }
}
