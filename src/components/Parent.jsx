import { useState, useEffect } from 'react'
import ChildA from './ChildA'
import ChildB from './ChildB'

// Parent: manages a list and a selected item id.
// Intentional bugs placed in Child components and in some update logic for
// teaching how to find/fix them with React DevTools.
export default function Parent() {
  const [items, setItems] = useState([
    { id: 1, name: 'Alpha' },
    { id: 2, name: 'Beta' },
    { id: 3, name: 'Gamma' },
  ])

  // selectedId is initially null (no selection). Later we'll fix a bug where
  // an incorrect value is set.
  const [selectedId, setSelectedId] = useState(null)

  // A derived value that shows the selected item's name.
  const selectedItem = items.find((it) => it.id === selectedId) || null

  // Demonstrate a wrong state update bug: this handler previously used the
  // old state incorrectly when attempting to remove an item. We'll keep a
  // correct implementation here and put the broken one in ChildB for the
  // debugging exercise.
  function handleSelect(id) {
    setSelectedId(id)
  }

  function handleRemove(id) {
    setItems((prev) => prev.filter((it) => it.id !== id))
    // If the removed item was selected, clear the selection
    setSelectedId((cur) => (cur === id ? null : cur))
  }

  // Simulate an effect that logs when selection changes. Useful when
  // following component updates in DevTools and console at the same time.
  useEffect(() => {
    console.log('Selected item changed:', selectedItem)
  }, [selectedItem])

  return (
    <div className="card" style={{ textAlign: 'left' }}>
      <h2>Parent component</h2>
      <p>
        This parent manages <strong>items</strong> and a <strong>selectedId</strong>.
        Use React DevTools to inspect props/state for <strong>ChildA</strong> and
        <strong> ChildB</strong> and follow the debugging instructions in their
        comments.
      </p>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <ChildA items={items} selectedId={selectedId} onSelect={handleSelect} />
        <ChildB items={items} onRemove={handleRemove} />
      </div>

      <div style={{ marginTop: '1rem' }}>
        <strong>Selected:</strong>{' '}
        {selectedItem ? `${selectedItem.name} (id ${selectedItem.id})` : '— none —'}
      </div>
    </div>
  )
}
