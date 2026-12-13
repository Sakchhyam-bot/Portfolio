import { fetchCertificates, fetchProject, fetchProjects, fetchSite } from '../services/api'
import { useResource } from './useResource'

export const useSite = () => useResource('site', fetchSite)
export const useProjects = () => useResource('projects', fetchProjects)
export const useProject = (slug) => useResource(`project:${slug}`, () => fetchProject(slug))
export const useCertificates = () => useResource('certificates', fetchCertificates)
