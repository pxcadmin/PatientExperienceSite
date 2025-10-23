import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Blog Posts Schema
export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(),
  author: text("author").notNull().default("Jennifer Radu"),
  publishedDate: timestamp("published_date").notNull().defaultNow(),
  featuredImage: text("featured_image"),
  tags: text("tags").array(),
  featured: boolean("featured").default(false),
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  publishedDate: true,
});

export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;

// Products Schema (for Puzzle Shop)
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // in cents
  category: text("category").notNull(), // "course", "consultation", "community"
  image: text("image"),
  features: text("features").array(),
  popular: boolean("popular").default(false),
  duration: text("duration"), // e.g., "16 weeks", "45 minutes"
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

// County Service Pages Schema
export const countyPages = pgTable("county_pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  countyName: text("county_name").notNull().unique(),
  slug: text("slug").notNull().unique(),
  region: text("region").notNull(), // "Central Florida" or "Southern Florida"
  heroTitle: text("hero_title").notNull(),
  heroSubtitle: text("hero_subtitle").notNull(),
  populationStats: text("population_stats"),
  servicesOffered: text("services_offered").array(),
});

export const insertCountyPageSchema = createInsertSchema(countyPages).omit({
  id: true,
});

export type InsertCountyPage = z.infer<typeof insertCountyPageSchema>;
export type CountyPage = typeof countyPages.$inferSelect;

// Contact Form Submissions Schema
export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  practiceName: text("practice_name"),
  message: text("message").notNull(),
  inquiryType: text("inquiry_type").notNull(), // "strategy-session", "general", "shop"
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  submittedAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
});

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Cart Item (frontend only, no persistence needed)
export type CartItem = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
};
