import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

function App() {
  const products = [
    {
      id: 1,
      name: 'Ethiopian Yirgacheffe',
      price: 18.5,
      image: 'https://placehold.co/600x400/6b4423/ffffff?text=Yirgacheffe',
      description: 'Bright, floral, and citrusy — a light roast single origin from the Yirgacheffe region.',
    },
    {
      id: 2,
      name: 'Colombian Supremo',
      price: 16.0,
      image: 'https://placehold.co/600x400/4a2c17/ffffff?text=Colombian+Supremo',
      description: 'Balanced medium roast with notes of caramel, walnut, and a smooth chocolate finish.',
    },
    {
      id: 3,
      name: 'Sumatra Dark Roast',
      price: 17.25,
      image: 'https://placehold.co/600x400/2b1d14/ffffff?text=Sumatra+Dark',
      description: 'Bold, earthy, and full-bodied with low acidity — perfect for espresso or French press.',
    },
  ];

  return (
    <>
      <Header storeName="Roast & Ritual" />
      <Hero
        title="Freshly Roasted, Delivered Weekly"
        subtitle="Small-batch specialty coffee from farms we know by name."
        ctaText="Shop Now"
        imageUrl="https://placehold.co/1200x400/3b2718/ffffff?text=Roast+%26+Ritual"
      />
      <main className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        ))}
      </main>
      <Footer
        storeName="Roast & Ritual"
        email="hello@roastandritual.com"
        phone="(215) 555-0142"
        address="123 Bean Street, Philadelphia, PA"
      />
    </>
  );
}

export default App;
