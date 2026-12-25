/* ==========================================================================
   Real data sourced from https://www.t6udms.ac.th/
   Interactive UI logic (TH / EN, Tabs, News Filter, Unified Detail Viewer)
   ========================================================================== */

document.documentElement.classList.add('js');

const STORAGE_LANG_KEY = 't6udms-lang';
const STORAGE_FEEDBACK_KEY = 't6udms-feedback-tickets';
const HTML_I18N_KEYS = new Set(['heroTitle', 'aboutTitle']);

const I18N = {
  th: {
    brandShort: 'มัธยมเทศบาล ๖ นครอุดรธานี',
    navAbout: 'เกี่ยวกับ',
    navPrograms: 'หลักสูตร',
    navNews: 'ข่าวสาร',
    navPeople: 'บุคลากร',
    navContact: 'ติดต่อ',
    navGrades: 'เช็คเกรด',
    heroBadge: 'ครบรอบ 50 ปี · พ.ศ. 2519 – 2569',
    heroTitle: 'โรงเรียนมัธยมเทศบาล ๖<br />นครอุดรธานี',
    heroTitleInline: 'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
    heroAffiliation: 'สำนักการศึกษา เทศบาลนครอุดรธานี · T6UDMS Education for the Future',
    heroVision: 'โรงเรียนแห่งการเรียนรู้ตลอดชีวิต ตามหลักปรัชญาของเศรษฐกิจพอเพียง สู่โลกอนาคตอย่างมีความสุข',
    heroCtaPrimary: 'ดูหลักสูตรที่เปิดสอน',
    heroCtaSecondary: 'รับสมัครนักเรียนออนไลน์',
    metaFoundedLabel: 'ก่อตั้ง',
    metaFoundedVal: '1 มิ.ย. 2519',
    metaLevelsLabel: 'ระดับชั้น',
    metaLevelsVal: 'ม.1 – ม.6',
    metaAreaLabel: 'พื้นที่',
    metaAreaVal: '39 ไร่ 3 งาน 20 ตร.ว.',
    heroMotto: 'เรียนดี สามัคคี มีวินัย',
    heroIdentity: 'ชาวอินทนิล · สีประจำโรงเรียน ม่วง-ขาว',
    aboutKicker: 'เกี่ยวกับโรงเรียน',
    aboutTitle: 'ครูสร้างนวัตกรรม<br />ผู้เรียนสร้างอนาคต',
    aboutHistory:
      'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ก่อตั้งเมื่อวันที่ 1 มิถุนายน พ.ศ. 2519 ในชื่อเดิม “โรงเรียนเทศบาล ๖ ไลออนส์อุทิศ” ด้วยความร่วมมือกับสโมสรไลออนส์ ก่อนขยายการเปิดสอนสู่ระดับมัธยมศึกษา และเปลี่ยนชื่อเป็นโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี เมื่อวันที่ 14 ธันวาคม พ.ศ. 2554',
    visionQuoteTh:
      '“โรงเรียนแห่งการเรียนรู้ตลอดชีวิต ตามหลักปรัชญาของเศรษฐกิจพอเพียง สู่โลกอนาคตอย่างมีความสุข”',
    readHistory: 'อ่านประวัติและอาคารสถานที่',
    schoolSong: 'เพลงโรงเรียน',
    missionTitle: 'พันธกิจ 6 ประการ',
    programsKicker: 'หลักสูตรที่เปิดสอน',
    programsTitle: 'แผนการเรียน ม.1 – ม.6',
    tabLower: 'ม.ต้น (ม.1–ม.3)',
    tabUpper: 'ม.ปลาย (ม.4–ม.6)',
    downloadCurriculum: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
    newsKicker: 'อัปเดตล่าสุด · ปีการศึกษา 2569',
    newsTitle: 'ข่าวสารและกิจกรรม',
    filterAll: 'ทั้งหมด',
    filterAnnouncement: 'ประกาศ',
    filterActivity: 'กิจกรรม',
    filterNewsletter: 'จดหมายข่าว',
    newsEmpty: 'ไม่พบข่าวสารในหมวดหมู่นี้',
    viewAllNews: 'ดูข่าวประชาสัมพันธ์ทั้งหมด',
    viewAllGallery: 'ภาพกิจกรรมทั้งหมด',
    peopleKicker: 'ผู้บริหารและบุคลากร',
    peopleTitle: 'คณะผู้บริหารสถานศึกษา',
    viewExecutives: 'ดูทำเนียบผู้บริหาร',
    deptTitle: 'กลุ่มสาระการเรียนรู้',
    deptSubtitle: '8 กลุ่มสาระฯ และกลุ่มกิจกรรมพัฒนาผู้เรียน',
    contactKicker: 'ติดต่อโรงเรียน',
    contactTitle: 'ช่องทางการติดต่อ',
    addressLabel: 'ที่อยู่',
    addressValue: '237/4 ถนนอุดรดุษฎี ตำบลหมากแข้ง อำเภอเมืองอุดรธานี จังหวัดอุดรธานี 41000',
    phoneLabel: 'โทรศัพท์',
    fbPage: 'เพจประชาสัมพันธ์โรงเรียน',
    openMaps: 'เปิดแผนที่นำทาง',
    complainLink: 'รับเรื่องร้องเรียน',
    footerAffiliation: 'สำนักการศึกษา เทศบาลนครอุดรธานี · 237/4 ถนนอุดรดุษฎี อ.เมือง จ.อุดรธานี',
    footerMenu1: 'โรงเรียน',
    footerMenu2: 'บริการออนไลน์',
    footerMenu3: 'เพิ่มเติม',
    quickGrades: 'เช็คเกรดออนไลน์',
    quickAdmission: 'รับสมัครนักเรียน',
    quickDocs: 'ดาวน์โหลดเอกสาร',
    linkHistory: 'ประวัติโรงเรียน',
    linkBuilding: 'อาคารสถานที่',
    linkBoard: 'คณะกรรมการสถานศึกษา',
    linkStudentCouncil: 'คณะกรรมการนักเรียน',
    linkAlumni: 'รายชื่อศิษย์เก่า',
    linkWorkTeacher: 'ผลงานอาจารย์',
    linkWorkStudent: 'ผลงานนักเรียน',
    linkOriginalSite: 'วิสัยทัศน์และปรัชญา',
    footerCopy: 'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี · สำนักการศึกษา เทศบาลนครอุดรธานี',
    footerStats: 'อัปเดตล่าสุด 04/12/2569 · ศูนย์ข้อมูลโรงเรียนครบจบในเว็บเดียว',
    modalKicker: 'ประวัติและสถานที่',
    modalTitle: 'กว่า 50 ปี แห่งการสร้างอนาคต',
    campusTitle: 'อาคารและสถานที่สำคัญ',
    detailPrev: 'ก่อนหน้า',
    detailNext: 'ถัดไป',
    detailCopy: 'คัดลอกลิงก์',
    detailCopied: 'คัดลอกลิงก์แล้ว',
    detailCopyFailed: 'ไม่สามารถคัดลอกลิงก์ได้',
    detailHighlightsTitle: 'ประเด็นสำคัญ',
    detailOpenSource: 'ดูแหล่งข้อมูลต้นฉบับ',
    detailOpenPortal: 'เปิดระบบภายนอก',
    detailViewLabel: 'ดูรายละเอียด',
    fbFormTitle: 'ส่งเรื่องร้องเรียน / ข้อเสนอแนะ',
    fbFormNote: 'ข้อมูลจะถูกบันทึกเป็นหมายเลขรายการบนอุปกรณ์นี้ (ใช้งานครบในเว็บเดียว)',
    fbCatLabel: 'ประเภทเรื่อง',
    fbCats: [
      { value: 'suggestion', label: 'ข้อเสนอแนะทั่วไป' },
      { value: 'academic', label: 'การเรียนการสอน / หลักสูตร' },
      { value: 'facility', label: 'อาคารสถานที่ / สภาพแวดล้อม' },
      { value: 'online', label: 'บริการและระบบออนไลน์' },
      { value: 'complaint', label: 'ร้องเรียน / แจ้งปัญหา' },
    ],
    fbTopicLabel: 'หัวข้อเรื่อง',
    fbTopicPlaceholder: 'เช่น เสนอปรับปรุงพื้นที่อ่านหนังสือ',
    fbMsgLabel: 'รายละเอียด',
    fbMsgPlaceholder: 'ระบุรายละเอียดเพื่อให้โรงเรียนนำไปพิจารณาได้อย่างครบถ้วน',
    fbContactLabel: 'ช่องทางติดต่อกลับ (ไม่บังคับ)',
    fbContactPlaceholder: 'ชื่อ / เบอร์โทร / อีเมล',
    fbSubmit: 'ส่งเรื่อง',
    fbErrorRequired: 'กรุณากรอกหัวข้อและรายละเอียดให้ครบถ้วน',
    fbSuccessTitle: 'บันทึกเรื่องเรียบร้อยแล้ว',
    fbSuccessTicket: 'หมายเลขรายการอ้างอิง',
    fbSuccessNote: 'ระบบบันทึกไว้ในเบราว์เซอร์ของคุณแล้ว สำหรับการติดต่อเร่งด่วนโทร 042 223 565',
    fbSendAnother: 'ส่งเรื่องเพิ่มเติม',
    fbRecentTitle: 'รายการที่บันทึกไว้บนอุปกรณ์นี้',
    fbClearAll: 'ล้างประวัติ',
  },
  en: {
    brandShort: 'Mathayom Tessaban 6 Nakhon Udon Thani School',
    navAbout: 'About',
    navPrograms: 'Programs',
    navNews: 'News',
    navPeople: 'People',
    navContact: 'Contact',
    navGrades: 'Grades',
    heroBadge: '50th Anniversary · 1976 – 2026',
    heroTitle: 'Mathayom Tessaban 6<br />Nakhon Udon Thani School',
    heroTitleInline: 'Mathayom Tessaban 6 Nakhon Udon Thani School',
    heroAffiliation: 'Education Bureau, Udon Thani City Municipality · T6UDMS Education for the Future',
    heroVision:
      'The School of life long learning contentedly according to the philosophy of sufficiency economy to the modern world.',
    heroCtaPrimary: 'Explore Programs',
    heroCtaSecondary: 'Online Admissions',
    metaFoundedLabel: 'Founded',
    metaFoundedVal: '1 Jun 1976',
    metaLevelsLabel: 'Levels',
    metaLevelsVal: 'M.1 – M.6',
    metaAreaLabel: 'Campus',
    metaAreaVal: '39 Rai 3 Ngan 20 sq.wah (~6.4 ha / 15.7 acres)',
    heroMotto: 'Academic Excellence · Unity · Discipline',
    heroIdentity: 'Purple & White · Inthanin Community',
    aboutKicker: 'About T6UDMS',
    aboutTitle: 'Teachers Innovate,<br />Students Shape the Future',
    aboutHistory:
      'Founded on 1 June 1976 (B.E. 2519) as Tessaban 6 Lions Uthit School in partnership with the Lions Club, the school later expanded into full secondary education (Grades 7–12) and was renamed Mathayom Tessaban 6 Nakhon Udon Thani School on 14 December 2011.',
    visionQuoteTh:
      '“The School of life long learning contentedly according to the philosophy of sufficiency economy to the modern world.”',
    readHistory: 'View History & Campus',
    schoolSong: 'School March',
    missionTitle: 'Six Core Missions',
    programsKicker: 'Academic Programs',
    programsTitle: 'Study Plans (M.1 – M.6)',
    tabLower: 'Lower Sec (M.1–M.3)',
    tabUpper: 'Upper Sec (M.4–M.6)',
    downloadCurriculum: 'Download Curriculum Details (PDF)',
    newsKicker: 'Latest Updates · AY 2026',
    newsTitle: 'News & Activities',
    filterAll: 'All',
    filterAnnouncement: 'Announcements',
    filterActivity: 'Activities',
    filterNewsletter: 'Newsletter',
    newsEmpty: 'No items found in this category.',
    viewAllNews: 'View all announcements',
    viewAllGallery: 'View photo gallery',
    peopleKicker: 'Leadership & Staff',
    peopleTitle: 'School Executives',
    viewExecutives: 'View executive directory',
    deptTitle: 'Academic Departments',
    deptSubtitle: '8 Learning Areas & Student Development',
    contactKicker: 'Contact',
    contactTitle: 'Get in Touch',
    addressLabel: 'Address',
    addressValue: '237/4 Udon Dutsadi Rd, Mak Khaeng, Mueang Udon Thani, Udon Thani 41000',
    phoneLabel: 'Phone',
    fbPage: 'Official PR Page',
    openMaps: 'Open in Google Maps',
    complainLink: 'Submit Feedback',
    footerAffiliation: 'Education Bureau, Udon Thani City Municipality · 237/4 Udon Dutsadi Rd, Udon Thani',
    footerMenu1: 'School',
    footerMenu2: 'Online Services',
    footerMenu3: 'More',
    quickGrades: 'Student Grade Portal',
    quickAdmission: 'Online Admissions',
    quickDocs: 'Documents',
    linkHistory: 'School History',
    linkBuilding: 'Buildings & Facilities',
    linkBoard: 'School Board',
    linkStudentCouncil: 'Student Committee',
    linkAlumni: 'Alumni Directory',
    linkWorkTeacher: 'Teacher Works',
    linkWorkStudent: 'Student Works',
    linkOriginalSite: 'Vision & Philosophy',
    footerCopy: 'Mathayom Tessaban 6 Nakhon Udon Thani School · Education Bureau, Udon Thani City Municipality',
    footerStats: 'Updated 4 Dec 2026 · Complete self-contained school portal',
    modalKicker: 'Heritage & Campus',
    modalTitle: '50 Years of Learning & Growth',
    campusTitle: 'Buildings & Key Facilities',
    detailPrev: 'Previous',
    detailNext: 'Next',
    detailCopy: 'Copy link',
    detailCopied: 'Link copied',
    detailCopyFailed: 'Unable to copy link',
    detailHighlightsTitle: 'Key Highlights',
    detailOpenSource: 'View original source',
    detailOpenPortal: 'Open external portal',
    detailViewLabel: 'View details',
    fbFormTitle: 'Submit Feedback / Complaint',
    fbFormNote: 'Saved locally with a reference ticket ID on this device.',
    fbCatLabel: 'Category',
    fbCats: [
      { value: 'suggestion', label: 'General suggestion' },
      { value: 'academic', label: 'Academics / Curriculum' },
      { value: 'facility', label: 'Campus & facilities' },
      { value: 'online', label: 'Online services' },
      { value: 'complaint', label: 'Complaint / Issue report' },
    ],
    fbTopicLabel: 'Subject',
    fbTopicPlaceholder: 'e.g., Reading area improvement idea',
    fbMsgLabel: 'Details',
    fbMsgPlaceholder: 'Share enough detail for the school to review.',
    fbContactLabel: 'Reply contact (optional)',
    fbContactPlaceholder: 'Name / Phone / Email',
    fbSubmit: 'Submit',
    fbErrorRequired: 'Please enter both a subject and details.',
    fbSuccessTitle: 'Submission saved',
    fbSuccessTicket: 'Reference ticket ID',
    fbSuccessNote: 'Stored in this browser. For urgent matters, please call 042 223 565.',
    fbSendAnother: 'Submit another',
    fbRecentTitle: 'Recent submissions on this device',
    fbClearAll: 'Clear history',
  },
};

