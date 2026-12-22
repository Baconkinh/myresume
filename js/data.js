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
      en: "Served as a teaching assistant for 3 consecutive semesters (around 120 students per section), acting as the primary liaison. Provided on-site IT support and managed administrative workflows using MS Office.",
      th: "เป็นผู้ช่วยสอนต่อเนื่อง 3 ภาคการศึกษา (นิสิตประมาณ 120 คนต่อเซค) ทำหน้าที่ผู้ประสานงานหลัก ดูแลงานสนับสนุนด้าน IT หน้างาน และจัดการงานเอกสารด้วย MS Office"
    }
  },
  {
    icon: "fa-robot",
    title: { en: "Robotics Instructor", th: "ผู้สอนหุ่นยนต์" },
    org:   { en: "Quantummodus – Sriracha", th: "Quantummodus – ศรีราชา" },
    period:{ en: "Sep 2024 – Jun 2025", th: "ก.ย. 2024 – มิ.ย. 2025" },
    desc:  {
      en: "Instructed groups of about 8–10 children in fundamental robotics and programming concepts using LEGO education boards. Designed hands-on activities to foster logical thinking and problem-solving skills.",
      th: "สอนหุ่นยนต์และแนวคิดการเขียนโปรแกรมเบื้องต้นให้เด็กกลุ่มละประมาณ 8–10 คน ด้วยบอร์ด LEGO Education ออกแบบกิจกรรมลงมือทำเพื่อฝึกการคิดเชิงตรรกะและการแก้ปัญหา"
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
      en: "Planned graduate continuation after the bachelor's degree, to pursue deeper specialization in computer engineering.",
      th: "แผนศึกษาต่อระดับบัณฑิตศึกษาหลังจบปริญญาตรี เพื่อเจาะลึกด้านวิศวกรรมคอมพิวเตอร์เพิ่มเติม"
    }
  }
];

window.SKILLS = [
  "Python", "Java", "C++", "C#", "Flask", "MySQL", "SQLite",
  "Unity", "Figma", "Tinkercad", "Arduino", "ESP32", "Streamlit", "Flutter", "Wireshark", "OWASP ZAP", "MS Office",
  { en: "Problem Solving", th: "การแก้ปัญหา" }
];

// สายที่กำลังสนใจ / areas I'm exploring (ยังไม่ตัดสินใจเลือกสาย)
window.INTERESTS = [
  { en: "Cybersecurity", th: "ความมั่นคงปลอดภัยไซเบอร์" },
  { en: "Embedded Systems", th: "ระบบฝังตัว (Embedded)" },
  { en: "Networking", th: "เครือข่าย (Networking)" }
];

