import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  computed,
  inject,
  signal,
} from '@angular/core';
import { gsap } from 'gsap';
import { Language, LanguageSwitch } from './language-switch/language-switch';

type LinkKey = 'shop' | 'email' | 'instagram';

interface SocialLink {
  key: LinkKey;
  href: string;
  icon: string;
  external: boolean;
  label: Record<Language, string>;
  description?: Record<Language, string>;
}

const CONTENT = {
  de: {
    languageLabel: 'Sprache wechseln',
    linksLabel: 'Shibabox-Links',
    introGreeting: 'Hi, wir sind',
    introText:
      'Wir sind ein kleiner Shop für Sticker, handgebundene Notizbücher, Karten und anderen kreativen Kram. Oft mit Shibas, immer mit Herz und einer gesunden Menge Quatsch.',
  },
  en: {
    languageLabel: 'Change language',
    linksLabel: 'Shibabox links',
    introGreeting: 'Hi, we’re',
    introText:
      'A small stationery business making stickers, hand-bound notebooks and cards. Often with Shibas, always with heart and a healthy amount of silliness.',
  },
} as const;

@Component({
  selector: 'app-root',
  imports: [LanguageSwitch],
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('page', { static: true }) private page!: ElementRef<HTMLElement>;

  private readonly document = inject(DOCUMENT);
  private animationContext?: gsap.Context;

  protected readonly languages: readonly Language[] = ['de', 'en'];
  protected readonly content = CONTENT;
  protected readonly language = signal<Language>(this.getInitialLanguage());
  protected readonly copy = computed(() => CONTENT[this.language()]);

  protected readonly links: readonly SocialLink[] = [
    {
      key: 'shop',
      href: 'https://shibabox.sumupstore.com/',
      icon: '/icons/shop.png',
      external: true,
      label: { de: 'Online-Shop', en: 'Online shop' },
      description: {
        de: 'Sticker, Notizbücher, Karten & mehr',
        en: 'Stickers, notebooks, cards & more',
      },
    },
    {
      key: 'instagram',
      href: 'https://www.instagram.com/shibabox_de/',
      icon: '/icons/instagram.png',
      external: true,
      label: { de: 'Instagram', en: 'Instagram' },
      description: { de: '@shibabox_de', en: '@shibabox_de' },
    },
    {
      key: 'email',
      href: 'mailto:shiba-box@gmx.de',
      icon: '/icons/mail.png',
      external: false,
      label: { de: 'E-Mail schreiben', en: 'Send an email' },
    },
  ];

  ngAfterViewInit(): void {
    this.document.documentElement.lang = this.language();

    this.animationContext = gsap.context(() => {
      const reduceMotion = this.prefersReducedMotion();

      if (reduceMotion) {
        gsap.set('[data-reveal]', { clearProps: 'all' });
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      timeline
        .from('.profile-card', { y: 18, scale: 0.99, autoAlpha: 0, duration: 0.7 })
        .from('[data-reveal]', { y: 10, autoAlpha: 0, duration: 0.45, stagger: 0.06 }, '-=0.4');
    }, this.page.nativeElement);
  }

  ngOnDestroy(): void {
    this.animationContext?.revert();
  }

  protected setLanguage(language: Language): void {
    if (language === this.language()) return;

    this.language.set(language);
    this.document.documentElement.lang = language;
  }

  private getInitialLanguage(): Language {
    if (typeof navigator === 'undefined') return 'de';
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en';
  }

  private prefersReducedMotion(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }
}
