/*
  Warnings:

  - You are about to drop the `City` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Country` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `State` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "City";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "Country";
PRAGMA foreign_keys=on;

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "State";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "BlacklistConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "redirectUrl" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "BlacklistCountry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistCountry_configId_fkey" FOREIGN KEY ("configId") REFERENCES "BlacklistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BlacklistState" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistState_configId_fkey" FOREIGN KEY ("configId") REFERENCES "BlacklistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BlacklistCity" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistCity_configId_fkey" FOREIGN KEY ("configId") REFERENCES "BlacklistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BlacklistIp" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ip" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "BlacklistIp_configId_fkey" FOREIGN KEY ("configId") REFERENCES "BlacklistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WhitelistConfig" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "shop" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "WhitelistCountry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "WhitelistCountry_configId_fkey" FOREIGN KEY ("configId") REFERENCES "WhitelistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "WhitelistIp" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ip" TEXT NOT NULL,
    "configId" TEXT NOT NULL,
    CONSTRAINT "WhitelistIp_configId_fkey" FOREIGN KEY ("configId") REFERENCES "WhitelistConfig" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "BlacklistConfig_shop_key" ON "BlacklistConfig"("shop");

-- CreateIndex
CREATE UNIQUE INDEX "BlacklistCountry_configId_code_key" ON "BlacklistCountry"("configId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "WhitelistConfig_shop_key" ON "WhitelistConfig"("shop");

-- CreateIndex
CREATE UNIQUE INDEX "WhitelistCountry_configId_code_key" ON "WhitelistCountry"("configId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "WhitelistIp_configId_ip_key" ON "WhitelistIp"("configId", "ip");
