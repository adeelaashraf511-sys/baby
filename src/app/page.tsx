export default function Page() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-20">
        <h1 className="text-4xl font-bold mb-4">Hi, I'm AI PortfolioTS 👋</h1>
        <p className="text-lg text-gray-600 max-w-2xl text-center">
          I am a Next.js + TypeScript developer building modern and scalable web apps.
        </p>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          Passionate developer with expertise in TypeScript, React, and Next.js.
          I love creating clean and functional web applications with a focus on
          user experience and performance.
        </p>
      </section>

      {/* Projects Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-6 rounded-xl shadow bg-white">
            <h3 className="text-xl font-semibold mb-2">AI PortfolioTS</h3>
            <p className="text-gray-600">
              A simple portfolio website built with Next.js 15 and TypeScript.
            </p>
          </div>
          <div className="p-6 rounded-xl shadow bg-white">
            <h3 className="text-xl font-semibold mb-2">WeatherNow</h3>
            <p className="text-gray-600">
              Weather app using free API and modern UI design.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="text-gray-700">
          Email: <a href="mailto:youremail@example.com" className="text-blue-600">youremail@example.com</a>
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} AI PortfolioTS. All rights reserved.
      </footer>
    </main>
  );
}
