-- ============================================================
-- GROCERY STORE FULL DATABASE SCHEMA (MySQL)
-- College Project: Apna Kirana / FreshMart
-- ============================================================

CREATE DATABASE IF NOT EXISTS grocery_db;
USE grocery_db;

-- 1. USERS TABLE (Customer & Seller Accounts)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Customer', 'Seller') DEFAULT 'Customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. PRODUCTS TABLE (Grocery Items)
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    old_price DECIMAL(10, 2),
    stock INT NOT NULL DEFAULT 50,
    image_url VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. ORDERS TABLE (Customer Orders)
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50) NOT NULL UNIQUE,
    user_id INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('Order Placed', 'Packed', 'Out for Delivery', 'Delivered') DEFAULT 'Order Placed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. ORDER ITEMS TABLE (Items in each order)
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- SAMPLE INITIAL DATA FOR TESTING
INSERT INTO users (name, email, password, role) VALUES 
('Rajesh Kirana Store', 'seller@kirana.com', 'seller123', 'Seller'),
('Aman Kumar', 'aman@gmail.com', 'user123', 'Customer');

INSERT INTO products (seller_id, name, category, price, old_price, stock, image_url) VALUES 
(1, 'Fresh Orange', 'Fruits', 80.00, 120.00, 50, 'image/product-1.png'),
(1, 'Fresh Onion', 'Vegetables', 35.00, 50.00, 100, 'image/product-2.png'),
(1, 'Fresh Meat', 'Meat', 380.00, 450.00, 20, 'image/product-3.png'),
(1, 'Fresh Cabbage', 'Vegetables', 40.00, 60.00, 60, 'image/product-4.png'),
(1, 'Fresh Potato', 'Vegetables', 30.00, 45.00, 150, 'image/product-5.png'),
(1, 'Fresh Avocado', 'Fruits', 160.00, 220.00, 30, 'image/product-6.png'),
(1, 'Fresh Carrot', 'Vegetables', 45.00, 65.00, 80, 'image/product-7.png'),
(1, 'Green Lemon', 'Fruits', 25.00, 40.00, 200, 'image/product-8.png');
