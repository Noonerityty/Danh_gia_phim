import { useState, useCallback, useEffect } from 'react';
import { userService } from '@/services/userService';
import type { UserProfileResponse, UpdateProfileRequest } from '@/types';

interface UseUserProfileState {
  profile: UserProfileResponse | null;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  successMessage: string | null;
}

export const useUserProfile = () => {
  const [state, setState] = useState<UseUserProfileState>({
    profile: null,
    isLoading: true,
    isSaving: false,
    error: null,
    successMessage: null,
  });

  // Fetch profile
  const fetchProfile = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    try {
      const profile = await userService.getProfile();
      setState(prev => ({
        ...prev,
        profile,
        isLoading: false,
      }));
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Không thể tải profile';
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, []);

  // Update profile
  const updateProfile = useCallback(async (data: UpdateProfileRequest) => {
    setState(prev => ({
      ...prev,
      isSaving: true,
      error: null,
      successMessage: null,
    }));
    try {
      const updatedProfile = await userService.updateProfile(data);
      setState(prev => ({
        ...prev,
        profile: updatedProfile,
        isSaving: false,
        successMessage: 'Cập nhật profile thành công',
      }));
      // Clear success message after 3s
      setTimeout(() => {
        setState(prev => ({
          ...prev,
          successMessage: null,
        }));
      }, 3000);
      return updatedProfile;
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || 'Không thể cập nhật profile';
      setState(prev => ({
        ...prev,
        isSaving: false,
        error: errorMessage,
      }));
      throw error;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  // Clear success
  const clearSuccess = useCallback(() => {
    setState(prev => ({ ...prev, successMessage: null }));
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    ...state,
    fetchProfile,
    updateProfile,
    clearError,
    clearSuccess,
  };
};
