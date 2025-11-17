import React from "react";
import type { Plant } from "../types";

interface PlantCardProps {
  plant: Plant;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const renderLight = (level: string) => {
    if (level === "Low") return "🌑";
    if (level === "Medium") return "🌤️";
    return "☀️";
  };

  const renderWater = (level: string) => {
    if (level === "Low") return "💧";
    if (level === "Moderate") return "💧💧";
    return "💧💧💧";
  };

  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">
          {plant.name} {plant.scientific && <small>({plant.scientific})</small>}
        </h5>
        <p>
          <span className="badge bg-primary me-1">{plant.difficulty}</span>
          {plant.rarity && <span className="badge bg-warning">{plant.rarity}</span>}
        </p>
        <p>{plant.description}</p>
        <p>Light: {renderLight(plant.light)}</p>
        <p>Water: {renderWater(plant.water)}</p>
        <button className="btn btn-secondary me-2" disabled>
          View
        </button>
        <button className="btn btn-success" disabled>
          Buy
        </button>
      </div>
    </div>
  );
};

export default PlantCard;
