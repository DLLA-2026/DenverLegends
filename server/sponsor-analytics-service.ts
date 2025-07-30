import { db } from "./db";
import { sponsors, sponsorAnalytics, sponsorEngagementEvents } from "@shared/schema";
import { eq, desc, and, sql, count } from "drizzle-orm";

export class SponsorAnalyticsService {
  async getAllSponsorsAnalytics(days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get all sponsors
    const allSponsors = await db.select().from(sponsors).where(eq(sponsors.active, true));
    
    // Get analytics for each sponsor
    const result = [];
    for (const sponsor of allSponsors) {
      const analytics = await db.select().from(sponsorAnalytics)
        .where(and(
          eq(sponsorAnalytics.sponsorId, sponsor.id),
          sql`${sponsorAnalytics.date} >= ${startDate}`
        ));
      
      const totalViews = analytics.reduce((sum, a) => sum + (a.logoViews || 0), 0);
      const totalClicks = analytics.reduce((sum, a) => sum + (a.websiteClicks || 0), 0);
      const categoryViews = analytics.reduce((sum, a) => sum + (a.categoryPageViews || 0), 0);
      const engagementRate = totalViews > 0 ? (totalClicks / totalViews) * 100 : 0;

      result.push({
        sponsor,
        totalViews,
        totalClicks,
        categoryViews,
        engagementRate
      });
    }

    return result;
  }

  async getSponsorEngagementSummary(sponsorId: string, days: number = 30) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const analytics = await db.select().from(sponsorAnalytics)
      .where(and(
        eq(sponsorAnalytics.sponsorId, sponsorId),
        sql`${sponsorAnalytics.date} >= ${startDate}`
      ))
      .orderBy(desc(sponsorAnalytics.date));
    
    const totalViews = analytics.reduce((sum, a) => sum + (a.logoViews || 0), 0);
    const totalClicks = analytics.reduce((sum, a) => sum + (a.websiteClicks || 0), 0);
    const categoryViews = analytics.reduce((sum, a) => sum + (a.categoryPageViews || 0), 0);

    const dailyBreakdown = analytics.map(a => ({
      date: a.date.toISOString().split('T')[0],
      views: a.logoViews || 0,
      clicks: a.websiteClicks || 0,
      engagement: a.totalEngagement || 0
    }));

    return {
      totalViews,
      totalClicks,
      categoryViews,
      dailyBreakdown
    };
  }

  async trackSponsorEngagement(eventData: {
    sponsorId: string;
    eventType: string;
    userId?: string;
    ipAddress?: string;
    userAgent?: string;
    referrer?: string;
  }) {
    // Insert engagement event
    const [engagementEvent] = await db.insert(sponsorEngagementEvents)
      .values({
        ...eventData,
        createdAt: new Date()
      })
      .returning();
    
    // Update daily analytics
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const [existingAnalytics] = await db.select()
      .from(sponsorAnalytics)
      .where(and(
        eq(sponsorAnalytics.sponsorId, eventData.sponsorId),
        eq(sponsorAnalytics.date, today)
      ));

    if (existingAnalytics) {
      const updateData: any = {
        totalEngagement: sql`${sponsorAnalytics.totalEngagement} + 1`
      };

      if (eventData.eventType === 'logo_view') {
        updateData.logoViews = sql`${sponsorAnalytics.logoViews} + 1`;
      } else if (eventData.eventType === 'website_click') {
        updateData.websiteClicks = sql`${sponsorAnalytics.websiteClicks} + 1`;
      } else if (eventData.eventType === 'category_view') {
        updateData.categoryPageViews = sql`${sponsorAnalytics.categoryPageViews} + 1`;
      }

      await db.update(sponsorAnalytics)
        .set(updateData)
        .where(eq(sponsorAnalytics.id, existingAnalytics.id));
    } else {
      await db.insert(sponsorAnalytics)
        .values({
          sponsorId: eventData.sponsorId,
          date: today,
          websiteClicks: eventData.eventType === 'website_click' ? 1 : 0,
          logoViews: eventData.eventType === 'logo_view' ? 1 : 0,
          categoryPageViews: eventData.eventType === 'category_view' ? 1 : 0,
          totalEngagement: 1
        });
    }

    return engagementEvent;
  }
}

export const sponsorAnalyticsService = new SponsorAnalyticsService();