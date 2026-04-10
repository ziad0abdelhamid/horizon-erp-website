import { createClient } from "@supabase/supabase-js";

// Get environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Validate environment variables
if (!supabaseUrl || !supabaseAnon) {
  console.error(
    "⚠️ Supabase credentials missing! Set these in your .env.local file:",
    "\n  NEXT_PUBLIC_SUPABASE_URL=your_url",
    "\n  NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key",
  );
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnon);

// Type definitions for contact table
export interface Contact {
  id?: string;
  name: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
  isRead?: boolean;
  replied?: boolean;
  repliedAt?: string | null;
  repliedBy?: string | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// Contact API functions
export const contactAPI = {
  // Create new contact
  async createContact(data: Omit<Contact, "id" | "createdAt" | "updatedAt">) {
    try {
      // Validate input
      if (!data.name || !data.email || !data.message) {
        throw new Error("Required fields missing: name, email, message");
      }

      // Check if Supabase is initialized
      if (!supabaseUrl || !supabaseAnon) {
        throw new Error(
          "Supabase not configured. Check your .env.local file for NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY",
        );
      }

      const { data: contact, error } = await supabase
        .from("contact")
        .insert([
          {
            name: data.name,
            businessName: data.businessName,
            email: data.email,
            phone: data.phone,
            message: data.message,
            isRead: false,
            replied: false,
          },
        ])
        .select()
        .single();

      if (error) {
        throw new Error(
          `Supabase Error: ${error.message || "Unknown error"} (Code: ${error.code})`,
        );
      }

      if (!contact) {
        throw new Error("No data returned from Supabase after insert");
      }

      return contact;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : JSON.stringify(error);
      console.error("Error creating contact:", errorMessage);
      throw error;
    }
  },

  // Get all contacts (admin)
  async getContacts(
    options: {
      page?: number;
      limit?: number;
      isRead?: boolean;
    } = {},
  ) {
    try {
      const { page = 1, limit = 10, isRead } = options;
      const start = (page - 1) * limit;
      const end = start + limit - 1;

      let query = supabase.from("contact").select("*", { count: "exact" });

      if (isRead !== undefined) {
        query = query.eq("isRead", isRead);
      }

      const { data, count, error } = await query
        .order("createdAt", { ascending: false })
        .range(start, end);

      if (error) throw error;

      return {
        contacts: data || [],
        total: count || 0,
        page,
        limit,
        pages: Math.ceil((count || 0) / limit),
      };
    } catch (error) {
      console.error("Error fetching contacts:", error);
      throw error;
    }
  },

  // Mark as read
  async markAsRead(id: string) {
    try {
      const { data, error } = await supabase
        .from("contact")
        .update({ isRead: true })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error("Error marking as read:", error);
      throw error;
    }
  },

  // Reply to contact
  async replyToContact(
    id: string,
    data: { repliedBy: string; notes?: string },
  ) {
    try {
      const { data: contact, error } = await supabase
        .from("contact")
        .update({
          replied: true,
          repliedAt: new Date().toISOString(),
          repliedBy: data.repliedBy,
          notes: data.notes,
          isRead: true,
        })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return contact;
    } catch (error) {
      console.error("Error replying to contact:", error);
      throw error;
    }
  },

  // Delete contact
  async deleteContact(id: string) {
    try {
      const { error } = await supabase.from("contact").delete().eq("id", id);

      if (error) throw error;
      return { success: true, message: "Contact deleted successfully" };
    } catch (error) {
      console.error("Error deleting contact:", error);
      throw error;
    }
  },

  // Search contacts
  async searchContacts(query: string) {
    try {
      const { data, error } = await supabase
        .from("contact")
        .select("*")
        .or(
          `name.ilike.%${query}%,email.ilike.%${query}%,businessName.ilike.%${query}%,message.ilike.%${query}%`,
        )
        .order("createdAt", { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error("Error searching contacts:", error);
      throw error;
    }
  },

  // Get statistics
  async getContactStats() {
    try {
      const [
        { count: totalCount },
        { count: unreadCount },
        { count: repliedCount },
      ] = await Promise.all([
        supabase.from("contact").select("*", { count: "exact", head: true }),
        supabase
          .from("contact")
          .select("*", { count: "exact", head: true })
          .eq("isRead", false),
        supabase
          .from("contact")
          .select("*", { count: "exact", head: true })
          .eq("replied", true),
      ]);

      const pending =
        (totalCount || 0) -
        (repliedCount || 0) -
        ((unreadCount || 0) - (repliedCount || 0));

      return {
        total: totalCount || 0,
        unread: unreadCount || 0,
        replied: repliedCount || 0,
        pending: Math.max(0, pending),
      };
    } catch (error) {
      console.error("Error fetching stats:", error);
      throw error;
    }
  },
};
