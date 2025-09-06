-- Add gmail_id column to emails table for Gmail integration
ALTER TABLE public.emails 
ADD COLUMN gmail_id text;

-- Create unique index to prevent duplicate emails from Gmail
CREATE UNIQUE INDEX IF NOT EXISTS idx_emails_gmail_user 
ON public.emails (gmail_id, user_id) 
WHERE gmail_id IS NOT NULL;