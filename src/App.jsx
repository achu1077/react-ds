
import './App.css'
import Home from './pages/Home';
import Login from './pages/Login'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Movies from './pages/Movies';
import Watch from './pages/Watch';
import Search from './pages/Search';
import Trending from './pages/Trending';
import MyList from './pages/MyList';
import Signup from './pages/signup';

function App() {
  

  return (
    <>
   <BrowserRouter>
   <Routes>
    <Route path='/login' element={<Login/>}></Route>
    <Route path='/signup' element={<Signup/>}/>
    <Route path='/home' element={<Home/>}/>
    <Route path='/movies' element={<Movies/>}/>
    <Route path='/watch' element={<Watch/>}/>
    <Route path='/trending' element={<Trending/>}/>
    <Route path='/my-list' element={<MyList/>}/>
    <Route path='/search' element={<Search/>}/>
   </Routes>
   </BrowserRouter>
    </>
  )
}

export default App
