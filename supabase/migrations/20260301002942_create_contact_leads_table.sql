/*
  # Create Contact Leads Table

  1. New Tables
    - `contact_leads`
      - `id` (uuid, primary key) - Unique identifier for each lead
      - `first_name` (text) - Contact's first name
      - `last_name` (text) - Contact's last name
      - `email` (text) - Contact's email address
      - `phone` (text) - Contact's phone number
      - `message` (text) - Message content
      - `interested_trim` (text, nullable) - Which Frontier trim they're interested in
      - `request_type` (text) - Type of request (test-drive, inventory, contact, newsletter)
      - `created_at` (timestamptz) - When the lead was created
      - `status` (text) - Lead status (new, contacted, completed)

  2. Security
    - Enable RLS on `contact_leads` table
    - Add policy for public inserts (anyone can submit a contact form)
    - Add policy for authenticated admin users to view leads (future use)
*/

CREATE TABLE IF NOT EXISTS contact_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  interested_trim text,
  request_type text NOT NULL DEFAULT 'contact',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all leads"
  ON contact_leads
  FOR SELECT
  TO authenticated
  USING (true);
