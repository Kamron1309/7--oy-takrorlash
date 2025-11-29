// src/hooks/useAuth.js
import { useMutation, useQuery } from '@tanstack/react-query';
import { authAPI } from '../api/Api';
import { useAuthStore } from '../store/authStore';

export const useLogin = () => {
  const { login } = useAuthStore();
  
  return useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      login(data, data.accessToken);
    },
  });
};

export const useProfile = () => {
  const { token } = useAuthStore();
  
  return useQuery({
    queryKey: ['profile'],
    queryFn: () => authAPI.getProfile(token),
    enabled: !!token,
  });
};