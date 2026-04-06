import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { CountryListComponent } from './app/components/country-list/country-list';
import { CountryDetailsComponent } from './app/components/country-detail/country-detail';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';  // <-- correct way

const routes: Routes = [
  { path: '', component: CountryListComponent },
  { path: 'details/:name', component: CountryDetailsComponent },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    importProvidersFrom(FormsModule)  // <-- this replaces provideForms
  ]
});