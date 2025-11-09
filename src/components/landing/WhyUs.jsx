export default function WhyUs() {
  return (
    <section className="bg-zinc-800 rounded-xl border-2 border-zinc-700 py-16 px-6 lg:px-20 flex flex-col lg:flex-row items-center justify-between animate-fade-in-delay">
      <div className="lg:w-1/2 flex justify-center">
        <img
          src="/multiple-options.svg"
          alt="why us"
          className="w-full max-w-md"
        />
      </div>
      <div className="lg:w-1/2 mb-8 lg:mb-0">
        <h2 className="text-3xl font-bold mb-4 text-white">Why Choose Us?</h2>
        <p className="text-gray-300 mb-6">
          We combine quality, speed, and reliability to give you the best
          shopping experience online.
        </p>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Trusted by thousands of customers</li>
          <li>Wide range of products</li>
          <li>Easy returns and refunds</li>
        </ul>
      </div>
    </section>
  );
}
