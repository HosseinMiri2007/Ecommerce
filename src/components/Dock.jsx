import { BiCode, BiHome,BiNews } from "react-icons/bi";
import { GiHelp } from "react-icons/gi";
import { CgShoppingCart } from "react-icons/cg";

export default function Dock() {
  return (
    <div
      className="md:hidden sticky bottom-0 left-0 right-0 mx-auto px-2 py-3 
        flex items-center justify-between w-full children:text-5xl
        rounded-t-2xl bg-zinc-900 border border-zinc-700 z-50
        children:cursor-pointer hover:children:scale-110 children:transition-all
        hover:children:text-hover children:rounded-full children:p-2
       "
    >
      <div>
        <BiHome />
      </div>
      <div>
        <GiHelp />
      </div>
      <div>
        <BiCode />
      </div>
      <div>
        <CgShoppingCart />
      </div>
    </div>
  );
}
