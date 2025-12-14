import { useState } from "react";
import { useSweetStore, Sweet } from "@/lib/store";
import { useLocation } from "wouter";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { 
  Trash2, 
  Edit, 
  Plus, 
  RefreshCcw,
  LayoutDashboard
} from "lucide-react";
import { AdminSweetForm } from "@/components/admin-sweet-form";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const { user, sweets, deleteSweet, restockSweet } = useSweetStore();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSweet, setEditingSweet] = useState<Sweet | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Protected Route Logic
  if (!user || user.role !== 'admin') {
    // In a real app we might redirect or show access denied
    // For this prototype, we'll redirect to login if not logged in, or home if user
    if (!user) {
        setTimeout(() => setLocation('/login'), 0);
        return null;
    }
    setTimeout(() => setLocation('/'), 0);
    return null;
  }

  const handleEdit = (sweet: Sweet) => {
    setEditingSweet(sweet);
    setIsFormOpen(true);
  };

  const handleCreate = () => {
    setEditingSweet(null);
    setIsFormOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deleteId) {
      deleteSweet(deleteId);
      setDeleteId(null);
      toast({ title: "Sweet deleted successfully" });
    }
  };

  const handleRestock = (id: string) => {
    restockSweet(id, 10);
    toast({ title: "Restocked 10 items" });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold flex items-center gap-2">
            <LayoutDashboard className="h-8 w-8 text-primary" />
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground">Manage your sweet inventory</p>
        </div>
        <Button onClick={handleCreate} className="shadow-lg hover:scale-105 transition-transform">
          <Plus className="mr-2 h-4 w-4" /> Add New Sweet
        </Button>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sweets.map((sweet) => (
              <TableRow key={sweet.id}>
                <TableCell>
                  <img src={sweet.image} alt={sweet.name} className="h-12 w-12 rounded-md object-cover bg-muted" />
                </TableCell>
                <TableCell className="font-medium">{sweet.name}</TableCell>
                <TableCell>{sweet.category}</TableCell>
                <TableCell>${sweet.price.toFixed(2)}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${sweet.quantity === 0 ? 'bg-destructive/10 text-destructive' : 'bg-secondary/20 text-secondary-foreground'}`}>
                    {sweet.quantity}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon" onClick={() => handleRestock(sweet.id)} title="Restock +10">
                      <RefreshCcw className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => handleEdit(sweet)} title="Edit">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => setDeleteId(sweet.id)} title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {sweets.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No sweets found. Add one to get started!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <AdminSweetForm 
        open={isFormOpen} 
        onOpenChange={setIsFormOpen} 
        sweetToEdit={editingSweet} 
      />

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the sweet from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
