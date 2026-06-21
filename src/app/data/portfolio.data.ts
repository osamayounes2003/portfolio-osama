import { Project, ProjectScreenshot } from '../models/project.interface';

const img = (folder: string, file: string, alt: string, group?: string): ProjectScreenshot => ({
  url: `assets/images/projects/${folder}/${file}`,
  alt,
  group,
});

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'real-estate-consulting',
    name: 'Real Estate Consulting Support System',
    nameAr: 'نظام الاستشارات والدعم العقاري',
    description:
      'Cross-platform Flutter app connecting clients with real estate and legal consultants through direct communication, property search, appointments, and wallet management.',
    descriptionAr:
      'تطبيق Flutter متعدد المنصات يربط العملاء بمستشارين عقاريين وقانونيين عبر تواصل مباشر، بحث عن العقارات، المواعيد، وإدارة المحفظة.',
    language: 'Dart',
    status: 'completed',
    technologies: ['Flutter', 'Dart', 'GetX', 'Firebase Messaging', 'Clean Architecture', 'Dio', 'Retrofit'],
    githubUrl: 'https://github.com/BayanDerbas/Real-Estate-Consulting-Support-System',
    figmaUrl:
      'https://www.figma.com/design/xwR72mPLAYoIud46LtUxxX/Real-estate-consulting-and-support-system',
    featured: true,
    isLocal: true,
    displayType: 'mobile',
    screenshots: [
      img('real-estate', 'onboarding1.png', 'Onboarding', 'auth'),
      img('real-estate', 'signup1.png', 'Sign Up', 'auth'),
      img('real-estate', 'home.png', 'Home Screen', 'main'),
      img('real-estate', 'expert-home-screen.png', 'Expert Home', 'main'),
      img('real-estate', 'properties.png', 'Properties', 'main'),
      img('real-estate', 'filter-search-property.png', 'Property Search', 'main'),
      img('real-estate', 'my-appointments.png', 'Appointments', 'dashboard'),
      img('real-estate', 'wallet.png', 'Wallet', 'dashboard'),
      img('real-estate', 'profile.png', 'Profile', 'profile'),
      img('real-estate', 'chatscreen.png', 'Chat', 'communication'),
      img('real-estate', 'conversations.png', 'Conversations', 'communication'),
      img('real-estate', 'payment.png', 'Payment', 'dashboard'),
      img('real-estate', 'rating.png', 'Rating', 'main'),
    ],
  },
  {
    id: 'shaghlni-jobs',
    name: 'Shaghlni — Job Platform',
    nameAr: 'شغّلني — منصة التوظيف',
    description:
      'Flutter job platform enabling users to browse vacancies, apply with CV, manage company profiles, and receive notifications — built with clean UI and structured job flows.',
    descriptionAr:
      'منصة توظيف بـ Flutter تتيح تصفح الوظائف، التقديم بالسيرة الذاتية، إدارة ملفات الشركات، واستلام الإشعارات — بواجهات منظمة وتجربة مستخدم سلسة.',
    language: 'Dart',
    status: 'completed',
    technologies: ['Flutter', 'Dart', 'GetX', 'Clean Architecture', 'REST API'],
    featured: true,
    isLocal: true,
    displayType: 'mobile',
    screenshots: [
      img('shaghlni_jobs', 'welcome-page.jpg', 'Welcome', 'auth'),
      img('shaghlni_jobs', 'home.jpg', 'Home', 'main'),
      img('shaghlni_jobs', 'hom-filters.jpg', 'Filters', 'main'),
      img('shaghlni_jobs', 'search.jpg', 'Search', 'main'),
      img('shaghlni_jobs', 'job-requirements.jpg', 'Job Requirements', 'main'),
      img('shaghlni_jobs', 'job-application.jpg', 'Job Application', 'main'),
      img('shaghlni_jobs', 'apply-cv.jpg', 'Apply CV', 'main'),
      img('shaghlni_jobs', 'company-profile.jpg', 'Company Profile', 'profile'),
      img('shaghlni_jobs', 'user-profile.jpg', 'User Profile', 'profile'),
      img('shaghlni_jobs', 'notifications.jpg', 'Notifications', 'communication'),
      img('shaghlni_jobs', 'commons.jpg', 'Common Screens', 'main'),
    ],
  },
  {
    id: 'friends-cafeteria',
    name: "Friend's Cafeteria — Restaurant Website",
    nameAr: 'مطعم Friend\'s Cafeteria — موقع ويب',
    description:
      'Responsive restaurant web interface showcasing menu, branding, and online presence — designed for clarity and conversion on all screen sizes.',
    descriptionAr:
      'واجهة ويب متجاوبة لمطعم تعرض القائمة والهوية البصرية والحضور الرقمي — مصممة للوضوح والتحويل على جميع أحجام الشاشات.',
    language: 'Dart',
    status: 'completed',
    technologies: ['Flutter Web', 'Dart', 'Responsive UI'],
    featured: true,
    isLocal: true,
    displayType: 'web',
    screenshots: [
      img('friends_cafteria', 'resturant website.jpg', 'Restaurant Homepage', 'main'),
      img('friends_cafteria', 'returant website2.jpg', 'Restaurant Menu Page', 'main'),
    ],
  },
  {
    id: 'municipality',
    name: 'Municipality Management',
    nameAr: 'إدارة البلديات',
    description:
      'Flutter web application for complete municipality management — tracking employee processes and administrative workflows.',
    descriptionAr:
      'تطبيق Flutter ويب لإدارة البلديات بشكل كامل — متابعة عمليات الموظفين والسير الإداري.',
    language: 'Dart',
    status: 'completed',
    technologies: ['Flutter', 'Dart', 'GetX', 'Clean Architecture'],
    githubUrl: 'https://github.com/osamayounes2003/municipality',
    featured: false,
    isLocal: true,
    displayType: 'mobile',
    screenshots: [],
  },
  {
    id: 'Internet-Application-project',
    name: 'Files Management System',
    nameAr: 'نظام إدارة الملفات',
    description:
      'Collaborative file-sharing platform allowing groups or users to share files and track operations with accuracy and pagination support.',
    descriptionAr:
      'منصة مشاركة ملفات تتيح للمجموعات أو المستخدمين مشاركة الملفات وتتبع العمليات بدقة مع دعم التصفح paginated.',
    language: 'Dart',
    status: 'completed',
    technologies: ['Flutter', 'Dart', 'GetX', 'Firebase Messaging', 'MVC', 'Pagination'],
    githubUrl: 'https://github.com/osamayounes2003/Internet-Application-project',
    featured: false,
    isLocal: true,
    displayType: 'mobile',
    screenshots: [],
  },
];

