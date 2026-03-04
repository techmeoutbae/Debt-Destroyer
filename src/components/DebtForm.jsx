import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function DebtForm({ setResults }) {
  const [form, setForm] = useState({
    creditLimit: "",
    balance: "",
    apr: "",
    monthlyPayment: ""
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const calculatePayoff = (balance, apr, monthlyPayment) => {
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

  const handleSubmit = async (e) => {
    e.preventDefault()

    const results = calculatePayoff(
      Number(form.balance),
      Number(form.apr),
      Number(form.monthlyPayment)
    )

    setResults(results)

    await supabase.from("debt_entries").insert([
      {
        credit_limit: form.creditLimit,
        balance: form.balance,
        apr: form.apr,
        monthly_payment: form.monthlyPayment,
        payoff_months: results.months,
        total_interest: results.totalInterest
      }
    ])
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="creditLimit" placeholder="Credit Limit" onChange={handleChange} />
      <input name="balance" placeholder="Balance" onChange={handleChange} />
      <input name="apr" placeholder="APR (%)" onChange={handleChange} />
      <input name="monthlyPayment" placeholder="Monthly Payment" onChange={handleChange} />
      <button type="submit">Calculate</button>
    </form>
  )
}