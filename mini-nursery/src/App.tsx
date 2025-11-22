import React from 'react'
import type { Plant } from './components/types';
import PlantList from './components/PlantList';
import PlantCard from './components/PlantCard';
import PlantForm from './components/PlantForm';

type Props = { plants: Plant[] }

const App: React.FC<Props> = ({ plants }) => {
 
  return (
    <div className="container py-4">
      <header className="d-flex align-items-center mb-4">
        <h1 className="me-3">Mini Indoor Plant Nursery</h1>
      </header>

      <div className="row">
        <aside className="col-md-4">
          <div className="mb-3">
            <input className="form-control" placeholder="Search plants (UI-only)" aria-label="Search" />
          </div>

          <PlantList plants={plants} selectedId={null} onSelect={() => {/* no-op UI-only */}} />

          <div className="mt-3">
            <button className="btn btn-secondary w-100" disabled>Reset Selection (UI-only)</button>
          </div>
        </aside>

        <main className="col-md-8">
          <PlantForm />

          <div className="mt-3">
            {/* show first plant as featured example */}
            <PlantCard plant={plants[0]} />
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
