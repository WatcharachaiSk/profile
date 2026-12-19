import { useEffect, useRef, useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from '/vite.svg';
import './App.css';
import NavBar from './components/navber/NavBar';
import HomePage from './pages/home/HomePage';
import { SelectChangeEvent } from '@mui/material';
import AboutMe from './pages/AboutMe';
import WorkExperience from './pages/WorkExperience';
// import Projects from './pages/Projects';
// import Cards from './pages/Cards';
import Skillset from './pages/Skillset';
import { ScrollEnum } from './enums/scroll.enum';
import Cv from './pages/Cv';
import Contact from './pages/Contact';
import { Languages } from './configs/language';
import { LinkEnum } from './enums/link.enum';
import { PDF } from './configs/pdf-index';
import { GoArrowUp } from 'react-icons/go';
import { AppDispatch, RootState } from './app/store';
import { useDispatch, useSelector } from 'react-redux';
import { fetchData, updateViewer } from './features/viewerSlice';

interface Viewer {
  date: Date;
  counts_view: number;
}

function App() {
  const dispatch: AppDispatch = useDispatch();
  const status = useSelector((state: RootState) => state.viewer?.status);
  const data = useSelector((state: RootState) => state.viewer?.data);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (status === 'idle' && !hasFetched.current) {
      dispatch(fetchData());
      hasFetched.current = true;
    }
  }, [dispatch, status]);

  const openWebsite = (link: string) => {
    window.open(link);
  };

  // const [count, setCount] = useState(0);
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'EN');
  const [showButton, setShowButton] = useState(false);
  const [dataStoredViewer, setDataStoredViewer] = useState<Viewer>({ date: new Date(), counts_view: 0 });

  // set years and months
  const [startDate] = useState(new Date('June 1, 2022'));
  const [startDateES] = useState(new Date('Sep 1, 2025'));
  const [currentDate] = useState(new Date());
  const [years, setYears] = useState(0);
  const [months, setMonths] = useState(0);

  const [yearsEs, setYearsEs] = useState(0);
  const [monthsEs, setMonthsEs] = useState(0);
  useEffect(() => {
    const diff = currentDate.getTime() - startDate.getTime();
    const diffYears = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const diffMonths = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));

    setYears(diffYears);
    setMonths(diffMonths);

    // Electronic Shell Co., Ltd.
    const diffEs = currentDate.getTime() - startDateES.getTime();
    const diffYearsEs = Math.floor(diffEs / (1000 * 60 * 60 * 24 * 365));
    const diffMonthsEs = Math.floor((diffEs % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    if (diffYearsEs == -1) {
      setYearsEs(0);
    } else {
      setYearsEs(diffYearsEs);
    }
    if (diffMonthsEs == -1) {
      setMonthsEs(0);
    } else {
      setMonthsEs(diffMonthsEs);
    }
  }, [startDate, startDateES, currentDate]);

  // Keep the document language in sync with the selected UI language
  useEffect(() => {
    document.documentElement.lang = language === Languages.TH ? 'th' : 'en';
  }, [language]);

  const isSameDay = (date1: Date, date2: Date) => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);

    return d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
  };

  const getStoredViewer = () => {
    const storedViewer = localStorage.getItem('viewer');
    if (storedViewer) {
      const data: Viewer = JSON.parse(storedViewer);
      setDataStoredViewer(data);
    }
  };

  useEffect(() => {
    const date = new Date();

    // เช็คว่ามีค่า language อยู่ใน localStorage หรือไม่
    const storedLanguage = localStorage.getItem('language');
    const storedViewer = localStorage.getItem('viewer');
    // ถ้าไม่มีค่า language ใน localStorage ให้ตั้งค่า language เป็น 'EN'
    if (!storedLanguage) {
      localStorage.setItem('language', 'EN');
    }
    
    if (!storedViewer) {
      const payload: Viewer = {
        date: date,
        counts_view: 1,
      };
      localStorage.setItem('viewer', JSON.stringify(payload));
      dispatch(updateViewer()); // Initial count
    } else {
      const payload: Viewer = JSON.parse(storedViewer);
      const checkDate = isSameDay(payload.date, date);
      // console.log('checkDate is', checkDate);

      if (checkDate) {
        if (payload.counts_view < 22) {
          payload.counts_view = payload.counts_view + 1;
          localStorage.setItem('viewer', JSON.stringify(payload));
          // Update backend every few local views to prevent spam but ensure it counts
          if (payload.counts_view % 3 === 0) {
            dispatch(updateViewer());
          }
        }
      } else {
        payload.date = date;
        payload.counts_view = 1;
        localStorage.setItem('viewer', JSON.stringify(payload));
        dispatch(updateViewer()); // First visit of the day
      }
    }
    getStoredViewer();
  }, [dispatch]);

  const handleChangeLanguage = (event: SelectChangeEvent) => {
    // console.log('event.target.value is ', event.target.value);

    localStorage.setItem('language', event.target.value);
    setLanguage(event.target.value as string);
  };

  // set Ref Page
  const scrollHomeRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll back to the top of the page
  const handleButtonClick = (isScroll: string) => {
    if (isScroll == ScrollEnum.Home) {
      scrollHomeRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  // check Scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = document.documentElement.scrollTop;
      if (scrolled > 100) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={language === 'TH' ? 'lang-th' : ''}>
      <NavBar handleChangeLanguage={handleChangeLanguage} language={language} />
      <div className="flex flex-col">
        <div ref={scrollHomeRef}>
          <HomePage language={language} />
        </div>

        <div className="reveal">
          {/* <Projects language={language} /> */}
        </div>

        <div className="reveal reveal-delay-1">
          <WorkExperience openWebsite={openWebsite} language={language} years={years} months={months} yearsEs={yearsEs} monthsEs={monthsEs} />
        </div>

        <div className="reveal reveal-delay-2">
          <AboutMe language={language} />
        </div>

        <div className="reveal reveal-delay-3">
          <Skillset language={language} />
        </div>

        <div className="reveal reveal-delay-3">
          <Cv language={language} />
        </div>

        <div className="reveal">
          <Contact openWebsite={openWebsite} language={language} />
        </div>

        {showButton && (
          <button
            className="text-base fixed bottom-4 right-4 z-10 p-3 bg-black text-white rounded-full shadow-lg transition-opacity"
            onClick={() => {
              handleButtonClick(ScrollEnum.Home);
            }}
          >
            <div className="flex justify-center items-center">
              <GoArrowUp size={13} />
              Top
            </div>
          </button>
        )}
      </div>

      <footer className="border-t border-gray-200 mt-20">
        <div className="max-w-[1100px] mx-auto py-10 px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-lg text-black">Watcharachai Samkham</p>
            <p className="text-xs text-gray-500 mt-1">© {new Date().getFullYear()} {language === Languages.EN ? 'All rights reserved.' : 'สงวนลิขสิทธิ์ทุกประการ'}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
            <a href={LinkEnum.Git} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[24px] text-xs text-gray-500 hover:text-black no-underline transition-colors">
              GitHub
            </a>
            <a href={LinkEnum.LinkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[24px] text-xs text-gray-500 hover:text-black no-underline transition-colors">
              LinkedIn
            </a>
            <a href={`mailto:${LinkEnum.Email}`} className="inline-flex items-center min-h-[24px] text-xs text-gray-500 hover:text-black no-underline transition-colors">
              {LinkEnum.Email}
            </a>
            <a href={PDF.cv_new} target="_blank" rel="noopener noreferrer" className="inline-flex items-center min-h-[24px] text-xs text-gray-500 hover:text-black no-underline transition-colors">
              {language === Languages.EN ? 'CV' : 'เรซูเม่'}
            </a>
          </nav>

          <p className="text-[11px] text-gray-500 uppercase tracking-widest">
            {data?.count_view || dataStoredViewer?.counts_view || 0} {language === Languages.EN ? 'views' : 'เข้าชม'}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
