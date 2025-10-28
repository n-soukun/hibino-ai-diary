/*
  Warnings:

  - Added the required column `title` to the `Diary` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Diary" ADD COLUMN     "title" TEXT NOT NULL;
