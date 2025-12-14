import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Sweet, useSweetStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(2, "Category is required"),
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
  quantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  image: z.string().url("Must be a valid URL").or(z.string().min(1, "Image path is required")),
});

interface AdminSweetFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sweetToEdit?: Sweet | null;
}

// Updated Image Options
const IMAGE_OPTIONS = [
  { label: 'Donut', value: '/attached_assets/generated_images/pink_frosted_donut_with_sprinkles.png' },
  { label: 'Cupcake', value: '/attached_assets/generated_images/strawberry_cupcake_with_swirl_frosting.png' },
  { label: 'Macarons', value: '/attached_assets/generated_images/box_of_colorful_macarons.png' },
  { label: 'Truffle', value: '/attached_assets/generated_images/gourmet_chocolate_truffle.png' },
  { label: 'Lemon Tart', value: '/attached_assets/generated_images/lemon_meringue_tart_with_toasted_peaks.png' },
  { label: 'Eclair', value: '/attached_assets/generated_images/classic_chocolate_eclair.png' },
  { label: 'Lollipop', value: '/attached_assets/generated_images/swirly_rainbow_lollipop.png' },
  { label: 'Cheesecake', value: '/attached_assets/generated_images/new_york_cheesecake_slice.png' },
  { label: 'Gummy Bears', value: '/attached_assets/generated_images/colorful_gummy_bear_mix.png' },
];

export function AdminSweetForm({ open, onOpenChange, sweetToEdit }: AdminSweetFormProps) {
  const { addSweet, updateSweet } = useSweetStore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category: "Cupcakes",
      price: 0,
      quantity: 0,
      description: "",
      image: IMAGE_OPTIONS[0].value,
    },
  });

  useEffect(() => {
    if (sweetToEdit) {
      form.reset({
        name: sweetToEdit.name,
        category: sweetToEdit.category,
        price: sweetToEdit.price,
        quantity: sweetToEdit.quantity,
        description: sweetToEdit.description,
        image: sweetToEdit.image,
      });
    } else {
      form.reset({
        name: "",
        category: "Cupcakes",
        price: 0,
        quantity: 0,
        description: "",
        image: IMAGE_OPTIONS[0].value,
      });
    }
  }, [sweetToEdit, form]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (sweetToEdit) {
      updateSweet(sweetToEdit.id, values);
      toast({ title: "Sweet updated successfully" });
    } else {
      addSweet(values);
      toast({ title: "Sweet added successfully" });
    }
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{sweetToEdit ? "Edit Sweet" : "Add New Sweet"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Rainbow Cupcake" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Cupcakes" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price ($)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="quantity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Quantity</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe this delicious treat..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an image" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {IMAGE_OPTIONS.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="submit" className="w-full">
                {sweetToEdit ? "Update Sweet" : "Create Sweet"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
