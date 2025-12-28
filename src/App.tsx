import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/home"
import Notebook from "./pages/Notebook"
import Upload from "./pages/Upload"
import MindMap from "./pages/MindMap"
import Login from "./pages/Login"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notebook" element={<Notebook />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/mindmap" element={<MindMap />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}
