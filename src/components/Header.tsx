import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 h-20 w-full border-b border-[#E5E3DE] bg-[#F8F7F3]/92 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-8 px-5 md:px-8 lg:px-16">
        {/* Top Left: Single minimal logo mark */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          aria-label="Dushyant Busa — Home"
          className="font-display text-[22px] font-bold tracking-[-0.04em] text-[#171717] transition-colors duration-200 hover:text-[#526B91] whitespace-nowrap shrink-0"
        >
          {PERSONAL_INFO.logo}
        </a>

        {/* Top Right: Minimal 5-item desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                data-active={isActive ? 'true' : 'false'}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link text-[14px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#171717]' : 'text-[#525252] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#E5E3DE] bg-[#FFFFFF] text-[#171717] transition-colors duration-150 hover:bg-[#EEECE6] cursor-pointer"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Minimal Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-b border-[#E5E3DE] bg-[#F8F7F3] px-5 py-4"
          >
            <ul className="flex flex-col divide-y divide-[#E5E3DE]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between py-3.5 text-[16px] font-medium transition-colors duration-150 ${
                        isActive ? 'text-[#526B91]' : 'text-[#171717] hover:text-[#526B91]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[12px] font-medium tracking-[0.04em] text-[#737373]">
                          Current
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
