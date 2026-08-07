import Image from "next/image";
import Link from "next/link";
import AnimatedText from "@/component/AnimatedText";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Home() {
  return (
    <>
      <main className="bg-purple-100">
        <section className="py-6 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            <div className="p-10 md:p-20 space-y-8">
              <div className=" flex flex-col justify-center items-center gap-4 ">
                <h1 className={`${poppins.className} font-bold text-3xl`}>
                  Shorten Your Links, Share with Confidence
                </h1>

                <p>
                  Transform long, cluttered URLs into short, clean, and
                  memorable links that are easy to share, manage, and remember
                  across social media, emails, messages, and websites.
                </p>
              </div>

              <AnimatedText />

              <Link href="/shortener">
                <button className="bg-purple-500 font-bold p-2 rounded-lg shadow-lg cursor-pointer text-white self-center">
                  Try Now
                </button>
              </Link>
            </div>
            <div className="relative h-64 md:h-auto">
              <Image
                className="object-cover mix-blend-darken"
                fill={true}
                alt="office image"
                src={"/vector.jpg"}
              ></Image>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-gray-900">
                Why Choose <span className="text-blue-600">NanoURL?</span>
              </h2>
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Everything you need to create, manage, and share short links
                with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="p-8 rounded-2xl border hover:shadow-xl transition">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
                <p className="text-gray-600">
                  Generate short URLs instantly without waiting.
                </p>
              </div>

              <div className="p-8 rounded-2xl border hover:shadow-xl transition">
                <div className="text-4xl mb-4">🔗</div>
                <h3 className="text-xl font-semibold mb-2">
                  Custom Short Links
                </h3>
                <p className="text-gray-600">
                  Create personalized URLs that are easy to remember.
                </p>
              </div>

              <div className="p-8 rounded-2xl border hover:shadow-xl transition">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="text-xl font-semibold mb-2">Secure Redirects</h3>
                <p className="text-gray-600">
                  Every redirect is fast, secure, and reliable.
                </p>
              </div>

              <div className="p-8 rounded-2xl border hover:shadow-xl transition">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-semibold mb-2">Mobile Friendly</h3>
                <p className="text-gray-600">
                  Works seamlessly across desktops, tablets, and smartphones.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-bold text-gray-900">
                How It <span className="text-purple-600">Works</span>
              </h2>
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                Shortening your links takes just a few seconds. Follow these
                simple steps and start sharing smarter URLs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="relative text-center p-6 rounded-2xl border hover:shadow-xl transition">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                  1
                </div>

                <h3 className="text-xl font-semibold mb-3">Paste Your URL</h3>

                <p className="text-gray-600">
                  Copy and paste your long URL into the input box.
                </p>
              </div>

              <div className="relative text-center p-6 rounded-2xl border hover:shadow-xl transition">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                  2
                </div>

                <h3 className="text-xl font-semibold mb-3">Generate Link</h3>

                <p className="text-gray-600">
                  Click the button to instantly create a short URL.
                </p>
              </div>

              <div className="relative text-center p-6 rounded-2xl border hover:shadow-xl transition">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                  3
                </div>

                <h3 className="text-xl font-semibold mb-3">Copy & Share</h3>

                <p className="text-gray-600">
                  Copy your new short link and share it anywhere.
                </p>
              </div>

              <div className="relative text-center p-6 rounded-2xl border hover:shadow-xl transition">
                <div className="w-14 h-14 mx-auto rounded-full bg-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-5">
                  4
                </div>

                <h3 className="text-xl font-semibold mb-3">Manage Links</h3>

                <p className="text-gray-600">
                  Keep your links organized and access them whenever you need.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-10 md:p-16 text-center shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Shorten Your First Link?
            </h2>

            <p className="mt-5 text-lg text-purple-100 max-w-2xl mx-auto">
              Join thousands of users who trust NanoURL to create fast, secure,
              and shareable short links. Get started in just one click.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/shortener">
                <button className="bg-white text-purple-700 font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition cursor-pointer">
                  Get Started
                </button>
              </Link>

              <Link href="/about">
                <button className="border border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white hover:text-purple-700 transition cursor-pointer">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
