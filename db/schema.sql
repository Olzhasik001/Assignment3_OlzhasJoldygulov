DROP TABLE IF EXISTS steps;
DROP TABLE IF EXISTS recipes;

CREATE TABLE recipes (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL CHECK (btrim(name) <> ''),
  cuisine      TEXT NOT NULL CHECK (btrim(cuisine) <> ''),
  difficulty   TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  cooking_time INTEGER NOT NULL CHECK (cooking_time > 0),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE steps (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id   UUID NOT NULL REFERENCES recipes (id) ON DELETE CASCADE,
  position    INTEGER NOT NULL CHECK (position > 0),
  instruction TEXT NOT NULL CHECK (btrim(instruction) <> ''),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
