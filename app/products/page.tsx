'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { FiHeart, FiArrowRight, FiSearch } from 'react-icons/fi';

export default function ProductsPage() {
  const [selectedCat, setSelectedCat] = useState('men');
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const ETB_RATE = 125; 

  const catConfigs: any = {
    men: { title: "Men's Universe", desc: "Tailored precision and premium materials.", apis: ["https://dummyjson.com/products/category/mens-shirts", "https://fakestoreapi.com/products/category/men's clothing"] },
    women: { title: "Women's Universe", desc: "Elegant silhouettes for the modern woman.", apis: ["https://dummyjson.com/products/category/womens-dresses", "https://dummyjson.com/products/category/tops", "https://fakestoreapi.com/products/category/women's clothing"] },
    shoes: { title: "The Shoe Archive", desc: "Step into luxury with curated footwear.", apis: ["https://dummyjson.com/products/category/mens-shoes", "https://dummyjson.com/products/category/womens-shoes"] },
    jewellery: { title: "Jewellery", desc: "Timeless pieces crafted for brilliance.", apis: ["https://fakestoreapi.com/products/category/jewelery"] },
    others: { title: "Accessories", desc: "The finishing touches to your style.", apis: ["https://dummyjson.com/products/category/sunglasses", "https://dummyjson.com/products/category/watches"] }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const endpoints = catConfigs[selectedCat].apis;
        const dataResults = await Promise.all(
          endpoints.map(async (url: string) => {
            try {
              const res = await fetch(url);
              return res.ok ? await res.json() : null;
            } catch (e) { return null; }
          })
        );
        let combinedData: any[] = [];
        dataResults.forEach(data => {
          if (!data) return;
          const items = Array.isArray(data) ? data : (data.products || []);
          const mapped = items.map((p: any) => ({
            id: `${p.id}-${Math.random()}`,
            title: p.title || p.name,
            price: Math.round((p.price || 0) * ETB_RATE), 
            image: p.thumbnail || p.image || (p.images && p.images[0]),
          }));
          combinedData = [...combinedData, ...mapped];
        });
        setProducts(combinedData.sort(() => Math.random() - 0.5));
      } catch (err) { console.error(err); } finally { setLoading(false); }
    };
    fetchData();
  }, [selectedCat]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [products, searchQuery]);

  const activeColor = '#3b82f6'; 
  const cardShadow = '0 10px 30px -10px rgba(0,0,0,0.15)';

  return (
    <div style={{ backgroundColor: 'transparent', paddingBottom: '100px', transition: 'all 0.4s ease' }}>
      
      <div style={{ textAlign: 'center', padding: '80px 20px 40px' }}>
        <h1 style={{ 
          fontSize: 'clamp(38px, 6vw, 65px)', 
          fontWeight: '900', 
          marginBottom: '10px', 
          textTransform: 'uppercase',
          letterSpacing: '-1px',
          color: 'inherit'
        }}>
          {catConfigs[selectedCat].title}
        </h1>
        <p style={{ opacity: 0.6, maxWidth: '500px', margin: '0 auto 40px', fontSize: '15px' }}>
          {catConfigs[selectedCat].desc}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '50px' }}>
          {Object.keys(catConfigs).map(cat => (
            <button key={cat} onClick={() => setSelectedCat(cat)} style={{
                background: selectedCat === cat ? activeColor : 'rgba(128,128,128,0.08)',
                color: selectedCat === cat ? '#ffffff' : 'inherit',
                border: selectedCat === cat ? `1px solid ${activeColor}` : '1px solid rgba(128,128,128,0.2)', 
                padding: '12px 28px', 
                borderRadius: '50px', 
                cursor: 'pointer', 
                fontWeight: '700', 
                fontSize: '11px', 
                textTransform: 'uppercase',
                letterSpacing: '1px',
                transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)'
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ position: 'relative', maxWidth: '450px', margin: '0 auto' }}>
          <FiSearch style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', opacity: 0.4 }} />
          <input type="text" placeholder="Search our collection..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '18px 20px 18px 50px', 
              borderRadius: '15px', 
              border: '1px solid rgba(128,128,128,0.2)', 
              background: 'rgba(128,128,128,0.05)', 
              color: 'inherit', 
              outline: 'none',
              fontSize: '14px',
              transition: 'border 0.3s ease'
            }}
          />
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 25px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '100px', opacity: 0.4, letterSpacing: '4px', fontWeight: 'bold' }}>CURATING...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '40px' }}>
            {filteredProducts.map((p) => (
              <div key={p.id} style={{ cursor: 'pointer' }}>
                <div style={{ 
                  background: 'rgba(128,128,128,0.03)', 
                  height: '420px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  marginBottom: '20px', 
                  position: 'relative', 
                  borderRadius: '20px', 
                  border: '1px solid rgba(128,128,128,0.1)',
                  boxShadow: 'none',
                  overflow: 'hidden'
                }}>
                  <img src={p.image} alt={p.title} style={{ maxWidth: '80%', maxHeight: '80%', objectFit: 'contain' }} />
                  <div style={{ 
                    position: 'absolute', top: '20px', right: '20px', 
                    padding: '10px', background: 'rgba(255,255,255,0.1)', 
                    backdropFilter: 'blur(5px)', borderRadius: '50%' 
                  }}><FiHeart size={18} /></div>
                </div>
                <h3 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.9 }}>{p.title}</h3>
                <span style={{ fontWeight: '400', fontSize: '20px', color: activeColor }}>{p.price?.toLocaleString()} <small style={{fontSize: '10px'}}>ETB</small></span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ 
        maxWidth: '900px', 
        margin: '100px auto 40px', 
        textAlign: 'center', 
        padding: '80px 40px', 
        borderRadius: '30px',
        background: `linear-gradient(145deg, ${activeColor}10, transparent)`,
        border: `1px solid rgba(128,128,128,0.1)`
      }}>
        <h2 style={{ fontSize: '30px', fontWeight: '900', marginBottom: '15px', letterSpacing: '-1px' }}>BESPOKE EXPERIENCE</h2>
        <p style={{ opacity: 0.6, marginBottom: '40px', maxWidth: '500px', margin: '0 auto 40px' }}>
          Can't find exactly what you're looking for? Our artisans in Addis Ababa specialize in custom tailoring.
        </p>
        <Link href="/contact" style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '12px', 
          backgroundColor: activeColor, 
          color: '#ffffff',
          padding: '22px 50px', 
          borderRadius: '50px', 
          textDecoration: 'none', 
          fontWeight: '900', 
          fontSize: '13px', 
          letterSpacing: '2px',
          boxShadow: '0 10px 20px -5px rgba(59, 130, 246, 0.4)'
        }}>
          REQUEST CUSTOM PIECE <FiArrowRight />
        </Link>
      </div>
      <footer style={{ textAlign: 'center', padding: '60px 40px', fontSize: '11px',color: 'white', opacity: 0.5, letterSpacing: '2px', fontWeight: 'bold' }}>
        © 2026 KAL FASHION EST. ADDIS ABABA
      </footer>
    </div>
  );
}