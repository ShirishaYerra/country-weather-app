import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { CountryService } from '../../services/country';
import { WeatherService } from '../../services/weather';
import { Country } from '../../models/country';

@Component({
  selector: 'app-country-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './country-detail.html',
})
export class CountryDetailsComponent implements OnInit, OnDestroy {
  country: Country | null = null;
  weather: any = null;
  loading = true;
  weatherLoading = false;
  error = '';
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private countryService: CountryService,
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const name = params.get('name');
      console.log('Route params received:', { name });
      if (name) {
        this.fetchCountry(name);
      } else {
        this.error = 'Country name not provided.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  fetchCountry(name: string) {
    console.log('Fetching country:', name);
    this.country = null;
    this.weather = null;
    this.loading = true;
    this.weatherLoading = false;
    this.error = '';
    this.cdr.markForCheck();

    this.countryService.getCountryByName(name).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res: any[]) => {
        console.log('Country API response:', res);
        if (Array.isArray(res) && res.length > 0) {
          this.country = res[0];
          this.loading = false;
          this.cdr.markForCheck();
          console.log('Country set:', this.country);
          const capital = this.country?.capital?.[0];
          if (capital) {
            this.fetchWeather(capital);
          }
        } else {
          this.error = 'Country not found';
          this.loading = false;
          this.cdr.markForCheck();
          console.log('No country found in response');
        }
      },
      error: (err) => {
        console.warn('Exact match failed, trying fallback search', err);
        this.countryService.searchCountry(name).pipe(takeUntil(this.destroy$)).subscribe({
          next: (fallbackRes: any[]) => {
            console.log('Fallback country API response:', fallbackRes);
            if (Array.isArray(fallbackRes) && fallbackRes.length > 0) {
              this.country = fallbackRes[0];
              this.loading = false;
              this.cdr.markForCheck();
              console.log('Country set from fallback:', this.country);
              const capital = this.country?.capital?.[0];
              if (capital) {
                this.fetchWeather(capital);
              }
            } else {
              this.error = 'Country not found';
              this.loading = false;
              this.cdr.markForCheck();
              console.log('No country found in fallback response');
            }
          },
          error: (fallbackErr) => {
            console.error('Fallback search failed', fallbackErr);
            this.error = 'Failed to load country';
            this.loading = false;
            this.cdr.markForCheck();
          },
        });
      },
    });
  }

  fetchWeather(city: string) {
    this.weatherLoading = true;
    this.cdr.markForCheck();
    this.weatherService.getWeather(city).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => {
        this.weather = res;
        this.weatherLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Weather fetch failed', err);
        this.weatherLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  getCurrencyName(): string {
    if (!this.country?.currencies) return 'N/A';
    const currencies = Object.values(this.country!.currencies);
    return currencies[0]?.name || 'N/A';
  }

  getCurrencySymbol(): string {
    if (!this.country?.currencies) return '';
    const currencies = Object.values(this.country!.currencies);
    return currencies[0]?.symbol || '';
  }
}