import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  espoCreate,
  espoDelete,
  espoGetAll,
  espoResolveRecord,
  espoUpdate,
} from '../services/espocrm.js';
import {
  mapAnnouncementFromEspo,
  mapBlogFromEspo,
  mapFaqFromEspo,
  mapTestimonialFromEspo,
  serializeField,
} from '../services/espoStore.js';

const router = Router();

// --- ANNOUNCEMENTS ---

// GET /api/announcements
router.get('/announcements', async (req, res, next) => {
  try {
    const showAll = req.query.all === 'true';
    const records = await espoGetAll('CAnnouncement', {
      orderBy: 'createdAt',
      order: 'desc',
    });

    const mapped = records.map(mapAnnouncementFromEspo);
    if (showAll) {
      res.json({ success: true, announcements: mapped });
      return;
    }

    const active = mapped.filter((a) => a.is_active);
    res.json({ success: true, announcements: active.slice(0, 1) });
  } catch (err) {
    next(err);
  }
});

// POST /api/announcements (Admin)
router.post('/announcements', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const { title, badge, link_url, is_active } = req.body;
    const id = 'ann_' + uuidv4().slice(0, 8);
    const created = await espoCreate('CAnnouncement', {
      name: String(title || '').slice(0, 200),
      externalId: id,
      title,
      badge: badge || 'Update',
      linkUrl: link_url || '/programs',
      isActive: is_active !== undefined ? Boolean(is_active) : true,
      createdAtIso: new Date().toISOString(),
    });
    res.status(201).json({ success: true, announcement: mapAnnouncementFromEspo(created) });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/announcements/:id (Admin)
router.patch('/announcements/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CAnnouncement', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Announcement not found' });
      return;
    }

    const { title, badge, link_url, is_active } = req.body;
    const patch: Record<string, unknown> = {};
    if (title !== undefined) {
      patch.title = title;
      patch.name = String(title).slice(0, 200);
    }
    if (badge !== undefined) patch.badge = badge;
    if (link_url !== undefined) patch.linkUrl = link_url;
    if (is_active !== undefined) patch.isActive = Boolean(is_active);

    const updated = await espoUpdate('CAnnouncement', existing.id, patch);
    res.json({ success: true, announcement: mapAnnouncementFromEspo(updated) });
  } catch (err) {
    next(err);
  }
});

// --- BLOGS & INSIGHTS ---

// GET /api/blogs
router.get('/blogs', async (req, res, next) => {
  try {
    const { category, search, all } = req.query;
    const records = await espoGetAll('CBlog', {
      orderBy: 'createdAt',
      order: 'desc',
    });

    let blogs = records.map(mapBlogFromEspo);

    if (all !== 'true') {
      blogs = blogs.filter((b) => b.published);
    }
    if (category && category !== 'All') {
      blogs = blogs.filter((b) => b.category === String(category));
    }
    if (search) {
      const term = String(search).toLowerCase();
      blogs = blogs.filter(
        (b) =>
          b.title.toLowerCase().includes(term) ||
          b.summary.toLowerCase().includes(term) ||
          JSON.stringify(b.tags).toLowerCase().includes(term)
      );
    }

    res.json({ success: true, blogs });
  } catch (err) {
    next(err);
  }
});

// GET /api/blogs/:slug
router.get('/blogs/:slug', async (req, res, next) => {
  try {
    const slugOrId = req.params.slug;
    const allBlogs = await espoGetAll('CBlog', { maxSize: 200 });
    const match = allBlogs.find(
      (b: any) => b.slug === slugOrId || b.externalId === slugOrId || b.id === slugOrId
    );
    const blog = match ? mapBlogFromEspo(match) : null;

    if (!blog || (!blog.published && req.query.admin !== 'true')) {
      res.status(404).json({ success: false, message: 'Article not found' });
      return;
    }

    res.json({ success: true, blog });
  } catch (err) {
    next(err);
  }
});

// POST /api/blogs (Admin)
router.post('/blogs', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const data = req.body;
    const id = 'blog_' + uuidv4().slice(0, 8);
    const slug =
      data.slug ||
      String(data.title || id)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const created = await espoCreate('CBlog', {
      name: data.title,
      externalId: id,
      slug,
      title: data.title,
      category: data.category || 'General',
      tagsJson: serializeField(data.tags, '[]'),
      readTime: data.read_time || '5 min read',
      summary: data.summary || '',
      content: data.content || '',
      authorName: data.author_name || 'Editorial Team',
      authorRole: data.author_role || 'Astra Pathways Faculty',
      publishedAtIso: new Date().toISOString(),
      published: data.published !== undefined ? Boolean(data.published) : true,
    });

    res.status(201).json({ success: true, blog: mapBlogFromEspo(created) });
  } catch (err) {
    next(err);
  }
});

