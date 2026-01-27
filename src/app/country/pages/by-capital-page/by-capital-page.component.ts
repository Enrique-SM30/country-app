import { ActivatedRoute, Router } from '@angular/router';
import { Component, inject, resource, signal } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/list/country-list.component";
import { CountryService } from '../../services/country.service';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-by-capital-page',
  standalone: true,
  templateUrl: './by-capital-page.component.html',
  imports: [SearchInputComponent, CountryListComponent]
})
export class ByCapitalPageComponent {

  countryService = inject(CountryService);

  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  queryParam = this.activatedRoute.snapshot.queryParamMap.get('query') ?? '';

  query = signal(this.queryParam);

  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ( { params } ) => {
      if( !params.query ) return of([]);

      this.router.navigate(['/country/by-capital'], {
        queryParams: {
          query: params.query
        }
      })

      return this.countryService.searchByCapital(params.query);
    }
  });

  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async( { params } ) => {
  //      if( !params.query ) return [];
  //      console.log(params)
  //      return await firstValueFrom(this.countryService.searchByCapital(params.query))
  //   }
  // })

  // onSearch( query: string ){

  //   if( this.isLoading() ) return;

  //   this.isLoading.set(true);
  //   this.isError.set(null);
  //   this.countryService.searchByCapital(query).subscribe({
  //     next:( countries ) => {

  //         this.isLoading.set(false);
  //         this.countries.set(countries);

  //     },
  //     error: ( err ) => {
  //       this.isLoading.set(false);
  //       this.countries.set([]);
  //       this.isError.set('No se encontró un país con esa capital: ' + query)
  //     }
  //   })
  // }

}
