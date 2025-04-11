import React from 'react';

const Home = () => {
  return <div></div>;
};

export default Home;

export async function getServerSideProps() {
  return {
    redirect: {
      destination: '/login',
      permanent: false,
    },
  };
}
