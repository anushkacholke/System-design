import { ExternalWeatherAPI } from "./ExternalWeatherAPI";
import { WeatherData } from "../shared/types";

export class WeatherAdapter {

  private api: ExternalWeatherAPI;

  constructor() {
    this.api = new ExternalWeatherAPI();
  }

  getWeather(city: string): WeatherData {

    const data = this.api.fetchWeather(city);

    return {
      city: data.cityName,
      temperature: data.temp,
      weather: data.condition
    };
  }
}