CREATE DATABASE saep_db;
USE saep_db;

-------------------------------------------------
-- TABELA: Usuario
-------------------------------------------------
CREATE TABLE usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    login VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(100) NOT NULL
);

-- Inserir 3 usuários (mesmo você usando só 1, o requisito pede 3 registros)
INSERT INTO usuario (nome, login, senha) VALUES
('Administrador', 'admin', '123456'),
('João Silva', 'joao', 'senha123'),
('Evellyn Sene', 'evellyn', 'abc123');

-------------------------------------------------
-- TABELA: Produto
-------------------------------------------------
CREATE TABLE produto (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL CHECK (categoria IN ('smartphone', 'notebook', 'smart_tv')),
    descricao TEXT,
    tensao VARCHAR(20) NOT NULL,
    dimensoes VARCHAR(100) NOT NULL,
    resolucao VARCHAR(50) NOT NULL,
    armazenamento VARCHAR(50) NOT NULL,
    conectividade VARCHAR(100) NOT NULL,
    estoque_atual INT DEFAULT 2,
    estoque_minimo INT DEFAULT 5
);

-- Inserir 3 produtos
INSERT INTO produto (nome, categoria, descricao, tensao, dimensoes, resolucao, armazenamento, conectividade, estoque_atual, estoque_minimo) VALUES
('Samsung Galaxy S22', 'smartphone', 'Smartphone topo de linha', '110/220v', '15x7x0.8 cm', '1080x2340', '256GB', 'Wi-Fi, Bluetooth', 10, 5),
('Notebook Dell Inspiron', 'notebook', 'Notebook para uso geral', '110/220v', '35x24x2 cm', '1920x1080', '512GB SSD', 'Wi-Fi, Bluetooth', 4, 3),
('LG Smart TV 50"', 'smart_tv', 'Televisor 4K UHD', '110/220v', '113x67x8 cm', '3840x2160', 'Sem armazenamento interno', 'Wi-Fi, Bluetooth', 6, 2);

-------------------------------------------------
-- TABELA: MovimentacaoEstoque
-------------------------------------------------
CREATE TABLE movimentacao_estoque (
    id INT AUTO_INCREMENT PRIMARY KEY,
    produto_id INT NOT NULL,
    usuario_id INT,
    tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('e', 's')),
    quantidade INT NOT NULL,
    data_movimentacao DATE NOT NULL,

    CONSTRAINT fk_mov_produto FOREIGN KEY (produto_id)
        REFERENCES produto(id) ON DELETE CASCADE,

    CONSTRAINT fk_mov_usuario FOREIGN KEY (usuario_id)
        REFERENCES usuario(id) ON DELETE SET NULL
);

-- Inserir 3 movimentações
INSERT INTO movimentacao_estoque (produto_id, usuario_id, tipo, quantidade, data_movimentacao) VALUES
(1, 1, 'e', 5, '2025-01-10'),
(2, 1, 's', 2, '2025-01-11'),
(3, 2, 'e', 3, '2025-01-12');
