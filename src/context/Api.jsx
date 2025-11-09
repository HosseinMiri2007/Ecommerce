import { useContext, createContext, useState, useEffect } from "react";

const ProductsContext = createContext();

export const useProducts = () => useContext(ProductsContext);

export default function ProductsContextProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [skip, setSkip] = useState(0);
  async function FetchSingleProduct(id) {
    try {
      setLoading(true);
      const req = await fetch(`https://dummyjson.com/products/${id}`);
      const res = await req.json();
      setProduct(res);
    } catch (error) {
      setLoading(false);
      console.log("we got error getting the single product => ", error);
    } finally {
      setLoading(false);
    }
  }

  async function FetchAllProducts() {
    try {
      setLoading(true);
      const req = await fetch("https://dummyjson.com/products");
      const res = await req.json();
      setProducts(res.products);
    } catch (error) {
      console.log("We faced an error , the error =>", error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  function addSkip() {
    setSkip((prevSkip) => prevSkip + 25);
  }

  async function SearchProduct() {
    try {
      if (query.length > 0) {
        setLoading(true);
        const req = await fetch(
          `https://dummyjson.com/products/search?q=${query}&limit=25&skip=${skip}`
        );
        const res = await req.json();
        setProducts(res.products);
      } else {
        FetchAllProducts();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  // functions for fetching diffrent cats 

  async function fetchProductsByCat(category) {
  try {
    setLoading(true);
    const res = await fetch(`https://dummyjson.com/products/category/${category}?limit=10`);
    const data = await res.json();
    return data.products;
  } catch (e) {
    console.error(e);
    return [];
  } finally {
    setLoading(false);
  }
}


  useEffect(() => {
    FetchAllProducts();
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        product,
        loading,
        query,
        SearchProduct,
        setQuery,
        FetchAllProducts,
        FetchSingleProduct,
        addSkip,
        fetchProductsByCat
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}
