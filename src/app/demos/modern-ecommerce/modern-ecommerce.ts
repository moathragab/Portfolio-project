import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../core/services/theme.service';

export interface StoreProduct {
  id: string;
  name: string;
  category: 'سماعات' | 'ساعات ذكية' | 'كاميرات' | 'إكسسوارات';
  price: number;
  oldPrice?: number;
  rating: number;
  icon: string;
  badge?: string;
  description: string;
}

export interface CartItem {
  product: StoreProduct;
  quantity: number;
}

const PRODUCTS: StoreProduct[] = [
  {
    id: 'nova-headphones',
    name: 'سماعات Axon Nova Pro',
    category: 'سماعات',
    price: 279,
    oldPrice: 329,
    rating: 4.9,
    icon: '🎧',
    badge: 'الأكثر مبيعاً',
    description: 'عزل ضوضاء نشط وبطارية تدوم 40 ساعة.'
  },
  {
    id: 'orbit-watch',
    name: 'ساعة Orbit الذكية',
    category: 'ساعات ذكية',
    price: 249,
    rating: 4.7,
    icon: '⌚',
    badge: 'جديد',
    description: 'شاشة AMOLED وتتبع صحي متكامل ومقاومة للماء.'
  },
  {
    id: 'axon-pods',
    name: 'سماعات Axon Pods',
    category: 'سماعات',
    price: 199,
    rating: 4.8,
    icon: '🎵',
    description: 'صوت مكاني نقي مع شحن لاسلكي سريع.'
  },
  {
    id: 'sonic-speaker',
    name: 'مكبر صوت Sonic 360',
    category: 'سماعات',
    price: 149,
    oldPrice: 179,
    rating: 4.5,
    icon: '🔊',
    description: 'صوت محيطي قوي بتصميم معدني مقاوم للصدمات.'
  },
  {
    id: 'mech-keyboard',
    name: 'لوحة مفاتيح ميكانيكية RGB',
    category: 'إكسسوارات',
    price: 179,
    rating: 4.8,
    icon: '⌨️',
    badge: 'للمطورين',
    description: 'مفاتيح صامتة سريعة الاستجابة واتصال لاسلكي مزدوج.'
  },
  {
    id: 'lens-camera',
    name: 'كاميرا Lens 4K الاحترافية',
    category: 'كاميرات',
    price: 499,
    rating: 4.9,
    icon: '📷',
    badge: 'خصم خاص',
    description: 'تصوير بدقة 4K 60fps مع تثبيت بصري ذكي.'
  },
  {
    id: 'tech-backpack',
    name: 'حقيبة لابتوب ذكية مضادة للماء',
    category: 'إكسسوارات',
    price: 89,
    rating: 4.4,
    icon: '🎒',
    description: 'منفذ شحن USB مدمج وتقسيم داخلي مبطن.'
  }
];

@Component({
  selector: 'app-modern-ecommerce',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './modern-ecommerce.html',
  styleUrl: './modern-ecommerce.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModernEcommerceComponent {
  protected readonly theme = inject(ThemeService);

  protected readonly githubUrl =
    'https://github.com/moathragab/Portfolio-project/tree/main/src/app/demos/modern-ecommerce';

  protected readonly categories = ['الكل', 'سماعات', 'ساعات ذكية', 'كاميرات', 'إكسسوارات'] as const;

  protected readonly searchQuery = signal('');
  protected readonly selectedCategory = signal<string>('الكل');
  protected readonly maxPrice = signal(550);
  protected readonly minRating = signal(0);

  protected readonly cartOpen = signal(false);
  protected readonly promoInput = signal('');
  protected readonly promoApplied = signal(false);
  protected readonly paymentMethod = signal<'card' | 'apple' | 'paypal'>('card');
  protected readonly orderConfirmed = signal(false);

  protected readonly cart = signal<CartItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
    { product: PRODUCTS[4], quantity: 1 }
  ]);

  protected readonly featuredProduct = PRODUCTS[0];

  protected readonly filteredProducts = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const cat = this.selectedCategory();
    const priceCap = this.maxPrice();
    const ratingMin = this.minRating();

    return PRODUCTS.filter(p => {
      if (cat !== 'الكل' && p.category !== cat) return false;
      if (p.price > priceCap) return false;
      if (p.rating < ratingMin) return false;
      if (query && !p.name.toLowerCase().includes(query) && !p.description.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });
  });

  protected readonly totalItems = computed(() =>
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  );

  protected readonly subtotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  protected readonly discount = computed(() =>
    this.promoApplied() ? Math.round(this.subtotal() * 0.1) : 0
  );

  protected readonly shipping = computed(() => {
    if (this.subtotal() === 0) return 0;
    return this.subtotal() >= 300 ? 0 : 15;
  });

  protected readonly total = computed(() =>
    Math.max(0, this.subtotal() - this.discount() + this.shipping())
  );

  getProductQty(productId: string): number {
    return this.cart().find(i => i.product.id === productId)?.quantity ?? 0;
  }

  addToCart(product: StoreProduct): void {
    this.orderConfirmed.set(false);
    this.cart.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      if (existing) {
        return items.map(i =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: string, delta: number): void {
    this.cart.update(items =>
      items
        .map(i => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter(i => i.quantity > 0)
    );
  }

  removeItem(productId: string): void {
    this.cart.update(items => items.filter(i => i.product.id !== productId));
  }

  applyPromo(): void {
    if (this.promoInput().trim().toUpperCase() === 'DEV10') {
      this.promoApplied.set(true);
    }
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('الكل');
    this.maxPrice.set(550);
    this.minRating.set(0);
  }

  checkout(): void {
    if (!this.cart().length) return;
    this.orderConfirmed.set(true);
    this.cart.set([]);
    this.promoApplied.set(false);
    this.promoInput.set('');
  }
}
