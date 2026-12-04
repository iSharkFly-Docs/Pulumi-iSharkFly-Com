// Shared selection state for <Chooser> / <Choosable>, replacing Hugo's pulumi-chooser web components.
// A selection made in one chooser (e.g. language = python) applies to every choosable of that type on
// the site and is remembered in localStorage.
import { reactive } from 'vue'

const STORAGE_KEY = 'pulumi-chooser'

export const DEFAULTS: Record<string, string> = {
  language: 'typescript',
  'k8s-language': 'typescript',
  os: 'macos',
  cloud: 'aws',
  'tf-tool': 'terraform',
  pythontoolchain: 'pip',
}

export const LABELS: Record<string, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  go: 'Go',
  csharp: 'C#',
  fsharp: 'F#',
  visualbasic: 'VB',
  yaml: 'YAML',
  java: 'Java',
  hcl: 'HCL',
  opa: 'OPA',
  terraform: 'Terraform',
  opentofu: 'OpenTofu',
  pip: 'pip',
  uv: 'uv',
  poetry: 'Poetry',
  docker: 'Docker',
  digitalocean: 'DigitalOcean',
  macos: 'macOS',
  linux: 'Linux',
  windows: 'Windows',
  aws: 'AWS',
  azure: 'Azure',
  gcp: 'Google Cloud',
  kubernetes: 'Kubernetes',
}

export const selection = reactive<Record<string, string>>({ ...DEFAULTS })

let loaded = false
export function loadSelection() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    Object.assign(selection, JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'))
  } catch {
    // ignore malformed storage
  }
}

export function select(type: string, value: string, persist = true) {
  selection[type] = value
  if (!persist || typeof window === 'undefined') return
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
    saved[type] = value
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // storage unavailable
  }
}

export const splitList = (s?: string) => (s || '').split(',').map((v) => v.trim()).filter(Boolean)
