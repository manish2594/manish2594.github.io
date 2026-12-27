import { Component, afterNextRender } from '@angular/core';
import { Header } from './header/header';
import { Scene } from './scene/scene';
import { Hero } from './hero/hero';
import { Facts } from './facts/facts';
import { Work } from './work/work';
import { Experience } from './experience/experience';
import { Skills } from './skills/skills';
import { Life } from './life/life';
import { Contact } from './contact/contact';
import { PROFILES } from './data';

@Component({
  selector: 'app-root',
  imports: [Header, Scene, Hero, Facts, Work, Experience, Skills, Life, Contact],
  template: `
    <app-header />
    <app-scene />
    <main>
      <app-hero />
      <app-facts />
      <app-work />
      <app-experience />
      <app-skills />
      <app-life />
      <app-contact />
    </main>
    <footer>
      <div class="in">
        <span>Manish Kumar, Bangalore, India</span>
        <span class="links">
          @for (p of profiles; track p.label) {
            <a [href]="p.href" target="_blank" rel="noopener">{{ p.label }}</a>
          }
        </span>
        <span class="built">Built with Angular and hand-written WebGL</span>
      </div>
    </footer>
  `,
})
export class App {
  readonly profiles = PROFILES;

  constructor() {
    // Lets the CSS know the app is running, so scroll entrances can play.
    afterNextRender(() => document.documentElement.classList.add('booted'));
  }
}
