/*
  Warnings:

  - Made the column `tatPlaceId` on table `restaurants` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `michelin_awards` DROP FOREIGN KEY `michelin_awards_restaurantId_fkey`;

-- DropForeignKey
ALTER TABLE `restaurant_food_types` DROP FOREIGN KEY `restaurant_food_types_foodTypeId_fkey`;

-- DropForeignKey
ALTER TABLE `restaurant_food_types` DROP FOREIGN KEY `restaurant_food_types_restaurantId_fkey`;

-- DropIndex
DROP INDEX `michelin_awards_restaurantId_fkey` ON `michelin_awards`;

-- DropIndex
DROP INDEX `restaurant_food_types_foodTypeId_fkey` ON `restaurant_food_types`;

-- AlterTable
ALTER TABLE `restaurants` MODIFY `tatPlaceId` VARCHAR(24) NOT NULL,
    MODIFY `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- CreateTable
CREATE TABLE `regions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(50) NOT NULL,

    UNIQUE INDEX `regions_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `provinces` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `regionId` INTEGER NOT NULL,

    UNIQUE INDEX `provinces_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `districts` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `provinceId` INTEGER NOT NULL,

    UNIQUE INDEX `districts_provinceId_name_key`(`provinceId`, `name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `restaurants_postcode_idx` ON `restaurants`(`postcode`);

-- CreateIndex
CREATE INDEX `restaurants_nameTh_idx` ON `restaurants`(`nameTh`);

-- AddForeignKey
ALTER TABLE `provinces` ADD CONSTRAINT `provinces_regionId_fkey` FOREIGN KEY (`regionId`) REFERENCES `regions`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `districts` ADD CONSTRAINT `districts_provinceId_fkey` FOREIGN KEY (`provinceId`) REFERENCES `provinces`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `restaurants` ADD CONSTRAINT `restaurants_districtId_fkey` FOREIGN KEY (`districtId`) REFERENCES `districts`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `restaurant_food_types` ADD CONSTRAINT `restaurant_food_types_restaurantId_fkey` FOREIGN KEY (`restaurantId`) REFERENCES `restaurants`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `restaurant_food_types` ADD CONSTRAINT `restaurant_food_types_foodTypeId_fkey` FOREIGN KEY (`foodTypeId`) REFERENCES `food_types`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `michelin_awards` ADD CONSTRAINT `michelin_awards_restaurantId_fkey` FOREIGN KEY (`restaurantId`) REFERENCES `restaurants`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
