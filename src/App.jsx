
import Card from './Card.jsx'

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>React Day 8 Project</h1>
      </header>

      <main>
        <Card
          title="Welcome"
          description="This is a simple reusable Card component. Pass a title and description via props."
        />
      </main>
    </div>
  )
}

export default App
