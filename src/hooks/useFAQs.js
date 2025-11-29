// src/hooks/useFAQs.js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { faqAPI } from '../api/Api';

export const useFAQs = () => {
  return useQuery({
    queryKey: ['faqs'],
    queryFn: faqAPI.getAll,
  });
};

export const useCreateFAQ = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: faqAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faqs'] });
    },
  });
};

export const useUpdateFAQ = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => faqAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faqs'] });
    },
  });
};

export const useDeleteFAQ = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: faqAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['faqs'] });
    },
  });
};



// // src/hooks/useFAQs.js
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
// import axios from 'axios';

// // API base URL
// const FAQ_API_BASE = 'https://faq-crud.onrender.com/api/faqs';

// // API calls
// export const faqAPI = {
//   getAll: async () => {
//     const response = await axios.get(FAQ_API_BASE);
//     return response.data; // Array of FAQs
//   },
//   create: async (data) => {
//     const response = await axios.post(FAQ_API_BASE, data);
//     return response.data;
//   },
//   update: async ({ id, data }) => {
//     const response = await axios.put(`${FAQ_API_BASE}/${id}`, data);
//     return response.data;
//   },
//   remove: async (id) => {
//     const response = await axios.delete(`${FAQ_API_BASE}/${id}`);
//     return response.data;
//   },
// };

// // Hooks
// export const useFAQs = () => {
//   return useQuery({
//     queryKey: ['faqs'],
//     queryFn: faqAPI.getAll,
//     staleTime: 1000 * 60, // 1 min
//   });
// };

// export const useCreateFAQ = () => {
//   const queryClient = useQueryClient();
//   return useMutation(faqAPI.create, {
//     onSuccess: () => queryClient.invalidateQueries(['faqs']),
//   });
// };

// export const useUpdateFAQ = () => {
//   const queryClient = useQueryClient();
//   return useMutation(faqAPI.update, {
//     onSuccess: () => queryClient.invalidateQueries(['faqs']),
//   });
// };

// export const useDeleteFAQ = () => {
//   const queryClient = useQueryClient();
//   return useMutation(faqAPI.remove, {
//     onSuccess: () => queryClient.invalidateQueries(['faqs']),
//   });
// };
