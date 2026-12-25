-- AlterTable
ALTER TABLE `bookings` ADD COLUMN `bookingCode` VARCHAR(20) NULL;

-- AlterTable
ALTER TABLE `equipments` ADD COLUMN `assetCode` VARCHAR(20) NULL;

-- AlterTable
ALTER TABLE `menus` ADD COLUMN `sku` VARCHAR(20) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `bookings_bookingCode_key` ON `bookings`(`bookingCode`);

-- CreateIndex
CREATE UNIQUE INDEX `equipments_assetCode_key` ON `equipments`(`assetCode`);

-- CreateIndex
CREATE UNIQUE INDEX `menus_sku_key` ON `menus`(`sku`);
