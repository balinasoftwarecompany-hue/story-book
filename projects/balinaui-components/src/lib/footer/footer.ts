import {Component,Input,HostBinding} from '@angular/core';

@Component({
  selector: 'brb-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

  @Input() brand: string = '';

  @Input() copyright: string = '';

  @Input() lastUpdated: string = '';

  @Input() icon: string = '';

  @Input() showIcon: boolean = true;

  @Input() showDividers: boolean = true;

  @Input() customClass: string = '';

  @HostBinding('class')
  get hostClasses(): string {
    return [
      this.customClass,
      this.showDividers ? 'footer-dividers' : ''
    ]
      .filter(Boolean)
      .join(' ');
  }
}