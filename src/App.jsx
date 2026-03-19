import { useState } from "react";
import "./App.css";
function App() {
  const [grad, setGrad] = useState("");
  const [vrijeme, setVrijeme] = useState(null);
  const [greska, setGreska] = useState("");

  function traziGrad() {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${grad}&appid=980e2646e5c009222561e9bc4fc58b83&units=metric&lang=hr`,
    )
      .then((resp) => resp.json())
      .then((data) => {
        if (data.cod === "404") {
          setGreska("Dogodila se greška");
          setVrijeme(null);
        } else {
          setVrijeme(data);
          setGreska("");
        }
      });
  }

  return (
    <div className="kartica">
      <h1>Weather App</h1>
      {greska && <p>{greska}</p>}
      <div className="input-red">
        <input
          type="text"
          placeholder="Upišite ime grada"
          onKeyDown={(e) => {
            if (e.key === "Enter") traziGrad();
          }}
          onChange={(e) => setGrad(e.target.value)}
        />

        <button onClick={traziGrad}>Traži</button>
      </div>
      {vrijeme && (
        <div className="vrijeme-kartica">
          <p className="grad-naziv">{vrijeme.name}</p>
          <br />
          <p className="temperatura">{vrijeme.main.temp}</p>
          <br />
          <p className="opis">{vrijeme.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