const DOC_META = {
  th: {
    title: 'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี — T6UDMS',
    description:
      'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี (T6UDMS) สำนักการศึกษา เทศบาลนครอุดรธานี โรงเรียนแห่งการเรียนรู้ตลอดชีวิต ตามหลักปรัชญาของเศรษฐกิจพอเพียง',
    brandAria: 'หน้าหลัก T6UDMS',
    headerCrestAlt: 'ตราโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
    heroCrestAlt: 'ตราสัญลักษณ์โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
    navAria: 'เมนูหลัก',
    langSwitchAria: 'เลือกภาษา',
    menuOpenAria: 'เปิดเมนู',
    menuCloseAria: 'ปิดเมนู',
    quickStripAria: 'ทางลัดสำคัญ',
    programsTablistAria: 'เลือกระดับชั้น',
    newsFilterAria: 'หมวดหมู่ข่าวสาร',
    mapTitle: 'แผนที่โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
    detailCloseAria: 'ปิดหน้ารายละเอียด',
    itaLabel: 'ITA 2568',
    skipLink: 'ข้ามไปยังเนื้อหาหลัก',
  },
  en: {
    title: 'Mathayom Tessaban 6 Nakhon Udon Thani School — T6UDMS',
    description:
      'Mathayom Tessaban 6 Nakhon Udon Thani School (T6UDMS), Education Bureau, Udon Thani City Municipality. A school of lifelong learning under the Sufficiency Economy Philosophy.',
    brandAria: 'T6UDMS Home',
    headerCrestAlt: 'Emblem of Mathayom Tessaban 6 Nakhon Udon Thani School',
    heroCrestAlt: 'School emblem of Mathayom Tessaban 6 Nakhon Udon Thani School',
    navAria: 'Main navigation',
    langSwitchAria: 'Language switcher',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    quickStripAria: 'Quick links',
    programsTablistAria: 'Select education level',
    newsFilterAria: 'News categories',
    mapTitle: 'Map of Mathayom Tessaban 6 Nakhon Udon Thani School',
    detailCloseAria: 'Close details panel',
    itaLabel: 'ITA 2025',
    skipLink: 'Skip to main content',
  },
};

