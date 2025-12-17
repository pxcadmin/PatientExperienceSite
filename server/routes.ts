import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBlogPostSchema, insertProductSchema, insertCountyPageSchema, insertContactSubmissionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Blog Posts Routes
  app.get("/api/blog-posts", async (_req, res) => {
    try {
      const posts = await storage.getAllBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog-posts/featured", async (_req, res) => {
    try {
      const posts = await storage.getFeaturedBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured blog posts" });
    }
  });

  app.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const post = await storage.getBlogPostBySlug(req.params.slug);
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  app.post("/api/blog-posts", async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(validatedData);
      res.status(201).json(post);
    } catch (error) {
      res.status(400).json({ error: "Invalid blog post data" });
    }
  });

  app.put("/api/blog-posts/:id", async (req, res) => {
    try {
      const existing = await storage.getBlogPostById(req.params.id);
      if (!existing) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      const post = await storage.updateBlogPost(req.params.id, req.body);
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to update blog post" });
    }
  });

  app.delete("/api/blog-posts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteBlogPost(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete blog post" });
    }
  });

  // Products Routes
  app.get("/api/products", async (_req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/popular", async (_req, res) => {
    try {
      const products = await storage.getPopularProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch popular products" });
    }
  });

  app.get("/api/products/:slug", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: "Invalid product data" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    try {
      const existing = await storage.getProductById(req.params.id);
      if (!existing) {
        return res.status(404).json({ error: "Product not found" });
      }
      const product = await storage.updateProduct(req.params.id, req.body);
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to update product" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete product" });
    }
  });

  // County Pages Routes
  app.get("/api/county-pages", async (_req, res) => {
    try {
      const counties = await storage.getAllCountyPages();
      res.json(counties);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch county pages" });
    }
  });

  app.get("/api/county-pages/:slug", async (req, res) => {
    try {
      const county = await storage.getCountyPageBySlug(req.params.slug);
      if (!county) {
        return res.status(404).json({ error: "County page not found" });
      }
      res.json(county);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch county page" });
    }
  });

  app.post("/api/county-pages", async (req, res) => {
    try {
      const validatedData = insertCountyPageSchema.parse(req.body);
      const county = await storage.createCountyPage(validatedData);
      res.status(201).json(county);
    } catch (error) {
      res.status(400).json({ error: "Invalid county page data" });
    }
  });

  app.put("/api/county-pages/:id", async (req, res) => {
    try {
      const existing = await storage.getCountyPageById(req.params.id);
      if (!existing) {
        return res.status(404).json({ error: "County page not found" });
      }
      const county = await storage.updateCountyPage(req.params.id, req.body);
      res.json(county);
    } catch (error) {
      res.status(500).json({ error: "Failed to update county page" });
    }
  });

  app.delete("/api/county-pages/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCountyPage(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "County page not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete county page" });
    }
  });

  // Contact Submissions Routes
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      res.status(201).json(submission);
    } catch (error: any) {
      res.status(400).json({ 
        error: "Invalid contact submission data",
        details: error.errors || error.message 
      });
    }
  });

  app.get("/api/contact-submissions", async (_req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json(submissions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  app.get("/api/contact-submissions/:id", async (req, res) => {
    try {
      const submission = await storage.getContactSubmissionById(req.params.id);
      if (!submission) {
        return res.status(404).json({ error: "Contact submission not found" });
      }
      res.json(submission);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contact submission" });
    }
  });

  app.delete("/api/contact-submissions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteContactSubmission(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Contact submission not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete contact submission" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
