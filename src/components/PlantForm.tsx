import React, { useState } from 'react';
import type { Plant } from './types';

type Props = { onAdd: (p: Omit<Plant, 'id'>) => Promise<void> | void };

const PlantForm: React.FC<Props> = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [scientific, setScientific] = useState('');
  const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [light, setLight] = useState<'Low' | 'Medium' | 'Bright'>('Medium');
  const [water, setWater] = useState<'Low' | 'Moderate' | 'Frequent'>('Moderate');
  const [rarity, setRarity] = useState<'Common' | 'Uncommon' | 'Rare'>('Common');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please provide a plant name.');
    const plant: Omit<Plant, 'id'> = {
      name: name.trim(),
      scientific: scientific.trim() || name.trim(),
      difficulty,
      light,
      water,
      rarity,
      description: description.trim(),
    };
    await onAdd(plant);
    setName('');
    setScientific('');
    setDescription('');
    setDifficulty('Easy');
    setLight('Medium');
    setWater('Moderate');
    setRarity('Common');
  };

  return (
    <form className="mb-3" onSubmit={handleSubmit}>
      <div className="card mb-2">
        <div className="card-body">
          <h5 className="card-title">Add New Plant</h5>
          <div className="row g-2">
            <div className="col-sm-6">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Plant name"
              />
            </div>
            <div className="col-sm-6">
              <input
                value={scientific}
                onChange={(e) => setScientific(e.target.value)}
                type="text"
                className="form-control"
                placeholder="Scientific name"
              />
            </div>

            <div className="col-sm-4 mt-2">
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as any)}
                className="form-select"
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>

            <div className="col-sm-4 mt-2">
              <select
                value={light}
                onChange={(e) => setLight(e.target.value as any)}
                className="form-select"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>Bright</option>
              </select>
            </div>

            <div className="col-sm-4 mt-2">
              <select
                value={water}
                onChange={(e) => setWater(e.target.value as any)}
                className="form-select"
              >
                <option>Low</option>
                <option>Moderate</option>
                <option>Frequent</option>
              </select>
            </div>

            <div className="col-12 mt-2">
              <select
                value={rarity}
                onChange={(e) => setRarity(e.target.value as any)}
                className="form-select"
              >
                <option>Common</option>
                <option>Uncommon</option>
                <option>Rare</option>
              </select>
            </div>

            <div className="col-12 mt-2">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-control"
                placeholder="Short description"
                rows={2}
              />
            </div>
          </div>

          <div className="mt-3">
            <button className="btn btn-primary me-2" type="submit">
              Add Plant
            </button>
            <button
              type="button"
              onClick={() => {
                setName('');
                setScientific('');
                setDescription('');
              }}
              className="btn btn-outline-secondary"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlantForm;