const CATEGORY_LABELS = {
  th: {
    news: 'ข่าวสารและกิจกรรม',
    program: 'หลักสูตรการเรียน',
    mission: 'พันธกิจสถานศึกษา',
    exec: 'คณะผู้บริหาร',
    dept: 'กลุ่มสาระการเรียนรู้',
    portal: 'บริการและพอร์ทัล',
    info: 'ข้อมูลโรงเรียน',
    campus: 'อาคารสถานที่',
  },
  en: {
    news: 'News & Activities',
    program: 'Academic Programs',
    mission: 'School Missions',
    exec: 'School Executives',
    dept: 'Academic Departments',
    portal: 'Online Services',
    info: 'School Information',
    campus: 'Campus Facilities',
  },
};

const QUICK_LINKS = [
  {
    id: 'portal:grades',
    th: 'เช็คเกรดออนไลน์',
    en: 'Grade Check',
    subTh: 'ตรวจผลการเรียน',
    subEn: 'Student portal',
    url: 'https://udn6.aimedia.co.th/',
  },
  {
    id: 'portal:admission',
    th: 'รับสมัครนักเรียน',
    en: 'Admissions',
    subTh: 'สมัครออนไลน์',
    subEn: 'Online registration',
    url: 'http://www.register.in.th/index.php?school_id=41144371',
  },
  {
    id: 'portal:handbook',
    th: 'คู่มือนักเรียน 2568',
    en: 'Handbook 2025',
    subTh: 'ไฟล์ PDF / E-Book',
    subEn: 'Student PDF guide',
    url: 'https://drive.google.com/file/d/11Pwj9fji1RM0hg4wwhIfdOATdsvPzWeR/view?usp=sharing',
  },
  {
    id: 'portal:docs',
    th: 'ดาวน์โหลดเอกสาร',
    en: 'Documents',
    subTh: 'แบบฟอร์มและเอกสาร',
    subEn: 'Forms & documents',
    url: 'https://www.t6udms.ac.th/documentschool',
  },
  {
    id: 'portal:ita',
    th: 'ITA โปร่งใส',
    en: 'ITA 2025',
    subTh: 'ความโปร่งใส 2568',
    subEn: 'Integrity portal',
    url: 'https://www.t6udms.ac.th/oit_2568',
  },
  {
    id: 'portal:studentworks',
    th: 'ผลงานนักเรียน',
    en: 'Student Works',
    subTh: 'ผลงานและรางวัล',
    subEn: 'Achievements',
    url: 'https://www.t6udms.ac.th/workstudent',
  },
];

const MISSIONS = [
  {
    th: 'พัฒนาคุณภาพผู้เรียนให้มีความรู้ ทักษะ สมรรถนะ สู่ความเป็นเลิศตามอัจฉริยภาพของแต่ละบุคคล',
    en: 'Develop student knowledge, skills, and competencies toward excellence matching individual potential.',
  },
  {
    th: 'พัฒนาคุณภาพผู้เรียนให้มีคุณลักษณะอันพึงประสงค์และดำรงตนตามหลักปรัชญาของเศรษฐกิจพอเพียง รักษ์สิ่งแวดล้อม',
    en: 'Cultivate desirable character, sufficiency economy living, and environmental stewardship.',
  },
  {
    th: 'พัฒนาสื่อ นวัตกรรม และนำเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) ทางการศึกษามาพัฒนาคุณภาพผู้เรียน',
    en: 'Advance educational media, innovation, and ICT integration to elevate learning quality.',
  },
  {
    th: 'พัฒนาครูและบุคลากรทางการศึกษา ให้มีทักษะ ความรู้ด้านเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
    en: 'Equip teachers and educational staff with strong ICT knowledge and digital skills.',
  },
  {
    th: 'ส่งเสริมให้ครูและบุคลากรทางการศึกษามีมาตรฐานวิชาชีพที่สูงขึ้น',
    en: 'Support continuous growth toward higher professional teaching standards.',
  },
  {
    th: 'พัฒนาระบบฐานข้อมูล (Big Data) การบริหารจัดการสถานศึกษาให้มีประสิทธิภาพตามหลักธรรมาภิบาล',
    en: 'Strengthen Big Data systems for transparent, efficient school governance.',
  },
];

const PROGRAMS = {
  lower: [
    {
      key: 'ISMEP',
      code: 'ISMEP',
      th: 'ห้องเรียนพิเศษวิทย์–คณิต–อังกฤษเข้มข้น',
      en: 'Intensive Science Mathematic English Program',
      descTh: 'เสริมสร้างศักยภาพด้านวิทยาศาสตร์ คณิตศาสตร์ และภาษาอังกฤษเชิงลึก',
      descEn: 'Deepened coursework across science, mathematics, and English.',
    },
    {
      key: 'IEP',
      code: 'IEP',
      th: 'ห้องเรียนพิเศษภาษาอังกฤษเข้มข้น',
      en: 'Intensive English Program',
      descTh: 'เน้นทักษะการสื่อสารภาษาอังกฤษเพื่อการเรียนรู้ในระดับสากล',
      descEn: 'Focused English communication for global readiness.',
    },
    {
      key: 'SMP',
      code: 'SMP',
      th: 'ห้องเรียนวิทยาศาสตร์และคณิตศาสตร์',
      en: 'Science Mathematic Program',
      descTh: 'ปูพื้นฐานการคิดวิเคราะห์ กระบวนการทางวิทยาศาสตร์ และคณิตศาสตร์',
      descEn: 'Strong foundation in analytical thinking, science, and math.',
    },
    {
      key: 'SEP',
      code: 'SEP / FEP',
      th: 'ห้องเรียนความเป็นเลิศด้านกีฬา / ฟุตบอล',
      en: 'Sport / Football Excellence Program',
      descTh: 'พัฒนาทักษะกีฬาและฟุตบอลสู่ความเป็นเลิศควบคู่กับการเรียนรู้ตามหลักสูตร',
      descEn: 'Athletic and football excellence integrated with full academic curriculum.',
    },
  ],
  upper: [
    {
      key: 'SMAITP',
      code: 'SMAITP',
      th: 'ห้องเรียนพิเศษวิทย์–คณิต และเทคโนโลยีปัญญาประดิษฐ์',
      en: 'Science Mathematic and AI Technology Program',
      descTh: 'ต่อยอดความรู้ด้านวิทยาศาสตร์ คณิตศาสตร์ และเทคโนโลยี AI สำหรับโลกอนาคต',
      descEn: 'Combining STEM foundations with modern artificial intelligence.',
    },
    {
      key: 'ISMEP',
      code: 'ISMEP',
      th: 'ห้องเรียนพิเศษวิทย์–คณิต–อังกฤษเข้มข้น',
      en: 'Intensive Science Mathematic English Program',
      descTh: 'เตรียมพร้อมสู่การศึกษาต่อสายวิทยาศาสตร์ สุขภาพ และวิศวกรรม',
      descEn: 'Intensive STEM and English track for university preparation.',
    },
    {
      key: 'IEP',
      code: 'IEP',
      th: 'ห้องเรียนพิเศษภาษาอังกฤษเข้มข้น',
      en: 'Intensive English Program',
      descTh: 'ยกระดับการใช้ภาษาอังกฤษเชิงวิชาการและการสื่อสารระดับนานาชาติ',
      descEn: 'Academic English mastery and international communication.',
    },
    {
      key: 'SMP',
      code: 'SMP',
      th: 'ห้องเรียนวิทยาศาสตร์และคณิตศาสตร์',
      en: 'Science Mathematic Program',
      descTh: 'เน้นกระบวนการคิดเชิงเหตุผล การทดลอง และการแก้ปัญหา',
      descEn: 'Reasoning, experimentation, and structured problem solving.',
    },
    {
      key: 'ECP',
      code: 'ECP',
      th: 'ห้องเรียนภาษาอังกฤษ–จีน',
      en: 'English Chinese Program',
      descTh: 'พัฒนาความสามารถด้านภาษาอังกฤษและภาษาจีนเพื่อโอกาสในอนาคต',
      descEn: 'Dual-language readiness in English and Chinese.',
    },
    {
      key: 'TCP',
      code: 'TCP',
      th: 'ห้องเรียนความสามารถพิเศษภาษาจีน',
      en: 'Talented Chinese Program',
      descTh: 'ส่งเสริมทักษะภาษาและวัฒนธรรมจีนอย่างเข้มข้นต่อเนื่อง',
      descEn: 'Specialized pathway for Chinese language and culture.',
    },
    {
      key: 'SEP',
      code: 'SEP / FEP',
      th: 'ห้องเรียนความเป็นเลิศด้านกีฬา / ฟุตบอล',
      en: 'Sport / Football Excellence Program',
      descTh: 'พัฒนาศักยภาพนักกีฬาและฟุตบอลเยาวชนควบคู่กับวิชาการระดับมัธยมปลาย',
      descEn: 'Competitive sports and football development alongside upper secondary study.',
    },
  ],
};

