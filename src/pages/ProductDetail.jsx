import { useParams } from "react-router-dom";
import { useProducts } from "../context/Api";
import { useEffect, useState } from "react";
import { useCart } from "../context/Cart";

export default function ProductDetail() {
  const { id } = useParams();
  const { product, FetchSingleProduct } = useProducts();
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      await FetchSingleProduct(id);
    }
    fetchProduct();
  }, [id]);

  return (
    <main className="text-white px-4 sm:px-6 md:px-10 py-10 min-h-screen bg-zinc-900">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* LEFT: Images */}
        <div className="lg:w-1/2 flex flex-col gap-4 ">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full object-cover border-2 border-zinc-800 rounded-2xl"
          />
          <div className="flex items-center justify-between gap-2 overflow-x-auto bg-zinc-800 border-2 border-zinc-700 rounded-2xl">
            {product.images?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.title}-${idx}`}
                className="w-24 h-24 object-cover rounded-lg border-2 border-zinc-700 hover:border-blue-500 cursor-pointer transition-all"
              />
            ))}
          </div>
        </div>
          
        {/* RIGHT: Details */}
        <div className="lg:w-1/2 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold">{product.title}</h1>
            <p className="text-sm sm:text-base text-neutral-400">
              {product.description}
            </p>

            <div className="flex flex-wrap gap-3 items-center mt-2">
              <span className="bg-blue-200 text-zinc-900 px-3 py-1 rounded-md">
                {product.category}
              </span>
              <span
                className={`${
                  product.stock >= 50
                    ? "bg-green-300 text-zinc-900"
                    : product.stock >= 20
                    ? "bg-yellow-100 text-zinc-900"
                    : "bg-red-300 text-zinc-900"
                } px-3 py-1 rounded-md`}
              >
                {product.stock} in stock
              </span>
            </div>

            <span className="text-2xl sm:text-3xl font-bold text-green-300">
              ${product.price}
            </span>

            {/* Extra Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm sm:text-base">
              <div>
                <strong>Brand:</strong> {product.brand}
              </div>
              <div>
                <strong>SKU:</strong> {product.sku}
              </div>
              <div>
                <strong>Weight:</strong> {product.weight} g
              </div>
              <div>
                <strong>Dimensions:</strong> {product.dimensions?.width} x{" "}
                {product.dimensions?.height} x {product.dimensions?.depth} cm
              </div>
              <div>
                <strong>Warranty:</strong> {product.warrantyInformation}
              </div>
              <div>
                <strong>Shipping:</strong> {product.shippingInformation}
              </div>
              <div>
                <strong>Availability:</strong> {product.availabilityStatus}
              </div>
              <div>
                <strong>Return Policy:</strong> {product.returnPolicy}
              </div>
              <div>
                <strong>Minimum Order:</strong> {product.minimumOrderQuantity}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-xl font-bold text-lg text-white"
              >
                Add to Cart
              </button>
              <button className="flex-1 border bg-green-500 text-gray-900 border-green-100 hover:bg-green-400 transition-all py-3 rounded-xl font-semibold">
                Buy Now
              </button>
            </div>

            {/* Reviews */}
            {product.reviews?.length > 0 && (
              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">Reviews</h2>
                <div className="flex flex-col gap-4">
                  {product.reviews.map((r, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-zinc-800 rounded-lg border border-zinc-700"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">{r.reviewerName}</span>
                        <span className="text-yellow-400">{r.rating}★</span>
                      </div>
                      <p className="text-sm text-neutral-400">{r.comment}</p>
                      <p className="text-xs text-neutral-500 mt-1">
                        {new Date(r.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Meta / QR */}
            {product.meta?.qrCode && (
              <div className="mt-8 flex flex-col items-center">
                <h3 className="font-semibold mb-2">Scan QR Code</h3>
                <img
                  src={product.meta.qrCode}
                  alt="QR code"
                  className="w-32 h-32 object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
