import { Directive, ElementRef, inject } from '@angular/core';
import { Motion } from './motion';

/** Tilts a card toward the pointer and moves a soft spotlight with it (mouse only). */
@Directive({
  selector: '[appTilt]',
  host: {
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'reset()',
  },
})
export class Tilt {
  private el = inject(ElementRef<HTMLElement>).nativeElement;
  private motion = inject(Motion);

  move(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || this.motion.reduced()) return;
    const r = this.el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const s = this.el.style;
    s.setProperty('--ry', (x - 0.5) * 6 + 'deg');
    s.setProperty('--rx', (0.5 - y) * 6 + 'deg');
    s.setProperty('--mx', x * 100 + '%');
    s.setProperty('--my', y * 100 + '%');
  }

  reset() {
    const s = this.el.style;
    s.setProperty('--rx', '0deg');
    s.setProperty('--ry', '0deg');
  }
}
