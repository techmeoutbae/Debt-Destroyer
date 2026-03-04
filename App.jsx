import { useState } from "react"
import DebtForm from "./components/DebtForm"
import Results from "./components/Results"

function App() {
  const [results, setResults] = useState(null)

  return (
    <div>
      <h1>Debt Destroyer</h1>
      <DebtForm setResults={setResults} />
      <Results results={results} />
    </div>
  )
}

export default App