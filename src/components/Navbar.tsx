import {Fragment, useEffect, useState} from 'react';
import sophontexLogo from '../assets/sophontex-logo.png';

const NAV_LINKS: Array<{label: string; href: string}> = [
  {label: 'Labs', href: 'https://sophontex.com/'},
  {label: 'Linkedin', href: 'https://www.linkedin.com/in/sheng-qiang-915971176/'},
  {label: 'Github', href: 'https://github.com/SophonTec'},
  {label: 'Amaranton', href: 'https://amaranton.com/'},
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        {/* Logo (left) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
          }}
          aria-label="SophonTex home"
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0"
        >
          <img
            src={sophontexLogo}
            alt=""
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-[10px] select-none"
          />
          <span className="font-heading text-[21px] sm:text-[26px] tracking-tight text-white leading-none">
            SophonTex
          </span>
        </a>

        {/* Desktop nav links (centered, hidden below lg) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center text-[23px] text-white whitespace-nowrap"
        >
          {NAV_LINKS.map((link, idx) => (
            <Fragment key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-60 transition-opacity cursor-pointer"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {idx < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="select-none">
                  ,&nbsp;
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        {/* Mobile hamburger (visible below lg) */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden relative z-10 flex flex-col justify-center items-center gap-[5px] w-11 h-11 -mr-2 cursor-pointer"
        >
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-[7px]' : ''
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
            }`}
          />
        </button>
      </header>

      {/* Mobile overlay (z-index: 9) */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-black/90 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 lg:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
            className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity leading-tight"
          >
            {link.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </>
  );
}
