create extension if not exists "pgcrypto";

drop table if exists invoices cascade;
drop table if exists order_status_history cascade;
drop table if exists order_items cascade;
drop table if exists orders cascade;
drop table if exists customer_addresses cascade;
drop table if exists customers cascade;
drop table if exists reviews cascade;
drop table if exists site_settings cascade;
drop table if exists activity_logs cascade;
drop table if exists products cascade;

create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  price numeric not null default 0 check (price >= 0),
  category text not null,
  image text,
  image_url text,
  stock integer not null default 999 check (stock >= 0),
  volume text,
  color text,
  recommended boolean not null default false,
  created_at timestamptz not null default now()
);

create table customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

create table customer_addresses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete cascade,
  address_line text not null,
  city text,
  postal_code text,
  google_place_id text,
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_id uuid not null references customers(id) on delete cascade,
  address_id uuid references customer_addresses(id) on delete set null,
  delivery_type text not null check (delivery_type in ('איסוף עצמי מהחנות', 'משלוח')),
  status text not null default 'ממתין לתשלום' check (status in ('ממתין לתשלום', 'שולם', 'הוזמן', 'בטיפול', 'יצא למשלוח', 'הושלם', 'בוטל')),
  total numeric not null default 0 check (total >= 0),
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  quantity integer not null check (quantity > 0),
  unit_price numeric not null default 0 check (unit_price >= 0)
);

create table order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  status text not null check (status in ('ממתין לתשלום', 'שולם', 'הוזמן', 'בטיפול', 'יצא למשלוח', 'הושלם', 'בוטל')),
  changed_at timestamptz not null default now()
);

create table invoices (
  id uuid primary key default gen_random_uuid(),
  order_id uuid unique not null references orders(id) on delete cascade,
  invoice_number text unique not null,
  pdf_url text,
  issued_at timestamptz not null default now(),
  total numeric not null default 0 check (total >= 0)
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now()
);

create table site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table activity_logs (
  id uuid primary key default gen_random_uuid(),
  action_type text not null,
  title text not null,
  description text,
  related_order_number text,
  created_at timestamptz not null default now()
);

insert into site_settings (key, value)
values ('ticker_messages', '{"messages":["משלוח חינם בקנייה מעל 500₪","ייעוץ מקצועי ללא עלות","מוצרי טמבור וכלי עבודה במקום אחד","שחר העוגן — צבעים, בנייה ושיפוץ"]}'::jsonb)
on conflict (key) do update set value = excluded.value, updated_at = now();

alter table products enable row level security;
alter table customers enable row level security;
alter table customer_addresses enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table order_status_history enable row level security;
alter table invoices enable row level security;
alter table reviews enable row level security;
alter table site_settings enable row level security;
alter table activity_logs enable row level security;

create policy "public read products" on products for select using (true);
create policy "public read reviews" on reviews for select using (true);
create policy "public insert reviews" on reviews for insert with check (true);
create policy "public read site settings" on site_settings for select using (true);
create policy "demo admin upsert site settings" on site_settings for all using (true) with check (true);
create policy "demo admin read activity logs" on activity_logs for select using (true);
create policy "demo admin insert activity logs" on activity_logs for insert with check (true);

-- Demo policies. In production, connect real admin auth and restrict orders by owner/admin.
create policy "demo insert customers" on customers for insert with check (true);
create policy "demo insert customer addresses" on customer_addresses for insert with check (true);
create policy "demo insert orders" on orders for insert with check (true);
create policy "demo insert order items" on order_items for insert with check (true);
create policy "demo insert order status history" on order_status_history for insert with check (true);
create policy "demo insert invoices" on invoices for insert with check (true);

create policy "demo admin read customers" on customers for select using (true);
create policy "demo admin read customer addresses" on customer_addresses for select using (true);
create policy "demo admin read orders" on orders for select using (true);
create policy "demo admin read order items" on order_items for select using (true);
create policy "demo admin read order status history" on order_status_history for select using (true);
create policy "demo admin read invoices" on invoices for select using (true);

create policy "demo admin update orders" on orders for update using (true) with check (true);
create policy "demo admin update invoices" on invoices for update using (true) with check (true);
