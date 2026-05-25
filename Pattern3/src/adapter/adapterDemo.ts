import { WeatherAdapter } from "./WeatherAdapter";

console.log("\n===== ADAPTER PATTERN =====");

const adapter = new WeatherAdapter();

const weather = adapter.getWeather("Nagpur");

console.log("Formatted Weather Data:");
console.log(weather);