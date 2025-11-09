-- Create enum types
CREATE TYPE public.app_role AS ENUM ('customer', 'admin', 'driver', 'staff');
CREATE TYPE public.order_status AS ENUM ('pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled');
CREATE TYPE public.payment_method AS ENUM ('card', 'cash');
CREATE TYPE public.payment_status AS ENUM ('pending', 'completed', 'failed', 'refunded');

-- Create user_roles table (separate for security)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, role)
);

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT,
  address TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create restaurants table
CREATE TABLE public.restaurants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  address TEXT,
  phone TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create menu_categories table
CREATE TABLE public.menu_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create menu_items table
CREATE TABLE public.menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.menu_categories(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  restaurant_id UUID NOT NULL REFERENCES public.restaurants(id) ON DELETE CASCADE,
  status order_status DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_phone TEXT NOT NULL,
  payment_method payment_method NOT NULL,
  payment_status payment_status DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  menu_item_id UUID NOT NULL REFERENCES public.menu_items(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create delivery_assignments table
CREATE TABLE public.delivery_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
  driver_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  picked_up_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE
);

-- Create notifications table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check user roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all roles"
  ON public.user_roles FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for restaurants
CREATE POLICY "Anyone can view active restaurants"
  ON public.restaurants FOR SELECT
  USING (is_active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage restaurants"
  ON public.restaurants FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for menu_categories
CREATE POLICY "Anyone can view active categories"
  ON public.menu_categories FOR SELECT
  USING (is_active = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage categories"
  ON public.menu_categories FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for menu_items
CREATE POLICY "Anyone can view available items"
  ON public.menu_items FOR SELECT
  USING (is_available = true OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage menu items"
  ON public.menu_items FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for orders
CREATE POLICY "Customers can view their own orders"
  ON public.orders FOR SELECT
  USING (auth.uid() = customer_id OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Customers can create orders"
  ON public.orders FOR INSERT
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Admins and staff can update orders"
  ON public.orders FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

-- RLS Policies for order_items
CREATE POLICY "Users can view order items for their orders"
  ON public.order_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
      AND (orders.customer_id = auth.uid() OR public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'))
    )
  );

CREATE POLICY "Customers can insert order items"
  ON public.order_items FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_items.order_id
      AND orders.customer_id = auth.uid()
    )
  );

-- RLS Policies for delivery_assignments
CREATE POLICY "Drivers can view their assignments"
  ON public.delivery_assignments FOR SELECT
  USING (auth.uid() = driver_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage assignments"
  ON public.delivery_assignments FOR ALL
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Drivers can update their assignments"
  ON public.delivery_assignments FOR UPDATE
  USING (auth.uid() = driver_id);

-- RLS Policies for notifications
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- Create triggers for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_restaurants_updated_at
  BEFORE UPDATE ON public.restaurants
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_menu_items_updated_at
  BEFORE UPDATE ON public.menu_items
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for orders table
ALTER PUBLICATION supabase_realtime ADD TABLE public.orders;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;

-- Insert sample data
INSERT INTO public.restaurants (id, name, description, address, phone, image_url) VALUES
  (gen_random_uuid(), 'Burger Palace', 'Best burgers in town with fresh ingredients', '123 Main St, City', '+1 (555) 123-4567', null),
  (gen_random_uuid(), 'Pizza Haven', 'Authentic Italian pizza and pasta', '456 Oak Ave, City', '+1 (555) 234-5678', null),
  (gen_random_uuid(), 'Sushi Master', 'Fresh sushi and Japanese cuisine', '789 Pine Rd, City', '+1 (555) 345-6789', null);

-- Get restaurant IDs for categories
WITH restaurant_ids AS (
  SELECT id, name FROM public.restaurants LIMIT 3
)
INSERT INTO public.menu_categories (restaurant_id, name, description, display_order)
SELECT id, 'Burgers', 'Delicious burgers', 1 FROM restaurant_ids WHERE name = 'Burger Palace'
UNION ALL
SELECT id, 'Sides', 'Tasty side dishes', 2 FROM restaurant_ids WHERE name = 'Burger Palace'
UNION ALL
SELECT id, 'Pizza', 'Traditional pizzas', 1 FROM restaurant_ids WHERE name = 'Pizza Haven'
UNION ALL
SELECT id, 'Pasta', 'Fresh pasta dishes', 2 FROM restaurant_ids WHERE name = 'Pizza Haven'
UNION ALL
SELECT id, 'Sushi', 'Fresh sushi rolls', 1 FROM restaurant_ids WHERE name = 'Sushi Master'
UNION ALL
SELECT id, 'Appetizers', 'Japanese appetizers', 2 FROM restaurant_ids WHERE name = 'Sushi Master';

-- Insert sample menu items
WITH burger_restaurant AS (
  SELECT id FROM public.restaurants WHERE name = 'Burger Palace' LIMIT 1
),
burger_category AS (
  SELECT id FROM public.menu_categories WHERE name = 'Burgers' LIMIT 1
)
INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price)
SELECT br.id, bc.id, 'Classic Burger', 'Juicy beef patty with fresh vegetables', 12.99
FROM burger_restaurant br, burger_category bc
UNION ALL
SELECT br.id, bc.id, 'Cheeseburger', 'Classic with melted cheddar cheese', 13.99
FROM burger_restaurant br, burger_category bc
UNION ALL
SELECT br.id, bc.id, 'Bacon Burger', 'Topped with crispy bacon', 14.99
FROM burger_restaurant br, burger_category bc;

WITH pizza_restaurant AS (
  SELECT id FROM public.restaurants WHERE name = 'Pizza Haven' LIMIT 1
),
pizza_category AS (
  SELECT id FROM public.menu_categories WHERE name = 'Pizza' LIMIT 1
)
INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price)
SELECT pr.id, pc.id, 'Margherita Pizza', 'Fresh mozzarella, tomatoes, and basil', 14.99
FROM pizza_restaurant pr, pizza_category pc
UNION ALL
SELECT pr.id, pc.id, 'Pepperoni Pizza', 'Classic pepperoni with mozzarella', 15.99
FROM pizza_restaurant pr, pizza_category pc
UNION ALL
SELECT pr.id, pc.id, 'Vegetarian Pizza', 'Fresh vegetables and cheese', 14.99
FROM pizza_restaurant pr, pizza_category pc;

WITH sushi_restaurant AS (
  SELECT id FROM public.restaurants WHERE name = 'Sushi Master' LIMIT 1
),
sushi_category AS (
  SELECT id FROM public.menu_categories WHERE name = 'Sushi' LIMIT 1
)
INSERT INTO public.menu_items (restaurant_id, category_id, name, description, price)
SELECT sr.id, sc.id, 'California Roll', 'Crab, avocado, and cucumber', 8.99
FROM sushi_restaurant sr, sushi_category sc
UNION ALL
SELECT sr.id, sc.id, 'Spicy Tuna Roll', 'Fresh tuna with spicy mayo', 9.99
FROM sushi_restaurant sr, sushi_category sc
UNION ALL
SELECT sr.id, sc.id, 'Dragon Roll', 'Eel and avocado with eel sauce', 12.99
FROM sushi_restaurant sr, sushi_category sc;