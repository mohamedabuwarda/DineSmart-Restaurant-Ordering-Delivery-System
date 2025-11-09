-- Create team_members table for managing restaurant team
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT NOT NULL,
  specialty TEXT NOT NULL,
  image_url TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

-- Allow everyone to view active team members
CREATE POLICY "Anyone can view active team members"
  ON public.team_members
  FOR SELECT
  USING (is_active = true OR has_role(auth.uid(), 'admin'));

-- Allow admins to manage team members
CREATE POLICY "Admins can manage team members"
  ON public.team_members
  FOR ALL
  USING (has_role(auth.uid(), 'admin'));

-- Create trigger for updated_at
CREATE TRIGGER update_team_members_updated_at
  BEFORE UPDATE ON public.team_members
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert initial team members
INSERT INTO public.team_members (name, role, bio, specialty, image_url, display_order, is_active)
VALUES 
  ('Marcus Anderson', 'Executive Chef', 'With over 15 years of culinary excellence, Marcus brings Michelin-starred expertise to every dish.', 'French Cuisine', '/team-chef.jpg', 1, true),
  ('Sarah Mitchell', 'Restaurant Manager', 'Sarah ensures every guest experience is exceptional with her attention to detail and warm hospitality.', 'Guest Relations', '/team-manager.jpg', 2, true),
  ('David Chen', 'Sous Chef', 'David''s innovative techniques and passion for flavor create unforgettable culinary experiences.', 'Asian Fusion', '/team-sous-chef.jpg', 3, true),
  ('Emma Laurent', 'Pastry Chef', 'Emma''s exquisite desserts are works of art that delight both the eyes and palate.', 'French Pastries', '/team-pastry-chef.jpg', 4, true),
  ('James Parker', 'Head Waiter', 'James leads our service team with professionalism and ensures impeccable dining service.', 'Fine Dining Service', '/team-waiter.jpg', 5, true),
  ('Maya Johnson', 'Head Barista', 'Maya''s expertise in coffee craftsmanship creates the perfect beverage experience for our guests.', 'Specialty Coffee', '/team-barista.jpg', 6, true);