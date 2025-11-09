-- Fix security linter warning: Set search_path for update_shopping_cart_updated_at function
-- Drop the trigger first, then recreate the function with CASCADE
DROP TRIGGER IF EXISTS update_shopping_carts_updated_at ON public.shopping_carts;
DROP FUNCTION IF EXISTS public.update_shopping_cart_updated_at() CASCADE;

CREATE OR REPLACE FUNCTION public.update_shopping_cart_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public;

-- Recreate the trigger
CREATE TRIGGER update_shopping_carts_updated_at
  BEFORE UPDATE ON public.shopping_carts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_shopping_cart_updated_at();