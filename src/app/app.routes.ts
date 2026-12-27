import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { IngredientsPage } from './features/recipe-generator/ingredients/ingredients-page';
import { PreferencesPage } from './features/recipe-generator/preferences/preferences-page';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'generate-recipe',
    component: IngredientsPage,
  },
  {
    path: 'preferences',
    component: PreferencesPage,
  },
];
