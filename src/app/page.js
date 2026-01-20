import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Products from '@/components/Products/Products';
import Industries from '@/components/Industries/Industries';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* Increased padding-top creates space for the overlapping badge strip */}
        <div style={{ paddingTop: '100px' }}></div>
        <About />
        <Products />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
