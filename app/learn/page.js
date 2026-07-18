import React from 'react'

const Page = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-pink-700 via-pink-600 to-pink-300 pt-24">
      <div className="text-center p-10 bg-white rounded-2xl shadow-xl max-w-xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 text-shadow-md">
          Learn and Grow 🚀
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Unlock your potential with resources, tutorials, and guides designed to help you grow step by step.
        </p>
        <button className="px-6 py-3 bg-black text-white font-semibold rounded-full shadow-md hover:bg-pink-700 transition">
          Start Learning
        </button>
      </div>
    </section>
  )
}

export default Page
