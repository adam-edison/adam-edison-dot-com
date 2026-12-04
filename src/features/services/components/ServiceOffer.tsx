import Link from 'next/link';

export function ServiceOffer() {
  return (
    <section className="space-y-6 text-lg text-gray-300 leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold text-white">Fix your vibe-coded app</h1>
      <p>
        I refactor and fix apps built with AI coding tools, and any other app that needs a cleanup. I find the bugs, fix
        the behavior, and add tests so the bugs stay fixed.
      </p>
      <h2 className="text-2xl font-bold text-white">How pricing works</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>I charge per project, not per hour.</li>
        <li>Send me a message about your app. I review the code and send you a fixed price before any work starts.</li>
        <li>I have limited time for side work. I take one client at a time, so there may be a short waitlist.</li>
      </ul>
      <Link
        href="/contact"
        className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        Ask for a code review
      </Link>
    </section>
  );
}
