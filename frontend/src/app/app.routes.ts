import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { AssetList } from './components/asset-list/asset-list';
import { AssetForm } from './components/asset-form/asset-form';

export const routes: Routes = [
  {
    path: '',  
    component: Dashboard
  },
  {
    path: 'assets',
    component: AssetList
  },
  {
    path: 'assets/create',
    component: AssetForm
  },
  {
    path: '**',
    redirectTo: ''
  }
];