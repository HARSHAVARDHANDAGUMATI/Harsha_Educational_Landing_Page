import { motion } from 'framer-motion'
import { HiMiniPlay } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'

// Import assets
import mentor1 from '../../../assets/mentor_1.png'
import mentor2 from '../../../assets/mentor_2.png'
import mentor3 from '../../../assets/mentor_3.png'
import heroStudents from '../../../assets/hero_students.png'
import chartIcon from '../../../assets/chart_icon.png'

function ReviewStack() {
  const mentors = [mentor1, mentor2, mentor3]
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex -space-x-3">
        {mentors.map((src, index) => (
          <div
            key={index}
            className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-4 border-white shadow-sm"
          >
            <img src={src} alt={`Mentor ${index + 1}`} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div>
        <div className="text-xl tracking-[0.3em] text-[#ffcb45]">★★★★★</div>
        <p className="mt-1 text-sm font-medium text-slate-500 text-nowrap">2.5K Reviews</p>
      </div>
    </div>
  )
}

function FloatingIcon({ children, className, delay = 0 }) {
  return (
    <motion.div
      animate={{ y: [0, -15, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      className={`absolute z-20 ${className}`}
    >
      {children}
    </motion.div>
  )
}

function Hero() {
  return (
    <section id="top" className="overflow-hidden pb-14 pt-8 sm:pb-20 lg:pb-24 lg:pt-10">
      <Container>
        <div className="grid min-h-[720px] items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-[620px]"
          >
            <span className="inline-flex rounded-full bg-[#f1ebff] px-5 py-2 text-xs font-bold text-[#7648ff]">
              Our Mentors
            </span>
            <h1 className="mt-7 text-balance text-[3.5rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-slate-950 sm:text-[4.5rem] lg:text-[5.5rem]">
              Elevate your <span className="text-[#1a1a1a]">Skills</span> with our <span className="underline-yellow">Experts</span>
            </h1>
            <div className="mt-8">
              <ReviewStack />
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button href="#courses" className="px-8 py-4 text-lg">Explore courses</Button>
              <a href="#how-it-works" className="inline-flex items-center gap-4 text-base font-bold text-slate-800 group">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#12121e] text-2xl text-white shadow-[0_20px_40px_rgba(18,18,30,0.25)] transition-transform group-hover:scale-110">
                  <HiMiniPlay />
                </span>
                How it works
              </a>
            </div>
          </motion.div>

          <div className="relative flex justify-center lg:justify-end">
            {/* Background Decorative Element */}
            <div className="absolute inset-0 -z-10 translate-x-10 translate-y-10 rounded-[60px] bg-gradient-to-br from-[#faf6ff] to-[#fff4f8] opacity-50" />
            
            {/* Main Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full max-w-[550px]"
            >
              <img src={heroStudents} alt="Students" className="h-auto w-full object-contain" />
            </motion.div>

            {/* Floating Icons */}
            <FloatingIcon className="left-[10%] top-[8%] text-5xl">☀️</FloatingIcon>
            <FloatingIcon className="right-[5%] top-[12%] text-4xl" delay={1}>
              <div className="flex h-14 w-12 items-center justify-center rounded-xl bg-[#e9e4ff] border-2 border-[#b8a3ff] rotate-[15deg]">
                 <span className="text-2xl text-[#6a39ff]">📘</span>
              </div>
            </FloatingIcon>
            <FloatingIcon className="bottom-[18%] left-[0%] w-20" delay={2}>
              <img src={chartIcon} alt="Chart" className="w-full h-auto drop-shadow-xl" />
            </FloatingIcon>

            {/* Bottom Gradient Fade */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fcfbff] to-transparent z-20" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
