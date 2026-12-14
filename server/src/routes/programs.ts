import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth.js';
import {
  espoCreate,
  espoDelete,
  espoGetAll,
  espoResolveRecord,
  espoUpdate,
} from '../services/espocrm.js';
import {
  buildProgramEspoPayload,
  mapProgramFromEspo,
  resolveProgramRecord,
  resolveProgramSlug,
  serializeField,
} from '../services/espoStore.js';

const router = Router();

const CATEGORY_CURRICULUM_FILES: Record<string, string> = {
  'Artificial Intelligence and Machine Learning': '01_AI_and_Machine_Learning_Curriculum.pdf',
  'Data Science': '02_Data_Science_and_Business_Analytics_Curriculum.pdf',
  'Cybersecurity': '03_Cybersecurity_and_Defensive_Engineering_Curriculum.pdf',
  'Cloud Computing and DevOps': '04_Cloud_Computing_and_DevOps_Engineering_Curriculum.pdf',
  'Applied AI Engineer': '05_Applied_AI_Engineer_Curriculum.pdf',
  'Agentic AI': '05_Applied_AI_Engineer_Curriculum.pdf',
};

function resolveCurriculaDir(): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'Astra_Pathways_Curricula'),
    path.resolve(process.cwd(), '..', 'Astra_Pathways_Curricula'),
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../Astra_Pathways_Curricula'),
    path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../Astra_Pathways_Curricula'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir)) return dir;
  }
  return null;
}

// GET /api/programs
router.get('/', async (req, res, next) => {
  try {
    const { category, level, search, featured, all } = req.query;

    const records = await espoGetAll('CProgram', { maxSize: 200 });
    let programs = records
      .map(mapProgramFromEspo)
      .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title));

    if (all !== 'true') {
      programs = programs.filter((p) => p.published);
    }
    if (featured === 'true') {
      programs = programs.filter((p) => p.featured);
    }
    if (category && category !== 'All') {
      programs = programs.filter((p) => p.category === String(category));
    }
    if (level && level !== 'All') {
      programs = programs.filter((p) => p.level === String(level));
    }
    if (search) {
      const term = String(search).toLowerCase();
      programs = programs.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.short_description.toLowerCase().includes(term) ||
          JSON.stringify(p.skills_covered).toLowerCase().includes(term) ||
          JSON.stringify(p.tools_technologies).toLowerCase().includes(term)
      );
    }

    res.json({ success: true, programs });
  } catch (err) {
    next(err);
  }
});

// GET /api/programs/meta/categories
router.get('/meta/categories', async (_req, res, next) => {
  try {
    const records = await espoGetAll('CProgram', { maxSize: 200 });
    const sorted = records
      .map(mapProgramFromEspo)
      .filter((p) => p.published && p.category)
      .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title));

    const uniqueCategories: string[] = [];
    const categoryCounts: Record<string, number> = {};
    for (const p of sorted) {
      if (!categoryCounts[p.category]) {
        uniqueCategories.push(p.category);
      }
      categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
    }

    res.json({
      success: true,
      categories: ['All', ...uniqueCategories],
      categoryCounts,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/programs/:id/syllabus - Download authentic PDF syllabus for any program
router.get('/:id/syllabus', async (req, res, next) => {
  try {
    const program = await resolveProgramRecord(req.params.id);

    if (!program) {
      res.status(404).json({ success: false, message: 'Program not found' });
      return;
    }

    const pdfFilename = CATEGORY_CURRICULUM_FILES[program.category];
    const curriculaDir = resolveCurriculaDir();

    if (!pdfFilename || !curriculaDir) {
      res.status(404).json({ success: false, message: 'Syllabus PDF file not found on server' });
      return;
    }

    const filePath = path.join(curriculaDir, pdfFilename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ success: false, message: 'Syllabus PDF file is missing' });
      return;
    }

    const downloadFilename = `Astra_Pathways_${pdfFilename.replace(/^\d+_/, '')}`;
    res.download(filePath, downloadFilename);
  } catch (err) {
    next(err);
  }
});

// GET /api/programs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const resolvedId = resolveProgramSlug(req.params.id);
    const program = await resolveProgramRecord(resolvedId);

    if (!program) {
      res.status(404).json({ success: false, message: 'Program not found' });
      return;
    }

    if (!program.published && req.query.admin !== 'true') {
      res.status(404).json({ success: false, message: 'Program is not currently published' });
      return;
    }

    res.json({ success: true, program });
  } catch (err) {
    next(err);
  }
});

