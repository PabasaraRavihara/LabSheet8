import React, { useState } from "react";
import type { Plant } from "./types";
import PlantList from "./Components/PlantList";
import PlantCard from "./Components/PlantCard";
import PlantForm from "./Components/PlantForm";

interface AppProps {
  plants: Plant[];
}

const App: React.FC<AppProps> = ({ plants }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedPlant = plants.find((p) => p.id === selectedId);

  return (
    <div className="container mt-4">
      <h1>Mini Indoor Plant Nursery</h1>

      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Search plants(UI-only)" />
      </div>

      <div className="row">
        <div className="col-md-4">
          <PlantList
            plants={plants}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        <div className="col-md-8">
          <PlantForm plant={selectedPlant} />
          {selectedPlant && <PlantCard plant={selectedPlant} />}
        </div>
      </div>
    </div>
  );
};

export default App;
