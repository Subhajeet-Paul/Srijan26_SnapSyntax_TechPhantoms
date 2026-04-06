import { Layout } from './components/Layout';
import { Hero } from './sections/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './sections/Projects';
import Certificates from './sections/Certificates';
import Contact from './components/Contact';

function App() {
    return (
        <Layout>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certificates />
            <Contact />
        </Layout>
    );
}

export default App;
