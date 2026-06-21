import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Clima() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch((err) => console.log(err));
  }, []);

  if(!weather){

    return(

        <div className=" text-center mt-2 text-info h1">
            <p>Carregando...</p>
        </div>
    )
  }

  return (
    <div className="container mt-5">
      <div
        className="card text-center shadow-lg mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <div className="card-body">
          <h2>🌤️ Berlin</h2>

          <h1 className="display-1">
            {weather.current.temperature_2m}°
          </h1>

          <p className="fs-5">
            Vento: {weather.current.wind_speed_10m} km/h
          </p>

          <hr />

          <p>Latitude: {weather.latitude}</p>
          <p>Longitude: {weather.longitude}</p>
          <p>Timezone: {weather.timezone}</p>
        </div>
      </div>
    </div>
  );
}

export default Clima;