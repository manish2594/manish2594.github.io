import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  template: `
    <section class="hero" id="top">
      <div class="in">
        <div class="t">
          <p class="role rise" style="--d: 0ms">
            <span class="dot" aria-hidden="true"></span>Technical Lead and Senior Full Stack Developer
          </p>
          <h1 aria-label="I build enterprise applications and AI-powered products.">
            @for (w of words; track $index) {
              <span class="w" aria-hidden="true"
                ><span [class.glow]="w === 'AI-powered'" [attr.style]="'--d:' + (120 + $index * 70) + 'ms'">{{ w }}</span></span
              >{{ ' ' }}
            }
          </h1>
          <p class="lead rise" style="--d: 700ms">
            Ten years across healthcare, banking, telecom and e-commerce. Today I lead a team of seven and work
            hands-on in Angular, Node.js, Python and FastAPI.
          </p>
          <div class="cta rise" style="--d: 850ms">
            <a class="btn" href="#work">See my work</a>
            <a class="btn alt" href="#contact">Contact me</a>
          </div>
        </div>
      </div>
      <a class="scroll-hint" href="#work" aria-label="Scroll to my work"><span></span></a>
    </section>
  `,
})
export class Hero {
  readonly words = 'I build enterprise applications and AI-powered products.'.split(' ');
}
