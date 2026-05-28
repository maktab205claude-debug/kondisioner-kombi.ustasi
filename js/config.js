// config.js - Vüsal Usta | Kombi və Kondisioner Təmiri

window.CONFIG = {
  // ============================================
  // TELEFON NÖMRƏLƏRİ (Vüsal Usta)
  // ============================================
  PHONE_NUMBER: "+994554770327",
  WHATSAPP_NUMBER: "994554770327",
  CONTACT_EMAIL: "info@kombiustasi.az",
  
  // ============================================
  // EmailJS - Pulsuz form göndərmə üçün
  // Qeydiyyat: https://www.emailjs.com/
  // ============================================
  // 1. EmailJS saytında hesab yaradın
  // 2. EmailJS-də Email Service yaradın (Gmail, Outlook və.s.)
  // 3. Email Template yaradın
  // 4. Aşağıdakı məlumatları daxil edin
  EMAILJS_PUBLIC_KEY: "YOUR_PUBLIC_KEY_HERE",
  EMAILJS_SERVICE_ID: "YOUR_SERVICE_ID_HERE",
  EMAILJS_TEMPLATE_ID: "YOUR_TEMPLATE_ID_HERE",
  
  // EmailJS aktiv/disaktiv (true = istifadə et, false = söndür)
  EMAILJS_ENABLED: false,
  
  // ============================================
  // Google Analytics 4 (GA4)
  // https://analytics.google.com/
  // ============================================
  // 1. Google Analytics saytında hesab yaradın
  // 2. Yeni property yaradın (GA4)
  // 3. Measurement ID-ni (G-XXXXXXXXXX) aşağıya yapışdırın
  GA_MEASUREMENT_ID: "G-XXXXXXXXXX",
  GA_ENABLED: false,
  
  // ============================================
  // Google Ads Conversion Tracking
  // https://ads.google.com/
  // ============================================
  // 1. Google Ads hesabınızda conversion yaradın
  // 2. Conversion ID və label-ni aşağıya yapışdırın
  ADS_CONVERSION_ID: "AW-XXXXXXXXXX",
  ADS_CONVERSION_LABEL: "XXXXXXXXXX",
  ADS_ENABLED: false,
  
  // ============================================
  // Meta Pixel (Facebook/Instagram)
  // https://business.facebook.com/adsmanager/pixel
  // ============================================
  // 1. Meta Events Manager-də Pixel yaradın
  // 2. Pixel ID-ni (XXXXXXXXXXXXXXX) aşağıya yapışdırın
  META_PIXEL_ID: "XXXXXXXXXXXXXXX",
  META_PIXEL_ENABLED: false,
  
  // ============================================
  // Şəkil Path-ləri (tam düzəldilmiş)
  // ============================================
  IMAGES: {
    logo: "images/logo.webp",
    ogImage: "images/og-image.webp",
    favicon: "images/favicon.ico",
    
    // Hero şəkilləri
    heroKombi: "images/hero-kombi.webp",
    heroKondisioner: "images/hero-kondisioner.webp",
    
    // Kombi şəkilləri
    kombiTemir: "images/kombi-temir.webp",
    kombiTemiriBaki: "images/kombi-temiri-baki.webp",
    kombiQurasdirma: "images/kombi-quraşdirma.webp",
    kombiUstasiBaki: "images/kombi-ustasi-baki.webp",
    
    // Kondisioner şəkilləri
    kondisionerTemir: "images/kondisioner-temir.webp",
    kondisionerTemiriBaki: "images/kondisioner-temiri-baki.webp",
    kondisionerQaz: "images/kondisioner-qaz.webp",
    kondisionerQazBaki: "images/kondisioner-qaz-baki.webp",
    kondisionerUstasiBaki: "images/kondisioner-ustasi-baki.webp",
    
    // Vüsal Usta şəkilləri
    vusalUstaProfile: "images/vusal-usta-profile.webp",
    vusalUstaHero: "images/vusal-usta-hero.webp",
    vusalUstaTemir: "images/vusal-usta-temir.webp",
    vusalUstaQazDoldurma: "images/vusal-usta-qaz-doldurma.webp",
    vusalUstaKondisioner: "images/vusal-usta-kondisioner-temir.webp",
    vusalUstaQurasdirma: "images/vusal-usta-quraşdirma.webp",
    
    // Rayon ustaları (Elvin, Rəşad, Fərid, Kamran)
    elvinUsta: "images/elvin-usta.webp",
    resadUsta: "images/resad-usta.webp",
    feridUsta: "images/ferid-usta.webp",
    kamranUsta: "images/kamran-usta.webp"
  },
  
  // ============================================
  // Sayt Məlumatları
  // ============================================
  SITE: {
    name: "Vüsal Usta - Kombi və Kondisioner Təmiri",
    shortName: "Vüsal Usta",
    domain: "www.kombiustasi.az",
    description: "Bakıda peşəkar kombi təmiri və kondisioner təmiri xidməti. 12+ il təcrübə, zəmanətli xidmət.",
    keywords: "kombi ustası bakı, kondisioner ustası, kombi təmiri, kondisioner təmiri, qaz doldurma"
  },
  
  // ============================================
  // Xidmət Qiymətləri (Yenilənə bilər)
  // ============================================
  PRICES: {
    kombiTemiri: "35-75 AZN",
    kombiYuyulmasi: "50 AZN",
    kombiServis: "35 AZN",
    kombiQurasdirma: "100 AZN+",
    kondisionerTemiri: "35-70 AZN",
    kondisionerYuyulmasi: "40 AZN",
    kondisionerQaz: "50-90 AZN",
    kondisionerQurasdirma: "80 AZN+"
  },
  
  // ============================================
  // İş Saatları
  // ============================================
  WORKING_HOURS: {
    weekdays: "09:00 - 21:00",
    weekend: "09:00 - 21:00",
    emergency: "24/7 təcili yardım"
  },
  
  // ============================================
  // Zəmanət Məlumatı
  // ============================================
  WARRANTY: {
    duration: "6 ay",
    description: "Bütün təmir və quraşdırma işlərinə 6 ay zəmanət verilir."
  }
};

// ============================================
// Konsola çıxarma (debag üçün)
// ============================================
if (console && console.log) {
  console.log("✅ CONFIG yükləndi - Vüsal Usta");
  console.log("📞 Telefon: " + window.CONFIG.PHONE_NUMBER);
  console.log("🌐 Sayt: " + window.CONFIG.SITE.domain);
}