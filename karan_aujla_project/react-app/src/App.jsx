import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Discography from './components/Discography';
import Tour from './components/Tour';
import Team from './components/Team';
import Gallery from './components/Gallery';
import MusicPlayer from './components/MusicPlayer';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Routes, Route } from 'react-router-dom';
import TicketForm from './pages/TicketForm';

function App() {
    return (
        <div className="wrap">
            <Navbar />
            <Routes>
                <Route path="/" element={
                    <main>
                        <Hero />
                        <About />
                        <Discography />
                        <Tour />
                        <Team />
                        <Gallery />
                        <MusicPlayer />
                        <Contact />
                    </main>
                } />
                <Route path="/tickets" element={<TicketForm />} />
            </Routes>
            <Footer />
        </div>
    );
}

export default App;
