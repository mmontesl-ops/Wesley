-- Crear tabla de Productos
CREATE TABLE IF NOT EXISTS productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    categoria TEXT NOT NULL,
    ml INTEGER NOT NULL,
    precio REAL NOT NULL,
    stock INTEGER NOT NULL
);

-- Insertar los perfumes iniciales de Wesley para la demostración
INSERT INTO productos (nombre, categoria, ml, precio, stock) VALUES 
('Wesley Intense', 'Amaderado', 100, 850.00, 15),
('Wesley Aqua Premium', 'Cítrico', 120, 620.00, 2),
('Wesley Rose Gold', 'Floral', 75, 740.00, 0);