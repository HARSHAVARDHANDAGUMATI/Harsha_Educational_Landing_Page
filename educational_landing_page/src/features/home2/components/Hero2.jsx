import { motion } from 'framer-motion'
import { HiStar } from 'react-icons/hi2'
import Button from '../../../components/common/Button'
import Container from '../../../components/common/Container'

// Import assets (reusing existing high-quality assets)
import student1 from '../../../assets/mentor_1.png'
import student2 from '../../../assets/mentor_2.png'
import student3 from '../../../assets/mentor_3.png'
import student4 from '../../../assets/mentor_colin.png'
import reviewAvatars from '../../../assets/mentor_avatars.png'

function Hero2() {
  return (
    <section className="relative overflow-hidden pb-20 pt-24 sm:pt-32 lg:pt-36">
      <Container className="relative z-10 text-center">
        {/* Floating Avatars */}
        {/* Top Left */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[10%] top-0 hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
        >
          <img src={student1} alt="Student" className="h-full w-full object-cover" />
        </motion.div>

        {/* Top Right */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[10%] top-10 hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
        >
          <img src={student3} alt="Student" className="h-full w-full object-cover" />
        </motion.div>

        {/* Bottom Left */}
        <motion.div
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[20%] left-[15%] hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
        >
          <img src={student2} alt="Student" className="h-full w-full object-cover" />
        </motion.div>

        {/* Bottom Right */}
        <motion.div
          animate={{ x: [0, -8, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[10%] right-[15%] hidden h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-xl lg:block"
        >
          <img src={student4} alt="Student" className="h-full w-full object-cover" />
        </motion.div>

        {/* Decorative Sparkles */}
        <div className="absolute left-[12%] top-1/2 -translate-y-1/2">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="#FFD700" />
          </svg>
        </div>
        <div className="absolute right-[18%] top-[60%]">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5L12 2Z" fill="#FFD700" className="opacity-40" />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="mx-auto max-w-[900px]">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Elevate Your Skills <br />
            with Expert-Led <span className="relative inline-block">
              Training
              <svg className="absolute -bottom-3 left-0 w-full" width="200" height="15" viewBox="0 0 200 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 12C20 12 25 3 45 3C65 3 70 12 90 12C110 12 115 3 135 3C155 3 160 12 180 12C195 12 198 8 198 8" stroke="#FFD700" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <div className="flex -space-x-3 h-12 w-24 overflow-hidden rounded-full">
              <img src={reviewAvatars} alt="Reviews" className="h-full w-full object-cover" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1 text-[#FFD700]">
                {[...Array(5)].map((_, i) => (
                  <HiStar key={i} className="text-lg" />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-500">From 2.5K Reviews</p>
            </div>
          </div>

          <div className="mt-12">
            <Button className="px-12 py-5 text-lg shadow-[0_20px_50px_rgba(93,49,255,0.3)]">
              Explore courses
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero2
