import React from 'react'
import ReactDOM from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App'
import type { Plant } from './components/types';

const samplePlants: Plant[] = [
  {
    id: 1,
    name: 'Pilea peperomioides',
    scientific: 'Pilea peperomioides',
    difficulty: 'Easy',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Uncommon',
    description: 'Coin-shaped leaves; easy to propagate; prefers bright, indirect light.'
  },
  {
    id: 2,
    name: 'String of Hearts',
    scientific: 'Ceropegia woodii',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Low',
    rarity: 'Rare',
    description: 'Trailing vine with heart-shaped leaves — great in hanging planters.'
  },
  {
    id: 3,
    name: 'ZZ Plant',
    scientific: 'Zamioculcas zamiifolia',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'Tolerant houseplant, prefers low to medium light and infrequent watering.'
  }
]

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={samplePlants} />
  </React.StrictMode>
)
