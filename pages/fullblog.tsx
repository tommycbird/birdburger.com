import Layout from '../components/Layout';
import type { ReactElement } from 'react';

export default function FullBlog() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Full Blog</h1>
      <p className="text-lg">Read all our disc golf stories and updates.</p>
    </div>
  );
}

FullBlog.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
