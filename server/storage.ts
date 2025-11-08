import type { Product, CartItem, Order, User, InsertUser, InsertProduct, SiteSettings, InsertSiteSettings } from "@shared/schema";
import { db } from "./db";
import { products, carts, orders, users, siteSettings } from "@shared/schema";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { promises as fs } from "fs";
import path from "path";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getVisibleProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<void>;
  getCart(sessionId: string): Promise<CartItem[]>;
  updateCart(sessionId: string, items: CartItem[]): Promise<CartItem[]>;
  clearCart(sessionId: string): Promise<void>;
  createOrder(order: Omit<Order, "id" | "createdAt">): Promise<Order>;
  getOrders(): Promise<Order[]>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserBySession(sessionId: string): Promise<User | undefined>;
  setSessionUser(sessionId: string, userId: string): Promise<void>;
  getSiteSettings(): Promise<SiteSettings>;
  updateSiteSettings(settings: Partial<InsertSiteSettings>): Promise<SiteSettings>;
}

export class DatabaseStorage implements IStorage {
  async getAllProducts(): Promise<Product[]> {
    const result = await db.select().from(products);
    return result.map(p => ({
      ...p,
      price: parseFloat(p.price),
      details: typeof p.details === 'string' ? JSON.parse(p.details) : p.details,
    })) as any;
  }

  async getVisibleProducts(): Promise<Product[]> {
    const result = await db.select().from(products);
    return result
      .filter(p => p.visible === 'true')
      .map(p => ({
        ...p,
        price: parseFloat(p.price),
        details: typeof p.details === 'string' ? JSON.parse(p.details) : p.details,
      })) as any;
  }

  async getProductById(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    if (result.length === 0) return undefined;
    const product = result[0];
    return {
      ...product,
      price: parseFloat(product.price),
      details: typeof product.details === 'string' ? JSON.parse(product.details) : product.details,
    } as any;
  }

  async getCart(sessionId: string): Promise<CartItem[]> {
    const result = await db.select().from(carts).where(eq(carts.sessionId, sessionId));
    if (result.length === 0) return [];
    const data = result[0].items as any;
    return (data?.cart || data) as CartItem[];
  }

  async updateCart(sessionId: string, items: CartItem[]): Promise<CartItem[]> {
    const existing = await db.select().from(carts).where(eq(carts.sessionId, sessionId));
    
    if (existing.length > 0) {
      const currentData = existing[0].items as any;
      const userId = currentData?.userId;
      const updatedData = userId ? { cart: items, userId } : { cart: items };
      
      await db
        .update(carts)
        .set({ items: updatedData as any, updatedAt: new Date() })
        .where(eq(carts.sessionId, sessionId));
    } else {
      await db.insert(carts).values({
        id: randomUUID(),
        sessionId,
        items: { cart: items } as any,
        updatedAt: new Date(),
      });
    }
    
    return items;
  }

  async clearCart(sessionId: string): Promise<void> {
    await db.delete(carts).where(eq(carts.sessionId, sessionId));
  }

  async createOrder(orderData: Omit<Order, "id" | "createdAt">): Promise<Order> {
    const orderId = randomUUID();
    const createdAt = new Date();
    
    await db.insert(orders).values({
      id: orderId,
      items: orderData.items as any,
      total: orderData.total.toString(),
      shippingAddress: orderData.shippingAddress as any,
      status: orderData.status,
      createdAt,
    });

    await this.syncOrdersToJson();

    return {
      ...orderData,
      id: orderId,
      createdAt,
    };
  }

  async getOrders(): Promise<Order[]> {
    const result = await db.select().from(orders);
    return result.map(o => ({
      ...o,
      items: o.items as CartItem[],
      total: parseFloat(o.total),
      shippingAddress: o.shippingAddress as Order['shippingAddress'],
      createdAt: o.createdAt,
    })) as Order[];
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const result = await db.update(orders)
      .set({ status })
      .where(eq(orders.id, id))
      .returning();
    
    if (result.length === 0) return undefined;

    await this.syncOrdersToJson();

    const order = result[0];
    return {
      ...order,
      items: order.items as CartItem[],
      total: parseFloat(order.total),
      shippingAddress: order.shippingAddress as Order['shippingAddress'],
      createdAt: order.createdAt,
    } as Order;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values({
      ...product,
      price: product.price.toString(),
      details: typeof product.details === 'string' ? product.details : JSON.stringify(product.details),
    }).returning();

    await this.syncProductsToJson();

    return {
      ...result[0],
      price: parseFloat(result[0].price),
      details: typeof result[0].details === 'string' ? JSON.parse(result[0].details) : result[0].details,
    } as any;
  }

