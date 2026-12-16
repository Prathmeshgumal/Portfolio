-- Messages sent through the "Get in touch" form.
CREATE TABLE IF NOT EXISTS inquiries (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  phone       TEXT,
  note        TEXT        NOT NULL,
  ip_hash     TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS inquiries_ip_hash_idx ON inquiries (ip_hash, created_at);

-- Failed admin logins, used to slow down password guessing.
CREATE TABLE IF NOT EXISTS login_attempts (
  id          BIGSERIAL PRIMARY KEY,
  ip_hash     TEXT        NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS login_attempts_ip_hash_idx ON login_attempts (ip_hash, created_at);

-- Resume PDFs uploaded from the admin page. The newest row is the one served at /resume.
CREATE TABLE IF NOT EXISTS resumes (
  id           BIGSERIAL PRIMARY KEY,
  file_name    TEXT        NOT NULL,
  size_bytes   INTEGER     NOT NULL,
  data         BYTEA       NOT NULL,
  uploaded_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS resumes_uploaded_at_idx ON resumes (uploaded_at DESC);
