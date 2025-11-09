import { BiMenu, BiSearch, BiUser } from "react-icons/bi";
import { CgShoppingCart } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../../context/Api";
import { useCart } from "../../context/Cart";

export default function Navbar() {
  const navigate = useNavigate();
  const { SearchProduct, setQuery, query } = useProducts();
  const { cartGlobalCount } = useCart();

  // search form

  return (
    <nav className="relative flex justify-between items-center">
      {/* menu items and logo */}
      <div className="flex items-center gap-2  children:transition-all">
        <div
          className="p-0.5 rounded-full hover:text-hover"
          onClick={() => navigate("/")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width="64"
            height="64"
          >
            <path
              d="M12 40 Q20 12, 32 32 Q44 12, 52 40"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="12"
              y1="40"
              x2="52"
              y2="40"
              stroke="#60A5FA"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="16" cy="44" r="4" fill="#60A5FA" />
            <circle cx="48" cy="44" r="4" fill="#60A5FA" />
          </svg>
        </div>
        <ul
          className="hidden md:flex items-center gap-2 *:first-letter:
       hover:children:text-hover children:transition-all
       children:p-2 children:rounded-md
       "
        >
          <li onClick={() => navigate("/home")}>Landing</li>
          <li onClick={()=>navigate('/')}>Shop</li>
          <li onClick={()=>navigate('/about')}>About Us</li>
        </ul>
      </div>

      {/*  search form*/}

      <div className="hidden md:flex items-center md:max-w-[30%] lg:max-w-[50%] w-full">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            SearchProduct();
            navigate("/");
          }}
          className="flex items-center w-full bg-zinc-900/70 border border-zinc-700 placeholder:text-zinc-300 p-2 rounded-full text-md"
        >
          <input
            type="text"
            placeholder="search for anything...."
            className="flex-1 bg-transparent placeholder:text-zinc-400 text-zinc-200"
            onChange={(e) => setQuery(e.target.value)}
            value={query}
          />
          <div
            onClick={SearchProduct}
            className="cursor-pointer children:rounded-full hover:children:text-blue-500 children:transition-colors text-2xl"
          >
            <BiSearch />
          </div>
        </form>
      </div>

      {/* cart and profile div */}
      <div
        className="flex items-center gap-0 md:gap-2 children:p-2 children:cursor-pointer 
      children:transition-all mr-0 md:mr-1 children:rounded-full hover:children:text-hover"
      >
        <div
          className="md:hidden children:p-0.5 children:rounded-full hover:children:text-hover
         text-4xl md:text-3xl"
        >
          <BiSearch />
        </div>
        <div
          className="relative children:p-0.5 children:rounded-full 
          text-4xl md:text-3xl cursor-pointer"
          onClick={() => navigate("/cart")}
        >
          <CgShoppingCart />
          {/* CART COUNT BADGE */}
          <span
            className="absolute -top-2 -right-2 bg-blue-400 text-gray-700
           text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg"
          >
            {cartGlobalCount}
          </span>
        </div>
        <div
          className="children:p-0.5 children:rounded-full hover:children:text-hover
         text-4xl md:text-3xl"
        >
          <BiUser />
        </div>
      </div>
    </nav>
  );
}
