-- CreateTable
CREATE TABLE "public"."Products" (
    "product_id" TEXT NOT NULL,
    "product_title" TEXT NOT NULL,
    "product_description" TEXT NOT NULL,
    "product_category" TEXT NOT NULL,
    "product_price" TEXT NOT NULL,
    "product_discountPercentage" TEXT NOT NULL,
    "product_rating" TEXT NOT NULL,
    "product_stock" TEXT NOT NULL,
    "product_tags" TEXT NOT NULL,
    "product_brand" TEXT NOT NULL,
    "product_sku" TEXT NOT NULL,
    "product_weight" TEXT NOT NULL,
    "product_dimentions" JSONB NOT NULL,
    "product_thumbnail" TEXT NOT NULL,

    CONSTRAINT "Products_pkey" PRIMARY KEY ("product_id")
);

-- CreateTable
CREATE TABLE "public"."Reviews" (
    "review_id" TEXT NOT NULL,
    "review_rating" TEXT NOT NULL,
    "review_comment" TEXT NOT NULL,
    "reviewerName" TEXT NOT NULL,
    "reviewerEmail" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "product_id" TEXT NOT NULL,

    CONSTRAINT "Reviews_pkey" PRIMARY KEY ("review_id")
);

-- AddForeignKey
ALTER TABLE "public"."Reviews" ADD CONSTRAINT "Reviews_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "public"."Products"("product_id") ON DELETE RESTRICT ON UPDATE CASCADE;
