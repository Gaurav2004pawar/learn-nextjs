import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4">MyApp</h2>
            <p className="text-gray-400">
              Building modern web applications with Next.js and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
            <p className="text-gray-400">📧 info@myapp.com</p>
            <p className="text-gray-400">📞 +91 9876543210</p>
            <p className="text-gray-400">📍 Pune, Maharashtra</p>
          </div>
        </div>

        <hr className="my-6 border-gray-700" />

        <div className="text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} MyApp. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}