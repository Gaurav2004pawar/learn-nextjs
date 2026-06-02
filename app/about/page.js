import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
     <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">About Us</h2>
          <p className="text-lg text-gray-700 mb-6">
            We create modern web applications using the latest
            technologies like React, Next.js, Node.js, and MongoDB.
          </p>

          <Link
            href="/about"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Read More
          </Link>
        </div>
      </section>
  )
}

export default page