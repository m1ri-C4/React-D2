import { Container } from 'react-bootstrap';
import './App.css'

import Footer from './components/fixedComponents/Footer';
import Navigation from './components/fixedComponents/Navigation';
import Hero from './components/fixedComponents/Hero';
import Catalog from './components/Catalog';

function App() {
  return (
    <>
      <Navigation as='header' />
      <Container as='main' >
        <Hero />
        <Catalog />
      </Container>
      <Footer as='footer' />
    </>
  )
}

export default App
