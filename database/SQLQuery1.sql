create database MangaRogaDB;
GO

use mangarogadb

USE MangaRogaDB;
GO

-- 1. Insertar un Género de prueba (ID será 1)
INSERT INTO Generos (Nombre) VALUES ('Shonen');

-- 2. Insertar un Autor de prueba (ID será 1)
INSERT INTO Autores (Nombre) VALUES ('Gege Akutami');

-- 3. Insertar el Manga (Usando el AutorID=1 y GeneroID=1 que acabamos de crear)
INSERT INTO Mangas (Titulo, Sinopsis, PortadaURL, Precio, Stock, Tomo, FechaLanzamiento, EsLanzamiento, EsRecomendado, Activo, AutorID, GeneroID)
VALUES (
    'Jujutsu Kaisen', 
    'Yuji Itadori es un genio en el atletismo que se ve envuelto en el mundo de las maldiciones.', 
    'https://m.media-amazon.com/images/I/81p2g6-yx-L._AC_UF1000,1000_QL80_.jpg', 
    100000, 
    10, 
    11, 
    '2026-08-25', 
    0, 
    1, 
    1, 
    1, 
    1
);
GO

USE MangaRogaDB;
GO

-- 1. Insertar Autores
INSERT INTO Autores (Nombre) VALUES 
('Naoki Urasawa'), ('Makoto Yukimura'), ('Takehiko Inoue'), ('Eiichiro Oda'), ('Hajime Isayama');

-- 2. Insertar Géneros
INSERT INTO Generos (Nombre) VALUES 
('Seinen'), ('Shonen'), ('Acción'), ('Fantasía');

-- 3. Insertar Mangas (Usando los IDs de autores y géneros)
INSERT INTO Mangas (Titulo, Sinopsis, PortadaURL, Precio, Stock, Tomo, FechaLanzamiento, EsLanzamiento, EsRecomendado, Activo, AutorID, GeneroID) 
VALUES 
-- (Nota: Ya tienes Jujutsu Kaisen insertado, estos son nuevos)
('Monster', 'Un cirujano salva la vida de un niño, sin saber que se convertirá en un asesino.', 'https://covers.openlibrary.org/b/id/10546238-M.jpg', 120000, 10, 3, '2026-01-15', 0, 1, 1, 1, 1),
('Vinland Saga', 'La historia de vikingos y venganza de Thorfinn.', 'https://covers.openlibrary.org/b/id/11601685-M.jpg', 145000, 15, 1, '2026-02-20', 0, 1, 1, 2, 1),
('Vagabond', 'La vida del legendario espadachín Miyamoto Musashi.', 'https://covers.openlibrary.org/b/id/10386256-M.jpg', 185000, 5, 3, '2026-03-10', 0, 1, 1, 3, 1),
('One Piece', 'Luffy y su tripulación buscan el tesoro más grande del mundo.', 'https://covers.openlibrary.org/b/id/10738227-M.jpg', 90000, 30, 29, '2026-04-05', 0, 1, 1, 4, 2),
('Attack on Titan', 'La humanidad lucha contra gigantes devoradores de hombres.', 'https://covers.openlibrary.org/b/id/10546238-M.jpg', 110000, 20, 1, '2026-05-12', 0, 1, 1, 5, 3),
('20th Century Boys', 'Un grupo de amigos debe salvar el mundo de un culto apocalíptico.', 'https://covers.openlibrary.org/b/id/11601685-M.jpg', 130000, 8, 2, '2026-06-18', 0, 0, 1, 1, 1),
('Berserk', 'Guts, un mercenario, busca venganza en un mundo oscuro.', 'https://covers.openlibrary.org/b/id/10386256-M.jpg', 160000, 12, 1, '2026-07-22', 1, 0, 1, 3, 4),
('Death Note', 'Un estudiante encuentra un cuaderno que mata a quien sea escrito en él.', 'https://covers.openlibrary.org/b/id/10738227-M.jpg', 95000, 0, 1, '2026-08-30', 1, 0, 1, 5, 2), -- STOCK 0 para probar validación
('Fullmetal Alchemist', 'Dos hermanos buscan la piedra filosofal.', 'https://covers.openlibrary.org/b/id/10546238-M.jpg', 125000, 25, 5, '2026-09-14', 1, 0, 1, 2, 4),
('Chainsaw Man', 'Un joven se fusiona con un demonio motosierra.', 'https://covers.openlibrary.org/b/id/11601685-M.jpg', 105000, 18, 1, '2026-10-01', 1, 1, 1, 4, 3);
GO


-- ============================================================
-- PASO 0 (solo mirar): estado actual, antes de cambiar nada
-- ============================================================
SELECT m.MangaID, m.Titulo, m.Tomo, m.AutorID, a.Nombre AS AutorActual
FROM Mangas m
LEFT JOIN Autores a ON a.AutorID = m.AutorID
ORDER BY m.MangaID;

