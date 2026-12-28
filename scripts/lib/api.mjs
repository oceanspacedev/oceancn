// Reads what a component exports and which props it adds, so the style guide never has to be updated by hand.
import ts from 'typescript'

/** Names a component exports for use, without types. */
export function exportsOf(source) {
  const names = []
  const file = ts.createSourceFile('source.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  for (const node of file.statements) {
    const exported = node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
    if (ts.isExportDeclaration(node) && !node.isTypeOnly && node.exportClause && ts.isNamedExports(node.exportClause)) {
      names.push(...node.exportClause.elements.filter((element) => !element.isTypeOnly).map((element) => element.name.text))
    } else if (exported && ts.isFunctionDeclaration(node)) names.push(node.name.text)
    else if (exported && ts.isVariableStatement(node)) names.push(...node.declarationList.declarations.map((d) => d.name.getText()))
  }
  return [...new Set(names)]
}

const literal = (node) => {
  if (!node) return undefined
  if (ts.isStringLiteral(node) || ts.isNumericLiteral(node)) return node.text
  return ['true', 'false'].includes(node.getText()) ? node.getText() : undefined
}

/** The `variants` and `defaultVariants` of every cva() call in a file. */
function variantsOf(file) {
  const found = new Map()
  const object = (node, name) => node?.properties.find((property) => property.name?.getText() === name)?.initializer
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.initializer && ts.isCallExpression(node.initializer) && node.initializer.expression.getText() === 'cva') {
      const options = node.initializer.arguments[1]
      const defaults = object(options, 'defaultVariants')
      const variants = object(options, 'variants')?.properties ?? []
      found.set(node.name.getText(), variants.map((variant) => ({
        name: variant.name.getText(),
        values: variant.initializer.properties.map((property) => property.name.text ?? property.name.getText()),
        default: literal(object(defaults, variant.name.getText())),
      })))
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  return found
}

/**
 * Props that a React component adds itself: its variants, and those written out in its signature. Props that it
 * passes on to Base UI are not listed; those are documented there.
 */
export function propsOf(source) {
  const file = ts.createSourceFile('source.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const variants = variantsOf(file)
  const exported = new Set(exportsOf(source))
  const props = []
  for (const node of file.statements) {
    const parameter = ts.isFunctionDeclaration(node) && exported.has(node.name.text) && node.parameters[0]
    if (!parameter?.type || !ts.isObjectBindingPattern(parameter.name)) continue
    const defaults = new Map(parameter.name.elements.map((element) => [(element.propertyName ?? element.name).getText(), literal(element.initializer)]))
    const own = new Map()
    const visit = (type) => {
      if (ts.isIntersectionTypeNode(type)) return type.types.forEach(visit)
      if (ts.isParenthesizedTypeNode(type)) return visit(type.type)
      if (ts.isTypeLiteralNode(type)) {
        for (const member of type.members) {
          if (!ts.isPropertySignature(member) || !member.type) continue
          own.set(member.name.getText(), { type: member.type.getText().replace(/\s+/g, ' ') })
        }
      } else if (ts.isTypeReferenceNode(type) && type.typeName.getText() === 'VariantProps') {
        const name = type.typeArguments[0].exprName?.getText()
        for (const variant of variants.get(name) ?? []) {
          own.set(variant.name, { type: variant.values.map((value) => `"${value}"`).join(' | '), default: variant.default })
        }
      }
    }
    visit(parameter.type)
    for (const [name, prop] of own) props.push({ part: node.name.text, name, type: prop.type, default: defaults.get(name) ?? prop.default })
  }
  return props
}
