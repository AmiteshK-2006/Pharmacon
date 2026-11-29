import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../backend/.env') });

import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function run() {
  const team = [
    {
      name: 'Aryan Sharma',
      role: 'Anonymization Pipeline & Backend Integration',
      technical_focus: 'Anonymization Pipeline & Backend Integration',
      responsibilities: 'FastAPI, Python, PyMuPDF, ML De-Identification',
      display_order: 1
    },
    {
      name: 'Amitesh Kr. Singh',
      role: 'Database deployment & Backend Integration',
      technical_focus: 'Database deployment & Backend Integration',
      responsibilities: 'Supabase PostgreSQL, RLS Policies, Express Backend, Storage',
      display_order: 2
    },
    {
      name: 'Aniket Raj',
      role: 'Frontend Development, UI/UX Design & Testing',
      technical_focus: 'Frontend Development, UI/UX Design & Testing',
      responsibilities: 'React, Vite, Tailwind CSS, Component Architecture, Testing',
      display_order: 3
    },
    {
      name: 'Chirag Lamba',
      role: 'Frontend Development, Application Backend & Website Deployment',
      technical_focus: 'Frontend Development, Application Backend & Website Deployment',
      responsibilities: 'Frontend Modules, Node.js API, Production Deployment, Testing',
      display_order: 4
    }
  ];

  for (const member of team) {
    const { data, error } = await supabaseAdmin.from('team_members').insert(member);
    if (error) {
      console.error('Error inserting', member.name, error);
    } else {
      console.log('Inserted', member.name);
    }
  }
}

run();
