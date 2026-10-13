import { Languages } from '../configs/language';
import { fontConfig } from '../configs/font-config';
import { IMGS } from '../configs/img-index';
import { LinkEnum } from '../enums/link.enum';
import { PDF } from '../configs/pdf-index';
import { Tooltip } from '@mui/material';
import { FaLinkedin } from 'react-icons/fa6';
import { FaGithub } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

interface Props {
  openWebsite: (link: string) => void;
  language: string;
}

function Contact(props: Props) {
  const { language, openWebsite } = props;

  return (
    <section id="contact" className="py-24 px-10 max-w-[1100px] mx-auto border-t border-gray-100">
      <p className={`section-label ${fontConfig.getLabel(language)}`}>{language === Languages.EN ? 'Contact' : 'ติดต่อ'}</p>
      <h2 className={`section-title ${fontConfig.getTitle(language)}`}>
        {language === Languages.EN ? (
          <>
            Let's build something<br />
            <em className="not-italic text-gray-500">together.</em>
          </>
        ) : (
          <>
            มาสร้างสรรค์<br />
            <em className="not-italic text-gray-500">ผลงานด้วยกัน</em>
          </>
        )}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center bg-gray-50 rounded-3xl p-8 md:p-14">
        <div className="order-2 md:order-1">
          <p className={`${fontConfig.getExpCompany(language)} font-light text-gray-600 leading-relaxed mb-8 max-w-sm`}>
            {language === Languages.EN
              ? "I'm always open to new opportunities and interesting projects."
              : 'ผมเปิดรับโอกาสใหม่ๆ และโปรเจกต์ที่น่าสนใจเสมอ'}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <a
              href={`mailto:${LinkEnum.Email}`}
              className="inline-flex items-center px-7 py-3.5 bg-black text-white rounded-full text-sm tracking-wide no-underline hover:bg-gray-800 transition-colors"
            >
              {language === Languages.EN ? 'Email Me' : 'อีเมลถึงผม'}
            </a>
            <a
              href={PDF.cv_new}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3.5 border border-gray-200 text-black rounded-full text-sm tracking-wide no-underline hover:border-gray-400 transition-colors"
            >
              {language === Languages.EN ? 'Download CV' : 'ดาวน์โหลดเรซูเม่'}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Tooltip title="LinkedIn">
              <button
                type="button"
                aria-label="LinkedIn"
                onClick={() => openWebsite(LinkEnum.LinkedIn)}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <FaLinkedin size={18} />
              </button>
            </Tooltip>
            <Tooltip title="GitHub">
              <button
                type="button"
                aria-label="GitHub"
                onClick={() => openWebsite(LinkEnum.Git)}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <FaGithub size={18} />
              </button>
            </Tooltip>
            <Tooltip title={LinkEnum.Email}>
              <a
                href={`mailto:${LinkEnum.Email}`}
                aria-label={LinkEnum.Email}
                className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-black hover:text-white hover:border-black transition-all"
              >
                <MdEmail size={20} />
              </a>
            </Tooltip>
            <span className={`${fontConfig.getBadge(language)} text-gray-500 tracking-wide`}>{LinkEnum.Email}</span>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative w-full max-w-[300px] aspect-square rounded-2xl overflow-hidden bg-gray-100">
            <img src={IMGS.profileW} alt="Watcharachai Samkham" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
