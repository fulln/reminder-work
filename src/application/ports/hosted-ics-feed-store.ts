export interface HostedIcsFeedStore {
  create(
    name: string,
    icsContent: string,
    now: string,
    ownerUserId?: string,
  ): Promise<string>;
  get(id: string): Promise<string | null>;
}
