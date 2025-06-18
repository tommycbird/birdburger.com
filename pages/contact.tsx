import Layout from '../components/Layout';
import type { ReactElement } from 'react';

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="text-lg">Get in touch with the birdburger.com team.</p>
    </div>
  );
}

Contact.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
