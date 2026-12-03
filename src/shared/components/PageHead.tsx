import Head from 'next/head';

interface PageHeadProps {
  title: string;
  description: string;
  path: string;
}

const SITE_URL = 'https://adamedison.com';
const SHARE_IMAGE_URL = `${SITE_URL}/photos/adam-edison-share.jpg`;

export function PageHead({ title, description, path }: PageHeadProps) {
  const pageUrl = `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Adam Edison" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={SHARE_IMAGE_URL} />
      <meta property="og:image:alt" content="Adam Edison" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
