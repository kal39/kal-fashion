'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiArrowRight, FiInstagram, FiTwitter } from 'react-icons/fi';

export default function ContactPage() {
  const contactDetails = [
    { icon: <FiMail size={24} />, label: 'Email Us', value: 'support@kalfashion.com', href: 'mailto:support@kalfashion.com' },
    { icon: <FiPhone size={24} />, label: 'Call Us', value: '+251 985304472', href: 'tel:+251985304472' },
    { icon: <FiMapPin size={24} />, label: 'Visit Gallery', value: 'Bole Road, Addis Ababa', href: '#' },
  ];

  return (
    <div style={{ backgroundColor: 'transparent', color: 'inherit', minHeight: '100vh' }}>
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '80px' }}>
          
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 style={{ fontSize: 'clamp(40px, 5vw, 70px)', fontWeight: '900', lineHeight: '1', marginBottom: '30px' }}>LET'S CONNECT.</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {contactDetails.map((item, idx) => (
                <a key={idx} href={item.href} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', border: '1px solid rgba(128,128,128,0.2)', borderRadius: '12px', background: 'rgba(128,128,128,0.03)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ color: '#3b82f6' }}>{item.icon}</div>
                    <div>
                      <p style={{ fontSize: '10px', opacity: 0.5, fontWeight: 'bold' }}>{item.label}</p>
                      <p style={{ fontSize: '16px', fontWeight: 'bold' }}>{item.value}</p>
                    </div>
                  </div>
                  <FiArrowRight opacity={0.3} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            style={{ backgroundColor: 'rgba(128,128,128,0.05)', padding: '50px', borderRadius: '24px', border: '1px solid rgba(128,128,128,0.1)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '30px' }}>Send a Message</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input type="text" placeholder="Name" style={{ width: '100%', background: 'rgba(128,128,128,0.1)', border: '1px solid rgba(128,128,128,0.2)', padding: '15px', color: 'inherit', borderRadius: '8px', outline: 'none' }} />
              <input type="email" placeholder="Email" style={{ width: '100%', background: 'rgba(128,128,128,0.1)', border: '1px solid rgba(128,128,128,0.2)', padding: '15px', color: 'inherit', borderRadius: '8px', outline: 'none' }} />
              <textarea rows={5} placeholder="Message" style={{ width: '100%', background: 'rgba(128,128,128,0.1)', border: '1px solid rgba(128,128,128,0.2)', padding: '15px', color: 'inherit', borderRadius: '8px', outline: 'none', resize: 'none' }}></textarea>
              <button style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '18px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                SEND MESSAGE <FiSend />
              </button>
            </form>
          </motion.div>
        </div>
      </main>
    </div>
  );
}