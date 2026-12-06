import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Name of the table in Supabase (see supabase/schema.sql). */
const MESSAGE_TABLE = "contact_messages";

/** One message from the contact form. */
export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

/**
 * Saves contact form messages in Supabase.
 * The key in the browser is the public "publishable" key.
 * It can only add new messages, not read them (Row Level Security in schema.sql).
 */
export class MessageService {
  private client: SupabaseClient | null;

  constructor() {
    this.client = this.createSupabaseClient();
  }

  /**
   * Sends one message to Supabase.
   * @param contactMessage - Name, email and text from the form.
   * @returns True if the message was saved.
   */
  async send(contactMessage: ContactMessage): Promise<boolean> {
    if (this.client === null) {
      console.error("Supabase is not set up. Check the .env file.");
      return false;
    }
    const { error } = await this.client.from(MESSAGE_TABLE).insert(contactMessage);
    if (error) {
      console.error("Supabase error:", error.message);
      return false;
    }
    return true;
  }

  /**
   * Creates the Supabase connection from the values in the .env file.
   * @returns The client, or null if a value is missing.
   */
  private createSupabaseClient(): SupabaseClient | null {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_KEY;
    if (!url || !key) {
      return null;
    }
    return createClient(url, key);
  }
}
