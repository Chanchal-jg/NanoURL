import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className=" mx-auto px-3 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <h2 className="text-xl font-bold text-white">
          Nano<span className="text-purple-500">URL</span>
        </h2>

       

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} NanoURL
        </p>
      </div>
    </footer>
  );
}