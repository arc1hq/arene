import { clear, walk, type Node } from "./mdx-tree"

const SHELL_LANGS = new Set(["bash", "sh", "shell", "zsh"])

const DEFAULT_MANAGER = "pnpm"

type Commands = { pnpm: string; npm: string; yarn: string; bun: string }

function convert(command: string): Commands | null {
  const npm = command

  if (command.startsWith("npm install")) {
    return {
      pnpm: command.replace("npm install", "pnpm add"),
      npm,
      yarn: command.replace("npm install", "yarn add"),
      bun: command.replace("npm install", "bun add"),
    }
  }

  if (command.startsWith("npx create-")) {
    return {
      pnpm: command.replace("npx create-", "pnpm create "),
      npm,
      yarn: command.replace("npx create-", "yarn create "),
      bun: command.replace("npx", "bunx --bun"),
    }
  }

  if (command.startsWith("npm create")) {
    return {
      pnpm: command.replace("npm create", "pnpm create"),
      npm,
      yarn: command.replace("npm create", "yarn create"),
      bun: command.replace("npm create", "bun create"),
    }
  }

  if (command.startsWith("npm run")) {
    return {
      pnpm: command.replace("npm run", "pnpm run"),
      npm,
      yarn: command.replace("npm run", "yarn run"),
      bun: command.replace("npm run", "bun run"),
    }
  }

  if (command.startsWith("npx")) {
    return {
      pnpm: command.replace("npx", "pnpm dlx"),
      npm,
      yarn: command.replace("npx", "yarn dlx"),
      bun: command.replace("npx", "bunx --bun"),
    }
  }

  return null
}

function jsx(name: string, attributes: Record<string, string | null>, children: Node[]): Node {
  return {
    type: "mdxJsxFlowElement",
    name,
    attributes: Object.entries(attributes).map(([key, value]) => ({
      type: "mdxJsxAttribute",
      name: key,
      value,
    })),
    children,
  }
}

export function remarkPackageManager() {
  return (mdast: Node) => {
    const matches: [Node, Commands][] = []

    walk(mdast, (node) => {
      if (node.type !== "code" || !SHELL_LANGS.has(node.lang ?? "")) return

      const command = node.value?.trim()
      if (!command || command.includes("\n")) return

      const commands = convert(command)
      if (commands) matches.push([node, commands])
    })

    for (const [node, commands] of matches) {
      const entries = Object.entries(commands)

      Object.assign(
        clear(node),
        jsx(
          "CodeBlockTabs",
          { defaultValue: DEFAULT_MANAGER, groupId: "package-manager", persist: null },
          entries.map(([manager, value]) =>
            jsx("CodeBlockTab", { value: manager, prefix: value.split(" ")[0] ?? manager }, [
              { type: "code", lang: "bash", value },
            ]),
          ),
        ),
      )
    }
  }
}
