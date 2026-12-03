import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import image1 from '../images/naeemfoods.png';
import image2 from '../images/spline360.png';
import image3 from '../images/dashboard.png';
import image4 from '../images/web610fun.png';
import image5 from '../images/lvdagency.png';
import image6 from '../images/venture.png';
import image7 from '../images/tailorweb.png';
import image8 from '../images/web610org.png';

const demoBtnClass =
  "float-right bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white !px-4 !py-2 rounded-lg !mr-3 !mt-[-6%]";

const Work = () => {
  const containerRef = useRef(null);
  const [showUnavailableModal, setShowUnavailableModal] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (!showUnavailableModal) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setShowUnavailableModal(false);
    };

    const previousCursor = document.body.style.cursor;
    document.body.style.overflow = "hidden";
    document.body.style.cursor = "auto";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.body.style.cursor = previousCursor;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showUnavailableModal]);

  const card1 = {
    scale: useTransform(scrollYProgress, [0, 0.1], ["100%", "95%"]),
  };

  const card2 = {
    scale: useTransform(scrollYProgress, [0, 0.2], ["100%", "95%"]),
  };

  const card3 = {
    scale: useTransform(scrollYProgress, [0, 0.3], ["100%", "100%"]),
  };
  const card4 = {
    scale: useTransform(scrollYProgress, [0, 0.4], ["100%", "100%"]),
  };
  const card5 = {
    scale: useTransform(scrollYProgress, [0, 0.5], ["100%", "100%"]),
  };
  const card6 = {
    scale: useTransform(scrollYProgress, [0, 0.62], ["100%", "100%"]),
  };
  const card7 = {
    scale: useTransform(scrollYProgress, [0, 0.74], ["100%", "100%"]),
  };
  const card8 = {
    scale: useTransform(scrollYProgress, [0, 0.88], ["100%", "100%"]),
  };

  const techStack1 = [
    'JavaScript', 'JQuery', 'Node.js', 'Three.js', 'BootStrap','3d Particles', 'Canvas', 'Microsoft Clarity'
  ];

  const techStack2 = [
   'HTML5', 'CSS3', 'BootStrap', 'JavaScript', 'Google Maps API', 'Microsoft Clarity'
  ];
  const techStack3 = [
   'HTML5', 'CSS3', 'BootStrap5', 'JavaScript', 'JQuery', 'Three.js', 'PHP', 'MySQL', 'Microsoft Bookings', 'Microsoft Clarity'
  ];
  const techStack4 = [
   'HTML5', 'CSS3', 'TailwindCSS', 'JavaScript', 'JQuery', 'PHP', 'MySQL', 'Php Mailer', 'Stripe', 'FontAwesome'
  ];
