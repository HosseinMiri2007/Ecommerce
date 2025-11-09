import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="sticky top-5 left-0 right-0 mx-auto z-50 my-5 border backdrop-blur-lg
     bg-zinc-800 border-zinc-700 rounded-xl md:w-full">
      <Navbar/>
    </header>
  );
}
