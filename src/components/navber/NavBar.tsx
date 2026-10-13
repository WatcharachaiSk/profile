// import React from 'react';

import { useEffect, useRef, useState } from 'react';
import { FormControl, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import { Languages } from '../../configs/language';
import { IMGS } from '../../configs/img-index';
import { fontConfig } from '../../configs/font-config';

interface Props {
  handleChangeLanguage: (event: SelectChangeEvent) => void;
  language: string;
}

interface NavLink {
  href: string;
  label: { en: string; th: string };
}

const NAV_LINKS: NavLink[] = [
  { href: '#work', label: { en: 'Work', th: 'ผลงาน' } },
  { href: '#experience', label: { en: 'Experience', th: 'ประสบการณ์' } },
  { href: '#about', label: { en: 'About', th: 'เกี่ยวกับ' } },
  { href: '#skills', label: { en: 'Skills', th: 'ทักษะ' } },
  { href: '#cv', label: { en: 'CV', th: 'เรซูเม่' } },
];

function NavBar(props: Props) {
  const { language } = props;
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const langKey = language === Languages.EN ? 'en' : 'th';

  // Close the mobile menu when tapping outside or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const linkClass = `inline-block py-2 text-[13px] font-normal text-gray-600 hover:text-black no-underline tracking-wide transition-colors`;

  const languageSelect = (fontSize: string) => (
    <FormControl sx={{ minWidth: 70 }} size="small">
      <Select
        value={language}
        onChange={props.handleChangeLanguage}
        displayEmpty
        inputProps={{ 'aria-label': 'Language' }}
        sx={{
          fontSize,
          '.MuiOutlinedInput-notchedOutline': { border: 'none' },
          '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { border: 'none' },
          height: '32px',
        }}
      >
        <MenuItem value={Languages.EN} sx={{ fontSize: '12px' }}>
          <div className="flex items-center gap-2">
            EN <img src={IMGS.flagsEN} alt="" className="rounded-full w-4 h-4 object-cover" />
          </div>
        </MenuItem>
        <MenuItem value={Languages.TH} sx={{ fontSize: '12px' }}>
          <div className="flex items-center gap-2">
            TH <img src={IMGS.flagsTH} alt="" className="rounded-full w-4 h-4 object-cover" />
          </div>
        </MenuItem>
      </Select>
    </FormControl>
  );

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 h-14 bg-white/80 backdrop-blur-md border-b border-black/5 z-[100] flex items-center justify-between px-6 md:px-10 transition-colors duration-300"
    >
      <a href="#home" className={`${fontConfig.getBadge(language)} font-serif text-lg tracking-tight text-black no-underline`}>
        Watcharachai
      </a>

      {/* Desktop navigation */}
      <ul className="hidden lg:flex items-center gap-8 list-none m-0 p-0">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={linkClass}>
              {link.label[langKey]}
            </a>
          </li>
        ))}
        <li>
          <a
            href="#contact"
            className="ml-2 inline-flex items-center px-5 py-2 bg-black text-white rounded-full text-[13px] font-normal tracking-wide no-underline hover:bg-gray-800 transition-colors"
          >
            {language === Languages.EN ? 'Contact' : 'ติดต่อ'}
          </a>
        </li>
        <li>{languageSelect('12px')}</li>
      </ul>

      {/* Mobile / tablet navigation */}
      <div className="flex lg:hidden items-center gap-3">
        {languageSelect('11px')}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="w-9 h-9 flex flex-col items-center justify-center gap-[5px] rounded-full hover:bg-gray-100 transition-colors"
        >
          <span className={`block w-4 h-px bg-black transition-transform ${menuOpen ? 'translate-y-[3px] rotate-45' : ''}`} />
          <span className={`block w-4 h-px bg-black transition-transform ${menuOpen ? '-translate-y-[3px] -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden absolute top-14 left-0 right-0 bg-white border-b border-black/5 px-6 py-4 shadow-sm">
          <ul className="flex flex-col list-none m-0 p-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-gray-100 last:border-b-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`${fontConfig.getNavLink(language)} block py-3 text-gray-700 hover:text-black no-underline transition-colors`}
                >
                  {link.label[langKey]}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center px-6 py-2.5 bg-black text-white rounded-full text-sm no-underline"
              >
                {language === Languages.EN ? 'Contact' : 'ติดต่อ'}
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
