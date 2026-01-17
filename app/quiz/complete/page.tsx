'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CompletePage() {
  const searchParams = useSearchParams();
  const isPreview = searchParams.get('preview') === 'true';
  const [email, setEmail] = useState('');

  useEffect(() => {
    // Get email from session if available
    const savedEmail = sessionStorage.getItem('userEmail');
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Personalized Routine is Ready!
          </h1>

          {!isPreview ? (
            <div className="space-y-2">
              <p className="text-xl text-gray-600">
                Check your inbox at <span className="font-semibold text-[#8B0000]">{email}</span>
              </p>
              <p className="text-gray-500">
                Your custom hair care routine will arrive in the next 60 seconds
              </p>
            </div>
          ) : (
            <p className="text-xl text-gray-600">
              Your routine has been generated! Scroll down to see a preview.
            </p>
          )}
        </motion.div>

        {/* What to do while waiting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            While you wait...
          </h2>

          {/* Testimonials Carousel */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "I followed my routine for just 2 weeks and my curls have never looked better. The products they recommended were PERFECT for my budget and my hair type. Seriously life-changing!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#8B0000] rounded-full flex items-center justify-center text-white font-bold">
                  J
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Jessica T.</p>
                  <p className="text-sm text-gray-500">Curly Hair • WSU Junior</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "As a student athlete, I needed something that worked with my schedule. This routine is perfect - quick morning refresh and the wash day routine fits perfectly on Sundays. Plus Logan at Coug Cuts knows exactly how to work with my hair!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#8B0000] rounded-full flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Marcus K.</p>
                  <p className="text-sm text-gray-500">Athlete • WSU Sophomore</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-[#8B0000] to-[#6B0000] rounded-2xl p-8 md:p-12 text-white text-center shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-4">
            Ready to Take It to the Next Level?
          </h2>
          <p className="text-lg mb-6 text-white/90">
            Your routine is a great start, but there's nothing like getting a cut from someone who REALLY understands your hair.
          </p>

          <div className="bg-white/10 rounded-xl p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <div className="text-3xl mb-2">✂️</div>
                <div className="font-semibold mb-1">Expert Cuts</div>
                <div className="text-white/80">Specialized in all hair types</div>
              </div>
              <div>
                <div className="text-3xl mb-2">📍</div>
                <div className="font-semibold mb-1">On Campus</div>
                <div className="text-white/80">Convenient WSU location</div>
              </div>
              <div>
                <div className="text-3xl mb-2">💰</div>
                <div className="font-semibold mb-1">Student Pricing</div>
                <div className="text-white/80">$40 per cut</div>
              </div>
            </div>
          </div>

          <Link
            href={process.env.NEXT_PUBLIC_BOOKING_URL || 'https://cougcuts.com/book'}
            className="inline-flex items-center gap-2 bg-white text-[#8B0000] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Book Your First Cut at Coug Cuts
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>

          <p className="text-sm text-white/70 mt-4">
            First-time clients: Show this email for a complimentary consultation
          </p>
        </motion.div>

        {/* Social Follow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">Follow us for hair tips and student transformations</p>
          <div className="flex gap-4 justify-center">
            <a
              href="https://instagram.com/cougcuts"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all border border-gray-200 hover:border-[#8B0000]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              @cougcuts
            </a>
          </div>
        </motion.div>

        {/* Home Link */}
        <div className="text-center mt-12">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
