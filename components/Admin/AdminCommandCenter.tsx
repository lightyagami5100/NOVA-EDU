import React, { FC, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconAlertTriangle,
  IconBook,
  IconBrandWhatsapp,
  IconCalendarEvent,
  IconCpu,
  IconDeviceLaptop,
  IconFileCertificate,
  IconMinus,
  IconPlus,
  IconPrinter,
  IconSparkles,
  IconUsb,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { TextbookLocker } from './TextbookLocker';
import { useCampusData } from '@/hooks/useCampusData';
import { generateCampusAIResponse } from '@/utils/app/aiGenerate';
import { getWhatsAppCircularNotice } from '@/utils/app/whatsapp';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton } from '@/components/Common/ScrollEffects';

type NoticeTemplateId = 'ptm' | 'exam_reg' | 'vacation' | 'fee';

const NOTICE_TEMPLATES: Record<
  NoticeTemplateId,
  {
    englishTitle: string;
    urduTitle: string;
    englishBody: string;
    urduBody: string;
    agenda: string[];
  }
> = {
  ptm: {
    englishTitle: 'CIRCULAR: PARENT-TEACHER MEETING (PTM) & PRE-BOARD PROGRESS REPORT',
    urduTitle: 'اطلاع نامہ: والدین اور اساتذہ کی باہمی ملاقات اور امتحانی رپورٹ',
    englishBody:
      'In accordance with the academic calendar of the Federal Board (FBISE), Pre-Board Examination results and SLO diagnostic evaluations for Classes 9th, 10th, 11th, and 12th have been finalized. Parents are cordially invited to attend the mandatory Parent-Teacher Meeting (PTM) this Saturday from 09:00 AM to 01:00 PM in the College Main Auditorium.',
    urduBody:
      'فیڈرل بورڈ کے جدید ایس-ایل-او نظام کے تحت نویں، دسویں، گیارہویں اور بارہویں جماعت کے پری بورڈ امتحانات کی رپورٹس مکمل کر لی گئی ہیں۔ تمام والدین سے گزارش ہے کہ بروز ہفتہ صبح 9:00 بجے سے دوپہر 1:00 بجے تک کالج ہال میں تشریف لا کر اساتذہ سے ملاقات کریں۔',
    agenda: [
      'Distribution of Student SLO Performance Profiles and Detailed Marks Certificates (DMC).',
      'Individual faculty consultations regarding weak concepts and Rule 14-B attendance.',
      'Verification of FBISE Annual Board Examination Roll Number Slip particulars.',
    ],
  },
  exam_reg: {
    englishTitle: 'URGENT CIRCULAR: FBISE BOARD REGISTRATION & ADMISSION FORM DEADLINE',
    urduTitle: 'اہم اعلان: فیڈرل بورڈ سالانہ امتحان رجسٹریشن و داخلہ فارم',
    englishBody:
      'All students of SSC (9th & 10th) and HSSC (11th & 12th) are directed to verify their Candidate Registration Particulars, B-Form CNIC numbers, and Subject Group selections with the Examination Cell before the FBISE single-fee portal deadline. Students with below 75% attendance under Rule 14-B must meet the Principal Office.',
    urduBody:
      'جماعت نہم، دہم، گیارہویں اور بارہویں کے تمام طلبہ و طالبات کو مطلع کیا جاتا ہے کہ فیڈرل بورڈ کے سالانہ امتحان کے داخلہ فارم، ب فارم نمبر اور مضامین کی تصدیق مقررہ تاریخ سے قبل امتحانی شعبہ میں مکمل کروائیں۔ 75 فیصد سے کم حاضری والے طلبہ پرنسپل آفس سے رابطہ کریں۔',
    agenda: [
      'Attested copy of Student B-Form and Father CNIC submission.',
      'Verification of Science / ICS Practical Subject codes and medium.',
      'Clearance of campus library and laboratory dues prior to Roll Slip issuance.',
    ],
  },
  vacation: {
    englishTitle: 'OFFICIAL NOTIFICATION: SEASONAL VACATIONS & SLO HOLIDAY TASK',
    urduTitle: 'اعلامیہ: موسمی تعطیلات اور تعلیمی ہوم ورک شیڈول',
    englishBody:
      'As per Directorate of Education directives, the campus will observe scheduled seasonal vacations starting next Monday. Students are assigned structured FBISE SLO Practice Worksheets and E-Sheet tasks via the Nova Student Studio portal, which carry 10% weightage in the post-break assessment.',
    urduBody:
      'محکمہ تعلیم کی ہدایات کے مطابق آئندہ پیر سے موسمی تعطیلات کا آغاز ہو رہا ہے۔ تمام طلبہ کو نووا اسٹوڈنٹ پورٹل پر فیڈرل بورڈ کے مطابق تحریری و تحقیقی ہوم ورک دیا گیا ہے جو تعطیلات کے بعد ٹیسٹ میں شامل ہوگا۔',
    agenda: [
      'Completion of 2 Digital OMR mock tests and 4 Ruled E-Sheet responses per science subject.',
      'Revision of core textbook formulas and derivations in the Nova Formula Vault.',
      'Campus office hours remain 09:00 AM to 12:30 PM for fee and administrative inquiries.',
    ],
  },
  fee: {
    englishTitle: 'ACCOUNTS NOTICE: TERM TUITION FEE & LAB DUES CLEARANCE',
    urduTitle: 'نوٹس برائے فیس و واجبات: اسکول و لیبارٹری فیس کی ادائیگی',
    englishBody:
      'Respected Parents/Guardians are requested to clear any outstanding monthly tuition and practical laboratory challans by the 10th of the current month. Paid challan receipts may be presented at the Accounts Desk or verified automatically via the Campus Fee Hub.',
    urduBody:
      'محترم والدین سے گزارش ہے کہ ماہانہ تعلیمی فیس اور لیبارٹری واجبات مقررہ تاریخ (10 تاریخ) سے قبل اکاؤنٹس آفس میں جمع کروا کر رسید حاصل کریں تاکہ طلبہ کی تعلیمی کارروائی بلاتعطل جاری رہ سکے۔',
    agenda: [
      'Monthly Tuition, Computer Lab, and Science Practical consumables settlement.',
      'Sibling concession and merit scholarship renewals require Principal approval.',
      'Automated WhatsApp fee receipts are dispatched upon Accounts verification.',
    ],
  },
};

