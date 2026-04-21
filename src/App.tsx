import { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  MessageCircle, 
  MapPin, 
  Clock, 
  Star, 
  Stethoscope, 
  Syringe, 
  Activity, 
  Heart,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  Send,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WA_LINK = "https://wa.me/263772821178?text=Hello%2C%20I%20need%20urgent%20help%20with%20my%20pet.";
const CALL_LINK = "tel:+263772821178";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  const handleSendChat = () => {
    if (chatMessage.trim()) {
      const waUrl = `https://wa.me/263772821178?text=${encodeURIComponent(chatMessage.trim())}`;
      window.open(waUrl, '_blank');
      setChatMessage('');
      setIsChatOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen font-sans bg-emerald-50 text-slate-900 pb-20 sm:pb-0">
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hidden sm:flex">
                <span className="text-white font-bold">+</span>
              </div>
              <span className="text-sm sm:text-xl font-extrabold tracking-tighter uppercase text-slate-900 leading-tight max-w-[200px] sm:max-w-none md:whitespace-nowrap">
                Suburban Veterinary Practice
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8 font-bold tracking-widest uppercase text-xs text-slate-600">
            <button onClick={() => scrollTo('services')} className="hover:text-emerald-600 transition-colors">Services</button>
            <button onClick={() => scrollTo('about')} className="hover:text-emerald-600 transition-colors">About</button>
            <button onClick={() => scrollTo('library')} className="hover:text-emerald-600 transition-colors">Library</button>
            <button onClick={() => scrollTo('testimonials')} className="hover:text-emerald-600 transition-colors">Reviews</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-emerald-600 transition-colors">Location</button>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <span className="flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded-full text-[10px] font-bold animate-pulse uppercase tracking-widest hidden xl:flex">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              24/7 Emergency
            </span>
            <a href={CALL_LINK} className="flex items-center gap-2 font-bold text-slate-800 hover:text-emerald-600 transition-colors">
              <span className="bg-emerald-100 p-2 rounded-full text-emerald-600"><PhoneCall className="w-4 h-4" /></span>
              +263 772 821 178
            </a>
          </div>

          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-white pt-24 px-4 pb-6 flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col gap-6 text-center text-xl font-bold uppercase tracking-widest text-slate-800 w-full max-w-sm">
              <button onClick={() => scrollTo('services')} className="py-3 border-b border-emerald-100 hover:text-emerald-600 transition-colors">Services</button>
              <button onClick={() => scrollTo('about')} className="py-3 border-b border-emerald-100 hover:text-emerald-600 transition-colors">About Us</button>
              <button onClick={() => scrollTo('library')} className="py-3 border-b border-emerald-100 hover:text-emerald-600 transition-colors">Library</button>
              <button onClick={() => scrollTo('testimonials')} className="py-3 border-b border-emerald-100 hover:text-emerald-600 transition-colors">Reviews</button>
              <button onClick={() => scrollTo('contact')} className="py-3 border-b border-emerald-100 hover:text-emerald-600 transition-colors">Location</button>
              
              <div className="flex flex-col gap-4 mt-6">
                <a href={CALL_LINK} className="bg-slate-900 text-white py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-lg uppercase tracking-tighter font-bold">
                  <PhoneCall className="w-6 h-6" />
                  Call +263 772 821 178
                </a>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 text-white py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-lg uppercase tracking-tighter font-bold">
                  <MessageCircle className="w-6 h-6" />
                  WhatsApp Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 lg:pt-32">
        {/* HERO SECTION */}
        <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100 text-red-700 font-semibold text-sm mb-6">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
                </span>
                24/7 OPEN
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-[72px] font-black leading-[0.9] tracking-tighter text-emerald-950 uppercase mb-6">
                <span className="text-emerald-600 italic">Emergency</span><br/>Veterinary Care<br/>in Harare
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 font-medium mb-8 leading-relaxed">
                When seconds count, we're here. Call or WhatsApp us anytime for fast, professional care. We treat every pet like family.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                <a 
                  href={CALL_LINK}
                  className="group bg-slate-900 text-white p-5 sm:p-6 rounded-2xl flex flex-col justify-between hover:bg-slate-800 transition-all shadow-xl"
                >
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest opacity-70 mb-4 sm:mb-8 flex items-center gap-2"><PhoneCall className="w-4 h-4" /> Click to Call Now</span>
                  <span className="text-lg sm:text-2xl font-bold">+263 772 821 178</span>
                </a>
                <a 
                  href={WA_LINK}
                  target="_blank" rel="noopener noreferrer"
                  className="group bg-emerald-500 text-white p-5 sm:p-6 rounded-2xl flex flex-col justify-between hover:bg-emerald-400 transition-all shadow-xl"
                >
                  <span className="text-[10px] sm:text-xs uppercase tracking-widest opacity-70 mb-4 sm:mb-8 flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp Now</span>
                  <span className="text-lg sm:text-2xl font-bold">Send Message</span>
                </a>
              </div>

              <div className="flex items-center gap-8 pt-6 border-t border-emerald-200">
                <div>
                  <span className="block text-2xl font-black text-emerald-900">⭐ 4.8</span>
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-widest">Average Rating</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-emerald-900">30+</span>
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-widest">Trusted Owners</span>
                </div>
                <div className="hidden sm:block">
                  <span className="block text-2xl font-black text-emerald-900">24/7</span>
                  <span className="text-xs uppercase font-bold text-slate-400 tracking-widest">Always Available</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Veterinarian examining a dog" 
                className="w-full h-full object-cover relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8 z-20">
                <div className="bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-sm border-l-4 border-emerald-500">
                  <div className="bg-emerald-100 text-emerald-600 p-3 rounded-full flex-shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 leading-tight text-sm uppercase tracking-wider">Professional Staff</p>
                    <p className="text-xs text-slate-500 font-medium mt-1">Canine & Feline Emergencies</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EMERGENCY BANNER */}
        <section className="bg-red-600 text-white py-16 px-4 text-center mt-12 overflow-hidden relative border-y-4 border-red-700">
          <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
            <Heart className="w-12 h-12 mb-6 animate-pulse text-white" />
            <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter leading-[0.9]">Pet Emergency? Don't Wait.</h2>
            <p className="text-xl md:text-2xl font-medium opacity-90 mb-8 max-w-2xl">
              We respond immediately. Call or WhatsApp us right now for instant guidance and 24/7 care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href={CALL_LINK} className="bg-white text-red-600 hover:bg-red-50 font-bold py-4 px-10 rounded-2xl shadow-xl transition-all text-lg uppercase tracking-wider flex items-center justify-center gap-2">
                <PhoneCall className="w-5 h-5" /> Call +263 772 821 178
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-20 bg-emerald-50 text-slate-900 border-b border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-emerald-950 mb-4 tracking-tighter uppercase leading-tight">Comprehensive Services</h2>
              <p className="text-lg text-slate-600 font-medium">From critical emergency interventions to routine checkups, we provide total care for your pets.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 flex-wrap">
              {[
                { 
                  title: '24/7 Emergency Care', 
                  desc: 'Immediate, life-saving response for trauma, poisoning, and acute illness at any hour.',
                  icon: Activity,
                  urgent: true
                },
                { 
                  title: 'Disease Treatment', 
                  desc: 'Expert care for severe illnesses including Canine Parvovirus, tick-borne diseases, and more.',
                  icon: ShieldCheck,
                  urgent: false
                },
                { 
                  title: 'Pet Surgery', 
                  desc: 'State-of-the-art facilities for both emergency and soft-tissue elective surgeries.',
                  icon: Stethoscope,
                  urgent: false
                },
                { 
                  title: 'Diagnostics', 
                  desc: 'Rapid in-house testing to accurately diagnose your pet’s condition without delay.',
                  icon: Activity,
                  urgent: false
                },
                { 
                  title: 'Vaccinations', 
                  desc: 'Protect against common and deadly diseases with a properly scheduled vaccination plan.',
                  icon: Syringe,
                  urgent: false
                },
                { 
                  title: 'General Checkups', 
                  desc: 'Routine wellness exams to ensure your pet is healthy and thriving year-round.',
                  icon: Heart,
                  urgent: false
                }
              ].map((service, i) => (
                <div key={i} className="bg-white border border-emerald-100 shadow-sm rounded-3xl p-6 md:p-8 flex flex-col h-full w-full relative">
                  <h3 className="text-xs font-black uppercase tracking-widest text-emerald-600 mb-4 flex items-center justify-between">
                    {service.title}
                    {service.urgent && <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Urgent</span>}
                  </h3>
                  <p className="text-slate-600 font-medium mb-8 flex-grow leading-relaxed">{service.desc}</p>
                  
                  <div className="flex flex-col gap-2 mt-auto shrink-0">
                    <a href={CALL_LINK} className="w-full py-3 rounded-xl border-2 border-emerald-500 text-emerald-600 text-center font-bold uppercase tracking-tighter hover:bg-emerald-50 transition-colors">
                      Call Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 bg-emerald-950 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-900/40 to-transparent pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 mt-10 md:mt-0 leading-[0.9] tracking-tighter uppercase text-emerald-50">We treat every pet like family.</h2>
              <div className="h-1.5 w-20 bg-emerald-500 rounded-full mb-8"></div>
              <p className="text-lg md:text-xl text-emerald-100/80 mb-6 leading-relaxed font-medium">
                At Suburban Veterinary Practice, our core focus is trust, compassion, and uncompromising professionalism. We understand that a sick or injured pet is intensely stressful for any family.
              </p>
              <ul className="space-y-6 text-emerald-50 text-lg mb-10 w-full font-medium">
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-500/20 p-2 rounded-full mt-0.5 shrink-0">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span><strong className="text-white">Clear Communication:</strong> We explain every step of the treatment process so you are empowered and informed.</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-500/20 p-2 rounded-full mt-0.5 shrink-0">
                    <Heart className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span><strong className="text-white">Calm Emergency Handling:</strong> Our team is trained to remain steady and reassuring during critical, high-stress situations.</span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="bg-emerald-500/20 p-2 rounded-full mt-0.5 shrink-0">
                    <Activity className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span><strong className="text-white">Passion for Animal Welfare:</strong> We don't just treat illnesses; we care deeply about the comfort and dignity of your animals.</span>
                </li>
              </ul>
            </div>
            <div className="relative order-first lg:order-last">
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-900 bg-emerald-950">
                <img 
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80" 
                  alt="Veterinarian providing compassionate care" 
                  className="w-full h-full object-cover mix-blend-luminosity opacity-80 hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-emerald-50 text-emerald-950 p-5 sm:p-6 rounded-2xl shadow-xl max-w-[220px] sm:max-w-[240px] border border-emerald-200">
                <p className="font-bold text-lg mb-1 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-emerald-600" /> Open 24 Hours
                </p>
                <p className="text-sm text-slate-600 font-medium leading-tight">Day or night, our doors are open for emergencies.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PET HEALTH LIBRARY */}
        <section id="library" className="py-20 bg-emerald-50 border-b border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-emerald-950 mb-4 tracking-tighter uppercase leading-tight">Pet Health Library</h2>
              <p className="text-lg text-slate-600 font-medium">Empowering pet owners with expert knowledge, vaccination schedules, and life-saving first-aid tips.</p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Article 1 */}
              <div className="bg-white rounded-3xl p-6 md:p-8 flex flex-col border border-emerald-200 shadow-sm hover:shadow-lg transition-shadow">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-4 inline-flex items-center gap-1"><Activity className="w-3 h-3"/> Common Ailments</span>
                <h3 className="text-2xl font-black text-emerald-950 mb-3 leading-tight tracking-tight">Understanding Canine Parvovirus & Tick Diseases</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-6 flex-grow">Learn the early symptoms of severe illnesses like Parvovirus and Tick-bite fever. Early detection is crucial for a successful emergency response and recovery.</p>
                <button className="text-xs font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-900 transition-colors inline-flex items-center gap-2 mt-auto">Read Guide <ChevronRight className="w-4 h-4"/></button>
              </div>

              {/* Article 2 */}
              <div className="bg-white rounded-3xl p-6 md:p-8 flex flex-col border border-emerald-200 shadow-sm hover:shadow-lg transition-shadow">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-4 inline-flex items-center gap-1"><Syringe className="w-3 h-3"/> Preventative Care</span>
                <h3 className="text-2xl font-black text-emerald-950 mb-3 leading-tight tracking-tight">Puppy & Kitten Vaccination Schedules</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-6 flex-grow">Protect your youngest family members against deadly diseases. Here is the recommended 6, 9, and 12-week core vaccination guide.</p>
                <button className="text-xs font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-900 transition-colors inline-flex items-center gap-2 mt-auto">Read Guide <ChevronRight className="w-4 h-4"/></button>
              </div>

              {/* Article 3 */}
              <div className="bg-white rounded-3xl p-6 md:p-8 flex flex-col border border-emerald-200 shadow-sm hover:shadow-lg transition-shadow">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-4 inline-flex items-center gap-1"><BookOpen className="w-3 h-3"/> Emergency Response</span>
                <h3 className="text-2xl font-black text-emerald-950 mb-3 leading-tight tracking-tight">First-Aid Tips for Acute Pet Emergencies</h3>
                <p className="text-slate-600 font-medium leading-relaxed mb-6 flex-grow">What to do if your pet ingests a toxin, suffers trauma, or has a seizure. Immediate steps to stabilize them before reaching our 24/7 clinic.</p>
                <button className="text-xs font-bold uppercase tracking-widest text-emerald-600 hover:text-emerald-900 transition-colors inline-flex items-center gap-2 mt-auto">Read Guide <ChevronRight className="w-4 h-4"/></button>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-20 md:py-24 w-full overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-emerald-950 mb-4 leading-tight uppercase tracking-tighter">Trusted by Pet Owners Across Harare</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto font-medium">Read what our community has to say about our emergency response, calm environment, and expert care.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
              {/* Testimonial 1 */}
              <div className="bg-white p-6 md:p-8 rounded-3xl border-l-4 border-emerald-500 shadow-sm flex flex-col relative w-full">
                <p className="text-base md:text-lg italic leading-relaxed text-slate-600 mb-6 font-serif flex-grow">
                  “Went in first thing in the morning with our cat that had sustained a ghastly wound on his leg. Dr. Shava attended to the wound with exceptional care and professionalism. The clinic was clean and welcoming, and the staff were friendly. Dr. Shava explained every step of the treatment process clearly and ensured our cat was comfortable and calm throughout. We're grateful for the swift and effective care provided. Highly recommend this vet for anyone in need of veterinary services.”
                </p>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">— Happy Cat Owner</span>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-white p-6 md:p-8 rounded-3xl border-l-4 border-emerald-500 shadow-sm flex flex-col relative w-full">
                <p className="text-base md:text-lg italic leading-relaxed text-slate-600 mb-6 font-serif flex-grow">
                  “I want to express my deepest gratitude to Dr. S for the exceptional care and treatment provided to my beloved dog during his battle with Canine Parvovirus. From the moment we arrived, Dr. S's expertise and dedication were evident. Despite the severity of the situation, Dr. S remained calm, reassuring, and thoroughly explained every step of the treatment process. I am beyond grateful for their exceptional veterinary care. Their passion for animal welfare and their professional expertise made all the difference. I highly recommend Dr. S.”
                </p>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">— Grateful Dog Owner</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & MAP SECTION */}
        <section id="contact" className="py-20 bg-emerald-50 border-t border-emerald-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[30px] md:rounded-[40px] overflow-hidden shadow-sm border border-emerald-100 grid lg:grid-cols-2">
              
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center w-full">
                <h2 className="text-3xl md:text-4xl font-black text-emerald-950 mb-4 leading-[0.9] tracking-tighter uppercase">Find Us In Bluff Hill</h2>
                <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium max-w-md">We are located centrally with ample parking to ensure swift drop-offs during emergencies.</p>
                
                <div className="space-y-8 mb-12 w-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-full flex justify-center items-center shrink-0">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h4 className="text-emerald-600 text-[11px] font-black uppercase tracking-widest mb-1">Clinic Address</h4>
                      <p className="text-slate-900 font-bold text-base md:text-lg leading-snug">7 Ringway Close,<br/>Bluff Hill, Harare,<br/>Zimbabwe</p>
                      <a href="https://maps.google.com/?q=7+Ringway+Close,+Bluff+Hill,+Harare" target="_blank" rel="noopener noreferrer" className="text-emerald-600 font-bold mt-2 inline-flex items-center gap-1 hover:underline text-sm md:text-base">
                        Get Directions <ChevronRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-50 text-emerald-600 w-12 h-12 rounded-full flex justify-center items-center shrink-0">
                      <PhoneCall className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <h4 className="text-emerald-600 text-[11px] font-black uppercase tracking-widest mb-1">24/7 Phone & WhatsApp</h4>
                      <p className="text-slate-900 font-bold text-xl md:text-2xl mt-1 break-words">+263 772 821 178</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full">
                  <a href={CALL_LINK} className="flex-1 bg-slate-900 text-white text-center font-bold py-4 px-2 rounded-xl transition-all hover:bg-slate-800 flex items-center justify-center gap-2 uppercase tracking-tight text-sm">
                    <PhoneCall className="w-4 h-4 shrink-0" /> Call Us
                  </a>
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-white text-center font-bold py-4 px-2 rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-tight text-sm shadow-xl shadow-emerald-500/20">
                    <MessageCircle className="w-4 h-4 shrink-0" /> WhatsApp
                  </a>
                </div>
              </div>

              {/* Map iframe placeholder using standard embed */}
              <div className="h-[300px] sm:h-[400px] lg:h-auto bg-slate-200 relative min-h-[300px]">
                <iframe 
                  src="https://maps.google.com/maps?q=7%20Ringway%20Close,%20Bluff%20Hill,%20Harare&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Suburban Veterinary Practice Map"
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emerald-50 py-8 pb-32 sm:pb-8 border-t border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 lg:flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 lg:mb-0 text-center lg:text-left">© {new Date().getFullYear()} Suburban Veterinary Practice | Harare, Zimbabwe</p>
          <div className="flex flex-wrap justify-center lg:justify-end gap-6 text-[10px] font-bold text-emerald-600 uppercase tracking-widest">
            <a href={CALL_LINK} className="hover:text-emerald-900 transition-colors">Emergency Protocol</a>
            <button onClick={() => scrollTo('about')} className="hover:text-emerald-900 transition-colors">About Us</button>
            <button onClick={() => scrollTo('contact')} className="hover:text-emerald-900 transition-colors">Contact</button>
          </div>
        </div>
      </footer>

      {/* LIVE CHAT WIDGET (DESKTOP) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-50 flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[24px] shadow-2xl border border-emerald-100 w-[320px] mb-4 overflow-hidden flex flex-col"
            >
              <div className="bg-slate-900 text-white p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div> 24/7 Live Chat
                  </span>
                  <button onClick={() => setIsChatOpen(false)} aria-label="Close Chat">
                    <X className="w-5 h-5 opacity-70 hover:opacity-100 transition-opacity" />
                  </button>
                </div>
                <h3 className="text-base sm:text-lg font-black tracking-tight leading-none text-emerald-400">Suburban Veterinary Practice</h3>
              </div>
              
              <div className="p-4 bg-emerald-50/50 flex-grow h-[200px] overflow-y-auto">
                <div className="bg-white p-3 rounded-2xl rounded-tl-sm text-sm font-medium text-slate-700 shadow-sm border border-emerald-100 mb-4 leading-relaxed">
                  Hello! 🐾 We are online and ready to help for emergencies or appointments. How can we assist you and your pet today?
                </div>
              </div>
              
              <div className="p-4 bg-white border-t border-emerald-100">
                <div className="flex gap-2 relative">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="w-full bg-slate-50 border border-emerald-100 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={chatMessage}
                    onChange={e => setChatMessage(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSendChat()}
                  />
                  <button 
                    onClick={handleSendChat} 
                    className="absolute right-1 top-1 bottom-1 aspect-square bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg transition-colors flex items-center justify-center shadow-sm"
                    aria-label="Send Message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!isChatOpen && (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="bg-emerald-500 text-white w-16 h-16 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-4 border-white relative group"
            aria-label="Open Live Chat"
          >
            <MessageCircle className="w-8 h-8 shrink-0" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
            <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Live Chat Support (24/7)
            </span>
          </button>
        )}
      </div>

      {/* MOBILE STICKY BOTTOM CTAS */}
      <div className="sm:hidden fixed bottom-6 left-4 right-4 z-50 flex gap-3">
        <a href={CALL_LINK} className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-2 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center gap-2 text-sm uppercase tracking-tight">
          <PhoneCall className="w-5 h-5" /> <span className="truncate">Call</span>
        </a>
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex-[1.5] bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 px-2 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center gap-2 text-sm uppercase tracking-tight">
          <MessageCircle className="w-5 h-5" /> <span className="truncate">WhatsApp</span>
        </a>
      </div>

    </div>
  );
}

