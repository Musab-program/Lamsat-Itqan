export interface CompanyInfo {
  name: string;
  fullName: string;
  subName: string;
  tagline: string;
  description: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  email: string;
  domain: string;
  address: string;
  workingHours: string;
  developer: {
    name: string;
    credit: string;
    phone: string;
    phoneDisplay: string;
    whatsappUrl: string;
    websiteUrl: string;
  };
}

export const companyInfo: CompanyInfo = {
  name: "لمسة إتقان",
  fullName: "مؤسسة لمسة إتقان للمقاولات العامة",
  subName: "دهانات وعوازل وديكورات وترميم وبناء مجالس وسواتر ومظلات",
  tagline: "لمسة معمارية تصنع الفرق، وإتقان يدوم لأجيال",
  description:
    "مؤسسة لمسة إتقان للمقاولات العامة بالرياض — تنفيذ أعمال الدهانات، العوازل، الديكورات، الترميم، بناء المجالس، والسواتر والمظلات بأعلى معايير الجودة والمواصفات في مدينة الرياض.",
  phone: "+966559540170",
  phoneDisplay: "055 954 0170",
  whatsapp: "+966559540170",
  whatsappDisplay: "055 954 0170",
  whatsappUrl: "https://wa.me/966559540170",
  email: "info@lamset-itqan.com",
  domain: "https://lamset-itqan.com",
  address: "الرياض - المملكة العربية السعودية (تنفيذ المشاريع في كافة أحياء الرياض)",
  workingHours: "السبت - الخميس: 7:00 صباحاً - 10:00 مساءً (استقبال الطلبات والرد السريع 24/7)",
  developer: {
    name: "MULTI CREATIVES",
    credit: "Designed & Developed by MULTI CREATIVES",
    phone: "+967779628873",
    phoneDisplay: "+967 779 628 873",
    whatsappUrl: "https://wa.me/967779628873",
    websiteUrl: "https://multi-creative.vercel.app/",
  },
};
