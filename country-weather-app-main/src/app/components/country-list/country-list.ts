import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../services/country';
import { Country } from '../../models/country';
import { Router } from '@angular/router';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country-list.html',
  styleUrls: ['./country-list.css'],
})
export class CountryListComponent implements OnInit {
  allCountries: Country[] = [];
  countries: Country[] = [];
  searchText = '';
  loading = false;
  error = '';

  constructor(private countryService: CountryService, private router: Router) {}

  ngOnInit() {
    this.fetchAllCountries();
  }

  fetchAllCountries() {
    this.error = '';

    this.countryService.getAllCountries().subscribe({
      next: (res: Country[]) => {
        console.log('Loaded countries:', res.length);
        this.allCountries = res;
        this.countries = res;
      },
      error: (err) => {
        console.error('Country load error:', err);
        this.error = 'Unable to load countries at the moment. Please try again later.';
      },
    });
  }

  filterCountries() {
    const query = this.searchText.trim().toLowerCase();
    console.log('Search query:', query);
    this.error = '';
    if (!query) {
      this.countries = this.allCountries;
      return;
    }

    this.countries = this.allCountries.filter((country) =>
      country.name.common.toLowerCase().includes(query)
    );

    if (this.countries.length === 0) {
      this.error = 'No countries match your search.';
    }
  }

  search() {
    this.filterCountries();
  }

  viewDetails(country: Country) {
    this.router.navigate(['/details', country.name.common]);
  }
}
