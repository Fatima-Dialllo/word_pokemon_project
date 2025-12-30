import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  get<T>(url: string, params?: Record<string, string | number | boolean>): Observable<T> {
    let fullUrl: string;
    
    if (url.startsWith('http')) {
      fullUrl = url;
    } else if (url.startsWith('/countries')) {
      fullUrl = `${environment.countriesApiBaseUrl}${url.replace('/countries', '')}`;
    } else if (url.startsWith('/pokemons')) {
      fullUrl = `${environment.pokemonApiBaseUrl}${url.replace('/pokemons', '/pokemon')}`;
    } else if (url.startsWith('/weather')) {
      fullUrl = `https://api.open-meteo.com/v1${url.replace('/weather', '')}`;
    } else {
      fullUrl = url;
    }

    const headers = new HttpHeaders({
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    });

    const options = {
      headers,
      params: params as any
    };

    return this.http.get<T>(fullUrl, options);
  }

  post<T>(url: string, body: any): Observable<T> {
    let fullUrl: string;
    
    if (url.startsWith('http')) {
      fullUrl = url;
    } else if (url.startsWith('/countries')) {
      fullUrl = `${environment.countriesApiBaseUrl}${url.replace('/countries', '')}`;
    } else if (url.startsWith('/pokemons')) {
      fullUrl = `${environment.pokemonApiBaseUrl}${url.replace('/pokemons', '/pokemon')}`;
    } else if (url.startsWith('/weather')) {
      fullUrl = `https://api.open-meteo.com/v1${url.replace('/weather', '')}`;
    } else {
      fullUrl = url;
    }

    const headers = new HttpHeaders({
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    });

    return this.http.post<T>(fullUrl, body, { headers });
  }
}
