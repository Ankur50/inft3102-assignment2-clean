// pages/index.js
export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <img src="/black.jpg" alt="Black Friday Offer" className="hero-bg" />

        <div className="hero-inner">
          <h1>🔥 Black Friday Mega Sale 🔥</h1>
          <p>Save up to 70% on top tech — this weekend only!</p>
          <a className="cta" href="/products">Browse Products</a>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="welcome">
        <h2>Welcome to Product Showcase</h2>
        <p>Discover a curated collection of the latest tech products, powered seamlessly through Contentful CMS. Explore detailed product pages, stunning visuals, and smooth navigation—all designed to give you the best browsing experience.</p>
      </section>
    </>
  );
}
