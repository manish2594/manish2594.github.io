import { Directive, ElementRef, afterNextRender, inject, input, OnDestroy } from '@angular/core';

/**
 * Adds the class `shown` once the element scrolls into view, so CSS can play an entrance.
 * Prerendered HTML stays fully visible: the hidden state only applies once
 * the browser marks the page with `html.js`, which happens before the first paint.
 */
@Directive({ selector: '[appReveal]', host: { class: 'reveal', '[attr.style]': '"--d:" + delay() + "ms"' } })
export class Reveal implements OnDestroy {
  readonly delay = input(0, { alias: 'appReveal', transform: (v: unknown) => Number(v) || 0 });
  private io?: IntersectionObserver;

  constructor() {
    const el = inject(ElementRef<HTMLElement>).nativeElement;
    afterNextRender(() => {
      this.io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              el.classList.add('shown');
              this.io?.disconnect();
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      this.io.observe(el);
    });
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