const NEWS_ITEMS = [
  {
    date: '09 ต.ค. 69',
    dateEn: '09 Oct 2026',
    cat: 'announcement',
    badgeTh: 'ประกาศ',
    badgeEn: 'Notice',
    title: 'ประชาสัมพันธ์กำหนดปิดภาคเรียนที่ 1 และเปิดภาคเรียนที่ 2 ปีการศึกษา 2569',
    url: 'https://www.t6udms.ac.th/news-detail_1762_93719',
  },
  {
    date: '05 ส.ค. 69',
    dateEn: '05 Aug 2026',
    cat: 'announcement',
    badgeTh: 'ประกาศ',
    badgeEn: 'Notice',
    title: 'ประกาศ ขอแจ้งเลื่อนกำหนดการสอบกลางภาค 1/2569 เป็นวันที่ 10, 13–14 สิงหาคม 2569',
    url: 'https://www.t6udms.ac.th/news-detail_1762_89637',
  },
  {
    date: '10 ก.ค. 69',
    dateEn: '10 Jul 2026',
    cat: 'newsletter',
    badgeTh: 'จดหมายข่าว',
    badgeEn: 'Newsletter',
    title: 'โครงการอบรมคุณธรรม จริยธรรมนักเรียน ชั้นมัธยมศึกษาปีที่ ๑ ประจำปีการศึกษา ๒๕๖๙',
    url: 'https://www.t6udms.ac.th/news-detail_2299_88059',
  },
  {
    date: '08 ก.ค. 69',
    dateEn: '08 Jul 2026',
    cat: 'announcement',
    badgeTh: 'ประกาศ',
    badgeEn: 'Notice',
    title: 'ขอเรียนเชิญผู้ปกครองนักเรียนทุกระดับชั้น เข้าร่วมประชุมผู้ปกครองนักเรียน ภาคเรียนที่ 1 ปีการศึกษา 2569',
    url: 'https://www.t6udms.ac.th/news-detail_1762_87924',
  },
  {
    date: '08 ก.ค. 69',
    dateEn: '08 Jul 2026',
    cat: 'activity',
    badgeTh: 'กิจกรรม',
    badgeEn: 'Activity',
    title: 'ขอเชิญชวนนักเรียนเข้าร่วมกิจกรรม “เด็กไทย Body Fit พิชิตเกณฑ์สมรรถภาพทางกาย”',
    url: 'https://www.t6udms.ac.th/news-detail_1762_87923',
  },
  {
    date: '04 ก.ค. 69',
    dateEn: '04 Jul 2026',
    cat: 'newsletter',
    badgeTh: 'จดหมายข่าว',
    badgeEn: 'Newsletter',
    title: 'กลุ่มสาระการเรียนรู้ภาษาไทย พัฒนาศักยภาพครูสู่การเรียนรู้ยุคใหม่ ด้วย PTRU Model ตามแนวทาง PISA',
    url: 'https://www.t6udms.ac.th/news-detail_2299_87663',
  },
  {
    date: '31 พ.ค. 69',
    dateEn: '31 May 2026',
    cat: 'announcement',
    badgeTh: 'ประกาศ',
    badgeEn: 'Notice',
    title: 'ขอเชิญร่วมสนับสนุนคอนเสิร์ตการกุศล ฉลองครบรอบ 50 ปี และงานคืนสู่เหย้า “อินทนิลบานคืนถิ่น 2026”',
    url: 'https://www.t6udms.ac.th/news-detail_1762_84903',
  },
  {
    date: '2569',
    dateEn: '2026',
    cat: 'activity',
    badgeTh: 'กิจกรรม',
    badgeEn: 'Activity',
    title: 'โครงการสร้างและพัฒนาเครือข่ายชมรม TO BE NUMBER ONE ประจำปีการศึกษา ๒๕๖๙',
    url: 'https://www.t6udms.ac.th/gallery-detail_689',
  },
  {
    date: '2569',
    dateEn: '2026',
    cat: 'activity',
    badgeTh: 'กิจกรรม',
    badgeEn: 'Activity',
    title: 'ร่วมสร้างสีสันและความประทับใจบนเวทีกลาง งานทุ่งศรีเมืองอุดรธานี ประจำปี ๒๕๖๙',
    url: 'https://www.t6udms.ac.th/gallery-detail_687',
  },
  {
    date: '2569',
    dateEn: '2026',
    cat: 'activity',
    badgeTh: 'กิจกรรม',
    badgeEn: 'Activity',
    title: 'รางวัลชนะเลิศการแข่งขันกอล์ฟ “SINGHA Udonstar Golf Championship 2026” และแข่งขัน A-Math ณ จ.ขอนแก่น',
    url: 'https://www.t6udms.ac.th/gallery-detail_686',
  },
];

const EXECUTIVES = [
  {
    name: 'นายกฤษดา โสภา',
    nameEn: 'Mr. Kritsada Sopha',
    roleTh: 'ผู้อำนวยการสถานศึกษา',
    roleEn: 'School Director',
    img: 'assets/exec-director.jpg',
    isDirector: true,
  },
  {
    name: 'นายธนากร รัฐถาวร',
    nameEn: 'Mr. Thanakorn Ratthavorn',
    roleTh: 'รองผู้อำนวยการสถานศึกษา',
    roleEn: 'Deputy Director',
    img: 'assets/exec-deputy1.jpg',
    isDirector: false,
  },
  {
    name: 'นายวัฒนะ มั่งคั่งดี',
    nameEn: 'Mr. Watthana Mangkhangdee',
    roleTh: 'รองผู้อำนวยการสถานศึกษา',
    roleEn: 'Deputy Director',
    img: 'assets/exec-deputy2.jpg',
    isDirector: false,
  },
];

const DEPARTMENTS = [
  { id: 'dept:person_2', th: 'ภาษาไทย', en: 'Thai Language', url: 'https://www.t6udms.ac.th/person_2' },
  { id: 'dept:person_3', th: 'คณิตศาสตร์', en: 'Mathematics', url: 'https://www.t6udms.ac.th/person_3' },
  { id: 'dept:person_4', th: 'วิทยาศาสตร์และเทคโนโลยี', en: 'Science & Technology', url: 'https://www.t6udms.ac.th/person_4' },
  { id: 'dept:person_5', th: 'สังคมศึกษาฯ', en: 'Social Studies', url: 'https://www.t6udms.ac.th/person_5' },
  { id: 'dept:person_6', th: 'สุขศึกษาและพลศึกษา', en: 'Health & PE', url: 'https://www.t6udms.ac.th/person_6' },
  { id: 'dept:person_7', th: 'ศิลปะ', en: 'Arts', url: 'https://www.t6udms.ac.th/person_7' },
  { id: 'dept:person_8', th: 'การงานอาชีพ', en: 'Occupations', url: 'https://www.t6udms.ac.th/person_8' },
  { id: 'dept:person_9', th: 'ภาษาต่างประเทศ', en: 'Foreign Languages', url: 'https://www.t6udms.ac.th/person_9' },
  { id: 'dept:person_1421', th: 'กิจกรรมพัฒนาผู้เรียน', en: 'Student Development', url: 'https://www.t6udms.ac.th/person_1421' },
];

const URL_TO_DETAIL_ID = [
  ['datashow_19743', 'info:history'],
  ['datashow_19747', 'info:song'],
  ['t6udms.ac.th/building', 'info:campus'],
  ['t6udms.ac.th/school-board', 'portal:board'],
  ['t6udms.ac.th/students-committee', 'portal:council'],
  ['udn6.aimedia.co.th', 'portal:grades'],
  ['register.in.th', 'portal:admission'],
  ['11Pwj9fji1RM0hg4wwhIfdOATdsvPzWeR', 'portal:handbook'],
  ['t6udms.ac.th/documentschool', 'portal:docs'],
  ['t6udms.ac.th/oit_2568', 'portal:ita'],
  ['t6udms.ac.th/alumni', 'portal:alumni'],
  ['t6udms.ac.th/workteacher', 'portal:teacherworks'],
  ['t6udms.ac.th/workstudent', 'portal:studentworks'],
  ['t6udms.ac.th/complain', 'portal:complain'],
  ['t6udms.ac.th/executives', 'exec:0'],
  ['t6udms.ac.th/gallery', 'news:7'],
  ['t6udms.ac.th/news', 'news:0'],
  ['41144371_1_20240122-155946.pdf', 'program:lower:ISMEP'],
];