export const UI_SHOWCASE_GROUPS = [
  { id: 'auth', labelEn: 'Authentication', labelAr: 'التسجيل والدخول' },
  { id: 'main', labelEn: 'Main Screens', labelAr: 'الشاشات الرئيسية' },
  { id: 'dashboard', labelEn: 'Dashboard', labelAr: 'لوحة التحكم' },
  { id: 'profile', labelEn: 'Profile', labelAr: 'الملف الشخصي' },
  { id: 'communication', labelEn: 'Communication', labelAr: 'التواصل' },
];

export const SKILLS = [
  { name: 'Flutter & Dart', level: 95, category: 'mobile' },
  { name: 'GetX / Bloc (Cubit)', level: 90, category: 'mobile' },
  { name: 'Clean Architecture', level: 88, category: 'architecture' },
  { name: 'REST APIs (Dio, Retrofit)', level: 90, category: 'backend' },
  { name: 'Firebase', level: 85, category: 'backend' },
  { name: 'Git / GitHub / GitLab CI', level: 92, category: 'tools' },
  { name: 'Java & PHP', level: 75, category: 'languages' },
  { name: 'C++', level: 70, category: 'languages' },
];

export const EXPERIENCE = [
  {
    title: 'Freelancer Flutter Developer',
    titleAr: 'مطور Flutter مستقل',
    company: 'Self-employed',
    companyAr: 'عمل حر',
    period: 'June 2024 — Present',
    periodAr: 'يونيو 2024 — حتى الآن',
    descriptionEn:
      'Delivering and maintaining cross-platform Android/iOS applications for clients — from UI/UX to API integration, state management, and production-ready releases.',
    descriptionAr:
      'تسليم وصيانة تطبيقات Android/iOS متعددة المنصات للعملاء — من الواجهات إلى ربط الـ API وإدارة الحالة والإصدارات الجاهزة للإنتاج.',
  },
];

export const PERSONAL_INFO = {
  name: 'Osama Al-younes',
  nameAr: 'أسامة علي اليونس',
  title: 'Software Engineer · Flutter Developer',
  titleAr: 'مهندس برمجيات · مطور Flutter',
  location: 'Damascus, Syria',
  locationAr: 'دمشق، سوريا',
};

export const SOCIAL_LINKS = {
  github: 'https://github.com/osamayounes2003',
  linkedin: 'https://www.linkedin.com/in/osama-alyounes-6998212b5/',
  email: 'osama2003younes@gmail.com',
  phone: '+963991090852',
  whatsapp: 'https://wa.me/963991090852',
};
