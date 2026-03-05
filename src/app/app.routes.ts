import { Routes } from '@angular/router';

import { Home  } from './pages/home/home';
import { About  } from './pages/about/about';
import { Services } from './pages/services/services';
import { Portfolio  } from './pages/portfolio/portfolio';
import { Contact } from './pages/contact/contact';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About},
  { path: 'services', component: Services },
  { path: 'portfolio', component: Portfolio},
  { path: 'contact', component: Contact },
  { path: 'admin-dashboard', component: Dashboard }
];
