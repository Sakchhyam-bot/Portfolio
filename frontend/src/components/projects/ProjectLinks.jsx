import { ArrowUpRight } from 'lucide-react'
import BrandIcon from '../ui/BrandIcon'
import Button from '../ui/Button'

export default function ProjectLinks({ project, className }) {
  if (!project.github_url && !project.live_url) return null
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3">
        {project.live_url && (
          <Button href={project.live_url}>
            Live demo <ArrowUpRight size={16} aria-hidden />
          </Button>
        )}
        {project.github_url && (
          <Button href={project.github_url} variant="secondary">
            <BrandIcon platform="github" size={16} /> Source code
          </Button>
        )}
      </div>
    </div>
  )
}
