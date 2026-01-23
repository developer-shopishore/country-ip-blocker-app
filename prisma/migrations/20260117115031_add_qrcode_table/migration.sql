/*
  Warnings:

  - You are about to drop the column `countryId` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `City` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Country` table. All the data in the column will be lost.
  - You are about to drop the column `redirectUrl` on the `Country` table. All the data in the column will be lost.
  - You are about to drop the column `countryId` on the `State` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `State` table. All the data in the column will be lost.
  - Added the required column `cities` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shop` to the `City` table without a default value. This is not possible if the table is not empty.
  - Added the required column `countries` to the `Country` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shop` to the `Country` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shop` to the `State` table without a default value. This is not possible if the table is not empty.
  - Added the required column `states` to the `State` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_City" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "cities" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_City" ("createdAt", "id", "updatedAt") SELECT "createdAt", "id", "updatedAt" FROM "City";
DROP TABLE "City";
ALTER TABLE "new_City" RENAME TO "City";
CREATE UNIQUE INDEX "City_shop_key" ON "City"("shop");
CREATE TABLE "new_Country" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "countries" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Country" ("createdAt", "id", "updatedAt") SELECT "createdAt", "id", "updatedAt" FROM "Country";
DROP TABLE "Country";
ALTER TABLE "new_Country" RENAME TO "Country";
CREATE UNIQUE INDEX "Country_shop_key" ON "Country"("shop");
CREATE TABLE "new_State" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "states" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_State" ("createdAt", "id", "updatedAt") SELECT "createdAt", "id", "updatedAt" FROM "State";
DROP TABLE "State";
ALTER TABLE "new_State" RENAME TO "State";
CREATE UNIQUE INDEX "State_shop_key" ON "State"("shop");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
