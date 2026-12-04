import Link from 'next/link';

export function ServiceOffer() {
  return (
    <section className="space-y-6 text-lg text-gray-300 leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold text-white">Fix your vibe-coded app</h1>
      <p>
        You built an app with AI. It mostly works, but some things break, and you are not sure what else is hiding in
        there. I am a software engineer with 10+ years of experience. I find the bugs, fix them, and add automatic
        checks so they stay fixed.
      </p>
      <h2 className="text-2xl font-bold text-white">How pricing works</h2>
      <ul className="list-disc pl-6 space-y-2">
        <li>You pay one price for the whole project, not by the hour.</li>
        <li>
          Send me a message about your app. I look through the code and send you a fixed price before any work starts.
        </li>
        <li>I have limited time for side work. I take one client at a time, so there may be a short waitlist.</li>
      </ul>
      <Link
        href="/contact"
        className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
      >
        Get a price for your app
      </Link>
    </section>
  );
}
