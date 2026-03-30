-- Run this script in your Supabase SQL Editor to create the tables.

-- ENUM Types
CREATE TYPE user_role AS ENUM ('customer', 'worker', 'dealer', 'admin');
CREATE TYPE verification_status_enum AS ENUM ('none', 'pending', 'approved', 'rejected');
CREATE TYPE bid_status_enum AS ENUM ('pending', 'accepted', 'rejected');
CREATE TYPE booking_status_enum AS ENUM ('pending', 'confirmed', 'cancelled');
CREATE TYPE job_status_enum AS ENUM ('open', 'assigned', 'completed', 'cancelled');
CREATE TYPE product_verification_status AS ENUM ('pending', 'verified', 'rejected');
CREATE TYPE tx_type_enum AS ENUM ('labor', 'material');
CREATE TYPE tx_status_enum AS ENUM ('pending', 'completed', 'cancelled', 'disputed');
CREATE TYPE escrow_status_enum AS ENUM ('held', 'released', 'refunded');

-- Table: users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role user_role NOT NULL,
    profile JSONB,
    is_verified BOOLEAN DEFAULT FALSE,
    verification_documents TEXT[],
    verification_status verification_status_enum DEFAULT 'none',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dealer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    serial_number TEXT NOT NULL UNIQUE,
    description TEXT,
    price NUMERIC,
    images TEXT[],
    blockchain_hash TEXT,
    verification_status product_verification_status DEFAULT 'pending',
    ai_trust_score NUMERIC,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: jobs
CREATE TABLE jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    budget NUMERIC NOT NULL,
    location TEXT NOT NULL,
    status job_status_enum DEFAULT 'open',
    assigned_worker_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: bids
CREATE TABLE bids (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    worker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount NUMERIC NOT NULL,
    proposal TEXT NOT NULL,
    estimated_days INTEGER,
    status bid_status_enum DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: bookings
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    workspace_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    check_in_date TIMESTAMP WITH TIME ZONE NOT NULL,
    check_out_date TIMESTAMP WITH TIME ZONE NOT NULL,
    total_price NUMERIC NOT NULL,
    status booking_status_enum DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: portfolio_items
CREATE TABLE portfolio_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    worker_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    image_url TEXT NOT NULL,
    is_ai_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: transactions
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    seller_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type tx_type_enum NOT NULL,
    item_ref UUID NOT NULL, -- Logical ref to job/product/booking
    amount NUMERIC NOT NULL,
    status tx_status_enum DEFAULT 'pending',
    escrow_status escrow_status_enum DEFAULT 'held',
    blockchain_tx_id TEXT,
    stripe_payment_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Table: verification_logs
CREATE TABLE verification_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    image_reference TEXT NOT NULL,
    trust_score NUMERIC NOT NULL,
    verdict TEXT NOT NULL,
    details TEXT[],
    request_timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    meta JSONB
);

-- Security: Set up basic RLS policies (optional, can be done later in UI)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE bids ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE verification_logs ENABLE ROW LEVEL SECURITY;

-- Note: In an actual production scenario, you would create specific policies
-- to allow proper access. For now, we can create a permissive policy for testing:
CREATE POLICY "Allow all access for authenticated users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all access" ON products FOR ALL USING (true);
CREATE POLICY "Allow all access" ON jobs FOR ALL USING (true);
CREATE POLICY "Allow all access" ON bids FOR ALL USING (true);
CREATE POLICY "Allow all access" ON bookings FOR ALL USING (true);
CREATE POLICY "Allow all access" ON portfolio_items FOR ALL USING (true);
CREATE POLICY "Allow all access" ON reviews FOR ALL USING (true);
CREATE POLICY "Allow all access" ON transactions FOR ALL USING (true);
CREATE POLICY "Allow all access" ON verification_logs FOR ALL USING (true);
