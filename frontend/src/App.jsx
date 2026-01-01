import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="about" />
          <Route path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
