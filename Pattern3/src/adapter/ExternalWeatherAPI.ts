export class ExternalWeatherAPI {

  fetchWeather(city: string) {

    console.log("Fetching data from external REST API...");

    return {
      cityName: city,
      temp: 34,
      condition: "Sunny"
    };
  }
}