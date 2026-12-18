// ตั้งค่าส่วนติดต่อที่ป้องกันบอท / Bot-protected contact settings
// ดูขั้นตอนใน README.md  (See README.md for setup steps)
window.CONTACT_CONFIG = {
  // Site key จาก Cloudflare Turnstile (ใส่ได้ เพราะเป็นค่าสาธารณะ)
  // ทดสอบในเครื่องใช้ "1x00000000000000000000AA" (ผ่านเสมอ)
  TURNSTILE_SITE_KEY: "0x4AAAAAAG2M6n6PtX54MpkR",
  // URL ของ Cloudflare Worker ที่ deploy แล้ว เช่น "https://resume-contact.<your-name>.workers.dev"
  WORKER_URL: "https://resume-contact.myidisbacon2548.workers.dev/"
};
