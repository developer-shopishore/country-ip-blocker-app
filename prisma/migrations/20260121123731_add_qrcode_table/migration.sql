/*
  Warnings:

  - You are about to drop the `BlacklistConfig` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `WhitelistConfig` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropIndex
DROP INDEX "BlacklistConfig_shop_key";

-- DropIndex
DROP INDEX "WhitelistConfig_shop_key";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "BlacklistConfig";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "WhitelistConfig";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "Blacklist" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "redirectUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Whitelist" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_BlacklistCity" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistCity_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Blacklist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BlacklistCity" ("configId", "id", "name") SELECT "configId", "id", "name" FROM "BlacklistCity";
DROP TABLE "BlacklistCity";
ALTER TABLE "new_BlacklistCity" RENAME TO "BlacklistCity";
CREATE TABLE "new_BlacklistCountry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistCountry_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Blacklist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BlacklistCountry" ("code", "configId", "id") SELECT "code", "configId", "id" FROM "BlacklistCountry";
DROP TABLE "BlacklistCountry";
ALTER TABLE "new_BlacklistCountry" RENAME TO "BlacklistCountry";
CREATE UNIQUE INDEX "BlacklistCountry_configId_code_key" ON "BlacklistCountry"("configId", "code");
CREATE TABLE "new_BlacklistIp" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ip" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistIp_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Blacklist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BlacklistIp" ("configId", "id", "ip") SELECT "configId", "id", "ip" FROM "BlacklistIp";
DROP TABLE "BlacklistIp";
ALTER TABLE "new_BlacklistIp" RENAME TO "BlacklistIp";
CREATE TABLE "new_BlacklistState" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistState_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Blacklist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_BlacklistState" ("configId", "id", "name") SELECT "configId", "id", "name" FROM "BlacklistState";
DROP TABLE "BlacklistState";
ALTER TABLE "new_BlacklistState" RENAME TO "BlacklistState";
CREATE TABLE "new_WhitelistCountry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "WhitelistCountry_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Whitelist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_WhitelistCountry" ("code", "configId", "id") SELECT "code", "configId", "id" FROM "WhitelistCountry";
DROP TABLE "WhitelistCountry";
ALTER TABLE "new_WhitelistCountry" RENAME TO "WhitelistCountry";
CREATE UNIQUE INDEX "WhitelistCountry_configId_code_key" ON "WhitelistCountry"("configId", "code");
CREATE TABLE "new_WhitelistIp" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ip" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "WhitelistIp_configId_fkey" FOREIGN KEY ("configId") REFERENCES "Whitelist" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_WhitelistIp" ("configId", "id", "ip") SELECT "configId", "id", "ip" FROM "WhitelistIp";
DROP TABLE "WhitelistIp";
ALTER TABLE "new_WhitelistIp" RENAME TO "WhitelistIp";
CREATE UNIQUE INDEX "WhitelistIp_configId_ip_key" ON "WhitelistIp"("configId", "ip");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "Blacklist_shop_key" ON "Blacklist"("shop");

-- CreateIndex
CREATE UNIQUE INDEX "Whitelist_shop_key" ON "Whitelist"("shop");
