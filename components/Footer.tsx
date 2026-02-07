import Link from 'next/link';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaWhatsapp, FaTelegram } from 'react-icons/fa';

interface SocialMedia {
  icon: React.ReactNode;
  name: string;
  color: string;
  link: string;
}

export default function Footer() {
  const socialMedia: SocialMedia[] = [
    { icon: <FaFacebook />, name: "Facebook", color: "hover:bg-blue-600", link: "#" },
    { icon: <FaTwitter />, name: "Twitter", color: "hover:bg-blue-400", link: "#" },
    { icon: <FaInstagram />, name: "Instagram", color: "hover:bg-pink-600", link: "#" },
    { icon: <FaPinterest />, name: "Pinterest", color: "hover:bg-red-600", link: "#" },
    { icon: <FaWhatsapp />, name: "WhatsApp", color: "hover:bg-green-500", link: "#" },
    { icon: <FaTelegram />, name: "Telegram", color: "hover:bg-blue-500", link: "#" }
  ];

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="font-bold">K</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Kal Fashion</h3>
                <p className="text-gray-400 text-sm">Premium Shopping</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Your one-stop destination for all shopping needs. Quality products at affordable prices.
            </p>
            {/* Social Media with Names and Spacing */}
<div className="flex flex-col space-y-3">
  {socialMedia.slice(0, 4).map((social, index) => (
    <a 
      key={index} 
      href={social.link} 
      className={`flex items-center space-x-3 text-gray-400 transition-colors group ${social.color.replace('hover:bg-', 'hover:text-')}`}
    >
      <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-all">
        {social.icon}
      </div>
      <span className="text-sm font-medium tracking-wide">{social.name}</span>
    </a>
  ))}
</div>
          </div>

         <div>
  <h4 className="text-lg font-bold mb-6">Contact Info</h4>
  <ul className="space-y-4 text-gray-400">
    <li className="flex items-center space-x-3">
      <FiMapPin className="text-blue-500 text-lg" />
      <span className="text-sm">123 Shopping Street, City</span>
    </li>
    <li className="flex items-center space-x-3">
      <FiMail className="text-blue-500 text-lg" />
      <span className="text-sm">contact@kalfashion.com</span>
    </li>
    <li className="flex items-center space-x-3">
      <FiPhone className="text-blue-500 text-lg" />
      <span className="text-sm">+1 (234) 567-8900</span>
    </li>
    <li className="flex items-center space-x-3">
      <FaWhatsapp className="text-green-500 text-lg" />
      <span className="text-sm">+1 (234) 987-6543 (WhatsApp)</span>
    </li>
  </ul>
</div>

          <div>
            <h4 className="text-lg font-bold mb-6">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white">Men's Fashion</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Women's Fashion</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Jewelry</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Perfume</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <ul className="space-y-3 text-gray-400">
              <li>123 Shopping Street, City</li>
              <li>contact@kalfashion.com</li>
              <li>+1 (234) 567-8900</li>
              <li>+1 (234) 987-6543 (WhatsApp)</li>
            </ul>
            <div className="mt-6">
              <h5 className="font-bold mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                {socialMedia.map((social, index) => (
                  <a key={index} href={social.link} className={`w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-sm ${social.color} transition-colors`}>
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Kal Fashion Store. All rights reserved.</p>
          <p className="mt-2 text-sm">Designed with ❤️ for premium shopping experience</p>
        </div>
      </div>
    </footer>
  );
}