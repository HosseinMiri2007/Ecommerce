import Product from "../components/Product";
import { useProducts } from "../context/Api";
import Spinner from "../components/Spinner";
import ErrorReload from "../components/ErrorReload";

export default function Shop() {
  const { products,loading} = useProducts();

  return (
    <main className="relative text-white min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
        {loading ? (
          <Spinner />
        ) : products.length > 0 ? (
          products.map((product) => (
            <Product product={product} key={product.id} />
          ))
        ) : (
          <ErrorReload/>
        )}
      </div>
    </main>
  );
}
