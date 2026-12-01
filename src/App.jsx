import { Container, Row, Col } from 'react-bootstrap';
import './App.css'

import Footer from './components/fixedComponents/Footer';
import Navigation from './components/fixedComponents/Navigation';
import Hero from './components/fixedComponents/Hero';
import Buttons from './components/Buttons';
import Cards from './components/Cards';

function App() {
  return (
    <>
    <Navigation as ='header'/>
    <Hero/>
    <Container as='main' >
    <Buttons/>
    <Cards/>
    </Container>
    <Footer as='footer'/>
    </>
  )
}

export default App
