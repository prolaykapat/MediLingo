import { 
  type User, 
  type InsertUser,
  type Category,
  type InsertCategory,
  type Vendor,
  type InsertVendor,
  type Customer,
  type InsertCustomer,
  type Product,
  type InsertProduct,
  type PurchaseOrder,
  type InsertPurchaseOrder,
  type PurchaseOrderItem,
  type InsertPurchaseOrderItem,
  type SalesOrder,
  type InsertSalesOrder,
  type SalesOrderItem,
  type InsertSalesOrderItem,
  type StockMovement,
  type InsertStockMovement
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Vendors
  getVendors(): Promise<Vendor[]>;
  getVendor(id: string): Promise<Vendor | undefined>;
  createVendor(vendor: InsertVendor): Promise<Vendor>;

  // Customers
  getCustomers(): Promise<Customer[]>;
  getCustomer(id: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;

  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<Product>): Promise<Product | undefined>;

  // Purchase Orders
  getPurchaseOrders(): Promise<PurchaseOrder[]>;
  getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined>;
  createPurchaseOrder(order: InsertPurchaseOrder): Promise<PurchaseOrder>;
  updatePurchaseOrder(id: string, order: Partial<PurchaseOrder>): Promise<PurchaseOrder | undefined>;

  // Purchase Order Items
  getPurchaseOrderItems(orderId: string): Promise<PurchaseOrderItem[]>;
  createPurchaseOrderItem(item: InsertPurchaseOrderItem): Promise<PurchaseOrderItem>;

  // Sales Orders
  getSalesOrders(): Promise<SalesOrder[]>;
  getSalesOrder(id: string): Promise<SalesOrder | undefined>;
  createSalesOrder(order: InsertSalesOrder): Promise<SalesOrder>;
  updateSalesOrder(id: string, order: Partial<SalesOrder>): Promise<SalesOrder | undefined>;

  // Sales Order Items
  getSalesOrderItems(orderId: string): Promise<SalesOrderItem[]>;
  createSalesOrderItem(item: InsertSalesOrderItem): Promise<SalesOrderItem>;

  // Stock Movements
  getStockMovements(productId?: string): Promise<StockMovement[]>;
  createStockMovement(movement: InsertStockMovement): Promise<StockMovement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private categories: Map<string, Category> = new Map();
  private vendors: Map<string, Vendor> = new Map();
  private customers: Map<string, Customer> = new Map();
  private products: Map<string, Product> = new Map();
  private purchaseOrders: Map<string, PurchaseOrder> = new Map();
  private purchaseOrderItems: Map<string, PurchaseOrderItem> = new Map();
  private salesOrders: Map<string, SalesOrder> = new Map();
  private salesOrderItems: Map<string, SalesOrderItem> = new Map();
  private stockMovements: Map<string, StockMovement> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Create default user
    const defaultUser: User = {
      id: "default-user",
      username: "admin",
      email: "admin@inventoryms.com",
      name: "Admin User",
      role: "admin",
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create default categories
    const defaultCategories: Category[] = [
      { id: "cat-1", name: "Electronics", description: "Electronic devices and components", createdAt: new Date() },
      { id: "cat-2", name: "Clothing", description: "Apparel and fashion items", createdAt: new Date() },
      { id: "cat-3", name: "Home & Garden", description: "Home improvement and garden supplies", createdAt: new Date() },
      { id: "cat-4", name: "Books", description: "Books and educational materials", createdAt: new Date() },
      { id: "cat-5", name: "Sports", description: "Sports equipment and accessories", createdAt: new Date() },
    ];
    defaultCategories.forEach(cat => this.categories.set(cat.id, cat));

    // Create default vendors
    const defaultVendors: Vendor[] = [
      { id: "vendor-1", name: "TechSupply Co.", email: "sales@techsupply.com", phone: "+1-555-0101", address: "123 Tech Street, Silicon Valley, CA", createdAt: new Date() },
      { id: "vendor-2", name: "Fashion Wholesale", email: "orders@fashionwholesale.com", phone: "+1-555-0102", address: "456 Fashion Ave, New York, NY", createdAt: new Date() },
      { id: "vendor-3", name: "Home Depot Supplies", email: "b2b@homedepot.com", phone: "+1-555-0103", address: "789 Home Blvd, Atlanta, GA", createdAt: new Date() },
    ];
    defaultVendors.forEach(vendor => this.vendors.set(vendor.id, vendor));

    // Create default customers
    const defaultCustomers: Customer[] = [
      { id: "cust-1", name: "John Doe", email: "john.doe@email.com", phone: "+1-555-0201", address: "123 Main St, Anytown, USA", createdAt: new Date() },
      { id: "cust-2", name: "Jane Smith", email: "jane.smith@email.com", phone: "+1-555-0202", address: "456 Oak Ave, Somewhere, USA", createdAt: new Date() },
      { id: "cust-3", name: "Bob Johnson", email: "bob.johnson@email.com", phone: "+1-555-0203", address: "789 Pine Rd, Elsewhere, USA", createdAt: new Date() },
      { id: "cust-4", name: "Alice Brown", email: "alice.brown@email.com", phone: "+1-555-0204", address: "321 Elm St, Nowhere, USA", createdAt: new Date() },
    ];
    defaultCustomers.forEach(customer => this.customers.set(customer.id, customer));

    // Create default products
    const defaultProducts: Product[] = [
      { id: "prod-1", name: "Wireless Headphones", description: "High-quality wireless headphones", sku: "WH001", categoryId: "cat-1", price: "99.99", cost: "60.00", stockLevel: 45, reorderPoint: 10, maxStock: 100, unit: "pcs", status: "active", createdAt: new Date() },
      { id: "prod-2", name: "Bluetooth Speaker", description: "Portable Bluetooth speaker", sku: "BS002", categoryId: "cat-1", price: "79.99", cost: "45.00", stockLevel: 8, reorderPoint: 15, maxStock: 80, unit: "pcs", status: "active", createdAt: new Date() },
      { id: "prod-3", name: "Cotton T-Shirt", description: "100% cotton comfortable t-shirt", sku: "TS003", categoryId: "cat-2", price: "19.99", cost: "8.00", stockLevel: 120, reorderPoint: 20, maxStock: 200, unit: "pcs", status: "active", createdAt: new Date() },
      { id: "prod-4", name: "Garden Hose", description: "50ft flexible garden hose", sku: "GH004", categoryId: "cat-3", price: "29.99", cost: "15.00", stockLevel: 5, reorderPoint: 12, maxStock: 50, unit: "pcs", status: "active", createdAt: new Date() },
      { id: "prod-5", name: "Programming Book", description: "Learn React in 30 days", sku: "PB005", categoryId: "cat-4", price: "39.99", cost: "20.00", stockLevel: 25, reorderPoint: 8, maxStock: 60, unit: "pcs", status: "active", createdAt: new Date() },
    ];
    defaultProducts.forEach(product => this.products.set(product.id, product));

    // Create sample purchase orders
    const defaultPurchaseOrders: PurchaseOrder[] = [
      { id: "po-1", vendorId: "vendor-1", orderNumber: "PO-2024-001", status: "received", totalAmount: "1200.00", orderDate: new Date("2024-01-15"), expectedDate: new Date("2024-01-25"), receivedDate: new Date("2024-01-24"), notes: "Bulk electronics order", createdAt: new Date("2024-01-15") },
      { id: "po-2", vendorId: "vendor-2", orderNumber: "PO-2024-002", status: "pending", totalAmount: "800.00", orderDate: new Date("2024-01-20"), expectedDate: new Date("2024-02-01"), receivedDate: null, notes: "Winter clothing collection", createdAt: new Date("2024-01-20") },
    ];
    defaultPurchaseOrders.forEach(po => this.purchaseOrders.set(po.id, po));

    // Create sample sales orders
    const defaultSalesOrders: SalesOrder[] = [
      { id: "so-1", customerId: "cust-1", orderNumber: "SO-2024-001", status: "delivered", totalAmount: "199.98", orderDate: new Date("2024-01-18"), shippedDate: new Date("2024-01-19"), deliveredDate: new Date("2024-01-22"), notes: "Electronics bundle", createdAt: new Date("2024-01-18") },
      { id: "so-2", customerId: "cust-2", orderNumber: "SO-2024-002", status: "shipped", totalAmount: "59.97", orderDate: new Date("2024-01-22"), shippedDate: new Date("2024-01-23"), deliveredDate: null, notes: "Clothing order", createdAt: new Date("2024-01-22") },
      { id: "so-3", customerId: "cust-3", orderNumber: "SO-2024-003", status: "pending", totalAmount: "129.96", orderDate: new Date("2024-01-25"), shippedDate: null, deliveredDate: null, notes: "Home improvement items", createdAt: new Date("2024-01-25") },
    ];
    defaultSalesOrders.forEach(so => this.salesOrders.set(so.id, so));
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, createdAt: new Date() };
    this.users.set(id, user);
    return user;
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id, createdAt: new Date() };
    this.categories.set(id, category);
    return category;
  }

  // Vendors
  async getVendors(): Promise<Vendor[]> {
    return Array.from(this.vendors.values());
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    return this.vendors.get(id);
  }

  async createVendor(insertVendor: InsertVendor): Promise<Vendor> {
    const id = randomUUID();
    const vendor: Vendor = { ...insertVendor, id, createdAt: new Date() };
    this.vendors.set(id, vendor);
    return vendor;
  }

  // Customers
  async getCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { ...insertCustomer, id, createdAt: new Date() };
    this.customers.set(id, customer);
    return customer;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id, createdAt: new Date() };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  // Purchase Orders
  async getPurchaseOrders(): Promise<PurchaseOrder[]> {
    return Array.from(this.purchaseOrders.values());
  }

  async getPurchaseOrder(id: string): Promise<PurchaseOrder | undefined> {
    return this.purchaseOrders.get(id);
  }

  async createPurchaseOrder(insertOrder: InsertPurchaseOrder): Promise<PurchaseOrder> {
    const id = randomUUID();
    const order: PurchaseOrder = { ...insertOrder, id, createdAt: new Date() };
    this.purchaseOrders.set(id, order);
    return order;
  }

  async updatePurchaseOrder(id: string, updates: Partial<PurchaseOrder>): Promise<PurchaseOrder | undefined> {
    const existing = this.purchaseOrders.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.purchaseOrders.set(id, updated);
    return updated;
  }

  // Purchase Order Items
  async getPurchaseOrderItems(orderId: string): Promise<PurchaseOrderItem[]> {
    return Array.from(this.purchaseOrderItems.values()).filter(item => item.purchaseOrderId === orderId);
  }

  async createPurchaseOrderItem(insertItem: InsertPurchaseOrderItem): Promise<PurchaseOrderItem> {
    const id = randomUUID();
    const item: PurchaseOrderItem = { ...insertItem, id, createdAt: new Date() };
    this.purchaseOrderItems.set(id, item);
    return item;
  }

  // Sales Orders
  async getSalesOrders(): Promise<SalesOrder[]> {
    return Array.from(this.salesOrders.values());
  }

  async getSalesOrder(id: string): Promise<SalesOrder | undefined> {
    return this.salesOrders.get(id);
  }

  async createSalesOrder(insertOrder: InsertSalesOrder): Promise<SalesOrder> {
    const id = randomUUID();
    const order: SalesOrder = { ...insertOrder, id, createdAt: new Date() };
    this.salesOrders.set(id, order);
    return order;
  }

  async updateSalesOrder(id: string, updates: Partial<SalesOrder>): Promise<SalesOrder | undefined> {
    const existing = this.salesOrders.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.salesOrders.set(id, updated);
    return updated;
  }

  // Sales Order Items
  async getSalesOrderItems(orderId: string): Promise<SalesOrderItem[]> {
    return Array.from(this.salesOrderItems.values()).filter(item => item.salesOrderId === orderId);
  }

  async createSalesOrderItem(insertItem: InsertSalesOrderItem): Promise<SalesOrderItem> {
    const id = randomUUID();
    const item: SalesOrderItem = { ...insertItem, id, createdAt: new Date() };
    this.salesOrderItems.set(id, item);
    return item;
  }

  // Stock Movements
  async getStockMovements(productId?: string): Promise<StockMovement[]> {
    const movements = Array.from(this.stockMovements.values());
    return productId ? movements.filter(movement => movement.productId === productId) : movements;
  }

  async createStockMovement(insertMovement: InsertStockMovement): Promise<StockMovement> {
    const id = randomUUID();
    const movement: StockMovement = { ...insertMovement, id, createdAt: new Date() };
    this.stockMovements.set(id, movement);
    return movement;
  }
}

export const storage = new MemStorage();
