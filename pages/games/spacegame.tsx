import Layout from '../../components/Layout';
import type { ReactElement } from 'react';

export default function SpaceGame() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Space Game</h1>
      <p className="text-lg">Enjoy our space-themed game!</p>
    </div>
  );
}

SpaceGame.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};
