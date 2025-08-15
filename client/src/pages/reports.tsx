import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";
import { 
  Download, 
  TrendingUp, 
  DollarSign, 
  Package, 
  Users,
  Calendar,
  BarChart3
} from "lucide-react";

export default function Reports() {
  const { data: products } = useQuery({
    queryKey: ["/api/products"],
  });

  const { data: salesOrders } = useQuery({
    queryKey: ["/api/sales-orders"],
  });

  const { data: purchaseOrders } = useQuery({
    queryKey: ["/api/purchase-orders"],
  });

  const { data: categories } = useQuery({
    queryKey: ["/api/categories"],
  });

  // Sample data for reports
  const monthlyRevenueData = [
    { month: 'Jan', revenue: 12000, profit: 4000 },
    { month: 'Feb', revenue: 19000, profit: 6500 },
    { month: 'Mar', revenue: 15000, profit: 5200 },
    { month: 'Apr', revenue: 22000, profit: 7800 },
    { month: 'May', revenue: 18000, profit: 6100 },
    { month: 'Jun', revenue: 25000, profit: 8900 },
  ];

  const topProductsData = [
    { name: 'Wireless Headphones', sales: 145, revenue: 14500 },
    { name: 'Bluetooth Speaker', sales: 98, revenue: 7840 },
    { name: 'Cotton T-Shirt', sales: 87, revenue: 1740 },
    { name: 'Programming Book', sales: 65, revenue: 2600 },
    { name: 'Garden Hose', sales: 45, revenue: 1350 },
  ];

  const inventoryValueData = categories?.map(category => ({
    name: category.name,
    value: products?.filter(p => p.categoryId === category.id)
      .reduce((sum, p) => sum + (p.stockLevel * parseFloat(p.cost)), 0) || 0,
  })) || [];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="p-6 space-y-6" data-testid="reports-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">
            Reports & Analytics
          </h1>
          <p className="text-gray-600 mt-1" data-testid="page-subtitle">
            Comprehensive insights into your business performance
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Select defaultValue="thisMonth">
            <SelectTrigger className="w-40" data-testid="date-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="thisWeek">This Week</SelectItem>
              <SelectItem value="thisMonth">This Month</SelectItem>
              <SelectItem value="thisQuarter">This Quarter</SelectItem>
              <SelectItem value="thisYear">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" data-testid="export-button">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-shadow" data-testid="revenue-metric">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="revenue-value">
              $25,000
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="orders-metric">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="orders-value">
              {(salesOrders?.length || 0) + (purchaseOrders?.length || 0)}
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+8.2%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="customers-metric">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="customers-value">
              248
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+3.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="inventory-metric">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="inventory-value">
              $42,890
            </div>
            <p className="text-xs text-muted-foreground">
              <span className="text-yellow-600">-2.3%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Revenue and Profit Chart */}
      <Card className="card-shadow" data-testid="revenue-profit-chart">
        <CardHeader>
          <CardTitle>Monthly Revenue vs Profit</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2} name="Revenue" />
                <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <Card className="card-shadow" data-testid="top-products-chart">
          <CardHeader>
            <CardTitle>Top Selling Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProductsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={120} />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Value Distribution */}
        <Card className="card-shadow" data-testid="inventory-distribution-chart">
          <CardHeader>
            <CardTitle>Inventory Value by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={inventoryValueData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {inventoryValueData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Value']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-shadow" data-testid="sales-summary">
          <CardHeader>
            <CardTitle>Sales Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Sales Orders</span>
                <span className="font-medium" data-testid="total-sales-orders">
                  {salesOrders?.length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pending Orders</span>
                <span className="font-medium" data-testid="pending-sales">
                  {salesOrders?.filter(o => o.status === 'pending').length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completed Orders</span>
                <span className="font-medium" data-testid="completed-sales">
                  {salesOrders?.filter(o => o.status === 'delivered').length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Average Order Value</span>
                <span className="font-medium" data-testid="avg-order-value">
                  ${salesOrders?.length ? 
                    (salesOrders.reduce((sum, o) => sum + parseFloat(o.totalAmount), 0) / salesOrders.length).toFixed(2) : 
                    '0.00'
                  }
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="inventory-summary">
          <CardHeader>
            <CardTitle>Inventory Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Products</span>
                <span className="font-medium" data-testid="total-products">
                  {products?.length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Low Stock Items</span>
                <span className="font-medium text-red-600" data-testid="low-stock-items">
                  {products?.filter(p => p.stockLevel <= p.reorderPoint).length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Out of Stock</span>
                <span className="font-medium text-red-600" data-testid="out-of-stock">
                  {products?.filter(p => p.stockLevel === 0).length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Categories</span>
                <span className="font-medium" data-testid="total-categories">
                  {categories?.length || 0}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}