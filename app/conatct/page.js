import React from 'react'
import Link from 'next/link'

 const conatct = () => {
  return (
     <section className="py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Start?
        </h2>
        <p className="text-lg mb-6">
          Contact us today and let's build something amazing.
        </p>

        <Link
          href="/contact"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Contact Us
        </Link>
      </section>
  )
}
export default conatct
