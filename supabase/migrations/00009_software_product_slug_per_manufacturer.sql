-- Product URLs include the manufacturer; identical product names across brands are valid.
BEGIN;
ALTER TABLE public.software_products
  DROP CONSTRAINT IF EXISTS software_products_slug_key;
ALTER TABLE public.software_products
  DROP CONSTRAINT IF EXISTS software_products_manufacturer_slug_key;
ALTER TABLE public.software_products
  ADD CONSTRAINT software_products_manufacturer_slug_key UNIQUE (manufacturer_id, slug);
-- Deleting a brand must not silently delete its products and download items.
ALTER TABLE public.software_products
  DROP CONSTRAINT IF EXISTS software_products_manufacturer_id_fkey;
ALTER TABLE public.software_products
  ADD CONSTRAINT software_products_manufacturer_id_fkey
  FOREIGN KEY (manufacturer_id) REFERENCES public.software_manufacturers(id) ON DELETE RESTRICT;
COMMIT;
NOTIFY pgrst, 'reload schema';