function isInternalSchoolUrl(url) {
  return typeof url === 'string' && /t6udms\.ac\.th/i.test(url);
}

function getFeedbackTickets() {
  try {
    const raw = window.localStorage.getItem(STORAGE_FEEDBACK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFeedbackTickets(tickets) {
  try {
    window.localStorage.setItem(STORAGE_FEEDBACK_KEY, JSON.stringify(tickets.slice(0, 10)));
  } catch {
    // Ignore storage access errors
  }
}

function generateTicketId() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `T6-${y}${m}${d}-${rand}`;
}

const ARROW_SVG = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return ch;
    }
  });
}

function getDetailsStore() {
  const store = window.T6_DETAILS;
  if (!store || typeof store !== 'object' || !store.entries) return null;
  return store;
}

function hasDetailEntry(entryId) {
  const store = getDetailsStore();
  return Boolean(store && entryId && store.entries[entryId]);
}

function getGroupForEntry(entryId) {
  const store = getDetailsStore();
  if (!store || !store.groups) return [];
  const groups = Object.values(store.groups);
  for (const list of groups) {
    if (Array.isArray(list) && list.includes(entryId)) return list;
  }
  return [];
}

function resolveDetailIdFromUrl(href) {
  if (!href) return null;
  for (const [needle, detailId] of URL_TO_DETAIL_ID) {
    if (href.includes(needle)) return detailId;
  }
  if (/^https?:\/\/(www\.)?t6udms\.ac\.th\/?$/i.test(href.trim())) {
    return 'info:vision';
  }
  return null;
}

function getStoredLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'th' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'th';
}

function setStoredLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

let currentLang = getStoredLang();
let currentLevel = 'lower';
let currentFilter = 'all';

let activeDetailId = null;
let lastDetailTrigger = null;
let detailCloseTimer = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => {
      if (!toast.classList.contains('is-visible')) toast.hidden = true;
    }, 240);
  }, 2200);
}

function copyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) resolve();
      else reject(new Error('execCommand copy failed'));
    } catch (err) {
      reject(err);
    }
  });
}

function updateMenuToggleLabel(isOpen) {
  const menuToggle = document.getElementById('menuToggle');
  if (!menuToggle) return;
  const meta = DOC_META[currentLang];
  menuToggle.setAttribute('aria-label', isOpen ? meta.menuCloseAria : meta.menuOpenAria);
}

function updateDetailChromeLabels() {
  const t = I18N[currentLang];
  const meta = DOC_META[currentLang];

  const closeBtn = document.getElementById('detailClose');
  if (closeBtn) closeBtn.setAttribute('aria-label', meta.detailCloseAria);

  const prevBtn = document.getElementById('detailPrevBtn');
  if (prevBtn) {
    prevBtn.setAttribute('aria-label', t.detailPrev);
    const label = prevBtn.querySelector('span');
    if (label) label.textContent = t.detailPrev;
  }

  const nextBtn = document.getElementById('detailNextBtn');
  if (nextBtn) {
    nextBtn.setAttribute('aria-label', t.detailNext);
    const label = nextBtn.querySelector('span');
    if (label) label.textContent = t.detailNext;
  }

  const copyBtn = document.getElementById('detailCopyBtn');
  if (copyBtn) {
    copyBtn.setAttribute('aria-label', t.detailCopy);
    const label = copyBtn.querySelector('span');
    if (label) label.textContent = t.detailCopy;
    else if (!copyBtn.querySelector('svg')) copyBtn.textContent = t.detailCopy;
  }
}

function updateDocumentMetadata(lang) {
  const meta = DOC_META[lang];
  document.title = meta.title;

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', meta.description);

  const brand = document.querySelector('.brand');
  if (brand) brand.setAttribute('aria-label', meta.brandAria);

  const headerCrest = document.querySelector('.site-header .brand-crest img');
  if (headerCrest) headerCrest.setAttribute('alt', meta.headerCrestAlt);

  const heroCrest = document.querySelector('.emblem-circle img');
  if (heroCrest) heroCrest.setAttribute('alt', meta.heroCrestAlt);

  const nav = document.querySelector('.nav-links');
  if (nav) nav.setAttribute('aria-label', meta.navAria);

  const langSwitch = document.querySelector('.lang-switch');
  if (langSwitch) langSwitch.setAttribute('aria-label', meta.langSwitchAria);

  const quickStrip = document.querySelector('.quick-strip');
  if (quickStrip) quickStrip.setAttribute('aria-label', meta.quickStripAria);

  const programsTablist = document.querySelector('.segmented');
  if (programsTablist) programsTablist.setAttribute('aria-label', meta.programsTablistAria);

  const newsFilters = document.querySelector('.filter-tabs');
  if (newsFilters) newsFilters.setAttribute('aria-label', meta.newsFilterAria);

  const mapIframe = document.querySelector('.map-frame iframe');
  if (mapIframe) mapIframe.setAttribute('title', meta.mapTitle);

  const itaFooterLink = document.querySelector('.site-footer a[href*="oit_2568"]');
  if (itaFooterLink) itaFooterLink.textContent = meta.itaLabel;

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) skipLink.textContent = meta.skipLink;

  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    updateMenuToggleLabel(menuToggle.getAttribute('aria-expanded') === 'true');
  }

  updateDetailChromeLabels();
}

function renderQuickLinks() {
  const el = document.getElementById('quickLinks');
  if (!el) return;
  el.innerHTML = QUICK_LINKS.map((item) => {
    const label = currentLang === 'th' ? item.th : item.en;
    const sub = currentLang === 'th' ? item.subTh : item.subEn;
    const hasDetail = hasDetailEntry(item.id);
    const allowExternal = !hasDetail && item.url && !isInternalSchoolUrl(item.url);
    const href = hasDetail ? `#detail=${item.id}` : allowExternal ? item.url : '#quickLinks';
    const attrs = hasDetail
      ? `data-detail="${escapeHtml(item.id)}"`
      : allowExternal
      ? 'target="_blank" rel="noopener noreferrer"'
      : '';
    return `
      <a class="quick-item is-clickable" href="${escapeHtml(href)}" ${attrs}>
        <span class="quick-item-text">
          <strong>${escapeHtml(label)}</strong>
          <span>${escapeHtml(sub)}</span>
        </span>
        ${ARROW_SVG}
      </a>
    `;
  }).join('');
}

function renderMissions() {
  const el = document.getElementById('missionList');
  if (!el) return;
  el.innerHTML = MISSIONS.map((m, i) => {
    const text = currentLang === 'th' ? m.th : m.en;
    const entryId = `mission:${i}`;
    const interactive = hasDetailEntry(entryId);
    if (interactive) {
      return `
        <li class="mission-item is-clickable">
          <button type="button" class="mission-trigger" data-detail="${escapeHtml(entryId)}">
            <span class="mission-num">0${i + 1}</span>
            <span class="mission-text">${escapeHtml(text)}</span>
            ${ARROW_SVG}
          </button>
        </li>
      `;
    }
    return `
      <li class="mission-item">
        <span class="mission-num">0${i + 1}</span>
        <span class="mission-text">${escapeHtml(text)}</span>
      </li>
    `;
  }).join('');
}

function renderPrograms() {
  const el = document.getElementById('programsGrid');
  if (!el) return;
  const items = PROGRAMS[currentLevel] || [];
  el.innerHTML = items
    .map((p) => {
      const primary = currentLang === 'th' ? p.th : p.en;
      const secondary = currentLang === 'th' ? p.en : p.th;
      const desc = currentLang === 'th' ? p.descTh : p.descEn;
      const entryId = `program:${currentLevel}:${p.key}`;
      const interactive = hasDetailEntry(entryId);
      const clickAttrs = interactive
        ? ` data-detail="${escapeHtml(entryId)}" role="button" tabindex="0"`
        : '';
      return `
        <article class="program-card${interactive ? ' is-clickable' : ''}"${clickAttrs}>
          <div class="program-card-top">
            <span class="program-code">${escapeHtml(p.code)}</span>
            ${interactive ? ARROW_SVG : ''}
          </div>
          <h3 class="program-name">${escapeHtml(primary)}</h3>
          <p class="program-en">${escapeHtml(secondary)}</p>
          <p class="program-desc">${escapeHtml(desc)}</p>
        </article>
      `;
    })
    .join('');
}