// วิชาที่เกี่ยวข้อง (เฉพาะวิชาที่เรียนจบแล้ว ไม่แสดงเกรด) / relevant completed coursework
window.COURSEWORK = [
  { en: "Introduction to Embedded Systems", th: "ระบบฝังตัวเบื้องต้น" },
  { en: "Embedded Systems Laboratory", th: "ปฏิบัติการระบบฝังตัว" },
  { en: "Digital Systems Design", th: "การออกแบบระบบดิจิทัล" },
  { en: "Computer Architecture and Organization", th: "สถาปัตยกรรมและการจัดระบบคอมพิวเตอร์" },
  { en: "Data Communications and Computer Networks", th: "การสื่อสารข้อมูลและเครือข่ายคอมพิวเตอร์" },
  { en: "Wireless and Mobile Networks", th: "เครือข่ายไร้สายและเคลื่อนที่" },
  { en: "Operating Systems", th: "ระบบปฏิบัติการ" },
  { en: "Algorithm Design and Analysis", th: "การออกแบบและวิเคราะห์ขั้นตอนวิธี" },
  { en: "Abstract Data Types and Problem Solving", th: "แบบชนิดข้อมูลนามธรรมและการแก้ปัญหา" },
  { en: "Database Systems", th: "ระบบฐานข้อมูล" },
  { en: "Application Development", th: "การพัฒนาโปรแกรมประยุกต์" }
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

  {
    id: "esp32", type: "project", year: 2026, color: "blue", icon: "fa-temperature-half",
    img: null,
    badge: { en: "Embedded 🔌", th: "Embedded 🔌" },
    title: { en: "ESP32 Embedded Systems Labs & Final Project", th: "แล็บระบบฝังตัว ESP32 และโปรเจกต์ปลายภาค" },
    desc: {
      en: "Course lab series on ESP32 with PlatformIO and Wokwi, covering SPI, I2C and OLED displays, done as pair work with a classmate; I wired the circuits and we shared the rest of the work. The final project reads a DHT22 temperature/humidity sensor and a potentiometer, shows live values on an SSD1306 OLED, and drives an LED with PWM in Auto and Manual modes.",
      th: "ชุดแล็บในรายวิชาระบบฝังตัวด้วย ESP32 ผ่าน PlatformIO และ Wokwi ครอบคลุม SPI, I2C และจอ OLED ทำเป็นงานคู่กับเพื่อน โดยฉันเป็นคนต่อวงจรและแบ่งงานส่วนที่เหลือกับเพื่อน โปรเจกต์ปลายภาคอ่านเซนเซอร์อุณหภูมิ/ความชื้น DHT22 และ potentiometer แสดงค่าบนจอ OLED SSD1306 และควบคุม LED ด้วย PWM ทั้งโหมด Auto และ Manual"
    },
    tags: ["ESP32", "C++", "PlatformIO"],
    links: [{ href: "project_esp32.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },
  {
    id: "cachesim", type: "project", year: 2026, color: "purple", icon: "fa-memory",
    img: null,
    badge: { en: "Computer Architecture 🧠", th: "สถาปัตยกรรมคอมพิวเตอร์ 🧠" },
    title: { en: "Advanced Hardware Cache Simulator", th: "Advanced Hardware Cache Simulator" },
    desc: {
      en: "A group project: an interactive web tool that simulates CPU cache memory for learning. Configure cache size, block size, associativity (direct-mapped, set-associative, fully associative) and LRU or random replacement, then watch hits, misses and the CPU-Cache-RAM data flow in a live dashboard.",
      th: "โปรเจกต์กลุ่ม: เครื่องมือเว็บแบบโต้ตอบที่จำลองหน่วยความจำแคชของ CPU เพื่อการเรียนรู้ ปรับขนาดแคช ขนาดบล็อก Associativity (Direct-mapped, Set-associative, Fully associative) และนโยบายแทนที่แบบ LRU หรือสุ่ม แล้วดู Hit/Miss และการไหลของข้อมูลระหว่าง CPU-Cache-RAM บน dashboard แบบเรียลไทม์"
    },
    tags: ["Python", "Streamlit", "Hardware"],
    links: [{ href: "project_cachesim.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },

  {
    id: "wep-rc4-lab", type: "project", year: 2026, color: "blue", icon: "fa-lock",
    img: null,
    badge: { en: "Course Lab", th: "แลปในวิชา" },
    title: { en: "WEP/RC4 Keystream Attack Lab", th: "แลปโจมตี WEP/RC4 หา Pre-shared Key" },
    desc: {
      en: "Lab for Data Communications and Computer Networks. Recovered the RC4 keystream from a known plaintext/ciphertext pair, then brute-forced the 5-byte pre-shared key using the IV. Wrote both a Python version and a faster multi-threaded C++ version.",
      th: "แลปวิชา Data Communications and Computer Networks ดึง RC4 keystream จาก plaintext/ciphertext ที่รู้ค่า แล้ว brute-force หา pre-shared key 5 ไบต์จาก IV เขียนทั้งเวอร์ชัน Python และเวอร์ชัน C++ แบบ multi-threaded ที่เร็วกว่า"
    },
    tags: ["Python", "C++", "Multi-threading", "Cryptography"],
    links: [{ href: "project_wep-rc4-lab.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },

  {
    id: "hsprojects", type: "project", year: 2023, color: "green", icon: "fa-code",
    img: null,
    badge: { en: "High School 🎒", th: "สมัยมัธยม 🎒" },
    title: { en: "High School Python & Arduino Projects", th: "โปรเจกต์ Python และ Arduino สมัยมัธยม" },
    desc: {
      en: "Small projects from high school: a YOLOv5 detector that identifies and counts fish species, a Tkinter GUI that calculates areas, a QR-code generator, and an Arduino fire alarm that lights an LED above 90 °C.",
      th: "โปรเจกต์เล็กๆ สมัยมัธยม ได้แก่ ระบบตรวจจับและนับชนิดปลาด้วย YOLOv5, โปรแกรม GUI คำนวณพื้นที่ด้วย Tkinter, โปรแกรมสร้าง QR code และอุปกรณ์เตือนไฟไหม้ด้วย Arduino ที่เปิดไฟ LED เมื่ออุณหภูมิเกิน 90 องศาเซลเซียส"
    },
    tags: ["Python", "YOLOv5", "Arduino"],
    links: [{ href: "project_hsprojects.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },
  {
    id: "pixeldressup", type: "project", year: 2026, color: "pink", icon: "fa-shirt",
    img: "images/pixel-dressup-screenshot.webp",
    badge: { en: "Just for Fun 🎀", th: "ทำเล่นๆ 🎀" },
    title: { en: "Pixel Dress-Up", th: "Pixel Dress-Up เกมแต่งตัวพิกเซล" },
    desc: {
      en: "A cute 8-bit pixel-art dress-up game that runs entirely in the browser from a single HTML file — no install needed. Mix and match faces, hairstyles, 30 outfits, head accessories and backgrounds with an HSB color picker, then save a picture of the result.",
      th: "เกมแต่งตัวตัวละครพิกเซลอาร์ต 8-bit เล่นได้ในเบราว์เซอร์จากไฟล์ HTML ไฟล์เดียว ไม่ต้องติดตั้งอะไร เลือกหน้าตา ทรงผม ชุด 30 แบบ ของแต่งหัว และฉากหลังได้ พร้อมจานสี HSB ปรับสีได้เอง แล้วบันทึกรูปผลลัพธ์ได้เลย"
    },
    tags: ["JavaScript", "HTML/CSS", "Game Dev"],
    links: [{ href: "project_pixeldressup.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
  },
  {
    id: "bookapi", type: "project", year: 2026, color: "purple", icon: "fa-book",
    img: null,
    badge: { en: "Full-Stack Practice 📚", th: "ฝึก Full-Stack 📚" },
    title: { en: "Book Store: React Frontend + Flask API with 3 Auth Methods", th: "ระบบร้านหนังสือ: React + Flask API ลองทำ Auth 3 แบบ" },
    desc: {
      en: "A small full-stack practice project: a React frontend showing a book catalog, backed by a Flask REST API. Built three separate versions of the API to compare authentication approaches: API-key based, session-based login, and JWT.",
      th: "โปรเจกต์ฝึก full-stack เล็กๆ ทำหน้าเว็บ React แสดงรายการหนังสือ เชื่อมกับ Flask REST API โดยทำ API ขึ้น 3 เวอร์ชันเพื่อเทียบวิธียืนยันตัวตนแบบต่างๆ ได้แก่ API key, session login และ JWT"
    },
    tags: ["React", "Flask", "Python", "Auth"],
    links: [{ href: "project_bookapi.html", icon: "fa-arrow-right", label: { en: "Explore Project", th: "ดูรายละเอียด" } }]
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
    img: "images/icpc-team.webp", images: null,
    badge: { en: "National Round Participant 🚀", th: "เข้าร่วมแข่งขันระดับชาติ 🚀" },
    title: { en: "International Collegiate Programming Contest (ICPC) 2026", th: "การแข่งขันเขียนโปรแกรมระดับมหาวิทยาลัยนานาชาติ (ICPC) 2026" },
    desc: {
      en: "Competed in ICPC with Team Fractsidus (Kasetsart University, Sriracha Campus), from the Eastern Regional Contest on 19 July 2026 to the national level. Practised algorithmic thinking, data structure optimization, and problem-solving under time pressure.",
      th: "แข่งขัน ICPC ในนามทีม Fractsidus (มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา) ตั้งแต่รอบภาคตะวันออกเมื่อ 19 ก.ค. 2026 จนถึงระดับประเทศ ใช้ทักษะการคิดเชิงอัลกอริทึม การเลือกโครงสร้างข้อมูล และการแก้ปัญหาภายใต้เวลาจำกัด"
    },
    tags: ["Algorithms"],
    links: [{ href: "images/icpc-certificate.webp", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } }]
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
    id: "hackathon2023", type: "award", year: 2023, color: "green", icon: "fa-shield-halved",
    img: "images/hackathon2023-certificate.webp",
    badge: { en: "Participant · High School 2023 🎒", th: "ผู้เข้าร่วม · สมัยมัธยม 2023 🎒" },
    title: { en: "BangMod Hackathon 2023", th: "BangMod Hackathon 2023" },
    desc: {
      en: "Took part in the BangMod Hackathon while in high school, gaining hands-on experience in rapid prototyping and teamwork. Also completed the SECPlayground Web Security training in 2024.",
      th: "เข้าร่วม BangMod Hackathon ตอนเรียนมัธยม ได้ประสบการณ์ทำต้นแบบอย่างรวดเร็วและทำงานเป็นทีม และผ่านการอบรม SECPlayground Web Security ในปี 2024"
    },
    tags: ["Hackathon", "Teamwork"],
    links: [{ href: "images/hackathon2023-certificate.webp", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } }]
  },
  {
    id: "smte2023", type: "award", year: 2023, color: "blue", icon: "fa-trophy",
    img: null,
    badge: { en: "Gold Medal · High School 🏅", th: "เหรียญทอง · สมัยมัธยม 🏅" },
    title: { en: "SMTE Network Academic Presentation (Computer): Regional 1st Runner-up", th: "การแข่งขันนำเสนอผลงานวิชาการเครือข่าย SMTE สาขาคอมพิวเตอร์: รองชนะเลิศอันดับ 1 ระดับภาค" },
    desc: {
      en: "Led a team in the regional academic project presentation of the Science, Mathematics, Technology and Environment special-classroom network (Lower Northern region, 2023) and won the Gold Medal as 1st runner-up in the Computer category.",
      th: "เป็นหัวหน้าทีมในการแข่งขันนำเสนอผลงานวิชาการของเครือข่ายห้องเรียนพิเศษวิทยาศาสตร์ คณิตศาสตร์ เทคโนโลยี และสิ่งแวดล้อม เขตภาคเหนือตอนล่าง ปี 2023 ได้รับเหรียญทอง รองชนะเลิศอันดับ 1 สาขาคอมพิวเตอร์"
    },
    tags: ["Leadership", "Presentation"],
    links: []
  },
  {
    id: "physicsbattle2023", type: "award", year: 2023, color: "green", icon: "fa-atom",
    img: "images/physics-battle-certificate.webp",
    badge: { en: "Bronze Medal · High School 🥉", th: "เหรียญทองแดง · สมัยมัธยม 🥉" },
    title: { en: "Physics Battle Problem Presentation (SMTE Network): Bronze Medal", th: "การนำเสนอโจทย์ฟิสิกส์สัประยุทธ์ เครือข่าย SMTE: เหรียญทองแดง" },
    desc: {
      en: "Won a Bronze Medal in the Physics Battle problem-presentation activity, a regional event for schools in the Lower Northern SMTE (Science-Math-Technology-Environment) special-classroom network, held at Tak Pittayakhom School.",
      th: "ได้รับเหรียญทองแดงในกิจกรรมการนำเสนอโจทย์ฟิสิกส์สัประยุทธ์ ของโรงเรียนในเครือข่ายโครงการห้องเรียนพิเศษ SMTE เครือข่ายภาคเหนือตอนล่าง จัดที่โรงเรียนตากพิทยาคม"
    },
    tags: ["Physics", "Teamwork"],
    links: [{ href: "images/physics-battle-certificate.webp", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } }]
  },

  {
    id: "silpa2022", type: "award", year: 2022, color: "pink", icon: "fa-medal",
    img: null,
    badge: { en: "2 Gold Medals · High School 🥇", th: "2 เหรียญทอง · สมัยมัธยม 🥇" },
    title: { en: "Student Arts & Crafts Competitions (District): Programming and Science Project", th: "งานศิลปหัตถกรรมนักเรียน ระดับเขต: เขียนโปรแกรมและโครงงานวิทยาศาสตร์" },
    desc: {
      en: "Won Gold Medals as 2nd runner-up in the Computer Programming competition for Grades 10-12 (70th edition) and in the Science Project competition for Grades 7-9 (69th edition, a flood-warning device).",
      th: "ได้รับเหรียญทอง รองชนะเลิศอันดับ 2 การแข่งขันเขียนโปรแกรมด้วยภาษาคอมพิวเตอร์ ระดับชั้น ม.4-ม.6 (ครั้งที่ 70) และการประกวดโครงงานวิทยาศาสตร์ ระดับชั้น ม.1-ม.3 (ครั้งที่ 69) หัวข้อเครื่องเตือนภัยน้ำล้น"
    },
    tags: ["Programming", "Science Project"],
    links: []
  },
  {
    id: "engquest2023", type: "award", year: 2023, color: "purple", icon: "fa-gears",
    img: "images/engineering-quest-certificate.webp",
    badge: { en: "Top 20 · High School 🚀", th: "20 ทีมสุดท้าย · สมัยมัธยม 🚀" },
    title: { en: "Engineering Quest 2023: Top 20", th: "Engineering Quest 2023: 20 ทีมสุดท้าย" },
    desc: {
      en: "Reached the Top 20 of an engineering problem-solving contest run by the Faculty of Engineering at King Mongkut's University of Technology Thonburi (KMUTT), after passing the team selection round. Also ranked 978th of 17,848 participants in an online coding practice test.",
      th: "เข้ารอบ 20 ทีมสุดท้ายของการแข่งขันตอบปัญหาวิศวกรรมศาสตร์ที่จัดโดยคณะวิศวกรรมศาสตร์ มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (บางมด) หลังผ่านรอบคัดเลือกทีม และได้อันดับที่ 978 จากผู้ทดสอบ 17,848 คนในแบบทดสอบเขียนโปรแกรมออนไลน์"
    },
    tags: ["Problem Solving"],
    links: [{ href: "images/engineering-quest-certificate.webp", icon: "fa-certificate", blank: true, label: { en: "View Certificate", th: "ดูใบรับรอง" } }]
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
  },
  {
    id: "certifications", type: "award", year: null, color: "purple", icon: "fa-graduation-cap",
    img: null,
    badge: { en: "14 items · 2020–2023 🎓", th: "14 รายการ · 2020–2023 🎓" },
    title: { en: "Online Courses, Workshops & Other Certificates", th: "คอร์สออนไลน์ เวิร์กชอป และใบรับรองอื่นๆ" },
    desc: {
      en: "A collection of shorter online courses, workshops, camps and competition-participation certificates picked up along the way — mostly during high school.",
      th: "รวมคอร์สออนไลน์ เวิร์กชอป ค่าย และใบรับรองการเข้าร่วมแข่งขันสั้นๆ ที่สะสมมาเรื่อยๆ ส่วนใหญ่สมัยมัธยม"
    },
    tags: ["Self-learning"],
    links: [{ href: "project_certifications.html", icon: "fa-arrow-right", label: { en: "View All", th: "ดูทั้งหมด" } }]
  }
];
