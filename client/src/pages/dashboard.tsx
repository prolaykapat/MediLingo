import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Package, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  ShoppingCart,
  Users,
  BarChart3,
  Plus
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

export default function Dashboard() {
  const { data: dashboardStats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard-stats"],
  });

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

  // Sample data for charts
  const salesVsPurchasesData = [
    { month: 'Jan', sales: 4000, purchases: 2400 },
    { month: 'Feb', sales: 3000, purchases: 1398 },
    { month: 'Mar', sales: 2000, purchases: 9800 },
    { month: 'Apr', sales: 2780, purchases: 3908 },
    { month: 'May', sales: 1890, purchases: 4800 },
    { month: 'Jun', sales: 2390, purchases: 3800 },
  ];

  const stockDistributionData = categories?.map(category => ({
    name: category.name,
    value: products?.filter(p => p.categoryId === category.id).length || 0,
  })) || [];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const lowStockProducts = products?.filter(p => p.stockLevel <= p.reorderPoint) || [];

  return (
    <div className="p-6 space-y-6" data-testid="dashboard-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900" data-testid="page-title">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1" data-testid="page-subtitle">
            Overview of your inventory management system
          </p>
        </div>
        <Button className="bg-primary hover:bg-primary/90" data-testid="quick-action-button">
          <Plus className="w-4 h-4 mr-2" />
          Quick Add
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-shadow" data-testid="total-products-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="total-products-value">
              {statsLoading ? "..." : dashboardStats?.totalProducts || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Active inventory items
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="total-sales-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="total-sales-value">
              ${statsLoading ? "..." : dashboardStats?.totalSales || "0.00"}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="total-purchases-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Purchases</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="total-purchases-value">
              ${statsLoading ? "..." : dashboardStats?.totalPurchases || "0.00"}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="low-stock-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600" data-testid="low-stock-value">
              {statsLoading ? "..." : dashboardStats?.lowStockItems || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Need reordering
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales vs Purchases Chart */}
        <Card className="card-shadow" data-testid="sales-purchases-chart">
          <CardHeader>
            <CardTitle>Monthly Sales vs Purchases</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesVsPurchasesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3B82F6" name="Sales" />
                  <Bar dataKey="purchases" fill="#10B981" name="Purchases" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Stock Distribution Chart */}
        <Card className="card-shadow" data-testid="stock-distribution-chart">
          <CardHeader>
            <CardTitle>Current Stock Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stockDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {stockDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Stock Notifications */}
      {lowStockProducts.length > 0 && (
        <Card className="card-shadow border-red-200 bg-red-50" data-testid="low-stock-notifications">
          <CardHeader>
            <CardTitle className="text-red-800 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-white rounded border" data-testid={`low-stock-item-${product.id}`}>
                  <div>
                    <p className="font-medium text-gray-900" data-testid={`product-name-${product.id}`}>
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-600" data-testid={`product-stock-${product.id}`}>
                      Current stock: {product.stockLevel} {product.unit} (Reorder at: {product.reorderPoint})
                    </p>
                  </div>
                  <Button size="sm" variant="outline" data-testid={`reorder-button-${product.id}`}>
                    Reorder
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-shadow" data-testid="recent-sales-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Sales Orders</CardTitle>
            <Button variant="ghost" size="sm" data-testid="view-all-sales">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {salesOrders?.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between" data-testid={`sales-order-${order.id}`}>
                  <div>
                    <p className="font-medium" data-testid={`order-number-${order.id}`}>
                      {order.orderNumber}
                    </p>
                    <p className="text-sm text-gray-600" data-testid={`order-date-${order.id}`}>
                      {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium" data-testid={`order-amount-${order.id}`}>
                      ${order.totalAmount}
                    </p>
                    <p className={`text-sm px-2 py-1 rounded text-center ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`} data-testid={`order-status-${order.id}`}>
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="card-shadow" data-testid="recent-purchases-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Purchase Orders</CardTitle>
            <Button variant="ghost" size="sm" data-testid="view-all-purchases">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {purchaseOrders?.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between" data-testid={`purchase-order-${order.id}`}>
                  <div>
                    <p className="font-medium" data-testid={`po-number-${order.id}`}>
                      {order.orderNumber}
                    </p>
                    <p className="text-sm text-gray-600" data-testid={`po-date-${order.id}`}>
                      {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium" data-testid={`po-amount-${order.id}`}>
                      ${order.totalAmount}
                    </p>
                    <p className={`text-sm px-2 py-1 rounded text-center ${
                      order.status === 'received' ? 'bg-green-100 text-green-800' :
                      order.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`} data-testid={`po-status-${order.id}`}>
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}