import { Router } from 'express';
import { products, productCategories } from '../data/products.js';
import { projects, sectors } from '../data/projects.js';
import { resources } from '../data/resources.js';

const router = Router();

router.get('/products', (req, res) => {
  const { category, featured } = req.query;
  let list = products;
  if (category) list = list.filter((product) => product.category === category);
  if (featured === 'true') list = list.filter((product) => product.featured);
  res.json({ categories: productCategories, products: list });
});

router.get('/products/:slug', (req, res) => {
  const product = products.find((item) => item.slug === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

router.get('/projects', (req, res) => {
  const { sector } = req.query;
  const list = sector ? projects.filter((project) => project.sector === sector) : projects;
  res.json({ sectors, projects: list });
});

router.get('/resources', (req, res) => {
  res.json({ resources });
});

export default router;
