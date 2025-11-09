export default function Footer() {
  return (
    <footer className="bg-zinc-800 rounded-xl border-2 border-zinc-700 text-white py-12 px-6 lg:px-20 animate-fade-in-delay">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <div className="text-2xl font-bold mb-4 md:mb-0">MyShop</div>
        <div className="space-x-6">
          <a href="#" className="hover:text-blue-500">
            Home
          </a>
          <a href="#" className="hover:text-blue-500">
            Shop
          </a>
          <a href="#" className="hover:text-blue-500">
            Contact
          </a>
        </div>
      </div>
      <p className="text-center text-gray-400">
        &copy; 2025 MyShop. All rights reserved.
      </p>
    </footer>
  );
}
