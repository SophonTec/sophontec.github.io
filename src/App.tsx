/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Navbar} from './components/Navbar';
import {ScrubVideoBackground} from './components/ScrubVideoBackground';
import {useTypewriter} from './hooks/useTypewriter';

const TYPEWRITER_COPY =
  'Glad you stopped in. Good taste tends to find us. Now, what are we building?';

const HERO_LINKS: Array<{
  label: string;
  href: string;
  external?: boolean;
}> = [
  {
    label: 'Pitch us an idea',
    href: 'mailto:info@sophontex.com?subject=Pitch%20us%20an%20idea',
  },
  {
    label: 'Come work here',
    href: 'https://github.com/SophonTec',
    external: true,
  },
  {
    label: 'See how we operate',
    href: 'https://sophontex.com/#home-section-1',
    external: true,
  },
];

export default function App() {
  const {displayed, done} = useTypewriter(TYPEWRITER_COPY, 38, 600);
  const [pillsVisible, setPillsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPillsVisible(true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const handleCopyEmail = async () => {
    const email = 'info@sophontex.com';
    let didCopy = false;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div id="top" className="relative min-h-screen w-full overflow-hidden">
      <ScrubVideoBackground />
      <Navbar />

      <main className="h-screen flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden relative z-[1]">
        <div className="max-w-xl relative z-10">
          {/* 1. Blurred intro label */}
          <div className="pointer-events-none select-none mb-5 sm:mb-6 text-white font-normal text-[clamp(18px,4vw,26px)] leading-[1.3] blur-[4px]">
            Hey there, meet A.R.I.A,
            <br />
            SophonTex&apos;s Adaptive Response Interface Agent
          </div>

          {/* 2. Typewriter text */}
          <p className="text-white mb-5 sm:mb-6 font-normal text-[clamp(18px,4vw,26px)] leading-[1.35] min-h-[54px]">
            {displayed}
            {!done && (
              <span
                className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"
                aria-hidden="true"
              />
            )}
          </p>

          {/* 3. Action pill buttons */}
          <div
            className={`flex flex-wrap gap-y-1 transition-all duration-[400ms] ease-out ${
              pillsVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-[8px]'
            }`}
          >
            {HERO_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer"
              >
                {link.label}
                {link.external && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
            ))}

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy info@sophontex.com to clipboard"
              className="inline-flex items-center justify-center text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
            >
              <span>
                {copied ? (
                  'Copied info@sophontex.com'
                ) : (
                  <>
                    Reach us:{' '}
                    <span className="underline underline-offset-1">
                      info@sophontex.com
                    </span>
                  </>
                )}
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="4"
                  y="1.5"
                  width="6.5"
                  height="6.5"
                  rx="1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M2.5 4H2C1.44772 4 1 4.44772 1 5V10C1 10.5523 1.44772 11 2 11H7C7.55228 11 8 10.5523 8 10V9.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
