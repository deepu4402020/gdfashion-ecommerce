export default function Footer() {
  return (
    <footer className="bg-[#1a1715] text-[#e6dfd1] border-t border-[#332e2a]">
      {/* Newsletter Section */}
      <div className="border-b border-[#332e2a]">
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-8 bg-brand-gold/50"></div>
            <span className="text-brand-gold text-[10px] tracking-[0.2em] uppercase font-semibold">Stay in the Know</span>
            <div className="h-px w-8 bg-brand-gold/50"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
            The Art of <br />
            <span className="text-brand-gold italic">Being First</span>
          </h2>
          
          <p className="text-gray-400 font-light mb-10 max-w-md mx-auto text-sm leading-relaxed">
            Join our inner circle. Be the first to discover new arrivals, exclusive offers, and curated style guides delivered straight to your inbox.
          </p>
          
          <form className="flex w-full max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-[#26221f] border border-[#332e2a] border-r-0 px-6 py-4 text-sm focus:outline-none focus:border-brand-gold text-white placeholder:text-gray-500"
              required
            />
            <button 
              type="submit"
              className="bg-brand-gold text-[#1a1715] font-bold text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#d4b05a] transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto w-full px-4 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div>
            <h3 className="text-2xl font-serif text-white mb-6">GD <span className="text-brand-gold italic">Fashion</span></h3>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
              Your destination for premium ethnic and contemporary wear. Experience the finest quality clothing with an authentic traditional touch.
            </p>
            <div className="flex gap-4 text-brand-gold">
              {/* Social icons placeholders */}
              <div className="w-8 h-8 rounded-full border border-[#332e2a] flex items-center justify-center hover:border-brand-gold cursor-pointer transition-colors">in</div>
              <div className="w-8 h-8 rounded-full border border-[#332e2a] flex items-center justify-center hover:border-brand-gold cursor-pointer transition-colors">fb</div>
              <div className="w-8 h-8 rounded-full border border-[#332e2a] flex items-center justify-center hover:border-brand-gold cursor-pointer transition-colors">ig</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-white mb-6 tracking-wide">Shop Online</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Sarees & Lehengas</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Premium Kurtas</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Fragrances</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">New Arrivals</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-white mb-6 tracking-wide">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Track Order</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Shipping Policy</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Returns & Exchanges</li>
              <li className="hover:text-brand-gold cursor-pointer transition-colors">Contact Us</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-white mb-6 tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li>care@gdfashion.com</li>
              <li>+91 98765 43210</li>
              <li className="leading-relaxed">123 Luxury Avenue,<br/>Bandra West, Mumbai 400050</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#332e2a] mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-light uppercase tracking-wider">
          <p>© {new Date().getFullYear()} GD Fashion. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-brand-gold cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