function renderNews() {
  const el = document.getElementById('newsList');
  if (!el) return;
  const filtered = NEWS_ITEMS.map((item, idx) => ({ item, idx })).filter(
    ({ item }) => currentFilter === 'all' || item.cat === currentFilter
  );

  if (filtered.length === 0) {
    el.innerHTML = `<p class="news-empty">${escapeHtml(I18N[currentLang].newsEmpty)}</p>`;
    return;
  }

  el.innerHTML = filtered
    .map(({ item: n, idx }) => {
      const badgeCls =
        n.cat === 'activity' ? 'is-activity' : n.cat === 'newsletter' ? 'is-newsletter' : '';
      const dateText = currentLang === 'th' ? n.date : n.dateEn;
      const badgeText = currentLang === 'th' ? n.badgeTh : n.badgeEn;
      const langTag =
        currentLang === 'en'
          ? ' <span class="lang-tag" title="Official notice in Thai">TH</span>'
          : '';
      const entryId = `news:${idx}`;
      const hasDetail = hasDetailEntry(entryId);
      const href = hasDetail ? `#detail=${entryId}` : '#news';
      const attrs = hasDetail ? `data-detail="${escapeHtml(entryId)}"` : '';
      return `
        <a class="news-row is-clickable" href="${escapeHtml(href)}" ${attrs}>
          <span class="news-date">${escapeHtml(dateText)}</span>
          <span class="news-badge ${badgeCls}">${escapeHtml(badgeText)}</span>
          <span class="news-title">${escapeHtml(n.title)}${langTag}</span>
          ${ARROW_SVG}
        </a>
      `;
    })
    .join('');
}

function renderPeople() {
  const execEl = document.getElementById('execGrid');
  if (execEl) {
    execEl.innerHTML = EXECUTIVES.map((e, idx) => {
      const name = currentLang === 'th' ? e.name : e.nameEn;
      const role = currentLang === 'th' ? e.roleTh : e.roleEn;
      const imgCls = e.isDirector ? ' class="is-director"' : '';
      const entryId = `exec:${idx}`;
      const interactive = hasDetailEntry(entryId);
      const clickAttrs = interactive
        ? ` data-detail="${escapeHtml(entryId)}" role="button" tabindex="0"`
        : '';
      return `
        <article class="exec-card${interactive ? ' is-clickable' : ''}"${clickAttrs}>
          <div class="exec-photo">
            <img src="${escapeHtml(e.img)}" alt="${escapeHtml(`${name} — ${role}`)}"${imgCls} loading="lazy" />
          </div>
          <div class="exec-body">
            <div>
              <h3 class="exec-name">${escapeHtml(name)}</h3>
              <p class="exec-role">${escapeHtml(role)}</p>
            </div>
            ${interactive ? ARROW_SVG : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  const deptEl = document.getElementById('deptPills');
  if (deptEl) {
    deptEl.innerHTML = DEPARTMENTS.map((d) => {
      const label = currentLang === 'th' ? d.th : d.en;
      const hasDetail = hasDetailEntry(d.id);
      const href = hasDetail ? `#detail=${d.id}` : '#people';
      const attrs = hasDetail ? `data-detail="${escapeHtml(d.id)}"` : '';
      return `
        <a class="dept-pill is-clickable" href="${escapeHtml(href)}" ${attrs}>
          <span>${escapeHtml(label)}</span>
          ${hasDetail ? ARROW_SVG : ''}
        </a>
      `;
    }).join('');
  }
}

function getFocusableElements(container) {
  const selector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');
  return Array.from(container.querySelectorAll(selector)).filter(
    (el) => !el.hidden && el.offsetParent !== null
  );
}

let lastSubmittedTicket = null;

