-- DropIndex
DROP INDEX "testimonials_is_published_is_featured_display_order_idx";

-- AlterTable
ALTER TABLE "testimonials" ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'pending',
ALTER COLUMN "author_role" SET DEFAULT 'Khách hàng',
ALTER COLUMN "company_name" SET DEFAULT 'Verified Client';

-- Backfill all existing reviews to approved
UPDATE "testimonials" SET "status" = 'approved';

-- CreateIndex
CREATE INDEX "testimonials_status_is_published_is_featured_display_order_idx" ON "testimonials"("status", "is_published", "is_featured", "display_order");
