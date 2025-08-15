import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCategorySchema, insertVendorSchema, insertCustomerSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Database,
  Plus,
  Edit,
  Trash2,
  Building,
  Users,
  Tag
} from "lucide-react";
import type { z } from "zod";

type CategoryFormData = z.infer<typeof insertCategorySchema>;
type VendorFormData = z.infer<typeof insertVendorSchema>;
type CustomerFormData = z.infer<typeof insertCustomerSchema>;

export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isVendorDialogOpen, setIsVendorDialogOpen] = useState(false);
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: categories } = useQuery({
    queryKey: ["/api/categories"],
  });

  const { data: vendors } = useQuery({
    queryKey: ["/api/vendors"],
  });

  const { data: customers } = useQuery({
    queryKey: ["/api/customers"],
  });

  const categoryForm = useForm<CategoryFormData>({
    resolver: zodResolver(insertCategorySchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  const vendorForm = useForm<VendorFormData>({
    resolver: zodResolver(insertVendorSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  const customerForm = useForm<CustomerFormData>({
    resolver: zodResolver(insertCustomerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (data: CategoryFormData) => {
      const response = await apiRequest("POST", "/api/categories", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category created", description: "New category has been added." });
      setIsCategoryDialogOpen(false);
      categoryForm.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create category.", variant: "destructive" });
    },
  });

  const createVendorMutation = useMutation({
    mutationFn: async (data: VendorFormData) => {
      const response = await apiRequest("POST", "/api/vendors", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vendors"] });
      toast({ title: "Vendor created", description: "New vendor has been added." });
      setIsVendorDialogOpen(false);
      vendorForm.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create vendor.", variant: "destructive" });
    },
  });

  const createCustomerMutation = useMutation({
    mutationFn: async (data: CustomerFormData) => {
      const response = await apiRequest("POST", "/api/customers", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/customers"] });
      toast({ title: "Customer created", description: "New customer has been added." });
      setIsCustomerDialogOpen(false);
      customerForm.reset();
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create customer.", variant: "destructive" });
    },
  });

  const tabs = [
    { id: "general", label: "General", icon: SettingsIcon },
    { id: "categories", label: "Categories", icon: Tag },
    { id: "vendors", label: "Vendors", icon: Building },
    { id: "customers", label: "Customers", icon: Users },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="p-6 space-y-6" data-testid="settings-page">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">
          Settings
        </h1>
        <p className="text-gray-600 mt-1" data-testid="page-subtitle">
          Manage your system preferences and configurations
        </p>
      </div>

      <div className="flex space-x-6">
        {/* Sidebar */}
        <div className="w-64 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`tab-${tab.id}`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === "general" && (
            <Card className="card-shadow" data-testid="general-settings">
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="company-name">Company Name</Label>
                    <Input id="company-name" defaultValue="InventoryMS" data-testid="company-name" />
                  </div>
                  <div>
                    <Label htmlFor="currency">Default Currency</Label>
                    <Input id="currency" defaultValue="USD" data-testid="currency" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input id="timezone" defaultValue="UTC-5 (Eastern)" data-testid="timezone" />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="auto-backup" data-testid="auto-backup" />
                  <Label htmlFor="auto-backup">Enable automatic backups</Label>
                </div>
                <Button data-testid="save-general">Save Changes</Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "categories" && (
            <Card className="card-shadow" data-testid="categories-settings">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Product Categories</CardTitle>
                <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="add-category-button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Category
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Category</DialogTitle>
                      <DialogDescription>
                        Create a new product category for better organization.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...categoryForm}>
                      <form onSubmit={categoryForm.handleSubmit((data) => createCategoryMutation.mutate(data))} className="space-y-4">
                        <FormField
                          control={categoryForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Category Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Electronics" {...field} data-testid="category-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={categoryForm.control}
                          name="description"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Description</FormLabel>
                              <FormControl>
                                <Input placeholder="Category description" {...field} value={field.value || ""} data-testid="category-description" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsCategoryDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={createCategoryMutation.isPending}>
                            {createCategoryMutation.isPending ? "Creating..." : "Create"}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(categories) ? categories.map((category: any) => (
                    <div key={category.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`category-${category.id}`}>
                      <div>
                        <h3 className="font-medium" data-testid={`category-name-${category.id}`}>
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-600" data-testid={`category-description-${category.id}`}>
                          {category.description}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" data-testid={`edit-category-${category.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`delete-category-${category.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )) : null}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "vendors" && (
            <Card className="card-shadow" data-testid="vendors-settings">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Vendors</CardTitle>
                <Dialog open={isVendorDialogOpen} onOpenChange={setIsVendorDialogOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="add-vendor-button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Vendor
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Vendor</DialogTitle>
                      <DialogDescription>
                        Add a new vendor to your supplier network.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...vendorForm}>
                      <form onSubmit={vendorForm.handleSubmit((data) => createVendorMutation.mutate(data))} className="space-y-4">
                        <FormField
                          control={vendorForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Vendor Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Vendor name" {...field} data-testid="vendor-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={vendorForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="vendor@example.com" {...field} value={field.value || ""} data-testid="vendor-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={vendorForm.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input placeholder="+1-555-0123" {...field} value={field.value || ""} data-testid="vendor-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={vendorForm.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Address</FormLabel>
                              <FormControl>
                                <Input placeholder="Vendor address" {...field} value={field.value || ""} data-testid="vendor-address" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsVendorDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={createVendorMutation.isPending}>
                            {createVendorMutation.isPending ? "Creating..." : "Create"}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(vendors) ? vendors.map((vendor: any) => (
                    <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`vendor-${vendor.id}`}>
                      <div>
                        <h3 className="font-medium" data-testid={`vendor-name-${vendor.id}`}>
                          {vendor.name}
                        </h3>
                        <p className="text-sm text-gray-600" data-testid={`vendor-email-${vendor.id}`}>
                          {vendor.email}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" data-testid={`edit-vendor-${vendor.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`delete-vendor-${vendor.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )) : null}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "customers" && (
            <Card className="card-shadow" data-testid="customers-settings">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Customers</CardTitle>
                <Dialog open={isCustomerDialogOpen} onOpenChange={setIsCustomerDialogOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="add-customer-button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Customer
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Customer</DialogTitle>
                      <DialogDescription>
                        Add a new customer to your client database.
                      </DialogDescription>
                    </DialogHeader>
                    <Form {...customerForm}>
                      <form onSubmit={customerForm.handleSubmit((data) => createCustomerMutation.mutate(data))} className="space-y-4">
                        <FormField
                          control={customerForm.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Customer Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Customer name" {...field} data-testid="customer-name" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={customerForm.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="customer@example.com" {...field} value={field.value || ""} data-testid="customer-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={customerForm.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input placeholder="+1-555-0123" {...field} value={field.value || ""} data-testid="customer-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={customerForm.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Address</FormLabel>
                              <FormControl>
                                <Input placeholder="Customer address" {...field} value={field.value || ""} data-testid="customer-address" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="flex justify-end space-x-2">
                          <Button type="button" variant="outline" onClick={() => setIsCustomerDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" disabled={createCustomerMutation.isPending}>
                            {createCustomerMutation.isPending ? "Creating..." : "Create"}
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.isArray(customers) ? customers.map((customer: any) => (
                    <div key={customer.id} className="flex items-center justify-between p-4 border rounded-lg" data-testid={`customer-${customer.id}`}>
                      <div>
                        <h3 className="font-medium" data-testid={`customer-name-${customer.id}`}>
                          {customer.name}
                        </h3>
                        <p className="text-sm text-gray-600" data-testid={`customer-email-${customer.id}`}>
                          {customer.email}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" data-testid={`edit-customer-${customer.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" data-testid={`delete-customer-${customer.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )) : null}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "notifications" && (
            <Card className="card-shadow" data-testid="notifications-settings">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="low-stock">Low Stock Alerts</Label>
                    <p className="text-sm text-gray-600">Get notified when products are running low</p>
                  </div>
                  <Switch id="low-stock" defaultChecked data-testid="low-stock-notifications" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="new-orders">New Order Notifications</Label>
                    <p className="text-sm text-gray-600">Get notified when new orders are placed</p>
                  </div>
                  <Switch id="new-orders" defaultChecked data-testid="new-order-notifications" />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="email-reports">Weekly Email Reports</Label>
                    <p className="text-sm text-gray-600">Receive weekly summary reports via email</p>
                  </div>
                  <Switch id="email-reports" data-testid="email-reports" />
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "security" && (
            <Card className="card-shadow" data-testid="security-settings">
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" data-testid="current-password" />
                </div>
                <div>
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" data-testid="new-password" />
                </div>
                <div>
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" data-testid="confirm-password" />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="two-factor" data-testid="two-factor" />
                  <Label htmlFor="two-factor">Enable two-factor authentication</Label>
                </div>
                <Button data-testid="update-password">Update Password</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}