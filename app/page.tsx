export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <main className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Built with AI Studio</h1>
          <p className="text-xl text-gray-600">
            The fastest path from prompt to production with Gemini.
          </p>
        </div>
        
        <div className="mt-8">
          <a
            href="https://aistudio.google.com/apps"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            Start building
          </a>
        </div>
      </main>
    </div>
  );
}
