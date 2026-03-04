export default function Results({ results }) {
  if (!results) return null

  return (
    <div>
      <h2>Results</h2>
      <p>Months to Payoff: {results.months}</p>
      <p>Total Interest Paid: ${results.totalInterest}</p>
    </div>
  )
}