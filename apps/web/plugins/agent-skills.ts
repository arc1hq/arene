import { readdir, readFile } from "node:fs/promises"
import path from "node:path"

const WEB_ROOT = path.resolve(import.meta.dirname, "..")
const PUBLIC_SKILLS = path.join(WEB_ROOT, "public/.well-known/agent-skills")
const REPO_SKILLS = path.resolve(WEB_ROOT, "../../.claude/skills")
const PUBLISHED_REPO_SKILLS = ["arene-design-language"]

export const agentSkillsDir = "/.well-known/agent-skills"
export const agentSkillsIndex = `${agentSkillsDir}/index.json`

export type AgentSkill = {
  name: string
  description: string
  url: string
  source: Buffer
  fromRepo: boolean
}

export async function agentSkills(): Promise<AgentSkill[]> {
  const publicNames = (await readdir(PUBLIC_SKILLS, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)

  const entries = [
    ...publicNames.map((name) => ({ name, dir: PUBLIC_SKILLS, fromRepo: false })),
    ...PUBLISHED_REPO_SKILLS.map((name) => ({ name, dir: REPO_SKILLS, fromRepo: true })),
  ].sort((a, b) => a.name.localeCompare(b.name))

  return Promise.all(
    entries.map(async ({ name, dir, fromRepo }) => {
      const source = await readFile(path.join(dir, name, "SKILL.md"))
      const text = source.toString("utf8")
      const declared = /^name:\s*(.+)$/m.exec(text)?.[1]
      if (declared !== name) {
        throw new Error(`agent skill "${name}" declares the name "${declared ?? ""}"`)
      }
      const description = /^description:\s*(.+)$/m.exec(text)?.[1]
      if (!description) throw new Error(`agent skill "${name}" has no description`)
      return { name, description, url: `${agentSkillsDir}/${name}/SKILL.md`, source, fromRepo }
    }),
  )
}
