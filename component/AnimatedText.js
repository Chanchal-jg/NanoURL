// components/AnimatedText.jsx

"use client";

import { TypeAnimation } from "react-type-animation";

export default function AnimatedText() {
  return (
    <TypeAnimation
      className="font-bold text-2xl text-slate-700 flex"
      sequence={[
        "Short URLs",
        1500,
        "Clean Links",
        1500,
      ]}
      repeat={Infinity}
    />
  );
}