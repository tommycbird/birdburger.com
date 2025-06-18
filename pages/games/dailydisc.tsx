import Layout from '../../components/Layout';
import type { ReactElement } from 'react';

export default function DailyDisc() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Daily Disc Game</h1>
      <p className="text-lg">Play the daily disc game!</p>
    </div>
  );
}

DailyDisc.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
