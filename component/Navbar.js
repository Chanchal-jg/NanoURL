import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-16 flex justify-between items-center text-white bg-purple-700 px-4">
      <Link href={"/"}>
        <div className="logo font-bold text-xl">NanoURL</div>
      </Link>
      <ul className="flex justify-center items-center gap-4">
        <Link href="/">
          <li>Home</li>
        </Link>
        <Link href="/about">
          <li>About</li>
        </Link>
        <Link href="/shortener">
          <li>Shortener</li>
        </Link>
        <li className=" justify-center items-center gap-4 hidden md:flex">
          <Link href="/shortener">
            <button className="bg-purple-500 font-bold p-2 rounded-lg shadow-lg cursor-pointer ">
              Try Now
            </button>
          </Link>
          <Link href="https://github.com/Chanchal-jg">
            <button className="bg-purple-500 font-bold p-2 rounded-lg shadow-lg cursor-pointer">
              GitHub
            </button>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
