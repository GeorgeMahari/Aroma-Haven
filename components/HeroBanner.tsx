
import React from 'react';

const HeroBanner: React.FC = () => {
  return (
    <section id="home" className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=2000')`,
          backgroundPosition: 'center',
          backgroundSize: 'cover'
        }}
      >
        <div className="absolute inset-0 bg-stone-900/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
          Descoperă Aroma Perfectă
        </h1>
        <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto drop-shadow-md">
          Cafea de specialitate și ceaiuri fine din întreaga lume, selectate pentru momentele tale de răsfăț.
        </p>
        <a 
          href="#products" 
          className="inline-block bg-amber-800 hover:bg-amber-700 text-white font-semibold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-xl"
        >
          Explorează colecția
        </a>
      </div>
    </section>
  );
};

export default HeroBanner;
