"use client";

export default function Home() {
  const handleClick = () => {
    alert("🎉 You clicked the button!");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        🚀 Welcome to My First Next.js + Tailwind Page!
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Hi, I'm Ally! I'm a second year CS major at Cal Poly SLO.
      </p>
      <button
        onClick={handleClick}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
      >
        Click Me!
      </button>
    </main>
  );
}
