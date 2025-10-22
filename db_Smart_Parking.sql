CREATE database Smart_Parking;

USE Smart_Parking;

-- CREATE TABLE users (
-- 	userID int auto_increment primary key,
--     name varchar(50) not null,
--     password varchar(50) not null
-- );

-- insert into users (name, password) values
-- ('admin','admin'),
-- ('root','1234');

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

select*from users;
select * from users where email = 'admin@example.com';
select*from users where name = 'tomate';
-- delete from users where userID = 7;

/*********************************************/
/*********************************************/

select*from parking_spots where parking_spot_id = 1;

SELECT * FROM parking_spots where parking_spot_id = 2;

select*from reservations;

/*********************************************/
/*********************************************/

CREATE TABLE parking_spots (
	parking_spot_id INT PRIMARY KEY,
	spot_number VARCHAR(255),
	level VARCHAR(255),
	size ENUM('compact', 'large')
);

/*********************************************/

INSERT INTO parking_spots (parking_spot_id, spot_number, level, size)
VALUES (1, 'A1', '1', 'compact'),
	(2, 'B2', '2', 'large');

/*********************************************/

-- CREATE TABLE customers (
-- 	customer_id INT PRIMARY KEY,
-- 	name VARCHAR(255),
-- 	phone VARCHAR(20)
-- );

/*********************************************/

INSERT INTO customers (customer_id, name, phone)
VALUES (1, 'John Doe', '123-456-7890');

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

INSERT INTO reservations (
		reservation_id,
		parking_spot_id,
		customer_id,
		start_time,
		end_time
	)
VALUES (
		1,
		1,
		1,
		'2024-07-27 10:00:00',
		'2024-07-27 12:00:00'
	);

