import Layout from '../components/Layout';
import type { ReactElement } from 'react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to birdburger.com!</h1>
      <p className="text-lg">Disc golf, blog, and more. Migrated to Next.js + TypeScript.</p>
    </div>
  );
}

Home.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
