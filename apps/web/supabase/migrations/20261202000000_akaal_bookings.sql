-- Maple Auto Studio · bookings from the sibling shop, Akaal AutoHub
--
-- Akaal's website (prairiesites/akaal-autohub) saves its booking requests into
-- this same table, so the owner sees both shops in one admin and one phone app.
-- `brand` says which shop a booking is for; existing rows are Maple's.
-- Akaal confirms by text, so it also keeps the consent sentence the customer
-- ticked (CASL). Maple's own form doesn't collect one, so it stays nullable.

alter table public.bookings
  add column if not exists brand text not null default 'maple';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'bookings_brand_check') then
    alter table public.bookings
      add constraint bookings_brand_check check (brand in ('maple', 'akaal'));
  end if;
end $$;

alter table public.bookings
  add column if not exists sms_consent_text text;

create index if not exists bookings_brand_created_at_idx
  on public.bookings (brand, created_at desc);
