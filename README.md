# weather-dashboard
## 📌 Project Overview

The Weather Dashboard Application is a web-based project that fetches real-time weather data from the OpenWeatherMap API and displays current weather and a 5-day forecast.

The application allows users to:
- Search for any city
- View current weather details
- View 5-day forecast
- Save last searched city using Local Storage
- Handle errors and loading states

This project demonstrates the use of asynchronous JavaScript, REST API integration, JSON handling, and browser storage.

---

## 🎯 Objectives

- Understand REST APIs and HTTP requests
- Use async/await for asynchronous programming
- Handle JSON data
- Implement Local Storage for persistence
- Build a responsive and accessible UI

---

## 🚀 Features

- 🔍 City search functionality
- 🌡 Current temperature display
- 📅 5-day weather forecast
- 💾 Local Storage for saving last searched city
- ⏳ Loading indicator
- ❌ Error handling for invalid cities
- 📱 Responsive design

---

## 🛠 Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- Fetch API
- OpenWeatherMap API
- Local Storage

## API Integration

This project uses the OpenWeatherMap REST API to fetch real-time weather data.

Endpoints Used:

Current Weather

https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric


5-Day Forecast

https://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric


Method: GET
Response Format: JSON

Data is fetched using async/await and converted using:

const data = await response.json();


Error handling is implemented using try-catch.
## screenshots
<img width="1437" height="905" alt="screenshot" src="https://github.com/user-attachments/assets/435e9994-998a-4dcd-a81e-14088466c155" />
## ✅ Conclusion

The Weather Dashboard Application successfully demonstrates the integration of REST APIs with modern JavaScript using async/await. The project effectively fetches and displays real-time weather data and a 5-day forecast while handling errors and loading states efficiently.

Through this project, key concepts such as asynchronous programming, JSON data handling, modular code structure, and Local Storage implementation were applied in a practical scenario. The application is responsive, user-friendly, and structured following good development practices.

Overall, this project enhanced understanding of API integration, frontend architecture, and real-world JavaScript development.


