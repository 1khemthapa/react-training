import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import { Route,Routes} from 'react-router-dom'
import Toolbar from './components/Navigation/Toolbar'
import PageNotFound from './PageNotFound'
import Banner from './components/UI/Banner'
import CardDetails from './pages/CardDetails'
const App = () => {
  return (
    <>
   
    <Toolbar/>
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/about' element={<About />} />
    <Route path='/card/:id' element={<CardDetails/>}/>
    <Route path='*' element={<PageNotFound/>}/>
   </Routes>
    </>
  )
}

export default App