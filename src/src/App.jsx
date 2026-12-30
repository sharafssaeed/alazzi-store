
import { useEffect, useMemo, useState } from 'react';
import {
  ShoppingBag,
  Zap,
  ShieldCheck,
  Headphones,
  Menu,
  Search,
  Tag,
  Smartphone,
  Gamepad2,
  Wifi,
  CreditCard
} from 'lucide-react';

import { supabase } from './lib/supabase';

const fallbackProducts = [
  {
    id: 'p1',
    name: 'شحن رصيد ألعاب',
    category: 'ألعاب',
    description: 'اشحن حسابك بسرعة وأمان',
    price: 5,
    icon: 'game'
  },
  {
    id: 'p2',
    name: 'بطاقات Google Play',
    category: 'بطاقات رقمية',
    description: 'بطاقات رقمية متعددة الفئات',
    price: 10,
    icon: 'phone'
  },
  {
    id: 'p3',
    name: 'باقات إنترنت',
    category: 'إنترنت',
    description: 'باقات تناسب احتياجك اليومي',
    price: 3,
    icon: 'wifi'
  },
  {
    id: 'p4',
    name: 'خدمات وتطبيقات',
    category: 'خدمات رقمية',
    description: 'اشتراكات وخدمات رقمية متنوعة',
    price: 7,
    icon: 'card'
  }
];

const rates = {
  USD: 1,
  YER: 530,
  SAR: 3.75
};

const currencyNames = {
  USD: 'دولار أمريكي',
  YER: 'ريال يمني',
  SAR: 'ريال سعودي'
};

const icons = {
  game: Gamepad2,
  phone: Smartphone,
  wifi: Wifi,
  card: CreditCard
};

