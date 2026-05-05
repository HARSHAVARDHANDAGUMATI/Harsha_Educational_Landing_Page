import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { HiBars3BottomRight, HiChevronDown, HiXMark } from 'react-icons/hi2'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Button from '../common/Button'
import Container from '../common/Container'
import { cn, navigationItems } from '../../utils/helpers'
import useScroll from '../../hooks/useScroll'

import logoIcon from '../../assets/logo_icon.png'

function Logo() {
  return (
    <Link to="/home-1" className="flex items-center gap-3">
      <img src={logoIcon} alt="Sparkly Logo" className="h-10 w-10 object-contain" />
      <span className="text-[1.75rem] font-extrabold tracking-[-0.04em] text-slate-950">Sparkly</span>
    </Link>
  )
}

function NavDropdown({ label, items }) {
  const [isOpen, setIsOpen] = useState(false)
  const timeoutRef = useRef(null)

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false)
    }, 150)
  }

  return (
    <div 
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        className={cn(
          'flex items-center gap-1 text-[15px] font-semibold transition-colors hover:text-[#6a39ff] text-slate-700',
          isOpen && 'text-[#6a39ff]'
        )}
      >
        {label}
        <HiChevronDown className={cn('text-base transition-transform duration-200', isOpen && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full pt-4"
          >
            <div className="w-[200px] rounded-2xl border border-[#efe9ff] bg-white p-2 shadow-[0_20px_50px_rgba(26,19,60,0.12)]">
              {items.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                      isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-600 hover:bg-[#fcfaff] hover:text-[#6335ff]'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function DesktopNav() {
  const homeItems = [
    { label: 'Homepage 1', to: '/home-1' },
    { label: 'Homepage 2', to: '/home-2' },
  ]

  const courseItems = [
    { label: 'UI/UX Designing', to: '#' },
    { label: 'Web Development', to: '#' },
    { label: 'Data Visualization', to: '#' },
    { label: 'Digital Marketing', to: '#' },
    { label: 'AI/ML', to: '#' },
  ]

  return (
    <nav className="hidden items-center gap-8 lg:flex">
      <NavDropdown label="Home" items={homeItems} />
      
      {navigationItems.filter(item => item.label !== 'Home').map((item) => (
        item.label === 'Courses' ? (
          <NavDropdown key={item.label} label="Courses" items={courseItems} />
        ) : (
          <a
            key={item.label}
            href={item.href}
            className={cn(
              'flex items-center gap-1 text-[15px] font-semibold transition-colors hover:text-[#6a39ff]',
              item.color || 'text-slate-700'
            )}
          >
            {item.label}
          </a>
        )
      ))}
    </nav>
  )
}

function MobileNav({ open, setOpen }) {
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="max-h-[calc(100vh-92px)] overflow-y-auto border-t border-[#efe9ff] bg-white lg:hidden"
        >
          <Container className="pb-8 pt-5">
            <div className="rounded-[28px] border border-[#eee8ff] bg-[#fcfbff] p-4 shadow-[0_16px_40px_rgba(25,18,59,0.08)]">
              <p className="px-3 pb-2 text-xs font-bold uppercase tracking-[0.24em] text-[#8f7dd9]">
                Home Pages
              </p>
              <div className="space-y-2">
                <NavLink
                  to="/home-1"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
                      isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-700 hover:bg-white',
                    )
                  }
                >
                  Homepage 1
                </NavLink>
                <NavLink
                  to="/home-2"
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-2xl px-4 py-3 text-sm font-semibold transition-all',
                      isActive ? 'bg-[#f1ebff] text-[#6335ff]' : 'text-slate-700 hover:bg-white',
                    )
                  }
                >
                  Homepage 2
                </NavLink>
              </div>

              <div className="mt-5 border-t border-[#efe9ff] pt-5">
                <div className="grid gap-2">
                  {navigationItems.filter(item => item.label !== 'Home').map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-white hover:text-[#6335ff]"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navbar() {
  const scrolled = useScroll(18)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b border-transparent bg-white/92 backdrop-blur-xl transition-all duration-300',
        scrolled && 'border-[#eee8ff] shadow-[0_14px_40px_rgba(26,19,60,0.08)]',
      )}
    >
      <Container className="flex h-[92px] items-center justify-between gap-6">
        <Logo />
        <DesktopNav />
        <div className="hidden lg:block">
          <Button href="#contact">Register now</Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ece5ff] text-2xl text-slate-800 transition hover:border-[#cdbbff] hover:text-[#6335ff] lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <HiXMark /> : <HiBars3BottomRight />}
        </button>
      </Container>
      <MobileNav open={open} setOpen={setOpen} />
    </header>
  )
}

export default Navbar