// PUT /api/blogs/:id (Admin)
router.put('/blogs/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CBlog', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Blog not found' });
      return;
    }

    const data = req.body;
    const patch: Record<string, unknown> = {};
    if (data.title !== undefined) {
      patch.title = data.title;
      patch.name = data.title;
    }
    if (data.slug !== undefined) patch.slug = data.slug;
    if (data.category !== undefined) patch.category = data.category;
    if (data.tags !== undefined) patch.tagsJson = serializeField(data.tags, '[]');
    if (data.read_time !== undefined) patch.readTime = data.read_time;
    if (data.summary !== undefined) patch.summary = data.summary;
    if (data.content !== undefined) patch.content = data.content;
    if (data.author_name !== undefined) patch.authorName = data.author_name;
    if (data.author_role !== undefined) patch.authorRole = data.author_role;
    if (data.published !== undefined) patch.published = Boolean(data.published);

    const updated = await espoUpdate('CBlog', existing.id, patch);
    res.json({ success: true, blog: mapBlogFromEspo(updated) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/blogs/:id (Admin)
router.delete('/blogs/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CBlog', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'Blog not found' });
      return;
    }
    await espoDelete('CBlog', existing.id);
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    next(err);
  }
});

// --- FAQS ---

// GET /api/faqs
router.get('/faqs', async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const records = await espoGetAll('CFaq', {
      orderBy: 'orderNum',
      order: 'asc',
    });

    let faqs = records
      .map(mapFaqFromEspo)
      .sort((a, b) => a.order_num - b.order_num);

    if (category && category !== 'All') {
      faqs = faqs.filter((f) => f.category === String(category));
    }
    if (search) {
      const term = String(search).toLowerCase();
      faqs = faqs.filter(
        (f) =>
          f.question.toLowerCase().includes(term) ||
          f.answer.toLowerCase().includes(term)
      );
    }

    res.json({ success: true, faqs });
  } catch (err) {
    next(err);
  }
});

// POST /api/faqs (Admin)
router.post('/faqs', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const { category, question, answer, order_num } = req.body;
    const id = 'faq_' + uuidv4().slice(0, 8);
    const created = await espoCreate('CFaq', {
      name: String(question || '').slice(0, 200),
      externalId: id,
      category: category || 'General',
      question: question || '',
      answer: answer || '',
      orderNum: Number(order_num || 0),
    });
    res.status(201).json({ success: true, faq: mapFaqFromEspo(created) });
  } catch (err) {
    next(err);
  }
});

// PUT /api/faqs/:id (Admin)
router.put('/faqs/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CFaq', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'FAQ not found' });
      return;
    }
    const { category, question, answer, order_num } = req.body;
    const patch: Record<string, unknown> = {};
    if (category !== undefined) patch.category = category;
    if (question !== undefined) {
      patch.question = question;
      patch.name = String(question).slice(0, 200);
    }
    if (answer !== undefined) patch.answer = answer;
    if (order_num !== undefined) patch.orderNum = Number(order_num);

    const updated = await espoUpdate('CFaq', existing.id, patch);
    res.json({ success: true, faq: mapFaqFromEspo(updated) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/faqs/:id (Admin)
router.delete('/faqs/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existing = await espoResolveRecord('CFaq', req.params.id);
    if (!existing) {
      res.status(404).json({ success: false, message: 'FAQ not found' });
      return;
    }
    await espoDelete('CFaq', existing.id);
    res.json({ success: true, message: 'FAQ deleted' });
  } catch (err) {
    next(err);
  }
});

// --- TESTIMONIALS (Strictly verified/active only) ---
router.get('/testimonials', async (_req, res, next) => {
  try {
    const records = await espoGetAll('CTestimonial', { maxSize: 100 });
    const testimonials = records
      .map(mapTestimonialFromEspo)
      .filter((t) => t.is_verified && t.is_active);
    res.json({ success: true, testimonials });
  } catch (err) {
    next(err);
  }
});

export default router;
