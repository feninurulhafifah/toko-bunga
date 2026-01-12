/* =====================================
   🌦️ LAYER API CUACA REAL-TIME
===================================== */

const WEATHER_API_KEY = "ISI_API_KEY_KAMU";

// layer global
var weatherLayer = L.layerGroup();

// titik cuaca (pusat Sukabumi)
const weatherPoints = [
  {
    nama: "Kota Sukabumi",
    lat: -6.9232,
    lon: 106.9281
  }
];

const weatherIcon = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1779/1779940.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -35]
});

weatherPoints.forEach(point => {
  fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${point.lat}&lon=${point.lon}&units=metric&lang=id&appid=${WEATHER_API_KEY}`
  )
    .then(res => res.json())
    .then(data => {

      const suhu = data.main.temp;
      const kelembaban = data.main.humidity;
      const hujan = data.rain ? (data.rain["1h"] || 0) : 0;
      const kondisi = data.weather[0].description;

      const popup = `
        <b>🌦️ Cuaca ${point.nama}</b><hr>
        🌡️ Suhu: ${suhu} °C<br>
        💧 Kelembaban: ${kelembaban} %<br>
        🌧️ Curah Hujan: ${hujan} mm<br>
        ☁️ Kondisi: ${kondisi}
      `;

      L.marker([point.lat, point.lon], { icon: weatherIcon })
        .bindPopup(popup)
        .addTo(weatherLayer);
    })
    .catch(err => console.error("API Cuaca error:", err));
});
