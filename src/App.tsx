import './App.css'
import Contact from './components/contact';
import Header from './components/header';
import Hero from './components/hero';
import Projects from './components/projects';

function App() {

  return (
    <main className='bg-(--black) relative overflow-hidden text-(--white) [&_p]:text-(--grey) px-4 pt-5 flex flex-col items-center text-center md:px-7.5 md:pt-7.5 lg:px-[60px] lg:pt-10  xl:px-[165px]'>
      <Header />
      <Hero />
      <Projects />
      <Contact />
    </main>
  )
}

export default App
