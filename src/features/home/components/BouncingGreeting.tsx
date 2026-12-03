const greeting = 'Hello, there!';
const letters = Array.from(greeting);
const secondsBetweenLetters = 0.1;

export function BouncingGreeting() {
  return (
    <p className="text-5xl md:text-7xl font-bold text-center py-6 mb-6 md:mb-10">
      <span className="sr-only">{greeting}</span>
      <span aria-hidden="true">
        {letters.map((letter, index) => (
          <span
            key={index}
            className="bouncing-letter inline-block whitespace-pre"
            style={{ animationDelay: `${index * secondsBetweenLetters}s` }}
          >
            {letter}
          </span>
        ))}
      </span>
    </p>
  );
}
