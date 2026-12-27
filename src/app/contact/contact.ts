import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { EMAIL } from '../data';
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
          I’m interested in technical lead, senior full stack and AI application roles. I’m open to remote work and
          relocation.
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
      </div>
    </section>
  `,
})
export class Contact {
  readonly email = EMAIL;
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
