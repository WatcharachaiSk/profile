import { PDF } from '../configs/pdf-index';
import { Languages } from '../configs/language';
import { fontConfig } from '../configs/font-config';

interface Props {
  language: string;
}

function Cv(props: Props) {
  const { language } = props;

  return (
    <section id="cv" className="py-24 px-10 max-w-[1100px] mx-auto border-t border-gray-100">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <div>
          <p className={`section-label ${fontConfig.getLabel(language)}`}>{language === Languages.EN ? 'Résumé' : 'เรซูเม่'}</p>
          <h2 className={`section-title ${fontConfig.getTitle(language)} !mb-0`}>
            {language === Languages.EN ? (
              <>
                Curriculum
                <br />
                <em className="not-italic text-gray-500">Vitae</em>
              </>
            ) : (
              <>
                ประวัติ
                <br />
                <em className="not-italic text-gray-500">ส่วนตัว</em>
              </>
            )}
          </h2>
        </div>

        <a
          href={PDF.cv_new}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center self-start md:self-auto px-8 py-3.5 bg-black text-white rounded-full text-sm tracking-wide no-underline hover:bg-gray-800 transition-colors"
        >
          {language === Languages.EN ? 'Download CV' : 'ดาวน์โหลดเรซูเม่'}
        </a>
      </div>

      <div className="w-full h-[75vh] min-h-[520px] rounded-2xl border border-gray-200 overflow-hidden bg-gray-50">
        <iframe
          src={PDF.cv_new}
          title={language === Languages.EN ? 'Watcharachai Samkham — CV (English · Thai)' : 'วัชระชัย สำคัญ — เรซูเม่ (ไทย · อังกฤษ)'}
          className="w-full h-full border-0"
        />
      </div>
    </section>
  );
}

export default Cv;
