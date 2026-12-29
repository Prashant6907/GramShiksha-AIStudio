import { StudyCenter } from '../types';

export const STUDY_CENTERS: StudyCenter[] = [
  {
    id: 'ctr-wardha',
    name: 'Pipri Community Reading Room',
    village: 'Pipri Meghe',
    district: 'Wardha',
    state: 'Maharashtra',
    schedule: {
      en: 'Mon–Sat · 4:00 PM to 7:00 PM',
      hi: 'सोम–शनि · शाम 4:00 से 7:00 बजे',
    },
    services: ['solar', 'offline-hub', 'mentor', 'library'],
    coordinator: 'Sunita Deshmukh',
    nextSession: {
      en: 'Saturday 10:00 AM — Class 10 Maths Practice',
      hi: 'शनिवार सुबह 10:00 बजे — कक्षा 10 गणित अभ्यास',
    },
  },
  {
    id: 'ctr-satara',
    name: 'Sahyadri Youth Study Point',
    village: 'Wai Taluka',
    district: 'Satara',
    state: 'Maharashtra',
    schedule: {
      en: 'Tue–Sun · 3:30 PM to 6:30 PM',
      hi: 'मंगल–रवि · दोपहर 3:30 से 6:30 बजे',
    },
    services: ['offline-hub', 'library'],
    coordinator: 'Mahesh Kulkarni',
    nextSession: {
      en: 'Sunday 9:30 AM — Offline Pack Sync & Book Exchange',
      hi: 'रविवार सुबह 9:30 बजे — ऑफ़लाइन पैक सिंक और पुस्तक आदान-प्रदान',
    },
  },
  {
    id: 'ctr-alwar',
    name: 'Aravalli Village Digital Hub',
    village: 'Thanagazi',
    district: 'Alwar',
    state: 'Rajasthan',
    schedule: {
      en: 'Mon–Fri · 2:00 PM to 6:00 PM',
      hi: 'सोम–शुक्र · दोपहर 2:00 से 6:00 बजे',
    },
    services: ['solar', 'offline-hub', 'mentor'],
    coordinator: 'Kavita Meena',
    nextSession: {
      en: 'Friday 4:00 PM — Safe Online Payments Workshop',
      hi: 'शुक्रवार शाम 4:00 बजे — सुरक्षित ऑनलाइन भुगतान कार्यशाला',
    },
  },
  {
    id: 'ctr-chittoor',
    name: 'Kuppam Science & Learning Corner',
    village: 'Ramakuppam',
    district: 'Chittoor',
    state: 'Andhra Pradesh',
    schedule: {
      en: 'Mon–Sat · 4:30 PM to 7:30 PM',
      hi: 'सोम–शनि · शाम 4:30 से 7:30 बजे',
    },
    services: ['solar', 'mentor', 'library'],
    coordinator: 'Prakash Reddy',
    nextSession: {
      en: 'Saturday 11:00 AM — Soil Testing & Plant Science Lab',
      hi: 'शनिवार सुबह 11:00 बजे — मिट्टी जाँच और पादप विज्ञान प्रयोग',
    },
  },
  {
    id: 'ctr-barabanki',
    name: 'Gomti Panchayat Library',
    village: 'Dewa Road',
    district: 'Barabanki',
    state: 'Uttar Pradesh',
    schedule: {
      en: 'Daily · 3:00 PM to 6:00 PM',
      hi: 'प्रतिदिन · दोपहर 3:00 से 6:00 बजे',
    },
    services: ['offline-hub', 'library', 'mentor'],
    coordinator: 'Ramesh Verma',
    nextSession: {
      en: 'Sunday 10:30 AM — Spoken English Practice Circle',
      hi: 'रविवार सुबह 10:30 बजे — अंग्रेज़ी बोलचाल अभ्यास समूह',
    },
  },
  {
    id: 'ctr-dumka',
    name: 'Santhal Solar Study Hall',
    village: 'Shikaripara',
    district: 'Dumka',
    state: 'Jharkhand',
    schedule: {
      en: 'Mon–Sat · 5:00 PM to 8:00 PM',
      hi: 'सोम–शनि · शाम 5:00 से 8:00 बजे',
    },
    services: ['solar', 'offline-hub'],
    coordinator: 'Meera Soren',
    nextSession: {
      en: 'Saturday 5:00 PM — Solar Lantern & Tablet Charging Hour',
      hi: 'शनिवार शाम 5:00 बजे — सोलर लैम्प व टैबलेट चार्जिंग समय',
    },
  },
];
