import React, { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-18px) scale(1.05); }
`;

const livePulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.55); }
  70% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
  100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
`;

const ExperienceSection = styled.section`
  position: relative;
  padding: 7rem 1.25rem 8rem;
  overflow: visible;
`;

const AmbientLayer = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
`;

const AmbientOrb = styled.div`
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  animation: ${float} 10s ease-in-out infinite;

  &.one {
    width: 280px;
    height: 280px;
    top: 8%;
    left: -80px;
    background: rgba(102, 126, 234, 0.22);
  }

  &.two {
    width: 320px;
    height: 320px;
    bottom: 12%;
    right: -100px;
    background: rgba(118, 75, 162, 0.2);
    animation-delay: -4s;
  }
`;

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const Eyebrow = styled(motion.p)`
  font-size: 0.85rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: rgba(102, 126, 234, 0.9);
  margin-bottom: 1rem;
  font-weight: 600;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.4rem, 7vw, 4.5rem);
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  line-height: 1.05;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 10%, #667eea 45%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled(motion.p)`
  max-width: 560px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.05rem;
  line-height: 1.7;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 900px) {
    grid-template-columns: 220px 1fr;
    gap: 3rem;
    align-items: start;
  }
`;

const RailSlot = styled.div`
  display: none;

  @media (min-width: 900px) {
    display: block;
    position: relative;
    width: 220px;
    min-height: 1px;
  }
`;

const YearRail = styled.aside`
  display: none;

  @media (min-width: 900px) {
    display: block;
    width: 220px;
    z-index: 20;
    height: fit-content;
    max-height: calc(100vh - 140px);
    padding: 1rem 0.75rem 1rem 0;
    border-radius: 18px;
    background: rgba(10, 10, 16, 0.72);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-sizing: border-box;
  }
`;

const YearItem = styled.button`
  width: 100%;
  text-align: left;
  background: transparent;
  border: none;
  color: ${props => (props.$active ? '#fff' : 'rgba(255,255,255,0.35)')};
  padding: 0.85rem 0;
  cursor: pointer;
  position: relative;
  transition: color 0.3s ease;
  font-family: 'Poppins', sans-serif;

  &:hover {
    color: rgba(255, 255, 255, 0.85);
  }
`;

const YearLabel = styled.div`
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
`;

const YearMeta = styled.div`
  font-size: 0.75rem;
  margin-top: 0.2rem;
  color: ${props => (props.$active ? 'rgba(102,126,234,0.95)' : 'rgba(255,255,255,0.3)')};
  transition: color 0.3s ease;
`;

const YearProgress = styled(motion.div)`
  position: absolute;
  left: -18px;
  top: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #667eea;
  box-shadow: 0 0 18px rgba(102, 126, 234, 0.8);
  transform: translateY(-50%);
`;

const RailLine = styled.div`
  position: absolute;
  left: -15px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 2px;
  overflow: hidden;
