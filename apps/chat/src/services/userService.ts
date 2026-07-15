/**
 * User Service
 *
 * Handles user profile and credits API calls.
 */

import { apiClient } from './apiClient'
import { ENDPOINTS } from '@/config'
import type { UserProfile, UserCredits, Persona } from '@/types'

/**
 * Get user profile
 */
export async function getProfile(): Promise<{ success: boolean; data: UserProfile }> {
  return apiClient.get(ENDPOINTS.USERS.PROFILE)
}

/**
 * Update user profile
 */
export async function updateProfile(
  data: { full_name?: string; persona?: Persona }
): Promise<{ success: boolean; data: UserProfile }> {
  return apiClient.put(ENDPOINTS.USERS.PROFILE, data)
}

/**
 * Get user credits
 */
export async function getCredits(): Promise<{
  success: boolean
  data: UserCredits
}> {
  return apiClient.get(ENDPOINTS.USERS.CREDITS)
}

// Export as object for convenient importing
export const userService = {
  getProfile,
  updateProfile,
  getCredits,
}
