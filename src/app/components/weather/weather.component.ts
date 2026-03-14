import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
//import { HttpClient } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { AutoCompleteModule } from 'primeng/autocomplete';
@Component({
  selector: 'app-weather',
  imports: [
    ProgressSpinnerModule,
   // HttpClient,
    InputTextModule,
    ButtonModule,
    CardModule,
    FormsModule,
    CommonModule,
    AutoCompleteModule
  ],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent {


  city: string = ''; // Stores city entered by user
  weatherData: any;  // Stores API response
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private weatherService: WeatherService) {}


  searchWeather() {

    if (!this.city) {
      return;
    }
    this.loading = true;
    this.errorMessage = '';

    // Call service method
    this.weatherService.getWeather(this.city).subscribe({

      next: (data) => {
        this.weatherData = data;
        this.loading = false;
        console.log(data);
      },

      error: (err) => {
        this.errorMessage = "City not found. Please try again.";
        this.weatherData = null;
        this.loading = false;
      }

    });

  

  }

}
