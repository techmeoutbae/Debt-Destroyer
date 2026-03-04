function calculatePayoff(balance, apr, monthlyPayment) {
  const monthlyRate = apr / 100 / 12
  let months = 0
  let totalInterest = 0
  let currentBalance = balance

  while (currentBalance > 0 && months < 600) {
    const interest = currentBalance * monthlyRate
    totalInterest += interest
    currentBalance = currentBalance + interest - monthlyPayment
    months++
  }

  return {
    months,
    totalInterest: totalInterest.toFixed(2)
  }
}