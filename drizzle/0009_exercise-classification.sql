
CREATE TYPE "public"."exercise_role" AS ENUM('main_lift', 'variation', 'accessory');--> statement-breakpoint

CREATE TYPE "public"."movement_pattern" AS ENUM('squat', 'horizontal_push', 'vertical_push', 'hip_hinge', 'horizontal_pull', 'vertical_pull', 'core');--> statement-breakpoint

ALTER TABLE "exercises"
ADD COLUMN "exercise_role" "exercise_role";--> statement-breakpoint

ALTER TABLE "exercises"
ADD COLUMN "movement_pattern" "movement_pattern";--> statement-breakpoint

UPDATE "exercises"
SET
    "exercise_role" = CASE "name"
        WHEN 'Жим лёжа' THEN 'main_lift'
        WHEN 'Приседания со штангой' THEN 'main_lift'
        WHEN 'Становая тяга' THEN 'main_lift'
        WHEN 'Жим стоя' THEN 'accessory'
        WHEN 'Пауза-жим' THEN 'variation'
        WHEN 'Присед с паузой' THEN 'variation'
        WHEN 'Румынская тяга' THEN 'accessory'
        WHEN 'Тяга штанги в наклоне' THEN 'accessory'
    END::"exercise_role",

    "movement_pattern" = CASE "name"
        WHEN 'Жим лёжа' THEN 'horizontal_push'
        WHEN 'Приседания со штангой' THEN 'squat'
        WHEN 'Становая тяга' THEN 'hip_hinge'
        WHEN 'Жим стоя' THEN 'vertical_push'
        WHEN 'Пауза-жим' THEN 'horizontal_push'
        WHEN 'Присед с паузой' THEN 'squat'
        WHEN 'Румынская тяга' THEN 'hip_hinge'
        WHEN 'Тяга штанги в наклоне' THEN 'horizontal_pull'
    END::"movement_pattern";--> statement-breakpoint

ALTER TABLE "exercises"
ALTER COLUMN "exercise_role" SET NOT NULL;--> statement-breakpoint

ALTER TABLE "exercises"
ALTER COLUMN "movement_pattern" SET NOT NULL;
