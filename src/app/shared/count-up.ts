import { Directive, ElementRef, afterNextRender, inject, input, OnDestroy } from '@angular/core';
import { Motion } from './motion';

/**
 * Counts a number up from `from` to its final value the first time it scrolls into view.
 * The prerendered text already shows the final value, so nothing is lost without JavaScript.
 */
@Directive({ selector: '[appCountUp]' })
export class CountUp implements OnDestroy {
  readonly to = input.required<number>({ alias: 'appCountUp' });
  readonly from = input(0);
  readonly prefix = input('');
  readonly suffix = input('');
  private io?: IntersectionObserver;
  private raf = 0;

  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const motion = inject(Motion);
    afterNextRender(() => {
      if (motion.reduced()) return;
      const paint = (n: number) => (el.textContent = this.prefix() + n + this.suffix());
      paint(this.from());
      this.io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        this.io?.disconnect();
        const start = performance.now();
        const a = this.from();
        const b = this.to();
        const dur = 1100 + (b - a) * 25;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          paint(Math.round(a + (b - a) * eased));
          if (t < 1) this.raf = requestAnimationFrame(tick);
        };
        this.raf = requestAnimationFrame(tick);
      });
      this.io.observe(el);
    });
  }

  ngOnDestroy() {
    this.io?.disconnect();
    cancelAnimationFrame(this.raf);
  }
}
