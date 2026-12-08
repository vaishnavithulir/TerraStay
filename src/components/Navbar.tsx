import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Cabins', href: '#cabins' },
  { label: 'Stay Estimator', href: '#estimator' },
  { label: 'Slow Travel', href: '#experience' },
  { label: 'Stories & Rules', href: '#stories' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#243028]/12 bg-[#F4F1EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA]"
        >
          <span className="font-editorial text-2xl tracking-tight text-[#243028] transition-colors group-hover:text-[#B45309]">
            TerraStay
          </span>
          <span className="font-metric whitespace-nowrap text-[11px] uppercase tracking-[0.16em] text-[#243028]/70">
            Western Ghats · Off-Grid
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-4 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap py-1 text-sm font-normal text-[#243028]/85 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#B45309] after:transition-transform after:duration-300 hover:text-[#B45309] hover:after:scale-x-100 focus:outline-none focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#inquiry"
            className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-sm bg-[#B45309] px-4 py-2 text-sm font-medium text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]/90 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#243028] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F1EA] lg:px-5"
          >
            Inquire to Stay
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#243028]/20 bg-[#E2DDD2]/60 text-[#243028] transition-colors hover:bg-[#E2DDD2] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="animate-drawer-in border-t border-[#243028]/12 bg-[#F4F1EA] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#243028]/10 px-1 text-base text-[#243028] transition-colors hover:text-[#B45309]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#inquiry"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#B45309] px-5 py-3 text-base font-medium text-[#F4F1EA] transition-colors hover:bg-[#B45309]/90"
            >
              Inquire to Stay
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