  async getSiteSettings(): Promise<SiteSettings> {
    const result = await db.select().from(siteSettings).limit(1);
    if (result.length === 0) {
      const newSettings = await db.insert(siteSettings).values({
        logo: '/uploads/logo.png',
      }).returning();
      return newSettings[0];
    }
    return result[0];
  }

  async updateSiteSettings(settings: Partial<InsertSiteSettings>): Promise<SiteSettings> {
    const existing = await this.getSiteSettings();
    const result = await db.update(siteSettings)
      .set({ ...settings, updatedAt: new Date() })
      .where(eq(siteSettings.id, existing.id))
      .returning();
    return result[0];
  }

  async updateProduct(id: string, productData: Partial<InsertProduct>): Promise<Product | undefined> {
    const updateData: any = { ...productData };
    if (updateData.price) {
      updateData.price = updateData.price.toString();
    }
    if (updateData.details && typeof updateData.details !== 'string') {
      updateData.details = JSON.stringify(updateData.details);
    }

    const result = await db.update(products)
      .set(updateData)
      .where(eq(products.id, id))
      .returning();
    
    if (result.length === 0) return undefined;

    await this.syncProductsToJson();

    const product = result[0];
    return {
      ...product,
      price: parseFloat(product.price),
      details: typeof product.details === 'string' ? JSON.parse(product.details) : product.details,
    } as any;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
    await this.syncProductsToJson();
  }

  async createUser(user: InsertUser): Promise<User> {
    const userData: any = {
      password: user.password,
      ipAddress: user.ipAddress || 'unknown',
    };
    
    if (user.username) {
      userData.username = user.username;
    }
    if (user.email) {
      userData.email = user.email;
    }
    
    const result = await db.insert(users).values(userData).returning();
    await this.syncUsersToJson();
    return result[0];
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!username) return undefined;
    const result = await db.select().from(users).where(eq(users.username, username));
    return result.length > 0 ? result[0] : undefined;
  }

  async getUserBySession(sessionId: string): Promise<User | undefined> {
    const sessionData = await db.select().from(carts).where(eq(carts.sessionId, sessionId));
    if (sessionData.length === 0 || !(sessionData[0].items as any).userId) return undefined;
    
    const userId = (sessionData[0].items as any).userId;
    const result = await db.select().from(users).where(eq(users.id, userId));
    return result.length > 0 ? result[0] : undefined;
  }

  async setSessionUser(sessionId: string, userId: string): Promise<void> {
    const existing = await db.select().from(carts).where(eq(carts.sessionId, sessionId));
    
    if (existing.length > 0) {
      const currentData = existing[0].items as any;
      const cart = currentData?.cart || [];
      await db.update(carts)
        .set({ items: { cart, userId } as any, updatedAt: new Date() })
        .where(eq(carts.sessionId, sessionId));
    } else {
      await db.insert(carts).values({
        id: randomUUID(),
        sessionId,
        items: { cart: [], userId } as any,
        updatedAt: new Date(),
      });
    }
  }

  private async syncProductsToJson(): Promise<void> {
    const allProducts = await this.getAllProducts();
    const jsonPath = path.join(process.cwd(), 'shared', 'products.json');
    await fs.writeFile(jsonPath, JSON.stringify(allProducts, null, 2));
  }

  private async syncOrdersToJson(): Promise<void> {
    const allOrders = await this.getOrders();
    const jsonPath = path.join(process.cwd(), 'orders.json');
    await fs.writeFile(jsonPath, JSON.stringify(allOrders, null, 2));
  }

  private async syncUsersToJson(): Promise<void> {
    const allUsers = await this.getAllUsers();
    const jsonPath = path.join(process.cwd(), 'credentials.json');
    await fs.writeFile(jsonPath, JSON.stringify(allUsers, null, 2));
  }
}

export const storage = new DatabaseStorage();
