-- Fix search_path for update_menu_item_rating function
CREATE OR REPLACE FUNCTION update_menu_item_rating()
RETURNS TRIGGER 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE menu_items
  SET 
    rating = (
      SELECT AVG(rating)::NUMERIC(2,1)
      FROM reviews
      WHERE menu_item_id = COALESCE(NEW.menu_item_id, OLD.menu_item_id)
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE menu_item_id = COALESCE(NEW.menu_item_id, OLD.menu_item_id)
    )
  WHERE id = COALESCE(NEW.menu_item_id, OLD.menu_item_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$;