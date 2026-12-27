import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Tracks the visitor's reduced-motion setting so every animation can respect it. */
@Injectable({ providedIn: 'root' })
export class Motion {
  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly reduced = signal(false);

  constructor() {
    if (!this.browser) return;
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    this.reduced.set(mq.matches);
    mq.addEventListener('change', (e) => this.reduced.set(e.matches));
  }
}
