-- MySQL dump 10.13  Distrib 8.0.44, for Win64 (x86_64)
--
-- Host: localhost    Database: node_pet_adoption
-- ------------------------------------------------------
-- Server version	8.0.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `age` int NOT NULL,
  `gender` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `status` varchar(255) COLLATE utf8mb4_general_ci DEFAULT 'Active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'John Doe','admin@gmail.com','123',22,'male','Active','2025-02-22 13:27:41','2025-03-01 12:12:06');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `adoption_forms`
--

DROP TABLE IF EXISTS `adoption_forms`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `adoption_forms` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `last_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `age` int NOT NULL,
  `address1` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `address2` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `state` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `postal` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `phone1` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `phone2` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `livingIn` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `fencedYard` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `hours_spends_by_pet_alone` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `home_activity_level` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `household_have_allergies_to_animals` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `family_agreeable_to_adopt` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `fullname1` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email1` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `phone3` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `address3` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `fullname2` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email2` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `phone4` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `address4` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `userId` int NOT NULL,
  `petId` int NOT NULL,
  `adoption_status` varchar(255) COLLATE utf8mb4_general_ci DEFAULT 'pending',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `userId` (`userId`),
  KEY `petId` (`petId`),
  CONSTRAINT `adoption_forms_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `adoption_forms_ibfk_2` FOREIGN KEY (`petId`) REFERENCES `pets` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `adoption_forms`
--

LOCK TABLES `adoption_forms` WRITE;
/*!40000 ALTER TABLE `adoption_forms` DISABLE KEYS */;
INSERT INTO `adoption_forms` VALUES (11,'Subhrato','Singh',29,'Makhi Wali Gali, Guru Bazar','','Punjab','Amritsar','143001','8198850602','','subhratosingh@gmail.com','House','yes','1','Moderate','no','yes','Kartik','kartik@gmail.com','1234567890','New Amritsar','Raghav','raghav@gmail.com','0987654321','Beri Gate, Amritsar',2,1,'Approved','2026-03-23 12:35:22','2026-03-23 12:45:13');
/*!40000 ALTER TABLE `adoption_forms` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `photo` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (2,'Dog','/categoryPic/dog.jpeg','2025-02-24 05:35:44','2025-02-24 05:35:44'),(3,'cat','/categoryPic/cat.jpeg','2025-02-24 05:51:00','2025-02-24 05:51:00'),(4,'rabbit','/categoryPic/rabbit.jpeg','2025-02-24 05:51:35','2025-02-24 05:51:35'),(5,'parrot','/categoryPic/parrot.jpeg','2025-02-24 05:52:15','2025-02-24 05:52:15');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `pets`
--

DROP TABLE IF EXISTS `pets`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `pets` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `color` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `weight` int NOT NULL,
  `age` int NOT NULL,
  `gender` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `vaccinated` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `friendly_to_other_pets` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `children_friendly` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `is_available` varchar(255) COLLATE utf8mb4_general_ci DEFAULT 'Available',
  `about` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `subcategoryId` int NOT NULL,
  `categoryId` int NOT NULL,
  `photo` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `subcategoryId` (`subcategoryId`),
  KEY `categoryId` (`categoryId`),
  CONSTRAINT `pets_ibfk_1` FOREIGN KEY (`subcategoryId`) REFERENCES `subcategories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `pets_ibfk_2` FOREIGN KEY (`categoryId`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `pets`
--

LOCK TABLES `pets` WRITE;
/*!40000 ALTER TABLE `pets` DISABLE KEYS */;
INSERT INTO `pets` VALUES (1,'sheru','brown',2,2,'male','yes','yes','yes','Adopted','well trained sheru\r\n               ',2,2,'/petPic/dog.jpeg','2025-02-25 09:38:58','2026-03-23 12:35:22'),(2,'gimmy','brown',2,2,'female','yes','yes','yes','Adopted','cute dog',5,2,'/petPic/pug.webp','2025-02-25 09:39:56','2025-02-28 10:33:11'),(3,'duggu','white',2,1,'male','yes','yes','yes','Available','professionally trained',6,2,'/petPic/lebra.webp','2025-02-25 09:41:01','2025-02-25 09:41:01'),(4,'bruno','black',2,3,'male','yes','yes','yes','Adopted','german shephard dog\r\n               ',7,2,'/petPic/german_shephard.webp','2025-02-25 09:41:57','2025-03-04 11:15:55'),(5,'sweetie','white',2,1,'female','yes','yes','yes','Available','\r\n               nice cat',12,3,'/petPic/persian cat.jpeg','2025-02-25 09:43:01','2025-02-25 09:43:01'),(6,'kitty','black',2,3,'female','yes','yes','yes','Available','maine coon\r\n               ',14,3,'/petPic/maine_coon.jpeg','2025-02-25 09:43:54','2025-03-04 11:15:08'),(7,'mithu','green',2,2,'male','yes','yes','yes','Adopted','speaking parrot',15,5,'/petPic/parrot1.jpeg','2025-02-25 09:44:41','2025-03-04 07:54:57');
/*!40000 ALTER TABLE `pets` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subcategories`
--

DROP TABLE IF EXISTS `subcategories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subcategories` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `categoryId` int NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  KEY `categoryId` (`categoryId`),
  CONSTRAINT `subcategories_ibfk_1` FOREIGN KEY (`categoryId`) REFERENCES `categories` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subcategories`
--

LOCK TABLES `subcategories` WRITE;
/*!40000 ALTER TABLE `subcategories` DISABLE KEYS */;
INSERT INTO `subcategories` VALUES (2,'Pitbull',2,'2025-02-24 06:31:45','2025-02-24 06:31:45'),(3,'Bengal cat',3,'2025-02-24 06:32:58','2025-02-24 06:32:58'),(4,'british shorthair',3,'2025-02-24 12:19:57','2025-02-24 12:19:57'),(5,'pug',2,'2025-02-24 12:20:34','2025-02-24 12:20:34'),(6,'lebra',2,'2025-02-24 12:20:47','2025-02-24 12:20:47'),(7,'german shephard',2,'2025-02-24 12:21:02','2025-02-24 12:21:02'),(8,'golden retriever',2,'2025-02-24 12:22:06','2025-02-24 12:22:06'),(9,'huskey',2,'2025-02-24 12:22:20','2025-02-24 12:22:20'),(10,'Australian cattle',2,'2025-02-24 12:22:40','2025-02-24 12:22:40'),(11,'chihuahua',2,'2025-02-24 12:23:12','2025-02-24 12:23:12'),(12,'sphynx',3,'2025-02-24 12:23:37','2025-02-24 12:23:37'),(13,'burmese',3,'2025-02-24 12:23:47','2025-02-24 12:23:47'),(14,'Maine coon',3,'2025-02-24 12:24:09','2025-02-24 12:24:09'),(15,'Amazon',5,'2025-02-24 12:24:49','2025-02-24 12:24:49'),(16,'Alxender ',5,'2025-02-24 12:24:56','2025-02-24 12:24:56'),(17,'lovebirds ',5,'2025-02-24 12:25:10','2025-02-24 12:25:10');
/*!40000 ALTER TABLE `subcategories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `last_name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `mobile` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `gender` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `photo` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `address` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `city` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `status` varchar(255) COLLATE utf8mb4_general_ci NOT NULL DEFAULT 'Active',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (2,'Subhrato','Singh','subhratosingh@gmail.com','123','8198850602','male','/usersPic/profile photo copy.jpg','Guru Bazaar, Passian Vala Chowk','Amritsar','Active','2026-03-23 10:46:31','2026-03-23 11:04:50');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-24 13:06:00
