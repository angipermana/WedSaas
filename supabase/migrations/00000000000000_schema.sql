-- Create profiles table
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create subscriptions table
CREATE TABLE public.subscriptions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  plan text NOT NULL DEFAULT 'FREE', -- FREE, PREMIUM, BUSINESS
  status text NOT NULL DEFAULT 'ACTIVE',
  current_period_end timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create invitations table
CREATE TABLE public.invitations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  theme text NOT NULL DEFAULT 'Classic Elegant',
  status text NOT NULL DEFAULT 'DRAFT', -- DRAFT, PUBLISHED
  published_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create invitation_couples table
CREATE TABLE public.invitation_couples (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL UNIQUE,
  bride_name text,
  groom_name text,
  bride_parents text,
  groom_parents text,
  love_story text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create invitation_events table
CREATE TABLE public.invitation_events (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL UNIQUE,
  akad_date date,
  akad_time text,
  akad_venue text,
  reception_date date,
  reception_time text,
  reception_venue text,
  maps_link text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create invitation_gallery table
CREATE TABLE public.invitation_gallery (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL,
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create rsvps table
CREATE TABLE public.rsvps (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  whatsapp text,
  guest_count integer DEFAULT 1,
  status text NOT NULL, -- attending, not_attending
  message text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create guest_messages table
CREATE TABLE public.guest_messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  message text NOT NULL,
  is_hidden boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create gift_accounts table
CREATE TABLE public.gift_accounts (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL,
  bank_name text NOT NULL,
  account_number text NOT NULL,
  account_holder text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create gift_confirmations table
CREATE TABLE public.gift_confirmations (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  invitation_id uuid REFERENCES public.invitations(id) ON DELETE CASCADE NOT NULL,
  sender_name text NOT NULL,
  amount numeric,
  proof_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create white_label_settings table
CREATE TABLE public.white_label_settings (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  logo_url text,
  custom_domain text UNIQUE,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_couples ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitation_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guest_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_confirmations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.white_label_settings ENABLE ROW LEVEL SECURITY;

-- Basic Policies (simplified for MVP)
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Invitations: users can CRUD own, public can read published
CREATE POLICY "Users can CRUD own invitations" ON public.invitations FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Public can view published invitations" ON public.invitations FOR SELECT USING (status = 'PUBLISHED');

-- RSVPs & Messages: public can insert, owner can read/update
CREATE POLICY "Public can insert rsvps" ON public.rsvps FOR INSERT WITH CHECK (true);
CREATE POLICY "Owner can manage rsvps" ON public.rsvps FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));

CREATE POLICY "Public can view guest messages" ON public.guest_messages FOR SELECT USING (is_hidden = false);
CREATE POLICY "Public can insert guest messages" ON public.guest_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Owner can manage guest messages" ON public.guest_messages FOR ALL USING (auth.uid() IN (SELECT user_id FROM public.invitations WHERE id = invitation_id));
