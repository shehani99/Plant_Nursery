import React from 'react';
import type { Plant } from './types';

type Props = { plant: Plant; onDelete?: (id: number) => void };

const lightIcon = (level: string) => (level === 'Low' ? '🌙' : level === 'Medium' ? '🌤️' : '☀️');
const waterIcon = (level: string) =>
  level === 'Low' ? '💧' : level === 'Moderate' ? '💧💧' : '💧💧💧';

const PlantCard: React.FC<Props> = ({ plant, onDelete }) => {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <div>
            <h3 className="card-title mb-1">
              {plant.name} <small className="text-muted">({plant.scientific})</small>
            </h3>
            <p className="card-text">{plant.description}</p>
            <div className="mb-2">
              <span className="badge bg-secondary me-2">{plant.difficulty}</span>
              <span className="badge bg-warning text-dark me-2">{plant.rarity}</span>
            </div>

            <div className="row gx-2">
              <div className="col-auto">
                <small className="text-muted">Light</small>
                <div>
                  {lightIcon(plant.light)} {plant.light}
                </div>
              </div>
              <div className="col-auto">
                <small className="text-muted">Water</small>
                <div>
                  {waterIcon(plant.water)} {plant.water}
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex flex-column align-items-end">
            <button
              className="btn btn-outline-primary mb-2"
              onClick={() => window.alert(`Details for: ${plant.name}`)}
            >
              View Details
            </button>
            <button
              className="btn btn-outline-danger"
              onClick={() => onDelete && onDelete(plant.id)}
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
