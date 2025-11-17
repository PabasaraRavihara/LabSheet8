import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import type { Plant } from "./types";


// Import Bootstrap globally
import "bootstrap/dist/css/bootstrap.min.css";

const plants: Plant[] = [
  {
    id: 1,
    name: "Pilea peperomioides",
    scientific: "Pilea peperomioides",
    difficulty: "Easy",
    light: "Low",
    water: "Low",
    rarity: "Uncommon",
    description: "A hardy plant that tolerates low light and minimal watering."
  },
  {
    id: 2,
    name: "String of Hearts",
    scientific: "Ceropegia woodii",
    difficulty: "Medium",
    light: "Bright",
    water: "Moderate",
    rarity: "Rare",
    description: "A popular indoor plant requiring bright light and humidity."
  },
  {
    id: 3,
    name: "ZZ Plant",
    difficulty: "Easy",
    light: "Bright",
    water: "Frequent",
    rarity: "Common",
    description: "A carnivorous plant that needs distilled water and moist soil."
  }
];

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App plants={plants} />
  </React.StrictMode>
);
