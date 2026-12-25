declare module "ola" {
  export type OlaObject<T extends Record<string, number>> = T & {
    set(values: Partial<T>, time?: number): void
    get<K extends keyof T>(key: K): number
  }

  function Ola(initial: number, time?: number): OlaObject<{ value: number }>
  function Ola<T extends Record<string, number>>(initial: T, time?: number): OlaObject<T>
  function Ola(
    initial: number[],
    time?: number
  ): number[] & {
    set(values: number[], time?: number): void
  }

  export default Ola
}
