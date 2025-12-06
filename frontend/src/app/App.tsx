import { useState } from 'react'
import HomePage from '../pages/HomePage'
import { ThemeProvider } from './providers/ThemeProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <HomePage />
    </ThemeProvider>
  )
}

export default App
