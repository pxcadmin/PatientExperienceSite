import {
  type BlogPost,
  type InsertBlogPost,
  type Product,
  type InsertProduct,
  type CountyPage,
  type InsertCountyPage,
  type ContactSubmission,
  type InsertContactSubmission,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Blog Posts
  getAllBlogPosts(): Promise<BlogPost[]>;
  getBlogPostById(id: string): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getPopularProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  // County Pages
  getAllCountyPages(): Promise<CountyPage[]>;
  getCountyPageById(id: string): Promise<CountyPage | undefined>;
  getCountyPageBySlug(slug: string): Promise<CountyPage | undefined>;
  createCountyPage(county: InsertCountyPage): Promise<CountyPage>;
  updateCountyPage(id: string, county: Partial<InsertCountyPage>): Promise<CountyPage | undefined>;
  deleteCountyPage(id: string): Promise<boolean>;
  
  // Contact Submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmissionById(id: string): Promise<ContactSubmission | undefined>;
  deleteContactSubmission(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private blogPosts: Map<string, BlogPost>;
  private products: Map<string, Product>;
  private countyPages: Map<string, CountyPage>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.blogPosts = new Map();
    this.products = new Map();
    this.countyPages = new Map();
    this.contactSubmissions = new Map();
    
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const sampleBlogPosts: BlogPost[] = [
      {
        id: randomUUID(),
        title: "The Hidden Cost of Staff Turnover in Medical Practices",
        slug: "hidden-cost-staff-turnover",
        excerpt: "Staff turnover costs medical practices far more than just recruitment expenses. Discover the true impact on patient care, team morale, and your bottom line.",
        content: "Full article content would go here...",
        category: "Staff Management",
        author: "Jennifer Radu",
        publishedDate: new Date(),
        featuredImage: null,
        tags: ["staff", "management", "turnover"],
        featured: true,
      },
      {
        id: randomUUID(),
        title: "5 AI Tools That Are Transforming Patient Experience",
        slug: "ai-tools-patient-experience",
        excerpt: "From intelligent scheduling to personalized communication, these AI-powered tools are helping practices deliver exceptional patient experiences.",
        content: "Full article content would go here...",
        category: "Technology",
        author: "Jennifer Radu",
        publishedDate: new Date(),
        featuredImage: null,
        tags: ["AI", "technology", "patient experience"],
        featured: false,
      },
    ];

    sampleBlogPosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });

    const sampleProducts: Product[] = [
      {
        id: randomUUID(),
        title: "From Patients to Profits Master Course",
        slug: "master-course",
        description: "A comprehensive 16-week roadmap proven and polished over years, providing industry best standards and proprietary frameworks.",
        price: 199700,
        category: "course",
        image: null,
        features: ["Weekly live coaching", "Video library", "Templates & tools", "Community access", "Lifetime updates", "Certificate"],
        popular: true,
        duration: "16 weeks",
      },
      {
        id: randomUUID(),
        title: "Puzzle Pyramid Strategy Session",
        slug: "strategy-session",
        description: "45-minute virtual deep dive into your practice's bottlenecks and pain points.",
        price: 0,
        category: "consultation",
        image: null,
        features: ["Custom roadmap", "Quick wins", "No obligation"],
        popular: false,
        duration: "45 minutes",
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });

    const sampleCounties: CountyPage[] = [
      {
        id: randomUUID(),
        countyName: "Orange County",
        slug: "orange",
        region: "Central Florida",
        heroTitle: "Transform Your Orange County Practice",
        heroSubtitle: "Serving medical practices in Orange County with AI-powered solutions",
        populationStats: "1.4M+ residents",
        servicesOffered: ["Unified PX System", "IMPACT Framework", "Practice Diagnosis", "AI Integration"],
      },
      {
        id: randomUUID(),
        countyName: "Miami-Dade County",
        slug: "miami-dade",
        region: "Southern Florida",
        heroTitle: "Transform Your Miami-Dade County Practice",
        heroSubtitle: "Serving medical practices in Miami-Dade County with proven frameworks",
        populationStats: "2.7M+ residents",
        servicesOffered: ["Unified PX System", "IMPACT Framework", "Practice Diagnosis", "AI Integration"],
      },
    ];

    sampleCounties.forEach(county => {
      this.countyPages.set(county.id, county);
    });
  }

  // Blog Posts
  async getAllBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      b.publishedDate.getTime() - a.publishedDate.getTime()
    );
  }

  async getBlogPostById(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(post => post.slug === slug);
  }

  async getFeaturedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).filter(post => post.featured);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = {
      id,
      title: insertPost.title,
      slug: insertPost.slug,
      excerpt: insertPost.excerpt,
      content: insertPost.content,
      category: insertPost.category,
      author: insertPost.author ?? "Jennifer Radu",
      publishedDate: new Date(),
      featuredImage: insertPost.featuredImage ?? null,
      tags: insertPost.tags ?? null,
      featured: insertPost.featured ?? false,
    };
    this.blogPosts.set(id, post);
    return post;
  }

  async updateBlogPost(id: string, updates: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const existing = this.blogPosts.get(id);
    if (!existing) return undefined;
    
    const updated: BlogPost = {
      ...existing,
      title: updates.title ?? existing.title,
      slug: updates.slug ?? existing.slug,
      excerpt: updates.excerpt ?? existing.excerpt,
      content: updates.content ?? existing.content,
      category: updates.category ?? existing.category,
      author: updates.author ?? existing.author,
      featuredImage: updates.featuredImage !== undefined ? (updates.featuredImage ?? null) : existing.featuredImage,
      tags: updates.tags !== undefined ? (updates.tags ?? null) : existing.tags,
      featured: updates.featured !== undefined ? (updates.featured ?? false) : existing.featured,
    };
    this.blogPosts.set(id, updated);
    return updated;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    return this.blogPosts.delete(id);
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(product => product.slug === slug);
  }

  async getPopularProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.popular);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      id,
      title: insertProduct.title,
      slug: insertProduct.slug,
      description: insertProduct.description,
      price: insertProduct.price,
      category: insertProduct.category,
      image: insertProduct.image ?? null,
      features: insertProduct.features ?? null,
      popular: insertProduct.popular ?? false,
      duration: insertProduct.duration ?? null,
    };
    this.products.set(id, product);
    return product;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated: Product = {
      ...existing,
      title: updates.title ?? existing.title,
      slug: updates.slug ?? existing.slug,
      description: updates.description ?? existing.description,
      price: updates.price ?? existing.price,
      category: updates.category ?? existing.category,
      image: updates.image !== undefined ? (updates.image ?? null) : existing.image,
      features: updates.features !== undefined ? (updates.features ?? null) : existing.features,
      popular: updates.popular !== undefined ? (updates.popular ?? false) : existing.popular,
      duration: updates.duration !== undefined ? (updates.duration ?? null) : existing.duration,
    };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // County Pages
  async getAllCountyPages(): Promise<CountyPage[]> {
    return Array.from(this.countyPages.values());
  }

  async getCountyPageById(id: string): Promise<CountyPage | undefined> {
    return this.countyPages.get(id);
  }

  async getCountyPageBySlug(slug: string): Promise<CountyPage | undefined> {
    return Array.from(this.countyPages.values()).find(county => county.slug === slug);
  }

  async createCountyPage(insertCounty: InsertCountyPage): Promise<CountyPage> {
    const id = randomUUID();
    const county: CountyPage = {
      id,
      countyName: insertCounty.countyName,
      slug: insertCounty.slug,
      region: insertCounty.region,
      heroTitle: insertCounty.heroTitle,
      heroSubtitle: insertCounty.heroSubtitle,
      populationStats: insertCounty.populationStats ?? null,
      servicesOffered: insertCounty.servicesOffered ?? null,
    };
    this.countyPages.set(id, county);
    return county;
  }

  async updateCountyPage(id: string, updates: Partial<InsertCountyPage>): Promise<CountyPage | undefined> {
    const existing = this.countyPages.get(id);
    if (!existing) return undefined;
    
    const updated: CountyPage = {
      ...existing,
      countyName: updates.countyName ?? existing.countyName,
      slug: updates.slug ?? existing.slug,
      region: updates.region ?? existing.region,
      heroTitle: updates.heroTitle ?? existing.heroTitle,
      heroSubtitle: updates.heroSubtitle ?? existing.heroSubtitle,
      populationStats: updates.populationStats !== undefined ? (updates.populationStats ?? null) : existing.populationStats,
      servicesOffered: updates.servicesOffered !== undefined ? (updates.servicesOffered ?? null) : existing.servicesOffered,
    };
    this.countyPages.set(id, updated);
    return updated;
  }

  async deleteCountyPage(id: string): Promise<boolean> {
    return this.countyPages.delete(id);
  }

  // Contact Submissions
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      id,
      name: insertSubmission.name,
      email: insertSubmission.email,
      phone: insertSubmission.phone ?? null,
      practiceName: insertSubmission.practiceName ?? null,
      message: insertSubmission.message,
      inquiryType: insertSubmission.inquiryType,
      submittedAt: new Date(),
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values()).sort((a, b) =>
      b.submittedAt.getTime() - a.submittedAt.getTime()
    );
  }

  async getContactSubmissionById(id: string): Promise<ContactSubmission | undefined> {
    return this.contactSubmissions.get(id);
  }

  async deleteContactSubmission(id: string): Promise<boolean> {
    return this.contactSubmissions.delete(id);
  }
}

export const storage = new MemStorage();
