import Link from "next/link";

export default function About() {
  return (
    <main className="bg-purple-50 min-h-screen">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          About <span className="text-purple-600">NanoURL</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          NanoURL is a fast and reliable URL shortener that transforms long,
          cluttered links into clean, shareable URLs. Whether you're sharing
          links on social media, in emails, or with friends, NanoURL makes it
          simple and professional.
        </p>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-semibold mb-3">⚡ Fast</h2>
            <p className="text-gray-600">
              Generate short links instantly with a smooth and responsive
              experience.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-semibold mb-3">🔒 Secure</h2>
            <p className="text-gray-600">
              Built with modern web technologies to provide safe and reliable
              redirects.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <h2 className="text-2xl font-semibold mb-3">🌍 Simple</h2>
            <p className="text-gray-600">
              Designed with a clean interface so anyone can shorten links in
              just a few clicks.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-3xl font-bold text-gray-900">
          Ready to get started?
        </h2>

        <p className="mt-3 text-gray-600">
          Create your first short link in seconds.
        </p>

        <Link href="/shortener">
          <button className="mt-8 px-8 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition">
            Shorten a URL
          </button>
        </Link>
      </section>
    </main>
  );
}