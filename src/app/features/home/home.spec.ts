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
