export default function About() {
  return (
    <div className="min-h-screen bg-zinc-900 text-white overflow-hidden children:transition-all">
      {/* Hero Section */}
      <div className="relative flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto py-20 px-6 md:px-12 gap-12">
        {/* Animated Avatar */}
        <div className="w-52 h-52 md:w-64 md:h-64 rounded-xl overflow-hidden shadow-xl animate-bounce-slow">
          <img
            src="https://avatars.githubusercontent.com/u/173392523?v=4"
            alt="Hossein Miri"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Text Section */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-500 animate-fade-in">
            Hossein Miri
          </h1>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed animate-slide-in-left">
            Founder of this site. Passionate about web development and creating
            interactive, modern, and engaging digital experiences. Skilled in
            frontend bringing ideas to life with clean and responsive designs.
          </p>
          <div className="flex justify-center md:justify-start gap-4 animate-fade-in-delay">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105">
              Download My Resume
            </button>
            <button className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 hover:from-purple-700 hover:via-pink-600 hover:to-red-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105">
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-zinc-800 py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-500 animate-fade-in">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in-up children:transition-all children:cursor-default">
            <div className="bg-zinc-900 p-6 rounded-xl shadow-2xl hover:shadow-blue-500/50 transition-shadow transform hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-blue-400 mb-2">
                Modern Dark Mode
              </h3>
              <p className="text-gray-300">
                Beautiful, sleek, and eye-friendly dark designs for the modern
                web.
              </p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl shadow-2xl hover:shadow-pink-500/50 transition-shadow transform hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-pink-400 mb-2">
                Responsive Design
              </h3>
              <p className="text-gray-300">
                Looks perfect on all devices: mobile, tablet, and desktop.
              </p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-shadow transform hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-purple-400 mb-2">
                High Performance
              </h3>
              <p className="text-gray-300">
                Optimized for speed and smooth interaction across the site.
              </p>
            </div>
            <div className="bg-zinc-900 p-6 rounded-xl shadow-2xl hover:shadow-teal-500/50 transition-shadow transform hover:-translate-y-2">
              <h3 className="text-xl font-semibold text-teal-400 mb-2">
                Engaging UI
              </h3>
              <p className="text-gray-300">
                Interactive and fun interfaces that users love to navigate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
