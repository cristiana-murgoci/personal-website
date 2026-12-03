import type { Metadata } from 'next';
import ReadingRoom from '../writing/ReadingRoom';

// The shareable link to the reading list: /library lands in the dollhouse
// with library.sys already open on the bookshelf.
export const metadata: Metadata = {
  title: 'Library',
  description: 'The bookshelf at cristianamurgoci.com: what I have been reading.',
  // A page-level openGraph replaces the layout's wholesale (metadata merges
  // shallowly), so the shared fields are restated here or the link unfurls
  // with no image.
  openGraph: {
    title: 'Library · Cristiana Murgoci',
    description: 'The bookshelf at cristianamurgoci.com: what I have been reading.',
    type: 'website',
    url: 'https://cristianamurgoci.com/library',
    images: [
      { url: '/headshot.jpg', width: 800, height: 1067, alt: 'Cristiana Murgoci' },
    ],
  },
};

export const revalidate = 86400;

export default function LibraryPage() {
  return <ReadingRoom openLibrary />;
}
