import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  computed,
  inject,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';

type Timeframe = '7d' | '30d' | '1y';
type DashboardTab = 'overview' | 'analytics' | 'ai' | 'users';
type UserRole = 'مدير النظام' | 'محلل بيانات' | 'مراقب';

interface ChartPoint {
  label: string;
  revenue: number;
  traffic: number;
}

interface DashboardUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  active: boolean;
}

interface AiInsight {
  tag: string;
  tone: 'indigo' | 'cyan' | 'emerald';
  title: string;
  detail: string;
}

const TIMEFRAME_DATA: Record<
  Timeframe,
  {
    users: string;
    usersDelta: string;
    revenue: number;
    revenueDelta: string;
    sessions: string;
    sessionsDelta: string;
    conversion: string;
    conversionDelta: string;
    sources: { name: string; pct: number; color: string }[];
    points: ChartPoint[];
  }
> = {
  '7d': {
    users: '18.4K',
    usersDelta: '+9.2%',
    revenue: 24800,
    revenueDelta: '+6.4%',
    sessions: '642K',
    sessionsDelta: '+11.8%',
    conversion: '4.3%',
    conversionDelta: '+0.8%',
    sources: [
      { name: 'بحث عضوي', pct: 46, color: '#06b6d4' },
      { name: 'دخول مباشر', pct: 28, color: '#6366f1' },
      { name: 'إحالات', pct: 16, color: '#3b82f6' },
      { name: 'تواصل اجتماعي', pct: 10, color: '#a855f7' }
    ],
    points: [
      { label: 'السبت', revenue: 32, traffic: 24 },
      { label: 'الأحد', revenue: 46, traffic: 34 },
      { label: 'الاثنين', revenue: 41, traffic: 38 },
      { label: 'الثلاثاء', revenue: 58, traffic: 45 },
      { label: 'الأربعاء', revenue: 52, traffic: 49 },
      { label: 'الخميس', revenue: 74, traffic: 62 },
      { label: 'الجمعة', revenue: 69, traffic: 58 }
    ]
  },
  '30d': {
    users: '84.7K',
    usersDelta: '+12.4%',
    revenue: 91500,
    revenueDelta: '+8.6%',
    sessions: '3.1M',
    sessionsDelta: '+15.1%',
    conversion: '4.8%',
    conversionDelta: '+1.2%',
    sources: [
      { name: 'بحث عضوي', pct: 45, color: '#06b6d4' },
      { name: 'دخول مباشر', pct: 30, color: '#6366f1' },
      { name: 'إحالات', pct: 15, color: '#3b82f6' },
      { name: 'تواصل اجتماعي', pct: 10, color: '#a855f7' }
    ],
    points: [
      { label: 'الأسبوع 1', revenue: 42, traffic: 30 },
      { label: 'الأسبوع 2', revenue: 55, traffic: 44 },
      { label: 'الأسبوع 3', revenue: 49, traffic: 40 },
      { label: 'الأسبوع 4', revenue: 78, traffic: 64 },
      { label: 'الأسبوع 5', revenue: 65, traffic: 54 },
      { label: 'الأسبوع 6', revenue: 88, traffic: 74 },
      { label: 'الأسبوع 7', revenue: 84, traffic: 70 }
    ]
  },
  '1y': {
    users: '942K',
    usersDelta: '+34.8%',
    revenue: 984200,
    revenueDelta: '+29.1%',
    sessions: '28.4M',
    sessionsDelta: '+41.2%',
    conversion: '5.4%',
    conversionDelta: '+1.9%',
    sources: [
      { name: 'بحث عضوي', pct: 52, color: '#06b6d4' },
      { name: 'دخول مباشر', pct: 24, color: '#6366f1' },
      { name: 'إحالات', pct: 14, color: '#3b82f6' },
      { name: 'تواصل اجتماعي', pct: 10, color: '#a855f7' }
    ],
    points: [
      { label: 'يناير', revenue: 28, traffic: 18 },
      { label: 'مارس', revenue: 52, traffic: 41 },
      { label: 'مايو', revenue: 46, traffic: 37 },
      { label: 'يوليو', revenue: 76, traffic: 62 },
      { label: 'سبتمبر', revenue: 64, traffic: 53 },
      { label: 'نوفمبر', revenue: 92, traffic: 79 },
      { label: 'ديسمبر', revenue: 86, traffic: 72 }
    ]
  }
};

const INSIGHT_SETS: AiInsight[][] = [
  [
    {
      tag: 'اكتشاف شذوذ',
      tone: 'indigo',
      title: 'ارتفاع غير معتاد في الزيارات',
      detail: 'قفزت زيارات الهواتف الذكية بنسبة +42% خلال الساعات الست الماضية من حملة البحث.'
    },
    {
      tag: 'توقع ذكي',
      tone: 'cyan',
      title: 'نمو متوقع في نهاية الأسبوع',
      detail: 'تشير النماذج إلى زيادة 28% في معدل التحويل بناءً على وتيرة الجلسات الحالية.'
    },
    {
      tag: 'توصية تحسين',
      tone: 'emerald',
      title: 'تبسيط صفحة الدفع السريع',
      detail: 'تقليل خطوات الدفع على الجوال قد يرفع الإيرادات الشهرية بنسبة +1.8%.'
    }
  ],
  [
    {
      tag: 'فرصة نمو',
      tone: 'cyan',
      title: 'أداء قوي لحركة الإحالات',
      detail: 'المستخدمون القادمون من الروابط المرجعية يقضون وقتاً أطول بنسبة 31% داخل التطبيق.'
    },
    {
      tag: 'تنبيه جودة',
      tone: 'indigo',
      title: 'انخفاض وقت الاستجابة',
      detail: 'تحسنت سرعة استجابة الخوادم إلى 118ms بعد تفعيل التخزين المؤقت للبيانات.'
    },
    {
      tag: 'توصية ذكيّة',
      tone: 'emerald',
      title: 'التركيز على المحتوى التقني',
      detail: 'المقالات التفاعلية تساهم في 61% من إجمالي الاشتراكات الجديدة هذا الشهر.'
    }
  ]
];

