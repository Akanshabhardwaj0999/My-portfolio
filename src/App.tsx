import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import {Home} from "./Home";
import {About} from "./About";
import {Skills} from "./Skills";
import {Education} from "./Education";
import {Contact} from "./Contact";
import {Error} from "./Error";
import {MainHeader} from "./MainHeader";
import { Toaster } from 'react-hot-toast';

function App() {
  

  return (

    <>
    <div >
  <BrowserRouter>
    <Routes>
  
     <Route path="/" element = { <MainHeader/> }>
      <Route index element = { <Home/> }/>
      <Route path="/about" element = { <About/> } />
      <Route path="/skills" element = { <Skills/> } />
      <Route path="/education" element = { <Education/> } />
      <Route path="/contact" element = { <Contact/> } /> 
     </Route>
     <Route path="*" element = { <Error/>}/>
    </Routes>
  </BrowserRouter>

  </div>
  
  <Toaster />
    </>
  )
}

export default App
