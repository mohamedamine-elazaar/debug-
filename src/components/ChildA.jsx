// ChildA: displays a list of items and allows selecting one.
// Teaching note (original intentional bug):
// - Bug: the component previously read the id from the DOM event dataset
//   (e.target.dataset.id), which yields a string. The parent stored numeric
//   ids, so strict equality checks (===) failed and the selected item never
//   appeared highlighted in the UI. This is a classic bug you'll spot in
//   React DevTools by inspecting the prop types and values.
// Fix: always pass the actual item.id (a number) when calling onSelect.

export default function ChildA({ items, selectedId, onSelect }) {
  return (
    <div style={{ minWidth: 220 }}>
      <h3>ChildA — Select an item</h3>
      <ul style={{ paddingLeft: 0, listStyle: 'none' }}>
        {items.map((item) => {
          const isSelected = selectedId === item.id
          return (
            <li key={item.id} style={{ marginBottom: 8 }}>
              <button
                onClick={() => onSelect(item.id)}
                style={{
                  padding: '0.5rem 0.75rem',
                  background: isSelected ? '#646cff33' : undefined,
                  border: isSelected ? '1px solid #646cff' : '1px solid transparent',
                }}
              >
                {item.name}
              </button>
            </li>
          )
        })}
      </ul>
      <small style={{ color: '#666' }}>
        Tip: open React DevTools → select <strong>ChildA</strong> and inspect the
        <code>props</code> panel to see <code>items</code> and <code>selectedId</code>.
      </small>
    </div>
  )
}
