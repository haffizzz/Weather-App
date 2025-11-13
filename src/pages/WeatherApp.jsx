import React, { useState } from 'react';
import axios from 'axios';
import img from '../images/sky.jpg';
import {
  WiThermometer,
  WiHumidity,
  WiBarometer,
  WiStrongWind,
  WiDaySunny,
  WiCloudy,
} from 'react-icons/wi';
import { FaMapMarkerAlt } from 'react-icons/fa';

const WeatherApp = () => {
  const [data, setData] = useState();
  const [search, setSearch] = useState('');

  const handleChange = (e) => setSearch(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&units=imperial&appid=0cf3d05c6cb443424f42856d18e090b3`
    );
    setData(response.data);
    setSearch('');
  };

  return (
    <div
      className="flex h-screen w-screen bg-cover bg-center text-white relative overflow-hidden"
      style={{ backgroundImage: `url(${img})` }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-blue-900/40 to-transparent"></div>

      {/* Sidebar */}
      {data && (
        <div className="relative z-10 w-full sm:w-1/3 p-8 backdrop-blur-2xl bg-white/10 border border-white/20 shadow-xl flex flex-col justify-between rounded-r-3xl">
          <div>
            <h1 className="text-4xl font-bold tracking-wide mb-8 bg-gradient-to-r from-blue-300 to-cyan-200 bg-clip-text text-transparent">
              WeatherApp
            </h1>

            {/* 🗺 Centered Modern Location Card */}
            <div className="flex flex-col items-center text-center bg-white/10 rounded-2xl p-6 border border-white/20 backdrop-blur-lg shadow-md hover:scale-105 transition">
              <FaMapMarkerAlt size={40} className="text-cyan-300 mb-3 drop-shadow-md" />
              <h2 className="text-2xl font-semibold">{data.name}</h2>
              <p className="text-lg text-white/80 mb-2">{data.sys.country}</p>

              <div className="flex gap-6 text-sm text-white/70 mt-2">
                <p>Lat: {data.coord.lat}</p>
                <p>Lon: {data.coord.lon}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 text-sm text-white/80 space-y-2">
            <p>Sunrise: {new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
            <p>Sunset: {new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
          </div>
        </div>
      )}

      {/* Main Weather Section */}
      <div className="relative z-10 flex-1 p-10 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-semibold drop-shadow-md">
              {data?.name || 'Search a city'}
            </h2>
            <p className="text-sm text-white/70 mt-1">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-4 sm:mt-0 flex gap-2 backdrop-blur-lg bg-white/10 px-4 py-2 rounded-xl border border-white/20"
          >
            <input
              type="search"
              value={search}
              onChange={handleChange}
              className="bg-transparent outline-none text-white placeholder-white/70 w-40"
              placeholder="Search city..."
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-1 rounded-lg hover:opacity-90 transition"
            >
              Search
            </button>
          </form>
        </div>

        {data && (
          <>
            <div className="text-center my-10">
              <h1 className="text-7xl font-bold drop-shadow-xl">
                {data.main.temp}°F
              </h1>
              <p className="text-lg mt-2 text-white/80">
                High: {data.main.temp_max}°F / Low: {data.main.temp_min}°F
              </p>
              <p className="text-2xl mt-3 font-semibold capitalize text-cyan-200">
                {data.weather[0].description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
              {/* Temperature */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition border border-white/20 shadow-lg">
                <WiThermometer size={40} className="text-red-400 mx-auto" />
                <p className="font-semibold mt-3 text-lg">Temperature</p>
                <p>Actual: {data.main.temp}°F</p>
                <p>Feels Like: {data.main.feels_like}°F</p>
              </div>

              {/* Atmosphere */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition border border-white/20 shadow-lg">
                <div className="flex justify-center gap-2 text-cyan-300">
                  <WiHumidity size={32} />
                  <WiBarometer size={32} />
                </div>
                <p className="font-semibold mt-3 text-lg">Atmosphere</p>
                <p>Humidity: {data.main.humidity}%</p>
                <p>Pressure: {data.main.pressure} hPa</p>
              </div>

              {/* Air */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition border border-white/20 shadow-lg">
                <WiStrongWind size={40} className="text-sky-300 mx-auto" />
                <p className="font-semibold mt-3 text-lg">Air</p>
                <p>Wind: {data.wind.speed} mph</p>
                <p>Visibility: {data.visibility / 1000} km</p>
              </div>

              {/* Sky & Sun */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center hover:scale-105 transition border border-white/20 shadow-lg">
                <div className="flex justify-center gap-2">
                  <WiDaySunny size={32} color="orange" />
                  <WiCloudy size={32} color="lightblue" />
                </div>
                <p className="font-semibold mt-3 text-lg">Sky & Sun</p>
                <p>Clouds: {data.clouds.all}%</p>
                <p>Sunrise: {new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
                <p>Sunset: {new Date(data.sys.sunset * 1000).toLocaleTimeString()}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
