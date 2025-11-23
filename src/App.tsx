// src/App.tsx
import React, { useMemo, useState } from 'react';
import type { Plant } from './components/types';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './components/Banner';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';
import PeopleDropdown from './components/PeopleDropdown';
import type { User } from './services/UserService';

// ID will start from 1 for manually added plants
let nextId = 1;

const App: React.FC = () => {
  // 🌱 Start with an EMPTY plant list
  const [plants, setPlants] = useState<Plant[]>([]);
  const [selected, setSelected] = useState<Plant | null>(null);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // ➕ Add plant
  const handleAdd = (p: Omit<Plant, 'id'>) => {
    const newPlant: Plant = { ...p, id: nextId++ };
    setPlants(prev => [newPlant, ...prev]);
    showSuccess('Plant added.');
  };

  // 🗑️ Delete plant
  const handleDelete = (id: number) => {
    if (!window.confirm('Remove this plant?')) return;
    setPlants(prev => prev.filter(p => p.id !== id));
    if (selected?.id === id) setSelected(null);
    showSuccess('Plant removed.');
  };

  // 🔍 Search + Filter
  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    let list = plants.filter(p => p.name.toLowerCase().includes(s));
    if (difficulty !== 'All') list = list.filter(p => p.difficulty === difficulty);
    return list;
  }, [plants, search, difficulty]);

  return (
    <div className="container py-4" style={{ paddingBottom: '4.5rem' }}>
      <Header />

      <Banner>
  <div className="modern-hero" role="region" aria-label="App introduction">
    <h1 className="modern-hero__title">Welcome to Your Mini Nursery</h1>
    <p className="modern-hero__subtitle">
      Manage your plant collection efficiently and effortlessly.
    </p>
  </div>
</Banner>


      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <div className="row">
        {/* Left Sidebar */}
        <aside className="col-md-4" id="plants">

          {/* Search Box */}
          <div className="mb-3">
            <input
              className="form-control"
              placeholder="Search plants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Plant List */}
          <PlantList
            plants={filtered}
            selectedId={selected?.id ?? null}
            onSelect={(p) => setSelected(p)}
          >
            
          </PlantList>

          {/* People Dropdown (jsonplaceholder API) */}
          <div className="mt-4">
            
            <PeopleDropdown
              onSelect={(u: User | null) => console.log('Selected user:', u)}
            />
          </div>

          {/* Difficulty Filter */}
          <div className="mt-3">
            <select
              className="form-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as any)}
            >
              <option value="All">All difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Reset button */}
          <div className="mt-2">
            <button
              className="btn btn-secondary w-100"
              onClick={() => {
                setSearch('');
                setDifficulty('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Right Main Content */}
        <main className="col-md-8">

          {/* Add Plant Form */}
          <div id="add-plant">
            <PlantForm onAdd={handleAdd} />
          </div>

          {/* Show Selected Plant or First Filtered Plant */}
          <div className="mt-3">
            {selected ? (
              <PlantCard plant={selected} onDelete={handleDelete} />
            ) : filtered.length ? (
              <PlantCard plant={filtered[0]} onDelete={handleDelete} />
            ) : (
              <div className="alert alert-info">No plants to show.</div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default App;
