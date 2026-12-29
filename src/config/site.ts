export const contactEmail = 'admin@darkphotonit.io'
export const githubUrl = 'https://github.com/apsamuel'
export const companyUrl = 'https://darkphotonit.io'

export const projects = [
  {
    name: 'dot',
    language: 'Shell',
    description: 'A macOS zsh environment with vendored dependencies and YAML-driven configuration.',
    url: 'https://github.com/apsamuel/dot',
  },
  {
    name: 'statpack',
    language: 'Python',
    description: 'Programmatic access to statistical datasets without hand-rolled authentication, parsing and format handling.',
    url: 'https://github.com/apsamuel/statpack',
  },
  {
    name: 'content-creator',
    language: 'Python',
    description: 'A command-line tool that turns text or audio into narrated videos using hosted AI models and ffmpeg.',
    url: 'https://github.com/apsamuel/content-creator',
  },
  {
    name: 'brainiac',
    language: 'Go',
    description: 'An AI-enhanced web application that can run locally or in the cloud.',
    url: 'https://github.com/apsamuel/brainiac',
  },
] as const

export const skills = [
  { title: 'Systems', items: ['Linux administration', 'Shell', 'Automation'] },
  { title: 'Delivery', items: ['DevOps', 'CI/CD', 'GitOps'] },
  { title: 'Reliability', items: ['Site reliability engineering', 'Observability', 'Incident response'] },
  { title: 'Platforms', items: ['AWS', 'Kubernetes', 'Terraform'] },
  { title: 'Languages', items: ['Python', 'Go', 'JavaScript / TypeScript'] },
] as const

export const journey = [
  { title: 'Linux systems administration', copy: 'Where it started: learning how systems behave, how they fail and how to keep them healthy.' },
  { title: 'DevOps engineering', copy: 'Closing the gap between building software and running it, with automation as the connective tissue.' },
  { title: 'Site reliability engineering', copy: 'Designing for the people who operate the system, with reliability treated as a feature.' },
] as const
