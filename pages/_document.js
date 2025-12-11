import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased relative w-screen h-screen">
        {/* Full-page blurred background */}
        <img
          className="fixed brightness-60 top-0 left-0 w-full h-full object-cover blur-[3px] z-0"
          src="/Screenshot 2025-12-11 112716.png"
          alt="Gym background"
        />

        {/* App content on top */}
        <div className="relative z-10">
          <Main />
        </div>

        <NextScript />
      </body>
    </Html>
  );
}
