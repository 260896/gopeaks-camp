 'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from '../lib/nextNavigation';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';

import logoDark from '@/src/imports/Gopeaks_Logo_Dark.svg';
import logoLight from '@/src/imports/Gopeaks_Logo_Light.svg';
import { PAGE_CONTAINER_CLASS } from './camp/CampSiteUI';

const navItems = [
  { label: 'Camps', href: '/camps' },
  { label: 'Huấn luyện viên', href: '/coaches' },
  { label: 'Câu chuyện', href: '/stories' },
  { label: 'FAQ', href: '/faq' },
];

const ECOSYSTEM_SITES = [
  { label: 'Gopeaks', description: 'Trang chính', url: 'https://www.gopeaks.vn/', current: false },
  { label: 'Training Camp', description: 'Camp & race-cation', url: '/', current: true },
  { label: 'Gopeaks Bike', description: 'Cộng đồng đạp xe', url: 'https://gopeaks.bike/', current: false },
  { label: 'Gopeaks Coach', description: 'Huấn luyện 1-1', url: 'https://gopeaks.coach/', current: false },
  { label: 'TriKids', description: 'Triathlon thiếu nhi', url: 'https://trikids.vn/', current: false },
];

export function CampNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const ecosystemRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen && !ecosystemOpen) {
      return;
    }

    const onMouseDown = (event: MouseEvent) => {
      if (isMobileMenuOpen && navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
      if (ecosystemOpen && ecosystemRef.current && !ecosystemRef.current.contains(event.target as Node)) {
        setEcosystemOpen(false);
      }
    };

    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [isMobileMenuOpen, ecosystemOpen]);

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled && !isMobileMenuOpen;

  const navSurface = useMemo(() => {
    if (isTransparent) {
      return {
        background: 'linear-gradient(180deg, rgba(3,7,18,0.34) 0%, rgba(3,7,18,0) 100%)',
        backdropFilter: 'none',
        borderBottom: 'none',
      };
    }

    return {
      background: 'rgba(255,255,255,0.84)',
      backdropFilter: 'blur(18px) saturate(180%)',
      borderBottom: '1px solid rgba(148,163,184,0.18)',
    };
  }, [isTransparent]);

  const isActive = (href: string) => location.pathname === href || location.pathname.startsWith(`${href}/`);

  return (
    <div ref={navRef} className="fixed inset-x-0 top-0 z-[90]">
      <nav className="transition-all duration-500" style={navSurface}>
        <div className={`${PAGE_CONTAINER_CLASS} flex h-[72px] items-center justify-between`}>
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center">
              {isTransparent ? (
                <img src={logoDark.src} alt="Gopeaks" className="h-14 w-auto" />
              ) : (
                <img src={logoLight.src} alt="Gopeaks" className="h-14 w-auto" />
              )}
            </Link>
            <div ref={ecosystemRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setEcosystemOpen((v) => !v)}
                className="flex items-center gap-1 rounded-full border px-3 py-1.5 transition-shadow duration-300"
                style={{
                  borderColor: isTransparent ? 'rgba(255,255,255,0.16)' : 'rgba(44,74,206,0.12)',
                  background: isTransparent ? 'rgba(255,255,255,0.07)' : 'rgba(44,74,206,0.045)',
                  boxShadow: ecosystemOpen
                    ? '0 0 10px rgba(44,74,206,0.12)'
                    : 'none',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 0 10px rgba(44,74,206,0.12)'; }}
                onMouseLeave={(e) => { if (!ecosystemOpen) e.currentTarget.style.boxShadow = 'none'; }}
              >
                <span
                  className="text-[10px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: isTransparent ? 'rgba(255,255,255,0.82)' : '#2C4ACE' }}
                >
                  Training Camp
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${ecosystemOpen ? 'rotate-180' : ''}`}
                  style={{ color: isTransparent ? 'rgba(255,255,255,0.5)' : 'rgba(100,116,139,0.6)' }}
                />
              </button>

              {ecosystemOpen ? (
                <div className="absolute left-0 top-full z-50 mt-3 w-[256px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white/98 p-1.5 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                  <p className="px-3 pb-1 pt-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">Hệ thống Gopeaks</p>
                  {ECOSYSTEM_SITES.map((site) => (
                    site.current ? (
                      <div
                        key={site.label}
                        className="flex items-center justify-between rounded-xl bg-[#eef2ff] px-3 py-2.5"
                      >
                        <div>
                          <p className="text-[13px] font-semibold text-[#2C4ACE]">{site.label}</p>
                          <p className="text-[11px] text-slate-500">{site.description}</p>
                        </div>
                        <span className="rounded-full bg-[#2C4ACE] px-2 py-0.5 text-[9px] font-bold text-white">Đang xem</span>
                      </div>
                    ) : (
                      <a
                        key={site.label}
                        href={site.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50"
                        onClick={(e) => {
                          e.preventDefault();
                          window.open(site.url, '_blank', 'noopener,noreferrer');
                          setEcosystemOpen(false);
                        }}
                      >
                        <div>
                          <p className="text-[13px] font-semibold text-slate-800">{site.label}</p>
                          <p className="text-[11px] text-slate-500">{site.description}</p>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                      </a>
                    )
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300"
                  style={{
                    color: active
                      ? '#162E97'
                      : isTransparent
                        ? 'rgba(255,255,255,0.76)'
                        : 'rgba(30,41,59,0.72)',
                    background: active
                      ? 'rgba(44,74,206,0.06)'
                      : isTransparent
                        ? 'transparent'
                        : 'transparent',
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/lien-he"
              className="rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-300"
              style={{ color: isTransparent ? 'rgba(255,255,255,0.76)' : 'rgba(30,41,59,0.72)' }}
            >
              Liên hệ
            </Link>
            <Link
              to="/apply"
              className="inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                boxShadow: '0 12px 28px rgba(44,74,206,0.18)',
              }}
            >
              Nhận tư vấn
            </Link>
            <div 
              className="flex items-center gap-1 rounded-full p-1 transition-all duration-300 ml-1"
              style={{
                background: isTransparent ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.12)',
              }}
            >
              <button 
                className="rounded-full px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors"
                style={{ background: '#162E97' }}
              >
                VI
              </button>
              <button 
                className="rounded-full px-2.5 py-1.5 text-[11px] font-bold transition-colors hover:text-slate-900"
                style={{ color: isTransparent ? 'rgba(255,255,255,0.6)' : 'rgba(30,41,59,0.6)' }}
              >
                EN
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border lg:hidden"
            style={{
              borderColor: isTransparent ? 'rgba(255,255,255,0.18)' : 'rgba(148,163,184,0.22)',
              background: isTransparent ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.92)',
              color: isTransparent ? '#ffffff' : '#162E97',
            }}
            aria-label="Mở menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-b border-slate-200 bg-white/96 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          isMobileMenuOpen ? 'max-h-[90svh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 pt-3">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block rounded-2xl px-4 py-3.5 text-[14px] transition-all duration-200 ${
                  isActive(item.href) ? 'bg-[#eef2ff] font-semibold text-[#162E97]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link
              to="/apply"
              className="inline-flex items-center justify-center rounded-full px-5 py-3.5 text-sm font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #2C4ACE, #162E97)',
                boxShadow: '0 12px 28px rgba(44,74,206,0.18)',
              }}
            >
              Nhận tư vấn
            </Link>
            <Link
              to="/lien-he"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
