import React from "react";
import type { Plant } from "../types";


interface PlantFormProps {
  plant?: Plant;
}

const PlantForm: React.FC<PlantFormProps> = ({ plant }) => {
  return (
    <form>
      <div><><h2>Add New Plant(UI-only)</h2></></div>
      <div className="row mb-3">
    <div className="col-md-6">
      <label className="form-label"></label>
      <input
        className="form-control"
        value={plant?.name || "Plant Name"}
        disabled
      />
    </div>
    <div className="col-md-6">
      <label className="form-label"></label>
      <input
        className="form-control"
        value={plant?.scientific || "Scientific Name"}
        disabled
      />
    </div>
  </div>
      <div className="mb-3">
        <label className="form-label"></label>
        <select className="form-select" value={plant?.difficulty || ""} disabled>
          <option>Difficulty</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label"></label>
        <select className="form-select" value={plant?.light || ""} disabled>
          <option>Light</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label"></label>
        <select className="form-select" value={plant?.water || ""} disabled>
          <option>Water</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label"></label>
        <textarea className="form-control" value={plant?.description || "Short description"} disabled />
      </div>
      <button className="btn btn-primary me-2" disabled>
        Add Plant
      </button>
      <button className="btn btn-secondary" disabled>
        Clear
      </button>
    </form>
  );
};

export default PlantForm;
