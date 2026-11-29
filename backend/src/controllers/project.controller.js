import { supabaseAdmin } from '../config/supabase.js';
import { AppError } from '../utils/AppError.js';

export const FALLBACK_TEAM = [
  {
    id: '1',
    name: 'Aryan Sharma',
    roll_number: '1024170135',
    role: 'Anonymization Pipeline & Backend Integration',
    individual_contribution: 'Anonymization Pipeline & Backend Integration',
    technical_focus: 'Anonymization Pipeline & Backend Integration',
    responsibilities: 'Anonymization Pipeline & Backend Integration',
    display_order: 1,
  },
  {
    id: '2',
    name: 'Amitesh Kr. Singh',
    roll_number: '1024170149',
    role: 'Database deployment & Backend Integration',
    individual_contribution: 'Database deployment & Backend Integration',
    technical_focus: 'Database deployment & Backend Integration',
    responsibilities: 'Database deployment & Backend Integration',
    display_order: 2,
  },
  {
    id: '3',
    name: 'Aniket Raj',
    roll_number: '1024170146',
    role: 'Frontend Development, UI/UX Design & Testing',
    individual_contribution: 'Frontend Development, UI/UX Design & Testing',
    technical_focus: 'Frontend Development, UI/UX Design & Testing',
    responsibilities: 'Frontend Development, UI/UX Design & Testing',
    display_order: 3,
  },
  {
    id: '4',
    name: 'Chirag Lamba',
    roll_number: '1024170138',
    role: 'Frontend Development, Application Backend & Website Deployment',
    individual_contribution: 'Frontend Development, Application Backend & Website Deployment',
    technical_focus: 'Frontend Development, Application Backend & Website Deployment',
    responsibilities: 'Frontend Development, Application Backend & Website Deployment',
    display_order: 4,
  },
];

export async function getTeam(req, res, next) {
  try {
    const { data, error } = await supabaseAdmin
      .from('team_members')
      .select('*')
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return res.json({ data: FALLBACK_TEAM });
    }

    const merged = FALLBACK_TEAM.map((fb, idx) => {
      const match = data.find(d => d.name?.toLowerCase().includes(fb.name.split(' ')[0].toLowerCase())) || data[idx];
      return {
        ...fb,
        ...(match || {}),
        role: fb.role,
        roll_number: fb.roll_number,
        individual_contribution: fb.individual_contribution,
      };
    });

    res.json({ data: merged });
  } catch (err) {
    res.json({ data: FALLBACK_TEAM });
  }
}

export async function getRoadmap(req, res, next) {
  try {
    const { data, error } = await supabaseAdmin
      .from('project_milestones')
      .select('*')
      .order('target_date', { ascending: true });
    if (error) throw new AppError(error.message, 500);
    res.json({ data });
  } catch (err) { next(err); }
}

export async function getOverview(req, res, next) {
  try {
    const { data, error } = await supabaseAdmin
      .from('project_pages')
      .select('*')
      .eq('slug', 'overview')
      .single();
    if (error) throw new AppError(error.message, 500);
    res.json({ data });
  } catch (err) { next(err); }
}
