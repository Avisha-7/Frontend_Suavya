// New file: server/index.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_KEY = process.env.ADMIN_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment. See server/.env.example.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

app.use(express.json());

// Basic admin auth using a shared ADMIN_KEY header to protect the endpoint.
function requireAdmin(req, res, next) {
  const key = req.header('x-admin-key');
  if (!ADMIN_KEY || key !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Upload image and create a record in either `sections` or `tiles`.
// Accepts multipart form-data with fields:
// - image (file)
// - table (sections|tiles)
// - any additional text fields to insert (title, subtitle, description, label, link_text, link_url, display_order, is_active, section_id, hover_image_url)
app.post('/admin/upload-image', requireAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image file uploaded (field name: image)' });

    const table = (req.body.table || 'sections').toLowerCase();
    if (!['sections', 'tiles'].includes(table)) return res.status(400).json({ error: 'Invalid table. Must be "sections" or "tiles"' });

    // Ensure the storage bucket exists in your Supabase project: 'gallery-images'
    const bucket = process.env.SUPABASE_BUCKET || 'gallery-images';

    const ext = path.extname(req.file.originalname) || '';
    const filename = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}${ext}`;
    const filePath = filename;

    // Upload buffer to Supabase Storage
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, req.file.buffer, { contentType: req.file.mimetype, upsert: false });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return res.status(500).json({ error: 'Failed to upload image to storage', details: uploadError });
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(filePath);
    const publicUrl = publicUrlData?.publicUrl || '';

    // Prepare payload for DB insert, only include known fields
    const commonFields = {};
    const allowedCommon = ['title', 'subtitle', 'description', 'label', 'link_text', 'link_url', 'display_order', 'is_active'];
    for (const f of allowedCommon) {
      if (req.body[f] !== undefined) {
        // cast is_active and display_order
        if (f === 'is_active') commonFields[f] = req.body[f] === 'true' || req.body[f] === '1' || req.body[f] === true;
        else if (f === 'display_order') commonFields[f] = Number(req.body[f]) || 0;
        else commonFields[f] = req.body[f];
      }
    }

    let insertPayload = {};
    if (table === 'sections') {
      insertPayload = {
        ...commonFields,
        image_url: publicUrl,
        type: req.body.type || 'banner'
      };
    } else {
      // tiles
      insertPayload = {
        ...commonFields,
        image_url: publicUrl,
        hover_image_url: req.body.hover_image_url || '',
        section_id: req.body.section_id || null
      };
    }

    const { data: insertData, error: insertError } = await supabase.from(table).insert([insertPayload]).select().single();
    if (insertError) {
      console.error('Insert error:', insertError);
      return res.status(500).json({ error: 'Failed to insert DB record', details: insertError });
    }

    return res.json({ uploaded: true, publicUrl, record: insertData });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Unexpected server error', details: String(err) });
  }
});

const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`Admin upload server listening on http://localhost:${port}`));
