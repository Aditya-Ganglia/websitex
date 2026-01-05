import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import products from "./data/products.json";

function App() {
  return (
    <div>
      <Hero />

      {products.map((product) => (
        <StorySection key={product.id} product={product} />
      ))}
    </div>
  );
}

export default App;
