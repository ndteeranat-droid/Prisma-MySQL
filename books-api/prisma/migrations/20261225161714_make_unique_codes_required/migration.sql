/*
  Warnings:

  - Made the column `bookingCode` on table `bookings` required. This step will fail if there are existing NULL values in that column.
  - Made the column `assetCode` on table `equipments` required. This step will fail if there are existing NULL values in that column.
  - Made the column `sku` on table `menus` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `bookings` MODIFY `bookingCode` VARCHAR(20) NOT NULL;

-- AlterTable
ALTER TABLE `equipments` MODIFY `assetCode` VARCHAR(20) NOT NULL;

-- AlterTable
ALTER TABLE `menus` MODIFY `sku` VARCHAR(20) NOT NULL;
