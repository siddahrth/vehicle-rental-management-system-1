ALTER USER 'driveeasy_app'@'localhost'
IDENTIFIED BY 'DriveEasyTest789!';

GRANT ALL PRIVILEGES ON driveeasy_db.*
TO 'driveeasy_app'@'localhost';

FLUSH PRIVILEGES;
 
 CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Rental Manager', 'Customer')
         NOT NULL DEFAULT 'Customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vehicles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    seats INT NOT NULL,
    price_per_day DECIMAL(10,2) NOT NULL,
    image VARCHAR(255),
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    vehicle_id BIGINT NOT NULL,
    pickup_date DATE NOT NULL,
    dropoff_date DATE NOT NULL,
    rental_days INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status ENUM(
        'Pending',
        'Approved',
        'Rejected',
        'Picked Up',
        'Completed'
    ) DEFAULT 'Pending',
    payment_status ENUM(
        'Unpaid',
        'Pending',
        'Paid'
    ) DEFAULT 'Unpaid',
    late_fee DECIMAL(10,2) DEFAULT 0,
    actual_return_date DATE,

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);
CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50),
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    payment_status ENUM('Pending', 'Paid', 'Failed')
        DEFAULT 'Pending',

    FOREIGN KEY (booking_id) REFERENCES bookings(id)
);




INSERT INTO vehicles
(name, category, seats, price_per_day, image)
VALUES
('Hyundai Creta', 'SUV', 5, 2500, '/cars/creta.jpg'),
('Maruti Swift', 'Hatchback', 5, 1500, '/cars/swift.jpg'),
('Honda City', 'Sedan', 5, 2200, '/cars/city.jpg'),
('Toyota Fortuner', 'SUV', 7, 4500, '/cars/fortuner.jpg'),
('BMW 3 Series', 'Luxury', 5, 6500, '/cars/bmw.jpg'),
('Tata Nexon', 'SUV', 5, 2000, '/cars/nexon.jpg');



UPDATE bookings
SET status = 'Approved'
WHERE id = 1;

UPDATE bookings
SET status = 'Picked Up'
WHERE id = 1;

UPDATE bookings
SET status = 'Completed',
    actual_return_date = '2026-12-08',
    payment_status = 'Pending'
WHERE id = 1;

USE driveeasy_db;

SHOW TABLES;

SELECT * FROM vehicles;

SELECT * FROM users;

SELECT * FROM bookings;

SELECT * FROM payments;