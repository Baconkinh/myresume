/* ===================================================================
   ข้อมูลทั้งหมดของเว็บอยู่ที่ไฟล์นี้ไฟล์เดียว  /  All site data lives here.
   เพิ่มผลงานใหม่ = คัดลอกบล็อก {...} ใน WORKS แล้วแก้ค่า
   Add a new work = copy one {...} block in WORKS and edit it.

   type : "project" | "award"
   year : เลขปี ค.ศ. เช่น 2026  (ใส่ null ถ้ายังไม่ทราบ -> ไปอยู่ท้ายสุด)
   color: "pink" | "blue" | "purple" | "green"
   img  : รูปปก (ใส่ null = ใช้กล่องรูปจำลอง)   images: [3 รูป] = แกลเลอรี่ 3 ช่อง
   links: [{href, icon, label:{en,th}}]  (ว่าง [] = ไม่แสดงปุ่ม ไม่มีลิงก์ตาย)
   =================================================================== */

window.EXPERIENCE = [
  {
    icon: "fa-laptop-code",
    title: { en: "Teaching Assistant", th: "ผู้ช่วยสอน" },
    org:   { en: "Kasetsart University, Sriracha", th: "มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา" },
    period:{ en: "2025 – Present", th: "2025 – ปัจจุบัน" },
    desc:  {
      en: "Served as a teaching assistant for 3 consecutive semesters, acting as the primary liaison. Provided on-site IT support and managed administrative workflows using MS Office.",
      th: "เป็นผู้ช่วยสอนต่อเนื่อง 3 ภาคการศึกษา ทำหน้าที่ผู้ประสานงานหลัก ดูแลงานสนับสนุนด้าน IT หน้างาน และจัดการงานเอกสารด้วย MS Office"
    }
  },
  {
    icon: "fa-robot",
    title: { en: "Robotics Instructor", th: "ผู้สอนหุ่นยนต์" },
    org:   { en: "Quantummodus – Sriracha", th: "Quantummodus – ศรีราชา" },
    period:{ en: "Sep 2024 – Jun 2025", th: "ก.ย. 2024 – มิ.ย. 2025" },
    desc:  {
      en: "Instructed children in fundamental robotics and programming concepts using LEGO education boards. Designed hands-on activities to foster logical thinking and problem-solving skills.",
      th: "สอนหุ่นยนต์และแนวคิดการเขียนโปรแกรมเบื้องต้นให้เด็กๆ ด้วยบอร์ด LEGO Education ออกแบบกิจกรรมลงมือทำเพื่อฝึกการคิดเชิงตรรกะและการแก้ปัญหา"
    }
  }
];

window.EDUCATION = [
  {
    icon: "fa-graduation-cap",
    title: { en: "Bachelor of Computer Engineering", th: "วิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์" },
    org:   { en: "Kasetsart University (Expected 2027)", th: "มหาวิทยาลัยเกษตรศาสตร์ (คาดว่าจบ 2027)" },
    desc:  {
      en: "Currently studying computer engineering, with a focus on software development and network architecture.",
      th: "กำลังศึกษาวิศวกรรมคอมพิวเตอร์ เน้นการพัฒนาซอฟต์แวร์และสถาปัตยกรรมเครือข่าย"
    }
  },
  {
    icon: "fa-graduation-cap",
    title: { en: "Master of Computer Engineering", th: "วิศวกรรมศาสตรมหาบัณฑิต สาขาวิศวกรรมคอมพิวเตอร์" },
    org:   { en: "Kasetsart University (Expected 2028)", th: "มหาวิทยาลัยเกษตรศาสตร์ (คาดว่าจบ 2028)" },
    desc:  {
      en: "Currently studying computer engineering, with a focus on software development and network architecture.",
      th: "กำลังศึกษาวิศวกรรมคอมพิวเตอร์ เน้นการพัฒนาซอฟต์แวร์และสถาปัตยกรรมเครือข่าย"
    }
  }
];

window.SKILLS = [
  "Python", "Java", "C++", "C#", "Flask", "MySQL", "SQLite",
  "Unity", "Figma", "Tinkercad", "Arduino", "Wireshark", "OWASP ZAP", "MS Office",
  { en: "Problem Solving", th: "การแก้ปัญหา" }
];

