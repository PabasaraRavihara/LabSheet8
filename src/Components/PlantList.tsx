import React from "react";
import type { Plant } from "../types";


interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
  return (
    <ul className="list-group">
      {plants.map((plant) => (
        <li
          key={plant.id}
          className={`list-group-item ${selectedId === plant.id ? "active" : ""}`}
          style={{ cursor: "pointer" }}
          onClick={() => onSelect(plant.id)}
        >
          <strong>{plant.name}</strong>{" "}
          {plant.scientific && <small>({plant.scientific})</small>}
          <span className="badge bg-primary ms-2">{plant.difficulty}</span>
          {plant.rarity && <span className="badge bg-warning ms-2">{plant.rarity}</span>}
        </li>
      ))}
    </ul>
  );
};

export default PlantList;
