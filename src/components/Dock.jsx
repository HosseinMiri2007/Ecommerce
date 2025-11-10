import { BiHome } from "react-icons/bi";
import { GiHelp } from "react-icons/gi";
import { CgShoppingCart } from "react-icons/cg";
import { GrGithub } from "react-icons/gr";
import { useNavigate } from "react-router-dom";

export default function Dock() {
  const navigate = useNavigate();
  return (
    <div
      className="md:hidden sticky bottom-0 left-0 right-0 mx-auto px-2 py-3 
        flex items-center justify-between w-full children:text-5xl
        rounded-t-2xl bg-zinc-900 border border-zinc-700 z-50
        children:cursor-pointer hover:children:scale-110 children:transition-all
        hover:children:text-hover children:rounded-full children:p-2
       "
    >
      <div onClick={() => navigate("/home")}>
        <BiHome />
      </div>
      <div onClick={() => navigate("/about")}>
        <GiHelp />
      </div>
      <div
        onClick={() =>
          (document.location.href = "https://github.com/HosseinMiri2007")
        }
      >
        <GrGithub />
      </div>
      <div onClick={() => navigate("/")}>
        <CgShoppingCart />
      </div>
    </div>
  );
}
