import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { GenerateRecipe } from '../recipe-generator/generate-recipe/generate-recipe';
import { Home } from './home';

/** Provides the application routes for every hero fixture that renders RouterLink. */
beforeEach(() => {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
});

/** Checks the hero title and the remaining inactive cookbook action. */
it('shows the hero at the root URL with only the cookbook action inactive', async () => {
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/', Home);
  const hero = harness.routeNativeElement!;
  const titles = hero.querySelectorAll('h1');
  expect(titles).toHaveLength(1);
  expect(titles[0].textContent).toBe('Code à Cuisine');
  const actions = hero.querySelectorAll('button[type="button"][aria-disabled="true"]');
  expect(actions).toHaveLength(1);
  expect(actions[0].textContent).toContain('Go to Cookbook');
});

/** Verifies the URL and the component displayed after clicking Get Started. */
it('opens the recipe generator from the hero', async () => {
  const harness = await RouterTestingHarness.create('/');
  const button = harness.routeNativeElement!.querySelector<HTMLButtonElement>('button.primary')!;
  expect(button.textContent).toContain('Get Started');
  expect(button.getAttribute('aria-disabled')).not.toBe('true');
  button.click();
  await harness.fixture.whenStable();
  expect(TestBed.inject(Router).url).toBe('/generate-recipe');
  expect(harness.routeDebugElement?.componentInstance).toBeInstanceOf(GenerateRecipe);
});

/** Keeps the plate order shared by the three-dish and widescreen layouts. */
it('renders the five decorative dishes in stacking order', () => {
  const fixture = TestBed.createComponent(Home);
  fixture.detectChanges();
  const hero: HTMLElement = fixture.nativeElement;
  const dishes = hero.querySelectorAll('.dishes img[alt=""]');
  expect(dishes).toHaveLength(5);
  expect(dishes[0].getAttribute('src')).toBe('assets/images/hero/chicken-rice-bowl.png');
  expect(dishes[1].getAttribute('src')).toBe('assets/images/hero/salmon-salad.png');
  expect(dishes[2].getAttribute('src')).toBe('assets/images/hero/steak-and-potatoes.png');
  expect(dishes[3].getAttribute('src')).toBe('assets/images/hero/grilled-chicken-quinoa-bowl.png');
  expect(dishes[4].getAttribute('src')).toBe(
    'assets/images/hero/salmon-asparagus-and-potatoes.png',
  );
});
