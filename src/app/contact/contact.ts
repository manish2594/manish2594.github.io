import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { EMAIL, PROFILES, RESUME } from '../data';
import { Motion } from '../shared/motion';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-contact',
  imports: [Reveal],
  template: `
    <section class="con pad" id="contact">
      <div class="blob a" aria-hidden="true"></div>
      <div class="blob b" aria-hidden="true"></div>
      <div class="in">
        <h2 appReveal>Let’s talk</h2>
        <p appReveal="80">
          I’m interested in technical lead, senior full stack and AI application roles. I’m open to
          remote work and relocation.
        </p>
        <a class="mail" [href]="'mailto:' + email" appReveal="160">{{ email }}</a>
        <button
          class="btn magnet"
          #btn
          type="button"
          (click)="copy()"
          (pointermove)="pull($event)"
          (pointerleave)="release()"
        >
          {{ label() }}
        </button>
        <a class="btn ghost" [href]="resume" download
          ><svg class="dl" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d="M10 3v10m0 0-4-4m4 4 4-4M4 16h12"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg
          >Download resume</a
        >
        <ul class="profiles" appReveal="240">
          @for (p of profiles; track p.label) {
            <li>
              <a [href]="p.href" target="_blank" rel="noopener">
                <span class="pl">{{ p.label }}</span>
                <span class="ph">{{ p.handle }}</span>
                <svg class="arrow" viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M6 14 14 6M7 6h7v7"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Contact {
  readonly email = EMAIL;
  readonly profiles = PROFILES;
  readonly resume = RESUME;
  readonly label = signal('Copy email');
  private btn = viewChild.required<ElementRef<HTMLButtonElement>>('btn');
  private motion = inject(Motion);

  async copy() {
    try {
      await navigator.clipboard.writeText(this.email);
      this.label.set('Copied');
    } catch {
      this.label.set('Select the address above to copy');
    }
    setTimeout(() => this.label.set('Copy email'), 2500);
  }

  /** The button leans a little toward the pointer, like it is being pulled. */
  pull(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || this.motion.reduced()) return;
    const b = this.btn().nativeElement;
    const r = b.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    b.style.transform = `translate(${x}px, ${y}px)`;
  }

  release() {
    this.btn().nativeElement.style.transform = '';
  }
}