`;

const RailFill = styled(motion.div)`
  width: 100%;
  background: linear-gradient(180deg, #667eea, #764ba2);
  transform-origin: top;
`;

const CardsColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
`;

const CardShell = styled(motion.article)`
  position: relative;
  border-radius: 24px;
  padding: 1px;
  background: rgba(255, 255, 255, 0.08);
  transform-style: preserve-3d;
  will-change: transform;
`;

const BorderBeam = styled.div`
  position: absolute;
  inset: -1px;
  border-radius: 24px;
  overflow: hidden;
  z-index: 0;
  opacity: ${props => (props.$active ? 1 : 0.35)};
  transition: opacity 0.4s ease;

  &::before {
    content: '';
    position: absolute;
    inset: -40%;
    background: conic-gradient(
      from 0deg,
      transparent 0%,
      #667eea 18%,
      #a78bfa 28%,
      transparent 40%,
      transparent 60%,
      #764ba2 78%,
      transparent 100%
    );
    animation: ${spin} 5s linear infinite;
    animation-play-state: ${props => (props.$active ? 'running' : 'paused')};
  }
`;

const CardInner = styled.div`
  position: relative;
  z-index: 1;
  border-radius: 23px;
  background:
    radial-gradient(1200px circle at var(--x, 50%) var(--y, 0%), rgba(102, 126, 234, 0.18), transparent 40%),
    linear-gradient(160deg, rgba(18, 18, 28, 0.95), rgba(10, 10, 16, 0.98));
  padding: 1.6rem 1.5rem 1.5rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);

  @media (min-width: 640px) {
    padding: 2rem;
  }
`;

const Watermark = styled(motion.div)`
  position: absolute;
  right: -0.2rem;
  top: -0.6rem;
  font-size: clamp(4.5rem, 12vw, 7rem);
  font-weight: 800;
  font-family: 'Poppins', sans-serif;
  line-height: 1;
  color: rgba(255, 255, 255, 0.03);
  pointer-events: none;
  user-select: none;
  letter-spacing: -0.06em;
`;

const CardTop = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.85rem;
  margin-bottom: 1.1rem;
  position: relative;
  z-index: 2;
`;

const IndexBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.4rem;
  height: 2.4rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #667eea, #764ba2);
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.35);
`;

const StatusChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: ${props => (props.$live ? '#a7f3d0' : 'rgba(255,255,255,0.7)')};
  background: ${props => (props.$live ? 'rgba(16,185,129,0.12)' : 'rgba(255,255,255,0.06)')};
  border: 1px solid ${props => (props.$live ? 'rgba(52,211,153,0.35)' : 'rgba(255,255,255,0.1)')};
`;

const LiveDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.7);
  animation: ${livePulse} 1.8s infinite;
`;

const Role = styled.h3`
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 700;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  margin: 0 0 0.35rem;
  position: relative;
  z-index: 2;
`;

const CompanyRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 1rem;
  margin-bottom: 1.2rem;
  position: relative;
  z-index: 2;
`;

const Company = styled.div`
  font-size: 1.05rem;
  color: #a5b4fc;
  font-weight: 600;
`;

const Period = styled.div`
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.5);
`;

const BulletList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  position: relative;
  z-index: 2;
`;

const Bullet = styled(motion.li)`
  display: grid;
  grid-template-columns: 18px 1fr;
  gap: 0.65rem;
  align-items: start;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.95rem;
  line-height: 1.6;
`;

const BulletIcon = styled.span`
  width: 18px;
  height: 18px;
  margin-top: 0.2rem;
  border-radius: 6px;
  background: linear-gradient(135deg, rgba(102,126,234,0.35), rgba(118,75,162,0.35));
  border: 1px solid rgba(102, 126, 234, 0.45);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  color: #c7d2fe;
`;

const TechRow = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.35rem;
  position: relative;
  z-index: 2;
`;

const TechChip = styled(motion.span)`
  font-size: 0.75rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const MobileYears = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  margin-bottom: 0.5rem;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (min-width: 900px) {
    display: none;
  }
`;

const MobileYearChip = styled.button`
  flex: 0 0 auto;
  border: 1px solid ${props => (props.$active ? 'rgba(102,126,234,0.7)' : 'rgba(255,255,255,0.12)')};
  background: ${props => (props.$active ? 'rgba(102,126,234,0.2)' : 'rgba(255,255,255,0.04)')};
  color: ${props => (props.$active ? '#fff' : 'rgba(255,255,255,0.55)')};
  border-radius: 999px;
  padding: 0.45rem 0.9rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
