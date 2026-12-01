import { boolean, integer, numeric, pgEnum, pgTable, text, timestamp, unique, uuid, varchar } from "drizzle-orm/pg-core"

export const userRoleEnum=pgEnum("user_role", ["user", "admin"])

const userSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    role: userRoleEnum("role").notNull().default("user"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}
export const users=pgTable("users", userSchema)

const exercisesSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 150 }).notNull().unique(),
    description: text("description"),
    muscleGroups: text("muscle_groups").array().notNull(),
    equipment: text("equipment").array().notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}
export const exercises=pgTable("exercises", exercisesSchema)

export const primaryGoalEnum=pgEnum("primary_goal", ["strength", "competition_prep"])

export const trainingStyleEnum=pgEnum("training_style", ['powerlifting', 'bodybuilding', 'hybrid'])
const athleteProfilesSchema={
    userId: uuid("user_id").primaryKey().references(()=>users.id, {
        onDelete: 'cascade'
    }),
    trainingStyle: trainingStyleEnum("training_style").default("powerlifting").notNull(),
    bodyWeightKg: numeric("body_weight_kg", {
        precision: 5,
        scale: 2,
        mode: 'number'
    }).notNull(),
    heightCm: integer("height_cm").notNull(),
    trainingExperienceMonths: integer("training_experience_months").notNull(),
    sessionsPerWeek: integer("sessions_per_week").notNull(),
    primaryGoal: primaryGoalEnum("primary_goal").notNull().default("strength"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
}
export const athleteProfiles=pgTable("athlete_profiles", athleteProfilesSchema)

export const formulaEnum=pgEnum("baseline_formula", ["epley", "brzycki"])
const exerciseBaselinesSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(()=>athleteProfiles.userId, {
        onDelete: 'cascade'
    }).notNull(),
    exerciseId: uuid("exercise_id").references(()=>exercises.id, {
        onDelete: 'restrict'
    }).notNull(),
    weightKg: numeric("weight_kg", {
        precision: 6,
        scale: 2,
        mode: 'number'
    }).notNull(),
    reps: integer('reps').notNull(),
    estimatedOneRepMaxKg: numeric("estimated_one_rep_max_kg", {
        precision: 6,
        scale: 2,
        mode: 'number'
    }).notNull(),
    formula: formulaEnum("formula").notNull(),
    measuredAt: timestamp("measured_at", { withTimezone: true }).defaultNow().notNull(),
    notes: varchar("notes", { length: 500 })
}
export const exerciseBaselines=pgTable("exercise_baselines", exerciseBaselinesSchema)

export const workoutPlanStatusEnum=pgEnum("workout_plan_status", ["generated", "scheduled", "superseded", "cancelled"])
const workoutPlansSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(()=>users.id, {
        onDelete: 'cascade'
    }).notNull(),
    scheduledAt: timestamp('scheduled_at', {
        withTimezone: true,
    }),
    generatedAt: timestamp("generated_at", { withTimezone: true }).notNull().defaultNow(),
    status: workoutPlanStatusEnum("status").notNull().default("generated")
}
export const workoutPlans=pgTable("workout_plans", workoutPlansSchema)

const plannedExercisesSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    planId: uuid("plan_id").references(()=>workoutPlans.id, {
        onDelete: "cascade"
    }).notNull(),
    exerciseId: uuid("exercise_id").references(()=>exercises.id, {
        onDelete: "restrict"
    }).notNull(),
    order: integer("sort_order").notNull()
}
export const plannedExercises=pgTable("planned_exercises", plannedExercisesSchema, (table)=>[
    unique("planned_plan_order_unique").on(
        table.planId,
        table.order
    )
])

export const plannedSetTypeEnum=pgEnum("planned_set_type", ["warmup", "working"])
const plannedSetsSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    plannedExerciseId: uuid("planned_exercise_id").references(()=>plannedExercises.id, {
        onDelete: "cascade"
    }).notNull(), 
    order: integer("sort_order").notNull(),
    weightKg: numeric("weight_kg", {
        precision: 6,
        scale: 2,
        mode: "number"
    }).notNull(),
    reps: integer("reps").notNull(),
    targetRpe: numeric("target_rpe", {
        precision: 3,
        scale: 1,
        mode: "number"
    }),
    restSeconds: integer("rest_seconds").notNull(),
    type: plannedSetTypeEnum("planned_set_type").notNull()
}
export const plannedSets=pgTable("planned_sets", plannedSetsSchema, (table)=>[
    unique('planned_sets_exercise_order_unique').on(
        table.plannedExerciseId,
        table.order
    )
])

export const workoutStatusEnum=pgEnum("workout_status", ["in_progress", "completed", "cancelled"])
const workoutsSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(()=>users.id, {
        onDelete: "cascade"
    }).notNull(),
    planId: uuid("plan_id").references(()=>workoutPlans.id, {
        onDelete: "set null"
    }).unique(),
    startedAt: timestamp("started_at", { withTimezone: true }).notNull().defaultNow(),
    finishedAt: timestamp("finished_at", { withTimezone: true }),
    status: workoutStatusEnum("status").default("in_progress").notNull(),
    notes: text("notes")
}
export const workouts=pgTable("workouts", workoutsSchema)

const workoutExercisesSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    workoutId: uuid("workout_id").references(()=>workouts.id, {
        onDelete: "cascade"
    }).notNull(),
    exerciseId: uuid("exercise_id").references(()=>exercises.id, {
        onDelete: "restrict"
    }).notNull(),
    order: integer("sort_order").notNull(),
    notes: text("notes")
}
export const workoutExercises=pgTable("workout_exercises", workoutExercisesSchema, (table)=>[
    unique("exercises_workout_order_unique").on(
        table.workoutId,
        table.order
    )
])

export const workoutSetTypeEnum=pgEnum("workout_set_type", ["warmup", "working"])
const workoutSetsSchema={
    id: uuid("id").primaryKey().defaultRandom(),
    workoutExerciseId: uuid("workout_exercise_id").references(()=>workoutExercises.id, {
        onDelete: "cascade"
    }).notNull(),
    order: integer("sort_order").notNull(),
    weightKg: numeric("weight_kg", {
        precision: 6,
        scale: 2,
        mode: "number"
    }).notNull(),
    reps: integer("reps").notNull(),
    rpe: numeric("rpe", {
        precision: 3,
        scale: 1,
        mode: "number"
    }),
    type: workoutSetTypeEnum("set_type").notNull()
}
export const workoutSets=pgTable("workout_sets", workoutSetsSchema, (table)=>[
    unique("workout_sets_exercise_order_unique").on(
        table.workoutExerciseId,
        table.order
    )
])