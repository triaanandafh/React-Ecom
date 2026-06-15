import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import ProductPage from './components/ProductPage'
import TopSeller from './components/TopSeller'
import PopularBlogs from './components/PopularBlogs'

export default function App() {
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />
        
        <div className="rounded w-full flex justify-between ">
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/products/:id" element={<ProductPage />} />
          </Routes>

          <div className="">
            <TopSeller />
            <PopularBlogs />
          </div>
        </div>
      </div>
    </Router>
  )
}