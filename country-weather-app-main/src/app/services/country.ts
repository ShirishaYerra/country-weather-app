import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Country } from '../models/country';

@Injectable({ providedIn: 'root' })
export class CountryService {
  constructor(private http: HttpClient) {}

  getAllCountries(): Observable<Country[]> {
    return this.http.get<Country[]>(
      `https://restcountries.com/v3.1/all?fields=name,flags,region,population,capital,currencies`
    );
  }

  getCountryByName(name: string): Observable<Country[]> {
    return this.http.get<Country[]>(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true&fields=name,flags,region,population,capital,currencies`
    );
  }

  searchCountry(name: string): Observable<Country[]> {
    return this.http.get<Country[]>(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fields=name,flags,region,population,capital,currencies`
    );
  }
}