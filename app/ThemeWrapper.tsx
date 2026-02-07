'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSun, FiMoon, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';

export default function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  const theme = {
    bg: darkMode ? '#0D0D0D' : '#F7F7F5',       
    text: darkMode ? '#E0E0E0' : '#1A1A1A',     
    border: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    navBg: darkMode ? 'rgba(13, 13, 13, 0.85)' : 'rgba(247, 247, 245, 0.85)'
  };

  useEffect(() => {
    document.body.style.backgroundColor = theme.bg;
    document.body.style.color = theme.text;
    document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
  }, [darkMode, theme.bg, theme.text]);

  return (
    <div style={{ backgroundColor: theme.bg, color: theme.text, minHeight: '100vh' }}>
      <nav style={{ 
        display: 'flex', justifyContent: 'space-between', padding: '20px 40px', 
        borderBottom: `1px solid ${theme.border}`, alignItems: 'center', 
        position: 'sticky', top: 0, backgroundColor: theme.navBg, backdropFilter: 'blur(10px)', zIndex: 1000 
      }}>
        
        {/* LEFT SIDE: Only the Back Button remains */}
        <div style={{ display: 'flex', gap: '30px', minWidth: '200px' }}>
          {pathname !== '/' && (
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px' }}>
              <FiArrowLeft /> BACK TO HOME
            </Link>
          )}
        </div>

        {/* CENTER: LOGO */}
        <Link href="/" style={{ fontWeight: '900', fontSize: '24px', letterSpacing: '6px', textDecoration: 'none', color: 'inherit' }}>
          KAL
        </Link>

        {/* RIGHT SIDE: TOOLS */}
        <div style={{ display: 'flex', gap: '25px', alignItems: 'center', minWidth: '200px', justifyContent: 'flex-end' }}>
          <Link href="/products" style={{ textDecoration: 'none', color: 'inherit', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px' }}>SHOP</Link>
          <button onClick={() => setDarkMode(!darkMode)} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex' }}>
            {darkMode ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <FiShoppingBag size={18} />
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
}