export default function App() {
  const [currency, setCurrency] = useState('YER');
  const [products, setProducts] = useState(fallbackProducts);
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!supabase) return;

    supabase
      .from('products')
      .select('id,name,category,description,price,currency,icon')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!error && data?.length) {
          setProducts(data);
        }
      });
  }, []);

  const visible = useMemo(() => {
    return products.filter(product =>
      `${product.name} ${product.category || ''} ${product.description || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [products, search]);

  const money = price => {
    const amount = Number(price || 0) * rates[currency];

    return (
      new Intl.NumberFormat('ar', {
        maximumFractionDigits: 2
      }).format(amount) +
      (currency === 'YER'
        ? ' ر.ي'
        : currency === 'SAR'
        ? ' ر.س'
        : ' $')
    );
  };

  const order = product => {
    const message =
      `مرحباً، أريد طلب: ${product.name}، السعر المعروض: ${money(product.price)}.`;

    const phone = import.meta.env.VITE_WHATSAPP_NUMBER;

    if (phone) {
      window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer'
      );
    } else {
      setNotice(
        'يرجى إضافة رقم واتساب المتجر لتفعيل الطلب المباشر.'
      );
    }
  };

  return (
    <div className="page">

      <div className="topline">
        ⚡ عروض وخصومات مميزة — شحنك الرقمي صار أسهل مع العزي
      </div>

      <header className="header">

        <a className="brand" href="#home">
          <span className="brand-mark">
            <Zap size={25} />
          </span>
          <span>
            <b>العزي</b>
            <small>للشحن الإلكتروني</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            الرئيسية
          </a>
          <a href="#products" onClick={() => setMenuOpen(false)}>
            المنتجات
          </a>
          <a href="#why" onClick={() => setMenuOpen(false)}>
            لماذا العزي؟
          </a>
        </nav>

        <div className="header-actions">

          <select
            aria-label="اختيار العملة"
            value={currency}
            onChange={e => setCurrency(e.target.value)}
          >
            {Object.keys(rates).map(c => (
              <option key={c} value={c}>
                {currencyNames[c]}
              </option>
            ))}
          </select>

          <a className="contact" href="#products">
            <ShoppingBag size={17} />
            تسوق الآن
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="القائمة"
          >
            <Menu />
          </button>

        </div>
      </header>

      <main>

        <section className="hero" id="home">

          <div className="hero-copy">

            <span className="eyebrow">
              <span className="live-dot" />
              وجهتك للخدمات الرقمية
            </span>

            <h1>
              كل شحناتك الرقمية
              <br />
              <em>في مكان واحد</em>
            </h1>

            <p>
              متجر العزي للشحن الإلكتروني —
              تجربة سهلة، خيارات متنوعة،
              وخدمة تهتم براحتك.
            </p>

            <div className="hero-buttons">
              <a className="primary" href="#products">
                اكتشف المنتجات ←
              </a>

              <a className="secondary" href="#why">
                تعرف علينا
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <b>24/7</b>
                <small>متاحون لخدمتك</small>
              </div>

              <div>
                <b>سريع</b>
                <small>تنفيذ الطلبات</small>
              </div>

              <div>
                <b>آمن</b>
                <small>اهتمام بتجربتك</small>
              </div>
            </div>

          </div>

          <div className="hero-art">

            <div className="glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="phone-card">

              <div className="phone-top" />

              <div className="phone-zap">
                <Zap size={54} fill="currentColor" />
              </div>

              <b>شحن فوري</b>
              <span>خدماتك الرقمية أقرب</span>

              <div className="phone-lines">
                <i />
                <i />
                <i />
              </div>

            </div>

            <div className="float-tag tag-a">
              <Zap size={16} />
              سريع وسهل
            </div>

            <div className="float-tag tag-b">
              <ShieldCheck size={17} />
              تجربة موثوقة
            </div>

          </div>
        </section>

        <section className="benefits" id="why">

          <div>
            <span className="benefit-icon">
              <Zap />
            </span>
            <b>سرعة في الخدمة</b>
            <small>نسعى لتنفيذ طلبك بأسرع وقت</small>
          </div>

          <div>
            <span className="benefit-icon">
              <ShieldCheck />
            </span>
            <b>تجربة موثوقة</b>
            <small>اهتمام بالتفاصيل ورضا العميل</small>
          </div>

          <div>
            <span className="benefit-icon">
              <Headphones />
            </span>
            <b>دعم ومتابعة</b>
            <small>نحن هنا لمساعدتك</small>
          </div>

        </section>

        <section className="products-section" id="products">

          <div className="section-heading">

            <div>
              <span className="section-kicker">
                تصفح المتجر
              </span>

              <h2>
                منتجات وخدمات <em>مختارة</em>
              </h2>

              <p>
                اختر الخدمة المناسبة لك واطلبها بسهولة.
              </p>
            </div>

            <div className="search-box">
              <Search size={18} />

              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="ابحث عن منتج..."
              />
            </div>

          </div>

          <div className="currency-note">
            <Tag size={16} />
            الأسعار معروضة بـ {currencyNames[currency]}
            — يمكنك تغيير العملة من أعلى الصفحة.
          </div>

          <div className="product-grid">

            {visible.map(product => {

              const Icon = icons[product.icon] || Smartphone;

              return (
                <article className="product-card" key={product.id}>

                  <div className="product-icon">
                    <Icon size={28} />
                  </div>

                  <span className="product-category">
                    {product.category || 'خدمات رقمية'}
                  </span>

                  <h3>{product.name}</h3>

                  <p>
                    {product.description || 'خدمة رقمية متاحة للطلب.'}
                  </p>

                  <div className="product-bottom">

                    <b>{money(product.price)}</b>

                    <button onClick={() => order(product)}>
                      اطلب الآن ←
                    </button>

                  </div>

                </article>
              );
            })}

            {!visible.length && (
              <div className="empty">
                لا توجد منتجات مطابقة لبحثك.
              </div>
            )}

          </div>
        </section>

        <section className="cta">

          <div>
            <span className="section-kicker">
              هل تحتاج مساعدة؟
            </span>

            <h2>
              نحن هنا لمساعدتك في اختيار خدمتك
            </h2>

            <p>
              تواصل مع فريق العزي للاستفسار عن المنتجات والطلبات.
            </p>
          </div>

          <a href="#products">
            ابدأ التسوق الآن ←
          </a>

        </section>

      </main>

      <footer>

        <a className="brand" href="#home">
          <span className="brand-mark">
            <Zap size={22} />
          </span>

          <span>
            <b>العزي</b>
            <small>للشحن الإلكتروني</small>
          </span>
        </a>

        <span>
          © {new Date().getFullYear()}
          متجر العزي. جميع الحقوق محفوظة.
        </span>

      </footer>

      {notice && (
        <div
          className="notice"
          role="status"
          onClick={() => setNotice('')}
        >
          {notice}
          <b>×</b>
        </div>
      )}

    </div>
  );
}
