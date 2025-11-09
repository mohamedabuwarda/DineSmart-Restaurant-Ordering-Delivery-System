import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, LayoutDashboard } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

const AdminMenu = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: "1", name: "Margherita Pizza", description: "Classic pizza with tomato and mozzarella", price: 12.99, category: "Pizza", image: "" },
    { id: "2", name: "Beef Burger", description: "Juicy beef patty with fresh vegetables", price: 10.99, category: "Burgers", image: "" },
  ]);

  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const handleAdd = () => {
    if (!formData.name || !formData.price) {
      toast({ title: "Error", description: "Please fill in required fields", variant: "destructive" });
      return;
    }
    
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      category: formData.category || "Other",
      image: "",
    };
    
    setMenuItems([...menuItems, newItem]);
    toast({ title: "Success", description: "Menu item added successfully" });
    setFormData({ name: "", description: "", price: "", category: "" });
    setIsDialogOpen(false);
  };

  const handleEdit = () => {
    if (!editItem || !formData.name || !formData.price) {
      toast({ title: "Error", description: "Please fill in required fields", variant: "destructive" });
      return;
    }

    setMenuItems(menuItems.map(item => 
      item.id === editItem.id 
        ? { ...item, name: formData.name, description: formData.description, price: parseFloat(formData.price), category: formData.category }
        : item
    ));
    
    toast({ title: "Success", description: "Menu item updated successfully" });
    setEditItem(null);
    setFormData({ name: "", description: "", price: "", category: "" });
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
    toast({ title: "Success", description: "Menu item deleted successfully" });
  };

  const openEditDialog = (item: MenuItem) => {
    setEditItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditItem(null);
    setFormData({ name: "", description: "", price: "", category: "" });
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                <LayoutDashboard className="h-8 w-8" />
                Menu Management
              </h1>
              <p className="text-muted-foreground mt-2">Add, edit, or remove menu items</p>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gradient-primary text-white" onClick={openAddDialog}>
                  <Plus className="w-5 h-5 mr-2" />
                  Add Menu Item
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editItem ? "Edit Menu Item" : "Add New Menu Item"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Item name"
                    />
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
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <Input
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="Pizza, Burgers, Pasta..."
                    />
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={editItem ? handleEdit : handleAdd}
                  >
                    {editItem ? "Update Item" : "Add Item"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <span className="text-4xl">🍽️</span>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-xs text-muted-foreground">{item.category}</span>
                    </div>
                    <span className="text-xl font-bold text-primary">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{item.description}</p>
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
                      onClick={() => handleDelete(item.id)}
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
              <Button onClick={openAddDialog}>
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

export default AdminMenu;
