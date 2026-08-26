import type { HostedIcsFeedStore } from "../../../application/ports/hosted-ics-feed-store";

export class D1HostedIcsFeedStore implements HostedIcsFeedStore {
  constructor(private readonly database: D1Database) {}

  async create(
    name: string,
    icsContent: string,
    now: string,
    ownerUserId?: string,
  ): Promise<string> {
    const id = `cal_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`;
    await this.database
      .prepare(
        `INSERT INTO hosted_ics_feeds (id, feed_name, ics_content, created_at, updated_at, owner_user_id)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, name, icsContent, now, now, ownerUserId ?? null)
      .run();
    return id;
  }

  async get(id: string): Promise<string | null> {
    const row = await this.database
      .prepare(`SELECT ics_content FROM hosted_ics_feeds WHERE id = ?`)
      .bind(id)
      .first<{ readonly ics_content: string }>();
    return row?.ics_content ?? null;
  }
}
