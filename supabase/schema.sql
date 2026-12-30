
-- =====================================
-- AL AZZI STORE DATABASE
-- متجر العزي للشحن الإلكتروني
-- =====================================

create extension if not exists pgcrypto;

-- جدول المنتجات
create table if not exists public.products (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    category text not null default 'خدمات رقمية',
    description text,
    price numeric(12,2) not null default 0,
    currency text not null default 'YER',
    icon text default 'phone',
    is_active boolean not null default true,
    created_at timestamptz not null default now()
);

-- فهرس المنتجات النشطة
create index if not exists products_active_idx
on public.products (is_active);

-- تفعيل الحماية
alter table public.products enable row level security;

-- السماح للزوار بمشاهدة المنتجات النشطة فقط
drop policy if exists "Public can view active products"
on public.products;

create policy "Public can view active products"
on public.products
for select
to anon, authenticated
using (is_active = true);

-- بيانات تجريبية أولية
insert into public.products
(name, category, description, price, currency, icon)
values
(
 'شحن رصيد ألعاب',
 'ألعاب',
 'اشحن حسابك بسرعة وأمان',
 5,
 'USD',
 'game'
),
(
 'بطاقات Google Play',
 'بطاقات رقمية',
 'بطاقات رقمية متعددة الفئات',
 10,
 'USD',
 'phone'
),
(
 'باقات إنترنت',
 'إنترنت',
 'باقات تناسب احتياجك اليومي',
 3,
 'USD',
 'wifi'
),
(
 'خدمات وتطبيقات',
 'خدمات رقمية',
 'اشتراكات وخدمات رقمية متنوعة',
 7,
 'USD',
 'card'
)
on conflict do nothing;
