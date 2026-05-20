// src/lib/db.ts - Database access using Supabase PostgreSQL client
// No longer using Prisma - using Supabase client directly for better integration

import { supabase } from './supabase'

/**
 * Database utilities for Supabase PostgreSQL access
 * Use these helper functions to interact with the database
 */

/**
 * Execute a query and return the data
 * Example: await db.query('SELECT * FROM users WHERE id = ?', [userId])
 */
export const db = {
  /**
   * Query the database using SQL
   * @param query - SQL query string
   * @param params - Query parameters (optional)
   */
  async query(query: string, params?: any[]) {
    const { data, error } = await supabase.rpc('execute_query', {
      query_string: query,
      params: params || [],
    })

    if (error) throw error
    return data
  },

  /**
   * Insert a record
   */
  async insert(table: string, data: any) {
    const { data: result, error } = await supabase
      .from(table)
      .insert([data])
      .select()

    if (error) throw error
    return result?.[0]
  },

  /**
   * Select records
   */
  async select(table: string, filter?: any) {
    let query = supabase.from(table).select()

    if (filter) {
      Object.entries(filter).forEach(([key, value]) => {
        query = query.eq(key, value)
      })
    }

    const { data, error } = await query

    if (error) throw error
    return data
  },

  /**
   * Update a record
   */
  async update(table: string, id: string, data: any) {
    const { data: result, error } = await supabase
      .from(table)
      .update(data)
      .eq('id', id)
      .select()

    if (error) throw error
    return result?.[0]
  },

  /**
   * Delete a record
   */
  async delete(table: string, id: string) {
    const { error } = await supabase.from(table).delete().eq('id', id)

    if (error) throw error
    return { success: true }
  },

  /**
   * Find a unique record
   */
  async findUnique(table: string, id: string) {
    const { data, error } = await supabase
      .from(table)
      .select()
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  /**
   * Find by any field
   */
  async findByField(table: string, field: string, value: any) {
    const { data, error } = await supabase
      .from(table)
      .select()
      .eq(field, value)
      .single()

    if (error && error.code !== 'PGRST116') {
      // PGRST116 is "no rows found" - that's expected for some queries
      throw error
    }
    return data || null
  },

  /**
   * Get raw Supabase client for complex queries
   */
  getClient: () => supabase,
}

export default db

