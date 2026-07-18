import React from 'react'

const Page = () => {
  return (
    <section className="min-h-screen bg-linear-to-r from-pink-200 via-pink-500 to-pink-600 flex flex-col items-center justify-center pt-45 px-6 py-12">
      {/* Hero Section */}
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 text-shadow-md">
          Pricing Plans 💰
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Keep a good eye on pricing tags. Choose the plan that fits your needs and budget.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl">
        {[
          { title: "Free", price: "$0", desc: "Basic features to get started." },
          { title: "Pro", price: "$19/mo", desc: "Advanced tools for professionals." },
          { title: "Enterprise", price: "$49/mo", desc: "Full suite for teams & businesses." },
        ].map((plan, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{plan.title}</h2>
            <p className="text-3xl font-extrabold text-black mb-4">{plan.price}</p>
            <p className="text-gray-600 mb-6">{plan.desc}</p>
            <button className="px-6 py-2 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition">
              Choose {plan.title}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Page
