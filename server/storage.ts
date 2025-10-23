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

// Storage interface with all CRUD methods
export interface IStorage {
  // Blog Posts
  getAllBlogPosts(): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  getFeaturedBlogPosts(): Promise<BlogPost[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  
  // Products
  getAllProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getPopularProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // County Pages
  getAllCountyPages(): Promise<CountyPage[]>;
  getCountyPageBySlug(slug: string): Promise<CountyPage | undefined>;
  createCountyPage(county: InsertCountyPage): Promise<CountyPage>;
  
  // Contact Submissions
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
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
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Blog Posts
    const sampleBlogPosts: InsertBlogPost[] = [
      {
        title: "The Hidden Cost of Staff Turnover in Medical Practices",
        slug: "hidden-cost-staff-turnover",
        excerpt: "Staff turnover costs medical practices far more than just recruitment expenses. Discover the true impact on patient care, team morale, and your bottom line.",
        content: "Full article content would go here...",
        category: "Staff Management",
        author: "Jennifer Radu",
        featuredImage: null,
        tags: ["staff", "management", "turnover"],
        featured: true,
      },
      {
        title: "5 AI Tools That Are Transforming Patient Experience",
        slug: "ai-tools-patient-experience",
        excerpt: "From intelligent scheduling to personalized communication, these AI-powered tools are helping practices deliver exceptional patient experiences.",
        content: "Full article content would go here...",
        category: "Technology",
        author: "Jennifer Radu",
        featuredImage: null,
        tags: ["AI", "technology", "patient experience"],
        featured: false,
      },
    ];

    sampleBlogPosts.forEach(post => {
      const id = randomUUID();
      const blogPost: BlogPost = {
        ...post,
        id,
        publishedDate: new Date(),
      };
      this.blogPosts.set(id, blogPost);
    });

    // Sample Products
    const sampleProducts: InsertProduct[] = [
      {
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
      const id = randomUUID();
      const prod: Product = { ...product, id };
      this.products.set(id, prod);
    });

    // Sample County Pages
    const sampleCounties: InsertCountyPage[] = [
      {
        countyName: "Orange County",
        slug: "orange",
        region: "Central Florida",
        heroTitle: "Transform Your Orange County Practice",
        heroSubtitle: "Serving medical practices in Orange County with AI-powered solutions",
        populationStats: "1.4M+ residents",
        servicesOffered: ["Unified PX System", "IMPACT Framework", "Practice Diagnosis", "AI Integration"],
      },
      {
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
      const id = randomUUID();
      const countyPage: CountyPage = { ...county, id };
      this.countyPages.set(id, countyPage);
    });
  }

  // Blog Posts
  async getAllBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      b.publishedDate.getTime() - a.publishedDate.getTime()
    );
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
      ...insertPost,
      id,
      publishedDate: new Date(),
    };
    this.blogPosts.set(id, post);
    return post;
  }

  // Products
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(product => product.slug === slug);
  }

  async getPopularProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.popular);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  // County Pages
  async getAllCountyPages(): Promise<CountyPage[]> {
    return Array.from(this.countyPages.values());
  }

  async getCountyPageBySlug(slug: string): Promise<CountyPage | undefined> {
    return Array.from(this.countyPages.values()).find(county => county.slug === slug);
  }

  async createCountyPage(insertCounty: InsertCountyPage): Promise<CountyPage> {
    const id = randomUUID();
    const county: CountyPage = { ...insertCounty, id };
    this.countyPages.set(id, county);
    return county;
  }

  // Contact Submissions
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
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
}

export const storage = new MemStorage();
