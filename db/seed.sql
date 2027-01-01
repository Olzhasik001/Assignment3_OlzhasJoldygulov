INSERT INTO recipes (id, name, cuisine, difficulty, cooking_time) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 'Spaghetti Carbonara', 'Italian', 'medium', 25),
  ('a1b2c3d4-0002-4000-8000-000000000002', 'Beshbarmak', 'Kazakh', 'hard', 180),
  ('a1b2c3d4-0003-4000-8000-000000000003', 'Greek Salad', 'Greek', 'easy', 10),
  ('a1b2c3d4-0004-4000-8000-000000000004', 'Chicken Tikka Masala', 'Indian', 'medium', 60),
  ('a1b2c3d4-0005-4000-8000-000000000005', 'Pancakes', 'American', 'easy', 20);

INSERT INTO steps (recipe_id, position, instruction) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 1, 'Boil the spaghetti in salted water'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 2, 'Fry the pancetta until crisp'),
  ('a1b2c3d4-0001-4000-8000-000000000001', 3, 'Mix eggs with cheese and combine everything'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 1, 'Simmer the meat for three hours'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 2, 'Roll out and cut the dough'),
  ('a1b2c3d4-0002-4000-8000-000000000002', 3, 'Cook the dough in the broth and serve with meat'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 1, 'Chop the vegetables'),
  ('a1b2c3d4-0003-4000-8000-000000000003', 2, 'Add feta, olives and olive oil'),
  ('a1b2c3d4-0005-4000-8000-000000000005', 1, 'Whisk flour, milk and eggs'),
  ('a1b2c3d4-0005-4000-8000-000000000005', 2, 'Fry each side until golden');
