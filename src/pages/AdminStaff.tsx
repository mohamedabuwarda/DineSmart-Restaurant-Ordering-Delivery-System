import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AdminHeader from "@/components/AdminHeader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { UserPlus, Trash2, Shield, Users, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

const emailSchema = z.string().email("Invalid email address").max(255);

type StaffMember = {
  user_id: string;
  email: string;
  full_name: string;
  role: "admin" | "staff";
  created_at: string;
};

export default function AdminStaff() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newStaffEmail, setNewStaffEmail] = useState("");
  const [newStaffRole, setNewStaffRole] = useState<"admin" | "staff">("staff");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    checkAdminAndLoadStaff();
  }, []);

  const checkAdminAndLoadStaff = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      navigate("/auth");
      return;
    }

    // Check if user is admin
    const { data: roleData } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .single();

    if (!roleData) {
      toast.error("Access denied - Admin only");
      navigate("/");
      return;
    }

    setIsAdmin(true);
    await loadStaff();
  };

  const loadStaff = async () => {
    try {
      setLoading(true);
      
      // Get all users with roles (admin and staff)
      const { data: rolesData, error: rolesError } = await supabase
        .from("user_roles")
        .select("user_id, role, created_at")
        .in("role", ["admin", "staff"]);

      if (rolesError) throw rolesError;

      // Get profiles for these users
      const userIds = rolesData?.map(r => r.user_id) || [];
      
      const { data: profilesData, error: profilesError } = await supabase
        .from("profiles")
        .select("user_id, email, full_name")
        .in("user_id", userIds);

      if (profilesError) throw profilesError;

      // Combine the data
      const combinedData = rolesData?.map(role => {
        const profile = profilesData?.find(p => p.user_id === role.user_id);
        return {
          user_id: role.user_id,
          email: profile?.email || "N/A",
          full_name: profile?.full_name || "N/A",
          role: role.role as "admin" | "staff",
          created_at: role.created_at
        };
      }).filter(item => item.role === "admin" || item.role === "staff") || [];

      setStaff(combinedData);
    } catch (error: any) {
      console.error("Error loading staff:", error);
      toast.error("Failed to load staff members");
    } finally {
      setLoading(false);
    }
  };

  const handleAddStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email
    const validation = emailSchema.safeParse(newStaffEmail.trim());
    if (!validation.success) {
      toast.error(validation.error.errors[0].message);
      return;
    }

    setSubmitting(true);

    try {
      // Check if user exists in auth.users by looking up their profile
      const { data: existingProfile } = await supabase
        .from("profiles")
        .select("user_id")
        .eq("email", newStaffEmail.trim())
        .single();

      if (!existingProfile) {
        toast.error("No user found with this email. User must sign up first.");
        return;
      }

      // Check if already has a role
      const { data: existingRole } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", existingProfile.user_id)
        .in("role", ["admin", "staff"])
        .single();

      if (existingRole) {
        toast.error(`User already has ${existingRole.role} role`);
        return;
      }

      // Add the role
      const { error: roleError } = await supabase
        .from("user_roles")
        .insert([{
          user_id: existingProfile.user_id,
          role: newStaffRole as "admin" | "staff"
        }]);

      if (roleError) throw roleError;

      toast.success(`${newStaffRole} role assigned successfully`);
      setDialogOpen(false);
      setNewStaffEmail("");
      setNewStaffRole("staff");
      await loadStaff();
    } catch (error: any) {
      console.error("Error adding staff:", error);
      toast.error(error.message || "Failed to add staff member");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveStaff = async (userId: string, role: "admin" | "staff") => {
    if (!confirm(`Are you sure you want to remove this ${role}?`)) return;

    try {
      const { error } = await supabase
        .from("user_roles")
        .delete()
        .eq("user_id", userId)
        .eq("role", role);

      if (error) throw error;

      toast.success("Staff member removed successfully");
      await loadStaff();
    } catch (error: any) {
      console.error("Error removing staff:", error);
      toast.error("Failed to remove staff member");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <AdminHeader />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-3">
                <Users className="h-8 w-8" />
                Staff Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage admin and staff accounts
              </p>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gradient-primary text-white">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add Staff Member
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Staff Member</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleAddStaff} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="staff@example.com"
                      value={newStaffEmail}
                      onChange={(e) => setNewStaffEmail(e.target.value)}
                      required
                      maxLength={255}
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      User must have an existing account
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <Select
                      value={newStaffRole}
                      onValueChange={(value: "admin" | "staff") => setNewStaffRole(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Adding..." : "Add Staff Member"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Staff Members ({staff.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {staff.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No staff members found</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Add staff members to help manage your restaurant
                  </p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Added On</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {staff.map((member) => (
                      <TableRow key={member.user_id}>
                        <TableCell className="font-medium">
                          {member.full_name}
                        </TableCell>
                        <TableCell>{member.email}</TableCell>
                        <TableCell>
                          <Badge
                            variant={member.role === "admin" ? "default" : "secondary"}
                            className="flex items-center gap-1 w-fit"
                          >
                            {member.role === "admin" && <Shield className="h-3 w-3" />}
                            {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(member.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveStaff(member.user_id, member.role)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
