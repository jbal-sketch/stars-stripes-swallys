-- Supabase Database Setup for Stars, Stripes & Swallys
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Pubs table
CREATE TABLE IF NOT EXISTS pubs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  tartan_rating INTEGER CHECK (tartan_rating >= 1 AND tartan_rating <= 5) DEFAULT 3,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Convoy posts table
CREATE TABLE IF NOT EXISTS convoy_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  post_type TEXT CHECK (post_type IN ('OFFERING', 'NEEDING')) NOT NULL,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  travel_date DATE NOT NULL,
  seats_available INTEGER CHECK (seats_available > 0) DEFAULT 1,
  phone_number TEXT NOT NULL, -- Stored but never displayed in UI
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Safety disclaimer acknowledgment
CREATE TABLE IF NOT EXISTS safety_acknowledgments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  acknowledged_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(user_id)
);

-- Row Level Security (RLS) Policies

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE convoy_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_acknowledgments ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Pubs policies (public read, admin write - for now, allow all authenticated writes)
CREATE POLICY "Anyone can view pubs"
  ON pubs FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert pubs"
  ON pubs FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Convoy posts policies
CREATE POLICY "Anyone can view convoy posts"
  ON convoy_posts FOR SELECT
  USING (true);

CREATE POLICY "Users can create own convoy posts"
  ON convoy_posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own convoy posts"
  ON convoy_posts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own convoy posts"
  ON convoy_posts FOR DELETE
  USING (auth.uid() = user_id);

-- Safety acknowledgments policies
CREATE POLICY "Users can view own acknowledgment"
  ON safety_acknowledgments FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own acknowledgment"
  ON safety_acknowledgments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (
    NEW.id,
    'user_' || substr(NEW.id::text, 1, 8)
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert initial pub data (Boston and Miami)
INSERT INTO pubs (name, address, city, latitude, longitude, tartan_rating) VALUES
  ('The Black Rose', '160 State St, Boston, MA 02109', 'Boston', 42.3584, -71.0576, 4),
  ('The Kinsale Irish Pub', '2 Center Plaza, Boston, MA 02108', 'Boston', 42.3598, -71.0592, 4),
  ('McGreevy''s', '911 Boylston St, Boston, MA 02115', 'Boston', 42.3486, -71.0827, 3),
  ('The Dubliner', '2 South Market Building, Boston, MA 02109', 'Boston', 42.3601, -71.0542, 5),
  ('Mac''s American Pub', '116 Lansdowne St, Boston, MA 02215', 'Boston', 42.3476, -71.0956, 3),
  ('The Field', '20 Prospect St, Cambridge, MA 02139', 'Boston', 42.3736, -71.1189, 4),
  ('The Clover', '1 Lansdowne St, Boston, MA 02215', 'Boston', 42.3476, -71.0956, 3),
  ('The Banshee', '934 Dorchester Ave, Boston, MA 02125', 'Boston', 42.3156, -71.0528, 4),
  ('The Druid', '1357 Cambridge St, Cambridge, MA 02139', 'Boston', 42.3736, -71.1189, 4),
  ('The Plough and Stars', '912 Massachusetts Ave, Cambridge, MA 02139', 'Boston', 42.3736, -71.1189, 3),
  ('Mac''s Club Deuce', '222 14th St, Miami Beach, FL 33139', 'Miami', 25.7907, -80.1300, 4),
  ('The Abbey Brewing Company', '1115 16th St, Miami Beach, FL 33139', 'Miami', 25.7907, -80.1300, 4),
  ('Finnegan''s Way', '1645 Washington Ave, Miami Beach, FL 33139', 'Miami', 25.7907, -80.1300, 3),
  ('The Irish Pub', '837 Washington Ave, Miami Beach, FL 33139', 'Miami', 25.7907, -80.1300, 4),
  ('The Local', '150 Giralda Ave, Coral Gables, FL 33134', 'Miami', 25.7617, -80.1918, 4),
  ('Fado Irish Pub', '900 S Miami Ave, Miami, FL 33130', 'Miami', 25.7617, -80.1918, 5),
  ('The Corner Irish Pub', '1035 N Miami Ave, Miami, FL 33136', 'Miami', 25.7617, -80.1918, 3),
  ('The Irish Times', '5850 Sunset Dr, South Miami, FL 33143', 'Miami', 25.7075, -80.2937, 4),
  ('The Field Irish Pub', '1 Washington Ave, Miami Beach, FL 33139', 'Miami', 25.7907, -80.1300, 4),
  ('The Dubliner Miami', '11401 NW 12th St, Miami, FL 33172', 'Miami', 25.7617, -80.1918, 3)
ON CONFLICT DO NOTHING;

