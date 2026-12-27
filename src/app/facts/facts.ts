import { Component } from '@angular/core';
import { STACK, STATS } from '../data';
import { CountUp } from '../shared/count-up';
import { Reveal } from '../shared/reveal';

/**
 * At a glance: four stat cards, then a ticker of the whole stack
 * that drifts sideways in two rows and pauses on hover.
 */
@Component({
  selector: 'app-facts',
  imports: [CountUp, Reveal],
  template: `
    <section class="facts" aria-label="At a glance">
      <div class="in stats">
        @for (s of stats; track s.label) {
          <div class="sw" [appReveal]="$index * 90">
            <div class="stat" [class.word]="!s.value">
              <p class="v">
                @if (s.value) {
                  <b [appCountUp]="s.value" [suffix]="s.suffix ?? ''"
                    >{{ s.value }}{{ s.suffix ?? '' }}</b
                  >
                } @else {
                  <b>{{ s.big }}</b>
                }
                <span>{{ s.label }}</span>
              </p>
              <p class="x">{{ s.text }}</p>
            </div>
          </div>
        }
      </div>
      <div class="ticker" aria-label="Stack">
        @for (row of rows; track $index; let odd = $odd) {
          <div class="row" [class.rev]="odd">
            @for (copy of [0, 1]; track copy) {
              <ul [attr.aria-hidden]="copy === 1 || odd ? 'true' : null">
                @for (t of row; track t.name) {
                  <li [class]="t.layer">{{ t.name }}</li>
                }
              </ul>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class Facts {
  readonly stats = STATS;
  readonly rows = [STACK, [...STACK].reverse()];
}
