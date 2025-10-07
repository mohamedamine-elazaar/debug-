import { useState } from 'react'

// ChildB: shows items and allows removing one.
// Teaching note (intentional bug):
// - Bug: a common mistake is to use a stale snapshot of `items` when removing
//   an item (e.g. using items.filter(...) captured from props instead of
//   using the functional form setItems(prev => ...)). In this demo we emulate
//   that bug by providing a Remove button that calls onRemove with the id.
//   The real incorrect logic would live in Parent; here we show the correct
//   interface and instruct you to inspect Parent's state while removing.

export default function ChildB({ items, onRemove }) {
  const [confirming, setConfirming] = useState(null)

  return (
    <div style={{ minWidth: 320 }}>
      <h3>ChildB — Remove items</h3>
      <p style={{ marginTop: 0 }}>
        This child demonstrates removal. Open React DevTools and inspect
        <strong> Parent </strong> to watch the <code>items</code> array change.
      </p>

      <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
        {items.map((it) => (
          <li key={it.id} style={{ marginBottom: 8, display: 'flex', gap: 8 }}>
            <span style={{ flex: '1 1 auto' }}>{it.name}</span>
            {confirming === it.id ? (
              <>
                <button onClick={() => { onRemove(it.id); setConfirming(null) }}>Yes</button>
                <button onClick={() => setConfirming(null)}>No</button>
              </>
            ) : (
              <button onClick={() => setConfirming(it.id)}>Remove</button>
            )}
          </li>
        ))}
      </ul>

      <small style={{ color: '#666' }}>
        Tip: in DevTools select <strong>Parent</strong> and watch the <code>items</code>
        prop/state. If removing doesn't update the list as expected, inspect the
        <code>setItems</code> calls in your parent or look for stale closures.
      </small>
    </div>
  )
}