function renderFeedbackFormInto(container) {
  const t = I18N[currentLang];
  const tickets = getFeedbackTickets();
  const catLabelByVal = Object.fromEntries(t.fbCats.map((c) => [c.value, c.label]));

  const recentHtml =
    tickets.length > 0
      ? `
        <div class="detail-form-recent">
          <div class="detail-form-recent-head">
            <h4>${escapeHtml(t.fbRecentTitle)}</h4>
            <button type="button" class="detail-form-clear" id="fbClearBtn">${escapeHtml(t.fbClearAll)}</button>
          </div>
          <ul class="detail-ticket-list">
            ${tickets
              .map(
                (tk) => `
                  <li class="detail-ticket-item">
                    <div class="detail-ticket-top">
                      <span class="detail-ticket-id">${escapeHtml(tk.id)}</span>
                      <span class="detail-ticket-cat">${escapeHtml(catLabelByVal[tk.category] || tk.category)}</span>
                    </div>
                    <p class="detail-ticket-topic">${escapeHtml(tk.topic)}</p>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>
      `
      : '';

  if (lastSubmittedTicket) {
    container.innerHTML = `
      <div class="detail-form-success" role="status">
        <h3>${escapeHtml(t.fbSuccessTitle)}</h3>
        <p class="detail-ticket-hero">
          <span>${escapeHtml(t.fbSuccessTicket)}</span>
          <strong>${escapeHtml(lastSubmittedTicket.id)}</strong>
        </p>
        <p>${escapeHtml(t.fbSuccessNote)}</p>
        <button type="button" class="detail-form-submit" id="fbNewBtn">${escapeHtml(t.fbSendAnother)}</button>
      </div>
      ${recentHtml}
    `;
  } else {
    const optionsHtml = t.fbCats
      .map((c) => `<option value="${escapeHtml(c.value)}">${escapeHtml(c.label)}</option>`)
      .join('');

    container.innerHTML = `
      <form class="detail-form" id="inAppFeedbackForm" novalidate>
        <div class="detail-form-head">
          <h3>${escapeHtml(t.fbFormTitle)}</h3>
          <p>${escapeHtml(t.fbFormNote)}</p>
        </div>
        <div class="detail-form-field">
          <label for="fbCategory">${escapeHtml(t.fbCatLabel)}</label>
          <select id="fbCategory" name="category">${optionsHtml}</select>
        </div>
        <div class="detail-form-field">
          <label for="fbTopic">${escapeHtml(t.fbTopicLabel)}</label>
          <input id="fbTopic" name="topic" type="text" required maxlength="140" placeholder="${escapeHtml(t.fbTopicPlaceholder)}" />
        </div>
        <div class="detail-form-field">
          <label for="fbMessage">${escapeHtml(t.fbMsgLabel)}</label>
          <textarea id="fbMessage" name="message" rows="4" required maxlength="1500" placeholder="${escapeHtml(t.fbMsgPlaceholder)}"></textarea>
        </div>
        <div class="detail-form-field">
          <label for="fbContact">${escapeHtml(t.fbContactLabel)}</label>
          <input id="fbContact" name="contact" type="text" maxlength="140" placeholder="${escapeHtml(t.fbContactPlaceholder)}" />
        </div>
        <p class="detail-form-error" id="fbError" role="alert" hidden></p>
        <button type="submit" class="detail-form-submit">${escapeHtml(t.fbSubmit)}</button>
      </form>
      ${recentHtml}
    `;
  }

  const form = container.querySelector('#inAppFeedbackForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const catEl = form.querySelector('#fbCategory');
      const topicEl = form.querySelector('#fbTopic');
      const msgEl = form.querySelector('#fbMessage');
      const contactEl = form.querySelector('#fbContact');
      const errorEl = form.querySelector('#fbError');

      const topic = topicEl ? topicEl.value.trim() : '';
      const message = msgEl ? msgEl.value.trim() : '';
      if (!topic || !message) {
        if (errorEl) {
          errorEl.textContent = t.fbErrorRequired;
          errorEl.hidden = false;
        }
        if (!topic && topicEl) topicEl.focus();
        else if (msgEl) msgEl.focus();
        return;
      }

      const ticket = {
        id: generateTicketId(),
        category: catEl ? catEl.value : 'suggestion',
        topic,
        message,
        contact: contactEl ? contactEl.value.trim() : '',
        createdAt: new Date().toISOString(),
      };
      const updated = [ticket, ...getFeedbackTickets()];
      saveFeedbackTickets(updated);
      lastSubmittedTicket = ticket;
      renderFeedbackFormInto(container);
      showToast(`${t.fbSuccessTitle} · ${ticket.id}`);
    });
  }

  const newBtn = container.querySelector('#fbNewBtn');
  if (newBtn) {
    newBtn.addEventListener('click', () => {
      lastSubmittedTicket = null;
      renderFeedbackFormInto(container);
      const topicEl = container.querySelector('#fbTopic');
      if (topicEl) topicEl.focus();
    });
  }

  const clearBtn = container.querySelector('#fbClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      saveFeedbackTickets([]);
      lastSubmittedTicket = null;
      renderFeedbackFormInto(container);
    });
  }
}

function renderDetail(entryId) {
  const store = getDetailsStore();
  const entry = store ? store.entries[entryId] : null;
  if (!entry) return false;

  const isEn = currentLang === 'en';
  const t = I18N[currentLang];
  const group = getGroupForEntry(entryId);
  const groupIdx = group.indexOf(entryId);

  const breadcrumbEl = document.getElementById('detailBreadcrumb');
  if (breadcrumbEl) {
    const catLabel = CATEGORY_LABELS[currentLang][entry.category] || entry.category || '';
    const counter = group.length > 1 && groupIdx >= 0 ? ` · ${groupIdx + 1} / ${group.length}` : '';
    breadcrumbEl.textContent = `${catLabel}${counter}`;
  }

  const badgeEl = document.getElementById('detailBadge');
  if (badgeEl) {
    const badgeText = isEn ? entry.badgeEn : entry.badgeTh;
    badgeEl.textContent = badgeText || '';
    badgeEl.hidden = !badgeText;
  }

  const heroEl = document.getElementById('detailHero');
  if (heroEl) {
    if (entry.image) {
      const imgTitle = isEn ? entry.titleEn : entry.titleTh;
      const cls = entry.imageIsDirector ? ' class="is-director"' : '';
      heroEl.innerHTML = `<img src="${escapeHtml(entry.image)}" alt="${escapeHtml(imgTitle)}"${cls} />`;
      heroEl.hidden = false;
      heroEl.classList.add('has-image');
    } else {
      heroEl.innerHTML = '';
      heroEl.classList.remove('has-image');
      heroEl.hidden = true;
    }
  }

  const titleEl = document.getElementById('detailTitle');
  if (titleEl) titleEl.textContent = (isEn ? entry.titleEn : entry.titleTh) || '';

  const subtitleEl = document.getElementById('detailSubtitle');
  if (subtitleEl) {
    const subtitle = isEn ? entry.subtitleEn : entry.subtitleTh;
    subtitleEl.textContent = subtitle || '';
    subtitleEl.hidden = !subtitle;
  }

  const metaEl = document.getElementById('detailMeta');
  if (metaEl) {
    const metaRows = Array.isArray(entry.meta) ? entry.meta : [];
    if (metaRows.length > 0) {
      metaEl.innerHTML = metaRows
        .map((m) => {
          const label = isEn ? m.labelEn : m.labelTh;
          const value = isEn ? m.valueEn : m.valueTh;
          return `
            <div class="detail-meta-item">
              <dt>${escapeHtml(label || '')}</dt>
              <dd>${escapeHtml(value || '')}</dd>
            </div>
          `;
        })
        .join('');
      metaEl.hidden = false;
    } else {
      metaEl.innerHTML = '';
      metaEl.hidden = true;
    }
  }

  const bodyEl = document.getElementById('detailBody');
  if (bodyEl) {
    const summary = (isEn ? entry.summaryEn : entry.summaryTh) || '';
    const highlights = (isEn ? entry.highlightsEn : entry.highlightsTh) || [];
    const parts = [];

    if (summary) {
      parts.push(`<p class="detail-summary">${escapeHtml(summary)}</p>`);
    }
    if (Array.isArray(highlights) && highlights.length > 0) {
      const itemsHtml = highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join('');
      parts.push(`
        <div class="detail-highlights">
          <h3>${escapeHtml(t.detailHighlightsTitle)}</h3>
          <ul>${itemsHtml}</ul>
        </div>
      `);
    }

    if (entry.inAppType === 'feedback-form') {
      bodyEl.innerHTML = `${parts.join('')}<div class="detail-form-mount"></div>`;
      const mount = bodyEl.querySelector('.detail-form-mount');
      if (mount) renderFeedbackFormInto(mount);
    } else {
      lastSubmittedTicket = null;
      bodyEl.innerHTML = parts.join('');
    }
  }

  const primaryAction = document.getElementById('detailPrimaryAction');
  if (primaryAction) {
    const safeExternalUrl =
      typeof entry.sourceUrl === 'string' && /^https?:\/\//i.test(entry.sourceUrl)
        ? entry.sourceUrl : null;
    if (safeExternalUrl) {
      const fallbackLabel = entry.isPrimaryExternal ? t.detailOpenPortal : t.detailOpenSource;
      const label = (isEn ? entry.sourceLabelEn : entry.sourceLabelTh) || fallbackLabel;
      primaryAction.href = safeExternalUrl;
      primaryAction.setAttribute('target', '_blank');
      primaryAction.setAttribute('rel', 'noopener noreferrer');
      primaryAction.innerHTML = `<span>${escapeHtml(label)}</span>${ARROW_SVG}`;
      primaryAction.hidden = false;
    } else {
      primaryAction.removeAttribute('href');
      primaryAction.innerHTML = '';
      primaryAction.hidden = true;
    }
  }

  const prevBtn = document.getElementById('detailPrevBtn');
  const nextBtn = document.getElementById('detailNextBtn');
  const canBrowse = group.length > 1 && groupIdx >= 0;
  if (prevBtn) {
    prevBtn.disabled = !canBrowse;
    prevBtn.hidden = !canBrowse;
  }
  if (nextBtn) {
    nextBtn.disabled = !canBrowse;
    nextBtn.hidden = !canBrowse;
  }

  updateDetailChromeLabels();
  return true;
}

function getHashDetailId() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#detail=')) return null;
  try {
    return decodeURIComponent(hash.slice('#detail='.length));
  } catch {
    return hash.slice('#detail='.length);
  }
}

function setDetailHash(entryId, { replace = false } = {}) {
  const nextHash = entryId ? `#detail=${entryId}` : '';
  const targetUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
  if (window.location.hash === nextHash) return;
  try {
    if (replace) {
      window.history.replaceState(null, '', targetUrl);
    } else {
      window.history.pushState(null, '', targetUrl);
    }
  } catch {
    if (entryId) window.location.hash = nextHash;
  }
}

function setBackgroundInert(isInert) {
  const bgSections = ['header', 'main', 'footer']
    .map((tag) => document.querySelector(`body > ${tag}`))
    .filter(Boolean);
  bgSections.forEach((el) => {
    if ('inert' in el) {
      el.inert = isInert;
    } else if (isInert) {
      el.setAttribute('aria-hidden', 'true');
    } else {
      el.removeAttribute('aria-hidden');
    }
  });
}

function closeDrawerIfOpen() {
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
  mobileDrawer.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  updateMenuToggleLabel(false);
}

function openDetail(entryId, triggerEl = null, { syncHash = true, replaceHash = false } = {}) {
  const backdrop = document.getElementById('detailBackdrop');
  const panel = document.getElementById('detailPanel');
  const closeBtn = document.getElementById('detailClose');
  const bodyEl = document.getElementById('detailBody');
  if (!backdrop || !panel) return false;
  if (!hasDetailEntry(entryId)) return false;

  const wasClosed = !activeDetailId || backdrop.hidden;
  if (wasClosed && triggerEl instanceof HTMLElement) {
    lastDetailTrigger = triggerEl;
  } else if (wasClosed && document.activeElement instanceof HTMLElement) {
    lastDetailTrigger = document.activeElement;
  }

  activeDetailId = entryId;
  renderDetail(entryId);
  closeDrawerIfOpen();

  window.clearTimeout(detailCloseTimer);
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  setBackgroundInert(true);

  if (bodyEl) bodyEl.scrollTop = 0;
  const content = panel.querySelector('.detail-content');
  if (content) content.scrollTop = 0;
  panel.scrollTop = 0;

  if (wasClosed) {
    // Allow CSS transition to animate smoothly from closed state
    void backdrop.offsetWidth;
    backdrop.classList.add('is-open');
    if (closeBtn) closeBtn.focus();
  } else {
    backdrop.classList.add('is-open');
  }

  if (syncHash) {
    setDetailHash(entryId, { replace: replaceHash || !wasClosed });
  }
  return true;
}

function closeDetail({ syncHash = true, restoreFocus = true } = {}) {
  const backdrop = document.getElementById('detailBackdrop');
  if (!backdrop || (!activeDetailId && backdrop.hidden)) return;

  activeDetailId = null;
  backdrop.classList.remove('is-open');
  document.body.style.overflow = '';
  setBackgroundInert(false);

  if (syncHash && getHashDetailId()) {
    setDetailHash('', { replace: true });
  }

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finishHide = () => {
    if (!activeDetailId) backdrop.hidden = true;
  };
  window.clearTimeout(detailCloseTimer);
  if (reducedMotion) {
    finishHide();
  } else {
    detailCloseTimer = window.setTimeout(finishHide, 260);
  }

  if (restoreFocus && lastDetailTrigger && document.contains(lastDetailTrigger)) {
    lastDetailTrigger.focus();
  }
  lastDetailTrigger = null;
}

function stepDetail(direction) {
  if (!activeDetailId) return;
  const group = getGroupForEntry(activeDetailId);
  if (group.length <= 1) return;
  const idx = group.indexOf(activeDetailId);
  if (idx < 0) return;
  const nextIdx = (idx + direction + group.length) % group.length;
  openDetail(group[nextIdx], null, { syncHash: true, replaceHash: true });
}

