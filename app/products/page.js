import React from 'react'

const Page = () => {
  const products = [
    { name: "Starter Pack", desc: "Perfect for beginners exploring our tools.", price: "$9" },
    { name: "Pro Suite", desc: "Advanced features for professionals.", price: "$29" },
    { name: "Enterprise", desc: "Full solution for teams & businesses.", price: "$99" },
    { name: "Creative Kit", desc: "Design resources for creators.", price: "$19" },
    { name: "Analytics Hub", desc: "Track performance and insights.", price: "$39" },
    { name: "Marketing Tools", desc: "Boost your reach and engagement.", price: "$49" },
  ]

  return (
    <section className="min-h-screen bg-linear-to-r from-pink-800 via-pink-500 to-pink-200 flex flex-col items-center pt-45 px-6 py-12">
      {/* Hero Section */}
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 text-shadow-md">
          Our Products 🛍️
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          What products for which customer? Explore our range of solutions tailored for everyone.
        </p>
      </div>

      {/* Product Grid */}
      <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h2>
            <p className="text-gray-600 mb-4">{product.desc}</p>
            <p className="text-xl font-extrabold text-black mb-6">{product.price}</p>
            <button className="px-6 py-2 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Page
