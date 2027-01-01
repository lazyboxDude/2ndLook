-- Protokoll: am 2027-01-01 auf die Datenbank angewendet. Nicht erneut ausführen.
-- 1) Erfundene Platzhalter-Produkte entfernen (exakte Liste)
delete from public.products where slug in (
  'ghost-cargo-pants','static-tee','concrete-cap','wool-overshirt','cuir-de-nuit',
  'santal-grau','fumee-blanche','nightwalker-hoodie','voltage-jacket','ambre-nomade');

-- 2) Pflichtangaben für echte Produkte
alter table public.products
  add column url text not null check (url ~ '^https://'),
  add column affiliate_url text check (affiliate_url ~ '^https://'),
  add column incoterm text not null check (incoterm in ('DDP','DDU')),
  alter column brand_id set not null,
  alter column status set default 'geprueft',
  alter column last_checked_at set default now(),
  alter column last_checked_at set not null;

-- 3) Deal-Regeln: Mode ab 25 %, Düfte ab 15 % Rabatt. Wird automatisch berechnet.
alter table public.products
  add column is_deal boolean not null generated always as (
    coalesce(
      status in ('gefallen','geprueft')
      and price <= was_price * case category when 'streetwear' then 0.75 else 0.85 end,
      false)
  ) stored;

create index products_brand_id_idx on public.products (brand_id);
create index products_retailer_id_idx on public.products (retailer_id);

comment on column public.products.is_deal is 'Automatisch: streetwear ab 25 %, duefte ab 15 % Rabatt. Nur true erscheint im Katalog.';
comment on column public.products.affiliate_url is 'Erst setzen, wenn ein Partnerprogramm besteht. Dann auch Datenschutz/Cookies prüfen.';
comment on column public.products.incoterm is 'DDP = inkl. Zoll & MwSt., DDU = Zoll & MwSt. kommen dazu.';

-- 4) Fehlende Zielmarken
insert into public.brands (slug, name, category) values
  ('hund-hund','Hund Hund','streetwear'),
  ('colorful-standard','Colorful Standard','streetwear'),
  ('asket','Asket','streetwear'),
  ('xerjoff','Xerjoff','duefte'),
  ('creed','Creed','duefte'),
  ('maison-francis-kurkdjian','Maison Francis Kurkdjian','duefte'),
  ('parfums-de-marly','Parfums de Marly','duefte')
on conflict (slug) do nothing;
