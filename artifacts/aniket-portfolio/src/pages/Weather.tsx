import { useState, useEffect } from "react";
import { PageLayout } from "@/components/PageLayout";
import { MapPin, Search, Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Eye, Gauge, AlertCircle } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet default icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface WeatherData {
  name: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  description: string;
  visibility: number;
  pressure: number;
  lat: number;
  lon: number;
  icon: string;
}

function MapUpdater({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap();
  useEffect(() => { map.setView([lat, lon], 10); }, [lat, lon]);
  return null;
}

const DEMO_CITIES: Record<string, WeatherData> = {
  "mumbai": { name: "Mumbai", country: "IN", temp: 32, feels_like: 38, humidity: 80, wind_speed: 14, description: "Partly Cloudy", visibility: 8, pressure: 1010, lat: 19.076, lon: 72.877, icon: "cloud" },
  "delhi": { name: "Delhi", country: "IN", temp: 28, feels_like: 30, humidity: 55, wind_speed: 10, description: "Clear Sky", visibility: 10, pressure: 1015, lat: 28.613, lon: 77.209, icon: "sun" },
  "london": { name: "London", country: "GB", temp: 12, feels_like: 10, humidity: 75, wind_speed: 22, description: "Light Rain", visibility: 6, pressure: 1005, lat: 51.507, lon: -0.127, icon: "rain" },
  "new york": { name: "New York", country: "US", temp: 18, feels_like: 16, humidity: 65, wind_speed: 18, description: "Partly Cloudy", visibility: 12, pressure: 1012, lat: 40.712, lon: -74.005, icon: "cloud" },
  "tokyo": { name: "Tokyo", country: "JP", temp: 22, feels_like: 24, humidity: 70, wind_speed: 8, description: "Sunny", visibility: 15, pressure: 1018, lat: 35.689, lon: 139.691, icon: "sun" },
  "paris": { name: "Paris", country: "FR", temp: 15, feels_like: 13, humidity: 72, wind_speed: 16, description: "Cloudy", visibility: 9, pressure: 1008, lat: 48.856, lon: 2.352, icon: "cloud" },
  "sydney": { name: "Sydney", country: "AU", temp: 25, feels_like: 27, humidity: 60, wind_speed: 20, description: "Clear", visibility: 14, pressure: 1020, lat: -33.868, lon: 151.209, icon: "sun" },
  "dubai": { name: "Dubai", country: "AE", temp: 40, feels_like: 45, humidity: 45, wind_speed: 12, description: "Hot & Sunny", visibility: 12, pressure: 1005, lat: 25.204, lon: 55.270, icon: "sun" },
};

const WeatherIcon = ({ icon, size = 48 }: { icon: string; size?: number }) => {
  const icons: Record<string, JSX.Element> = {
    sun: <Sun size={size} className="text-yellow-400" />,
    cloud: <Cloud size={size} className="text-blue-300" />,
    rain: <CloudRain size={size} className="text-blue-400" />,
  };
  return icons[icon] || <Cloud size={size} className="text-blue-300" />;
};

export default function Weather() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(DEMO_CITIES["delhi"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiKey, setApiKey] = useState(localStorage.getItem("owm_key") || "");
  const [showKeyInput, setShowKeyInput] = useState(false);

  const search = async () => {
    if (!query.trim()) return;
    setError(""); setLoading(true);

    if (apiKey) {
      try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${apiKey}&units=metric`);
        if (!res.ok) throw new Error("City not found");
        const d = await res.json();
        setWeather({
          name: d.name, country: d.sys.country, temp: Math.round(d.main.temp),
          feels_like: Math.round(d.main.feels_like), humidity: d.main.humidity,
          wind_speed: Math.round(d.wind.speed * 3.6), description: d.weather[0].description,
          visibility: Math.round(d.visibility / 1000), pressure: d.main.pressure,
          lat: d.coord.lat, lon: d.coord.lon,
          icon: d.weather[0].main.toLowerCase().includes("rain") ? "rain" : d.weather[0].main.toLowerCase().includes("cloud") ? "cloud" : "sun"
        });
        setLoading(false);
        return;
      } catch (e: any) { setError(e.message); }
    }

    const demo = DEMO_CITIES[query.toLowerCase()];
    if (demo) { setWeather(demo); setError(""); }
    else setError(`City "${query}" not found. ${!apiKey ? "Enter API key for live data or try: Mumbai, Delhi, London, New York, Tokyo, Paris, Sydney, Dubai" : "Try another city."}`);
    setLoading(false);
  };

  const saveKey = () => { localStorage.setItem("owm_key", apiKey); setShowKeyInput(false); };

  return (
    <PageLayout title="Weather & Map" subtitle="City weather forecasts with interactive map">
      <div className="space-y-5">
        {/* Search */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex gap-2 mb-3">
            <div className="relative flex-1">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="text" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && search()}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 pl-9 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50"
                placeholder="Search city (e.g. Mumbai, London, Tokyo)..." />
            </div>
            <button onClick={search} disabled={loading} className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all flex items-center gap-1.5 disabled:opacity-50">
              <Search size={15} /> {loading ? "..." : "Search"}
            </button>
            <button onClick={() => setShowKeyInput(!showKeyInput)} className="px-3 py-2.5 rounded-xl glass-btn text-xs text-muted-foreground">API Key</button>
          </div>

          {showKeyInput && (
            <div className="flex gap-2 mb-3">
              <input type="text" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="Paste OpenWeatherMap API key here..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-violet-500/50" />
              <button onClick={saveKey} className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-500 text-white text-sm font-medium">Save</button>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-3 text-yellow-300 text-xs">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex gap-2 flex-wrap">
            {Object.keys(DEMO_CITIES).slice(0, 6).map(city => (
              <button key={city} onClick={() => { setQuery(city); setWeather(DEMO_CITIES[city]); setError(""); }}
                className="glass-btn px-3 py-1 rounded-lg text-xs text-violet-300 capitalize">{city}</button>
            ))}
          </div>
        </div>

        {weather && (
          <div className="grid md:grid-cols-2 gap-5">
            {/* Weather Card */}
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={16} className="text-violet-400" />
                    <span className="font-semibold text-foreground">{weather.name}, {weather.country}</span>
                  </div>
                  <div className="text-sm text-muted-foreground capitalize">{weather.description}</div>
                </div>
                <WeatherIcon icon={weather.icon} size={40} />
              </div>

              <div className="text-6xl font-black text-foreground mb-1">{weather.temp}°<span className="text-2xl font-normal text-muted-foreground">C</span></div>
              <div className="text-sm text-muted-foreground mb-5">Feels like {weather.feels_like}°C</div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Droplets, label: "Humidity", value: `${weather.humidity}%`, color: "text-blue-400" },
                  { icon: Wind, label: "Wind Speed", value: `${weather.wind_speed} km/h`, color: "text-cyan-400" },
                  { icon: Eye, label: "Visibility", value: `${weather.visibility} km`, color: "text-green-400" },
                  { icon: Gauge, label: "Pressure", value: `${weather.pressure} hPa`, color: "text-yellow-400" },
                ].map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="glass rounded-xl p-3 flex items-center gap-2">
                    <Icon size={16} className={color} />
                    <div>
                      <div className="text-xs text-muted-foreground">{label}</div>
                      <div className="text-sm font-semibold text-foreground">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Forecast bars (demo) */}
              <div className="mt-4">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">5-Day Trend</div>
                <div className="flex gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
                    <div key={d} className="flex-1 text-center">
                      <div className="text-xs text-muted-foreground">{d}</div>
                      <div className="my-1 h-8 flex items-end justify-center">
                        <div className="w-4 rounded-t-sm" style={{ height: `${[60, 80, 50, 90, 70][i]}%`, background: "linear-gradient(to top, #7c3aed, #06b6d4)" }} />
                      </div>
                      <div className="text-xs font-bold text-foreground">{weather.temp + [-2, 2, -4, 3, 1][i]}°</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="glass-card rounded-2xl overflow-hidden" style={{ minHeight: 350 }}>
              <MapContainer center={[weather.lat, weather.lon]} zoom={10} style={{ height: "100%", minHeight: 350 }} className="z-0">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
                <Marker position={[weather.lat, weather.lon]}>
                  <Popup>{weather.name} — {weather.temp}°C</Popup>
                </Marker>
                <MapUpdater lat={weather.lat} lon={weather.lon} />
              </MapContainer>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
