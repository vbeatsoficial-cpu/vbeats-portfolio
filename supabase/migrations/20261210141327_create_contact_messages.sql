/*
# Create contact messages table

1. New Tables
- contact_messages
- id: unique identifier for each message.
- name: visitor name.
- contact: visitor email or WhatsApp number.
- project_type: selected project category.
- message: project details supplied by the visitor.
- created_at: time the request was received.

2. Security
- Row Level Security is enabled.
- Anonymous and authenticated visitors may insert a message only when all fields are present and within the declared limits.
- Reading, editing, and deleting messages is denied to the public roles.
- Only INSERT is granted to anon and authenticated because the portfolio form does not expose submissions back to visitors.

3. Important Notes
- This is a single-tenant public contact form with no sign-in flow.
- Contact details are stored for the portfolio owner to follow up.
*/

CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  contact text NOT NULL CHECK (char_length(contact) BETWEEN 5 AND 160),
  project_type text NOT NULL CHECK (char_length(project_type) BETWEEN 2 AND 100),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON public.contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "select_contact_messages" ON public.contact_messages;
CREATE POLICY "select_contact_messages" ON public.contact_messages FOR SELECT TO anon, authenticated USING (false);

DROP POLICY IF EXISTS "insert_contact_messages" ON public.contact_messages;
CREATE POLICY "insert_contact_messages" ON public.contact_messages FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(name) BETWEEN 2 AND 120
  AND char_length(contact) BETWEEN 5 AND 160
  AND char_length(project_type) BETWEEN 2 AND 100
  AND char_length(message) BETWEEN 10 AND 3000
);

DROP POLICY IF EXISTS "update_contact_messages" ON public.contact_messages;
CREATE POLICY "update_contact_messages" ON public.contact_messages FOR UPDATE TO anon, authenticated USING (false) WITH CHECK (false);

DROP POLICY IF EXISTS "delete_contact_messages" ON public.contact_messages;
CREATE POLICY "delete_contact_messages" ON public.contact_messages FOR DELETE TO anon, authenticated USING (false);