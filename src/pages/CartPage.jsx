import { useCart } from "../context/Cart";
import { BiPlus, BiMinus, BiTrash } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button"
export default function CartPage() {
  const { cart, addProductCount, decProductCount, removeCart } = useCart();

  

  const navigate = useNavigate();
  return (
    <main className="text-white px-6 py-10 min-h-screen">
      <h1 className="text-4xl font-bold mb-10 text-center">Your Cart</h1>

      {/* CART CONTAINER */}
      <div className="flex flex-col lg:flex-row gap-5 justify-between">
        {/* LEFT: CART ITEMS LIST */}
        <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
          {/* Single Cart Item */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-zinc-800/60 p-4 rounded-xl hover:bg-zinc-800 transition-colors"
            >
              {/* Image */}
              <div className="flex items-center gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                {/* Title + Price */}
                <div>
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-zinc-400 text-sm">{item.category}</p>
                  <p className="text-blue-400 font-bold mt-1">${item.price}</p>
                </div>
              </div>

              {/* Quantity Controls + Remove */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decProductCount(item)}
                    className="bg-zinc-700 p-1 rounded-md text-xl hover:bg-zinc-600 transition-colors"
                  >
                    <BiMinus />
                  </button>
                  <span className="text-lg font-semibold">{item.count}</span>
                  <button
                    onClick={() => addProductCount(item)}
                    className="bg-zinc-700 p-1 rounded-md text-xl hover:bg-zinc-600 transition-colors"
                  >
                    <BiPlus />
                  </button>
                </div>

                <button
                  onClick={() => removeCart(item)}
                  className="text-red-500 hover:text-red-400 transition-colors text-3xl"
                >
                  <BiTrash />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: SUMMARY CARD */}
        <div className="lg:w-1/3 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-max">
          <h2 className="text-2xl font-bold mb-6 text-center">Order Summary</h2>

          <div className="space-y-3 text-lg">
            <div className="flex justify-between">
              <span className="text-zinc-400">Subtotal</span>
              <span className="text-white font-semibold">$360</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Shipping</span>
              <span className="text-white font-semibold">$15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Tax</span>
              <span className="text-white font-semibold">$20</span>
            </div>
            <hr className="border-zinc-700 my-4" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-blue-400">$395</span>
            </div>
          </div>

          <Button title={'Proceed to Checkout'}/>

          <button
            onClick={() => navigate("/")}
            className="mt-4 w-full border border-zinc-700 hover:bg-zinc-800 transition-colors py-3 rounded-xl font-semibold text-zinc-300"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </main>
  );
}
