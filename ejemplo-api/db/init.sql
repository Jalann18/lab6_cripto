CREATE TABLE IF NOT EXISTS USERS (
  id SERIAL PRIMARY KEY,
  name TEXT,
  secret TEXT
);

INSERT INTO USERS (id, name, secret) VALUES
  (1, 'Marcelo Yáñez', 'UDP{esta_no_es_la_flag}'),
  (69420, 'Cosme Fulanito', 'UDP{sigue_buscando}'),
  (177013, 'Admin', 'UDP{fuerza_bruta_ftw}'),
  (1529672959, 'FLAG', 'UDP{mejor_que_hacer_fuerza_bruta}');
