import { Route, Routes } from 'react-router-dom'
import Blog from './pages/Blog'
import ChauffeurVtcCoutPlateformes from './pages/blog/ChauffeurVtcCoutPlateformes'
import CommentCaMarche from './pages/CommentCaMarche'
import Landing from './pages/Landing'
import NotreHistoire from './pages/NotreHistoire'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/blog" element={<Blog />} />
      <Route
        path="/blog/chauffeur-vtc-cout-plateformes"
        element={<ChauffeurVtcCoutPlateformes />}
      />
      <Route path="/notre-histoire" element={<NotreHistoire />} />
      <Route path="/comment-ca-marche" element={<CommentCaMarche />} />
    </Routes>
  )
}

export default App
