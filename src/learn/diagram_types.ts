/** Data describing a lesson diagram. Rendered to SVG by src/FigureKit.tsx. */
export type Curve = { fn: (x: number) => number; label?: string; dash?: boolean; at?: number }
export type Diagram = { caption: string } & (
  | { t: 'flow'; steps: string[]; via?: string[] }
  | { t: 'cycle'; steps: string[] }
  | { t: 'quad'; x: [string, string]; y: [string, string]; cells: [string, string, string, string] }
  | { t: 'layers'; layers: string[] }
  | { t: 'timeline'; events: [string, string][] }
  | { t: 'compare'; cols: { h: string; rows: string[] }[] }
  | { t: 'bars'; items: [string, number][]; limit?: [number, string]; fmt?: string }
  | { t: 'curve'; fns: Curve[]; xl: string; yl: string; marks?: [number, string][]; ymax?: number }
  | { t: 'tree'; root: string; kids: { h: string; sub?: string[] }[] }
  | { t: 'venn'; sets: string[]; center?: string }
  | { t: 'funnel'; levels: string[]; pyramid?: boolean }
  | { t: 'hub'; center: string; spokes: string[] }
  | { t: 'scale'; lo: number; hi: number; marks: [number, string][]; left: string; right: string }
  | { t: 'dots'; box: [number, number, number, number]; pts: [string, number, number][] }
)
