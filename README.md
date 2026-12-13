# 🌤️ React Weather App

A clean, responsive weather dashboard built with **React** that fetches and displays real-time weather conditions and a 7-day forecast using the **Open-Meteo REST API**.

## ✨ Features
* **Real-Time Weather Data:** Displays current temperature, relative humidity, and wind speed.
* **7-Day Forecast:** Lists upcoming daily maximum and minimum temperatures.
* **Async State Management:** Handles loading indicators and API fetch errors gracefully.
* **Modern UI:** Styled with high-contrast glassmorphism CSS for clear readability.

## 🛠️ Tech Stack
* **Frontend:** React (Hooks: `useState`, `useEffect`)
* **Styling:** CSS3 (Flexbox & Glassmorphism)
* **API:** [Open-Meteo Weather Forecast API](https://open-meteo.com)

## 🚀 Getting Started

### Prerequisites
Make sure you have **Node.js** and **npm** installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com
   ```

2. **Navigate to the project folder**
   ```bash
   cd your-repo-name
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   *(Note: Use `npm start` if you created the app with Create React App instead of Vite.)*

## 📚 What I Learned
* Fetching external REST API data asynchronously using `fetch` and `async/await`.
* Managing component lifecycle and side effects with `useEffect`.
* Handling loading states, error boundaries, and nested JSON objects/arrays in React.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
