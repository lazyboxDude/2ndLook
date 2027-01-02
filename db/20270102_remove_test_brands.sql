-- Protokoll: am 2027-01-02 auf die Datenbank angewendet. Nicht erneut ausführen.
-- Erfundene bzw. falsche Marken aus den ersten Testdaten, ohne Follower und Produkte.
with weg as (
  select id from public.brands where slug in
    ('overkill-berlin','nordkap-store','nordic-streetwear','ghostline-studios','fragrance-vault','maison-ambre')
), links as (
  delete from public.brand_retailers where brand_id in (select id from weg)
)
delete from public.brands where id in (select id from weg);
