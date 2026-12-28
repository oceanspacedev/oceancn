/** The tables on the documentation pages, made of the oceancn/ui Table. */
import type { ReactNode } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@oceancn/react/table"

type Framework = { id: "react" | "vue" | "svelte"; label: string }
type PerFramework = Record<Framework["id"], string>

function Box({ head, className, children }: { head: ReactNode; className: string; children: ReactNode }) {
  return (
    <div className="border-border bg-card overflow-hidden rounded-lg border">
      <Table className={className}>
        <TableHeader>
          <TableRow>{head}</TableRow>
        </TableHeader>
        <TableBody>{children}</TableBody>
      </Table>
    </div>
  )
}

const cell = "px-4 align-top whitespace-normal"
const code = `${cell} font-mono text-[13px]`

/** What is written differently per framework: side by side, or only the chosen framework. */
export function PerFrameworkTable({ frameworks, rows, onlyChosen }: { frameworks: readonly Framework[]; rows: ({ what: string } & PerFramework)[]; onlyChosen?: boolean }) {
  const shown = (id: string) => (onlyChosen ? id : undefined)
  return (
    <Box
      className={onlyChosen ? "min-w-md" : "min-w-2xl"}
      head={
        <>
          <TableHead className="px-4">Keperluan</TableHead>
          {frameworks.map(({ id, label }) => (
            <TableHead key={id} data-for={shown(id)} className="px-4">
              {label}
            </TableHead>
          ))}
        </>
      }
    >
      {rows.map((row) => (
        <TableRow key={row.what}>
          <TableCell className={cell}>{row.what}</TableCell>
          {frameworks.map(({ id }) => (
            <TableCell key={id} data-for={shown(id)} className={code}>
              {row[id]}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </Box>
  )
}

export function PropsTable({ props, meanings }: { props: { part: string; name: string; type: string; default?: string }[]; meanings: Record<string, string> }) {
  return (
    <Box
      className="min-w-xl"
      head={["Properti", "Pilihan", "Bawaan"].map((title) => (
        <TableHead key={title} className="px-4">
          {title}
        </TableHead>
      ))}
    >
      {props.map((prop) => (
        <TableRow key={`${prop.part} ${prop.name}`}>
          <TableCell className={cell}>
            <span className="font-mono text-[13px]">
              <span className="text-muted-foreground">{prop.part}</span> {prop.name}
            </span>
            {meanings[prop.name] && <span className="text-muted-foreground mt-0.5 block text-[13px]">{meanings[prop.name]}</span>}
          </TableCell>
          <TableCell className={code}>{prop.type.replaceAll('"', "").replaceAll(" | ", ", ")}</TableCell>
          <TableCell className={code}>{prop.default ?? "–"}</TableCell>
        </TableRow>
      ))}
    </Box>
  )
}
