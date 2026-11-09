import { registerHooks } from "node:module"

const RELATIVE = /^\.\.?\//
const EXTENSION = /\.[cm]?[jt]sx?$|\.json$/

registerHooks({
  resolve(specifier, context, next) {
    const extensionless = RELATIVE.test(specifier) && !EXTENSION.test(specifier)
    if (extensionless && context.parentURL?.endsWith(".ts")) {
      return next(`${specifier}.ts`, context)
    }
    return next(specifier, context)
  },
})
