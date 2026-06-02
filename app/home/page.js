import React from 'react'

const page = () => {
  return (
       <section className="py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Fast Performance
            </h3>
            <p>
              Next.js provides excellent performance with server-side
              rendering and static generation.
            </p>
          </div>

          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Responsive Design
            </h3>
            <p>
              Tailwind CSS helps create beautiful and responsive
              websites quickly.
            </p>
          </div>

          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Easy Development
            </h3>
            <p>
              Modern tools and reusable components make development
              easier and faster.
            </p>
          </div>
        </div>
      </section>
  )
}

export default page