// src/services/supabase.ts
import { supabase } from '@/lib/supabase'

export const supabaseService = {
  /**
   * Upload file to Supabase Storage
   */
  async uploadFile(
    bucket: string,
    path: string,
    file: File
  ): Promise<{ path: string; url: string }> {
    try {
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(path, file, {
          upsert: true,
        })

      if (error) throw error

      // Get public URL
      const { data: publicData } = supabase.storage
        .from(bucket)
        .getPublicUrl(data.path)

      return {
        path: data.path,
        url: publicData.publicUrl,
      }
    } catch (error) {
      throw new Error(`File upload failed: ${(error as Error).message}`)
    }
  },

  /**
   * Delete file from Supabase Storage
   */
  async deleteFile(bucket: string, path: string): Promise<void> {
    try {
      const { error } = await supabase.storage
        .from(bucket)
        .remove([path])

      if (error) throw error
    } catch (error) {
      throw new Error(`File deletion failed: ${(error as Error).message}`)
    }
  },

  /**
   * Get public URL for file
   */
  getPublicUrl(bucket: string, path: string): string {
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  },

  /**
   * Listen to real-time database changes
   */
  subscribeToChanges(
    table: string,
    callback: (payload: any) => void
  ) {
    return supabase
      .channel(`public:${table}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table,
        },
        (payload) => {
          callback(payload)
        }
      )
      .subscribe()
  },

  /**
   * Unsubscribe from real-time changes
   */
  unsubscribeFromChanges(subscription: any) {
    return supabase.removeChannel(subscription)
  },
}
