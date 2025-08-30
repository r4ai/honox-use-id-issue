// app/client.ts
import { createClient } from "honox/client"

createClient({
  hydrate: async (elem, root) => {
    const { hydrateRoot } = await import("react-dom/client")
    // @ts-expect-error
    hydrateRoot(root, elem)
  },
  // @ts-expect-error
  // biome-ignore lint/suspicious/noExplicitAny: safe
  createElement: async (type: any, props: any) => {
    const { createElement } = await import("react")
    return createElement(type, props)
  },
})
