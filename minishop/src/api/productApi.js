
import products from "../data/products";

// GET ALL CATEGORIES API
export const getAllCategories = async () => {
  try {
    const categories = [
      ...new Set(products.map((product) => product.category)),
    ];

    return {
      success: true,
      message: "Categories fetched successfully",
      data: categories,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
      data: [],
    };
  }
};


// GET PRODUCTS WITH FILTERS API
export const getAllProducts = async ({
  category = "All",
  sort = "default",
  page = 1,
  page_size = 6,
} = {}) => {
  try {

    // STEP 1: COPY PRODUCTS
    let filteredProducts = [...products];


    // STEP 2: FILTER BY CATEGORY
    if (category !== "All") {
      filteredProducts = filteredProducts.filter(
        (product) => product.category === category
      );
    }


    // STEP 3: SORT PRODUCTS
    switch (sort) {

      case "price-low-high":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;

      case "price-high-low":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;

      case "name-a-z":
        filteredProducts.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "name-z-a":
        filteredProducts.sort((a, b) =>
          b.name.localeCompare(a.name)
        );
        break;

      default:
        break;
    }


    // STEP 4: PAGINATION
    const totalProducts = filteredProducts.length;

    const totalPages = Math.ceil(totalProducts / page_size);

    const currentPage = Math.min(
      Math.max(1, Number(page) || 1),
      Math.max(1, totalPages)
    );

    const startIndex = (currentPage - 1) * page_size;

    const paginatedProducts = filteredProducts.slice(
      startIndex,
      startIndex + page_size
    );


    // STEP 5: RETURN RESPONSE
    return {
      success: true,
      message: "Products fetched successfully",

      data: paginatedProducts,

      pagination: {
        totalProducts,
        totalPages,
        currentPage,
        pageSize: page_size,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    };

  } catch (error) {

    return {
      success: false,
      message: error.message,
      data: [],
      pagination: null,
    };

  }
};


// GET PRODUCT BY ID API
export const getProductById = async (id) => {
  const product = products.find(
    (item) => item.id === Number(id)
  );

  return {
    success: !!product,
    data: product || null,
    message: product ? "Product found" : "Product not found",
  };
};
