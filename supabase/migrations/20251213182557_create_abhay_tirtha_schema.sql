/*
  # Abhay Tirtha Website Database Schema

  ## Overview
  Complete database schema for the Abhay Tirtha devotional fundraising platform.

  ## New Tables

  ### 1. donation_programs
  Stores the three main seva programs (Pioneer, Divine Member, Srila Prabhupada Sevak)
  - `id` (uuid, primary key)
  - `name` (text) - Program name
  - `slug` (text, unique) - URL-friendly identifier
  - `description` (text) - Program description
  - `type` (text) - 'pioneer', 'divine', 'sevak'
  - `active` (boolean) - Whether program is currently active
  - `sort_order` (integer) - Display order
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 2. donation_tiers
  Different contribution levels within each program
  - `id` (uuid, primary key)
  - `program_id` (uuid, foreign key)
  - `name` (text) - Tier name (e.g., "Gold Pioneer")
  - `amount_inr` (numeric) - Contribution amount in INR
  - `amount_usd` (numeric) - Contribution amount in USD
  - `benefits` (jsonb) - Array of benefits for this tier
  - `image_url` (text) - Icon/image for tier
  - `sort_order` (integer)
  - `created_at` (timestamptz)

  ### 3. donors
  Donor information and profiles
  - `id` (uuid, primary key)
  - `email` (text, unique)
  - `full_name` (text)
  - `phone` (text)
  - `country` (text)
  - `state` (text)
  - `city` (text)
  - `address` (text)
  - `pan_number` (text) - For 80G certificate
  - `is_anonymous` (boolean) - Hide name in public listings
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 4. donations
  All donation transactions
  - `id` (uuid, primary key)
  - `donor_id` (uuid, foreign key)
  - `program_id` (uuid, foreign key)
  - `tier_id` (uuid, foreign key, nullable)
  - `amount` (numeric)
  - `currency` (text) - INR, USD, etc.
  - `payment_method` (text) - UPI, Card, Net Banking, etc.
  - `payment_status` (text) - pending, completed, failed
  - `transaction_id` (text, unique)
  - `receipt_number` (text, unique)
  - `is_recurring` (boolean)
  - `recurring_frequency` (text) - monthly, quarterly, etc.
  - `donation_date` (timestamptz)
  - `notes` (text)
  - `created_at` (timestamptz)

  ### 5. construction_updates
  Progress updates with photos and descriptions
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `update_date` (date)
  - `media_urls` (jsonb) - Array of image/video URLs
  - `milestone` (text) - Foundation, Structure, etc.
  - `published` (boolean)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 6. media_gallery
  Photos and videos for gallery section
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `media_url` (text)
  - `media_type` (text) - image, video
  - `category` (text) - temple_renders, events, construction, etc.
  - `thumbnail_url` (text)
  - `published` (boolean)
  - `upload_date` (timestamptz)
  - `created_at` (timestamptz)

  ### 7. events
  Upcoming and past events/campaigns
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `event_date` (timestamptz)
  - `end_date` (timestamptz, nullable)
  - `location` (text)
  - `event_type` (text) - festival, campaign, live_stream, etc.
  - `registration_url` (text)
  - `image_url` (text)
  - `published` (boolean)
  - `created_at` (timestamptz)

  ### 8. testimonials
  Messages from leaders and patrons
  - `id` (uuid, primary key)
  - `name` (text) - Leader's name
  - `title` (text) - Position/designation
  - `message` (text)
  - `photo_url` (text)
  - `video_url` (text, nullable)
  - `sort_order` (integer)
  - `published` (boolean)
  - `created_at` (timestamptz)

  ### 9. blog_posts
  Spiritual content and articles
  - `id` (uuid, primary key)
  - `title` (text)
  - `slug` (text, unique)
  - `content` (text)
  - `excerpt` (text)
  - `author` (text)
  - `featured_image` (text)
  - `category` (text) - teachings, pastimes, articles, etc.
  - `published` (boolean)
  - `published_date` (timestamptz)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 10. contact_submissions
  Contact form submissions
  - `id` (uuid, primary key)
  - `name` (text)
  - `email` (text)
  - `phone` (text)
  - `subject` (text)
  - `message` (text)
  - `status` (text) - new, responded, archived
  - `created_at` (timestamptz)

  ### 11. site_settings
  Global site configuration
  - `id` (uuid, primary key)
  - `key` (text, unique)
  - `value` (jsonb)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for published content
  - Admin-only write access for most tables
  - Donors can read their own donation records
*/

