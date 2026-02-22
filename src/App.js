import './App.css';
import Navbar from './components/navbar';
import { BrowserRouter as Router , Routes ,Route } from 'react-router-dom';
import Home from './pages/home';
import Contact from './pages/contact';
import Footer from './components/footer';
import Training from './pages/training';
import Weight from './pages/weight';
import About from './pages/about';
import Gain from './pages2/gain';
import Loss from './pages2/loss';
import Packages from './pages/package';
 import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';
import Gpay from './pages2/gpay';

function App() {


useEffect(() => {

  AOS.init({ duration: 1000 }); 

}, []);

  return (

    <div className="App">

    <Router>
      <Navbar />
      <Routes>

        <Route path='/' element={<Home />}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/training' element={<Training />}></Route>
        <Route path='/weight' element={<Weight />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/gain" element={<Gain />}></Route>
        <Route path="/loss" element={<Loss />}></Route>
        <Route path="/packages" element={<Packages />}></Route>
        <Route path="/gpay" element={<Gpay />}></Route>
        

      </Routes>
      <Footer />
    </Router>
    
    </div>
  );
}

export default App;
