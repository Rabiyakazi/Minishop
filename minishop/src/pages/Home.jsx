
import { useEffect, useState } from "react";
import {
  Search,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Package,
} from "lucide-react";

import {
  getAllProducts,
  getAllCategories,
} from "../api/productApi";

import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);

  const [search, setSearch] = useState("");
  const [pagination, setPagination] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH CATEGORIES API
  useEffect(() => {
    const fetchCategories = async () => {
      const response = await getAllCategories();

      if (response.success) {
        setCategories(response.data);
      }
    };

    fetchCategories();
  }, []);


  // FETCH PRODUCTS API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getAllProducts({
          category,
          sort,
          page,
          page_size: pageSize,
        });

        if (response.success) {
          setProducts(response.data);
          setPagination(response.pagination);
        } else {
          setError(response.message || "Unable to fetch products.");
        }
      } catch (err) {
        setError("Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, sort, page, pageSize]);


  // SEARCH CURRENT RESULTS
  const displayedProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );


  // CHANGE CATEGORY
  const handleCategoryChange = (selectedCategory) => {
    setCategory(selectedCategory);
    setPage(1);
  };


  // CHANGE SORT
  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };


  // CHANGE PAGE SIZE
  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };


  return (
    <main>

      {/* HERO SECTION */}

      <section className="hero">

        <div className="hero-content">

          <span className="hero-tag">
            <Sparkles size={15} />
            YOUR EVERYDAY SHOPPING DESTINATION
          </span>

          <h1>
            Find your style.
            <br />
            <span>Love every purchase.</span>
          </h1>

          <p>
            Discover thoughtfully selected products,
            beautiful essentials and everyday favourites.
          </p>

          <a href="#products" className="hero-button">
            Explore Collection
            <ArrowRight size={18} />
          </a>

        </div>

        <div className="hero-art">

          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
            alt="Featured product"
          />

          <div className="floating-note">
            <span>✨</span>

            <div>
              <strong>Made for you</strong>
              <small>Discover something special</small>
            </div>
          </div>

        </div>

      </section>


      {/* PRODUCT LISTING */}

      <section className="shop-section" id="products">

        <div className="section-heading">

          <div>
            <span className="eyebrow">
              OUR COLLECTION
            </span>

            <h2>Explore Products</h2>

            <p>
              Find something you'll love.
            </p>
          </div>

          <div className="search-box">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>


        {/* FILTER SECTION */}

        <div className="filter-panel">

          <div className="filter-title">
            <SlidersHorizontal size={18} />
            <span>Filter Products</span>
          </div>


          {/* CATEGORY FILTER */}

          <div className="category-list">

            <button
              className={
                category === "All" ? "category active" : "category"
              }
              onClick={() => handleCategoryChange("All")}
            >
              All Products
            </button>

            {categories.map((item) => (

              <button
                key={item}
                className={
                  category === item ? "category active" : "category"
                }
                onClick={() => handleCategoryChange(item)}
              >
                {item}
              </button>

            ))}

          </div>


          {/* SORT AND PAGE SIZE */}

          <div className="filter-controls">

            <div className="filter-field">
              <label htmlFor="sort">Sort by</label>

              <select
                id="sort"
                value={sort}
                onChange={handleSortChange}
              >
                <option value="default">Default</option>
                <option value="price-low-high">
                  Price: Low to High
                </option>
                <option value="price-high-low">
                  Price: High to Low
                </option>
                <option value="name-a-z">
                  Name: A to Z
                </option>
                <option value="name-z-a">
                  Name: Z to A
                </option>
              </select>
            </div>


            <div className="filter-field">
              <label htmlFor="pageSize">Products per page</label>

              <select
                id="pageSize"
                value={pageSize}
                onChange={handlePageSizeChange}
              >
                <option value="3">3 Products</option>
                <option value="6">6 Products</option>
                <option value="9">9 Products</option>
                <option value="12">12 Products</option>
              </select>
            </div>

          </div>

        </div>


        {/* PRODUCT COUNT */}

        <div className="product-results">

          <div>
            <Package size={18} />

            <span>
              {pagination
                ? `${pagination.totalProducts} products found`
                : "Loading products..."}
            </span>
          </div>

          <span className="current-category">
            {category}
          </span>

        </div>


        {/* PRODUCTS */}

        {loading ? (

          <div className="loading-message">
            <div className="loader"></div>
            <p>Loading products...</p>
          </div>

        ) : error ? (

          <div className="empty-message">
            {error}
          </div>

        ) : displayedProducts.length > 0 ? (

          <div className="product-grid">

            {displayedProducts.map((product) => (

              <ProductCard
                key={product.id}
                product={product}
              />

            ))}

          </div>

        ) : (

          <div className="empty-message">
            <Package size={40} />
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>

        )}


        {/* PAGINATION */}

        {!loading && !error && pagination && (
          <div className="pagination">

            <button
              className="page-btn"
              disabled={!pagination.hasPreviousPage}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft size={17} />
              Previous
            </button>


            <div className="page-numbers">

              {Array.from(
                { length: pagination.totalPages },
                (_, index) => index + 1
              ).map((pageNumber) => (

                <button
                  key={pageNumber}
                  className={
                    page === pageNumber
                      ? "page-number active"
                      : "page-number"
                  }
                  onClick={() => setPage(pageNumber)}
                >
                  {pageNumber}
                </button>

              ))}

            </div>


            <button
              className="page-btn"
              disabled={!pagination.hasNextPage}
              onClick={() => setPage(page + 1)}
            >
              Next
              <ChevronRight size={17} />
            </button>

          </div>
        )}

      </section>

    </main>
  );
}
