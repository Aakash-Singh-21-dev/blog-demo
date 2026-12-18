import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Contact from './pages/Contact'
import PostDetail from './pages/PostDetail'
import Signup from './pages/Signup'
import Favourites from './pages/Favourites'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </>
  )
}

export default App