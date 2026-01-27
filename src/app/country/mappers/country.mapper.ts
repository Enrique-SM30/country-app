import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";

export class CountryMapper {
  static mapRestCountryToCountry(restCountry: RESTCountry): Country {
    return {
      cca2: restCountry.cca2,
      flag: restCountry.flag,
      flagSvg: restCountry.flags.svg,
      name: restCountry.translations['spa'].common ?? 'No Spanish Name',
      capital: restCountry.capital?.join(','),
      population: restCountry.population,
      area: restCountry.area,
      timeZones: restCountry.timezones.join(','),
    }
  }

  static mapRestCountryArrayToCountryArray(restCountryList: RESTCountry[]): Country[] {
    return restCountryList.map(this.mapRestCountryToCountry);
  }
}
