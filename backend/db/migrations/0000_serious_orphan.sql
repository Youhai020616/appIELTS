CREATE TABLE `band_scores` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`listening` real DEFAULT 0 NOT NULL,
	`reading` real DEFAULT 0 NOT NULL,
	`writing` real DEFAULT 0 NOT NULL,
	`speaking` real DEFAULT 0 NOT NULL,
	`updated_at` integer DEFAULT (strftime('%s', 'now')),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `practice_records` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`skill_type` text NOT NULL,
	`date` text NOT NULL,
	`duration` integer NOT NULL,
	`score` real,
	`notes` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`level` text DEFAULT 'B1' NOT NULL,
	`target_band` real DEFAULT 7 NOT NULL,
	`exam_date` text,
	`daily_minutes` integer DEFAULT 30 NOT NULL,
	`weak_skills` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now'))
);
