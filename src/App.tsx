import React from 'react'
import SlotMachine from './components/SlotMachine'
import './App.css'

const DEFAULT_RESTAURANTS = [
  'Panda Palace',
  'Taco Town',
  'Sushi Station',
  'Burger Barn',
  'Curry Corner',
  'Pasta Piazza',
  'Pho Factory',
  'BBQ Shack',
  'Salad Studio',
  'Deli Depot',
]

export default function App() {
  const [restaurants, setRestaurants] = React.useState<string[]>(DEFAULT_RESTAURANTS)
  const [lastPick, setLastPick] = React.useState<string | null>(null)

  const randomizeSample = () => {
    // Quick way to show variety without user input yet
    const shuffled = [...DEFAULT_RESTAURANTS].sort(() => Math.random() - 0.5)
    setRestaurants(shuffled)
  }

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">Restaurant Picker</h1>
        <p className="subtitle">Press the button to spin and pick a place.</p>

        <SlotMachine items={restaurants} onDone={setLastPick} />

        {lastPick && (
          <div className="result">Selected: <strong>{lastPick}</strong></div>
        )}

        <div className="controls">
          <button className="button secondary" onClick={randomizeSample}>
            Shuffle List
          </button>
        </div>

        <div className="list">
          Current list: {restaurants.map((r, i) => (
            <span key={r}>
              {i ? ', ' : ''}
              <code>{r}</code>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

