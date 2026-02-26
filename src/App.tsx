import Navbar from './components/Navbar.tsx';
import TestingFormSection from './components/TestingFormSection.tsx';
import Footer from './components/Footer.tsx';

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
