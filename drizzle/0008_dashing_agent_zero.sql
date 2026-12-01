CREATE TYPE "public"."baseline_formula" AS ENUM('epley', 'brzycki');--> statement-breakpoint
ALTER TABLE "exercise_baselines" ADD COLUMN "weight_kg" numeric(6, 2) NOT NULL;--> statement-breakpoint
ALTER TABLE "exercise_baselines" ADD COLUMN "reps" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "exercise_baselines" ADD COLUMN "formula" "baseline_formula" NOT NULL;