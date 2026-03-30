'use client';

import { useState } from 'react';

export default function FoodWastePage() {
  const [context, setContext] = useState('');
  const [setting, setSetting] = useState('Restaurant / Food Service');
  const [goal, setGoal] = useState('Reduce waste by 50%');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!context.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{
            role: 'user',
            content: `You are an expert in food waste reduction and circular economy. Generate a comprehensive food waste reduction plan and circular economy guide.

**Organization / Context:** ${context}
**Setting:** ${setting}
**Goal:** ${goal}

Generate a detailed plan including:
1. Food waste audit framework and baseline measurement
2. Waste stream analysis by category (pre-consumer, post-consumer, packaging)
3. Source reduction strategies (menu engineering, portion control, inventory management)
4. Food donation and surplus redistribution programs
5. Composting and organic waste diversion strategies
6. Circular economy integration: upcycling, value-added products, animal feed
7. Anaerobic digestion and bioenergy potential
8. Supply chain waste reduction (farm-to-fork approach)
9. Staff training and culture-building programs
10. Technology solutions: tracking apps, smart inventory, waste monitoring
11. Cost-benefit analysis and ROI calculation
12. Regulatory compliance (FDA, state/local waste laws)
13. Key performance indicators and reduction targets
14. Implementation timeline by phase

Format in clean markdown with tables, checklists, and structured sections.`
          }],
          max_tokens: 2500,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || 'No output generated.');
    } catch {
      setOutput('Error generating plan. Please try again.');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-green-400 mb-2">
            ♻️ AI Food Waste Reduction & Circular Economy Guide
          </h1>
          <p className="text-gray-400 text-sm">
            Generate comprehensive food waste reduction plans and circular economy strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-200">Operation Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Organization / Context</label>
              <textarea
                value={context}
                onChange={e => setContext(e.target.value)}
                placeholder="e.g., A mid-sized hospital in California serving 500 meals/day..."
                rows={3}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-green-500 resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Setting</label>
                <select
                  value={setting}
                  onChange={e => setSetting(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-green-500"
                >
                  <option>Restaurant / Food Service</option>
                  <option>Hospital / Healthcare</option>
                  <option>School / University Dining</option>
                  <option>Hotel / Hospitality</option>
                  <option>Grocery / Retail</option>
                  <option>Food Manufacturing</option>
                  <option>City / Municipal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Goal</label>
                <select
                  value={goal}
                  onChange={e => setGoal(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-green-500"
                >
                  <option>Reduce waste by 25%</option>
                  <option>Reduce waste by 50%</option>
                  <option>Achieve zero food waste</option>
                  <option>Establish composting program</option>
                  <option>Build circular economy model</option>
                </select>
              </div>
            </div>

            <button
              onClick={generate}
              disabled={loading || !context.trim()}
              className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                loading || !context.trim()
                  ? 'bg-green-800/40 text-green-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-500 text-white'
              }`}
            >
              {loading ? '⏳ Generating Plan...' : '♻️ Generate Reduction Plan'}
            </button>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-200">Circular Economy Plan</h2>
              {output && (
                <button
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="text-xs text-green-400 hover:text-green-300"
                >
                  📋 Copy
                </button>
              )}
            </div>
            <div className="bg-gray-900 rounded-lg p-4 min-h-80 max-h-[600px] overflow-y-auto">
              {output ? (
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {output}
                </pre>
              ) : (
                <div className="text-gray-500 text-sm flex items-center justify-center h-40">
                  Your circular economy plan will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
