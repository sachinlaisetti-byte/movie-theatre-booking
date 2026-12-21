CREATE TABLE IF NOT EXISTS seats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  screen_id INTEGER NOT NULL,
  row_label TEXT NOT NULL,
  seat_number INTEGER NOT NULL CHECK (seat_number > 0),
  seat_type TEXT NOT NULL DEFAULT 'standard' CHECK (seat_type IN ('standard', 'premium', 'vip')),
  UNIQUE (screen_id, row_label, seat_number),
  FOREIGN KEY (screen_id) REFERENCES screens(id) ON DELETE RESTRICT
);