// สายที่กำลังสนใจ / areas I'm exploring (ยังไม่ตัดสินใจเลือกสาย)
window.INTERESTS = [
  { en: "Cybersecurity", th: "ความมั่นคงปลอดภัยไซเบอร์" },
  { en: "Embedded Systems", th: "ระบบฝังตัว (Embedded)" },
  { en: "Networking", th: "เครือข่าย (Networking)" }
];

window.WORKS = [
  /* ------------------------- PROJECTS ------------------------- */
  {
    id: "5hearts", type: "project", year: 2025, color: "pink", icon: "fa-gamepad",
    img: "images/5hearth.webp",
    title: { en: "Tournament of 5 Hearts", th: "Tournament of 5 Hearts" },
    desc: {
      en: "A Java-based turn-based RPG game built using the FXGL engine. Features custom character creation and a charming pixel-art aesthetic.",
      th: "เกม RPG แบบผลัดตาเล่น เขียนด้วย Java และเอนจิน FXGL มีระบบสร้างตัวละครเองและภาพพิกเซลอาร์ตน่ารัก"
    },
    tags: ["Java", "FXGL"],
    links: [{ href: "project_detail.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },
  {
    id: "kufixit", type: "project", year: 2026, color: "blue", icon: "fa-screwdriver-wrench",
    img: "images/kufix.webp",
    title: { en: "KU FixIt", th: "KU FixIt" },
    desc: {
      en: "A web-based dormitory maintenance reporting system built with Python, Flask, and SQLite. Features role-based access for students, technicians and admins.",
      th: "ระบบแจ้งซ่อมหอพักบนเว็บ สร้างด้วย Python, Flask และ SQLite แบ่งสิทธิ์ผู้ใช้เป็นนิสิต ช่างซ่อม และผู้ดูแลระบบ"
    },
    tags: ["Python", "Flask", "SQLite"],
    links: [{ href: "project_kufixit.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },
  {
    id: "midnight", type: "project", year: 2026, color: "purple", icon: "fa-moon",
    img: "images/obby.webp",
    title: { en: "Midnight (Obby)", th: "Midnight (Obby)" },
    desc: {
      en: "A 3D obstacle course game developed in Unity. Navigate through challenging platforms under the mysterious midnight sky.",
      th: "เกมวิ่งฝ่าด่านอุปสรรค 3 มิติ สร้างด้วย Unity ฝ่าแพลตฟอร์มสุดท้าทายใต้ท้องฟ้ายามเที่ยงคืน"
    },
    tags: ["Unity", "C#"],
    links: [{ href: "project_midnight.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },

  {
    id: "polygraph", type: "project", year: 2026, color: "green", icon: "fa-microchip",
    img: null,
    badge: { en: "In development 🛠️", th: "อยู่ระหว่างพัฒนา 🛠️" },
    title: { en: "Wireless Polygraph", th: "Wireless Polygraph" },
    desc: {
      en: "A wireless hardware project currently in development. Details will be shared later.",
      th: "โปรเจกต์ฮาร์ดแวร์ไร้สายที่กำลังพัฒนาอยู่ จะเปิดเผยรายละเอียดภายหลัง"
    },
    tags: ["Hardware"],
    links: []
  },

  /* -------------------------- AWARDS -------------------------- */
  {
    id: "cpe-shirt-2025", type: "award", year: 2025, color: "green", icon: "fa-shirt",
    img: null,
    images: ["images/cpe-shirt-winner.webp", "images/cpe-shirt-preorder.webp", "images/cpe-shirt-alt.webp"],
    badge: { en: "1st & 2nd Place 2025 🏆", th: "รางวัลที่ 1 และ 2 ปี 2025 🏆" },
    title: { en: "CPE Shirt Design Competition", th: "ประกวดออกแบบเสื้อวิศวกรรมคอมพิวเตอร์ (CPE)" },
    desc: {
      en: "Took both 1st and 2nd place in the Computer Engineering shirt design contest at Kasetsart University, Sriracha. The black-and-orange design was produced and sold through pre-order in August 2025.",
      th: "ได้รางวัลที่ 1 และที่ 2 จากการประกวดออกแบบเสื้อวิศวกรรมคอมพิวเตอร์ มหาวิทยาลัยเกษตรศาสตร์ ศรีราชา ดีไซน์สีดำ-ส้มถูกนำไปผลิตจริงและเปิดพรีออเดอร์ในเดือนสิงหาคม 2025"
    },
    tags: ["Design", "Illustration"],
    links: []
  },
  {
    id: "icpc2026", type: "award", year: 2026, color: "purple", icon: "fa-medal",
    img: null, images: null,
    badge: { en: "National Finalist 🚀", th: "เข้ารอบชิงระดับชาติ 🚀" },
    title: { en: "International Collegiate Programming Contest (ICPC) 2026", th: "การแข่งขันเขียนโปรแกรมระดับมหาวิทยาลัยนานาชาติ (ICPC) 2026" },
    desc: {
      en: "Competed at the national level in ICPC, working on algorithmic thinking, data structure optimization, and problem-solving under time pressure.",
      th: "เข้าแข่งขัน ICPC ระดับประเทศ ใช้ทักษะการคิดเชิงอัลกอริทึม การเลือกโครงสร้างข้อมูล และการแก้ปัญหาภายใต้เวลาจำกัด"
    },
    tags: ["Algorithms"],
    links: []
  },
  {
    id: "unity2026", type: "award", year: 2026, color: "pink", icon: "fa-gamepad",
    img: "images/unity-certificate.webp",
    badge: { en: "Course completed · Jul 2026 🎮", th: "ผ่านหลักสูตร · ก.ค. 2026 🎮" },
    title: { en: "Unity Basic: Game Development Fundamentals", th: "Unity Basic: Game Development Fundamentals" },
    desc: {
      en: "Completed the OpenIQ Education course under depa's Digital Career Skill Roadmap programme. Covers game development fundamentals in Unity: 3D/2D game mechanics, interactive environments, asset management, and C# scripting.",
      th: "ผ่านหลักสูตรของ OpenIQ Education ภายใต้โครงการ Digital Career Skill Roadmap ของ depa ครอบคลุมพื้นฐานการพัฒนาเกมใน Unity เช่น กลไกเกม 2D/3D สภาพแวดล้อมแบบโต้ตอบ การจัดการแอสเซ็ต และการเขียนสคริปต์ C#"
    },
    tags: ["Unity", "C#"],
    links: [{ href: "images/unity-certificate.webp", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } }]
  },
  {
    id: "hackathon2024", type: "award", year: 2024, color: "green", icon: "fa-shield-halved",
    img: null,
    badge: { en: "Participant 2024 💻", th: "ผู้เข้าร่วม 2024 💻" },
    title: { en: "Basic Web Security & BangMod Hackathon", th: "Basic Web Security และ BangMod Hackathon" },
    desc: {
      en: "Completed the SECPlayground Web Security training and took part in the BangMod Hackathon, gaining hands-on experience in rapid prototyping and teamwork.",
      th: "ผ่านการอบรม SECPlayground Web Security และเข้าร่วม BangMod Hackathon ได้ประสบการณ์ทำต้นแบบอย่างรวดเร็วและทำงานเป็นทีม"
    },
    tags: ["Web", "Teamwork"],
    links: []
  },
  {
    id: "itspecialist", type: "award", year: 2026, color: "blue", icon: "fa-certificate",
    img: null,
    badge: { en: "Perfect Score 1000/1000 🏆", th: "คะแนนเต็ม 1000/1000 🏆" },
    title: { en: "Information Technology Specialist: Software Development", th: "Information Technology Specialist: Software Development" },
    desc: {
      en: "Passed the Certiport (Pearson VUE) IT Specialist exam on 9 Aug 2026 with a perfect score of 1000/1000 (pass mark 700), scoring 100% in all five sections: core programming, software development principles, object-oriented programming, web applications and databases.",
      th: "สอบผ่านข้อสอบ IT Specialist ของ Certiport (Pearson VUE) เมื่อ 9 ส.ค. 2026 ด้วยคะแนนเต็ม 1000/1000 (เกณฑ์ผ่าน 700) ได้ 100% ทั้ง 5 ส่วน ได้แก่ พื้นฐานการเขียนโปรแกรม หลักการพัฒนาซอฟต์แวร์ OOP เว็บแอปพลิเคชัน และฐานข้อมูล"
    },
    tags: ["OOP", "Database", "Web"],
    links: [
      { href: "docs/it-specialist-software-development-certificate.pdf", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } },
      { href: "docs/it-specialist-score-report-redacted.pdf", icon: "fa-file-pdf", blank: true, label: { en: "Score Report (redacted)", th: "รายงานคะแนน (ปกปิดข้อมูลส่วนตัว)" } }
    ]
  }
];