const techStack5 = [
    "WordPress",
    "ElementorPro",
    "WooCommerce",
    "PHP Mailer",
    "Wp Form 7",
    "Light Speed Cache"
  ];
    const techStack6 = [
    "Spline", "React.js", "Three.js", "JavaScript", "CSS3", "WebGL", "Framer Motion", "Responsive Design"
  ];
  const techStack7 = [
    "React.js", "Three.js", "JavaScript", "CSS3", "WebGL", "Framer Motion", "Responsive Design", "Luxury UI"
  ];
  const techStack8 = [
    "HTML5", "CSS3", "JavaScript", "Responsive Design", "Content Design", "SEO", "Digital Marketing", "UI/UX"
  ];
  return (
    <section
      id="work"
      ref={containerRef}
      className="h-[400dvh] md:h-[800dvh] flex flex-col items-center gap-[20dvh] justify-center relative p-2 md:px-8"
    >
      {/* Card 1 */}
      <motion.div
        style={{ scale: card1.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image4} alt="" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://web610-fun.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">WEB610 Fun</h2>
          <p className="text-gray-300 text-base leading-relaxed">
           A creative and dynamic web experience featuring interactive animations, and modern web technologies to deliver an engaging UI...
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Engaging 3D & interactive UI with Three.js
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Real-time particle animations synced with music
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Optimized for smooth performance across devices
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span>  Modern tech stack: JavaScript, Node.js & Canvas
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack1.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>

{/* Card 2 */}
      <motion.div
        style={{ scale: card2.scale }}
         className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image6} alt="" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://venture-x-mocha.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Venture X</h2>
          <p className="text-gray-300 text-base leading-relaxed">
           A responsive and intuitive multi-location workspace site, built with clean HTML, CSS, JavaScript, and seamless UX for FAQs, booking, and membership offerings.
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Built a responsive, modern UI for smooth user experience
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Integrated custom animations and transitions for engaging navigation
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Optimized performance with lazy loading and clean component structure
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span>Collaborated on brand-focused design elements to align with client’s vision
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack2.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>

{/* Card 3 */}
      <motion.div
        style={{ scale: card3.scale }}
         className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image5} alt="" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://lv-digital.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Lehigh Valley Digital</h2>
          <p className="text-gray-300 text-base leading-relaxed">
          A responsive and SEO-optimized website for a digital agency, built with clean, maintainable code and modern web practices....
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Custom clean design for branding
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span>  Smooth animations & modern UI
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span>Automatic Teams meetings via forms
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span>Fast load times & optimization
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack3.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>


      {/* Card 4 */}
       <motion.div
        style={{ scale: card4.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image3} alt="" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <button
          type="button"
          onClick={() => setShowUnavailableModal(true)}
          className={demoBtnClass}
        >
          Live Demo
        </button>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Task Management App</h2>
          <p className="text-gray-300 text-base leading-relaxed">
           A collaborative task management application built with TailwindCss, JavaScript, PHP, MySQL...
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Faster loading with Partial Prerendering
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Clean, intuitive submission flow
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Optimized seamless browsing
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> User friendly interface
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack4.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>


        </div>
      </motion.div>

      {/* Card 5 */}
       <motion.div
        style={{ scale: card5.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image1} alt="" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://naeemfoods.cc/" className="float-right bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white !px-4 !py-2 rounded-lg !mr-3 !mt-[-6%]">Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">E-Commerce Platform</h2>
          <p className="text-gray-300 text-base leading-relaxed">
           A modern e-commerce platform built with WordPress, WooCommerce, and custom plugins...
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Faster loading with Partial Prerendering
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Clean, intuitive submission flow
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Optimized seamless browsing
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> User friendly interface
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack5.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>


        </div>
      </motion.div>

{/* Card 6 */}
      <motion.div
        style={{ scale: card6.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        {/* Left Image */}
        <img src={image2} alt="Spline360" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        {/* Right Content */}
        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://spline360.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Spline360</h2>
          <p className="text-gray-300 text-base leading-relaxed">
            An immersive literary storytelling experience featuring a real-time 3D book scene, cinematic scroll interactions, and elegant editorial design powered by Spline and modern web technologies.
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Interactive 3D book scene built with Spline
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Scroll-driven storytelling with layered depth
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Editorial layout blending typography and 3D visuals
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Smooth performance across desktop and mobile
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack6.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>

{/* Card 7 */}
      <motion.div
        style={{ scale: card7.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        <img src={image7} alt="Tailor Web" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://tailor-web-iota.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Tailor Web</h2>
          <p className="text-gray-300 text-base leading-relaxed">
            A luxury bespoke tailoring website with a cinematic dark aesthetic, refined typography, and immersive visual storytelling that presents custom suiting as a premium digital experience.
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> High-end dark UI with gold accent typography
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Immersive hero visuals for brand storytelling
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Clear booking and atelier-focused user journey
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Responsive luxury layout optimized for conversion
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack7.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>

{/* Card 8 */}
      <motion.div
        style={{ scale: card8.scale }}
        className="sticky top-10 bg-black flex flex-col md:flex-row items-center justify-between min-h-[80dvh] max-w-[1400px] rounded-xl overflow-hidden z-[5] p-6"
      >
        <img src={image8} alt="Web610 Org" className="h-full w-full md:w-1/2 object-contain rounded-lg" />

        <div className="md:w-1/2 w-full px-6 space-y-4 !ml-9">
        <a href="https://web610-org.vercel.app/" target="_blank" rel="noopener noreferrer" className={demoBtnClass}>Live Demo</a>
          <h2 className="text-lg font-medium bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Web610 Org</h2>
          <p className="text-gray-300 text-base leading-relaxed">
            A digital literacy platform that guides users through branding, marketing, and SEO with practical articles, webinars, and clear pathways to digital success.
          </p>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Clean content-focused layout for learning resources
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Topic discovery for design, apps, websites, and automation
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Articles and webinars structured for easy engagement
            </li>
            <li className="flex items-start gap-2">
              <span className="bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">✦</span> Responsive design optimized for educational browsing
            </li>
          </ul>
  <div className="flex flex-wrap gap-2 mt-4 pl-6 self-start">
  {techStack8.map((tech) => (
    <span
      key={tech}
      className="inline-flex items-center !p-2 !mt-2 text-sm rounded-lg bg-zinc-900 text-gray-200"
    >
      {tech}
    </span>
  ))}
</div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showUnavailableModal && (
          <motion.div
            className="fixed inset-0 z-[9999] flex cursor-auto items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowUnavailableModal(false)}
          >
            <div className="absolute inset-0 cursor-auto bg-black/75 backdrop-blur-md" />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-unavailable-title"
              className="relative w-full max-w-lg cursor-auto overflow-hidden rounded-3xl p-[1px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(102,126,234,0.8), rgba(118,75,162,0.35), rgba(255,255,255,0.12))",
              }}
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative cursor-auto rounded-[23px] bg-[#0d0d14] px-6 py-7 sm:px-8 sm:py-8">
                <div className="pointer-events-none absolute -top-20 right-0 h-44 w-44 rounded-full bg-[#667eea]/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 left-0 h-40 w-40 rounded-full bg-[#764ba2]/20 blur-3xl" />

                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setShowUnavailableModal(false)}
                  className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition hover:bg-white/10 hover:text-white"
                >
                  ✕
                </button>

                <div className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] shadow-lg shadow-[#667eea]/30">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-7 w-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                    <circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none" />
                  </svg>
                </div>

                <p className="relative mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#a5b4fc]">
                  Private Project
                </p>
                <h3
                  id="demo-unavailable-title"
                  className="relative mb-3 text-2xl font-semibold text-white"
                >
                  Live URL Not Shared
                </h3>
                <p className="relative mb-6 text-sm leading-relaxed text-gray-300 sm:text-[15px]">
                  Due to client privacy and data protection requirements, I’m
                  unable to share a public live link for this Task Management App.
                  The project contains confidential workflows and user data that
                  cannot be exposed outside a secure environment.
                </p>

                <div className="relative mb-6 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-gray-400">
                  Happy to walk through the architecture, features, and UI in a
                  private demo on request.
                </div>

                <button
                  type="button"
                  onClick={() => setShowUnavailableModal(false)}
                  className="relative w-full cursor-pointer rounded-xl bg-gradient-to-br from-[#667eea] to-[#764ba2] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#667eea]/25 transition hover:brightness-110"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Work;