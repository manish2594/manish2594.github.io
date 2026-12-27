import { Component, ElementRef, afterNextRender, inject, viewChild, OnDestroy } from '@angular/core';
import { JOBS } from '../data';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  template: `
    <section class="exp pad" id="experience">
      <div class="in">
        <h2 appReveal>Experience</h2>
        <ol class="timeline" #line>
          @for (j of jobs; track j.years) {
            <li [appReveal]="60">
              <span class="y">{{ j.years }}</span>
              <div>
                <h3>{{ j.role }}</h3>
                {{ j.org }}
              </div>
              <span class="n">{{ j.note }}</span>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Experience implements OnDestroy {
  private line = viewChild.required<ElementRef<HTMLElement>>('line');
  private stop?: () => void;

  constructor() {
    // Fill the timeline's glowing rail as the list scrolls past the middle of the screen.
    afterNextRender(() => {
      const el = this.line().nativeElement;
      let raf = 0;
      const update = () => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
        el.style.setProperty('--p', p.toFixed(3));
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll);
      update();
      this.stop = () => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
        cancelAnimationFrame(raf);
      };
    });
  }

  readonly jobs = JOBS;

  ngOnDestroy() {
    this.stop?.();
  }
}
