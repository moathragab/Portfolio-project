import { Injectable, signal } from '@angular/core';
import {
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  SkillGroup,
  SocialLink,
  StatItem
} from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioDataService {

  // ================= 1. بياناتك الشخصية وصورتك =================
  readonly personalInfo = signal<PersonalInfo>({
    fullName: 'Moath ragab othman',                    // <-- عدّل اسمك
    brandLogo: 'DEV.PRO',                          // <-- الشعار النصي في الأعلى
    roles: [
      'مطور واجهات أمامية Angular',
      'مهندس برمجيات Full-Stack',
      'مصمم تجارب مستخدم إبداعية'
    ],
    bio: 'أبني تطبيقات ويب حديثة عالية الأداء تجمع بين جمال التصميم، سلاسة الحركة، وهندسة الكود النظيف.',
    avatarUrl: '/photo_2026-12-06_10-12-57.jpg',                                 // <-- ضع رابط صورتك أو 'images/profile.jpg'
    cvUrl: '#',                                    // <-- ضع رابط السيرة الذاتية PDF
    location: 'القاهرة، مصر',
    email: 'moathragab1234@gmail.com',               // <-- ضع بريدك الإلكتروني
    availabilityText: 'متاح للعمل الحر والمشاريع الجديدة'
  });

  // ================= 2. الإحصائيات السريعة =================
  readonly stats = signal<StatItem[]>([
    { value: '+3', label: 'سنوات خبرة' },
    { value: '+25', label: 'مشروع مكتمل' },
    { value: '+15', label: 'عميل سعيد' }
  ]);

  // ================= 3. المهارات =================
  readonly skillGroups = signal<SkillGroup[]>([
    {
      title: 'تطوير الواجهات الأمامية',
      skills: [
        { name: 'Angular & Signals', level: 95 },
        { name: 'TypeScript', level: 92 },
        { name: 'SCSS / Modern CSS', level: 90 },
        { name: 'RxJS & State Management', level: 88 }
      ]
    },
    {
      title: 'أدوات وهندسة البرمجيات',
      skills: [
        { name: 'Nx Monorepo Architecture', level: 85 },
        { name: 'Git & GitHub Workflows', level: 90 },
        { name: 'REST APIs & Integration', level: 88 },
        { name: 'UI/UX & Performance', level: 84 }
      ]
    }
  ]);

  // ================= 4. الخبرات العملية =================
  readonly experiences = signal<ExperienceItem[]>([
    {
      period: '2024 - الآن',
      role: 'مطور Angular أول',
      company: 'اسم الشركة أو عمل حر',
      summary: 'تصميم وبناء تطبيقات ويب معقدة باستخدام Angular Signals وهندسة Nx مع تحسين الأداء.'
    },
    {
      period: '2022 - 2024',
      role: 'مطور واجهات أمامية',
      company: 'اسم الشركة السابقة',
      summary: 'تطوير لوحات تحكم تفاعلية ومواقع متجاوبة مع التركيز على تجربة المستخدم.'
    }
  ]);

  // ================= 5. مشاريعك (ضع صورك وروابطك هنا) =================
  readonly projects = signal<ProjectItem[]>([
    {
      id: 'p1',
      title: 'منصة Linear-Guess لحل المصفوفات',
      category: 'تطبيقات ويب',
      description: 'تطبيق متكامل لحل المعادلات الخطية بخوارزمية غاوس مع قراءة الصور OCR وتصدير PDF.',
      imageUrl: '/photo_2026-12-06_10-12-57.jpg',                                // <-- ضع رابط الصورة أو 'images/project-1.jpg'
      tags: ['Angular', 'Nx', 'Tesseract.js', 'KaTeX'],
      liveUrl: 'https://example.com',              // <-- رابط المعاينة المباشرة
      githubUrl: 'https://github.com/username/repo' // <-- رابط GitHub
    },
    {
      id: 'p2',
      title: 'لوحة تحكم تحليلات ذكية',
      category: 'لوحات تحكم',
      description: 'نظام مراقبة بيانات لحظي برسوم بيانية تفاعلية وإدارة صلاحيات متقدمة.',
      imageUrl: '',                                // <-- ضع رابط الصورة أو 'images/project-2.jpg'
      tags: ['Angular', 'TypeScript', 'SCSS', 'Charts'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/username/repo'
    },
    {
      id: 'p3',
      title: 'متجر إلكتروني عصري',
      category: 'تطبيقات ويب',
      description: 'تجربة تسوق سريعة مع سلة مشتريات فورية وتصفية ذكية وبوابات دفع.',
      imageUrl: '',                                // <-- ضع رابط الصورة أو 'images/project-3.jpg'
      tags: ['Angular Signals', 'RxJS', 'Tailwind/SCSS'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/username/repo'
    }
  ]);

  // ================= 6. روابط التواصل الاجتماعي =================
  readonly socialLinks = signal<SocialLink[]>([
    { name: 'GitHub', url: 'https://github.com/username', handle: '@username' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/username', handle: '/in/username' },
    { name: 'X / Twitter', url: 'https://x.com/username', handle: '@username' },
    { name: 'WhatsApp', url: 'https://wa.me/201000000000', handle: 'تواصل مباشر' }
  ]);
}