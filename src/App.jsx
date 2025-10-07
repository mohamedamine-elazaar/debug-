import './App.css'
import Parent from './components/Parent'

// This App mounts a small parent/children demo used for a debugging checkpoint.
// Open React Developer Tools and inspect the "Parent" component to follow
// the exercise described in README and the in-file comments.
export default function App() {
  return (
    <div id="root">
      <h1>React DevTools Debugging Demo</h1>
      <p style={{ color: '#888' }}>
        Open React Developer Tools → Components and inspect <strong>Parent</strong>
      </p>
      <Parent />
    </div>
  )
}
