CREATE TABLE "exercise_baselines" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"exercise_id" uuid NOT NULL,
	"estimated_one_rep_max_kg" numeric(6, 2) NOT NULL,
	"measured_at" timestamp with time zone DEFAULT now() NOT NULL,
	"notes" varchar(500)
);
--> statement-breakpoint
ALTER TABLE "exercise_baselines" ADD CONSTRAINT "exercise_baselines_user_id_athlete_profiles_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."athlete_profiles"("user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "exercise_baselines" ADD CONSTRAINT "exercise_baselines_exercise_id_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercises"("id") ON DELETE restrict ON UPDATE no action;