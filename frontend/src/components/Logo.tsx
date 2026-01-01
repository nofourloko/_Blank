import { motion } from 'framer-motion';
import logo from '../assets/logo.svg';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const Logo = ({ width = 120, height = 120, className = '' }: LogoProps) => {
  return (
    <motion.div
      className={className}
      style={{
        width,
        height,
        position: 'relative',
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
    >
      <motion.img
        src={logo}
        alt="Blank - Plan with ease"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
    </motion.div>
  );
};

export default Logo; 