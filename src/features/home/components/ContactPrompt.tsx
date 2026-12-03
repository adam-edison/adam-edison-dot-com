import Link from 'next/link';

export function ContactPrompt() {
  return (
    <section className="max-w-5xl mx-auto bg-gray-950 border border-gray-800 rounded-lg p-8 md:p-12 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Open to new roles</h2>
      <p className="text-lg text-gray-300 leading-relaxed mb-8">
        Looking for a full-time role. Open to contract-to-hire and part-time.
      </p>
      <Link
        href="/contact"
        className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        Send me a message
      </Link>
    </section>
  );
}
