import { Component } from '@angular/core';
import { LAYERS } from '../data';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-skills',
  imports: [Reveal],
  template: `
    <section id="skills">
      @for (l of layers; track l.title) {
        <div class="step" [attr.style]="'--k:' + l.tone">
          <div class="in">
            <div class="t" appReveal>
              @if (l.heading) {
                <h2>{{ l.heading }}</h2>
              }
              <h3>{{ l.title }}</h3>
              <p>{{ l.text }}</p>
              <ul class="chips" [attr.aria-label]="l.title + ' skills'">
                @for (s of l.skills; track s) {
                  <li [attr.style]="'--i:' + $index">{{ s }}</li>
                }
              </ul>
              @if (l.extra) {
                <p class="extra">{{ l.extra }}</p>
              }
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export class Skills {
  readonly layers = LAYERS;
}
