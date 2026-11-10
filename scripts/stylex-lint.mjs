const keyName = (property) =>
  property.computed ? undefined : (property.key?.name ?? property.key?.value)

const plugin = {
  meta: { name: "carbon" },
  rules: {
    "font-size-leading": {
      meta: {
        type: "problem",
        schema: [],
        messages: { missing: "Pair fontSize with lineHeight in the same style object." },
      },
      create(context) {
        const namespaces = new Set()
        const creates = new Set()
        return {
          ImportDeclaration(node) {
            if (node.source.value !== "@stylexjs/stylex") return
            for (const specifier of node.specifiers) {
              if (
                specifier.type === "ImportNamespaceSpecifier" ||
                specifier.type === "ImportDefaultSpecifier"
              )
                namespaces.add(specifier.local.name)
              if (specifier.imported?.name === "create") creates.add(specifier.local.name)
            }
          },
          ObjectExpression(node) {
            const fontSize = node.properties.find((property) => keyName(property) === "fontSize")
            if (!fontSize || node.properties.some((property) => keyName(property) === "lineHeight"))
              return
            let ancestor = node.parent
            while (ancestor) {
              if (ancestor.type === "CallExpression") {
                const callee = ancestor.callee
                if (
                  (callee.type === "MemberExpression" &&
                    namespaces.has(callee.object.name) &&
                    callee.property.name === "create") ||
                  (callee.type === "Identifier" && creates.has(callee.name))
                ) {
                  context.report({ node: fontSize, messageId: "missing" })
                  return
                }
              }
              ancestor = ancestor.parent
            }
          },
        }
      },
    },
  },
}

export default plugin
