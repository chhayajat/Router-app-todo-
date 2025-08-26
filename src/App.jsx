import React from 'react'
import { BrowserRouter , Routes , Route} from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import PageNotFound from './pages/PageNotFound'

const App = () => {
  return (
    < BrowserRouter>
      <Navbar />
       <Routes>
         <Route path='*' element={<PageNotFound />} />
         <Route path='/' element={<Home />} />
         <Route path='/Products' element={<Products />} />
         <Route path='/About' element={<About />} />
         <Route path='/contact' element={<Contact/>} />
       </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App