'use client';

import Link from 'next/link';
import { FiShoppingBag, FiPhone, FiHome } from 'react-icons/fi';

export default function HomePage() {
  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#ffffff', minHeight: '100vh', paddingBottom: '100px' }}>
      
      <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px' }}>
        <div style={{ 
          position: 'relative', 
          width: '100%', 
          height: '500px', 
          borderRadius: '30px', 
          overflow: 'hidden', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          border: '8px solid white'
        }}>
          <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=80" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
            alt="Storefront" 
          />
          
          <div style={{ 
            position: 'absolute', 
            top: 0, left: 0, right: 0, bottom: 0, 
            backgroundColor: 'rgba(0,0,0,0.5)', 
            zIndex: 10 
          }}></div>

          <div style={{ 
            position: 'absolute', 
            top: '50%', left: '50%', transform: 'translate(-50%, -50%)', 
            textAlign: 'center', 
            zIndex: 20, 
            width: '100%' 
          }}>
            <h1 style={{ 
              color: 'white', 
              fontSize: 'clamp(40px, 8vw, 90px)', 
              fontWeight: '900', 
              letterSpacing: '-2px', 
              margin: 0,
              textTransform: 'uppercase'
            }}>
              KAL <span style={{ color: '#3b82f6' }}>FASHION</span>
            </h1>
            <div style={{ height: '6px', width: '100px', backgroundColor: '#3b82f6', margin: '20px auto' }}></div>
            <p style={{ color: 'white', letterSpacing: '8px', fontSize: '12px', fontWeight: 'bold', opacity: 0.8 }}>
              NEW YORK CITY • EST 2026
            </p>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '800px', margin: '60px auto', textAlign: 'center', padding: '0 20px' }}>
        <h2 style={{ color: '#3b82f6', fontSize: '14px', letterSpacing: '4px', fontWeight: '900', textTransform: 'uppercase', marginBottom: '20px' }}>
          Welcome to the Future of Style
        </h2>
        <p style={{ fontSize: '24px', color: '#111827', lineHeight: '1.6', fontWeight: '500' }}>
          Kal Fashion is a premium boutique destination curated for those who value 
          <span style={{ fontWeight: '900', color: '#000' }}> quality, exclusivity, and modern aesthetics</span>. 
          Discover a world where every piece tells a story.
        </p>
      </div>

      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '20px',
        padding: '0 20px'
      }}>
        
        <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="nav-card" style={{ 
            width: '260px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', 
            padding: '40px 20px', borderRadius: '24px', textAlign: 'center', transition: '0.3s' 
          }}>
            <FiHome style={{ fontSize: '30px', marginBottom: '15px', color: '#374151' }} />
            <div style={{ fontWeight: '900', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Main Entrance</div>
          </div>
        </Link>

        <Link href="/products" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="nav-card" style={{ 
            width: '260px', backgroundColor: '#3b82f6', color: 'white', 
            padding: '40px 20px', borderRadius: '24px', textAlign: 'center', transition: '0.3s',
            boxShadow: '0 10px 20px rgba(59,130,246,0.3)'
          }}>
            <FiShoppingBag style={{ fontSize: '30px', marginBottom: '15px' }} />
            <div style={{ fontWeight: '900', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Our Collections</div>
          </div>
        </Link>

        <Link href="/contact" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="nav-card" style={{ 
            width: '260px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', 
            padding: '40px 20px', borderRadius: '24px', textAlign: 'center', transition: '0.3s' 
          }}>
            <FiPhone style={{ fontSize: '30px', marginBottom: '15px', color: '#374151' }} />
            <div style={{ fontWeight: '900', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase' }}>Contact Us</div>
          </div>
        </Link>
      </div>

      <style jsx>{`
        .nav-card:hover {
          transform: translateY(-10px);
          background-color: #000000 !important;
          color: white !important;
          border-color: black !important;
        }
        .nav-card:hover :global(svg) {
          color: #3b82f6 !important;
        }
      `}</style>
    </div>
  );
}