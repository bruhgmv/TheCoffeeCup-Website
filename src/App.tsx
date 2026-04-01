import React, { useState, useEffect, useRef } from 'react';
import { 
  Coffee, 
  Info, 
  Menu as MenuIcon, 
  Image as ImageIcon, 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  Send, 
  Sparkles,
  ChevronRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { AIAssistant } from './components/AIAssistant';

// --- Types ---
type Section = 'home' | 'about' | 'menu' | 'gallery' | 'contact';

// --- Components ---

const Navbar = ({ activeSection, setActiveSection, lenis }: { activeSection: Section, setActiveSection: (s: Section) => void, lenis: Lenis | null }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-off-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button 
          onClick={() => {
            setActiveSection('home');
            lenis?.scrollTo(0);
          }}
          className="text-coffee-brown font-bold text-2xl tracking-tighter flex items-center gap-2 hover:text-rust transition-colors"
        >
          <Coffee className="w-8 h-8" />
          <span className="hidden sm:inline uppercase">The Coffee Cup</span>
        </button>
        <div className="flex gap-8 text-xs font-semibold uppercase tracking-widest">
          {(['home', 'about', 'menu', 'gallery', 'contact'] as Section[]).map((s) => (
            <button
              key={s}
              onClick={() => {
                setActiveSection(s);
                lenis?.scrollTo(`#${s}`);
              }}
              className={`hover:text-rust transition-colors ${activeSection === s ? 'text-rust border-b border-rust' : 'text-charcoal'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = ({ lenis }: { lenis: Lenis | null }) => {
  const titleLetters = "The Coffee Cup".split("");

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-off-white pt-20">
      {/* Background Image with Slow Panning Zoom */}
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1, x: [0, 20, 0], y: [0, 10, 0] }}
        transition={{ 
          scale: { duration: 2, ease: "easeOut" },
          opacity: { duration: 1.5 },
          x: { duration: 25, repeat: Infinity, repeatType: "reverse", ease: "linear" },
          y: { duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }
        }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1559925393-8be0ec41b5ec?q=80&w=2070&auto=format&fit=crop" 
          alt="The Coffee Cup Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Subtle Floating Orbs for Depth */}
      <motion.div 
        animate={{ 
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-rust/15 rounded-full blur-[120px] z-0 pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          x: [0, -50, 0],
          y: [0, 70, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-coffee-brown/15 rounded-full blur-[150px] z-0 pointer-events-none" 
      />

      {/* Animated Grid */}
      <motion.div 
        animate={{ opacity: [0.02, 0.06, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="grid grid-cols-6 h-full w-full">
          {[...Array(24)].map((_, i) => (
            <div key={i} className="border-r border-b border-coffee-brown/20" />
          ))}
        </div>
      </motion.div>
      
      <div className="z-10 text-center px-6 relative">
        {/* Floating Coffee Cup Animation */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 inline-block"
        >
          <motion.div
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <Coffee className="w-24 h-24 text-rust filter drop-shadow-lg" />
            
            {/* Steam Animation */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 0, x: 0 }}
                animate={{ 
                  opacity: [0, 0.5, 0],
                  y: -60,
                  x: [0, (i - 1) * 20, 0],
                  scale: [0.5, 1.5, 2]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "easeOut"
                }}
                className="absolute -top-4 left-1/2 -translate-x-1/2 text-rust/30"
              >
                <Sparkles className="w-6 h-6" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div className="flex justify-center gap-4 mb-8 overflow-hidden">
          {['C', 'O', 'F', 'F', 'E', 'E'].map((l, i) => (
            <motion.span 
              key={i}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                delay: i * 0.1, 
                type: 'spring',
                stiffness: 100,
                damping: 10
              }}
              className="text-[12vw] sm:text-[15vw] font-black leading-none text-coffee-brown/10 select-none"
            >
              {l}
            </motion.span>
          ))}
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black text-coffee-brown mb-6 tracking-tighter uppercase flex justify-center flex-wrap gap-x-3">
          {titleLetters.map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
              className={char === " " ? "w-4" : ""}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-lg md:text-xl text-charcoal max-w-2xl mx-auto font-light leading-relaxed mb-10"
        >
          Cozy café & continental kitchen in Sainikpuri, serving delicious coffee and comfort food all day long.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "#F27D26" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => lenis?.scrollTo('#menu')}
            className="bg-coffee-brown text-off-white px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg"
          >
            Explore Menu <ChevronRight className="w-4 h-4" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "#141414", color: "#E4E3E0" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => lenis?.scrollTo('#contact')}
            className="border border-coffee-brown text-coffee-brown px-10 py-4 rounded-full font-bold uppercase tracking-widest transition-all shadow-md"
          >
            Visit Us
          </motion.button>
        </motion.div>
      </div>


      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <motion.span 
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[10px] uppercase tracking-[0.3em] text-charcoal/40"
        >
          Scroll to explore
        </motion.span>
        <motion.div 
          animate={{ height: [24, 48, 24] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px bg-gradient-to-b from-coffee-brown/40 to-transparent" 
        />
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-cream/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-coffee-brown/5">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
                alt="The Coffee Cup Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1501339817302-ee4f89db3fe0?q=80&w=2073&auto=format&fit=crop";
                }}
              />
            </div>
            <motion.div 
              initial={{ scale: 0, rotate: 0 }}
              whileInView={{ scale: 1, rotate: 12 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-8 -right-8 w-48 h-48 bg-rust rounded-full flex items-center justify-center text-off-white p-8 text-center shadow-xl"
            >
              <span className="font-bold uppercase tracking-tighter leading-tight">Favorite Hangout in Sainikpuri</span>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-rust font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-black text-coffee-brown mb-8 tracking-tighter uppercase leading-none">
              Where Conversations <br /> Brew Better
            </h2>
            <div className="space-y-6 text-charcoal/80 leading-relaxed text-lg font-light">
              <p>
                The Coffee Cup is more than just a café; it's a favorite hangout for friends, couples, families, and solo visitors alike. Located in the heart of Sainikpuri, we've created a sanctuary for those seeking comfort and quality.
              </p>
              <p>
                Whether you're looking for a quiet corner to work, a cozy spot for a date, or a lively table for a family brunch, our friendly staff and comfortable seating provide the perfect backdrop.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start gap-3"
                >
                  <div className="bg-rust/10 p-2 rounded-lg text-rust">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-brown text-sm uppercase">Open Daily</h4>
                    <p className="text-xs">7 AM – 11 PM</p>
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="flex items-start gap-3"
                >
                  <div className="bg-rust/10 p-2 rounded-lg text-rust">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-coffee-brown text-sm uppercase">Continental</h4>
                    <p className="text-xs">Global Flavors</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const categories = [
    { 
      title: "Cold Coffees", 
      items: [
        { name: "Café Frappé", price: 135, veg: true },
        { name: "Iced Black", price: 90, veg: true },
        { name: "Vegan Frappé", price: 120, veg: true },
        { name: "Café Choco-mint", price: 148, veg: true },
        { name: "Cookie Temptation", price: 168, veg: true },
        { name: "Choco Frappé", price: 155, veg: true },
        { name: "Devil's White", price: 170, veg: true },
        { name: "Naughty Frappé", price: 210, veg: true }
      ] 
    },
    { 
      title: "Shakes", 
      items: [
        { name: "Dark Chocolate Chip Shake", price: 198, veg: true },
        { name: "Creamy Oreo Chocolate", price: 198, veg: true },
        { name: "Ferrero Rocher Shake", price: 275, veg: true },
        { name: "Brownie Shake", price: 210, veg: true },
        { name: "Cookie Shake", price: 188, veg: true },
        { name: "Fantasy Shake", price: 230, veg: true },
        { name: "Peanut Butter Shake", price: 230, veg: true }
      ] 
    },
    { 
      title: "Indulgent Sundaes", 
      items: [
        { name: "Cookie Sundae", price: 148, veg: true },
        { name: "Choco Vice", price: 210, veg: true },
        { name: "Chocolate Passion", price: 195, veg: true },
        { name: "Sizzling Brownie", price: 188, veg: true },
        { name: "Sizzling Fantasy", price: 210, veg: true },
        { name: "Brownie Affogato", price: 180, veg: true },
        { name: "Sinful Choco Heaven", price: 275, veg: true }
      ] 
    },
    { 
      title: "Desserts & Sodas", 
      items: [
        { name: "Tiramisu Jar", price: 140, veg: true },
        { name: "Cheese Cake Jar", price: 150, veg: true },
        { name: "Ginger Ale", price: 140, veg: true },
        { name: "Lime Mojito", price: 140, veg: true, healthy: true },
        { name: "Blue Mojito", price: 150, veg: true },
        { name: "Green Apple Mojito", price: 150, veg: true },
        { name: "Aam Panna Mojito", price: 150, veg: true }
      ] 
    }
  ];

  return (
    <section id="menu" className="py-24 bg-off-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center gap-2 mb-4"
          >
            {['M', 'E', 'N', 'U'].map((l, i) => (
              <span key={i} className="text-6xl md:text-8xl font-black text-coffee-brown/5">{l}</span>
            ))}
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-coffee-brown tracking-tighter uppercase -mt-12"
          >
            Curated Comfort
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-cream p-8 rounded-3xl border border-coffee-brown/10 shadow-sm hover:shadow-xl transition-all"
            >
              <h3 className="text-rust font-bold uppercase tracking-widest text-xs mb-6 border-b border-rust/20 pb-4">
                {cat.title}
              </h3>
              <ul className="space-y-4">
                {cat.items.map((item, j) => (
                  <motion.li 
                    key={j} 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (i * 0.1) + (j * 0.05), duration: 0.3 }}
                    className="text-coffee-brown font-medium flex justify-between items-center group cursor-default"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{item.name}</span>
                      {item.healthy && <span className="text-[7px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full uppercase font-bold">Healthy</span>}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-rust">₹{item.price}</span>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.veg ? 'bg-green-500' : 'bg-red-500'} opacity-0 group-hover:opacity-100 transition-opacity`} />
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2125&auto=format&fit=crop", title: "Signature Blue Cooler" },
    { url: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=2071&auto=format&fit=crop", title: "Continental Sizzler" },
    { url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1974&auto=format&fit=crop", title: "Dark Chocolate Chip Shake" },
    { url: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop", title: "Assorted Appetizers" },
    { url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=2073&auto=format&fit=crop", title: "Corn & Spinach Sandwich" },
    { url: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1974&auto=format&fit=crop", title: "Smiley Latte Art" },
  ];

  return (
    <section id="gallery" className="py-24 bg-charcoal text-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-rust font-bold uppercase tracking-widest text-xs mb-4 block">Our Specialties</span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
              Crafted with <br /> Love & Passion
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-off-white/60 font-light"
          >
            From artisanal brews to gourmet continental bites, every dish is a masterpiece designed to delight your senses.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square rounded-2xl overflow-hidden group"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-coffee-brown/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6 text-center">
                <span className="font-bold uppercase tracking-widest text-xs">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { text: "Great coffee and ambiance!", author: "Ananya D." },
    { text: "Perfect place to hang out with friends!", author: "Rahul K." },
    { text: "Friendly staff and cozy vibes!", author: "Priya S." }
  ];

  return (
    <section id="testimonials" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="text-center"
            >
              <div className="w-12 h-12 bg-rust/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <MessageCircle className="w-6 h-6 text-rust" />
              </div>
              <p className="text-xl italic text-coffee-brown font-serif mb-6 leading-relaxed">
                "{rev.text}"
              </p>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-charcoal/40">
                — {rev.author}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="text-rust font-bold uppercase tracking-widest text-xs mb-4 block">Find Us</span>
            <h2 className="text-4xl md:text-5xl font-black text-coffee-brown mb-12 tracking-tighter uppercase leading-none">
              Visit Our <br /> Sanctuary
            </h2>
            
            <div className="space-y-10 text-left bg-cream/30 p-8 md:p-12 rounded-3xl border border-coffee-brown/5 shadow-sm">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                <div className="w-14 h-14 bg-coffee-brown rounded-full flex items-center justify-center shrink-0 text-off-white shadow-lg">
                  <MapPin className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-brown uppercase text-sm mb-2 tracking-widest">Location</h4>
                  <p className="text-charcoal/70 font-light text-lg">
                    1st Floor, E89, Gokul Nagar Rd, behind BP Petrol Bunk, <br />
                    Sainikpuri, Secunderabad, Telangana 500094
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                <div className="w-14 h-14 bg-coffee-brown rounded-full flex items-center justify-center shrink-0 text-off-white shadow-lg">
                  <Phone className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-brown uppercase text-sm mb-2 tracking-widest">Call Us</h4>
                  <p className="text-charcoal/70 font-light text-lg">+91 99930 95757</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
                <div className="w-14 h-14 bg-coffee-brown rounded-full flex items-center justify-center shrink-0 text-off-white shadow-lg">
                  <Clock className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-brown uppercase text-sm mb-2 tracking-widest">Hours</h4>
                  <p className="text-charcoal/70 font-light text-lg">Daily: 7:00 AM – 11:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-24 bg-coffee-brown text-off-white overflow-hidden relative">
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.2, 0.3, 0.2]
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-rust rounded-full blur-3xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ 
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-80 h-80 bg-rust rounded-full blur-3xl" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 relative z-10 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter uppercase">Join the Coffee Club</h2>
        <p className="text-off-white/60 mb-10 max-w-xl mx-auto font-light">
          Get exclusive offers, event invites, and the latest brew news delivered to your inbox.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            placeholder="your@email.com" 
            className="flex-1 bg-off-white/10 border border-off-white/20 px-6 py-4 rounded-full outline-none focus:border-rust transition-all"
          />
          <button className="bg-rust text-off-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-off-white hover:text-coffee-brown transition-all">
            Subscribe
          </button>
        </div>
      </motion.div>
    </section>
  );
};

const Footer = ({ lenis }: { lenis: Lenis | null }) => {
  const scrollToSection = (id: string) => {
    lenis?.scrollTo(`#${id}`);
  };

  return (
    <footer className="bg-off-white py-12 border-t border-coffee-brown/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <button 
            onClick={() => lenis?.scrollTo(0)}
            className="text-coffee-brown font-bold text-xl tracking-tighter flex items-center gap-2 hover:text-rust transition-colors"
          >
            <Coffee className="w-6 h-6" />
            <span className="uppercase">The Coffee Cup</span>
          </button>
          
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-bold uppercase tracking-widest text-charcoal/60">
            {['about', 'menu', 'gallery', 'contact'].map((s) => (
              <button 
                key={s} 
                onClick={() => scrollToSection(s)}
                className="hover:text-rust transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        
        <div className="text-center border-t border-coffee-brown/5 pt-8">
          <p className="text-charcoal/40 text-[10px] uppercase tracking-widest">
            © 2026 The Coffee Cup. All rights reserved. Sainikpuri, Hyderabad.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    setLenis(lenisInstance);

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  return (
    <div className="bg-off-white selection:bg-rust selection:text-off-white">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} lenis={lenis} />
      
      <main>
        <Hero lenis={lenis} />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Contact />
        <Newsletter />
      </main>

      <Footer lenis={lenis} />

      <AIAssistant />

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/919993095757" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
