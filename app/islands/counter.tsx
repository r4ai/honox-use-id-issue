import { useId, useState } from "react"

export default function Counter() {
  const [count, setCount] = useState(0)
  const id = useId()

  return (
    <div>
      <p id={id} className="py-2 text-2xl">{count}</p>
      <button
        type="button"
        className="px-4 py-2 bg-orange-400 text-white rounded cursor-pointer"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  )
}
