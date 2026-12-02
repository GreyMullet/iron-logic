CREATE TYPE "public"."training_program_status" AS ENUM('generated', 'active', 'completed', 'cancelled');--> statement-breakpoint
CREATE TABLE "training_programs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"profile_id" uuid NOT NULL,
	"title" varchar(150) NOT NULL,
	"training_style" "training_style" NOT NULL,
	"primary_goal" "primary_goal" NOT NULL,
	"sessions_per_week" integer NOT NULL,
	"duration_weeks" integer NOT NULL,
	"status" "training_program_status" DEFAULT 'generated' NOT NULL,
	"algorithm_version" varchar(30) NOT NULL,
	"generated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "program_duration_weeks" CHECK ("training_programs"."duration_weeks">=1),
	CONSTRAINT "program_sessions_per_week" CHECK ("training_programs"."sessions_per_week">=1 AND "training_programs"."sessions_per_week"<=7)
);
--> statement-breakpoint
ALTER TABLE "planned_sets" ALTER COLUMN "weight_kg" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "planned_exercises" ADD COLUMN "selection_reason" text NOT NULL;--> statement-breakpoint
ALTER TABLE "planned_exercises" ADD COLUMN "prescription_reason" text NOT NULL;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD COLUMN "program_id" uuid;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD COLUMN "week_number" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD COLUMN "day_number" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD COLUMN "title" varchar(100) NOT NULL;--> statement-breakpoint
ALTER TABLE "training_programs" ADD CONSTRAINT "training_programs_profile_id_athlete_profiles_user_id_fk" FOREIGN KEY ("profile_id") REFERENCES "public"."athlete_profiles"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD CONSTRAINT "workout_plans_program_id_training_programs_id_fk" FOREIGN KEY ("program_id") REFERENCES "public"."training_programs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workout_plans" ADD CONSTRAINT "plan_progId_weekNum_dayNum_unique" UNIQUE("program_id","week_number","day_number");--> statement-breakpoint
ALTER TABLE "workout_plans" ADD CONSTRAINT "workout_plans_week_number_positive" CHECK ("workout_plans"."week_number">=1);--> statement-breakpoint
ALTER TABLE "workout_plans" ADD CONSTRAINT "workout_plans_day_number_positive" CHECK ("workout_plans"."day_number">=1);