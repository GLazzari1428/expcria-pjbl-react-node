CREATE DATABASE IF NOT EXISTS colecao_discos;
USE colecao_discos;

CREATE TABLE IF NOT EXISTS discos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  artista VARCHAR(150) NOT NULL,
  genero VARCHAR(80),
  ano_lancamento INT,
  gravadora VARCHAR(150),
  estado_conservacao ENUM('novo', 'excelente', 'bom', 'regular', 'ruim') DEFAULT 'bom'
);

INSERT INTO discos (titulo, artista, genero, ano_lancamento, gravadora, estado_conservacao) VALUES
('Radio K.A.O.S', 'Roger Waters', 'Rock', 1987, 'CBS', 'bom'),
('Animals', 'Pink Floyd', 'Rock Progressivo', 1977, 'CBS', 'bom'),
('Pink Floyd At Pompeii MCMLXXII', 'Pink Floyd', 'Rock Progressivo', 2025, 'Columbia', 'bom'),
('Random Access Memories', 'Daft Punk', 'Eletronica', 2013, 'Columbia', 'bom'),
('O Concreto Ja Rachou', 'Plebe Rude', 'Punk Rock', 1985, 'EMI', 'bom'),
('Wish You Were Here', 'Pink Floyd', 'Rock Progressivo', 1994, 'EMI', 'excelente'),
('Heaven And Hell', 'Black Sabbath', 'Heavy Metal', 2006, 'Essential! Records', 'bom'),
('A Saucerful Of Secrets', 'Pink Floyd', 'Rock Progressivo', NULL, 'Harvest', 'bom'),
('Atom Heart Mother', 'Pink Floyd', 'Rock Progressivo', 1972, 'Odeon', 'bom'),
('Senjutsu', 'Iron Maiden', 'Heavy Metal', 2021, 'Parlophone', 'bom'),
('Construcao', 'Chico Buarque', 'MPB', 1971, 'Philips', 'bom'),
('Chico Buarque', 'Chico Buarque', 'MPB', 1978, 'Philips', 'bom'),
('Atom Heart Mother', 'Pink Floyd', 'Rock Progressivo', 2016, 'Pink Floyd Records', 'excelente'),
('The Dark Side Of The Moon', 'Pink Floyd', 'Rock Progressivo', 2016, 'Pink Floyd Records', 'excelente'),
('Equinoxe', 'Jean-Michel Jarre', 'Eletronica', 1979, 'Polydor', 'excelente'),
('Oxygene', 'Jean-Michel Jarre', 'Eletronica', 1985, 'Polydor', 'bom'),
('Rendez-Vous', 'Jean-Michel Jarre', 'Eletronica', 1986, 'Polydor', 'bom'),
('The Wall', 'Pink Floyd', 'Rock Progressivo', 2016, 'Sony Music', 'excelente'),
('Songs In The Key Of Life', 'Stevie Wonder', 'Soul', 1976, 'Tamla', 'bom'),
('Fear Inoculum', 'Tool', 'Progressive Metal', 2019, 'Tool Dissectional', 'bom'),
('Lateralus', 'Tool', 'Progressive Metal', 2001, 'Volcano', 'bom'),
('Cabeca Dinossauro', 'Titas', 'Rock', 1986, 'WEA', 'regular'),
('Undertow', 'Tool', 'Progressive Metal', NULL, 'Zoo Entertainment', 'bom');
