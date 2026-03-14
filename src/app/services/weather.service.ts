import { Injectable } from '@angular/core';
//import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; 
// HttpClient is used to make HTTP requests to external APIs
import { Observable } from 'rxjs'; 
// Observable is used to handle async data coming from the API
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class WeatherService {


  // API Key from OpenWeather
  private apiKey = environment.weatherApiKey;
  // Base API URL
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';


  
  // Inject HttpClient inside constructor
  constructor(private http: HttpClient) {}

   // Method to fetch weather data based on city name
  getWeather(city: string): Observable<any> {

    // Construct the API request URL
    const url = `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`;

    // Make GET request and return Observable response
    return this.http.get(url);
  }
}
