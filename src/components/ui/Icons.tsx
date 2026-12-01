import { Mail } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { GithubIcon, LeetcodeIcon, LinkedinIcon, XIcon } from './BrandIcons'

export const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  x: XIcon,
  leetcode: LeetcodeIcon,
  email: Mail,
}