`;

const experiences = [
  {
    id: 'ecomwavez',
    year: '2025',
    role: 'Full Stack Developer',
    company: 'Ecomwavez',
    period: 'Mar 2025 – Present',
    live: true,
    tech: ['React.js', 'Next.js', 'Node.js', 'Three.js', 'Vite'],
    points: [
      'Build responsive, production-ready websites and web applications end to end, from UI to deployment.',
      'Develop mobile-first front ends with React.js, Next.js and Vite, styled with Tailwind CSS and Bootstrap.',
      'Implement server-side features and API integrations with Node.js; add interactive 3D elements with Three.js.',
    ],
  },
  {
    id: 'freelance',
    year: '2021',
    role: 'Freelance Web Developer',
    company: 'Independent',
    period: '2021 – Present',
    live: true,
    tech: ['WordPress', 'Shopify', 'PHP', 'Custom Code'],
    points: [
      'Designed, developed and deployed client websites end to end, working directly with each client.',
      'Delivered custom-coded builds and CMS solutions, including a full WordPress site for naeemfoods.cc.',
      'Live work includes theapcocollection.com, cogitotci.com, debtmaster.com and fsoctopus.com.',
    ],
  },
  {
    id: 'cogito',
    year: '2023',
    role: 'Web Instructor',
    company: 'Cogito',
    period: 'Nov 2023 – Aug 2025',
    live: false,
    tech: ['Mentoring', 'Web Design', 'Project Guidance'],
    points: [
      'Delivered training sessions on web design and development for aspiring developers.',
      'Mentored students through real-world projects, guiding them from concept to a working build.',
    ],
  },
  {
    id: 'web610',
    year: '2024',
    role: 'Full Stack Developer',
    company: 'Web610 (US-based)',
    period: 'Aug 2024 – Nov 2025',
    live: false,
    tech: ['Bootstrap', 'Tailwind CSS', 'JavaScript', 'PHP'],
    points: [
      'Developed and shipped responsive websites and web applications for a US-based company.',
      'Built intuitive, mobile-first user interfaces with Bootstrap and Tailwind CSS.',
    ],
  },
  {
    id: 'codxo',
    year: '2022',
    role: 'Web Developer Intern',
    company: 'CODXO',
    period: 'Aug 2022 – Oct 2022',
    live: false,
    tech: ['Frontend', 'Backend', 'Team Collaboration'],
    points: [
      'Supported front-end and back-end development tasks as part of the development team.',
      'Collaborated with team members to deliver assigned work within project deadlines.',
    ],
  },
];

function ExperienceCard({ exp, index, active, onActivate }) {
  const cardRef = useRef(null);
  const [localRef, inView] = useInView({ threshold: 0.45, triggerOnce: false });
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 180, damping: 18 });
  const springY = useSpring(rotateY, { stiffness: 180, damping: 18 });
  const transform = useMotionTemplate`perspective(900px) rotateX(${springX}deg) rotateY(${springY}deg)`;

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  const handleMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    rotateX.set(((py - midY) / midY) * -7);
    rotateY.set(((px - midX) / midX) * 7);
    cardRef.current.style.setProperty('--x', `${(px / rect.width) * 100}%`);
    cardRef.current.style.setProperty('--y', `${(py / rect.height) * 100}%`);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={localRef}
      id={`experience-${exp.id}`}
      initial={{ opacity: 0, y: 70, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <CardShell
        ref={cardRef}
        style={{ transform }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <BorderBeam $active={active} />
        <CardInner>
          <Watermark
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {String(index + 1).padStart(2, '0')}
          </Watermark>

          <CardTop>
            <IndexBadge>{String(index + 1).padStart(2, '0')}</IndexBadge>
            <StatusChip $live={exp.live}>
              {exp.live && <LiveDot />}
              {exp.live ? 'Currently Active' : exp.year}
            </StatusChip>
          </CardTop>

          <Role>{exp.role}</Role>
          <CompanyRow>
            <Company>{exp.company}</Company>
            <Period>{exp.period}</Period>
          </CompanyRow>

          <BulletList>
            {exp.points.map((point, i) => (
              <Bullet
                key={point}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
              >
                <BulletIcon>✦</BulletIcon>
                <span>{point}</span>
              </Bullet>
            ))}
          </BulletList>

          <TechRow
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
            }}
          >
            {exp.tech.map((tech) => (
              <TechChip
                key={tech}
                variants={{
                  hidden: { opacity: 0, y: 10, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                whileHover={{ y: -2, borderColor: 'rgba(102,126,234,0.55)' }}
              >
                {tech}
              </TechChip>
            ))}
          </TechRow>
        </CardInner>
      </CardShell>
    </motion.div>
  );
}

const STICKY_TOP = 110;

const Experience = () => {
  const sectionRef = useRef(null);
  const layoutRef = useRef(null);
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [railStyle, setRailStyle] = useState({
    position: 'absolute',
    top: 0,
    left: 0,
    width: 220,
  });

  const { scrollYProgress } = useScroll({
    target: layoutRef,
    offset: ['start center', 'end center'],
  });
  const railScale = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });

  useEffect(() => {
    const updateRailPosition = () => {
      const layout = layoutRef.current;
      const rail = railRef.current;
      if (!layout || !rail) return;

      if (window.innerWidth < 900) {
        setRailStyle({
          position: 'relative',
          top: 'auto',
          left: 'auto',
          width: '100%',
        });
        return;
      }

      const layoutRect = layout.getBoundingClientRect();
      const railHeight = rail.offsetHeight || 280;
      const slotLeft = layoutRect.left;

      if (layoutRect.top >= STICKY_TOP) {
        setRailStyle({
          position: 'absolute',
          top: 0,
          left: 0,
          width: 220,
        });
        return;
      }

      if (layoutRect.bottom <= STICKY_TOP + railHeight + 16) {
        setRailStyle({
          position: 'absolute',
          top: Math.max(layout.offsetHeight - railHeight, 0),
          left: 0,
          width: 220,
        });
        return;
      }

      setRailStyle({
        position: 'fixed',
        top: STICKY_TOP,
        left: slotLeft,
        width: 220,
      });
    };

    updateRailPosition();
    window.addEventListener('scroll', updateRailPosition, { passive: true });
    window.addEventListener('resize', updateRailPosition);
    return () => {
      window.removeEventListener('scroll', updateRailPosition);
      window.removeEventListener('resize', updateRailPosition);
    };
  }, []);

  const scrollToCard = (index) => {
    const el = document.getElementById(`experience-${experiences[index].id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setActiveIndex(index);
  };

  return (
    <ExperienceSection id="experience" ref={sectionRef}>
      <AmbientLayer>
        <AmbientOrb className="one" />
        <AmbientOrb className="two" />
      </AmbientLayer>

      <Container>
        <Header>
          <Eyebrow
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Career Timeline
          </Eyebrow>
          <SectionTitle
            initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            Experience
          </SectionTitle>
          <Subtitle
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            A path from mentoring and internships to shipping full-stack products for US and local clients.
          </Subtitle>
        </Header>

        <MobileYears>
          {experiences.map((exp, index) => (
            <MobileYearChip
              key={exp.id}
              $active={activeIndex === index}
              onClick={() => scrollToCard(index)}
            >
              {exp.year} · {exp.company.split(' ')[0]}
            </MobileYearChip>
          ))}
        </MobileYears>

        <Layout ref={layoutRef}>
          <RailSlot>
            <YearRail ref={railRef} style={railStyle}>
              <div style={{ position: 'relative', paddingLeft: '18px' }}>
                <RailLine>
                  <RailFill style={{ scaleY: railScale, height: '100%' }} />
                </RailLine>
                {experiences.map((exp, index) => (
                  <YearItem
                    key={exp.id}
                    $active={activeIndex === index}
                    onClick={() => scrollToCard(index)}
                  >
                    {activeIndex === index && (
                      <YearProgress layoutId="year-dot" transition={{ type: 'spring', stiffness: 300, damping: 25 }} />
                    )}
                    <YearLabel>{exp.year}</YearLabel>
                    <YearMeta $active={activeIndex === index}>{exp.company}</YearMeta>
                  </YearItem>
                ))}
              </div>
            </YearRail>
          </RailSlot>

          <CardsColumn>
            {experiences.map((exp, index) => (
              <ExperienceCard
                key={exp.id}
                exp={exp}
                index={index}
                active={activeIndex === index}
                onActivate={setActiveIndex}
              />
            ))}
          </CardsColumn>
        </Layout>
      </Container>
    </ExperienceSection>
  );
};

export default Experience;
