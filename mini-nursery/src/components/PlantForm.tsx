import React from 'react'

const PlantForm: React.FC = () => {
  return (
    <form className="mb-3">
      <div className="card mb-2">
        <div className="card-body">
          <h5 className="card-title">Add New Plant (UI-only)</h5>

          <div className="row g-2">
            <div className="col-sm-6">
              <input type="text" className="form-control" placeholder="Plant name" disabled />
            </div>
            <div className="col-sm-6">
              <input type="text" className="form-control" placeholder="Scientific name" disabled />
            </div>
            <div className="col-sm-4 mt-2">
              <select className="form-select" disabled>
                <option>Difficulty</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
            <div className="col-sm-4 mt-2">
              <select className="form-select" disabled>
                <option>Light</option>
                <option>Low</option>
                <option>Medium</option>
                <option>Bright</option>
              </select>
            </div>
            <div className="col-sm-4 mt-2">
              <select className="form-select" disabled>
                <option>Water</option>
                <option>Low</option>
                <option>Moderate</option>
                <option>Frequent</option>
              </select>
            </div>
            <div className="col-12 mt-2">
              <textarea className="form-control" placeholder="Short description" rows={2} disabled />
            </div>
          </div>

          <div className="mt-3">
            <button className="btn btn-primary me-2" disabled>Add Plant</button>
            <button className="btn btn-outline-secondary" disabled>Clear</button>
          </div>
        </div>
      </div>
    </form>
  )
}

export default PlantForm
