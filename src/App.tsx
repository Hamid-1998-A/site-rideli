import { Route, Routes } from 'react-router-dom'
import Blog from './pages/Blog'
import ChauffeurVtcCoutPlateformes from './pages/blog/ChauffeurVtcCoutPlateformes'
import Landing from './pages/Landing'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/blog" element={<Blog />} />
      <Route
        path="/blog/chauffeur-vtc-cout-plateformes"
        element={<ChauffeurVtcCoutPlateformes />}
      />
    </Routes>
  )
}

export default App