export const AdminCommandCenter: FC = () => {
  const {
    state: { schoolName },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const { store, updateSyllabusProgress, pushActivity } = useCampusData();
  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [activeTab, setActiveTab] = useState<'textbook_locker' | 'syllabus' | 'notices' | 'risk_radar' | 'lab_deploy'>('textbook_locker');

  // Circular Drafter State
  const [circularType, setCircularType] = useState<NoticeTemplateId>('ptm');
  const [circularRefNumber, setCircularRefNumber] = useState<string>('APSC/ACAD/2026/042');
  const [circularDate, setCircularDate] = useState<string>(
    new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
  );
  const [customSubjectTopic, setCustomSubjectTopic] = useState('');
  const [englishTitle, setEnglishTitle] = useState(NOTICE_TEMPLATES.ptm.englishTitle);
  const [urduTitle, setUrduTitle] = useState(NOTICE_TEMPLATES.ptm.urduTitle);
  const [englishBody, setEnglishBody] = useState(NOTICE_TEMPLATES.ptm.englishBody);
  const [urduBody, setUrduBody] = useState(NOTICE_TEMPLATES.ptm.urduBody);
  const [agendaItems, setAgendaItems] = useState<string[]>(NOTICE_TEMPLATES.ptm.agenda);
  const [isDraftingAI, setIsDraftingAI] = useState(false);

  const handleSelectTemplate = (type: NoticeTemplateId) => {
    setCircularType(type);
    const tpl = NOTICE_TEMPLATES[type];
    setEnglishTitle(tpl.englishTitle);
    setUrduTitle(tpl.urduTitle);
    setEnglishBody(tpl.englishBody);
    setUrduBody(tpl.urduBody);
    setAgendaItems(tpl.agenda);
  };

  const handleAIDraftCircular = async () => {
    setIsDraftingAI(true);
    const topic = customSubjectTopic.trim() || englishTitle;
    const reply = await generateCampusAIResponse({
      prompt: `Draft a formal bilingual school circular for "${schoolName}" on: "${topic}". Return strictly JSON with keys: englishTitle, urduTitle, englishBody, urduBody.`,
      systemPrompt: 'You are the Principal Secretary of an FBISE college in Pakistan. Output valid JSON only.',
      temperature: 0.5,
      timeoutMs: 10000,
    });

    if (reply) {
      try {
        const cleaned = reply.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);
        if (parsed.englishTitle) setEnglishTitle(parsed.englishTitle);
        if (parsed.urduTitle) setUrduTitle(parsed.urduTitle);
        if (parsed.englishBody) setEnglishBody(parsed.englishBody);
        if (parsed.urduBody) setUrduBody(parsed.urduBody);
        toast.success('AI drafted custom bilingual circular');
      } catch {
        setEnglishBody(reply);
        toast.success('AI drafted circular text');
      }
    } else {
      toast('Offline mode: customize template fields directly below.', { icon: '📝' });
    }
    setIsDraftingAI(false);
  };

  // Live syllabus metrics
  const syllabusMetrics = useMemo(() => {
    const total = store.syllabusPacing.reduce((a, r) => a + r.totalChapters, 0) || 1;
    const done = store.syllabusPacing.reduce((a, r) => a + r.completedChapters, 0);
    const pct = Math.round((done / total) * 1000) / 10;
    const lagging = store.syllabusPacing.filter((r) => r.completedChapters / r.totalChapters < 0.72).length;
    return { pct, done, total, lagging, onTrack: store.syllabusPacing.length - lagging };
  }, [store.syllabusPacing]);

  // Live at-risk students from CampusStore
  const atRiskStudents = useMemo(() => {
    return store.students
      .map((st) => {
        const attPct = st.totalDays > 0 ? Math.round((st.attendedDays / st.totalDays) * 1000) / 10 : 100;
        const reasons: string[] = [];
        if (attPct < 75) reasons.push(`Attendance ${attPct}% (<75%)`);
        if (st.recentAcademicScore < 55) reasons.push(`Score ${st.recentAcademicScore}%`);
        if (st.feeStatus === 'Pending') reasons.push('Fee Pending');
        return { student: st, attPct, reasons };
      })
      .filter((x) => x.reasons.length > 0);
  }, [store.students]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas text-slate-900 dark:text-slate-100 overflow-y-auto p-4 md:p-8 pb-32"
    >
      <div className="max-w-7xl mx-auto w-full space-y-6">
        {/* Toolbar */}
        <div className="no-print apple-glass p-5 md:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="apple-glass-pill px-2.5 py-0.5 text-sky-700 dark:text-sky-300 text-xs font-semibold">
                Principal &amp; Executive Command
              </span>
              <span className="apple-glass-pill px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-semibold">
                {syllabusMetrics.pct}% Syllabus • {atRiskStudents.length} At-Risk
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Admin Command Center
            </h1>
            <p className="text-slate-500 dark:text-white/60 text-xs md:text-sm mt-0.5 max-w-2xl">
              Manage master textbooks, track department syllabus pacing, draft bilingual English/Urdu circulars, and act on live student risk alerts.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="apple-btn-secondary self-start md:self-auto"
          >
            <IconPrinter className="w-4 h-4" />
            <span>Print Active View</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="no-print apple-segmented-control inline-flex flex-wrap items-center gap-1 p-1.5">
          {[
            { id: 'textbook_locker', label: 'Master Textbook Locker', icon: <IconBook className="w-4 h-4" /> },
            { id: 'syllabus', label: 'Syllabus Pacing', icon: <IconCalendarEvent className="w-4 h-4" /> },
            { id: 'notices', label: 'Bilingual Notices', icon: <IconFileCertificate className="w-4 h-4" /> },
            { id: 'risk_radar', label: `Risk Radar (${atRiskStudents.length})`, icon: <IconAlertTriangle className="w-4 h-4" /> },
            { id: 'lab_deploy', label: 'Offline Lab Deploy', icon: <IconDeviceLaptop className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'apple-segmented-active'
                  : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 0: MASTER TEXTBOOK LOCKER */}
        {activeTab === 'textbook_locker' && <TextbookLocker />}

        {/* TAB 1: INTERACTIVE SYLLABUS PACING */}
        {activeTab === 'syllabus' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="apple-tile-mint p-5">
                <div className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-300 font-bold">
                  Campus Syllabus Completion
                </div>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                  {syllabusMetrics.pct}%
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {syllabusMetrics.done} of {syllabusMetrics.total} Chapters Completed
                </div>
              </div>

              <div className="apple-tile-blue p-5">
                <div className="text-xs font-mono uppercase text-blue-700 dark:text-blue-300 font-bold">
                  On Schedule Departments
                </div>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                  {syllabusMetrics.onTrack} of {store.syllabusPacing.length}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Aligned with 32-week FBISE calendar
                </div>
              </div>

              <div className="apple-tile-amber p-5">
                <div className="text-xs font-mono uppercase text-amber-700 dark:text-amber-300 font-bold">
                  Departments Needing Boost
                </div>
                <div className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                  {syllabusMetrics.lagging} Alerts
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Adjust chapter counters below to update live KPIs
                </div>
              </div>
            </div>

            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <IconCalendarEvent className="w-4 h-4 text-sky-500" />
                <span>Departmental Syllabus Pacing Controls (Saved)</span>
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="p-3">Subject</th>
                      <th className="p-3">Grades</th>
                      <th className="p-3">Head of Dept</th>
                      <th className="p-3">Chapters Progress</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                    {store.syllabusPacing.map((row) => {
                      const pct = Math.round((row.completedChapters / row.totalChapters) * 100);
                      const isBehind = pct < 72;
                      return (
                        <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.03]">
                          <td className="p-3 font-bold text-slate-900 dark:text-white">{row.subject}</td>
                          <td className="p-3 text-sky-600 dark:text-sky-300 font-medium">{row.gradeLabel}</td>
                          <td className="p-3 text-slate-500 dark:text-white/60">{row.hodName}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${isBehind ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span className="font-mono font-bold tabular-nums">
                                {row.completedChapters}/{row.totalChapters} ({pct}%)
                              </span>
                            </div>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                isBehind
                                  ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20'
                                  : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                              }`}
                            >
                              {isBehind ? 'Needs Acceleration' : 'On Schedule'}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => updateSyllabusProgress(row.id, -1)}
                                className="p-1.5 rounded-lg apple-glass-pill hover:scale-105"
                                title="Decrease completed chapters"
                              >
                                <IconMinus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  updateSyllabusProgress(row.id, 1);
                                  pushActivity({
                                    actor: row.hodName,
                                    initials: row.hodName.slice(0, 2).toUpperCase(),
                                    roleOrDept: `${row.subject} Syllabus updated to ${Math.min(row.totalChapters, row.completedChapters + 1)}/${row.totalChapters} chapters`,
                                    summary: 'Syllabus progress logged',
                                    badgeText: 'Synced',
                                    badgeTone: 'sky',
                                    targetWorkspace: 'admin',
                                  });
                                }}
                                className="p-1.5 rounded-lg apple-glass-pill hover:scale-105"
                                title="Mark chapter completed"
                              >
                                <IconPlus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BILINGUAL CIRCULAR DRAFTER */}
        {activeTab === 'notices' && (
          <div className="space-y-6">
            <div className="no-print apple-glass-card p-6 rounded-2xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <IconFileCertificate className="w-4 h-4 text-sky-500" />
                  <span>Circular Configuration &amp; Bilingual Editor</span>
                </h3>
                <div className="flex items-center gap-2">
                  <a
                    href={getWhatsAppCircularNotice(
                      englishTitle,
                      circularRefNumber,
                      circularDate,
                      englishBody,
                      urduBody,
                      schoolName
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn-emerald px-3.5 py-1.5 text-xs"
                  >
                    <IconBrandWhatsapp className="w-4 h-4" />
                    <span>WhatsApp Broadcast</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="apple-btn-primary px-3.5 py-1.5 text-xs"
                  >
                    <IconPrinter className="w-4 h-4" />
                    <span>Print A4 Circular</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Notice Template
                  </label>
                  <select
                    value={circularType}
                    onChange={(e) => handleSelectTemplate(e.target.value as NoticeTemplateId)}
                    className="apple-input w-full p-2.5 text-xs"
                  >
                    <option value="ptm">Parent-Teacher Meeting (PTM)</option>
                    <option value="exam_reg">FBISE Exam Registration Deadline</option>
                    <option value="vacation">Seasonal Vacations Notice</option>
                    <option value="fee">Tuition Fee Clearance Notice</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Reference Number
                  </label>
                  <input
                    type="text"
                    value={circularRefNumber}
                    onChange={(e) => setCircularRefNumber(e.target.value)}
                    className="apple-input w-full p-2.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Notice Date
                  </label>
                  <input
                    type="text"
                    value={circularDate}
                    onChange={(e) => setCircularDate(e.target.value)}
                    className="apple-input w-full p-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 block mb-1">
                    Custom AI Topic (Optional)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="e.g. Science Fair"
                      value={customSubjectTopic}
                      onChange={(e) => setCustomSubjectTopic(e.target.value)}
                      className="apple-input flex-1 p-2 text-xs"
                    />
                    <button
                      type="button"
                      disabled={isDraftingAI}
                      onClick={handleAIDraftCircular}
                      className="apple-btn-brand px-3 py-2 text-xs shrink-0"
                      title="Generate bilingual circular with AI"
                    >
                      <IconSparkles className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                    English Circular Body (Editable)
                  </label>
                  <textarea
                    rows={3}
                    value={englishBody}
                    onChange={(e) => setEnglishBody(e.target.value)}
                    className="apple-input w-full text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-1">
                    Urdu Circular Body (Editable)
                  </label>
                  <textarea
                    rows={3}
                    dir="rtl"
                    value={urduBody}
                    onChange={(e) => setUrduBody(e.target.value)}
                    className="apple-input w-full text-xs font-urdu text-right"
                  />
                </div>
              </div>
            </div>

            {/* PRINTABLE BILINGUAL LETTERHEAD */}
            <div className="printable-document bg-white text-black p-8 md:p-12 rounded-2xl shadow-2xl space-y-6 border border-gray-200 font-serif">
              <div className="border-b-2 border-emerald-800 pb-4 text-center space-y-1">
                <div className="text-xs uppercase tracking-widest font-sans font-bold text-gray-600">
                  Affiliated with Federal Board of Intermediate &amp; Secondary Education (FBISE)
                </div>
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-emerald-900">
                  {schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
                </h2>
                <div className="flex justify-between items-center text-xs font-sans font-bold pt-4 text-gray-800">
                  <div>Ref: <span className="font-mono">{circularRefNumber}</span></div>
                  <div>Dated: <span className="font-mono">{circularDate}</span></div>
                </div>
              </div>

              <div className="text-center py-2.5 px-4 bg-gray-100 rounded border border-gray-300 font-sans">
                <span className="font-bold text-sm uppercase text-gray-900">{englishTitle}</span>
                <div className="text-xs font-urdu text-emerald-800 font-bold mt-1" dir="rtl">
                  {urduTitle}
                </div>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-gray-900">
                <p><strong>Respected Parents / Guardians,</strong></p>
                <p>{englishBody}</p>
                {agendaItems.length > 0 && (
                  <div className="bg-emerald-50 p-3 rounded border border-emerald-200">
                    <div className="font-bold text-emerald-900 mb-1">Key Directives:</div>
                    <ul className="list-disc list-inside space-y-0.5 text-gray-800">
                      {agendaItems.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="space-y-2 text-xs leading-loose text-gray-900 font-urdu text-right border-t border-gray-300 pt-4" dir="rtl">
                <p><strong>محترم والدین / سرپرست صاحبان!</strong></p>
                <p>{urduBody}</p>
              </div>

              <div className="pt-8 flex justify-between items-end text-xs font-sans">
                <div className="text-gray-500 italic">
                  Copy forwarded to: Vice Principal, Academic Coordinator, Campus Notice Board.
                </div>
                <div className="text-center">
                  <div className="w-36 border-b border-black mb-1" />
                  <div className="font-bold text-gray-900">PRINCIPAL</div>
                  <div className="text-gray-600 text-[11px]">{schoolName}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: LIVE ACADEMIC RISK RADAR */}
        {activeTab === 'risk_radar' && (
          <div className="apple-glass-card p-6 rounded-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <IconAlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Live Student Early Warning Radar</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Automatically flags students from the unified campus roster with &lt;75% attendance, &lt;55% academic average, or pending fee arrears.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/20 text-xs font-semibold font-mono">
                {atRiskStudents.length} Students Flagged
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-white/60 font-semibold uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Student</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Risk Signals</th>
                    <th className="p-3 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                  {atRiskStudents.map(({ student, reasons }) => (
                    <tr key={student.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.03]">
                      <td className="p-3 font-mono text-sky-700 dark:text-sky-300 font-bold">{student.rollNo}</td>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{student.name}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{student.classId}</td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-1.5">
                          {reasons.map((r, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 text-[11px] font-medium"
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              localStorage.setItem('nova_focus_student_id', student.id);
                              localStorage.setItem('nova_focus_class_id', student.classId);
                              homeDispatch({ field: 'activeWorkspace', value: 'report_card' });
                            }}
                            className="apple-glass-pill px-2.5 py-1 text-[11px] font-semibold"
                          >
                            View DMC
                          </button>
                          <button
                            type="button"
                            onClick={() => homeDispatch({ field: 'activeWorkspace', value: 'attendance' })}
                            className="apple-glass-pill px-2.5 py-1 text-[11px] font-semibold"
                          >
                            Attendance
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: OFFLINE LAB DEPLOYMENT */}
        {activeTab === 'lab_deploy' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <IconUsb className="w-4 h-4 text-emerald-500" />
                <span>Computer Lab Mass Deployment (Zero Internet)</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-white/60 leading-relaxed">
                Nova Edu runs completely offline on school computer lab PCs or via a single local LAN host using Ollama.
              </p>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl apple-glass-subtle space-y-1">
                  <div className="font-semibold text-emerald-700 dark:text-emerald-400">Step 1: Portable Bundle Preparation</div>
                  <p className="text-slate-600 dark:text-white/70">
                    Run <code className="bg-slate-200 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[11px]">setup_portable.bat</code> to bundle Node.js and Ollama models into <code className="bg-slate-200 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[11px]">tools/</code>.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl apple-glass-subtle space-y-1">
                  <div className="font-semibold text-sky-700 dark:text-sky-400">Step 2: Lab PC Execution</div>
                  <p className="text-slate-600 dark:text-white/70">
                    Launch <code className="bg-slate-200 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[11px]">usb_run.bat</code> (Windows) or <code className="bg-slate-200 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[11px]">./launch_nova.sh</code> (Linux) to open at <code className="bg-slate-200 dark:bg-black/40 px-1.5 py-0.5 rounded font-mono text-[11px]">http://localhost:3000</code>.
                  </p>
                </div>
              </div>
            </div>

            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <IconCpu className="w-4 h-4 text-sky-500" />
                <span>Recommended Local AI Models</span>
              </h3>

              <div className="space-y-3 text-xs">
                {[
                  { name: 'Llama 3.2 (3B) / Phi-3 (3.8B)', desc: 'Standard lab PCs with 4–8GB RAM', tag: 'Ultra Light', tone: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
                  { name: 'Mistral 7B / Llama 3.1 (8B)', desc: 'High precision for math derivations & science SLOs', tag: 'Balanced', tone: 'bg-sky-500/15 text-sky-700 dark:text-sky-300' },
                  { name: 'Qwen 2.5 (7B)', desc: 'Strong bilingual English & Urdu Nastaliq support', tag: 'Bilingual', tone: 'bg-purple-500/15 text-purple-700 dark:text-purple-300' },
                ].map((m) => (
                  <div key={m.name} className="p-3 rounded-xl apple-glass-subtle flex items-center justify-between gap-2">
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{m.name}</div>
                      <div className="text-slate-500 dark:text-white/50 text-[11px]">{m.desc}</div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold ${m.tone}`}>
                      {m.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
