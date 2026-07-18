import React from 'react'

const Page = () => {
  return (
    <section className="min-h-screen bg-linear-to-r from-pink-200 via-pink-600 to-pink-700 flex flex-col items-center justify-center pt-45 px-6 py-12">
      {/* Hero Section */}
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 text-shadow-md">
          Market Insights 📈
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Know what's going on in the market. Stay ahead with trends, updates, and opportunities.
        </p>
        <button className="px-6 py-3 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition">
          Explore Trends
        </button>
      </div>

      {/* Market Cards */}
      <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
        {[
          { title: "Stocks", desc: "Track the latest stock market movements." },
          { title: "Crypto", desc: "Stay updated on Bitcoin, Ethereum & more." },
          { title: "Startups", desc: "Discover emerging businesses and innovations." },
          { title: "Global Economy", desc: "Understand worldwide financial shifts." },
          { title: "Tech Market", desc: "Follow trends in software & hardware." },
          { title: "Real Estate", desc: "Insights into property and housing markets." },
        ].map((topic, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">{topic.title}</h2>
            <p className="text-gray-600">{topic.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Page
