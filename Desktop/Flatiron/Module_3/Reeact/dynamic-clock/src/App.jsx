import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <div className="clock">
        <h1>Digital Clock</h1>

        <h2>{format(currentTime, "EEEE, MMMM do yyyy")}</h2>

        <h3>
          {format(currentTime, "HH:mm")}
          <span className="seconds">
            :{format(currentTime, "ss")}
          </span>
        </h3>

        <button onClick={toggleTheme}>
          Switch to {darkMode ? "Light" : "Dark"} Mode
        </button>
      </div>
    </div>
  );
}

export default App;