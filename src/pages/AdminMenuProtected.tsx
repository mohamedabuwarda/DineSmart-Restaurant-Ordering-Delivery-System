import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, LogOut, BarChart3, Loader2, Upload, LayoutDashboard } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { getMenuItemImage } from "@/lib/menuImages";
import { toast } from "sonner";
import AdminHeader from "@/components/AdminHeader";

const AdminMenuProtected = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [editItem, setEditItem] = useState<any | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category_id: "",
  });

  useEffect(() => {
    checkAuth();
    loadCategories();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast.error("Please sign in to access the admin panel");
        navigate('/auth');
        return;
      }

      setUser(user);

      const { data: roles, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle();

      if (error || !roles) {
        toast.error("You don't have admin privileges");
        navigate('/');
        return;
      }

      setIsAdmin(true);
      loadMenuItems();
    } catch (error) {
      console.error('Auth error:', error);
      navigate('/auth');
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('menu_categories')
      .select('*')
      .order('display_order', { ascending: true });

    if (!error && data) {
      setCategories(data);
    }
  };

  const loadMenuItems = async () => {
    const { data, error } = await supabase
      .from('menu_items')
      .select(`
        *,
        menu_categories (name)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      toast.error("Failed to load menu items");
      return;
    }

    setMenuItems(data || []);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
    toast.success("Signed out successfully");
  };

  const handleAdd = async () => {
    if (!formData.name || !formData.price || !formData.category_id) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Get restaurant_id from first restaurant
    const { data: restaurant } = await supabase
      .from('restaurants')
      .select('id')
      .limit(1)
      .single();

    if (!restaurant) {
      toast.error("No restaurant found");
      return;
    }
    
    const { error } = await supabase
      .from('menu_items')
      .insert([
        {
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          category_id: formData.category_id,
          restaurant_id: restaurant.id,
          is_available: true,
        }
      ]);

    if (error) {
      toast.error(error.message);
      return;
    }
    
    toast.success("Menu item added successfully");
    setFormData({ name: "", description: "", price: "", category_id: "" });
    setIsDialogOpen(false);
    loadMenuItems();
  };

  const handleEdit = async () => {
    if (!editItem || !formData.name || !formData.price) {
      toast.error("Please fill in required fields");
      return;
    }

    const { error } = await supabase
      .from('menu_items')
      .update({
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        category_id: formData.category_id || editItem.category_id,
      })
      .eq('id', editItem.id);

    if (error) {
      toast.error(error.message);
      return;
    }
    
    toast.success("Menu item updated successfully");
    setEditItem(null);
    setFormData({ name: "", description: "", price: "", category_id: "" });
    setIsDialogOpen(false);
    loadMenuItems();
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    const { error } = await supabase
      .from('menu_items')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Menu item deleted successfully");
    loadMenuItems();
  };

  const openEditDialog = (item: any) => {
    setEditItem(item);
    setFormData({
      name: item.name,
      description: item.description || "",
      price: item.price.toString(),
      category_id: item.category_id || "",
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditItem(null);
    setFormData({ name: "", description: "", price: "", category_id: "" });
    setIsDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <AdminHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                <LayoutDashboard className="h-8 w-8" />
                Menu Management
              </h1>
              <p className="text-muted-foreground mt-2">Add, edit, or remove menu items from your database</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gradient-primary text-white" onClick={openAddDialog}>
                  <Plus className="w-5 h-5 mr-2" />
                  Add Menu Item
                </Button>
              </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editItem ? "Edit Menu Item" : "Add New Menu Item"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Item name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Price ($) *</label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="0.00"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <Select 
                    value={formData.category_id} 
                    onValueChange={(value) => setFormData({ ...formData, category_id: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Item description"
                    rows={3}
                  />
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Note:</strong> Images are automatically matched from your assets folder based on the item name. 
                    Make sure the name matches exactly with available images in your system.
                  </p>
                </div>
                <Button 
                  className="w-full" 
                  onClick={editItem ? handleEdit : handleAdd}
                  disabled={!formData.name || !formData.price || !formData.category_id}
                >
                  {editItem ? "Update Item" : "Add Item"}
                </Button>
              </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Total Items</p>
            <p className="text-3xl font-bold">{menuItems.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Categories</p>
            <p className="text-3xl font-bold">{categories.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Available Items</p>
            <p className="text-3xl font-bold">
              {menuItems.filter(item => item.is_available).length}
            </p>
            </Card>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuItems.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all">
              <div className="relative aspect-video bg-muted">
                <img 
                  src={getMenuItemImage(item.name, item.image_url)} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
                {!item.is_available && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-semibold">Unavailable</span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg line-clamp-1">{item.name}</h3>
                    <span className="text-xs text-muted-foreground">
                      {item.menu_categories?.name || 'No Category'}
                    </span>
                  </div>
                  <span className="text-xl font-bold text-primary whitespace-nowrap ml-2">
                    ${Number(item.price).toFixed(2)}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2 min-h-[40px]">
                  {item.description || 'No description'}
                </p>
                <div className="flex items-center gap-1 mb-4 text-sm text-muted-foreground">
                  <span>⭐ {item.rating?.toFixed(1) || '0.0'}</span>
                  <span>•</span>
                  <span>{item.review_count || 0} reviews</span>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => openEditDialog(item)}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleDelete(item.id, item.name)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
            ))}
          </div>

          {menuItems.length === 0 && (
          <Card className="p-12 text-center">
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold mb-2">No Menu Items</h3>
            <p className="text-muted-foreground mb-6">Get started by adding your first menu item</p>
            <Button onClick={openAddDialog} size="lg">
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Item
            </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMenuProtected;
