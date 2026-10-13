// import React from 'react';

import { IMGS_LOGOS } from '../configs/img-index';
import { Languages } from '../configs/language';
import './index.css';
import { fontConfig } from '../configs/font-config';

interface Props {
  language: string;
}

interface SkillGroup {
  label: { en: string; th: string };
  items: string[];
}

function Skillset(props: Props) {
  const { language } = props;

  // Every item below comes from existing experience, project, or about content.
  const skillGroups: SkillGroup[] = [
    {
      label: { en: 'Languages', th: 'ภาษาโปรแกรม' },
      items: ['JavaScript', 'TypeScript'],
    },
    {
      label: { en: 'Front End', th: 'Front End' },
      items: ['React', 'Vue', 'Redux', 'Tailwind CSS', 'Bootstrap', 'MUI', 'Vite', 'Lottie', 'Axios'],
    },
    {
      label: { en: 'Back End', th: 'Back End' },
      items: ['Nest.js', 'Node.js', 'Express', 'Socket.io', 'SSE', 'JWT', 'TypeORM', 'Sequelize', 'PM2'],
    },
    {
      label: { en: 'Databases', th: 'ฐานข้อมูล' },
      items: ['PostgreSQL', 'MySQL'],
    },
    {
      label: { en: 'Cloud & DevOps', th: 'คลาวด์ & DevOps' },
      items: ['Microsoft Azure', 'Docker', 'Nginx', 'Ubuntu 20.04'],
    },
    {
      label: { en: 'Monitoring & Analysis', th: 'ตรวจสอบ & วิเคราะห์' },
      items: ['KQL', 'Log Analysis', 'Alert Systems', 'Elastic Stack (ELK)'],
    },
  ];

  const tools = [
    { name: 'VS Code', icon: IMGS_LOGOS.vsCode },
    { name: 'Docker', icon: IMGS_LOGOS.dockerLogo },
    { name: 'Postman', icon: IMGS_LOGOS.postMan },
    { name: 'Git', icon: IMGS_LOGOS.gitH },
    { name: 'DBeaver', icon: IMGS_LOGOS.dbEaver },
    { name: 'Figma', icon: IMGS_LOGOS.figma },
    { name: 'Soutree', icon: IMGS_LOGOS.soutreeLogo },
  ];

  return (
    <section id="skills" className="py-24 px-10 max-w-[1100px] mx-auto border-t border-gray-100">
      <p className={`section-label ${fontConfig.getLabel(language)}`}>{language === Languages.EN ? 'Expertise' : 'ความเชี่ยวชาญ'}</p>
      <h2 className={`section-title ${fontConfig.getTitle(language)}`}>
        {language === Languages.EN ? (
          <>
            Specialized<br />
            <em className="not-italic text-gray-500">Skillset</em>
          </>
        ) : (
          <>
            ทักษะเฉพาะทาง<br />
            <em className="not-italic text-gray-500">และเครื่องมือ</em>
          </>
        )}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mb-20">
        {skillGroups.map((group) => (
          <div key={group.label.en}>
            <h3 className="text-[11px] font-medium tracking-[0.15em] uppercase text-gray-500 mb-4">
              {group.label[language === Languages.EN ? 'en' : 'th']}
            </h3>
            <ul className="flex flex-wrap gap-2 list-none m-0 p-0">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`px-3 py-1.5 bg-gray-50 rounded-full ${fontConfig.getBadge(language)} text-gray-600 tracking-wide transition-colors hover:bg-gray-100`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className={`section-label ${fontConfig.getLabel(language)} mb-8`}>{language === Languages.EN ? 'Daily Tools' : 'เครื่องมือประจำวัน'}</p>
      <div className="flex flex-wrap justify-center gap-10 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
        {tools.map((tool) => (
          <img key={tool.name} src={tool.icon} alt={tool.name} title={tool.name} className="h-9 w-auto object-contain hover:scale-110 transition-transform" />
        ))}
      </div>
    </section>
  );
}

export default Skillset;
