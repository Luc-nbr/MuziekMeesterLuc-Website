import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Doors from '@/components/Doors';
import Releases from '@/components/Releases';
import Songs from '@/components/Songs';
import Lessons from '@/components/Lessons';
import Playground from '@/components/Playground';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a className="skip" href="#muziek">
        Naar de inhoud
      </a>
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Doors />
        <Releases />
        <Songs />
        <Lessons />
        <Playground />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