function applyLanguage(lang, { persist = true } = {}) {
  const nextLang = lang === 'en' ? 'en' : 'th';
  currentLang = nextLang;
  document.documentElement.lang = nextLang;

  if (persist) setStoredLang(nextLang);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const val = I18N[nextLang][key];
    if (val === undefined) return;
    if (HTML_I18N_KEYS.has(key)) {
      node.innerHTML = val;
    } else {
      node.textContent = val;
    }
  });

  // Hide the duplicate English footer inside the vision quote in EN mode
  const visionQuoteFooter = document.querySelector('.vision-quote footer');
  if (visionQuoteFooter) {
    visionQuoteFooter.hidden = nextLang === 'en';
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === nextLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  updateDocumentMetadata(nextLang);
  renderQuickLinks();
  renderMissions();
  renderPrograms();
  renderNews();
  renderPeople();

  if (activeDetailId) {
    renderDetail(activeDetailId);
  }
}

function enhanceStaticClickableElements() {
  const bindStaticDetail = (el, entryId) => {
    if (!el || !hasDetailEntry(entryId)) return;
    el.dataset.detail = entryId;
    el.classList.add('is-clickable');
    if (el.tagName !== 'A' && el.tagName !== 'BUTTON') {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
    }
  };

  // Hero 50th anniversary badge
  const heroBadge = document.querySelector('.hero .eyebrow');
  bindStaticDetail(heroBadge, 'info:anniversary');

  // Hero meta chips: founded -> history, levels -> #programs, campus -> campus
  const heroMetaItems = document.querySelectorAll('.hero-meta > div');
  if (heroMetaItems[0]) bindStaticDetail(heroMetaItems[0], 'info:history');
  if (heroMetaItems[1]) {
    const levelsItem = heroMetaItems[1];
    levelsItem.classList.add('is-clickable');
    if (!levelsItem.getAttribute('role')) {
      levelsItem.setAttribute('role', 'button');
      levelsItem.setAttribute('tabindex', '0');
    }
    const scrollToPrograms = () => {
      const target = document.getElementById('programs');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    };
    levelsItem.addEventListener('click', scrollToPrograms);
    levelsItem.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToPrograms();
      }
    });
  }
  if (heroMetaItems[2]) bindStaticDetail(heroMetaItems[2], 'info:campus');

  // Vision quote
  const visionQuote = document.querySelector('.vision-quote');
  bindStaticDetail(visionQuote, 'info:vision');

  // History button & campus button (if present)
  const openHistoryBtn = document.getElementById('openHistoryBtn');
  bindStaticDetail(openHistoryBtn, 'info:history');

  const openCampusBtn = document.getElementById('openCampusBtn');
  bindStaticDetail(openCampusBtn, 'info:campus');

  // School song link and footer/static official links mapped to T6_DETAILS
  document.querySelectorAll('a[href]').forEach((link) => {
    if (link.dataset.detail) return;
    if (link.closest('#quickLinks, #newsList, #deptPills, #detailPanel')) return;
    const mappedId = resolveDetailIdFromUrl(link.getAttribute('href'));
    if (mappedId && hasDetailEntry(mappedId)) {
      link.dataset.detail = mappedId;
      link.classList.add('is-clickable');
    }
  });
}

function initInteractions() {
  // Language switcher
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Program level tabs (with roving tabindex, aria-labelledby & ArrowLeft/ArrowRight)
  const levelTabs = Array.from(document.querySelectorAll('.seg-btn'));
  const programsGridEl = document.getElementById('programsGrid');
  const activateLevelTab = (targetBtn, shouldFocus = false) => {
    currentLevel = targetBtn.dataset.level;
    levelTabs.forEach((b) => {
      const active = b === targetBtn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.setAttribute('tabindex', active ? '0' : '-1');
    });
    if (programsGridEl && targetBtn.id) {
      programsGridEl.setAttribute('aria-labelledby', targetBtn.id);
    }
    if (shouldFocus) targetBtn.focus();
    renderPrograms();
  };

  levelTabs.forEach((btn, idx) => {
    const isInitialActive = btn.dataset.level === currentLevel;
    btn.setAttribute('aria-selected', String(isInitialActive));
    btn.setAttribute('tabindex', isInitialActive ? '0' : '-1');

    btn.addEventListener('click', () => activateLevelTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + dir + levelTabs.length) % levelTabs.length;
        activateLevelTab(levelTabs[nextIdx], true);
      }
    });
  });

  // News filter buttons (aria-pressed synced with .is-active)
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  filterBtns.forEach((btn) => {
    const isInitialActive = btn.dataset.filter === currentFilter;
    btn.classList.toggle('is-active', isInitialActive);
    btn.setAttribute('aria-pressed', String(isInitialActive));

    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderNews();
    });
  });

  // Sticky navbar border/glass transition on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = ({ restoreFocus = false } = {}) => {
    if (!mobileDrawer || !menuToggle || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    updateMenuToggleLabel(false);
    if (restoreFocus) menuToggle.focus();
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      const nextOpen = !open;
      menuToggle.setAttribute('aria-expanded', String(nextOpen));
      mobileDrawer.hidden = !nextOpen;
      updateMenuToggleLabel(nextOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => closeDrawer());
    });

    document.addEventListener('click', (e) => {
      if (mobileDrawer.hidden) return;
      if (!mobileDrawer.contains(e.target) && !menuToggle.contains(e.target)) {
        closeDrawer();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 769 && !mobileDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  // Delegated click & keyboard triggers for all [data-detail] items
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-detail]');
    if (!trigger) return;
    const entryId = trigger.dataset.detail;
    if (!entryId || !hasDetailEntry(entryId)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openDetail(entryId, trigger);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[data-detail]');
    if (!trigger) return;
    if (trigger.tagName === 'A' || trigger.tagName === 'BUTTON') return;
    const entryId = trigger.dataset.detail;
    if (!entryId || !hasDetailEntry(entryId)) return;
    e.preventDefault();
    openDetail(entryId, trigger);
  });

  // Detail Viewer controls
  const backdrop = document.getElementById('detailBackdrop');
  const panel = document.getElementById('detailPanel');
  const closeBtn = document.getElementById('detailClose');
  const prevBtn = document.getElementById('detailPrevBtn');
  const nextBtn = document.getElementById('detailNextBtn');
  const copyBtn = document.getElementById('detailCopyBtn');

  if (closeBtn) closeBtn.addEventListener('click', () => closeDetail());
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeDetail();
    });
  }
  if (prevBtn) prevBtn.addEventListener('click', () => stepDetail(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepDetail(1));
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!activeDetailId) return;
    const shareUrl = `${window.location.href.split('#')[0]}#detail=${encodeURIComponent(activeDetailId)}`;
      copyText(shareUrl)
        .then(() => showToast(I18N[currentLang].detailCopied))
        .catch(() => showToast(I18N[currentLang].detailCopyFailed));
    });
  }

  // URL hash routing (Browser Back/Forward + direct link)
  window.addEventListener('hashchange', () => {
    const hashId = getHashDetailId();
    if (hashId && hasDetailEntry(hashId)) {
      if (hashId !== activeDetailId) {
        openDetail(hashId, null, { syncHash: false });
      }
    } else if (activeDetailId) {
      closeDetail({ syncHash: false });
    }
  });

  // Global keyboard handling (Escape, ArrowLeft/ArrowRight browsing, modal focus trap)
  window.addEventListener('keydown', (e) => {
    const isDetailOpen = Boolean(backdrop && !backdrop.hidden && activeDetailId);

    if (e.key === 'Escape') {
      if (isDetailOpen) {
        closeDetail();
        return;
      }
      if (mobileDrawer && !mobileDrawer.hidden) {
        closeDrawer({ restoreFocus: true });
      }
      return;
    }

    if (isDetailOpen) {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const isFormField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (!isFormField && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        stepDetail(e.key === 'ArrowRight' ? 1 : -1);
        return;
      }

      if (e.key === 'Tab' && panel) {
        const focusables = getFocusableElements(panel);
        if (focusables.length === 0) {
          e.preventDefault();
          if (closeBtn) closeBtn.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !panel.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !panel.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  // Enhance static HTML items with [data-detail] hooks
  enhanceStaticClickableElements();

  // Subtle fade-in reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Open detail view immediately if loaded with #detail=<id>
  const initialHashId = getHashDetailId();
  if (initialHashId && hasDetailEntry(initialHashId)) {
    openDetail(initialHashId, null, { syncHash: false });
  }
}

applyLanguage(currentLang, { persist: false });
initInteractions();
