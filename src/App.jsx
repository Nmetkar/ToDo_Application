import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './Components/Navbar';
import TodoForm from './Components/TodoForm';
import About from './Pages/About';
import Home from './Pages/Home';
import {TodoProvider} from './Context/TodoContext';
import Contact from './Pages/Contact';
import Footer from './Components/Footer';

function App() {

  return (
    <>
    <BrowserRouter>
    <TodoProvider>
    <Navbar />
    <Routes>
    <Route path='/' element={<Home />}></Route>
    <Route path='/createTask' element={<TodoForm />}></Route>
    <Route path='/about' element={<About />}></Route>
    <Route path='/contact' element={<Contact />}></Route>
    </Routes>
    </TodoProvider>
    <Footer />
    </BrowserRouter>
    </>
  )
}


export default App
