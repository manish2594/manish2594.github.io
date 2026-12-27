import { Component } from '@angular/core';
import { HOBBIES } from '../data';
import { CountUp } from '../shared/count-up';
import { Reveal } from '../shared/reveal';

/**
 * Beyond code. Each hobby row plays its own small scene on hover, keyboard focus or tap:
 * water for swimming, sinking bubbles for scuba, a curling wave for surfing,
 * a rolling skate for skating and a route drawing itself for solo travel.
 */
@Component({
  selector: 'app-life',
  imports: [CountUp, Reveal],
  template: `
    <section class="life pad">
      <div class="in">
        <h2 appReveal>Beyond code</h2>
        <div class="g">
          <div appReveal>
            <div class="big" [appCountUp]="500" suffix="+">500+</div>
            <p>people joined an event I organised and fully sponsored in 2026. I handled it from planning to execution.</p>
          </div>
          <ul class="hobbies">
            @for (h of hobbies; track h.fx) {
              <li class="fx" [class]="'fx ' + h.fx" tabindex="0" [appReveal]="$index * 70">
                <b>{{ h.name }}</b><span>{{ h.note }}</span>
                <span class="art" aria-hidden="true">
                  @switch (h.fx) {
                    @case ('swim') {
                      <i class="bub"></i><i class="bub"></i><i class="bub"></i>
                    }
                    @case ('scuba') {
                      <i class="bub"></i><i class="bub"></i><i class="bub"></i><i class="bub"></i>
                      <svg class="fish" viewBox="0 0 40 20"><path d="M2 10c8-9 20-9 28 0-8 9-20 9-28 0z" fill="#7ab0ff"/><path d="M30 10l8-7v14z" fill="#a78bfa"/><circle cx="10" cy="8.5" r="1.6" fill="#0c0818"/></svg>
                    }
                    @case ('surf') {
                      <svg class="curl" viewBox="0 0 200 60" preserveAspectRatio="none">
                        <path d="M0 60V40C30 40 50 30 70 14c14-11 34-10 40 4 4 10-4 18-12 14 10-2 10-12 2-15-14-5-26 12-32 22C78 48 110 46 140 44s46 0 60-2v18z" fill="#7ab0ff" fill-opacity=".35"/>
                      </svg>
                      <svg class="board" viewBox="0 0 60 16"><path d="M2 9c10-6 40-8 56-2-14 6-44 6-56 2z" fill="#f3cfff"/><path d="M10 8.5h40" stroke="#9450bd" stroke-width="1.5"/></svg>
                    }
                    @case ('skate') {
                      <svg class="rider" viewBox="0 0 64 40">
                        <path d="M0 14h9M2 21h7M4 28h5" stroke="#c9b8ff" stroke-width="2" stroke-linecap="round" opacity=".7"/>
                        <path d="M20 3h13l2 13c9 1 17 4 19 10v3H18z" fill="#c9b8ff"/>
                        <path d="M20 9h14" stroke="#5b3fc4" stroke-width="2.5"/>
                        <path d="M36 18l3-3M40 19l3-3M44 21l3-3" stroke="#5b3fc4" stroke-width="1.6" stroke-linecap="round"/>
                        <rect x="17" y="29" width="40" height="3" rx="1.5" fill="#8a6cf0"/>
                        @for (x of [22, 32, 42, 52]; track x) {
                          <g class="wheel"><circle [attr.cx]="x" cy="35" r="4" fill="#7ab0ff"/><path [attr.d]="'M' + (x - 4) + ' 35h8'" stroke="#162b58" stroke-width="1.5"/></g>
                        }
                      </svg>
                    }
                    @case ('travel') {
                      <svg class="route" viewBox="0 0 300 60" preserveAspectRatio="none">
                        <path class="path" d="M12 46C70 6 120 54 170 28S260 8 288 40" fill="none" stroke="#c9b8ff" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
                      </svg>
                      <i class="pin a"></i><i class="pin b"></i>
                    }
                  }
                </span>
              </li>
            }
          </ul>
        </div>
        <p class="edu" appReveal>B.Tech in Computer Science, Asansol Engineering College, West Bengal</p>
      </div>
    </section>
  `,
})
export class Life {
  readonly hobbies = HOBBIES;
}
