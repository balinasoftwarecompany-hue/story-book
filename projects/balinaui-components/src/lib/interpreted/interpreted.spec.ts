import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Interpreted, InterpretedItem } from './interpreted';

const defaultItems: InterpretedItem[] = [
  { label: 'Sample sequence', value: '1' },
  { label: 'Location order', value: '1' },
  { label: 'Superframe cycle', value: 'N' },
  { label: 'Overlap', value: 'no' },
  { label: 'Mask', value: 'not required' }
];

describe('Interpreted', () => {
  let component: Interpreted;
  let fixture: ComponentFixture<Interpreted>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Interpreted]
    }).compileComponents();

    fixture = TestBed.createComponent(Interpreted);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create with empty string defaults', () => {
    expect(component).toBeTruthy();
    expect(component.code).toBe('');
    expect(component.subtitle).toBe('');
    expect(component.matchBadgeLabel).toBe('');
    expect(component.items).toEqual([]);
  });

  it('should render code, subtitle, and detail items', () => {
    fixture.componentRef.setInput('code', 'C1');
    fixture.componentRef.setInput('subtitle', 'One location');
    fixture.componentRef.setInput('items', defaultItems);
    fixture.detectChanges();

    const codeEl: HTMLElement | null =
      fixture.nativeElement.querySelector('.interpreted-code');
    const subtitleEl: HTMLElement | null = fixture.nativeElement.querySelector(
      '.interpreted-subtitle'
    );
    const itemEls: NodeListOf<HTMLElement> =
      fixture.nativeElement.querySelectorAll('.interpreted-item');

    expect(codeEl?.textContent?.trim()).toBe('C1');
    expect(subtitleEl?.textContent?.trim()).toBe('One location');
    expect(itemEls.length).toBe(5);
    expect(
      fixture.nativeElement.querySelector('.interpreted-badge')
    ).toBeNull();
  });

  it('should apply matched state and render MATCH badge when matched is true', () => {
    fixture.componentRef.setInput('code', 'C1');
    fixture.componentRef.setInput('subtitle', 'One location');
    fixture.componentRef.setInput('matched', true);
    fixture.componentRef.setInput('matchBadgeLabel', 'MATCH');
    fixture.detectChanges();

    expect(
      fixture.nativeElement.classList.contains('interpreted-matched')
    ).toBe(true);

    const badgeEl: HTMLElement | null =
      fixture.nativeElement.querySelector('.interpreted-badge');
    expect(badgeEl?.textContent?.trim()).toBe('MATCH');
  });

  it('should emit matchedChange and selected when clickable and not disabled', () => {
    fixture.componentRef.setInput('clickable', true);
    fixture.componentRef.setInput('matched', false);
    fixture.detectChanges();

    const matchedEvents: boolean[] = [];
    let selectedCount = 0;

    component.matchedChange.subscribe((val) => matchedEvents.push(val));
    component.selected.subscribe(() => (selectedCount += 1));

    const cardEl: HTMLElement =
      fixture.nativeElement.querySelector('.interpreted-card');
    cardEl.click();

    expect(matchedEvents).toEqual([true]);
    expect(selectedCount).toBe(1);
  });

  it('should ignore clicks when disabled or not clickable', () => {
    const matchedEvents: boolean[] = [];
    component.matchedChange.subscribe((val) => matchedEvents.push(val));

    const cardEl: HTMLElement =
      fixture.nativeElement.querySelector('.interpreted-card');
    cardEl.click();
    expect(matchedEvents).toEqual([]);

    fixture.componentRef.setInput('clickable', true);
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    cardEl.click();
    expect(matchedEvents).toEqual([]);
  });

  it('should apply customClass to host element', () => {
    fixture.componentRef.setInput('customClass', 'my-interpreted-card');
    fixture.detectChanges();

    expect(
      fixture.nativeElement.classList.contains('my-interpreted-card')
    ).toBe(true);
  });
});
