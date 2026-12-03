import type { Metadata } from 'next';
import ReadingRoom from './ReadingRoom';

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Essays and writing by Cristiana Murgoci, and a selected reading list.',
};

export const revalidate = 86400;

export default function WritingPage() {
  return <ReadingRoom />;
}
