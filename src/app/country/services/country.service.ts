import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { map, Observable, catchError, throwError, delay, of, tap, count } from 'rxjs';
import { CountryMapper } from '../mappers/country.mapper';
import { Country } from '../interfaces/country.interface';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<Region, Country[]>();

  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();


    if ( this.queryCacheCapital.has(query) ) {
      return of( this.queryCacheCapital.get(query)! );
    }

    console.log('Servidor capital')

    return this.http.get<RESTCountry[]>(API_URL + '/capital/' + query).pipe(
      map( resp => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap( countries => this.queryCacheCapital.set(query, countries)),
      catchError(error => {
        console.log('Error fetching', error);

        return throwError(()=> new Error('No se encontró un país con esa capital: ' + query));
      })
    );
  }

  searchByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if ( this.queryCacheCountry.has(query) ) {
      return of( this.queryCacheCountry.get(query)! );
    }

    console.log('Servidor country')

    return this.http.get<RESTCountry[]>(API_URL + '/name/' + query).pipe(
      map( resp => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap( countries => this.queryCacheCountry.set(query, countries)),
      delay(1000),
      catchError(error => {
        console.log('Error fetching', error);

        return throwError(()=> new Error('No se encontró un país con ese nombre: ' + query));
      })
    );
  }

  searchByCountryByAlphaCode(code: string) {
    return this.http.get<RESTCountry[]>(API_URL + '/alpha/' + code).pipe(
      map( resp => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      map( countries => countries.at(0) ),
      catchError(error => {
        console.log('Error fetching', error);

        return throwError(()=> new Error('No se encontró un país con ese codigo: ' + code));
      })
    );
  }


  searchByRegion(region: Region): Observable<Country[]> {

    if ( this.queryCacheRegion.has(region) ) {
      return of( this.queryCacheRegion.get(region)! );
    }

    console.log('Servidor country')

    return this.http.get<RESTCountry[]>(API_URL + '/region/' + region).pipe(
      map( resp => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap( countries => this.queryCacheRegion.set(region, countries)),
      catchError(error => {
        console.log('Error fetching', error);

        return throwError(()=> new Error('No se encontró un país: ' + region));
      })
    );
  }
}
