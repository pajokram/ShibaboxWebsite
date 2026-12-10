import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the Shibabox profile', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('img[alt="Shibabox"]')).toBeTruthy();
    expect(compiled.querySelectorAll('nav a')).toHaveLength(3);
    expect(compiled.querySelector('nav a')?.getAttribute('href')).toBe(
      'https://shibabox.sumupstore.com/',
    );
  });

  it('should expose only the selected translation after switching languages', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const profile = fixture.nativeElement as HTMLElement;

    for (const language of ['de', 'en']) {
      profile.querySelector<HTMLButtonElement>(`button[lang="${language}"]`)!.click();
      await fixture.whenStable();

      const visibleCopy = profile.querySelectorAll('.localized-copy > :not([aria-hidden])');
      expect(visibleCopy).toHaveLength(4);
      expect([...visibleCopy].map((element) => element.getAttribute('lang'))).toEqual(
        Array(4).fill(language),
      );
      expect(profile.querySelector('button[aria-pressed="true"]')?.getAttribute('lang')).toBe(
        language,
      );
    }
  });
});
