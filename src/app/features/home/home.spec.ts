import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { Home } from './home';

/** Verifies that the root URL opens the hero with both actions in preview mode. */
it('shows the static hero at the root URL', async () => {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create();
  await harness.navigateByUrl('/', Home);
  const hero = harness.routeNativeElement!;
  const titles = hero.querySelectorAll('h1');
  expect(titles).toHaveLength(1);
  expect(titles[0].textContent).toBe('Code à Cuisine');
  const actions = hero.querySelectorAll('button[type="button"][aria-disabled="true"]');
  expect(actions).toHaveLength(2);
  expect(actions[0].textContent).toContain('Get Started');
  expect(actions[1].textContent).toContain('Go to Cookbook');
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
