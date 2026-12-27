import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { PROJECTS, Project } from '../data';
import { Reveal } from '../shared/reveal';
import { Tilt } from '../shared/tilt';
import { isoArt } from './iso-art';

interface Card extends Project {
  svg: SafeHtml;
}

@Component({
  selector: 'app-work',
  imports: [Reveal, Tilt],
  template: `
    <section class="solid pad" id="work">
      <div class="in">
        <h2 appReveal>Selected work</h2>
        <div class="cards">
          @for (c of cards; track c.title) {
            <div class="cw" [class.w]="c.wide" [appReveal]="($index % 2) * 120">
            <article class="c" [class.w]="c.wide" appTilt>
              <div
                class="pic"
                [attr.style]="'--pb:' + c.tone"
                role="img"
                [attr.aria-label]="c.label"
                [innerHTML]="c.svg"
              ></div>
              <div class="b">
                <h3>{{ c.title }}</h3>
                <p class="who">{{ c.who }}</p>
                <p>{{ c.summary }}</p>
                @if (c.points.length) {
                  <ul>
                    @for (p of c.points; track p) {
                      <li>{{ p }}</li>
                    }
                  </ul>
                }
                <p class="tech">{{ c.tech }}</p>
              </div>
            </article>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Work {
  private sanitizer = inject(DomSanitizer);
  // The drawings are generated in iso-art.ts from fixed numbers, never from outside input.
  readonly cards: Card[] = PROJECTS.map((p) => {
    const a = isoArt(p.art);
    const svg = `<svg class="art-${p.art}" viewBox="${a.viewBox}" aria-hidden="true">${a.svg}</svg>`;
    return { ...p, svg: this.sanitizer.bypassSecurityTrustHtml(svg) };
  });
}
