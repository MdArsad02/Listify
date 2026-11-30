
import {
  Search,
  MapPin,
  UserRound,
  Heart,
  Plus,
  ChevronDown,
  Menu
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
  return (
    <header className="site-header">

      <div className="navbar-main">

        <div className="navbar-container">

          <a href="/" className="brand-logo">
            <span className="brand-icon">L</span>
            <span>Listify<span className="brand-dot">.</span></span>
          </a>

          <button className="location-selector">
            <MapPin size={19} />
            <span>
              <small>Your Location</small>
              <strong>India</strong>
            </span>
            <ChevronDown size={15} />
          </button>

          <div className="navbar-search">
            <Search size={21} className="search-icon" />
            <input
              type="text"
              placeholder="Search products, brands and more..."
            />
            <button className="search-button">
              Search
            </button>
          </div>

          <div className="navbar-actions">

            <button className="icon-action" aria-label="Wishlist">
              <Heart size={21} />
            </button>

            <button className="login-action">
              <UserRound size={19} />
              <span>Login</span>
            </button>

            <button className="sell-action">
              <Plus size={20} strokeWidth={3} />
              <span>Sell Product</span>
            </button>

          </div>

          <button className="mobile-menu" aria-label="Open menu">
            <Menu size={25} />
          </button>

        </div>
      </div>

      <div className="category-navbar">
        <div className="category-nav-container">

          <a href="/">Home</a>
          <a href="#categories">All Categories</a>
          <a href="#electronics">Electronics</a>
          <a href="#fashion">Fashion</a>
          <a href="#vehicles">Vehicles</a>
          <a href="#furniture">Furniture</a>
          <a href="#books">Books</a>
          <a href="#latest">Latest Listings</a>

          <span className="nav-offer">
            Discover Great Deals
          </span>

        </div>
      </div>

    </header>
  );
}

export default Navbar;
