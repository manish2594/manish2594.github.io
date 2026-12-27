import { Component } from '@angular/core';
import { FACTS } from '../data';
import { CountUp } from '../shared/count-up';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-facts',
  imports: [CountUp, Reveal],
  template: `
    <section class="facts" aria-label="At a glance">
      <div class="in">
        @for (f of facts; track f.label) {
          <div [appReveal]="$index * 90">
            <b [appCountUp]="f.value" [from]="f.from ?? 0" [prefix]="f.prefix ?? ''" [suffix]="f.suffix"
              >{{ f.prefix ?? '' }}{{ f.value }}{{ f.suffix }}</b
            >{{ f.label }}
          </div>
        }
      </div>
    </section>
  `,
})
export class Facts {
  readonly facts = FACTS;
}
