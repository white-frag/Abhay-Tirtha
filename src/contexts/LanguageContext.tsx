import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'hi' | 'bn';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    home: 'Home',
    about: 'About',
    sevaPrograms: 'Seva Programs',
    donate: 'Donate',
    progress: 'Progress',
    gallery: 'Gallery',
    contact: 'Contact',
    donateNow: 'Donate Now',
    heroTagline: 'A Monumental Offering of Love to Srila Prabhupada',
    projectOverview: 'Project Overview',
    quickContribution: 'Choose Your Seva',
    pioneerMember: 'Pioneer Member',
    divineMember: 'Divine Member',
    prabhupadaSevak: 'Srila Prabhupada Sevak',
    knowMore: 'Know More',
    contribute: 'Contribute',
    fundsRaised: 'Funds Raised',
    target: 'Target',
    ourVision: 'Our Vision',
    rollOfHonour: 'Roll of Honour',
    constructionUpdates: 'Construction Updates',
    upcomingEvents: 'Upcoming Events',
    spiritualContent: 'Spiritual Content',
    followUs: 'Follow Us',
    quickLinks: 'Quick Links',
    contactUs: 'Contact Us',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    donationPolicy: 'Donation Policy',
    allRightsReserved: 'All rights reserved.',
  },
  hi: {
    home: 'होम',
    about: 'परिचय',
    sevaPrograms: 'सेवा कार्यक्रम',
    donate: 'दान करें',
    progress: 'प्रगति',
    gallery: 'गैलरी',
    contact: 'संपर्क',
    donateNow: 'अभी दान करें',
    heroTagline: 'श्रील प्रभुपाद के प्रति प्रेम की एक स्मारकीय अर्पण',
    projectOverview: 'परियोजना अवलोकन',
    quickContribution: 'अपनी सेवा चुनें',
    pioneerMember: 'पायनियर सदस्य',
    divineMember: 'दिव्य सदस्य',
    prabhupadaSevak: 'श्रील प्रभुपाद सेवक',
    knowMore: 'और जानें',
    contribute: 'योगदान दें',
    fundsRaised: 'एकत्रित धनराशि',
    target: 'लक्ष्य',
    ourVision: 'हमारा विजन',
    rollOfHonour: 'सम्मान सूची',
    constructionUpdates: 'निर्माण अपडेट',
    upcomingEvents: 'आगामी कार्यक्रम',
    spiritualContent: 'आध्यात्मिक सामग्री',
    followUs: 'हमें फॉलो करें',
    quickLinks: 'त्वरित लिंक',
    contactUs: 'संपर्क करें',
    privacyPolicy: 'गोपनीयता नीति',
    termsConditions: 'नियम और शर्तें',
    donationPolicy: 'दान नीति',
    allRightsReserved: 'सर्वाधिकार सुरक्षित।',
  },
  bn: {
    home: 'হোম',
    about: 'সম্পর্কে',
    sevaPrograms: 'সেবা কর্মসূচি',
    donate: 'দান করুন',
    progress: 'অগ্রগতি',
    gallery: 'গ্যালারি',
    contact: 'যোগাযোগ',
    donateNow: 'এখনই দান করুন',
    heroTagline: 'শ্রীল প্রভুপাদের প্রতি ভালোবাসার এক স্মারক নিবেদন',
    projectOverview: 'প্রকল্প সংক্ষিপ্ত বিবরণ',
    quickContribution: 'আপনার সেবা নির্বাচন করুন',
    pioneerMember: 'পাইওনিয়ার সদস্য',
    divineMember: 'ডিভাইন সদস্য',
    prabhupadaSevak: 'শ্রীল প্রভুপাদ সেবক',
    knowMore: 'আরও জানুন',
    contribute: 'অবদান রাখুন',
    fundsRaised: 'সংগৃহীত তহবিল',
    target: 'লক্ষ্য',
    ourVision: 'আমাদের দৃষ্টি',
    rollOfHonour: 'সম্মান তালিকা',
    constructionUpdates: 'নির্মাণ আপডেট',
    upcomingEvents: 'আসন্ন ইভেন্ট',
    spiritualContent: 'আধ্যাত্মিক বিষয়বস্তু',
    followUs: 'আমাদের অনুসরণ করুন',
    quickLinks: 'দ্রুত লিংক',
    contactUs: 'যোগাযোগ করুন',
    privacyPolicy: 'গোপনীয়তা নীতি',
    termsConditions: 'নিয়ম ও শর্তাবলী',
    donationPolicy: 'দান নীতি',
    allRightsReserved: 'সমস্ত অধিকার সংরক্ষিত।',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
