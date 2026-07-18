import React from 'react'

const Page = () => {
  const templates = [
    { name: "Portfolio", desc: "Showcase your work and skills." },
    { name: "Business Landing", desc: "Perfect for startups and companies." },
    { name: "E‑Commerce", desc: "Sell products with a clean storefront." },
    { name: "Blog", desc: "Share your thoughts and articles." },
    { name: "Resume", desc: "Highlight your career journey." },
    { name: "Creative Poster", desc: "Designs for events and promotions." },
  ]

  return (
    <section className="min-h-screen bg-linear-to-r from-pink-300 via-pink-400 to-pink-500 flex flex-col items-center pt-45 px-6 py-12">
      {/* Hero Section */}
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-2xl">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4 text-shadow-md">
          Your Templates Matter 🖌️
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Choose from a variety of templates crafted to make your projects shine.
        </p>
      </div>

      {/* Templates Grid */}
      <div className="mt-16 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl">
        {templates.map((template, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transform transition flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{template.name}</h2>
            <p className="text-gray-600 mb-6">{template.desc}</p>
            <button className="px-6 py-2 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition">
              Use {template.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Page
