import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const businessCategoryEnum = pgEnum("business_category", [
  "restaurant", "bar_brewery", "coffee_shop", "bakery", "retail", 
  "wellness", "beauty", "home_services", "pet_services", "family",
  "arts", "cannabis", "patio", "professional"
]);

export const specialAwardEnum = pgEnum("special_award", [
  "hidden_gem", "legacy_legend", "rising_star", "community_champion"
]);

export const sponsorTierEnum = pgEnum("sponsor_tier", [
  "founding_partner", "presenting_sponsor", "category_sponsor", 
  "neighborhood_builder", "community_connector"
]);

export const campaignPhaseEnum = pgEnum("campaign_phase", [
  "nominations_open", "nominations_closed", "voting_period", "winners_announced"
]);

// Tables
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  newsletterOptIn: boolean("newsletter_opt_in").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const businesses = pgTable("businesses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: businessCategoryEnum("category").notNull(),
  neighborhood: text("neighborhood"),
  contactInfo: text("contact_info"),
  description: text("description"),
  claimed: boolean("claimed").default(false),
  claimCode: text("claim_code"),
  verified: boolean("verified").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const nominations = pgTable("nominations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessId: varchar("business_id").references(() => businesses.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  reason: text("reason"),
  approved: boolean("approved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const votes = pgTable("votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessId: varchar("business_id").references(() => businesses.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  category: businessCategoryEnum("category").notNull(),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const specialNominations = pgTable("special_nominations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessId: varchar("business_id").references(() => businesses.id).notNull(),
  userId: varchar("user_id").references(() => users.id),
  awardType: specialAwardEnum("award_type").notNull(),
  reason: text("reason"),
  approved: boolean("approved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const specialVotes = pgTable("special_votes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessId: varchar("business_id").references(() => businesses.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  awardType: specialAwardEnum("award_type").notNull(),
  ipAddress: text("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sponsors = pgTable("sponsors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  tier: sponsorTierEnum("tier").notNull(),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  categorySponsorship: businessCategoryEnum("category_sponsorship"),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const campaignSettings = pgTable("campaign_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  currentPhase: campaignPhaseEnum("current_phase").notNull().default("nominations_open"),
  nominationsEndDate: timestamp("nominations_end_date"),
  votingEndDate: timestamp("voting_end_date"),
  showcaseEventDate: timestamp("showcase_event_date"),
  showcaseEventVenue: text("showcase_event_venue"),
  totalNominations: integer("total_nominations").default(0),
  totalVotes: integer("total_votes").default(0),
  totalBusinesses: integer("total_businesses").default(0),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  nominations: many(nominations),
  votes: many(votes),
  specialNominations: many(specialNominations),
  specialVotes: many(specialVotes),
}));

export const businessesRelations = relations(businesses, ({ many }) => ({
  nominations: many(nominations),
  votes: many(votes),
  specialNominations: many(specialNominations),
  specialVotes: many(specialVotes),
}));

export const nominationsRelations = relations(nominations, ({ one }) => ({
  business: one(businesses, {
    fields: [nominations.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [nominations.userId],
    references: [users.id],
  }),
}));

export const votesRelations = relations(votes, ({ one }) => ({
  business: one(businesses, {
    fields: [votes.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [votes.userId],
    references: [users.id],
  }),
}));

export const specialNominationsRelations = relations(specialNominations, ({ one }) => ({
  business: one(businesses, {
    fields: [specialNominations.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [specialNominations.userId],
    references: [users.id],
  }),
}));

export const specialVotesRelations = relations(specialVotes, ({ one }) => ({
  business: one(businesses, {
    fields: [specialVotes.businessId],
    references: [businesses.id],
  }),
  user: one(users, {
    fields: [specialVotes.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessSchema = createInsertSchema(businesses).omit({
  id: true,
  claimed: true,
  claimCode: true,
  verified: true,
  createdAt: true,
});

export const insertNominationSchema = createInsertSchema(nominations).omit({
  id: true,
  approved: true,
  createdAt: true,
});

export const insertVoteSchema = createInsertSchema(votes).omit({
  id: true,
  createdAt: true,
});

export const insertSpecialNominationSchema = createInsertSchema(specialNominations).omit({
  id: true,
  approved: true,
  createdAt: true,
});

export const insertSpecialVoteSchema = createInsertSchema(specialVotes).omit({
  id: true,
  createdAt: true,
});

export const insertSponsorSchema = createInsertSchema(sponsors).omit({
  id: true,
  active: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertBusiness = z.infer<typeof insertBusinessSchema>;
export type Business = typeof businesses.$inferSelect;

export type InsertNomination = z.infer<typeof insertNominationSchema>;
export type Nomination = typeof nominations.$inferSelect;

export type InsertVote = z.infer<typeof insertVoteSchema>;
export type Vote = typeof votes.$inferSelect;

export type InsertSpecialNomination = z.infer<typeof insertSpecialNominationSchema>;
export type SpecialNomination = typeof specialNominations.$inferSelect;

export type InsertSpecialVote = z.infer<typeof insertSpecialVoteSchema>;
export type SpecialVote = typeof specialVotes.$inferSelect;

export type InsertSponsor = z.infer<typeof insertSponsorSchema>;
export type Sponsor = typeof sponsors.$inferSelect;

export type CampaignSettings = typeof campaignSettings.$inferSelect;
