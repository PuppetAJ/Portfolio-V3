'use client';

import React from 'react';
import { motion } from 'motion/react';

const transition = {
  type: 'spring',
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({ setActive, active, item, children }) => {
  return (
    <div onMouseEnter={() => setActive(item)} className='relative pr-4'>
      <motion.p
        transition={{ duration: 0.3 }}
        className='cursor-pointer font-mulish text-base text-white hover:opacity-90'
      >
        {item}
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className='absolute left-1/2 top-[calc(100%_+_1.2rem)] -translate-x-1/2 pt-4'>
              <motion.div
                transition={transition}
                layoutId='active'
                className='overflow-hidden rounded-2xl border border-white/20 bg-black shadow-xl backdrop-blur-sm'
              >
                <motion.div layout className='h-full w-max p-4 font-mulish text-base'>
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({ setActive, children }) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className='pointer-events-auto relative mx-auto flex min-h-[4.7rem] w-full max-w-[40rem] items-center justify-center space-x-4 rounded-full border border-white/20 bg-black px-8 py-6 font-mulish text-base shadow-input'
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({ title, description, href, src }) => {
  const isPlaceholder = !href || href === '#';

  return (
    <a
      href={href || '#'}
      className='flex space-x-3'
      aria-disabled={isPlaceholder ? 'true' : undefined}
      title={isPlaceholder ? 'Live preview coming soon' : undefined}
      onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
    >
      <img
        src={src}
        width={140}
        height={70}
        alt={title}
        className='h-[70px] w-[140px] shrink-0 rounded-md object-cover shadow-2xl'
      />
      <div>
        <h4 className='mb-1 text-lg font-bold text-white'>{title}</h4>
        <p className='max-w-[10rem] text-sm text-neutral-300'>{description}</p>
      </div>
    </a>
  );
};

export const HoveredLink = ({ children, className = '', ...rest }) => {
  return (
    <a
      {...rest}
      className={`text-neutral-200 transition-colors hover:text-white ${className}`}
    >
      {children}
    </a>
  );
};
