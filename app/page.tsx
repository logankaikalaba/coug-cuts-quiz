import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 text-[#8B0000] px-4 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-[#8B0000] rounded-full animate-pulse"></span>
            Join 500+ WSU students who've transformed their hair
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Stop Wasting Money on Products That{" "}
            <span className="text-[#8B0000]">Don't Work</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Get a hair care routine designed specifically for{" "}
            <span className="font-semibold text-gray-900">YOUR hair type</span>,{" "}
            <span className="font-semibold text-gray-900">YOUR schedule</span>, and{" "}
            <span className="font-semibold text-gray-900">YOUR budget</span> at WSU
          </p>

          {/* Benefits */}
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
            {[
              "Personalized for your exact hair texture and concerns",
              "Fits your dorm life and class schedule",
              "Works with Pullman's hard water",
              "Budget options from $15-$130/month"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 text-left">
                <svg
                  className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-[#8B0000] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#6B0000] transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get My Free Personalized Routine
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>

          {/* Time indicator */}
          <p className="text-sm text-gray-500 mt-4">
            Takes only 2 minutes • 100% Free • No credit card required
          </p>
        </div>

        {/* Social Proof Section */}
        <div className="max-w-4xl mx-auto mt-20">
          <p className="text-center text-gray-600 mb-8 font-medium">
            Trusted by WSU students across campus
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Finally found products that actually work with my curls. No more wasting money!",
                name: "Sarah M.",
                detail: "Curly Hair • Junior"
              },
              {
                quote: "The routine fits perfectly with my gym schedule. Game changer for my hair.",
                name: "Marcus T.",
                detail: "Athlete • Sophomore"
              },
              {
                quote: "I was skeptical but my hair has never looked better. Worth every minute of the quiz.",
                name: "Emily R.",
                detail: "Wavy Hair • Senior"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="border-t border-gray-100 pt-3">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Take the Quiz",
                description: "Answer questions about your hair type, lifestyle, and goals. Takes 2 minutes."
              },
              {
                step: "2",
                title: "Get Your Routine",
                description: "Receive a personalized hair care routine via email instantly."
              },
              {
                step: "3",
                title: "Transform Your Hair",
                description: "Follow your custom routine and see real results. Book a cut when you're ready."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#8B0000] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="max-w-2xl mx-auto mt-20 text-center bg-gradient-to-r from-[#8B0000] to-[#6B0000] rounded-2xl p-12 text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Finally Understand Your Hair?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Get your free personalized routine in the next 60 seconds
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-white text-[#8B0000] px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Your Free Quiz Now
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600">
              &copy; 2025 Coug Cuts | Washington State University
            </p>
            <div className="flex gap-6">
              <a href="https://instagram.com/cougcuts" className="text-gray-600 hover:text-[#8B0000]">
                Instagram
              </a>
              <a href="mailto:logan@cougcuts.com" className="text-gray-600 hover:text-[#8B0000]">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
