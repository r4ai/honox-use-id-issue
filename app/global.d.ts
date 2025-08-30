import type {} from "hono"
import "@hono/react-renderer"

declare module "hono" {
  interface Env {
    // biome-ignore lint/complexity/noBannedTypes: generated from hono example
    Variables: {}
    // biome-ignore lint/complexity/noBannedTypes: generated from hono example
    Bindings: {}
  }
}

declare module "@hono/react-renderer" {
  interface Props {
    title?: string
  }
}
