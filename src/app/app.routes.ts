import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { GenerateRecipe } from './features/recipe-generator/generate-recipe/generate-recipe';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'generate-recipe',
    component: GenerateRecipe,
  },
];
