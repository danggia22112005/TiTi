-- CreateTable
CREATE TABLE "admin_users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "admin_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "services" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "short_description" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT NOT NULL DEFAULT 'Sparkles',
    "deliverables" TEXT NOT NULL DEFAULT '[]',
    "starting_price" TEXT,
    "badge" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_featured" BOOLEAN NOT NULL DEFAULT true,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "services_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "case_studies" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "client_name" TEXT NOT NULL,
    "client_logo_url" TEXT,
    "industry" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "challenge" TEXT NOT NULL,
    "solution" TEXT NOT NULL,
    "results" TEXT NOT NULL,
    "metrics" TEXT NOT NULL DEFAULT '[]',
    "cover_image_url" TEXT NOT NULL,
    "video_url" TEXT,
    "gallery_urls" TEXT NOT NULL DEFAULT '[]',
    "project_duration" TEXT,
    "status" TEXT NOT NULL DEFAULT 'DRAFT',
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "case_studies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "case_study_services" (
    "case_study_id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,

    CONSTRAINT "case_study_services_pkey" PRIMARY KEY ("case_study_id","service_id")
);

-- CreateTable
CREATE TABLE "testimonials" (
    "id" TEXT NOT NULL,
    "author_name" TEXT NOT NULL,
    "author_role" TEXT NOT NULL,
    "company_name" TEXT NOT NULL,
    "avatar_url" TEXT,
    "quote" TEXT NOT NULL,
    "highlight_metric" TEXT,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "video_url" TEXT,
    "case_study_id" TEXT,
    "is_featured" BOOLEAN NOT NULL DEFAULT false,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "testimonials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "booking_inquiries" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'DISCOVERY_CALL',
    "full_name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "company_or_brand" TEXT,
    "website_or_social_url" TEXT,
    "service_interest_id" TEXT,
    "budget_range" TEXT,
    "preferred_date" TIMESTAMP(3),
    "timezone" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "admin_notes" TEXT,
    "source" TEXT NOT NULL DEFAULT 'WEBSITE_FORM',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "booking_inquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faq_items" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'GENERAL',
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "faq_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_users_email_key" ON "admin_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "services_slug_key" ON "services"("slug");

-- CreateIndex
CREATE INDEX "services_is_published_is_featured_display_order_idx" ON "services"("is_published", "is_featured", "display_order");

-- CreateIndex
CREATE UNIQUE INDEX "case_studies_slug_key" ON "case_studies"("slug");

-- CreateIndex
CREATE INDEX "case_studies_status_is_featured_display_order_idx" ON "case_studies"("status", "is_featured", "display_order");

-- CreateIndex
CREATE INDEX "case_studies_industry_idx" ON "case_studies"("industry");

-- CreateIndex
CREATE INDEX "testimonials_is_published_is_featured_display_order_idx" ON "testimonials"("is_published", "is_featured", "display_order");

-- CreateIndex
CREATE INDEX "testimonials_case_study_id_idx" ON "testimonials"("case_study_id");

-- CreateIndex
CREATE INDEX "booking_inquiries_status_created_at_idx" ON "booking_inquiries"("status", "created_at");

-- CreateIndex
CREATE INDEX "booking_inquiries_type_idx" ON "booking_inquiries"("type");

-- CreateIndex
CREATE INDEX "booking_inquiries_email_idx" ON "booking_inquiries"("email");

-- CreateIndex
CREATE INDEX "faq_items_is_published_display_order_idx" ON "faq_items"("is_published", "display_order");

-- AddForeignKey
ALTER TABLE "case_study_services" ADD CONSTRAINT "case_study_services_case_study_id_fkey" FOREIGN KEY ("case_study_id") REFERENCES "case_studies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "case_study_services" ADD CONSTRAINT "case_study_services_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "services"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_case_study_id_fkey" FOREIGN KEY ("case_study_id") REFERENCES "case_studies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "booking_inquiries" ADD CONSTRAINT "booking_inquiries_service_interest_id_fkey" FOREIGN KEY ("service_interest_id") REFERENCES "services"("id") ON DELETE SET NULL ON UPDATE CASCADE;
