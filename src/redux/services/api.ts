import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Service, Project, Testimonial, Stat, CompanyInfo, TeamMember } from '@/types';

// In a real app, this would be an actual API endpoint.
// For this static site, we simulate it using queryFn and local JSON imports.

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/data/' }),
  endpoints: (builder) => ({
    getServices: builder.query<Service[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/services.json')).default as Service[];
        return { data };
      },
    }),
    getServiceBySlug: builder.query<Service | undefined, string>({
      queryFn: async (slug) => {
        const data = (await import('../../../public/data/services.json')).default as Service[];
        return { data: data.find((s) => s.slug === slug) };
      },
    }),
    getProjects: builder.query<Project[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/projects.json')).default as Project[];
        return { data };
      },
    }),
    getFeaturedProjects: builder.query<Project[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/projects.json')).default as Project[];
        return { data: data.filter((p) => p.featured) };
      },
    }),
    getProjectBySlug: builder.query<Project | undefined, string>({
      queryFn: async (slug) => {
        const data = (await import('../../../public/data/projects.json')).default as Project[];
        return { data: data.find((p) => p.slug === slug) };
      },
    }),
    getStats: builder.query<Stat[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/stats.json')).default as Stat[];
        return { data };
      },
    }),
    getTestimonials: builder.query<Testimonial[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/testimonials.json')).default as Testimonial[];
        return { data };
      },
    }),
    getCompanyInfo: builder.query<CompanyInfo, void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/companyInfo.json')).default as CompanyInfo;
        return { data };
      },
    }),
    getTeam: builder.query<TeamMember[], void>({
      queryFn: async () => {
        const data = (await import('../../../public/data/team.json')).default as TeamMember[];
        return { data };
      },
    }),
  }),
});

export const {
  useGetServicesQuery,
  useGetServiceBySlugQuery,
  useGetProjectsQuery,
  useGetFeaturedProjectsQuery,
  useGetProjectBySlugQuery,
  useGetStatsQuery,
  useGetTestimonialsQuery,
  useGetCompanyInfoQuery,
  useGetTeamQuery,
} = api;
