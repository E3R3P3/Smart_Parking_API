CREATE database Smart_Parking;

USE Smart_Parking;

/*********************************************/
/*********************************************/

CREATE TABLE users (
    userID INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    lastName VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    age DATE NOT NULL,
    role VARCHAR(20) NOT NULL
);

INSERT INTO users (name, lastName, email, password, age, role)
VALUES ('admin', 'admin', 'admin@example.com', '123456', '1990-05-10', 'admin');

/*********************************************/
/*********************************************/

CREATE TABLE parking_spots (
	spotID INT AUTO_INCREMENT PRIMARY KEY,
    spot_number VARCHAR(50) NOT NULL,
    state ENUM('available','disabled','reserved') NOT NULL,
    price INT NOT NULL,
	level VARCHAR(255) NOT NULL,
    establishmentID INT,
    FOREIGN KEY ( establishmentID ) REFERENCES establishment( establishmentID )
);

/*********************************************/

INSERT INTO parking_spots (spot_number, state, price, level, establishmentID)
VALUES ('A1', 'available', 100, 'N1',1),
	('B2', 'reserved', 200, 'L2',2);

/*********************************************/
/*********************************************/

CREATE TABLE establishment (
	establishmentID INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
	location VARCHAR(255) NOT NULL
);

/*********************************************/

INSERT INTO establishment (name, location)
VALUES ('Blue Mall', '18.47260045981986, -69.94113528123754'),
	('Sambil', '18.482772456690675, -69.91187885877538'),
    ('Agora Mall', '18.483684149446116, -69.93931302549623'),
    ('Coral Mall', '18.4866154117825, -69.83230841933246'),
    ('Acropolis Business Mall', '18.46966044022519, -69.9390257357749'),
    ('Downtown Center', '18.45095885362003, -69.95282591748229'),
    ('Galería 360', '18.485060081980492, -69.93614459852077');

/*********************************************/
/*********************************************/

CREATE TABLE customers (
	customer_id INT PRIMARY KEY,
	name VARCHAR(255),
	phone VARCHAR(20)
);

/*********************************************/

INSERT INTO customers (customer_id, name, phone)
VALUES (1, 'John Doe', '123-456-7890');

/*********************************************/
/*********************************************/

CREATE TABLE reservations (
	reservation_id INT PRIMARY KEY,
	parking_spot_id INT,
	userID INT,
	start_time DATETIME,
	end_time DATETIME,
	FOREIGN KEY (parking_spot_id) REFERENCES parking_spots(parking_spot_id),
	FOREIGN KEY (userID) REFERENCES users(userID)
);

/*********************************************/

INSERT INTO reservations (reservation_id, parking_spot_id, customer_id, start_time, end_time)
VALUES (1,1,1,'2024-07-27 10:00:00','2024-07-27 12:00:00');

