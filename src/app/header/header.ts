import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="top" [class.open]="open()" (keydown.escape)="open.set(false)">
      <div class="in">
        <a href="#top" class="brand"><span class="mark" aria-hidden="true"></span><b>Manish Kumar</b></a>
        <button
          id="mb"
          type="button"
          [attr.aria-expanded]="open()"
          aria-controls="nav"
          (click)="open.set(!open())"
        >
          {{ open() ? 'Close' : 'Menu' }}
        </button>
        <nav id="nav" aria-label="Main" (click)="open.set(false)">
          @for (l of links; track l.href) {
            <a [href]="l.href">{{ l.label }}</a>
          }
        </nav>
      </div>
      <div class="progress" aria-hidden="true"></div>
    </header>
  `,
})
export class Header {
  readonly open = signal(false);
  readonly links = [
    { href: '#work', label: 'Work' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ];
}
