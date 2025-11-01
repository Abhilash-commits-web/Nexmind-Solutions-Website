'use client'

import { useState } from 'react'

export default function ROICalculator() {
  const [inputs, setInputs] = useState({
    supportAgents: 10,
    avgSalary: 45000,
    callsPerMonth: 2000,
    automationRate: 70,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setInputs(prev => ({ ...prev, [name]: Number(value) }))
  }

  // Calculations
  const currentAnnualCost = inputs.supportAgents * inputs.avgSalary
  const automatedCalls = (inputs.callsPerMonth * inputs.automationRate) / 100
  const agentsNeeded = Math.ceil(inputs.supportAgents * (1 - inputs.automationRate / 100))
  const newAnnualCost = agentsNeeded * inputs.avgSalary
  const nexmindCost = (automatedCalls * 0.12 * 12) // $0.12/min avg, assume 1 min/call
  const totalNewCost = newAnnualCost + nexmindCost
  const annualSavings = currentAnnualCost - totalNewCost
  const savingsPercent = ((annualSavings / currentAnnualCost) * 100).toFixed(0)
  const monthlyPayback = totalNewCost / 12

  return (
    <div className="rounded-3xl bg-gradient-to-br from-white to-blue-50/30 p-8 shadow-xl ring-1 ring-gray-200">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Inputs */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-[#0a2540] mb-6">
            Your Current Setup
          </h3>

          {/* Support Agents */}
          <div>
            <label htmlFor="supportAgents" className="block text-sm font-semibold text-[#0a2540] mb-2">
              Number of Support Agents
            </label>
            <input
              type="number"
              id="supportAgents"
              name="supportAgents"
              value={inputs.supportAgents}
              onChange={handleChange}
              min="1"
              max="500"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
            />
          </div>

          {/* Average Salary */}
          <div>
            <label htmlFor="avgSalary" className="block text-sm font-semibold text-[#0a2540] mb-2">
              Average Agent Salary ($/year)
            </label>
            <input
              type="number"
              id="avgSalary"
              name="avgSalary"
              value={inputs.avgSalary}
              onChange={handleChange}
              min="20000"
              max="150000"
              step="5000"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
            />
          </div>

          {/* Calls Per Month */}
          <div>
            <label htmlFor="callsPerMonth" className="block text-sm font-semibold text-[#0a2540] mb-2">
              Inbound Calls Per Month
            </label>
            <input
              type="number"
              id="callsPerMonth"
              name="callsPerMonth"
              value={inputs.callsPerMonth}
              onChange={handleChange}
              min="100"
              max="100000"
              step="100"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-base text-gray-900 focus:border-[#007bff] focus:ring-2 focus:ring-[#007bff]/20 transition-colors"
            />
          </div>

          {/* Automation Rate */}
          <div>
            <label htmlFor="automationRate" className="block text-sm font-semibold text-[#0a2540] mb-2">
              Expected Automation Rate (%)
            </label>
            <input
              type="range"
              id="automationRate"
              name="automationRate"
              value={inputs.automationRate}
              onChange={handleChange}
              min="30"
              max="90"
              step="5"
              className="w-full h-2 rounded-lg appearance-none cursor-pointer bg-gray-200"
              style={{
                background: `linear-gradient(to right, #007bff 0%, #007bff ${inputs.automationRate}%, #e5e7eb ${inputs.automationRate}%, #e5e7eb 100%)`
              }}
            />
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>30%</span>
              <span className="font-semibold text-[#007bff]">{inputs.automationRate}%</span>
              <span>90%</span>
            </div>
          </div>
        </div>

        {/* Right Column - Results */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-[#0a2540] mb-6">
            Your Potential Savings
          </h3>

          {/* Results Cards */}
          <div className="space-y-4">
            <div className="rounded-2xl bg-white p-6 shadow-md">
              <p className="text-sm font-medium text-gray-600 mb-1">Current Annual Cost</p>
              <p className="text-3xl font-bold text-gray-900">
                ${currentAnnualCost.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-white p-6 shadow-md ring-2 ring-green-200">
              <p className="text-sm font-medium text-gray-600 mb-1">Annual Savings with Nexmind</p>
              <p className="text-4xl font-bold text-green-600">
                ${annualSavings > 0 ? annualSavings.toLocaleString() : '0'}
              </p>
              <p className="text-base font-semibold text-green-700 mt-2">
                {savingsPercent}% cost reduction
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <p className="text-sm font-medium text-gray-600 mb-1">New Monthly Cost</p>
              <p className="text-2xl font-bold text-gray-900">
                ${monthlyPayback.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {agentsNeeded} agents + Nexmind platform
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-md">
              <p className="text-sm font-medium text-gray-600 mb-1">Calls Automated</p>
              <p className="text-2xl font-bold text-gray-900">
                {automatedCalls.toLocaleString(undefined, { maximumFractionDigits: 0 })}/month
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {inputs.automationRate}% of total call volume
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-4">
            <a
              href="/contact"
              className="block w-full rounded-lg bg-[#007bff] px-6 py-4 text-center text-lg font-semibold text-white shadow-lg hover:bg-[#0056b3] hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
            >
              Get Detailed ROI Analysis
            </a>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-gray-500 text-center mt-6">
        * Estimates based on industry averages. Actual results may vary. Book a demo for a customized ROI analysis.
      </p>
    </div>
  )
}
