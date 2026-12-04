import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

export type NavSectionId = 'beranda' | 'layanan' | 'karya' | 'blog' | 'tentang' | 'privasi' | 'kontak';

interface TopBarProps {
  activeView?: 'public' | 'app' | 'blog' | 'privacy';
  onNavigateSection: (sectionId: NavSectionId) => void;
}

const NAV_ITEMS: Array<{ id: Exclude<NavSectionId, 'beranda'>; href: string; label: string }> = [
  { id: 'layanan', href: '/#layanan', label: 'Layanan' },
  { id: 'karya', href: '/#karya', label: 'Karya' },
  { id: 'blog', href: '/blog', label: 'Blog' },
  { id: 'tentang', href: '/#tentang', label: 'Tentang' },
  { id: 'privasi', href: '/privacy', label: 'Privasi' },
  { id: 'kontak', href: '/#kontak', label: 'Kontak' },
];

export function TopBar({ activeView = 'public', onNavigateSection }: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/72 backdrop-blur-xl backdrop-saturate-150 border-b border-zinc-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_20px_-14px_rgba(9,9,11,0.12)] print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element developer wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('beranda');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] rounded"
        >
          Siuplug Dev<span className="text-[#01875F]">.</span>
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_ITEMS.map((item) => {
            const isItemActive =
              (item.id === 'privasi' && activeView === 'privacy') ||
              (item.id === 'blog' && activeView === 'blog');
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors hover:text-zinc-950 underline-offset-4 ${
                  isItemActive
                    ? 'text-[#01875F] font-semibold underline'
                    : 'hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary developer CTA + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/#kontak"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('kontak');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#01875F] rounded-xl shadow-[0_8px_18px_-6px_rgba(1,135,95,0.42),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#016E4D] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#01875F] focus-visible:ring-offset-2"
          >
            <span>Kirim Pesan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden w-11 h-11 rounded-xl inline-flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:bg-white/70 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi seluler"
          className="md:hidden bg-white/90 backdrop-blur-xl backdrop-saturate-150 border-t border-zinc-200/80 px-4 py-3 space-y-1 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isItemActive =
              (item.id === 'privasi' && activeView === 'privacy') ||
              (item.id === 'blog' && activeView === 'blog');
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium transition-colors ${
                  isItemActive
                    ? 'bg-[#E6F4EF] text-[#016E4D] font-semibold'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-950'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
