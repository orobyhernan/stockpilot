/* 1. Accounts */
CREATE TABLE IF NOT EXISTS users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE CHECK (email = lower(email)),
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

/* 2. Products, each owned by one user */
CREATE TABLE IF NOT EXISTS products (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  min_quantity INTEGER NOT NULL CHECK (min_quantity >= 1),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

/* 3. History of goods in and goods out */
CREATE TABLE IF NOT EXISTS movements (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  change INTEGER NOT NULL CHECK (change <> 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

/* 4. Indexes: find one user's rows quickly */
CREATE INDEX IF NOT EXISTS products_user_id_index ON products (user_id);
CREATE INDEX IF NOT EXISTS movements_user_id_index ON movements (user_id);