// POST /api/programs (Admin only)
router.post('/', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const data = req.body;
    const id =
      data.id ||
      String(data.title || 'program')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    const existing = await resolveProgramRecord(id);
    if (existing) {
      res.status(409).json({ success: false, message: 'A program with this ID/slug already exists' });
      return;
    }

    const created = await espoCreate('CProgram', buildProgramEspoPayload({ ...data, id }));
    res.status(201).json({ success: true, program: mapProgramFromEspo(created) });
  } catch (err) {
    next(err);
  }
});

// PUT /api/programs/:id (Admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existingRec = await espoResolveRecord('CProgram', req.params.id, 'slugId');
    if (!existingRec) {
      res.status(404).json({ success: false, message: 'Program not found' });
      return;
    }

    const data = req.body;
    const patch: Record<string, unknown> = {};
    if (data.title !== undefined) {
      patch.title = data.title;
      patch.name = data.title;
    }
    if (data.category !== undefined) patch.category = data.category;
    if (data.level !== undefined) patch.level = data.level;
    if (data.short_description !== undefined) patch.shortDescription = data.short_description;
    if (data.full_overview !== undefined) patch.fullOverview = data.full_overview;
    if (data.who_is_it_for !== undefined) patch.whoIsItFor = serializeField(data.who_is_it_for, '[]');
    if (data.prerequisites !== undefined) patch.prerequisites = serializeField(data.prerequisites, '[]');
    if (data.learning_objectives !== undefined) {
      patch.learningObjectives = serializeField(data.learning_objectives, '[]');
    }
    if (data.skills_covered !== undefined) patch.skillsCovered = serializeField(data.skills_covered, '[]');
    if (data.tools_technologies !== undefined) {
      patch.toolsTechnologies = serializeField(data.tools_technologies, '[]');
    }
    if (data.curriculum_modules !== undefined) {
      patch.curriculumModules = serializeField(data.curriculum_modules, '[]');
    }
    if (data.sample_projects !== undefined) {
      patch.sampleProjects = serializeField(data.sample_projects, '[]');
    }
    if (data.learning_methodology !== undefined) {
      patch.learningMethodology = data.learning_methodology;
    }
    if (data.mentorship_support !== undefined) patch.mentorshipSupport = data.mentorship_support;
    if (data.assessment_approach !== undefined) patch.assessmentApproach = data.assessment_approach;
    if (data.career_pathways !== undefined) {
      patch.careerPathways = serializeField(data.career_pathways, '[]');
    }
    if (data.placement_support_info !== undefined) {
      patch.placementSupportInfo = data.placement_support_info;
    }
    if (data.learning_format !== undefined) patch.learningFormat = data.learning_format;
    if (data.featured !== undefined) patch.featured = Boolean(data.featured);
    if (data.published !== undefined) patch.published = Boolean(data.published);
    if (data.sort_order !== undefined) patch.sortOrder = Number(data.sort_order);

    const updated = await espoUpdate('CProgram', existingRec.id, patch);
    res.json({ success: true, program: mapProgramFromEspo(updated) });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/programs/:id (Admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res, next) => {
  try {
    const existingRec = await espoResolveRecord('CProgram', req.params.id, 'slugId');
    if (!existingRec) {
      res.status(404).json({ success: false, message: 'Program not found' });
      return;
    }
    await espoDelete('CProgram', existingRec.id);
    res.json({ success: true, message: 'Program deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
