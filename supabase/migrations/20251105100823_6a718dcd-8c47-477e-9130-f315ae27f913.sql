-- Enable auto-confirm for email signups (non-production setting)
-- This will be configured separately via the auth config tool

-- Ensure profiles table has all needed fields for user dashboard
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS created_at timestamp with time zone DEFAULT now();

-- Create shopping carts table for cart persistence
CREATE TABLE IF NOT EXISTS public.shopping_carts (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.shopping_carts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own cart"
  ON public.shopping_carts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cart"
  ON public.shopping_carts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart"
  ON public.shopping_carts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cart"
  ON public.shopping_carts FOR DELETE
  USING (auth.uid() = user_id);

-- Create cart items table
CREATE TABLE IF NOT EXISTS public.cart_items (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  cart_id uuid NOT NULL REFERENCES public.shopping_carts(id) ON DELETE CASCADE,
  menu_item_id uuid NOT NULL REFERENCES public.menu_items(id) ON DELETE CASCADE,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their cart items"
  ON public.cart_items FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.shopping_carts
    WHERE shopping_carts.id = cart_items.cart_id
    AND shopping_carts.user_id = auth.uid()
  ));

CREATE POLICY "Users can insert their cart items"
  ON public.cart_items FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.shopping_carts
    WHERE shopping_carts.id = cart_items.cart_id
    AND shopping_carts.user_id = auth.uid()
  ));

CREATE POLICY "Users can update their cart items"
  ON public.cart_items FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.shopping_carts
    WHERE shopping_carts.id = cart_items.cart_id
    AND shopping_carts.user_id = auth.uid()
  ));

CREATE POLICY "Users can delete their cart items"
  ON public.cart_items FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM public.shopping_carts
    WHERE shopping_carts.id = cart_items.cart_id
    AND shopping_carts.user_id = auth.uid()
  ));

-- Add index for better performance
CREATE INDEX IF NOT EXISTS idx_cart_items_cart_id ON public.cart_items(cart_id);
CREATE INDEX IF NOT EXISTS idx_shopping_carts_user_id ON public.shopping_carts(user_id);

-- Update trigger for shopping_carts
CREATE OR REPLACE FUNCTION public.update_shopping_cart_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_shopping_carts_updated_at
  BEFORE UPDATE ON public.shopping_carts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_shopping_cart_updated_at();