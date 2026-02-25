# 🌦️ Weather API App – React

A responsive Weather Application built using **React JS** that fetches real-time weather data from the OpenWeatherMap API and displays weather details for any searched city.



## 📌 Project Description

This project connects to the OpenWeatherMap API to retrieve live weather information.  
Users can search for any city and view current weather conditions instantly.



The application displays:

- 🌡️ Temperature
- ☁️ Weather condition
- 💧 Humidity
- 🌬️ Wind speed
- 🌍 Country name



## 🛠️ Tech Stack

- React JS
- CSS3
- JavaScript (ES6)
- Fetch API / Axios
- OpenWeatherMap API

---

## 📂 Folder Structure

weather-api-react

Inside this folder:

- public folder (stores static files)

- src folder (main React code)
    - components folder
        - Weather.js (shows weather details)
        - SearchBar.js (search city input)
    - App.js (main app file)
    - App.css (styling file)
    - index.js (starting file)

- .env file (stores API key)
- package.json (project details & dependencies)
- README.md (project explanation file)

## ⚙️ Installation & Setup

### 1. Clone the Repository

git clone https://github.com/your-username/weather-api-react.git

### 2. Navigate to the Project Folder

cd weather-api-react

### 3. Install Dependencies

npm install

### 4. Get API Key

1. Create a free account at https://openweathermap.org/
2. Generate your API key

### 5. Create Environment File

Create a `.env` file in the root directory and add:

REACT_APP_WEATHER_API_KEY=your_api_key_here

⚠️ Do not expose your API key publicly.

### 6. Run the Application

npm start

The app will run at:
http://localhost:3000


## 🔗 API Endpoint Used

https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric

OUTPUT:


<img width="933" height="373" alt="Screenshot 2026-02-25 145101" src="https://github.com/user-attachments/assets/49500608-65b1-4fda-9242-ce5e44c3461c" />

<img width="750" height="867" alt="Screenshot 2026-02-25 145130" src="https://github.com/user-attachments/assets/52039f50-5b5f-43a2-8b42-86a0d4fa8f38" />

<img width="734" height="248" alt="Screenshot 2026-02-25 145140" src="https://github.com/user-attachments/assets/dcd711f3-4ce7-411e-8d84-bbd889a1af80" />