SELECT * FROM Autores;

-- ============================================================
-- PASO 1: crear los autores correctos (solo los que no existan)
-- ============================================================
INSERT INTO Autores (Nombre)
SELECT v.Nombre
FROM (VALUES
    ('Gege Akutami'),
    ('Naoki Urasawa'),
    ('Makoto Yukimura'),
    ('Takehiko Inoue'),
    ('Eiichiro Oda'),
    ('Hajime Isayama'),
    ('Kentaro Miura'),
    ('Tsugumi Ohba / Takeshi Obata'),
    ('Hiromu Arakawa'),
    ('Tatsuki Fujimoto')
) AS v(Nombre)
WHERE NOT EXISTS (SELECT 1 FROM Autores a WHERE a.Nombre = v.Nombre);

-- ============================================================
-- PASO 2: asignar a cada manga su autor, buscando por título
-- ============================================================
UPDATE m
SET m.AutorID = a.AutorID
FROM Mangas m
JOIN (VALUES
    ('Jujutsu Kaisen',      'Gege Akutami'),
    ('Monster',             'Naoki Urasawa'),
    ('Vinland Saga',        'Makoto Yukimura'),
    ('Vagabond',            'Takehiko Inoue'),
    ('One Piece',           'Eiichiro Oda'),
    ('Attack on Titan',     'Hajime Isayama'),
    ('20th Century Boys',   'Naoki Urasawa'),
    ('Berserk',             'Kentaro Miura'),
    ('Death Note',          'Tsugumi Ohba / Takeshi Obata'),
    ('Fullmetal Alchemist', 'Hiromu Arakawa'),
    ('Chainsaw Man',        'Tatsuki Fujimoto')
) AS x(Titulo, Autor) ON m.Titulo = x.Titulo
JOIN Autores a ON a.Nombre = x.Autor;

-- ============================================================
-- PASO 3: verificar el resultado
-- ============================================================
SELECT m.MangaID, m.Titulo, m.Tomo, a.Nombre AS Autor
FROM Mangas m
LEFT JOIN Autores a ON a.AutorID = m.AutorID
ORDER BY m.MangaID;

-- Autores que ya no tienen ningún manga (los viejos con nombres incorrectos).
-- Revisa la lista y, si estás seguro, bórralos quitando los "--" del DELETE.
SELECT a.AutorID, a.Nombre
FROM Autores a
WHERE NOT EXISTS (SELECT 1 FROM Mangas m WHERE m.AutorID = a.AutorID);

-- DELETE FROM Autores
-- WHERE NOT EXISTS (SELECT 1 FROM Mangas m WHERE m.AutorID = Autores.AutorID);



-- Actualiza la portada de cada manga para que apunte a una imagen propia de la app.
-- Las imágenes van en: src/assets/portadas/  (dentro del proyecto Ionic)
-- Nombre de archivo sugerido: titulo-tomo.jpg (todo minúsculas, sin espacios)

UPDATE Mangas SET PortadaURL = 'assets/portadas/jujutsu-kaisen-11.jpg'     WHERE MangaID = 1;   -- Jujutsu Kaisen, tomo 11
UPDATE Mangas SET PortadaURL = 'assets/portadas/monster-3.png'             WHERE MangaID = 2;   -- Monster, tomo 3
UPDATE Mangas SET PortadaURL = 'assets/portadas/vinland-saga-1.jpg'        WHERE MangaID = 3;   -- Vinland Saga, tomo 1
UPDATE Mangas SET PortadaURL = 'assets/portadas/vagabond-3.png'            WHERE MangaID = 4;   -- Vagabond, tomo 3
UPDATE Mangas SET PortadaURL = 'assets/portadas/one-piece-29.jpg'          WHERE MangaID = 5;   -- One Piece, tomo 29
UPDATE Mangas SET PortadaURL = 'assets/portadas/attack-on-titan-1.png'     WHERE MangaID = 6;   -- Attack on Titan, tomo 1
UPDATE Mangas SET PortadaURL = 'assets/portadas/20th-century-boys-2.jpg'   WHERE MangaID = 7;   -- 20th Century Boys, tomo 2
UPDATE Mangas SET PortadaURL = 'assets/portadas/berserk-1.jpg'             WHERE MangaID = 8;   -- Berserk, tomo 1
UPDATE Mangas SET PortadaURL = 'assets/portadas/death-note-1.jpg'          WHERE MangaID = 9;   -- Death Note, tomo 1
UPDATE Mangas SET PortadaURL = 'assets/portadas/fullmetal-alchemist-5.png' WHERE MangaID = 10;  -- Fullmetal Alchemist, tomo 5
UPDATE Mangas SET PortadaURL = 'assets/portadas/chainsaw-man-1.png'        WHERE MangaID = 11;  -- Chainsaw Man, tomo 1

SELECT MangaID, Titulo, Tomo, PortadaURL FROM Mangas ORDER BY MangaID;