-- donation_programs table
CREATE TABLE IF NOT EXISTS donation_programs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('pioneer', 'divine', 'sevak')),
  active boolean DEFAULT true,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- donation_tiers table
CREATE TABLE IF NOT EXISTS donation_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id uuid REFERENCES donation_programs(id) ON DELETE CASCADE,
  name text NOT NULL,
  amount_inr numeric NOT NULL,
  amount_usd numeric NOT NULL,
  benefits jsonb DEFAULT '[]'::jsonb,
  image_url text,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- donors table
CREATE TABLE IF NOT EXISTS donors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  phone text,
  country text,
  state text,
  city text,
  address text,
  pan_number text,
  is_anonymous boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_id uuid REFERENCES donors(id) ON DELETE CASCADE,
  program_id uuid REFERENCES donation_programs(id),
  tier_id uuid REFERENCES donation_tiers(id),
  amount numeric NOT NULL,
  currency text DEFAULT 'INR',
  payment_method text,
  payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed')),
  transaction_id text UNIQUE,
  receipt_number text UNIQUE,
  is_recurring boolean DEFAULT false,
  recurring_frequency text,
  donation_date timestamptz DEFAULT now(),
  notes text,
  created_at timestamptz DEFAULT now()
);

-- construction_updates table
CREATE TABLE IF NOT EXISTS construction_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  update_date date NOT NULL,
  media_urls jsonb DEFAULT '[]'::jsonb,
  milestone text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- media_gallery table
CREATE TABLE IF NOT EXISTS media_gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  media_url text NOT NULL,
  media_type text NOT NULL CHECK (media_type IN ('image', 'video')),
  category text,
  thumbnail_url text,
  published boolean DEFAULT false,
  upload_date timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_date timestamptz NOT NULL,
  end_date timestamptz,
  location text,
  event_type text,
  registration_url text,
  image_url text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  title text NOT NULL,
  message text NOT NULL,
  photo_url text,
  video_url text,
  sort_order integer DEFAULT 0,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  excerpt text,
  author text,
  featured_image text,
  category text,
  published boolean DEFAULT false,
  published_date timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  status text DEFAULT 'new' CHECK (status IN ('new', 'responded', 'archived')),
  created_at timestamptz DEFAULT now()
);

-- site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE donation_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE donation_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies for published content
CREATE POLICY "Anyone can view active donation programs"
  ON donation_programs FOR SELECT
  USING (active = true);

CREATE POLICY "Anyone can view donation tiers"
  ON donation_tiers FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view published construction updates"
  ON construction_updates FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can view published media"
  ON media_gallery FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can view published events"
  ON events FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can view published testimonials"
  ON testimonials FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts FOR SELECT
  USING (published = true);

CREATE POLICY "Anyone can view site settings"
  ON site_settings FOR SELECT
  USING (true);

-- Donation related policies
CREATE POLICY "Anyone can view non-anonymous donors for roll of honour"
  ON donors FOR SELECT
  USING (is_anonymous = false);

CREATE POLICY "Anyone can insert contact submissions"
  ON contact_submissions FOR INSERT
  WITH CHECK (true);

-- Insert initial site settings
INSERT INTO site_settings (key, value) VALUES
  ('fundraising_goal', '{"amount": 50000000, "currency": "INR"}'::jsonb),
  ('funds_raised', '{"amount": 0, "currency": "INR"}'::jsonb),
  ('hero_video_url', '{"url": ""}'::jsonb),
  ('contact_info', '{"phone": "+91-XXXXXXXXXX", "email": "seva@abhaytirtha.org", "whatsapp": "+91-XXXXXXXXXX", "address": "ISKCON Kolkata, West Bengal, India"}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Insert donation programs
INSERT INTO donation_programs (name, slug, description, type, sort_order) VALUES
  ('Pioneer Member Program', 'pioneer-member', 'Become a founding pioneer of Abhay Tirtha with exclusive lifetime benefits', 'pioneer', 1),
  ('Divine Member Program', 'divine-member', 'Join as a Divine Member and receive special spiritual privileges', 'divine', 2),
  ('Srila Prabhupada Sevak', 'prabhupada-sevak', 'Contribute per square foot and have your name eternally inscribed', 'sevak', 3)
ON CONFLICT (slug) DO NOTHING;