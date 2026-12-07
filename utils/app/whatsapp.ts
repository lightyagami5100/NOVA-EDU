/**
 * 1-Click WhatsApp Parent Gateway
 * Formats official bilingual notifications (English + Urdu) and returns direct WhatsApp Web / Mobile dispatch URLs.
 */

export const generateWhatsAppUrl = (phone: string = '', message: string): string => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  if (cleanPhone) {
    return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
};

export const getWhatsAppAttendanceAlert = (
  studentName: string,
  rollNo: string,
  className: string,
  date: string,
  status: string,
  schoolName: string = 'Army Public School and College Pothwar',
  parentPhone: string = '',
  bilingual: boolean = true
): string => {
  const statusLabel = status === 'A' ? 'ABSENT' : status === 'L' ? 'ON SANCTIONED LEAVE' : 'LATE';
  const urduStatus = status === 'A' ? 'غیر حاضر' : status === 'L' ? 'رخصت' : 'تاخیر سے آمد';
  const urduSection = bilingual
    ? `\n\nاردو اطلاع:\nمحترم والدین، آپ کا بچہ/بچی *${studentName}* (رول نمبر: ${rollNo}) مورخہ ${date} کو اسکول میں *${urduStatus}* رہا۔ فیڈرل بورڈ کے قواعد کے مطابق سالانہ امتحان کے لیے کم از کم 75 فیصد حاضری لازمی ہے۔`
    : '';

  const msg = `🏛️ *${schoolName.toUpperCase()}*
📋 *DAILY STUDENT ATTENDANCE NOTIFICATION*

Respected Parent / Guardian,

This is to inform you that your child:
• *Student Name:* ${studentName}
• *Roll Number:* ${rollNo}
• *Class & Section:* ${className}
• *Date:* ${date}
• *Status Today:* *${statusLabel}*

⚠️ *FBISE Regulation Note:* Under Federal Board Rule 14-B, a minimum of 75% attendance is mandatory to appear in Annual Board Examinations.

Kindly verify the reason for absence. For official inquiries, please contact the Principal Office.${urduSection}

_Automated Campus Dispatch via Nova Edu_`;

  return generateWhatsAppUrl(parentPhone, msg);
};

export const getWhatsAppBoardWarning = (
  studentName: string,
  rollNo: string,
  className: string,
  attendancePct: number,
  remedyDays: number,
  schoolName: string = 'Army Public School and College Pothwar',
  parentPhone: string = '',
  bilingual: boolean = true
): string => {
  const urduSection = bilingual
    ? `\n\nاہم اردو انتباہ:\nمحترم والدین، *${studentName}* (رول نمبر: ${rollNo}) کی مجموعی حاضری کم ہو کر *${attendancePct}%* رہ گئی ہے، جو فیڈرل بورڈ کی لازمی حد *75%* سے کم ہے۔ رول نمبر سلپ کے اجرا کے لیے آئندہ *${remedyDays}* روز مسلسل حاضری ضروری ہے۔`
    : '';

  const msg = `🚨 *URGENT: OFFICIAL FBISE BOARD ELIGIBILITY WARNING*
🏛️ *${schoolName.toUpperCase()}*

Respected Parent of *${studentName}* (Roll: ${rollNo}, Class ${className}),

Assalam-o-Alaikum,

Your child's cumulative attendance has dropped to *${attendancePct}%*, which is below the mandatory *75.0% statutory threshold* of the Federal Board of Intermediate & Secondary Education (FBISE), Islamabad.

⛔ *Imminent Consequence:* Under Board Rule 14-B, students below 75% attendance are *disqualified from receiving Board Roll Number Slips* and cannot sit for the 2026 Annual Board Exam.

🎯 *Remedial Action Required:*
The student must attend the next *${remedyDays} consecutive school days* without any absence to restore exam eligibility.

Kindly sign and return the official warning undertaking slip issued to the student.${urduSection}

_Office of the Controller of Examinations_`;

  return generateWhatsAppUrl(parentPhone, msg);
};

export const getWhatsAppDMCReportCard = (
  studentName: string,
  rollNo: string,
  className: string,
  totalMarks: number,
  maxMarks: number,
  percentage: number,
  grade: string,
  gpa: number,
  schoolName: string = 'Army Public School and College Pothwar',
  parentPhone: string = '',
  bilingual: boolean = true
): string => {
  const urduSection = bilingual
    ? `\n\nاردو خلاصہ:\n*${studentName}* (رول نمبر: ${rollNo}) نے امتحان میں *${totalMarks}/${maxMarks}* نمبر (${percentage}%، گریڈ *${grade}*، GPA *${gpa.toFixed(2)}*) حاصل کیے ہیں۔ تفصیلی مارکس شیٹ کے لیے اسکول سے رابطہ کریں۔`
    : '';

  const msg = `🎓 *OFFICIAL TERMINAL EXAMINATION RESULT*
🏛️ *${schoolName.toUpperCase()}*

Dear Parent / Guardian,

We are pleased to share the academic report card for:
• *Student:* ${studentName}
• *Roll No:* ${rollNo}
• *Class:* ${className}

📊 *Performance Summary:*
• *Total Marks:* ${totalMarks} / ${maxMarks}
• *Percentage:* ${percentage}%
• *FBISE Grade:* *${grade}*
• *Grade Point Average (GPA):* *${gpa.toFixed(2)} / 5.00*

🎉 _For detailed subject breakdown and parent-teacher meeting schedule, please review the printed Detailed Marks Certificate (DMC)._${urduSection}

_Campus Academic Directorate_`;

  return generateWhatsAppUrl(parentPhone, msg);
};

export const getWhatsAppFeeReminder = (
  studentName: string,
  rollNo: string,
  className: string,
  dueAmount: number,
  monthLabel: string,
  schoolName: string = 'Army Public School and College Pothwar',
  parentPhone: string = '',
  bilingual: boolean = true
): string => {
  const urduSection = bilingual
    ? `\n\nاردو اطلاع:\nمحترم والدین، *${studentName}* (رول نمبر: ${rollNo}) کی ماہ *${monthLabel}* کی واجب الادا فیس مبلغ *Rs. ${dueAmount.toLocaleString()}* ہے۔ براہِ کرم مقررہ تاریخ سے قبل فیس جمع کروائیں۔`
    : '';

  const msg = `💳 *CAMPUS FEE CHALLAN & REMINDER*
🏛️ *${schoolName.toUpperCase()}*

Respected Parent / Guardian,

This is a polite reminder regarding the tuition challan for:
• *Student:* ${studentName}
• *Roll No:* ${rollNo}
• *Class:* ${className}
• *Billing Period:* ${monthLabel}
• *Outstanding Amount:* *PKR ${dueAmount.toLocaleString()}*

Kindly clear the challan at the Campus Accounts Office before the due date to avoid late fee surcharge.${urduSection}

_Accounts & Treasury Directorate_`;

  return generateWhatsAppUrl(parentPhone, msg);
};

export const getWhatsAppCircularNotice = (
  title: string,
  refNo: string,
  dateStr: string,
  englishBody: string,
  urduBody: string,
  schoolName: string = 'Army Public School and College Pothwar',
  phone: string = ''
): string => {
  const msg = `📢 *OFFICIAL CAMPUS CIRCULAR*
🏛️ *${schoolName.toUpperCase()}*
• *Ref:* ${refNo} | *Date:* ${dateStr}
• *Subject:* *${title}*

${englishBody}

---
*اردو اعلامیہ:*
${urduBody}

_Principal Office Dispatch_`;

  return generateWhatsAppUrl(phone, msg);
};
