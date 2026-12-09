'use client';

import { 
  Instagram, 
  // Twitter, 
  Facebook, 
  // Linkedin, 
  Globe, 
  MapPin,
  ExternalLink
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';

// Configuration - Update these with your actual links
const socialLinks = {
  instagram: 'https://www.instagram.com/center__harem/?hl=en',
  // twitter: 'https://twitter.com/yourusername',
  facebook: 'https://www.facebook.com/HaremCenter',
  // linkedin: 'https://linkedin.com/in/yourusername',
  whatsup: 'https://wa.me/+9647504614092',
};

const websiteUrl = 'https://haremcenter.com';
const businessLocation = {
  address: '123 Business Street, City, State 12345',
  googleMapsUrl: 'https://maps.app.goo.gl/RahShsv7RBxddjZh7?g_st=it',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#3f3e3e]">
      <div className="container mx-auto px-4 pb-10">
        {/* Header with Logo */}
        <header className="text-center">
          <div className="flex justify-center pt-8">
            <div className="w-full max-w-[280px]">
              <Image
                src="/harem.png"
                alt="Harem Center"
                width={647}
                height={1024}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            HAREM CENTER
          </h1>
          <p className="text-lg md:text-xl text-[#5DC1AB] max-w-2xl mx-auto mb-4">
            Hair Transplant Center
          </p>
        </header>

        {/* Social Media Section */}
        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-6">
            Follow Us
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {Object.entries(socialLinks).map(([platform, url]) => {
              const icons = {
                instagram: Instagram,
                // twitter: Twitter,
                facebook: Facebook,
                // linkedin: Linkedin,
                whatsup: FaWhatsapp,
              };
              const Icon = icons[platform as keyof typeof icons];
              const platformName = platform.charAt(0).toUpperCase() + platform.slice(1);
              
              return (
                <Link
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col items-center justify-center w-24 h-24 md:w-28 md:h-28 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                >
                  <Icon className="w-8 h-8 md:w-10 md:h-10 text-[#080A1A] group-hover:text-[#5DC1AB] transition-colors" />
                  <span className="text-xs md:text-sm text-[#080A1A] mt-2 font-medium">
                    {platformName}
                  </span>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#5DC1AB]/0 to-[#5DC1AB]/0 group-hover:from-[#5DC1AB]/10 group-hover:to-[#5DC1AB]/10 transition-all duration-300" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Website Section */}
        <section className="mb-10">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-6">
            Visit Our Website
          </h2>
          <div className="flex justify-center">
            <Link
              href={websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 px-8 py-6 bg-gradient-to-r from-[#5DC1AB] to-[#4da892] text-[#080A1A] rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 max-w-md w-full justify-center font-semibold"
            >
              <Globe className="w-6 h-6 md:w-7 md:h-7" />
              <span className="text-lg md:text-xl font-semibold">Official Website</span>
              <ExternalLink className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>

        {/* Location Section */}
        <section className="">
          <h2 className="text-2xl md:text-3xl font-semibold text-white text-center mb-6">
            Find Us
          </h2>
          <div className="flex justify-center">
            <Link
              href={businessLocation.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 px-8 py-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 max-w-md w-full"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#5DC1AB] to-[#4da892] rounded-full flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#080A1A]" />
              </div>
              <div className="text-center">
                <p className="text-[#080A1A] font-medium text-base md:text-lg mb-2">
                  {businessLocation.address}
                </p>
                <div className="flex items-center justify-center gap-2 text-[#5DC1AB] group-hover:text-[#4da892]">
                  <span className="text-sm md:text-base font-semibold">Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Footer */}
        {/* <footer className="text-center mt-20 pt-8 border-t border-[#5DC1AB]/30">
          <p className="text-[#5DC1AB] text-sm md:text-base">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </footer> */}
      </div>
    </main>
  );
}
