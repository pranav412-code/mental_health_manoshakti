import React from 'react';
import Navbar from './components/Navbar';
import TestingFormSection from './components/TestingFormSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans gradient-radial-bg">
      <Navbar />
      <main className="flex-grow">
        <TestingFormSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
