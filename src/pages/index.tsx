import Header from '../components/Header';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ProductShowcase from '../components/ProductShowcase';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Categories />
        <ProductShowcase />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
