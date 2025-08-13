// layouts/RootLayout.tsx - Shared layout component
import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
//import Navbar from './navbar';
import Footer from './footer';

const RootLayout = () => {
  return (
    <>
      <Helmet>
        <title>Victory Mesona - Strategic Business Leader</title>
        <meta name="description" content="Strategic business leader with 7+ years of proven excellence in growth, partnerships, and operational excellence." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preload" as="image" href="/book_cover.png" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col">
        {/* <Navbar /> */}
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RootLayout;
