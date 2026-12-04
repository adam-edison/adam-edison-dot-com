interface CodeSampleProps {
  caption: string;
  html: string;
}

// The html comes from Shiki at build time, and the code inside it comes from example-projects.ts.
export function CodeSample({ caption, html }: CodeSampleProps) {
  return (
    <figure className="min-w-0">
      <figcaption className="text-sm font-bold uppercase tracking-wide text-gray-400 mb-2">{caption}</figcaption>
      <div
        className="text-sm [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-gray-800 [&_pre]:p-4"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  );
}
