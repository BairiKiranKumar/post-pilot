import { Routes } from '@angular/router';
import { ComposerComponent } from './features/composer/composer.component';
import { InboxComponent } from './features/inbox/inbox.component';
import { CalendarComponent } from './features/calendar/calendar.component';
import { SettingsComponent } from './features/settings/settings.component';

export const routes: Routes = [
  { path: '', redirectTo: 'composer', pathMatch: 'full' },
  { path: 'composer', component: ComposerComponent },
  { path: 'inbox', component: InboxComponent },
  { path: 'calendar', component: CalendarComponent },
  { path: 'settings', component: SettingsComponent }
];
