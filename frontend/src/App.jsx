import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import * as Sentry from "@sentry/react"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
        <button
            onClick={() => {
                throw new Error('This is your first error!');
            }}
        >
        Break the world
        </button>
      );
}

export default App
