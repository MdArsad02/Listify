
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { featuredProducts } from "../data/products";

import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Smartphone,
  Laptop,
  Shirt,
  CarFront,
  Armchair,
  BookOpen,
  Dumbbell,
  Home as HomeIcon,
  MapPin,
  Heart
} from "lucide-react";

import "./Home.css";

// HERO SLIDER DATA
const slides = [
  {
    tag: "WELCOME TO LISTIFY",
    title: "Discover Amazing Products",
    description:
      "Explore thousands of products and find the best deals from sellers near you.",
    button: "Explore Products",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400",
    color: "#e8efe8"
  },
  {
    tag: "TECHNOLOGY & GADGETS",
    title: "Upgrade Your Lifestyle",
    description:
      "Find smartphones, laptops, electronics and gadgets at amazing prices.",
    button: "Explore Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1400",
    color: "#e8edf5"
  },
  {
    tag: "FASHION & LIFESTYLE",
    title: "Style That Speaks For You",
    description:
      "Discover trending fashion, shoes and accessories from local sellers.",
    button: "Explore Fashion",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400",
    color: "#f3e9e5"
  },
  {
    tag: "SELL WITH LISTIFY",
    title: "Turn Your Products Into Profit",
    description:
      "List your products, connect with buyers and grow your business with Listify.",
    button: "Start Selling",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400",
    color: "#eee9f5"
  }
];

// CATEGORY DATA
const categories = [
  {
    name: "Mobiles",
    count: "120+ Products",
    icon: Smartphone
  },
  {
    name: "Electronics",
    count: "85+ Products",
    icon: Laptop
  },
  {
    name: "Fashion",
    count: "200+ Products",
    icon: Shirt
  },
  {
    name: "Vehicles",
    count: "65+ Products",
    icon: CarFront
  },
  {
    name: "Furniture",
    count: "90+ Products",
    icon: Armchair
  },
  {
    name: "Books",
    count: "45+ Products",
    icon: BookOpen
  },
  {
    name: "Sports",
    count: "70+ Products",
    icon: Dumbbell
  },
  {
    name: "Home & Living",
    count: "110+ Products",
    icon: HomeIcon
  }
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // NEXT SLIDE
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // PREVIOUS SLIDE
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // AUTOMATIC SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <main className="home">

      {/* HERO SLIDER */}
      <section
        className="hero-slider"
        style={{ backgroundColor: slide.color }}
      >
        <div className="hero-content" key={currentSlide}>

          <span className="hero-tag">
            {slide.tag}
          </span>

          <h1>{slide.title}</h1>

          <p>{slide.description}</p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Search products, brands and more..."
            />

            <button>
              <Search size={19} />
              Search
            </button>
          </div>

          <button className="hero-cta">
            {slide.button}
            <ArrowRight size={18} />
          </button>

        </div>

        <div className="hero-visual">
          <img
            key={slide.image}
            src={slide.image}
            alt={slide.title}
          />
        </div>

        {/* SLIDER ARROWS */}
        <button
          className="slider-arrow prev-arrow"
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <ChevronLeft size={25} />
        </button>

        <button
          className="slider-arrow next-arrow"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <ChevronRight size={25} />
        </button>

        {/* SLIDER DOTS */}
        <div className="slider-dots">
          {slides.map((item, index) => (
            <button
              key={index}
              className={currentSlide === index ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="slide-counter">
          0{currentSlide + 1} / 0{slides.length}
        </div>

      </section>

      {/* CATEGORIES SECTION */}
      <section className="categories-section" id="categories">

        <div className="section-heading">

          <div>
            <span className="section-tag">
              EXPLORE LISTIFY
            </span>

            <h2>Browse By Category</h2>

            <p>
              Find exactly what you are looking for.
            </p>
          </div>

          <button className="view-all-btn">
            View All
            <ArrowRight size={17} />
          </button>

        </div>

        <div className="categories-grid">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                className="category-card"
                key={category.name}
              >

                <div className="category-icon">
                  <Icon size={30} strokeWidth={1.8} />
                </div>

                <h3>{category.name}</h3>

                <p>{category.count}</p>

                <ArrowRight
                  className="category-arrow"
                  size={18}
                />

              </div>
            );
          })}

        </div>

      </section>

      {/* FEATURED PRODUCTS SECTION */}
      <section className="featured-section" id="latest">

        <div className="featured-heading">

          <div>
            <span className="section-tag">
              HANDPICKED FOR YOU
            </span>

            <h2>Featured Products</h2>

            <p>
              Discover amazing products at great prices.
            </p>
          </div>

          <button className="view-all-btn">
            View All
            <ArrowRight size={17} />
          </button>

        </div>

        <div className="featured-grid">

          {featuredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="product-badge">
                  Featured
                </span>

                <button
                  className="wishlist-btn"
                  aria-label="Add to wishlist"
                >
                  <Heart size={19} />
                </button>

              </div>

              <div className="product-info">

                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <h2 className="product-price">
                  {product.price}
                </h2>

                <div className="product-location">
                  <MapPin size={15} />
                  <span>{product.location}</span>
                </div>

                <div className="product-footer">

                  <span>By {product.seller}</span>

                  <Link
                    to={`/product/${product.id}`}
                    className="view-details-btn"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}

export default Home;