@Component({
  selector: 'app-smart-analytics',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './smart-analytics.html',
  styleUrl: './smart-analytics.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SmartAnalyticsComponent {
  protected readonly theme = inject(ThemeService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly githubUrl =
    'https://github.com/moathragab/Portfolio-project/tree/main/src/app/demos/smart-analytics';

  protected readonly activeTab = signal<DashboardTab>('overview');
  protected readonly timeframe = signal<Timeframe>('30d');
  protected readonly showRevenue = signal(true);
  protected readonly showTraffic = signal(true);
  protected readonly hoveredIndex = signal<number | null>(3);
  protected readonly liveMode = signal(true);
  protected readonly liveOffset = signal(0);
  protected readonly insightBatch = signal(0);
  protected readonly activityBars = signal<number[]>([35, 58, 44, 72, 61, 88, 53, 94, 67, 79, 48, 84]);

  protected readonly users = signal<DashboardUser[]>([
    { id: 1, name: 'معاذ رجب', email: 'moath@analytics.pro', role: 'مدير النظام', active: true },
    { id: 2, name: 'سارة أحمد', email: 'sara@analytics.pro', role: 'محلل بيانات', active: true },
    { id: 3, name: 'عمر خالد', email: 'omar@analytics.pro', role: 'محلل بيانات', active: true },
    { id: 4, name: 'ليلى محمود', email: 'laila@analytics.pro', role: 'مراقب', active: false }
  ]);

  protected readonly currentData = computed(() => TIMEFRAME_DATA[this.timeframe()]);

  protected readonly formattedRevenue = computed(() => {
    const base = this.currentData().revenue + this.liveOffset() * 120;
    return `$${base.toLocaleString('en-US')}`;
  });

  protected readonly currentInsights = computed(() => INSIGHT_SETS[this.insightBatch()]);

  protected readonly donutGradient = computed(() => {
    let acc = 0;
    const stops = this.currentData().sources.map(src => {
      const start = acc;
      acc += src.pct;
      return `${src.color} ${start}% ${acc}%`;
    });
    return `conic-gradient(${stops.join(', ')})`;
  });

  protected readonly chartGeometry = computed(() => {
    const pts = this.currentData().points;
    const width = 620;
    const height = 220;
    const padX = 24;
    const padY = 20;
    const usableW = width - padX * 2;
    const usableH = height - padY * 2;

    const coords = pts.map((p, idx) => {
      const x = padX + (idx / Math.max(1, pts.length - 1)) * usableW;
      const revY = padY + (1 - p.revenue / 100) * usableH;
      const trafY = padY + (1 - p.traffic / 100) * usableH;
      return { x, revY, trafY, ...p };
    });

    const revLine = coords.map(c => `${c.x},${c.revY}`).join(' ');
    const trafLine = coords.map(c => `${c.x},${c.trafY}`).join(' ');
    const baseBottom = height - padY;
    const revArea = `${padX},${baseBottom} ${revLine} ${width - padX},${baseBottom}`;
    const trafArea = `${padX},${baseBottom} ${trafLine} ${width - padX},${baseBottom}`;

    return { coords, revLine, trafLine, revArea, trafArea };
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const timer = setInterval(() => {
        if (!this.liveMode()) return;
        this.liveOffset.update(v => (v + 1) % 9);
        this.activityBars.update(bars =>
          bars.map((val, i) => {
            const delta = ((i + this.liveOffset()) % 3 === 0 ? 11 : -8);
            return Math.min(96, Math.max(22, val + delta));
          })
        );
      }, 1800);
      this.destroyRef.onDestroy(() => clearInterval(timer));
    }
  }

  setTab(tab: DashboardTab): void {
    this.activeTab.set(tab);
  }

  setTimeframe(tf: Timeframe): void {
    this.timeframe.set(tf);
    this.hoveredIndex.set(3);
  }

  toggleLive(): void {
    this.liveMode.update(v => !v);
  }

  cycleInsights(): void {
    this.insightBatch.update(i => (i + 1) % INSIGHT_SETS.length);
  }

  updateUserRole(userId: number, role: string): void {
    this.users.update(list =>
      list.map(u => (u.id === userId ? { ...u, role: role as UserRole } : u))
    );
  }

  toggleUserActive(userId: number): void {
    this.users.update(list =>
      list.map(u => (u.id === userId ? { ...u, active: !u.active } : u))
    );
  }
}
