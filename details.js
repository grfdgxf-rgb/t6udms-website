/* ==========================================================================
   Structured bilingual (TH / EN) detail data for T6UDMS Detail Viewer.
   All facts, names, dates, URLs, and assets sourced exclusively from
   the official school website https://www.t6udms.ac.th/
   ========================================================================== */

(function () {
  const CURRICULUM_PDF_URL =
    'https://www.t6udms.ac.th/_files_school/41144371/data/41144371_1_20240122-155946.pdf';
  const EXECUTIVES_URL = 'https://www.t6udms.ac.th/executives';
  const MISSIONS_URL = 'https://www.t6udms.ac.th/datashow_19746';
  const HISTORY_URL = 'https://www.t6udms.ac.th/datashow_19743';
  const SONG_URL = 'https://www.t6udms.ac.th/datashow_19747';
  const BUILDING_URL = 'https://www.t6udms.ac.th/building';
  const ANNIVERSARY_NEWS_URL = 'https://www.t6udms.ac.th/news-detail_1762_84903';

  const SCHOOL_TH = 'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี';
  const SCHOOL_EN = 'Mathayom Tessaban 6 Nakhon Udon Thani School';
  const AFFIL_TH = 'สำนักการศึกษา เทศบาลนครอุดรธานี';
  const AFFIL_EN = 'Education Bureau, Udon Thani City Municipality';

  const entries = {
    /* ========================================================================
       NEWS & ACTIVITIES (news:0 .. news:9)
       ======================================================================== */
    'news:0': {
      id: 'news:0',
      category: 'news',
      badgeTh: 'ประกาศ',
      badgeEn: 'Notice',
      titleTh: 'ประชาสัมพันธ์กำหนดปิดภาคเรียนที่ 1 และเปิดภาคเรียนที่ 2 ปีการศึกษา 2569',
      titleEn: 'End of Semester 1 and Start of Semester 2 Schedule (AY 2026)',
      subtitleTh: 'ข่าวประชาสัมพันธ์ทางการ · ปีการศึกษา 2569',
      subtitleEn: 'English summary of the official Thai notice · AY 2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '09 ต.ค. 2569', valueEn: '09 Oct 2026' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ประกาศ', valueEn: 'Notice' },
        { labelTh: 'ภาษาต้นฉบับ', labelEn: 'Original language', valueTh: 'ภาษาไทย', valueEn: 'Thai (official)' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประกาศประชาสัมพันธ์จากโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี เกี่ยวกับกำหนดการปิดภาคเรียนที่ 1 และเปิดภาคเรียนที่ 2 ประจำปีการศึกษา 2569 เพื่อให้นักเรียนและผู้ปกครองใช้วางแผนการเรียนและเตรียมความพร้อมก่อนเปิดภาคเรียนใหม่',
      summaryEn:
        'Summary of the official Thai notice: Announces the schedule for closing Semester 1 and opening Semester 2 of Academic Year 2026 (B.E. 2569) so students and parents can plan ahead and prepare for the new term. Refer to the original Thai page for exact dates and any attached documents.',
      highlightsTh: [
        'แจ้งกำหนดปิดภาคเรียนที่ 1 และเปิดภาคเรียนที่ 2 ปีการศึกษา 2569',
        'เหมาะสำหรับนักเรียน ผู้ปกครอง และครูผู้สอนในการตรวจสอบปฏิทินการศึกษา',
        'โปรดตรวจสอบรายละเอียดวันและเอกสารแนบฉบับเต็มที่ลิงก์ต้นฉบับทางการ',
      ],
      highlightsEn: [
        'Covers Semester 1 closing and Semester 2 reopening schedules for AY 2026.',
        'Intended for students, parents, and teachers planning around the school calendar.',
        'Check the original Thai notice for exact official dates and any attachments.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_1762_93719',
      sourceLabelTh: 'เปิดประกาศต้นฉบับ',
      sourceLabelEn: 'Open original Thai notice',
      isPrimaryExternal: false,
    },

    'news:1': {
      id: 'news:1',
      category: 'news',
      badgeTh: 'ประกาศ',
      badgeEn: 'Notice',
      titleTh: 'ประกาศ ขอแจ้งเลื่อนกำหนดการสอบกลางภาค 1/2569 เป็นวันที่ 10, 13–14 สิงหาคม 2569',
      titleEn: 'Rescheduled Midterm Exam Dates for Semester 1/2026 (10, 13–14 Aug 2026)',
      subtitleTh: 'ประกาศสำคัญด้านวิชาการ · ภาคเรียนที่ 1/2569',
      subtitleEn: 'English summary of the official Thai academic notice · Semester 1/2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '05 ส.ค. 2569', valueEn: '05 Aug 2026' },
        { labelTh: 'กำหนดสอบใหม่', labelEn: 'New exam dates', valueTh: '10, 13–14 ส.ค. 2569', valueEn: '10, 13–14 Aug 2026' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ประกาศ', valueEn: 'Notice' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประกาศแจ้งเลื่อนกำหนดการสอบกลางภาคเรียนที่ 1 ปีการศึกษา 2569 เป็นวันที่ 10 และ 13–14 สิงหาคม 2569 เพื่อให้นักเรียนและผู้ปกครองรับทราบและเตรียมตัวเข้าสอบตามกำหนดการใหม่ได้อย่างถูกต้อง',
      summaryEn:
        'Summary of the official Thai notice: Notifies students and parents that the Semester 1/2026 midterm examinations are rescheduled to 10 and 13–14 August 2026 (B.E. 2569). Please consult the original Thai announcement for room or timetable updates.',
      highlightsTh: [
        'กำหนดการสอบกลางภาคใหม่: วันที่ 10, 13 และ 14 สิงหาคม 2569',
        'นักเรียนควรตรวจสอบตารางสอบรายวิชาและห้องสอบจากครูประจำชั้นหรือฝ่ายวิชาการ',
        'เปิดลิงก์ต้นฉบับเพื่ออ่านข้อความประกาศอย่างเป็นทางการฉบับเต็ม',
      ],
      highlightsEn: [
        'Updated midterm exam window: 10, 13, and 14 August 2026.',
        'Students should confirm subject timetables and room assignments with homeroom teachers.',
        'Open the official Thai page to view the full notice.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_1762_89637',
      sourceLabelTh: 'เปิดประกาศต้นฉบับ',
      sourceLabelEn: 'Open original Thai notice',
      isPrimaryExternal: false,
    },

    'news:2': {
      id: 'news:2',
      category: 'news',
      badgeTh: 'จดหมายข่าว',
      badgeEn: 'Newsletter',
      titleTh: 'โครงการอบรมคุณธรรม จริยธรรมนักเรียน ชั้นมัธยมศึกษาปีที่ ๑ ประจำปีการศึกษา ๒๕๖๙',
      titleEn: 'Moral & Ethics Training Program for Mathayom 1 Students (AY 2026)',
      subtitleTh: 'จดหมายข่าวประชาสัมพันธ์ · กลุ่มพัฒนาคุณธรรมจริยธรรม',
      subtitleEn: 'English summary of the official Thai school newsletter · AY 2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '10 ก.ค. 2569', valueEn: '10 Jul 2026' },
        { labelTh: 'กลุ่มเป้าหมาย', labelEn: 'Target group', valueTh: 'นักเรียนชั้น ม.1', valueEn: 'Mathayom 1 (Grade 7)' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'จดหมายข่าว', valueEn: 'Newsletter' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'จดหมายข่าวรายงานการจัดโครงการอบรมคุณธรรมและจริยธรรมสำหรับนักเรียนชั้นมัธยมศึกษาปีที่ 1 ประจำปีการศึกษา 2569 สอดคล้องกับอัตลักษณ์ “เรียนดี สามัคคี มีวินัย” และพันธกิจในการปลูกฝังคุณลักษณะอันพึงประสงค์',
      summaryEn:
        'Summary of the official Thai newsletter: Reports on the Moral and Ethics Training Program organized for incoming Mathayom 1 (Grade 7) students in AY 2026, reflecting the school motto “Academic Excellence, Unity, Discipline” and character development mission.',
      highlightsTh: [
        'มุ่งเน้นการปลูกฝังคุณธรรม จริยธรรม และวินัยในตนเองตั้งแต่มัธยมศึกษาตอนต้น',
        'สอดคล้องกับพันธกิจด้านคุณลักษณะอันพึงประสงค์และการอยู่ร่วมกันในสังคมอย่างมีความสุข',
        'อ่านรายละเอียดและภาพประกอบเพิ่มเติมได้จากจดหมายข่าวต้นฉบับ',
      ],
      highlightsEn: [
        'Strengthens ethics, moral values, and self-discipline for new lower-secondary students.',
        'Aligned with the school mission on desirable student character.',
        'View the original Thai newsletter page for full details and photos.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_2299_88059',
      sourceLabelTh: 'เปิดจดหมายข่าวต้นฉบับ',
      sourceLabelEn: 'Open original Thai newsletter',
      isPrimaryExternal: false,
    },

    'news:3': {
      id: 'news:3',
      category: 'news',
      badgeTh: 'ประกาศ',
      badgeEn: 'Notice',
      titleTh: 'ขอเรียนเชิญผู้ปกครองนักเรียนทุกระดับชั้น เข้าร่วมประชุมผู้ปกครองนักเรียน ภาคเรียนที่ 1 ปีการศึกษา 2569',
      titleEn: 'Invitation to the Semester 1/2026 Parent–Teacher Meeting (All Grade Levels)',
      subtitleTh: 'การประสานความร่วมมือระหว่างบ้านและโรงเรียน',
      subtitleEn: 'English summary of the official Thai parent invitation · Semester 1/2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '08 ก.ค. 2569', valueEn: '08 Jul 2026' },
        { labelTh: 'กลุ่มเป้าหมาย', labelEn: 'Audience', valueTh: 'ผู้ปกครอง ม.1 – ม.6', valueEn: 'Parents of M.1 – M.6' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ประกาศ', valueEn: 'Notice' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'หนังสือเชิญผู้ปกครองนักเรียนทุกระดับชั้น (ม.1–ม.6) เข้าร่วมการประชุมผู้ปกครองประจำภาคเรียนที่ 1 ปีการศึกษา 2569 เพื่อรับฟังแนวทางการจัดการเรียนรู้ ดูแลช่วยเหลือนักเรียน และร่วมสร้างความเข้าใจอันดีระหว่างโรงเรียนกับครอบครัว',
      summaryEn:
        'Summary of the official Thai notice: Invites parents and guardians of students across all grade levels (M.1–M.6) to attend the Semester 1/2026 parent meeting to discuss academic approaches, student welfare, and home–school collaboration.',
      highlightsTh: [
        'เปิดรับผู้ปกครองนักเรียนทุกระดับชั้นตั้งแต่ ม.1 ถึง ม.6',
        'ส่งเสริมการสื่อสารและการดูแลผู้เรียนร่วมกันระหว่างครูและผู้ปกครอง',
        'ตรวจสอบกำหนดการและเอกสารเชิญฉบับเต็มได้ทางเว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Open to parents and guardians across all secondary levels (M.1–M.6).',
        'Fosters close communication between teachers and families on student support.',
        'Check the original Thai notice for exact meeting times and instructions.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_1762_87924',
      sourceLabelTh: 'เปิดประกาศต้นฉบับ',
      sourceLabelEn: 'Open original Thai notice',
      isPrimaryExternal: false,
    },

    'news:4': {
      id: 'news:4',
      category: 'news',
      badgeTh: 'กิจกรรม',
      badgeEn: 'Activity',
      titleTh: 'ขอเชิญชวนนักเรียนเข้าร่วมกิจกรรม “เด็กไทย Body Fit พิชิตเกณฑ์สมรรถภาพทางกาย”',
      titleEn: 'Student Invitation: “Thai Youth Body Fit” Physical Fitness Activity',
      subtitleTh: 'กิจกรรมส่งเสริมสุขภาพและสมรรถภาพทางกาย',
      subtitleEn: 'English summary of the official Thai activity notice · AY 2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '08 ก.ค. 2569', valueEn: '08 Jul 2026' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'กิจกรรม', valueEn: 'Activity' },
        { labelTh: 'กลุ่มเป้าหมาย', labelEn: 'Participants', valueTh: 'นักเรียน', valueEn: 'Students' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประชาสัมพันธ์เชิญชวนนักเรียนโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี เข้าร่วมกิจกรรม “เด็กไทย Body Fit พิชิตเกณฑ์สมรรถภาพทางกาย” เพื่อส่งเสริมการออกกำลังกาย สุขภาวะที่ดี และพัฒนาสมรรถภาพทางกายตามเกณฑ์มาตรฐาน',
      summaryEn:
        'Summary of the official Thai notice: Invites students to participate in the “Thai Youth Body Fit” activity encouraging regular exercise, healthy habits, and achievement of youth physical fitness benchmarks.',
      highlightsTh: [
        'ส่งเสริมให้เยาวชนใส่ใจสุขภาพและออกกำลังกายอย่างสม่ำเสมอ',
        'เชื่อมโยงกับการเรียนรู้ด้านสุขศึกษาและพลศึกษาของโรงเรียน',
        'ศึกษารายละเอียดการเข้าร่วมและเงื่อนไขได้ที่ประกาศต้นฉบับ',
      ],
      highlightsEn: [
        'Promotes active lifestyles and physical well-being among students.',
        'Complements the Health & Physical Education learning area.',
        'See the original Thai notice for participation details.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_1762_87923',
      sourceLabelTh: 'เปิดรายละเอียดต้นฉบับ',
      sourceLabelEn: 'Open original Thai notice',
      isPrimaryExternal: false,
    },

    'news:5': {
      id: 'news:5',
      category: 'news',
      badgeTh: 'จดหมายข่าว',
      badgeEn: 'Newsletter',
      titleTh: 'กลุ่มสาระการเรียนรู้ภาษาไทย พัฒนาศักยภาพครูสู่การเรียนรู้ยุคใหม่ ด้วย PTRU Model ตามแนวทาง PISA',
      titleEn: 'Thai Language Dept. Advances Teacher Development with PTRU Model (PISA-Aligned)',
      subtitleTh: 'จดหมายข่าวประชาสัมพันธ์ · กลุ่มสาระการเรียนรู้ภาษาไทย',
      subtitleEn: 'English summary of the official Thai newsletter · Thai Language Department',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '04 ก.ค. 2569', valueEn: '04 Jul 2026' },
        { labelTh: 'หน่วยงาน', labelEn: 'Department', valueTh: 'กลุ่มสาระฯ ภาษาไทย', valueEn: 'Thai Language Dept.' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'จดหมายข่าว', valueEn: 'Newsletter' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'จดหมายข่าวเผยแพร่การพัฒนาศักยภาพครูของกลุ่มสาระการเรียนรู้ภาษาไทย สู่การจัดการเรียนรู้ยุคใหม่โดยใช้รูปแบบ PTRU Model ตามแนวทาง PISA สะท้อนพันธกิจด้านการยกระดับมาตรฐานวิชาชีพครูของโรงเรียน',
      summaryEn:
        'Summary of the official Thai newsletter: Highlights professional development led by the Thai Language Department adopting the PTRU Model aligned with PISA assessment guidelines, supporting modern classroom instruction and higher teaching standards.',
      highlightsTh: [
        'นำรูปแบบ PTRU Model มาประยุกต์ใช้ในการพัฒนาการสอนตามแนวทาง PISA',
        'สอดคล้องกับพันธกิจด้านการส่งเสริมมาตรฐานวิชาชีพครูและการสร้างนวัตกรรม',
        'อ่านรายงานฉบับเต็มและภาพกิจกรรมได้ที่จดหมายข่าวต้นฉบับ',
      ],
      highlightsEn: [
        'Applies the PTRU Model toward PISA-aligned modern learning.',
        'Supports T6UDMS missions on teacher innovation and professional standards.',
        'Open the official Thai newsletter for the complete report.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/news-detail_2299_87663',
      sourceLabelTh: 'เปิดจดหมายข่าวต้นฉบับ',
      sourceLabelEn: 'Open original Thai newsletter',
      isPrimaryExternal: false,
    },

    'news:6': {
      id: 'news:6',
      category: 'news',
      badgeTh: 'ประกาศ',
      badgeEn: 'Notice',
      titleTh: 'ขอเชิญร่วมสนับสนุนคอนเสิร์ตการกุศล ฉลองครบรอบ 50 ปี และงานคืนสู่เหย้า “อินทนิลบานคืนถิ่น 2026”',
      titleEn: 'Invitation to Support the 50th Anniversary Charity Concert & Homecoming “Inthanin Homecoming 2026”',
      subtitleTh: 'ครบรอบ 50 ปี โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี (พ.ศ. 2519–2569)',
      subtitleEn: 'English summary of the official Thai 50th Anniversary notice · 1976–2026',
      meta: [
        { labelTh: 'วันที่เผยแพร่', labelEn: 'Published', valueTh: '31 พ.ค. 2569', valueEn: '31 May 2026' },
        { labelTh: 'วาระสำคัญ', labelEn: 'Milestone', valueTh: 'ครบรอบ 50 ปี', valueEn: '50th Anniversary' },
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ประกาศ', valueEn: 'Notice' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประชาสัมพันธ์เชิญชวนศิษย์เก่า ผู้ปกครอง และผู้มีจิตศรัทธาร่วมสนับสนุนคอนเสิร์ตการกุศลเพื่อเฉลิมฉลองครบรอบ 50 ปีการก่อตั้งโรงเรียน และงานคืนสู่เหย้า “อินทนิลบานคืนถิ่น 2026” รวมพลังชาวอินทนิลสู่การพัฒนาการศึกษา',
      summaryEn:
        'Summary of the official Thai notice: Invites alumni, parents, and community supporters to join and support the 50th Anniversary charity concert and homecoming celebration, “Inthanin Ban Khuen Thin 2026” (Inthanin Homecoming 2026). Check the original Thai page for official participation details.',
      highlightsTh: [
        'เฉลิมฉลอง 50 ปีแห่งการก่อตั้งโรงเรียน (1 มิถุนายน พ.ศ. 2519 – พ.ศ. 2569)',
        'กิจกรรมคอนเสิร์ตการกุศลและงานคืนสู่เหย้าของชาวอินทนิลทุกเจเนอเรชัน',
        'ตรวจสอบรายละเอียดการร่วมสนับสนุนอย่างเป็นทางการได้ที่หน้าประกาศต้นฉบับ',
      ],
      highlightsEn: [
        'Marks 50 years since founding (1 June 1976 – 2026).',
        'Brings together alumni and the Inthanin community for a charity concert and homecoming.',
        'Refer to the official Thai announcement for authentic support channels.',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: ANNIVERSARY_NEWS_URL,
      sourceLabelTh: 'เปิดประกาศต้นฉบับ',
      sourceLabelEn: 'Open original Thai notice',
      isPrimaryExternal: false,
    },

    'news:7': {
      id: 'news:7',
      category: 'news',
      badgeTh: 'กิจกรรม',
      badgeEn: 'Activity',
      titleTh: 'โครงการสร้างและพัฒนาเครือข่ายชมรม TO BE NUMBER ONE ประจำปีการศึกษา ๒๕๖๙',
      titleEn: 'TO BE NUMBER ONE Club Network Development Project (AY 2026)',
      subtitleTh: 'ภาพกิจกรรม · ศูนย์เพื่อนใจและชมรม TO BE NUMBER ONE',
      subtitleEn: 'English summary of the official Thai activity gallery · AY 2026',
      meta: [
        { labelTh: 'ปีการศึกษา', labelEn: 'Academic year', valueTh: '2569', valueEn: '2026' },
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'ภาพกิจกรรม', valueEn: 'Activity gallery' },
        { labelTh: 'ประวัติชมรม', labelEn: 'Club history', valueTh: 'ก่อตั้ง 28 มี.ค. 2553', valueEn: 'Opened 28 Mar 2010' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประมวลภาพกิจกรรมโครงการสร้างและพัฒนาเครือข่ายชมรม TO BE NUMBER ONE ประจำปีการศึกษา 2569 สืบสานบทบาทของศูนย์เพื่อนใจ TO BE NUMBER ONE Friend Corner และชมรมภายในโรงเรียนซึ่งเปิดอย่างเป็นทางการเมื่อวันที่ 28 มีนาคม พ.ศ. 2553',
      summaryEn:
        'Summary of the official Thai gallery: Showcases the 2026 project building and strengthening the TO BE NUMBER ONE club network, continuing the legacy of the school’s Friend Corner & Club officially opened on 28 March 2010.',
      highlightsTh: [
        'ต่อยอดกิจกรรมสร้างสรรค์และเครือข่ายเยาวชนของชมรม TO BE NUMBER ONE',
        'สืบสานความต่อเนื่องจากศูนย์เพื่อนใจที่เปิดอย่างเป็นทางการตั้งแต่ พ.ศ. 2553',
        'รับชมอัลบั้มภาพกิจกรรมฉบับเต็มได้ทางเว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Strengthens youth leadership and peer networks through TO BE NUMBER ONE.',
        'Builds on the school’s Friend Corner & Club established in 2010.',
        'View the full photo gallery on the official school website.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/gallery-detail_689',
      sourceLabelTh: 'ดูอัลบั้มภาพต้นฉบับ',
      sourceLabelEn: 'Open original photo gallery',
      isPrimaryExternal: false,
    },

    'news:8': {
      id: 'news:8',
      category: 'news',
      badgeTh: 'กิจกรรม',
      badgeEn: 'Activity',
      titleTh: 'ร่วมสร้างสีสันและความประทับใจบนเวทีกลาง งานทุ่งศรีเมืองอุดรธานี ประจำปี ๒๕๖๙',
      titleEn: 'Stage Performance Highlight at Thung Si Mueang Udon Thani Fair 2026',
      subtitleTh: 'ภาพกิจกรรม · การมีส่วนร่วมกับชุมชนจังหวัดอุดรธานี',
      subtitleEn: 'English summary of the official Thai activity gallery · AY 2026',
      meta: [
        { labelTh: 'ปี', labelEn: 'Year', valueTh: '2569', valueEn: '2026' },
        { labelTh: 'สถานที่จัดงาน', labelEn: 'Event', valueTh: 'งานทุ่งศรีเมืองอุดรธานี', valueEn: 'Thung Si Mueang Fair' },
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'ภาพกิจกรรม', valueEn: 'Activity gallery' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ประมวลภาพความประทับใจจากนักเรียนโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ที่ร่วมสร้างสีสันและการแสดงบนเวทีกลาง ในงานทุ่งศรีเมืองอุดรธานี ประจำปี 2569 แสดงถึงพลังเยาวชนและการมีส่วนร่วมกับสังคมท้องถิ่น',
      summaryEn:
        'Summary of the official Thai gallery: Captures T6UDMS students performing and bringing vibrant energy to the main stage at the annual Thung Si Mueang Udon Thani Fair 2026, celebrating youth talent and civic engagement.',
      highlightsTh: [
        'เปิดเวทีให้ผู้เรียนได้แสดงศักยภาพด้านศิลปะและการแสดงต่อสาธารณชน',
        'สร้างความสัมพันธ์อันดีระหว่างโรงเรียนกับชุมชนจังหวัดอุดรธานี',
        'เปิดดูภาพบรรยากาศทั้งหมดได้ที่อัลบั้มภาพทางการ',
      ],
      highlightsEn: [
        'Provides students a public platform to showcase artistic and performance talents.',
        'Strengthens ties between the school and the Udon Thani community.',
        'Browse all event photos in the original gallery.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/gallery-detail_687',
      sourceLabelTh: 'ดูอัลบั้มภาพต้นฉบับ',
      sourceLabelEn: 'Open original photo gallery',
      isPrimaryExternal: false,
    },

    'news:9': {
      id: 'news:9',
      category: 'news',
      badgeTh: 'กิจกรรม',
      badgeEn: 'Activity',
      titleTh: 'รางวัลชนะเลิศการแข่งขันกอล์ฟ “SINGHA Udonstar Golf Championship 2026” และแข่งขัน A-Math ณ จ.ขอนแก่น',
      titleEn: 'Championship Wins: SINGHA Udonstar Golf Championship 2026 & A-Math Competition',
      subtitleTh: 'ภาพกิจกรรม · ความสำเร็จด้านกีฬาและวิชาการ',
      subtitleEn: 'English summary of the official Thai achievement gallery · 2026',
      meta: [
        { labelTh: 'ปี', labelEn: 'Year', valueTh: '2569', valueEn: '2026' },
        { labelTh: 'รายการ', labelEn: 'Competitions', valueTh: 'กอล์ฟ & A-Math', valueEn: 'Golf & A-Math' },
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'ภาพกิจกรรม / รางวัล', valueEn: 'Gallery / Award' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ร่วมแสดงความยินดีกับนักเรียนที่คว้ารางวัลชนะเลิศจากการแข่งขันกอล์ฟ “SINGHA Udonstar Golf Championship 2026” และผลงานจากการแข่งขัน A-Math ณ จังหวัดขอนแก่น สะท้อนความเป็นเลิศทั้งด้านกีฬาและทักษะคณิตศาสตร์',
      summaryEn:
        'Summary of the official Thai gallery: Celebrates student achievements, including first place at the “SINGHA Udonstar Golf Championship 2026” and participation/results at the A-Math competition in Khon Kaen — showcasing excellence in both athletics and mathematics.',
      highlightsTh: [
        'รางวัลชนะเลิศกอล์ฟรายการ SINGHA Udonstar Golf Championship 2026',
        'เข้าร่วมแข่งขันทักษะทางคณิตศาสตร์ A-Math ณ จังหวัดขอนแก่น',
        'รับชมภาพบันทึกความสำเร็จฉบับเต็มได้ที่หน้าแกลเลอรีทางการ',
      ],
      highlightsEn: [
        'First-place win at the SINGHA Udonstar Golf Championship 2026.',
        'Academic representation in the A-Math competition in Khon Kaen.',
        'Visit the official Thai gallery page to see full award photos.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/gallery-detail_686',
      sourceLabelTh: 'ดูอัลบั้มภาพต้นฉบับ',
      sourceLabelEn: 'Open original photo gallery',
      isPrimaryExternal: false,
    },

    /* ========================================================================
       ACADEMIC PROGRAMS — LOWER SECONDARY (M.1–M.3)
       ======================================================================== */
    'program:lower:ISMEP': {
      id: 'program:lower:ISMEP',
      category: 'program',
      badgeTh: 'ม.ต้น · ม.1–ม.3',
      badgeEn: 'Lower Sec · M.1–M.3',
      titleTh: 'ห้องเรียนพิเศษวิทย์–คณิต–อังกฤษเข้มข้น',
      titleEn: 'Intensive Science Mathematic English Program',
      subtitleTh: 'รหัสแผนการเรียน ISMEP · ระดับมัธยมศึกษาตอนต้น',
      subtitleEn: 'Program code: ISMEP · Lower Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'ISMEP', valueEn: 'ISMEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.1 – ม.3', valueEn: 'M.1 – M.3 (Grades 7–9)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'วิทย์ · คณิต · อังกฤษเข้มข้น', valueEn: 'Intensive STEM & English' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนพิเศษระดับมัธยมศึกษาตอนต้นที่เสริมสร้างศักยภาพผู้เรียนด้านวิทยาศาสตร์ คณิตศาสตร์ และภาษาอังกฤษเชิงลึก เพื่อวางรากฐานสู่การศึกษาต่อในระดับมัธยมศึกษาตอนปลายสายวิทย์–คณิตและหลักสูตรนานาชาติ',
      summaryEn:
        'A specialized lower-secondary track delivering deepened coursework across science, mathematics, and English to build a strong foundation for upper-secondary STEM and intensive language pathways.',
      highlightsTh: [
        'เสริมความเข้มข้นทั้ง 3 แกนหลัก: วิทยาศาสตร์ คณิตศาสตร์ และภาษาอังกฤษ',
        'พัฒนาทักษะการคิดวิเคราะห์ กระบวนการสืบเสาะ และการสื่อสารเชิงวิชาการ',
        'ต่อยอดสู่แผนการเรียน SMAITP และ ISMEP ในระดับมัธยมศึกษาตอนปลายได้',
      ],
      highlightsEn: [
        'Deepened instruction across three core pillars: Science, Mathematics, and English.',
        'Builds analytical thinking, scientific inquiry, and academic communication.',
        'Prepares students for upper-secondary tracks such as SMAITP and ISMEP.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:lower:IEP': {
      id: 'program:lower:IEP',
      category: 'program',
      badgeTh: 'ม.ต้น · ม.1–ม.3',
      badgeEn: 'Lower Sec · M.1–M.3',
      titleTh: 'ห้องเรียนพิเศษภาษาอังกฤษเข้มข้น',
      titleEn: 'Intensive English Program',
      subtitleTh: 'รหัสแผนการเรียน IEP · ระดับมัธยมศึกษาตอนต้น',
      subtitleEn: 'Program code: IEP · Lower Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'IEP', valueEn: 'IEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.1 – ม.3', valueEn: 'M.1 – M.3 (Grades 7–9)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'การสื่อสารภาษาอังกฤษ', valueEn: 'English Communication' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'ห้องเรียนพิเศษที่มุ่งเน้นพัฒนาทักษะการฟัง พูด อ่าน และเขียนภาษาอังกฤษอย่างเข้มข้น เพื่อเตรียมความพร้อมด้านการสื่อสารและการเรียนรู้ในระดับสากลตั้งแต่มัธยมศึกษาตอนต้น',
      summaryEn:
        'An intensive English track focused on strengthening listening, speaking, reading, and writing skills so students gain confidence and readiness for global learning.',
      highlightsTh: [
        'ฝึกทักษะการใช้ภาษาอังกฤษเพื่อการสื่อสารจริงในชีวิตประจำวันและการเรียน',
        'ส่งเสริมความมั่นใจและความพร้อมในการศึกษาต่อระดับที่สูงขึ้น',
        'เชื่อมโยงสู่แผนการเรียน IEP และ ECP ในระดับมัธยมศึกษาตอนปลาย',
      ],
      highlightsEn: [
        'Practical English communication across everyday and classroom contexts.',
        'Builds confidence and readiness for international learning environments.',
        'Smooth progression into upper-secondary IEP or dual-language tracks.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:lower:SMP': {
      id: 'program:lower:SMP',
      category: 'program',
      badgeTh: 'ม.ต้น · ม.1–ม.3',
      badgeEn: 'Lower Sec · M.1–M.3',
      titleTh: 'ห้องเรียนวิทยาศาสตร์และคณิตศาสตร์',
      titleEn: 'Science Mathematic Program',
      subtitleTh: 'รหัสแผนการเรียน SMP · ระดับมัธยมศึกษาตอนต้น',
      subtitleEn: 'Program code: SMP · Lower Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'SMP', valueEn: 'SMP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.1 – ม.3', valueEn: 'M.1 – M.3 (Grades 7–9)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'วิทยาศาสตร์และคณิตศาสตร์', valueEn: 'Science & Mathematics' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนที่ปูพื้นฐานการคิดวิเคราะห์ กระบวนการทางวิทยาศาสตร์ และหลักการทางคณิตศาสตร์อย่างเป็นระบบ พร้อมพัฒนาทักษะการแก้ปัญหาเพื่อรองรับการเรียนต่อในระดับมัธยมศึกษาตอนปลาย',
      summaryEn:
        'A core science-and-math study plan laying a structured foundation in analytical reasoning, scientific processes, and mathematical problem solving.',
      highlightsTh: [
        'เสริมสร้างพื้นฐานการคิดเชิงเหตุผลและการตั้งสมมติฐานทางวิทยาศาสตร์',
        'ฝึกทักษะการแก้ปัญหาทางคณิตศาสตร์อย่างเป็นขั้นตอน',
        'รองรับการต่อยอดสู่แผนการเรียนสายวิทย์–คณิตในระดับ ม.ปลาย',
      ],
      highlightsEn: [
        'Builds structured logical reasoning and scientific method fundamentals.',
        'Develops step-by-step mathematical problem-solving ability.',
        'Prepares students for upper-secondary science and technology tracks.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:lower:SEP': {
      id: 'program:lower:SEP',
      category: 'program',
      badgeTh: 'ม.ต้น · ม.1–ม.3',
      badgeEn: 'Lower Sec · M.1–M.3',
      titleTh: 'ห้องเรียนความเป็นเลิศด้านกีฬา / ฟุตบอล',
      titleEn: 'Sport / Football Excellence Program',
      subtitleTh: 'รหัสแผนการเรียน SEP / FEP · ระดับมัธยมศึกษาตอนต้น',
      subtitleEn: 'Program code: SEP / FEP · Lower Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'SEP / FEP', valueEn: 'SEP / FEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.1 – ม.3', valueEn: 'M.1 – M.3 (Grades 7–9)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'กีฬาและฟุตบอลควบคู่วิชาการ', valueEn: 'Sports & Football + Academics' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนที่ออกแบบเพื่อพัฒนาทักษะกีฬาและฟุตบอลสู่ความเป็นเลิศ ควบคู่กับการจัดการเรียนรู้ตามหลักสูตรแกนกลางอย่างครบถ้วน ช่วยส่งเสริมวินัย น้ำใจนักกีฬา และสมรรถภาพทางกาย',
      summaryEn:
        'A dedicated athletic pathway cultivating excellence in sports and football alongside the complete academic curriculum — nurturing discipline, teamwork, and sportsmanship.',
      highlightsTh: [
        'พัฒนาทักษะกีฬาและฟุตบอลอย่างเป็นระบบควบคู่กับการเรียนสายสามัญ',
        'ปลูกฝังระเบียบวินัย การทำงานเป็นทีม และน้ำใจนักกีฬา',
        'สามารถต่อยอดสู่ SEP / FEP ในระดับมัธยมศึกษาตอนปลายได้',
      ],
      highlightsEn: [
        'Systematic sports and football training integrated with core academics.',
        'Builds discipline, resilience, teamwork, and sportsmanship.',
        'Continues into the upper-secondary SEP / FEP excellence pathway.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    /* ========================================================================
       ACADEMIC PROGRAMS — UPPER SECONDARY (M.4–M.6)
       ======================================================================== */
    'program:upper:SMAITP': {
      id: 'program:upper:SMAITP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนพิเศษวิทย์–คณิต และเทคโนโลยีปัญญาประดิษฐ์',
      titleEn: 'Science Mathematic and AI Technology Program',
      subtitleTh: 'รหัสแผนการเรียน SMAITP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: SMAITP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'SMAITP', valueEn: 'SMAITP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'วิทย์–คณิต & เทคโนโลยี AI', valueEn: 'STEM & AI Technology' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'ห้องเรียนพิเศษระดับมัธยมศึกษาตอนปลายที่ต่อยอดองค์ความรู้ด้านวิทยาศาสตร์ คณิตศาสตร์ และเทคโนโลยีปัญญาประดิษฐ์ (AI) เพื่อเตรียมความพร้อมสู่โลกอนาคตและการศึกษาต่อด้านเทคโนโลยีและวิศวกรรม',
      summaryEn:
        'A forward-looking upper-secondary track combining strong Science and Mathematics foundations with Artificial Intelligence (AI) technology for university studies and future digital careers.',
      highlightsTh: [
        'ผสานพื้นฐานวิทย์–คณิตเข้ากับเทคโนโลยีปัญญาประดิษฐ์ (AI) ยุคใหม่',
        'สอดคล้องกับแนวคิดโรงเรียน “ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต”',
        'ตอบโจทย์ผู้เรียนที่มุ่งสู่สายเทคโนโลยี วิศวกรรม และนวัตกรรมดิจิทัล',
      ],
      highlightsEn: [
        'Unites STEM fundamentals with modern Artificial Intelligence (AI) concepts.',
        'Reflects T6UDMS’s vision: “Teachers Innovate, Students Shape the Future.”',
        'Ideal for students targeting technology, engineering, and digital innovation.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:ISMEP': {
      id: 'program:upper:ISMEP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนพิเศษวิทย์–คณิต–อังกฤษเข้มข้น',
      titleEn: 'Intensive Science Mathematic English Program',
      subtitleTh: 'รหัสแผนการเรียน ISMEP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: ISMEP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'ISMEP', valueEn: 'ISMEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'เตรียมสู่สายวิทย์–สุขภาพ–วิศวกรรม', valueEn: 'STEM, Health & Engineering Prep' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนพิเศษระดับ ม.ปลาย ที่เข้มข้นทั้งวิทยาศาสตร์ คณิตศาสตร์ และภาษาอังกฤษ เพื่อเตรียมความพร้อมผู้เรียนสู่การศึกษาต่อระดับอุดมศึกษาในสาขาวิทยาศาสตร์ สุขภาพ และวิศวกรรมศาสตร์',
      summaryEn:
        'An intensive upper-secondary STEM and English pathway preparing students for competitive university admission across science, health sciences, and engineering.',
      highlightsTh: [
        'เสริมความแข็งแกร่งด้านวิทยาศาสตร์ คณิตศาสตร์ และภาษาอังกฤษเชิงวิชาการ',
        'รองรับเป้าหมายการศึกษาต่อในสายวิทยาศาสตร์ สุขภาพ และวิศวกรรม',
        'ตรวจสอบรายละเอียดรายวิชาฉบับเต็มได้ที่ไฟล์หลักสูตร PDF',
      ],
      highlightsEn: [
        'Deepened rigor in science, mathematics, and academic English.',
        'Supports university pathways in science, medicine/health, and engineering.',
        'View the official PDF document for complete curriculum structure.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:IEP': {
      id: 'program:upper:IEP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนพิเศษภาษาอังกฤษเข้มข้น',
      titleEn: 'Intensive English Program',
      subtitleTh: 'รหัสแผนการเรียน IEP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: IEP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'IEP', valueEn: 'IEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'ภาษาอังกฤษเชิงวิชาการและนานาชาติ', valueEn: 'Academic & International English' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนพิเศษระดับ ม.ปลาย ที่ยกระดับการใช้ภาษาอังกฤษเชิงวิชาการและการสื่อสารระดับนานาชาติ เพื่อเพิ่มโอกาสในการศึกษาต่อหลักสูตรนานาชาติและการทำงานในสังคมโลก',
      summaryEn:
        'Elevates academic English mastery and international communication skills, opening pathways to bilingual/international university programs and global opportunities.',
      highlightsTh: [
        'เน้นทักษะภาษาอังกฤษเชิงวิชาการ การนำเสนอ และการสื่อสารระดับสากล',
        'เหมาะสำหรับผู้เรียนที่สนใจสาขามนุษยศาสตร์ ภาษาศาสตร์ และนานาชาติ',
        'ตรวจสอบรายละเอียดหลักสูตรได้จากไฟล์ PDF ของโรงเรียน',
      ],
      highlightsEn: [
        'Emphasizes academic reading/writing, presentations, and global communication.',
        'Well suited for humanities, linguistics, and international study tracks.',
        'Full details available in the official school curriculum PDF.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:SMP': {
      id: 'program:upper:SMP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนวิทยาศาสตร์และคณิตศาสตร์',
      titleEn: 'Science Mathematic Program',
      subtitleTh: 'รหัสแผนการเรียน SMP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: SMP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'SMP', valueEn: 'SMP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'เหตุผล การทดลอง และการแก้ปัญหา', valueEn: 'Reasoning, Labs & Problem Solving' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนวิทยาศาสตร์และคณิตศาสตร์ระดับ ม.ปลาย ที่เน้นกระบวนการคิดเชิงเหตุผล การทดลอง และทักษะการแก้ปัญหาอย่างเป็นระบบ เพื่อเป็นพื้นฐานมั่นคงในการศึกษาต่อสายวิทยาศาสตร์และวิชาชีพ',
      summaryEn:
        'A structured upper-secondary science and mathematics program emphasizing logical reasoning, laboratory experimentation, and systematic problem solving.',
      highlightsTh: [
        'ส่งเสริมการเรียนรู้ผ่านการทดลองและการวิเคราะห์ข้อมูลทางวิทยาศาสตร์',
        'วางรากฐานวิชาคณิตศาสตร์และวิทยาศาสตร์เพื่อการศึกษาต่อในระดับอุดมศึกษา',
        'ดูโครงสร้างหลักสูตรอย่างละเอียดได้จากเอกสาร PDF ทางการ',
      ],
      highlightsEn: [
        'Promotes hands-on experimentation and scientific data analysis.',
        'Builds a dependable STEM foundation for higher education.',
        'Review full course details in the official curriculum PDF.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:ECP': {
      id: 'program:upper:ECP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนภาษาอังกฤษ–จีน',
      titleEn: 'English Chinese Program',
      subtitleTh: 'รหัสแผนการเรียน ECP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: ECP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'ECP', valueEn: 'ECP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'ทวิภาษา อังกฤษ–จีน', valueEn: 'Dual-Language: English & Chinese' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนภาษาอังกฤษ–จีนที่มุ่งพัฒนาความสามารถด้านสองภาษาสำคัญของโลก ควบคู่กับความเข้าใจวัฒนธรรมเพื่อขยายโอกาสทางการศึกษาต่อและการทำงานในอนาคต',
      summaryEn:
        'A dual-language pathway developing proficiency in both English and Chinese alongside cross-cultural understanding to expand higher education and career prospects.',
      highlightsTh: [
        'พัฒนาทักษะการสื่อสารทั้งภาษาอังกฤษและภาษาจีนควบคู่กัน',
        'เปิดประตูสู่การศึกษาต่อด้านธุรกิจ การท่องเที่ยว และความสัมพันธ์ระหว่างประเทศ',
        'ตรวจสอบรายละเอียดหลักสูตรได้ที่ไฟล์ PDF ของโรงเรียน',
      ],
      highlightsEn: [
        'Simultaneously builds communication proficiency in English and Chinese.',
        'Opens pathways in business, tourism, and international relations.',
        'Access complete program details via the official PDF.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:TCP': {
      id: 'program:upper:TCP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนความสามารถพิเศษภาษาจีน',
      titleEn: 'Talented Chinese Program',
      subtitleTh: 'รหัสแผนการเรียน TCP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: TCP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'TCP', valueEn: 'TCP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'ภาษาและวัฒนธรรมจีนเข้มข้น', valueEn: 'Chinese Language & Culture' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนที่ส่งเสริมผู้เรียนที่มีความสนใจและความสามารถพิเศษด้านภาษาจีน โดยพัฒนาทักษะภาษาและวัฒนธรรมจีนอย่างเข้มข้นต่อเนื่องตลอดระดับมัธยมศึกษาตอนปลาย',
      summaryEn:
        'A specialized track for students with aptitude in Chinese, providing intensive, continuous development in Chinese language and cultural literacy throughout upper secondary school.',
      highlightsTh: [
        'ต่อยอดทักษะฟัง พูด อ่าน และเขียนภาษาจีนอย่างลึกซึ้งและต่อเนื่อง',
        'ส่งเสริมการเรียนรู้ด้านวัฒนธรรมจีนเพื่อการประยุกต์ใช้จริง',
        'ดาวน์โหลดเอกสารหลักสูตรเพื่อดูรายละเอียดรายวิชาเพิ่มเติม',
      ],
      highlightsEn: [
        'Deep, sustained mastery of listening, speaking, reading, and writing Chinese.',
        'Integrates cultural appreciation for authentic communication.',
        'Download the official curriculum PDF for further information.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    'program:upper:SEP': {
      id: 'program:upper:SEP',
      category: 'program',
      badgeTh: 'ม.ปลาย · ม.4–ม.6',
      badgeEn: 'Upper Sec · M.4–M.6',
      titleTh: 'ห้องเรียนความเป็นเลิศด้านกีฬา / ฟุตบอล',
      titleEn: 'Sport / Football Excellence Program',
      subtitleTh: 'รหัสแผนการเรียน SEP / FEP · ระดับมัธยมศึกษาตอนปลาย',
      subtitleEn: 'Program code: SEP / FEP · Upper Secondary Level',
      meta: [
        { labelTh: 'รหัสหลักสูตร', labelEn: 'Code', valueTh: 'SEP / FEP', valueEn: 'SEP / FEP' },
        { labelTh: 'ระดับชั้น', labelEn: 'Level', valueTh: 'ม.4 – ม.6', valueEn: 'M.4 – M.6 (Grades 10–12)' },
        { labelTh: 'จุดเน้น', labelEn: 'Focus', valueTh: 'กีฬาและฟุตบอลเยาวชนสู่ความเป็นเลิศ', valueEn: 'Competitive Sports & Football' },
        { labelTh: 'เอกสารหลักสูตร', labelEn: 'Document', valueTh: 'PDF ทางการ', valueEn: 'Official PDF' },
      ],
      summaryTh:
        'แผนการเรียนความเป็นเลิศด้านกีฬาและฟุตบอลระดับ ม.ปลาย พัฒนาศักยภาพนักกีฬาเยาวชนสู่การแข่งขันควบคู่กับการเรียนรู้ทางวิชาการ เพื่อสร้างทางเลือกสู่การศึกษาต่อสายวิทยาศาสตร์การกีฬาและอาชีพในอนาคต',
      summaryEn:
        'Develops competitive youth athletes in sports and football alongside upper-secondary academics, preparing students for sports science degrees and athletic pathways.',
      highlightsTh: [
        'ฝึกซ้อมและพัฒนาทักษะกีฬา/ฟุตบอลอย่างเป็นระบบสำหรับนักกีฬาเยาวชน',
        'รักษาสมดุลระหว่างการแข่งขันกีฬาและการเรียนรู้ตามหลักสูตร ม.ปลาย',
        'เปิดดูโครงสร้างแผนการเรียนได้จากไฟล์ PDF ทางการ',
      ],
      highlightsEn: [
        'Structured competitive training tailored to youth athletes and footballers.',
        'Balances athletic development with complete upper-secondary coursework.',
        'See the official curriculum PDF for program details.',
      ],
      sourceUrl: CURRICULUM_PDF_URL,
      sourceLabelTh: 'ดาวน์โหลดรายละเอียดหลักสูตร (PDF)',
      sourceLabelEn: 'Download curriculum PDF',
      isPrimaryExternal: true,
    },

    /* ========================================================================
       SIX CORE MISSIONS (mission:0 .. mission:5)
       ======================================================================== */
    'mission:0': {
      id: 'mission:0',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 01',
      badgeEn: 'Mission 01',
      titleTh: 'พัฒนาคุณภาพผู้เรียนสู่ความเป็นเลิศตามอัจฉริยภาพ',
      titleEn: 'Develop Student Excellence According to Individual Potential',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '01 / 06', valueEn: '01 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'คุณภาพผู้เรียน', valueEn: 'Student Quality' },
      ],
      summaryTh:
        'พัฒนาคุณภาพผู้เรียนให้มีความรู้ ทักษะ สมรรถนะ สู่ความเป็นเลิศตามอัจฉริยภาพของแต่ละบุคคล',
      summaryEn:
        'Develop student knowledge, skills, and competencies toward excellence matching individual potential.',
      highlightsTh: [
        'รองรับความถนัดที่หลากหลายผ่านแผนการเรียนทั้งสายวิทย์–คณิต AI ภาษา และกีฬา/ฟุตบอล',
        'เน้นการสร้างความรู้ควบคู่กับทักษะและสมรรถนะที่ใช้ได้จริงในชีวิตประจำวัน',
        'เชื่อมโยงกับเป้าหมาย “ผู้เรียนสร้างอนาคต” ของโรงเรียน',
      ],
      highlightsEn: [
        'Supports diverse talents across STEM, AI, languages, and sports/football tracks.',
        'Pairs core knowledge with practical competencies for real-world readiness.',
        'Aligned with the school theme “Students Shape the Future.”',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    'mission:1': {
      id: 'mission:1',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 02',
      badgeEn: 'Mission 02',
      titleTh: 'คุณลักษณะอันพึงประสงค์ เศรษฐกิจพอเพียง และรักษ์สิ่งแวดล้อม',
      titleEn: 'Desirable Character, Sufficiency Economy & Environmental Care',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '02 / 06', valueEn: '02 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'คุณธรรมและสิ่งแวดล้อม', valueEn: 'Character & Sustainability' },
      ],
      summaryTh:
        'พัฒนาคุณภาพผู้เรียนให้มีคุณลักษณะอันพึงประสงค์และดำรงตนตามหลักปรัชญาของเศรษฐกิจพอเพียง รักษ์สิ่งแวดล้อม',
      summaryEn:
        'Cultivate desirable character, sufficiency economy living, and environmental stewardship.',
      highlightsTh: [
        'ปลูกฝังค่านิยมตามคำขวัญโรงเรียน “เรียนดี สามัคคี มีวินัย”',
        'สอดคล้องกับวิสัยทัศน์การเรียนรู้ตามหลักปรัชญาของเศรษฐกิจพอเพียง',
        'ส่งเสริมกิจกรรมคุณธรรม จริยธรรม และจิตสำนึกรักษ์สิ่งแวดล้อม',
      ],
      highlightsEn: [
        'Reinforces the school motto: “Academic Excellence, Unity, Discipline.”',
        'Directly reflects the school vision rooted in the Sufficiency Economy Philosophy.',
        'Supported by moral training and environmental stewardship initiatives.',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    'mission:2': {
      id: 'mission:2',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 03',
      badgeEn: 'Mission 03',
      titleTh: 'พัฒนาสื่อ นวัตกรรม และเทคโนโลยี ICT เพื่อการเรียนรู้',
      titleEn: 'Advance Educational Media, Innovation & ICT Integration',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '03 / 06', valueEn: '03 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'นวัตกรรมและ ICT', valueEn: 'Innovation & ICT' },
      ],
      summaryTh:
        'พัฒนาสื่อ นวัตกรรม และนำเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) ทางการศึกษามาพัฒนาคุณภาพผู้เรียน',
      summaryEn:
        'Advance educational media, innovation, and ICT integration to elevate learning quality.',
      highlightsTh: [
        'สนับสนุนการนำสื่อดิจิทัลและนวัตกรรมมาใช้ในห้องเรียนทุกระดับชั้น',
        'สอดคล้องกับแนวคิด “ครูสร้างนวัตกรรม” และการเปิดแผนการเรียน SMAITP',
        'ช่วยให้ผู้เรียนเข้าถึงแหล่งเรียนรู้ได้อย่างหลากหลายและทันสมัย',
      ],
      highlightsEn: [
        'Encourages modern digital media and classroom innovation across grade levels.',
        'Aligns with “Teachers Innovate” and technology-forward tracks like SMAITP.',
        'Expands student access to varied, contemporary learning resources.',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    'mission:3': {
      id: 'mission:3',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 04',
      badgeEn: 'Mission 04',
      titleTh: 'พัฒนาทักษะ ICT สำหรับครูและบุคลากรทางการศึกษา',
      titleEn: 'Equip Teachers & Staff with Strong ICT & Digital Skills',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '04 / 06', valueEn: '04 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'พัฒนาบุคลากร', valueEn: 'Staff Development' },
      ],
      summaryTh:
        'พัฒนาครูและบุคลากรทางการศึกษา ให้มีทักษะ ความรู้ด้านเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)',
      summaryEn:
        'Equip teachers and educational staff with strong ICT knowledge and digital skills.',
      highlightsTh: [
        'ส่งเสริมให้ครูและบุคลากรมีสมรรถนะด้านดิจิทัลพร้อมรับการเรียนรู้ยุคใหม่',
        'เสริมประสิทธิภาพทั้งการจัดการเรียนการสอนและการปฏิบัติงานสนับสนุน',
        'สอดคล้องกับแนวทางพัฒนาศักยภาพครูอย่างต่อเนื่องของสถานศึกษา',
      ],
      highlightsEn: [
        'Builds digital fluency among educators and administrative staff.',
        'Enhances both classroom delivery and supporting school operations.',
        'Underpins continuous faculty modernization at T6UDMS.',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    'mission:4': {
      id: 'mission:4',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 05',
      badgeEn: 'Mission 05',
      titleTh: 'ยกระดับมาตรฐานวิชาชีพครูและบุคลากรทางการศึกษา',
      titleEn: 'Support Higher Professional Teaching Standards',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '05 / 06', valueEn: '05 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'มาตรฐานวิชาชีพ', valueEn: 'Professional Standards' },
      ],
      summaryTh:
        'ส่งเสริมให้ครูและบุคลากรทางการศึกษามีมาตรฐานวิชาชีพที่สูงขึ้น',
      summaryEn:
        'Support continuous growth toward higher professional teaching standards.',
      highlightsTh: [
        'หนุนเสริมการพัฒนาวิชาชีพครู เช่น การจัดการเรียนรู้ตามแนวทาง PISA และนวัตกรรมการสอน',
        'เชื่อมโยงกับคลังผลงานครูและการแลกเปลี่ยนเรียนรู้ภายในกลุ่มสาระฯ',
        'มุ่งยกระดับคุณภาพการศึกษาเพื่อประโยชน์สูงสุดของผู้เรียน',
      ],
      highlightsEn: [
        'Supports initiatives such as PISA-aligned pedagogy and teaching innovation.',
        'Reflected in published teacher works and department-level collaboration.',
        'Drives sustained educational quality for every student.',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    'mission:5': {
      id: 'mission:5',
      category: 'mission',
      badgeTh: 'พันธกิจที่ 06',
      badgeEn: 'Mission 06',
      titleTh: 'พัฒนาระบบฐานข้อมูล (Big Data) และการบริหารตามหลักธรรมาภิบาล',
      titleEn: 'Strengthen Big Data Systems & Transparent Governance',
      subtitleTh: 'พันธกิจของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Official mission statement · Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'ลำดับ', labelEn: 'Order', valueTh: '06 / 06', valueEn: '06 / 06' },
        { labelTh: 'ด้าน', labelEn: 'Domain', valueTh: 'ธรรมาภิบาลและข้อมูล', valueEn: 'Governance & Big Data' },
      ],
      summaryTh:
        'พัฒนาระบบฐานข้อมูล (Big Data) การบริหารจัดการสถานศึกษาให้มีประสิทธิภาพตามหลักธรรมาภิบาล',
      summaryEn:
        'Strengthen Big Data systems for transparent, efficient school governance.',
      highlightsTh: [
        'นำข้อมูลสารสนเทศมาสนับสนุนการวางแผนและบริหารจัดการสถานศึกษา',
        'ขับเคลื่อนความโปร่งใสตรวจสอบได้ผ่านการประเมินคุณธรรมและความโปร่งใส (ITA)',
        'ให้บริการออนไลน์แก่ผู้เรียนและผู้ปกครองอย่างเป็นระบบ',
      ],
      highlightsEn: [
        'Uses structured data to guide effective school planning and management.',
        'Demonstrated through public integrity transparency reporting (ITA).',
        'Powers organized digital services for students and parents.',
      ],
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูพันธกิจบนเว็บไซต์ทางการ',
      sourceLabelEn: 'View missions on official site',
      isPrimaryExternal: false,
    },

    /* ========================================================================
       SCHOOL EXECUTIVES (exec:0 .. exec:2)
       ======================================================================== */
    'exec:0': {
      id: 'exec:0',
      category: 'exec',
      badgeTh: 'คณะผู้บริหาร',
      badgeEn: 'Executive',
      titleTh: 'นายกฤษดา โสภา',
      titleEn: 'Mr. Kritsada Sopha',
      subtitleTh: 'ผู้อำนวยการสถานศึกษา',
      subtitleEn: 'School Director',
      meta: [
        { labelTh: 'ตำแหน่ง', labelEn: 'Position', valueTh: 'ผู้อำนวยการสถานศึกษา', valueEn: 'School Director' },
        { labelTh: 'สถานศึกษา', labelEn: 'School', valueTh: SCHOOL_TH, valueEn: SCHOOL_EN },
        { labelTh: 'สังกัด', labelEn: 'Affiliation', valueTh: AFFIL_TH, valueEn: AFFIL_EN },
      ],
      summaryTh:
        'ผู้อำนวยการสถานศึกษา โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี สังกัดสำนักการศึกษา เทศบาลนครอุดรธานี ปฏิบัติหน้าที่นำการบริหารจัดการสถานศึกษาให้บรรลุวิสัยทัศน์และพันธกิจทั้ง 6 ประการ',
      summaryEn:
        'School Director of Mathayom Tessaban 6 Nakhon Udon Thani School, under the Education Bureau, Udon Thani City Municipality, leading the school’s vision and six core missions.',
      highlightsTh: [
        'กำกับดูแลการพัฒนาสถานศึกษาภายใต้แนวคิด “ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต”',
        'ข้อมูลรายชื่อและภาพถ่ายอ้างอิงจากทำเนียบผู้บริหารเว็บไซต์ทางการ t6udms.ac.th',
      ],
      highlightsEn: [
        'Guides school development under the theme “Teachers Innovate, Students Shape the Future.”',
        'Official profile name and portrait sourced from t6udms.ac.th/executives.',
      ],
      image: 'assets/exec-director.jpg',
      imageIsDirector: true,
      sourceUrl: EXECUTIVES_URL,
      sourceLabelTh: 'ดูทำเนียบผู้บริหารทั้งหมด',
      sourceLabelEn: 'View executive directory',
      isPrimaryExternal: false,
    },

    'exec:1': {
      id: 'exec:1',
      category: 'exec',
      badgeTh: 'คณะผู้บริหาร',
      badgeEn: 'Executive',
      titleTh: 'นายธนากร รัฐถาวร',
      titleEn: 'Mr. Thanakorn Ratthavorn',
      subtitleTh: 'รองผู้อำนวยการสถานศึกษา',
      subtitleEn: 'Deputy Director',
      meta: [
        { labelTh: 'ตำแหน่ง', labelEn: 'Position', valueTh: 'รองผู้อำนวยการสถานศึกษา', valueEn: 'Deputy Director' },
        { labelTh: 'สถานศึกษา', labelEn: 'School', valueTh: SCHOOL_TH, valueEn: SCHOOL_EN },
        { labelTh: 'สังกัด', labelEn: 'Affiliation', valueTh: AFFIL_TH, valueEn: AFFIL_EN },
      ],
      summaryTh:
        'รองผู้อำนวยการสถานศึกษา โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี สังกัดสำนักการศึกษา เทศบาลนครอุดรธานี ร่วมขับเคลื่อนการบริหารจัดการและการพัฒนาคุณภาพการศึกษาของโรงเรียน',
      summaryEn:
        'Deputy Director of Mathayom Tessaban 6 Nakhon Udon Thani School, under the Education Bureau, Udon Thani City Municipality, supporting school administration and educational quality.',
      highlightsTh: [
        'ปฏิบัติหน้าที่ร่วมในคณะผู้บริหารสถานศึกษา โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
        'ข้อมูลรายชื่อและภาพถ่ายอ้างอิงจากทำเนียบผู้บริหารเว็บไซต์ทางการ t6udms.ac.th',
      ],
      highlightsEn: [
        'Serves on the leadership team of Mathayom Tessaban 6 Nakhon Udon Thani School.',
        'Official profile name and portrait sourced from t6udms.ac.th/executives.',
      ],
      image: 'assets/exec-deputy1.jpg',
      imageIsDirector: false,
      sourceUrl: EXECUTIVES_URL,
      sourceLabelTh: 'ดูทำเนียบผู้บริหารทั้งหมด',
      sourceLabelEn: 'View executive directory',
      isPrimaryExternal: false,
    },

    'exec:2': {
      id: 'exec:2',
      category: 'exec',
      badgeTh: 'คณะผู้บริหาร',
      badgeEn: 'Executive',
      titleTh: 'นายวัฒนะ มั่งคั่งดี',
      titleEn: 'Mr. Watthana Mangkhangdee',
      subtitleTh: 'รองผู้อำนวยการสถานศึกษา',
      subtitleEn: 'Deputy Director',
      meta: [
        { labelTh: 'ตำแหน่ง', labelEn: 'Position', valueTh: 'รองผู้อำนวยการสถานศึกษา', valueEn: 'Deputy Director' },
        { labelTh: 'สถานศึกษา', labelEn: 'School', valueTh: SCHOOL_TH, valueEn: SCHOOL_EN },
        { labelTh: 'สังกัด', labelEn: 'Affiliation', valueTh: AFFIL_TH, valueEn: AFFIL_EN },
      ],
      summaryTh:
        'รองผู้อำนวยการสถานศึกษา โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี สังกัดสำนักการศึกษา เทศบาลนครอุดรธานี ร่วมขับเคลื่อนการบริหารจัดการและการพัฒนาคุณภาพการศึกษาของโรงเรียน',
      summaryEn:
        'Deputy Director of Mathayom Tessaban 6 Nakhon Udon Thani School, under the Education Bureau, Udon Thani City Municipality, supporting school administration and educational quality.',
      highlightsTh: [
        'ปฏิบัติหน้าที่ร่วมในคณะผู้บริหารสถานศึกษา โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
        'ข้อมูลรายชื่อและภาพถ่ายอ้างอิงจากทำเนียบผู้บริหารเว็บไซต์ทางการ t6udms.ac.th',
      ],
      highlightsEn: [
        'Serves on the leadership team of Mathayom Tessaban 6 Nakhon Udon Thani School.',
        'Official profile name and portrait sourced from t6udms.ac.th/executives.',
      ],
      image: 'assets/exec-deputy2.jpg',
      imageIsDirector: false,
      sourceUrl: EXECUTIVES_URL,
      sourceLabelTh: 'ดูทำเนียบผู้บริหารทั้งหมด',
      sourceLabelEn: 'View executive directory',
      isPrimaryExternal: false,
    },

    /* ========================================================================
       ACADEMIC DEPARTMENTS (8 learning areas + Student Development)
       ======================================================================== */
    'dept:person_2': {
      id: 'dept:person_2',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้ภาษาไทย',
      titleEn: 'Thai Language Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'รับผิดชอบการจัดการเรียนรู้ด้านการอ่าน การเขียน การฟัง การดู การพูด หลักการใช้ภาษา และวรรณคดีไทย เพื่อพัฒนาทักษะการสื่อสารและรักษ์มรดกทางภาษาของชาติ',
      summaryEn:
        'Oversees instruction in Thai reading, writing, listening, speaking, language principles, and literature — strengthening communication fluency and cultural heritage.',
      highlightsTh: [
        'มีบทบาทในการพัฒนาศักยภาพครูสู่การเรียนรู้ยุคใหม่ เช่น รูปแบบ PTRU Model ตามแนวทาง PISA',
        'ดูรายชื่อครูและบุคลากรประจำกลุ่มสาระฯ ฉบับอัปเดตได้ที่หน้าเว็บทางการ',
      ],
      highlightsEn: [
        'Actively advances modern instruction, including PISA-aligned PTRU Model training.',
        'Visit the official department page for the current faculty roster.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_2',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_3': {
      id: 'dept:person_3',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้คณิตศาสตร์',
      titleEn: 'Mathematics Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'รับผิดชอบการจัดการเรียนรู้ด้านจำนวนและพีชคณิต การวัดและเรขาคณิต สถิติและความน่าจะเป็น รวมถึงการคิดวิเคราะห์และการแก้ปัญหาอย่างเป็นระบบในทุกแผนการเรียน',
      summaryEn:
        'Delivers instruction in numbers and algebra, geometry and measurement, statistics, probability, and structured problem solving across all study plans.',
      highlightsTh: [
        'เป็นแกนหลักของแผนการเรียน SMP, ISMEP และ SMAITP',
        'ส่งเสริมกิจกรรมและเวทีแข่งขันทักษะทางคณิตศาสตร์ เช่น A-Math',
      ],
      highlightsEn: [
        'Core pillar supporting SMP, ISMEP, and SMAITP study plans.',
        'Supports student enrichment and math competitions such as A-Math.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_3',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_4': {
      id: 'dept:person_4',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้วิทยาศาสตร์และเทคโนโลยี',
      titleEn: 'Science & Technology Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'ดูแลการจัดการเรียนรู้ด้านวิทยาศาสตร์ชีวภาพ กายภาพ โลกและอวกาศ รวมถึงวิทยาการคำนวณ เทคโนโลยีสารสนเทศ และการประยุกต์ใช้ปัญญาประดิษฐ์',
      summaryEn:
        'Covers biological sciences, physical sciences, earth and space science, computing science, ICT literacy, and applied technology foundations.',
      highlightsTh: [
        'สนับสนุนแผนการเรียนหลักด้านวิทย์–คณิตและเทคโนโลยี AI (SMAITP, ISMEP, SMP)',
        'ส่งเสริมการทดลอง กระบวนการทางวิทยาศาสตร์ และการบูรณาการ ICT',
      ],
      highlightsEn: [
        'Powers STEM and AI pathways including SMAITP, ISMEP, and SMP.',
        'Emphasizes inquiry, laboratory work, and ICT integration.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_4',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_5': {
      id: 'dept:person_5',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้สังคมศึกษา ศาสนา และวัฒนธรรม',
      titleEn: 'Social Studies Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'จัดการเรียนรู้ด้านศาสนา ศีลธรรม จริยธรรม หน้าที่พลเมือง เศรษฐศาสตร์ ประวัติศาสตร์ และภูมิศาสตร์ เพื่อหล่อหลอมพลเมืองที่รู้เท่าทันและดำรงตนตามหลักปรัชญาของเศรษฐกิจพอเพียง',
      summaryEn:
        'Teaches religion, ethics, civics, economics, history, and geography — cultivating responsible citizenship aligned with the Sufficiency Economy Philosophy.',
      highlightsTh: [
        'ปลูกฝังคุณลักษณะอันพึงประสงค์ ความสามัคคี และการอยู่ร่วมกันในสังคม',
        'เชื่อมโยงกับบริบทชุมชนท้องถิ่นจังหวัดอุดรธานีและประชาคมโลก',
      ],
      highlightsEn: [
        'Fosters civic responsibility, ethics, and harmonious community living.',
        'Connects local Udon Thani heritage with global perspectives.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_5',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_6': {
      id: 'dept:person_6',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้สุขศึกษาและพลศึกษา',
      titleEn: 'Health & Physical Education Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'ดูแลการจัดการเรียนรู้ด้านสุขภาวะ การป้องกันโรค สมรรถภาพทางกาย กีฬา และทักษะการเคลื่อนไหว เพื่อส่งเสริมให้ผู้เรียนมีสุขภาพแข็งแรงและน้ำใจนักกีฬา',
      summaryEn:
        'Promotes student health literacy, safety, physical fitness, movement skills, and athletic teamwork across lower and upper secondary levels.',
      highlightsTh: [
        'เชื่อมโยงกับแผนการเรียนความเป็นเลิศด้านกีฬาและฟุตบอล (SEP / FEP)',
        'ส่งเสริมกิจกรรมพัฒนาสมรรถภาพทางกาย เช่น โครงการ “เด็กไทย Body Fit”',
      ],
      highlightsEn: [
        'Closely supports the Sport / Football Excellence Program (SEP / FEP).',
        'Advances campus wellness activities such as “Thai Youth Body Fit.”',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_6',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_7': {
      id: 'dept:person_7',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้ศิลปะ',
      titleEn: 'Arts Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'พัฒนาความคิดสร้างสรรค์และสุนทรียภาพของผู้เรียนผ่านสาระทัศนศิลป์ ดนตรี และนาฏศิลป์ พร้อมเปิดพื้นที่ให้ผู้เรียนแสดงศักยภาพในกิจกรรมโรงเรียนและเวทีชุมชน',
      summaryEn:
        'Nurtures creativity and aesthetic appreciation across visual arts, music, and performing arts, offering opportunities to perform in school and community events.',
      highlightsTh: [
        'ส่งเสริมการเรียนรู้ศิลปะ ดนตรี และวัฒนธรรมไทย–ท้องถิ่นอย่างสร้างสรรค์',
        'ดูรายชื่อครูประจำกลุ่มสาระฯ ฉบับอัปเดตได้ทางเว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Cultivates visual, musical, and performing arts expression and local culture.',
        'View the current faculty roster on the official department page.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_7',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_8': {
      id: 'dept:person_8',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้การงานอาชีพ',
      titleEn: 'Occupations Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'มุ่งพัฒนาทักษะการดำรงชีวิต การทำงานร่วมกับผู้อื่น การจัดการ และการฝึกปฏิบัติงานอาชีพพื้นฐาน เพื่อเตรียมความพร้อมสู่โลกการทำงานและชีวิตประจำวันตามแนวทางเศรษฐกิจพอเพียง',
      summaryEn:
        'Builds practical life skills, teamwork, resource management, and foundational career readiness grounded in self-reliance and the Sufficiency Economy Philosophy.',
      highlightsTh: [
        'เน้นการเรียนรู้จากการลงมือปฏิบัติจริงและทักษะการแก้ปัญหาในการทำงาน',
        'สอดคล้องกับพันธกิจด้านการดำรงตนอย่างพอเพียงและรู้คุณค่าของทรัพยากร',
      ],
      highlightsEn: [
        'Emphasizes hands-on practice and practical workplace skills.',
        'Aligned with self-reliance and mindful resource management.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_8',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_9': {
      id: 'dept:person_9',
      category: 'dept',
      badgeTh: 'กลุ่มสาระการเรียนรู้',
      badgeEn: 'Learning Area',
      titleTh: 'กลุ่มสาระการเรียนรู้ภาษาต่างประเทศ',
      titleEn: 'Foreign Languages Department',
      subtitleTh: '1 ใน 8 กลุ่มสาระการเรียนรู้ · T6UDMS',
      subtitleEn: 'One of 8 core learning areas · T6UDMS',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มสาระการเรียนรู้', valueEn: 'Core learning area' },
        { labelTh: 'ระดับที่สอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'จัดการเรียนรู้ภาษาต่างประเทศเพื่อการสื่อสาร วัฒนธรรม และการเรียนรู้ในระดับสากล โดยมีบทบาทหลักในการขับเคลื่อนแผนการเรียนภาษาอังกฤษและภาษาจีนของโรงเรียน',
      summaryEn:
        'Delivers foreign language education for global communication and cross-cultural literacy, directly supporting the school’s English and Chinese study tracks.',
      highlightsTh: [
        'ขับเคลื่อนแผนการเรียน IEP, ISMEP, ECP และ TCP',
        'ส่งเสริมทักษะการสื่อสารระดับนานาชาติและความเข้าใจความหลากหลายทางวัฒนธรรม',
      ],
      highlightsEn: [
        'Supports IEP, ISMEP, ECP, and TCP specialized language programs.',
        'Strengthens international communication and cultural fluency.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_9',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มสาระฯ',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    'dept:person_1421': {
      id: 'dept:person_1421',
      category: 'dept',
      badgeTh: 'กิจกรรมพัฒนาผู้เรียน',
      badgeEn: 'Student Development',
      titleTh: 'กลุ่มกิจกรรมพัฒนาผู้เรียน',
      titleEn: 'Student Development Activities',
      subtitleTh: 'แนะแนว · ลูกเสือ–เนตรนารี · ชุมนุม · กิจกรรมเพื่อสังคม',
      subtitleEn: 'Guidance · Scouting · Clubs · Community Service',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Type', valueTh: 'กลุ่มกิจกรรมพัฒนาผู้เรียน', valueEn: 'Co-curricular group' },
        { labelTh: 'ระดับชั้น', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'ดูแลการจัดกิจกรรมพัฒนาผู้เรียนนอกเหนือจากรายวิชาพื้นฐาน เช่น งานแนะแนว กิจกรรมลูกเสือ–เนตรนารี ชุมนุม และกิจกรรมเพื่อสังคมและสาธารณประโยชน์ เพื่อเสริมสร้างทักษะชีวิตและจิตอาสา',
      summaryEn:
        'Coordinates essential co-curricular activities — including student guidance, scouting, clubs, and community service — fostering life skills, leadership, and civic spirit.',
      highlightsTh: [
        'เสริมสร้างความเป็นผู้นำ วินัย และการทำงานเป็นทีมผ่านกิจกรรมจริง',
        'เชื่อมต่อกับชมรมและเครือข่ายนักเรียน เช่น TO BE NUMBER ONE',
      ],
      highlightsEn: [
        'Builds leadership, discipline, and collaboration beyond the textbook.',
        'Complements student organizations including the TO BE NUMBER ONE Club.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/person_1421',
      sourceLabelTh: 'ดูทำเนียบบุคลากรกลุ่มงาน',
      sourceLabelEn: 'Open department directory',
      isPrimaryExternal: false,
    },

    /* ========================================================================
       QUICK ACCESS & FOOTER PORTALS
       ======================================================================== */
    'portal:grades': {
      id: 'portal:grades',
      category: 'portal',
      badgeTh: 'บริการออนไลน์',
      badgeEn: 'Online Service',
      titleTh: 'เช็คเกรดออนไลน์',
      titleEn: 'Student Grade Check Portal',
      subtitleTh: 'ระบบตรวจสอบผลการเรียนออนไลน์ · udn6.aimedia.co.th',
      subtitleEn: 'Official student grade lookup · udn6.aimedia.co.th',
      meta: [
        { labelTh: 'ผู้ใช้งาน', labelEn: 'Users', valueTh: 'นักเรียนและผู้ปกครอง', valueEn: 'Students & parents' },
        { labelTh: 'ผู้ให้บริการระบบ', labelEn: 'Host', valueTh: 'udn6.aimedia.co.th', valueEn: 'udn6.aimedia.co.th' },
      ],
      summaryTh:
        'ระบบบริการสารสนเทศสำหรับนักเรียนและผู้ปกครองโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี เพื่อใช้ตรวจสอบผลการเรียนรายภาคเรียนผ่านทางอินเทอร์เน็ตได้สะดวกและรวดเร็ว',
      summaryEn:
        'The official online grade portal used by T6UDMS students and parents to securely check term-by-term academic results.',
      highlightsTh: [
        'กดปุ่ม “เปิดระบบ” ด้านล่างเพื่อเข้าสู่หน้าเข้าสู่ระบบ udn6.aimedia.co.th',
        'เตรียมข้อมูลประจำตัวนักเรียนตามที่โรงเรียนกำหนดก่อนเข้าใช้งาน',
        'หากพบปัญหาการเข้าสู่ระบบ กรุณาติดต่อครูประจำชั้นหรือโรงเรียน โทร. 042 223 565',
      ],
      highlightsEn: [
        'Click “Open portal” below to launch udn6.aimedia.co.th in a new tab.',
        'Have your school-issued student login details ready.',
        'For login assistance, contact your homeroom teacher or call 042 223 565.',
      ],
      sourceUrl: 'https://udn6.aimedia.co.th/',
      sourceLabelTh: 'เปิดระบบเช็คเกรด',
      sourceLabelEn: 'Open grade portal',
      isPrimaryExternal: true,
    },

    'portal:admission': {
      id: 'portal:admission',
      category: 'portal',
      badgeTh: 'บริการออนไลน์',
      badgeEn: 'Online Service',
      titleTh: 'รับสมัครนักเรียนออนไลน์',
      titleEn: 'Online Student Admissions',
      subtitleTh: 'ระบบรับสมัครออนไลน์ รหัสโรงเรียน 41144371',
      subtitleEn: 'Online registration system · School ID 41144371',
      meta: [
        { labelTh: 'รหัสโรงเรียน', labelEn: 'School ID', valueTh: '41144371', valueEn: '41144371' },
        { labelTh: 'ระดับที่เปิดสอน', labelEn: 'Levels', valueTh: 'ม.1 – ม.6', valueEn: 'M.1 – M.6' },
      ],
      summaryTh:
        'ช่องทางยื่นใบสมัครเรียนออนไลน์อย่างเป็นทางการสำหรับนักเรียนที่สนใจเข้าศึกษาต่อในโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ผ่านระบบ register.in.th',
      summaryEn:
        'Official online application portal for prospective students applying to Mathayom Tessaban 6 Nakhon Udon Thani School via register.in.th (school ID 41144371).',
      highlightsTh: [
        'ตรวจสอบกำหนดการรับสมัครและคุณสมบัติของแต่ละแผนการเรียนก่อนกรอกข้อมูล',
        'ระบบต้นฉบับใช้ HTTP (register.in.th) — โปรดตรวจสอบ URL ให้ตรงตามที่โรงเรียนประกาศ',
        'สอบถามข้อมูลการรับสมัครเพิ่มเติมได้ที่โรงเรียน โทร. 042 223 565',
      ],
      highlightsEn: [
        'Review admissions timelines and program eligibility before submitting.',
        'Note: the official vendor URL uses HTTP — verify school ID 41144371 on screen.',
        'For admissions inquiries, call the school office at 042 223 565.',
      ],
      sourceUrl: 'http://www.register.in.th/index.php?school_id=41144371',
      sourceLabelTh: 'เปิดระบบรับสมัครนักเรียน',
      sourceLabelEn: 'Open admissions portal',
      isPrimaryExternal: true,
    },

    'portal:handbook': {
      id: 'portal:handbook',
      category: 'portal',
      badgeTh: 'เอกสารสำคัญ',
      badgeEn: 'Document',
      titleTh: 'คู่มือนักเรียน 2568',
      titleEn: 'Student Handbook 2025',
      subtitleTh: 'ไฟล์ PDF / E-Book · ปีการศึกษา 2568',
      subtitleEn: 'PDF / E-Book guide · Academic Year 2025 (B.E. 2568)',
      meta: [
        { labelTh: 'รูปแบบไฟล์', labelEn: 'Format', valueTh: 'PDF / Google Drive', valueEn: 'PDF / Google Drive' },
        { labelTh: 'ปีการศึกษา', labelEn: 'Academic year', valueTh: '2568', valueEn: '2025 (B.E. 2568)' },
      ],
      summaryTh:
        'คู่มือนักเรียนและผู้ปกครองประจำปีการศึกษา 2568 รวมระเบียบ ข้อปฏิบัติ และแนวทางการใช้ชีวิตในรั้วโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      summaryEn:
        'The official AY 2025 (B.E. 2568) handbook for students and parents, covering school policies, guidelines, and everyday student information.',
      highlightsTh: [
        'เปิดอ่านออนไลน์หรือดาวน์โหลดเก็บไว้ในอุปกรณ์ได้ผ่าน Google Drive',
        'เหมาะสำหรับนักเรียนใหม่และผู้ปกครองในการศึกษาระเบียบข้อปฏิบัติของโรงเรียน',
        'เอกสารต้นฉบับจัดทำเป็นภาษาไทย',
      ],
      highlightsEn: [
        'View online or download to your device via Google Drive.',
        'Essential reading for new students and parents.',
        'Published officially in Thai.',
      ],
      sourceUrl: 'https://drive.google.com/file/d/11Pwj9fji1RM0hg4wwhIfdOATdsvPzWeR/view?usp=sharing',
      sourceLabelTh: 'เปิดคู่มือนักเรียน (PDF)',
      sourceLabelEn: 'Open handbook PDF',
      isPrimaryExternal: true,
    },

    'portal:docs': {
      id: 'portal:docs',
      category: 'portal',
      badgeTh: 'บริการออนไลน์',
      badgeEn: 'Online Service',
      titleTh: 'ดาวน์โหลดเอกสาร',
      titleEn: 'School Documents & Forms',
      subtitleTh: 'คลังแบบฟอร์มและเอกสารทางการ · t6udms.ac.th/documentschool',
      subtitleEn: 'Forms and downloadable resources · t6udms.ac.th/documentschool',
      meta: [
        { labelTh: 'ประเภท', labelEn: 'Category', valueTh: 'เอกสาร / แบบฟอร์ม', valueEn: 'Forms / Downloads' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ศูนย์รวมเอกสารดาวน์โหลดและแบบฟอร์มทางการของโรงเรียน สำหรับนักเรียน ผู้ปกครอง ครู และบุคลากรที่ต้องการยื่นคำร้องหรือศึกษาเอกสารเผยแพร่',
      summaryEn:
        'Central download hub for official school forms, requests, and public documents serving students, parents, and staff.',
      highlightsTh: [
        'กดปุ่ม “เปิดหน้าดาวน์โหลด” เพื่อเลือกเอกสารตามหมวดหมู่บนเว็บไซต์ทางการ',
        'ควรตรวจสอบว่าเป็นเอกสารฉบับล่าสุดก่อนพิมพ์หรือยื่นดำเนินการ',
      ],
      highlightsEn: [
        'Open the official page to browse downloadable forms by category.',
        'Always confirm you have the latest version before printing or submitting.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/documentschool',
      sourceLabelTh: 'เปิดหน้าดาวน์โหลดเอกสาร',
      sourceLabelEn: 'Open documents page',
      isPrimaryExternal: true,
    },

    'portal:ita': {
      id: 'portal:ita',
      category: 'portal',
      badgeTh: 'ความโปร่งใส',
      badgeEn: 'Transparency',
      titleTh: 'ITA 2568 — การเปิดเผยข้อมูลสาธารณะ (OIT)',
      titleEn: 'ITA 2025 — Integrity & Transparency Portal (OIT)',
      subtitleTh: 'การประเมินคุณธรรมและความโปร่งใสในการดำเนินงาน',
      subtitleEn: 'Integrity and Transparency Assessment · Academic Year 2025 (B.E. 2568)',
      meta: [
        { labelTh: 'ปีที่ประเมิน', labelEn: 'Cycle', valueTh: '2568', valueEn: '2025 (B.E. 2568)' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th/oit_2568', valueEn: 't6udms.ac.th/oit_2568' },
      ],
      summaryTh:
        'หน้าเปิดเผยข้อมูลสาธารณะ (OIT) ประจำปี 2568 ของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ตามเกณฑ์การประเมินคุณธรรมและความโปร่งใสในการดำเนินงานของหน่วยงานภาครัฐ (ITA)',
      summaryEn:
        'Official 2025 (B.E. 2568) Open Data Integrity and Transparency Assessment (OIT/ITA) portal demonstrating accountable, transparent school governance.',
      highlightsTh: [
        'สอดคล้องกับพันธกิจที่ 6 ด้านการบริหารจัดการสถานศึกษาตามหลักธรรมาภิบาล',
        'ประชาชน นักเรียน และผู้ปกครองสามารถเข้าถึงข้อมูลสาธารณะได้โดยสะดวก',
      ],
      highlightsEn: [
        'Aligned with Mission 6 on transparent, good-governance school administration.',
        'Publicly accessible to parents, students, and community stakeholders.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/oit_2568',
      sourceLabelTh: 'เปิดหน้า ITA 2568',
      sourceLabelEn: 'Open ITA 2025 portal',
      isPrimaryExternal: true,
    },

    'portal:studentworks': {
      id: 'portal:studentworks',
      category: 'portal',
      badgeTh: 'ผลงาน',
      badgeEn: 'Showcase',
      titleTh: 'ผลงานนักเรียน',
      titleEn: 'Student Works & Achievements',
      subtitleTh: 'คลังผลงานและรางวัลของนักเรียน · t6udms.ac.th/workstudent',
      subtitleEn: 'Showcase of student projects & awards · t6udms.ac.th/workstudent',
      meta: [
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ผลงาน / รางวัล', valueEn: 'Works / Awards' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'รวบรวมผลงาน โครงงาน และรางวัลความภาคภูมิใจของนักเรียนโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ในหลากหลายสาขาทั้งวิชาการ กีฬา และกิจกรรมสร้างสรรค์',
      summaryEn:
        'Highlights student projects, creative achievements, and awards across academics, athletics, and co-curricular competitions.',
      highlightsTh: [
        'สะท้อนศักยภาพของผู้เรียนในหลากหลายแผนการเรียนและความถนัด',
        'เปิดดูรายการผลงานและรายละเอียดทั้งหมดได้ที่หน้าเว็บทางการ',
      ],
      highlightsEn: [
        'Reflects diverse student talents across academic and athletic programs.',
        'Explore the complete published archive on the official website.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/workstudent',
      sourceLabelTh: 'เปิดหน้าผลงานนักเรียน',
      sourceLabelEn: 'Open student works',
      isPrimaryExternal: true,
    },

    'portal:board': {
      id: 'portal:board',
      category: 'portal',
      badgeTh: 'องค์กรโรงเรียน',
      badgeEn: 'Governance',
      titleTh: 'คณะกรรมการสถานศึกษาขั้นพื้นฐาน',
      titleEn: 'School Board Committee',
      subtitleTh: 'ข้อมูลคณะกรรมการสถานศึกษา · t6udms.ac.th/school-board',
      subtitleEn: 'Official board directory · t6udms.ac.th/school-board',
      meta: [
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'การบริหารและธรรมาภิบาล', valueEn: 'School governance' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'หน้าข้อมูลคณะกรรมการสถานศึกษาขั้นพื้นฐานของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ซึ่งทำหน้าที่ให้คำปรึกษาและส่งเสริมการบริหารจัดการศึกษาอย่างมีส่วนร่วม',
      summaryEn:
        'Official page introducing the School Board Committee supporting participatory governance and educational direction at T6UDMS.',
      highlightsTh: [
        'ตรวจสอบรายชื่อและข้อมูลที่เป็นปัจจุบันได้บนเว็บไซต์ทางการของโรงเรียน',
      ],
      highlightsEn: [
        'View the current official board listing on t6udms.ac.th.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/school-board',
      sourceLabelTh: 'เปิดหน้าคณะกรรมการสถานศึกษา',
      sourceLabelEn: 'Open school board page',
      isPrimaryExternal: true,
    },

    'portal:council': {
      id: 'portal:council',
      category: 'portal',
      badgeTh: 'องค์กรนักเรียน',
      badgeEn: 'Student Body',
      titleTh: 'คณะกรรมการนักเรียน',
      titleEn: 'Student Committee',
      subtitleTh: 'ผู้นำเยาวชนและกิจกรรมนักเรียน · t6udms.ac.th/students-committee',
      subtitleEn: 'Student leadership directory · t6udms.ac.th/students-committee',
      meta: [
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'องค์กรนักเรียน', valueEn: 'Student leadership' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'หน้าแสดงข้อมูลคณะกรรมการนักเรียน โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ผู้แทนนักเรียนที่ช่วยประสานงานกิจกรรมและส่งเสริมประชาธิปไตยภายในโรงเรียน',
      summaryEn:
        'Official directory of the Student Committee representing student voices, coordinating school activities, and practicing democratic leadership.',
      highlightsTh: [
        'ดูรายชื่อคณะกรรมการนักเรียนที่เป็นปัจจุบันได้ที่เว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Visit the official page for the current student committee listing.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/students-committee',
      sourceLabelTh: 'เปิดหน้าคณะกรรมการนักเรียน',
      sourceLabelEn: 'Open student committee page',
      isPrimaryExternal: true,
    },

    'portal:alumni': {
      id: 'portal:alumni',
      category: 'portal',
      badgeTh: 'ชาวอินทนิล',
      badgeEn: 'Alumni',
      titleTh: 'รายชื่อศิษย์เก่า',
      titleEn: 'Alumni Directory',
      subtitleTh: 'เครือข่ายศิษย์เก่าโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      subtitleEn: 'Inthanin alumni community · t6udms.ac.th/alumni',
      meta: [
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ศิษย์เก่า', valueEn: 'Alumni network' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'หน้าข้อมูลเครือข่ายและรายชื่อศิษย์เก่าโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี (ชาวอินทนิล) เชื่อมโยงความผูกพันจากอดีตสู่ปัจจุบันตลอดกว่า 50 ปี',
      summaryEn:
        'Official alumni listing connecting generations of Inthanin graduates across the school’s 50-year history.',
      highlightsTh: [
        'ร่วมเชื่อมโยงเครือข่ายชาวอินทนิลในวาระครบรอบ 50 ปี พ.ศ. 2569',
        'เปิดดูข้อมูลและรายชื่อเพิ่มเติมได้บนเว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Connects the Inthanin alumni network in the 2026 50th Anniversary year.',
        'Browse official alumni records on t6udms.ac.th.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/alumni',
      sourceLabelTh: 'เปิดหน้ารายชื่อศิษย์เก่า',
      sourceLabelEn: 'Open alumni directory',
      isPrimaryExternal: true,
    },

    'portal:teacherworks': {
      id: 'portal:teacherworks',
      category: 'portal',
      badgeTh: 'ผลงาน',
      badgeEn: 'Showcase',
      titleTh: 'ผลงานอาจารย์',
      titleEn: 'Teacher Works & Innovations',
      subtitleTh: 'คลังผลงานครูและบุคลากร · t6udms.ac.th/workteacher',
      subtitleEn: 'Faculty research & teaching works · t6udms.ac.th/workteacher',
      meta: [
        { labelTh: 'หมวดหมู่', labelEn: 'Category', valueTh: 'ผลงานทางวิชาการ / นวัตกรรม', valueEn: 'Academic works / Innovation' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'รวบรวมผลงานทางวิชาการ สื่อการสอน และนวัตกรรมการเรียนรู้ของครูและบุคลากรโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี สอดคล้องกับแนวคิด “ครูสร้างนวัตกรรม”',
      summaryEn:
        'Repository of faculty publications, teaching media, and educational innovations reflecting T6UDMS’s commitment that “Teachers Innovate.”',
      highlightsTh: [
        'สนับสนุนพันธกิจด้านการสร้างสื่อ นวัตกรรม และมาตรฐานวิชาชีพครู',
        'เปิดดูรายการผลงานฉบับเต็มได้ที่เว็บไซต์ทางการ',
      ],
      highlightsEn: [
        'Reflects missions on classroom innovation and professional teaching standards.',
        'Browse published teacher works on the official site.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/workteacher',
      sourceLabelTh: 'เปิดหน้าผลงานอาจารย์',
      sourceLabelEn: 'Open teacher works',
      isPrimaryExternal: true,
    },

    'portal:complain': {
      id: 'portal:complain',
      category: 'portal',
      badgeTh: 'ช่องทางสื่อสาร',
      badgeEn: 'Feedback',
      titleTh: 'รับเรื่องร้องเรียนและข้อเสนอแนะ',
      titleEn: 'Complaints & Feedback Channel',
      subtitleTh: 'ช่องทางรับฟังความคิดเห็นอย่างเป็นทางการ · t6udms.ac.th/complain',
      subtitleEn: 'Official school feedback submission · t6udms.ac.th/complain',
      meta: [
        { labelTh: 'โทรศัพท์โรงเรียน', labelEn: 'School phone', valueTh: '042 223 565', valueEn: '042 223 565' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th', valueEn: 't6udms.ac.th' },
      ],
      summaryTh:
        'ช่องทางออนไลน์อย่างเป็นทางการสำหรับนักเรียน ผู้ปกครอง และประชาชนทั่วไปในการส่งข้อเสนอแนะ แจ้งปัญหา หรือเรื่องร้องเรียน เพื่อนำไปปรับปรุงการบริการและการบริหารจัดการสถานศึกษา',
      summaryEn:
        'Official online channel enabling students, parents, and citizens to submit feedback, concerns, or formal complaints for continuous school improvement.',
      highlightsTh: [
        'กดปุ่มด้านล่างเพื่อเปิดแบบฟอร์มรับเรื่องบนเว็บไซต์ทางการ t6udms.ac.th',
        'กรณีติดต่อเร่งด่วน สามารถโทรสอบถามโรงเรียนได้ที่ 042 223 565',
      ],
      highlightsEn: [
        'Click below to access the official submission page on t6udms.ac.th.',
        'For urgent inquiries, call the school office directly at 042 223 565.',
      ],
      sourceUrl: 'https://www.t6udms.ac.th/complain',
      sourceLabelTh: 'เปิดหน้ารับเรื่องร้องเรียน',
      sourceLabelEn: 'Open feedback portal',
      isPrimaryExternal: true,
    },

    'portal:original': {
      id: 'portal:original',
      category: 'portal',
      badgeTh: 'เว็บไซต์ทางการ',
      badgeEn: 'Official Site',
      titleTh: 'เว็บไซต์ทางการโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      titleEn: 'Official T6UDMS Website',
      subtitleTh: 'แหล่งข้อมูลอ้างอิงหลัก · www.t6udms.ac.th',
      subtitleEn: 'Primary source of truth · www.t6udms.ac.th',
      meta: [
        { labelTh: 'โดเมน', labelEn: 'Domain', valueTh: 'www.t6udms.ac.th', valueEn: 'www.t6udms.ac.th' },
        { labelTh: 'อัปเดตข้อมูลอ้างอิง', labelEn: 'Reference date', valueTh: '04 ธ.ค. 2569', valueEn: '4 Dec 2026' },
      ],
      summaryTh:
        'เว็บไซต์ทางการเดิมของโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี แหล่งรวมประกาศ ข่าวสาร เอกสารเผยแพร่ และข้อมูลหน่วยงานทั้งหมดที่หน้าเว็บนี้ใช้อ้างอิง',
      summaryEn:
        'The official website of Mathayom Tessaban 6 Nakhon Udon Thani School — the authoritative source for announcements, galleries, documents, and directories referenced here.',
      highlightsTh: [
        'เข้าถึงข่าวประชาสัมพันธ์เก่า คลังภาพกิจกรรม และระบบย่อยทั้งหมดของโรงเรียน',
        'ข้อมูลที่นำเสนอในหน้านี้ทั้งหมดอ้างอิงจาก t6udms.ac.th',
      ],
      highlightsEn: [
        'Access full announcement archives, photo galleries, and official sub-pages.',
        'All factual content on this site is sourced directly from t6udms.ac.th.',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: 'https://www.t6udms.ac.th/',
      sourceLabelTh: 'เปิดเว็บไซต์ t6udms.ac.th',
      sourceLabelEn: 'Open t6udms.ac.th',
      isPrimaryExternal: true,
    },

    /* ========================================================================
       SCHOOL INFO & HERITAGE (info:history, info:vision, info:song, info:campus, info:anniversary)
       ======================================================================== */
    'info:history': {
      id: 'info:history',
      category: 'info',
      badgeTh: 'ประวัติโรงเรียน',
      badgeEn: 'History',
      titleTh: 'กว่า 50 ปี แห่งการสร้างอนาคต (พ.ศ. 2519 – 2569)',
      titleEn: '50 Years of Learning & Growth (1976 – 2026)',
      subtitleTh: 'จาก “โรงเรียนเทศบาล ๖ ไลออนส์อุทิศ” สู่ “โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี”',
      subtitleEn: 'From Tessaban 6 Lions Uthit School to Mathayom Tessaban 6 Nakhon Udon Thani School',
      meta: [
        { labelTh: 'วันก่อตั้ง', labelEn: 'Founded', valueTh: '1 มิ.ย. 2519', valueEn: '1 Jun 1976 (B.E. 2519)' },
        { labelTh: 'พื้นที่', labelEn: 'Campus area', valueTh: '39 ไร่ 3 งาน 20 ตร.ว.', valueEn: '39 Rai 3 Ngan 20 sq.wah (~6.4 ha / 15.7 acres)' },
        { labelTh: 'ครูใหญ่คนแรก', labelEn: 'First principal', valueTh: 'นายสมชาย ประกิระสา', valueEn: 'Mr. Somchai Prakirasaa' },
        { labelTh: 'เปลี่ยนชื่อปัจจุบัน', labelEn: 'Renamed', valueTh: '14 ธ.ค. 2554', valueEn: '14 Dec 2011 (B.E. 2554)' },
      ],
      summaryTh:
        'โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี ก่อตั้งเมื่อวันที่ 1 มิถุนายน พ.ศ. 2519 ในชื่อเดิม “โรงเรียนเทศบาล ๖ ไลออนส์อุทิศ” ด้วยความร่วมมือกับสโมสรไลออนส์ ก่อนพัฒนาและขยายระดับการสอนสู่โรงเรียนมัธยมศึกษาเต็มรูปแบบ (ม.1–ม.6) และก้าวสู่ปีที่ 50 ใน พ.ศ. 2569',
      summaryEn:
        'Founded on 1 June 1976 (B.E. 2519) as Tessaban 6 Lions Uthit School in partnership with the Lions Club, T6UDMS expanded into a full secondary school (Grades 7–12) and celebrates its 50th anniversary in 2026.',
      highlightsTh: [
        '1 มิ.ย. 2519 — ก่อตั้งบนพื้นที่ 39 ไร่ 3 งาน 20 ตร.ว. เปิดสอน ป.1–ป.7 มีนักเรียน 365 คน ครู 14 คน (ครูใหญ่คนแรก: นายสมชาย ประกิระสา)',
        'พ.ศ. 2542 – 2543 — ขยายโอกาสเปิดสอนระดับมัธยมศึกษาตอนต้น (2542) และตอนปลาย (2543)',
        '28 มี.ค. 2553 — เปิดศูนย์เพื่อนใจ TO BE NUMBER ONE Friend Corner และชมรมภายในโรงเรียนอย่างเป็นทางการ',
        '16 พ.ค. – 14 ธ.ค. 2554 — ปรับเป็นโรงเรียนมัธยมศึกษาเต็มรูปแบบ (ม.1–ม.6) และเปลี่ยนชื่อเป็น “โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี”',
        'พ.ศ. 2569 — ครบรอบ 50 ปี ภายใต้แนวคิด “ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต”',
      ],
      highlightsEn: [
        '1 Jun 1976 — Founded on 39 rai 3 ngan 20 sq.wah as Tessaban 6 Lions Uthit School serving 365 students (P.1–P.7) and 14 teachers.',
        '1999 – 2000 — Expanded to lower secondary (1999) and upper secondary (2000) education.',
        '28 Mar 2010 — Officially opened the TO BE NUMBER ONE Friend Corner & Club.',
        '16 May – 14 Dec 2011 — Transitioned exclusively to Grades 7–12 and adopted its current name.',
        '2026 — Celebrating 50 years under “Teachers Innovate, Students Shape the Future.”',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: HISTORY_URL,
      sourceLabelTh: 'อ่านประวัติฉบับเต็ม',
      sourceLabelEn: 'Read official history page',
      isPrimaryExternal: false,
    },

    'info:vision': {
      id: 'info:vision',
      category: 'info',
      badgeTh: 'วิสัยทัศน์และอัตลักษณ์',
      badgeEn: 'Vision & Identity',
      titleTh: 'วิสัยทัศน์ คำขวัญ และอัตลักษณ์ชาวอินทนิล',
      titleEn: 'Vision, Motto & Inthanin Identity',
      subtitleTh: 'ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต',
      subtitleEn: 'Teachers Innovate, Students Shape the Future',
      meta: [
        { labelTh: 'คำขวัญ', labelEn: 'Motto', valueTh: 'เรียนดี สามัคคี มีวินัย', valueEn: 'Academic Excellence · Unity · Discipline' },
        { labelTh: 'สีประจำโรงเรียน', labelEn: 'School colors', valueTh: 'ม่วง – ขาว', valueEn: 'Purple & White' },
        { labelTh: 'อัตลักษณ์ชุมชน', labelEn: 'Community', valueTh: 'ชาวอินทนิล', valueEn: 'Inthanin Community' },
        { labelTh: 'สังกัด', labelEn: 'Affiliation', valueTh: AFFIL_TH, valueEn: AFFIL_EN },
      ],
      summaryTh:
        'วิสัยทัศน์: “โรงเรียนแห่งการเรียนรู้ตลอดชีวิต ตามหลักปรัชญาของเศรษฐกิจพอเพียง สู่โลกอนาคตอย่างมีความสุข” มุ่งเน้นการสร้างวัฒนธรรมการเรียนรู้และคุณลักษณะที่สมดุลทั้งวิชาการ คุณธรรม และความสุขของผู้เรียน',
      summaryEn:
        'Vision: “The School of life long learning contentedly according to the philosophy of sufficiency economy to the modern world.” Guided by Purple & White pride and the Inthanin spirit.',
      highlightsTh: [
        'วิสัยทัศน์ (EN): The School of life long learning contentedly according to the philosophy of sufficiency economy to the modern world.',
        'คำขวัญ: เรียนดี สามัคคี มีวินัย',
        'สีประจำโรงเรียน: ม่วง – ขาว · ชาวอินทนิล',
        'แนวคิดหลัก: “ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต” · T6UDMS Education for the Future',
      ],
      highlightsEn: [
        'Thai Vision: โรงเรียนแห่งการเรียนรู้ตลอดชีวิต ตามหลักปรัชญาของเศรษฐกิจพอเพียง สู่โลกอนาคตอย่างมีความสุข',
        'Motto: Academic Excellence · Unity · Discipline (เรียนดี สามัคคี มีวินัย)',
        'School Colors: Purple & White · Inthanin Community',
        'Core Theme: “Teachers Innovate, Students Shape the Future” · T6UDMS Education for the Future',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: MISSIONS_URL,
      sourceLabelTh: 'ดูวิสัยทัศน์และพันธกิจทางการ',
      sourceLabelEn: 'View official vision & missions',
      isPrimaryExternal: false,
    },

    'info:song': {
      id: 'info:song',
      category: 'info',
      badgeTh: 'เอกลักษณ์โรงเรียน',
      badgeEn: 'School Identity',
      titleTh: 'เพลงโรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      titleEn: 'School March & Anthem',
      subtitleTh: 'บทเพลงแห่งความภาคภูมิใจของชาวอินทนิล · สีม่วง–ขาว',
      subtitleEn: 'Anthem of the Inthanin Community · Purple & White',
      meta: [
        { labelTh: 'คำขวัญ', labelEn: 'Motto', valueTh: 'เรียนดี สามัคคี มีวินัย', valueEn: 'Academic Excellence · Unity · Discipline' },
        { labelTh: 'สีประจำโรงเรียน', labelEn: 'Colors', valueTh: 'ม่วง – ขาว', valueEn: 'Purple & White' },
        { labelTh: 'แหล่งที่มา', labelEn: 'Source', valueTh: 't6udms.ac.th/datashow_19747', valueEn: 't6udms.ac.th/datashow_19747' },
      ],
      summaryTh:
        'เพลงโรงเรียนเป็นสัญลักษณ์แห่งความภาคภูมิใจและความสามัคคีของชาวอินทนิล (สีประจำโรงเรียน ม่วง–ขาว) ภายใต้คำขวัญ “เรียนดี สามัคคี มีวินัย” สามารถเปิดรับฟังและอ่านเนื้อเพลงอย่างเป็นทางการได้ที่เว็บไซต์โรงเรียน',
      summaryEn:
        'The school march unites students, teachers, and alumni as the Inthanin Community under Purple & White colors and the motto “Academic Excellence, Unity, Discipline.” Visit the official page for the authentic lyrics and audio.',
      highlightsTh: [
        'สะท้อนจิตวิญญาณและอัตลักษณ์ “ชาวอินทนิล · ม่วง–ขาว”',
        'เปิดลิงก์ต้นฉบับทางการเพื่อรับชมข้อมูลเพลงโรงเรียนฉบับสมบูรณ์',
      ],
      highlightsEn: [
        'Celebrates the Purple & White spirit of the Inthanin community.',
        'Open the official page on t6udms.ac.th for the complete school march details.',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: SONG_URL,
      sourceLabelTh: 'เปิดหน้าเพลงโรงเรียนทางการ',
      sourceLabelEn: 'Open official school march page',
      isPrimaryExternal: false,
    },

    'info:campus': {
      id: 'info:campus',
      category: 'campus',
      badgeTh: 'อาคารสถานที่',
      badgeEn: 'Campus & Facilities',
      titleTh: 'อาคารและสถานที่สำคัญภายในโรงเรียน',
      titleEn: 'Campus Buildings & Key Facilities',
      subtitleTh: 'พื้นที่รวม 39 ไร่ 3 งาน 20 ตารางวา · ถนนอุดรดุษฎี จ.อุดรธานี',
      subtitleEn: '39 Rai 3 Ngan 20 sq.wah (~6.4 ha / 15.7 acres) · Udon Dutsadi Rd, Udon Thani',
      meta: [
        { labelTh: 'พื้นที่ทั้งหมด', labelEn: 'Total area', valueTh: '39 ไร่ 3 งาน 20 ตร.ว.', valueEn: '39 Rai 3 Ngan 20 sq.wah (~6.4 ha / 15.7 acres)' },
        { labelTh: 'จำนวนอาคารสำคัญ', labelEn: 'Listed facilities', valueTh: '9 รายการ', valueEn: '9 listed buildings/facilities' },
        { labelTh: 'ที่ตั้ง', labelEn: 'Address', valueTh: '237/4 ถ.อุดรดุษฎี ต.หมากแข้ง', valueEn: '237/4 Udon Dutsadi Rd, Mak Khaeng' },
        { labelTh: 'โทรศัพท์', labelEn: 'Phone', valueTh: '042 223 565', valueEn: '042 223 565' },
      ],
      summaryTh:
        'โรงเรียนตั้งอยู่เลขที่ 237/4 ถนนอุดรดุษฎี ตำบลหมากแข้ง อำเภอเมืองอุดรธานี จังหวัดอุดรธานี 41000 บนพื้นที่ 39 ไร่ 3 งาน 20 ตารางวา ประกอบด้วยอาคารเรียนและสถานที่สนับสนุนการเรียนรู้ครบครัน',
      summaryEn:
        'Located at 237/4 Udon Dutsadi Rd, Mak Khaeng, Mueang Udon Thani 41000, the 39 rai 3 ngan 20 sq.wah (~6.4 ha / 15.7 acres) campus houses academic buildings, shared facilities, and multipurpose spaces.',
      highlightsTh: [
        'อาคาร 1',
        'อาคาร 2',
        'อาคาร 3',
        'อาคาร 4',
        'อาคาร 5',
        'อาคารศูนย์อาหาร',
        'อาคารโรงฝึกงาน',
        'ห้องประชุมโรงเรียน',
        'อาคารรักษ์ถิ่นพัฒนาเมือง (โดมอเนกประสงค์)',
      ],
      highlightsEn: [
        'Building 1 (อาคาร 1)',
        'Building 2 (อาคาร 2)',
        'Building 3 (อาคาร 3)',
        'Building 4 (อาคาร 4)',
        'Building 5 (อาคาร 5)',
        'Canteen (อาคารศูนย์อาหาร)',
        'Workshop Building (อาคารโรงฝึกงาน)',
        'School Auditorium (ห้องประชุมโรงเรียน)',
        'Rak Thin Phatthana Mueang Dome — Multipurpose (อาคารรักษ์ถิ่นพัฒนาเมือง)',
      ],
      sourceUrl: BUILDING_URL,
      sourceLabelTh: 'ดูข้อมูลอาคารสถานที่ทางการ',
      sourceLabelEn: 'Open official campus page',
      isPrimaryExternal: false,
    },

    'info:anniversary': {
      id: 'info:anniversary',
      category: 'info',
      badgeTh: 'ครบรอบ 50 ปี',
      badgeEn: '50th Anniversary',
      titleTh: 'ฉลองครบรอบ 50 ปี โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี',
      titleEn: '50th Anniversary Celebration (1976 – 2026)',
      subtitleTh: 'พ.ศ. 2519 – 2569 · คอนเสิร์ตการกุศล “อินทนิลบานคืนถิ่น 2026”',
      subtitleEn: 'B.E. 2519 – 2569 · Charity Concert “Inthanin Homecoming 2026”',
      meta: [
        { labelTh: 'ปีที่ก่อตั้ง', labelEn: 'Founded', valueTh: '1 มิ.ย. 2519', valueEn: '1 Jun 1976' },
        { labelTh: 'วาระครบรอบ', labelEn: 'Anniversary', valueTh: '50 ปี (พ.ศ. 2569)', valueEn: '50 Years (2026)' },
        { labelTh: 'แนวคิด', labelEn: 'Theme', valueTh: 'ครูสร้างนวัตกรรม ผู้เรียนสร้างอนาคต', valueEn: 'Teachers Innovate, Students Shape the Future' },
        { labelTh: 'กิจกรรมสำคัญ', labelEn: 'Flagship event', valueTh: 'อินทนิลบานคืนถิ่น 2026', valueEn: 'Inthanin Homecoming 2026' },
      ],
      summaryTh:
        'ในโอกาสก้าวสู่ปีที่ 50 แห่งการก่อตั้ง (พ.ศ. 2519–2569) โรงเรียนมัธยมเทศบาล ๖ นครอุดรธานี จัดกิจกรรมเฉลิมฉลองและเชิญชวนศิษย์เก่า ผู้ปกครอง และชุมชนร่วมสนับสนุนคอนเสิร์ตการกุศลและงานคืนสู่เหย้า “อินทนิลบานคืนถิ่น 2026”',
      summaryEn:
        'Marking five decades of education from 1976 to 2026, T6UDMS celebrates its golden anniversary under “Teachers Innovate, Students Shape the Future,” highlighted by the charity concert and alumni homecoming “Inthanin Ban Khuen Thin 2026.”',
      highlightsTh: [
        'ครึ่งศตวรรษแห่งการเติบโตจาก “โรงเรียนเทศบาล ๖ ไลออนส์อุทิศ” สู่โรงเรียนมัธยมศึกษาชั้นนำของเทศบาลนครอุดรธานี',
        'คอนเสิร์ตการกุศลฉลองครบรอบ 50 ปี และงานคืนสู่เหย้า “อินทนิลบานคืนถิ่น 2026”',
        'ติดตามรายละเอียดการร่วมสนับสนุนและข่าวสารอย่างเป็นทางการได้จากลิงก์ประกาศต้นฉบับ',
      ],
      highlightsEn: [
        'Five decades of growth from Tessaban 6 Lions Uthit School to today’s full secondary campus.',
        'Highlighted by the 50th Anniversary charity concert & homecoming, “Inthanin Homecoming 2026.”',
        'Check the official Thai announcement for authentic participation and support details.',
      ],
      image: 'assets/crest.jpg',
      sourceUrl: ANNIVERSARY_NEWS_URL,
      sourceLabelTh: 'อ่านประกาศงานฉลอง 50 ปี',
      sourceLabelEn: 'Open 50th anniversary notice',
      isPrimaryExternal: false,
    },
  };

  const groups = {
    news: [
      'news:0',
      'news:1',
      'news:2',
      'news:3',
      'news:4',
      'news:5',
      'news:6',
      'news:7',
      'news:8',
      'news:9',
    ],
    programLower: [
      'program:lower:ISMEP',
      'program:lower:IEP',
      'program:lower:SMP',
      'program:lower:SEP',
    ],
    programUpper: [
      'program:upper:SMAITP',
      'program:upper:ISMEP',
      'program:upper:IEP',
      'program:upper:SMP',
      'program:upper:ECP',
      'program:upper:TCP',
      'program:upper:SEP',
    ],
    mission: [
      'mission:0',
      'mission:1',
      'mission:2',
      'mission:3',
      'mission:4',
      'mission:5',
    ],
    exec: ['exec:0', 'exec:1', 'exec:2'],
    dept: [
      'dept:person_2',
      'dept:person_3',
      'dept:person_4',
      'dept:person_5',
      'dept:person_6',
      'dept:person_7',
      'dept:person_8',
      'dept:person_9',
      'dept:person_1421',
    ],
    portal: [
      'portal:grades',
      'portal:admission',
      'portal:handbook',
      'portal:docs',
      'portal:ita',
      'portal:studentworks',
      'portal:board',
      'portal:council',
      'portal:alumni',
      'portal:teacherworks',
      'portal:complain',
      'portal:original',
    ],
    info: [
      'info:anniversary',
      'info:history',
      'info:vision',
      'info:song',
      'info:campus',
    ],
    campus: ['info:campus'],
  };

  window.T6_DETAILS = { entries, groups };
})();
