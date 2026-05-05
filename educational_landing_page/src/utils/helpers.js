import clsx from 'clsx'
import { FaApple, FaFacebookF, FaGooglePlay, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'

export function cn(...inputs) {
  return clsx(inputs)
}

export const navigationItems = [
  { label: 'Home', href: '#top' },
  { label: 'About us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Mentors', href: '#mentors', color: 'text-[#6a39ff]' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact us', href: '#contact' },
]

export const footerLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Mentors', href: '#mentors' },
  { label: 'About us', href: '#about' },
  { label: 'Contact us', href: '#contact' },
]

export const courseLinks = ['UI/UX Designing', 'Web Development', 'Data Visualization', 'Digital Marketing', 'AI/ML']

export const storeLinks = [
  { label: 'App store', icon: FaApple },
  { label: 'Play store', icon: FaGooglePlay },
]

export const socialLinks = [
  { label: 'X', icon: FaXTwitter },
  { label: 'Facebook', icon: FaFacebookF },
  { label: 'Instagram', icon: FaInstagram },
  { label: 'LinkedIn', icon: FaLinkedinIn },
]
