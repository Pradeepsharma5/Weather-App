import React, { useEffect, useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

export default function WeatherApp() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [now, setNow] = useState(new Date());

  const apikey = "050de2a34ec71e6c7a825fb17340ca45";

  const getWeatherIcon = (main) => {
    switch (main) {
      case "Clear":
        return <WiDaySunny />;
      case "Clouds":
        return <WiCloudy />;
      case "Rain":
      case "Drizzle":
        return <WiRain />;
      case "Thunderstorm":
        return <WiThunderstorm />;
      case "Snow":
        return <WiSnow />;
      case "Mist":
      case "Fog":
      case "Haze":
        return <WiFog />;
      default:
        return <WiCloudy />;
    }
  };

  const fetchWeather = (cityName) => {
    if (!cityName) return;
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => data.cod === 200 && setWeather(data));
  };
  useEffect(() => {
    fetchWeather(city);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("en-GB");
  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-image bg-cover bg-no-repeat p-4">
      <div className="w-full max-w-4xl h-[520px] grid grid-cols-1 md:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
        <div className="relative text-white">
          <img
            src="../src/assets/left.jpg"
            className="absolute inset-0 w-full h-full object-cover"
            alt="weather"
          />
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 h-full p-8 flex flex-col justify-between">
            <div className="text-right">
              <h2 className="text-4xl font-semibold">
                {weather?.name}, {weather?.sys?.country}
              </h2>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <p className="text-lg tracking-widest">{time}</p>
                <p className="text-sm opacity-80">{date}</p>
              </div>

              <div className="flex items-end">
                <h1 className="text-7xl font-light">
                  {weather ? Math.round(weather.main.temp) : "--"}
                </h1>
                <span className="text-4xl mb-3 ml-1">°C</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#181a1e] text-white p-10 flex flex-col justify-between"><div>

            <div className="flex flex-col items-center mb-5">
              <div className="text-9xl text-yellow-400 mb-2">
                {getWeatherIcon(weather?.weather?.[0]?.main)}
              </div>
              <h2 className="text-4xl tracking-widest">
                {weather?.weather?.[0]?.main || "Clear"}
              </h2>
            </div>

            <div className="relative mb-5">
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && fetchWeather(city)}
                placeholder="Search city"
                className="w-full bg-transparent border-b border-gray-500 pb-2 outline-none"
              />
              <button
                onClick={() => fetchWeather(city)}
                className="absolute right-0 top-0 text-gray-400"
              >
                <IoSearchSharp />
              </button>
            </div>
           <div className=" flex items-center border-b justify-center mb-2">
              <h2 className="text-2xl font-semibold mb-2">
                {weather?.name}, {weather?.sys?.country}
              </h2>
            </div>
            {weather && (
              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span>Temperature</span>
                  <span>{Math.round(weather.main.temp)}°C</span>
                </div>
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span>Humidity</span>
                  <span>{weather.main.humidity}%</span>
                </div>
                <div className="flex justify-between border-b border-gray-600 pb-2">
                  <span>Visibility</span>
                  <span>
                    {weather.visibility
                      ? weather.visibility / 1000
                      : "--"}{" "}
                    km
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Wind</span>
                  <span>{Math.round(weather.wind.speed * 3.6)} km/h</span>
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
