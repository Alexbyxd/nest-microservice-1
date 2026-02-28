/*
  Warnings:

  - Changed the type of `totalAmount` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `totalItems` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "orders" DROP COLUMN "totalAmount",
ADD COLUMN     "totalAmount" INTEGER NOT NULL,
DROP COLUMN "totalItems",
ADD COLUMN     "totalItems" INTEGER NOT NULL;
