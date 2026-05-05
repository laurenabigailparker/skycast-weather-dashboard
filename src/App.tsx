import { useMemo, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

type WeatherData = {
  city: string;
  temp: number;
  condition: string;
  high: number;
  low: number;
  humidity: number;
  wind: number;
  feelsLike: number;
  visibility: number;
  pressure: number;
};

const sampleWeather: WeatherData = {
  city: "Albuquerque",
  temp: 74,
  condition: "Golden Hour",
  high: 81,
  low: 58,
  humidity: 22,
  wind: 9,
  feelsLike: 73,
  visibility: 10,
  pressure: 1016,
};

const forecast = [
  { day: "Mon", temp: 78, icon: "☀️", mood: "Sunny" },
  { day: "Tue", temp: 81, icon: "🌤️", mood: "Warm" },
  { day: "Wed", temp: 76, icon: "⛅", mood: "Soft Clouds" },
  { day: "Thu", temp: 72, icon: "🌦️", mood: "Light Rain" },
  { day: "Fri", temp: 80, icon: "☀️", mood: "Clear" },
];

const hourly = [
  { time: "9 AM", temp: 62 },
  { time: "12 PM", temp: 71 },
  { time: "3 PM", temp: 78 },
  { time: "6 PM", temp: 74 },
  { time: "9 PM", temp: 66 },
];

export default function App() {
  const [city, setCity] = useState("Albuquerque");
  const [weather, setWeather] = useState(sampleWeather);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const searchCity = city.trim();

    if (!searchCity) {
      setError("Please enter a city.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&units=imperial&appid=${API_KEY}`
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "City not found.");
      }

      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        condition: data.weather[0].main,
        high: Math.round(data.main.temp_max),
        low: Math.round(data.main.temp_min),
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed),
        feelsLike: Math.round(data.main.feels_like),
        visibility: Math.round(data.visibility / 1609),
        pressure: data.main.pressure,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#100f0d] px-6 py-8 text-[#f7efe2]">
      <div className="pointer-events-none fixed left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-[#c99b5b]/30 blur-[120px]" />
      <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] h-[520px] w-[520px] rounded-full bg-[#7f5539]/30 blur-[130px]" />

      <section className="relative mx-auto max-w-7xl">
        <nav className="mb-10 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-6 py-4 shadow-2xl backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-[#d6ad73]">
              Weather Intelligence
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">SkyCast</h1>
          </div>

          <p className="hidden rounded-full border border-[#d6ad73]/30 bg-[#d6ad73]/10 px-5 py-2 text-sm text-[#e7c998] sm:block">
            Luxury Forecast Dashboard
          </p>
        </nav>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/15 to-white/5 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="absolute right-8 top-8 rounded-full border border-[#d6ad73]/30 bg-[#d6ad73]/10 px-4 py-2 text-sm text-[#e7c998]">
              Live API Data
            </div>

            <p className="mb-3 text-lg text-[#cbbda8]">{greeting}</p>

            <h2 className="max-w-3xl text-6xl font-semibold tracking-tight md:text-8xl">
              {weather.city}
            </h2>

            <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[8rem] font-semibold leading-none tracking-[-0.08em] md:text-[11rem]">
                  {weather.temp}°
                </p>
                <p className="mt-3 text-3xl italic text-[#d6ad73]">
                  {weather.condition}
                </p>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-black/20 p-8 text-center shadow-2xl">
                <p className="text-8xl">☀️</p>
                <p className="mt-4 text-sm uppercase tracking-[0.25em] text-[#cbbda8]">
                  Current Conditions
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSearch}
              className="mt-12 flex flex-col gap-3 rounded-full border border-white/10 bg-black/25 p-2 backdrop-blur md:flex-row"
            >
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Search city..."
                className="w-full rounded-full bg-transparent px-6 py-4 text-[#f7efe2] outline-none placeholder:text-[#8f8374]"
              />

              <button
                disabled={loading}
                className="rounded-full bg-[#d6ad73] px-8 py-4 font-semibold text-[#17130f] transition hover:scale-[1.02] hover:bg-[#e7c998] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Searching..." : "Search Forecast"}
              </button>
            </form>

            {error && (
              <p className="mt-4 rounded-2xl border border-red-400/30 bg-red-500/10 px-5 py-3 text-sm text-red-200">
                {error}
              </p>
            )}
          </section>

          <section className="grid gap-4">
            {[
              ["Feels Like", `${weather.feelsLike}°`, "Luxury comfort index"],
              ["Humidity", `${weather.humidity}%`, "Air moisture level"],
              ["Wind", `${weather.wind} mph`, "Current wind speed"],
              ["High / Low", `${weather.high}° / ${weather.low}°`, "Daily range"],
              ["Visibility", `${weather.visibility} mi`, "Clear view distance"],
              ["Pressure", `${weather.pressure} hPa`, "Atmospheric reading"],
            ].map(([label, value, detail]) => (
              <div
                key={label}
                className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/15"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-[#d6ad73]">
                  {label}
                </p>
                <p className="mt-3 text-4xl font-semibold">{value}</p>
                <p className="mt-2 text-sm text-[#b9aa97]">{detail}</p>
              </div>
            ))}
          </section>
        </div>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-[#d6ad73]">
              Hourly Trend
            </p>
            <h3 className="mt-3 text-3xl font-semibold">Temperature Flow</h3>

            <div className="mt-8 space-y-5">
              {hourly.map((item) => (
                <div key={item.time}>
                  <div className="mb-2 flex justify-between text-sm text-[#cbbda8]">
                    <span>{item.time}</span>
                    <span>{item.temp}°</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8b6f47] to-[#e7c998]"
                      style={{ width: `${item.temp}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-[#d6ad73]">
                  Weekly Outlook
                </p>
                <h3 className="mt-3 text-3xl font-semibold">5-Day Forecast</h3>
              </div>
              <p className="text-sm text-[#b9aa97]">Polished responsive cards</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {forecast.map((item) => (
                <div
                  key={item.day}
                  className="rounded-[2rem] border border-white/10 bg-black/20 p-5 text-center transition hover:-translate-y-2 hover:bg-black/30"
                >
                  <p className="font-semibold">{item.day}</p>
                  <p className="my-5 text-5xl">{item.icon}</p>
                  <p className="text-3xl font-semibold">{item.temp}°</p>
                  <p className="mt-2 text-sm text-[#b9aa97]">{item.mood}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <p className="mt-8 text-center text-sm text-[#9c8c78]">
          Built with React, TypeScript, Tailwind, API integration, state
          management, error handling, and responsive product design.
        </p>
      </section>
    </main>
  );
}