CREATE TYPE "public"."primary_goal" AS ENUM('strength', 'competition_prep');--> statement-breakpoint
CREATE TABLE "athlete_profiles" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"body_weight_kg" numeric(5, 2) NOT NULL,
	"height_cm" integer NOT NULL,
	"training_experience_months" integer NOT NULL,
	"sessions_per_week" integer NOT NULL,
	"primary_goal" "primary_goal" DEFAULT 'strength' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "athlete_profiles" ADD CONSTRAINT "athlete_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;