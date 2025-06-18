import Layout from '../components/Layout';
import type { ReactElement } from 'react';

export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Terms of Service</h1>
      <p className="text-lg">Read our terms of service.</p>
    </div>
  );
}

Terms.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
