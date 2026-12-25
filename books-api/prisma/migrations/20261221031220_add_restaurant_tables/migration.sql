-- CreateTable
CREATE TABLE `food_types` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(60) NOT NULL,

    UNIQUE INDEX `food_types_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `restaurants` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tatPlaceId` VARCHAR(24) NULL,
    `nameTh` VARCHAR(150) NOT NULL,
    `nameEn` VARCHAR(150) NULL,
    `address` VARCHAR(255) NULL,
    `postcode` CHAR(5) NULL,
    `latitude` DECIMAL(9, 6) NULL,
    `longitude` DECIMAL(9, 6) NULL,
    `phone` VARCHAR(150) NULL,
    `email` VARCHAR(200) NULL,
    `website` VARCHAR(255) NULL,
    `facebook` VARCHAR(255) NULL,
    `highlight` VARCHAR(255) NULL,
    `recommendFood` TEXT NULL,
    `openingNote` TEXT NULL,
    `acceptsCredit` BOOLEAN NOT NULL,
    `acceptsCash` BOOLEAN NOT NULL,
    `districtId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `restaurants_tatPlaceId_key`(`tatPlaceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `restaurant_food_types` (
    `restaurantId` INTEGER NOT NULL,
    `foodTypeId` INTEGER NOT NULL,

    PRIMARY KEY (`restaurantId`, `foodTypeId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `michelin_awards` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `restaurantId` INTEGER NOT NULL,
    `year` SMALLINT NOT NULL,
    `level` VARCHAR(20) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `restaurant_food_types` ADD CONSTRAINT `restaurant_food_types_restaurantId_fkey` FOREIGN KEY (`restaurantId`) REFERENCES `restaurants`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `restaurant_food_types` ADD CONSTRAINT `restaurant_food_types_foodTypeId_fkey` FOREIGN KEY (`foodTypeId`) REFERENCES `food_types`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `michelin_awards` ADD CONSTRAINT `michelin_awards_restaurantId_fkey` FOREIGN KEY (`restaurantId`) REFERENCES `restaurants`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
