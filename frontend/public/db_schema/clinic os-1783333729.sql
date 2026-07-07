-- Store doctor information for the clinic website and appointment booking.
CREATE TABLE IF NOT EXISTS `doctors` (
	`name` varchar(200) NOT NULL,
	`specialization` varchar(200) NOT NULL,
	`admin_id` char(255) COMMENT 'Admin user who created/managed this doctor record',
	`qualification` varchar(200),
	`experience_years` int,
	`description` text,
	`profile_image` text COMMENT 'URL or file path',
	`email` varchar(254) UNIQUE,
	`phone` varchar(30) UNIQUE,
	`status` varchar(50) NOT NULL DEFAULT '''active''',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()' COMMENT 'Primary key',
	PRIMARY KEY (`id`)
) COMMENT='Store doctor information for the clinic website and appointment booking.';
-- Store treatment information for website display and appointment booking.
CREATE TABLE IF NOT EXISTS `treatments` (
	`treatment_name` varchar(200) NOT NULL,
	`short_description` text,
	`admin_id` char(255) COMMENT 'Admin user who created/managed this treatment record',
	`full_description` text,
	`treatment_image` text COMMENT 'URL or file path',
	`duration` varchar(50) COMMENT 'e.g., ''45 minutes'' or ''1 hour''',
	`price` numeric(12,2),
	`status` varchar(50) NOT NULL DEFAULT '''active''',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()' COMMENT 'Primary key',
	PRIMARY KEY (`id`)
) COMMENT='Store treatment information for website display and appointment booking.';
-- Store smile transformation images linked to treatments.
CREATE TABLE IF NOT EXISTS `gallery` (
	`title` varchar(200) NOT NULL,
	`before_image` text COMMENT 'URL or file path',
	`after_image` text COMMENT 'URL or file path',
	`treatment_id` char(255) NOT NULL COMMENT 'Treatment this gallery record belongs to',
	`admin_id` char(255) COMMENT 'Admin user who uploaded/created this gallery record',
	`description` text,
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store smile transformation images linked to treatments.';
-- Store patient reviews; optionally reference Patients.
CREATE TABLE IF NOT EXISTS `testimonials` (
	`patient_name` varchar(200) NOT NULL,
	`rating` int NOT NULL,
	`admin_id` char(255) COMMENT 'Admin user who moderated/created this testimonial',
	`review_text` text,
	`patient_image` text COMMENT 'URL or file path',
	`treatment_received` varchar(200),
	`patient_id` char(255) COMMENT 'Optional link to a patient record',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`),
	CONSTRAINT `ck_testimonials_rating_range` CHECK (rating >= 1 AND rating <= 5)
) COMMENT='Store patient reviews; optionally reference Patients.';
-- Store blog articles for the website.
CREATE TABLE IF NOT EXISTS `blogs` (
	`title` varchar(250) NOT NULL,
	`slug` varchar(250) NOT NULL UNIQUE,
	`featured_image` text COMMENT 'URL or file path',
	`short_description` text,
	`content` text NOT NULL,
	`author_id` char(255) NOT NULL COMMENT 'Admin user who authored the blog',
	`publish_date` date,
	`status` varchar(50) NOT NULL DEFAULT '''draft''',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store blog articles for the website.';
-- Store patient details for CRM and appointment booking.
CREATE TABLE IF NOT EXISTS `patients` (
	`patient_code` varchar(50) NOT NULL UNIQUE,
	`first_name` varchar(150) NOT NULL,
	`admin_id` char(255) COMMENT 'Admin user who created/managed this patient record',
	`last_name` varchar(150) NOT NULL,
	`gender` varchar(20),
	`date_of_birth` date,
	`phone` varchar(30) UNIQUE,
	`email` varchar(254) UNIQUE,
	`address` text,
	`medical_history` text,
	`allergies` text,
	`notes` text,
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store patient details for CRM and appointment booking.';
-- Store appointment requests made by patients for doctors and treatments.
CREATE TABLE IF NOT EXISTS `appointments` (
	`patient_id` char(255) NOT NULL,
	`doctor_id` char(255) NOT NULL,
	`treatment_id` char(255) NOT NULL,
	`appointment_date` date NOT NULL,
	`appointment_time` time NOT NULL,
	`status` varchar(50) NOT NULL DEFAULT '''pending''',
	`remarks` text,
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store appointment requests made by patients for doctors and treatments.';
-- Store contact form submissions from the website.
CREATE TABLE IF NOT EXISTS `contact_inquiries` (
	`name` varchar(200) NOT NULL,
	`email` varchar(254),
	`admin_id` char(255) COMMENT 'Admin user who handled/assigned this inquiry',
	`phone` varchar(30),
	`subject` varchar(200),
	`message` text NOT NULL,
	`inquiry_status` varchar(50) NOT NULL DEFAULT '''new''',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store contact form submissions from the website.';
-- Store CRM login users.
CREATE TABLE IF NOT EXISTS `admin_users` (
	`full_name` varchar(200) NOT NULL,
	`email` varchar(254) NOT NULL UNIQUE,
	`password_hash` text NOT NULL COMMENT 'Store hashed password',
	`role` varchar(50) NOT NULL DEFAULT '''admin''',
	`status` varchar(50) NOT NULL DEFAULT '''active''',
	`last_login` varchar(255),
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`created_patients_by_admin_id` char(255) COMMENT '(Optional) Admin ownership is stored on the child tables; this field is not needed.',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store CRM login users.';
-- Store website content and clinic-wide settings.
CREATE TABLE IF NOT EXISTS `website_settings` (
	`clinic_name` varchar(200) NOT NULL,
	`clinic_address` text,
	`clinic_phone` varchar(30),
	`clinic_email` varchar(254),
	`whatsapp_number` varchar(30),
	`google_map_link` text COMMENT 'URL',
	`about_us_content` text,
	`logo` text COMMENT 'URL or file path',
	`created_at` varchar(255) NOT NULL DEFAULT 'now()',
	`updated_by_admin_id` char(255) COMMENT 'Admin user who last updated website settings',
	`id` char(255) NOT NULL DEFAULT 'gen_random_uuid()',
	PRIMARY KEY (`id`)
) COMMENT='Store website content and clinic-wide settings.';
ALTER TABLE `doctors` ADD CONSTRAINT `doctors_fk2` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `treatments` ADD CONSTRAINT `treatments_fk2` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `gallery` ADD CONSTRAINT `gallery_fk3` FOREIGN KEY (`treatment_id`) REFERENCES `treatments`(`id`);
ALTER TABLE `gallery` ADD CONSTRAINT `gallery_fk4` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `testimonials` ADD CONSTRAINT `testimonials_fk2` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `testimonials` ADD CONSTRAINT `testimonials_fk6` FOREIGN KEY (`patient_id`) REFERENCES `Patients`(`id`);
ALTER TABLE `blogs` ADD CONSTRAINT `blogs_fk5` FOREIGN KEY (`author_id`) REFERENCES `Admin_Users`(`id`);
ALTER TABLE `patients` ADD CONSTRAINT `patients_fk2` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `appointments` ADD CONSTRAINT `appointments_fk0` FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`);
ALTER TABLE `appointments` ADD CONSTRAINT `appointments_fk1` FOREIGN KEY (`doctor_id`) REFERENCES `doctors`(`id`);
ALTER TABLE `appointments` ADD CONSTRAINT `appointments_fk2` FOREIGN KEY (`treatment_id`) REFERENCES `treatments`(`id`);
ALTER TABLE `contact_inquiries` ADD CONSTRAINT `contact_inquiries_fk2` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`);
ALTER TABLE `website_settings` ADD CONSTRAINT `website_settings_fk9` FOREIGN KEY (`updated_by_admin_id`) REFERENCES `admin_users`(`id`);
CREATE INDEX `idx_gallery_treatment_id` USING BTREE ON `gallery` (`treatment_id`);
CREATE INDEX `idx_testimonials_patient_id` USING BTREE ON `testimonials` (`patient_id`);
CREATE INDEX `idx_blogs_author_id` USING BTREE ON `blogs` (`author_id`);
CREATE INDEX `idx_appointments_patient_id` USING BTREE ON `appointments` (`patient_id`);
CREATE INDEX `idx_appointments_doctor_id` USING BTREE ON `appointments` (`doctor_id`);
CREATE INDEX `idx_appointments_treatment_id` USING BTREE ON `appointments` (`treatment_id`);
CREATE INDEX `idx_appointments_datetime` USING BTREE ON `appointments` (`appointment_date`, `appointment_time`);
CREATE INDEX `idx_contact_inquiries_email` USING BTREE ON `contact_inquiries` (`email`);