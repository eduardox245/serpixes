export type NoSqlDocument = Record<string, unknown>;

export interface NoSqlQueryResult {
  ok: boolean;
  data: unknown;
  rawJson: string;
  durationMs: number;
  friendlyMessage: string;
  friendlyError?: string;
  collectionsSnapshot?: Record<string, NoSqlDocument[]>;
}
