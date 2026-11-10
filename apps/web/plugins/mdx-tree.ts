type Attribute = { type: string; name?: string; value?: unknown }

type Node = {
  type: string
  name?: string
  attributes?: Attribute[]
  children?: Node[]
  lang?: string
  meta?: string
  value?: string
  url?: string
  data?: { estree: unknown }
  depth?: number
}

type Visitor = (node: Node, parent?: Node) => void

function walk(node: Node, visit: Visitor, parent?: Node) {
  visit(node, parent)
  for (const child of [...(node.children ?? [])]) walk(child, visit, node)
}

function clear(node: Node) {
  for (const key of Object.keys(node)) Reflect.deleteProperty(node, key)
  return node
}

export { clear, walk, type Attribute, type Node }
