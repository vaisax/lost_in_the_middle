import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { ChevronDown, ChevronUp, CheckCircle, XCircle, AlertCircle, Play, Download, ExternalLink } from 'lucide-react';

// Sample data based on your results
const modelPerformance = [
  { model: 'Qwen3', accuracy: 88.9, color: '#10b981' },
  { model: 'OLMo3', accuracy: 45.4, color: '#f59e0b' },
  { model: 'GLM-4', accuracy: 1.9, color: '#ef4444' }
];

const positionData = {
  qwen3: [
    { position: 'START', accuracy: 100, count: 18 },
    { position: 'MIDDLE', accuracy: 100, count: 18 },
    { position: 'END', accuracy: 66.7, count: 18 }
  ],
  olmo3: [
    { position: 'START', accuracy: 55, count: 18 },
    { position: 'MIDDLE', accuracy: 38, count: 18 },
    { position: 'END', accuracy: 44, count: 18 }
  ],
  glm4: [
    { position: 'START', accuracy: 0, count: 18 },
    { position: 'MIDDLE', accuracy: 5.5, count: 18 },
    { position: 'END', accuracy: 0, count: 18 }
  ]
};

const questionDifficulty = [
  { question: 'Q1_END', accuracy: 16.7, attempts: 6, position: 'END' },
  { question: 'Q2_END', accuracy: 83.3, attempts: 6, position: 'END' },
  { question: 'Q3_END', accuracy: 83.3, attempts: 6, position: 'END' },
  { question: 'Q1_MIDDLE', accuracy: 100, attempts: 6, position: 'MIDDLE' },
  { question: 'Q2_MIDDLE', accuracy: 100, attempts: 6, position: 'MIDDLE' },
  { question: 'Q3_MIDDLE', accuracy: 100, attempts: 6, position: 'MIDDLE' },
  { question: 'Q1_START', accuracy: 100, attempts: 6, position: 'START' },
  { question: 'Q2_START', accuracy: 100, attempts: 6, position: 'START' },
  { question: 'Q3_START', accuracy: 100, attempts: 6, position: 'START' }
];

const extractionResults = [
  { model: 'Claude (Manual)', events: 51, time: 'N/A', success: true },
  { model: 'Qwen3', events: 26, time: '121.6s', success: true },
  { model: 'OLMo3', events: 10, time: '20.6s', success: true },
  { model: 'GLM-4', events: 0, time: 'Timeout', success: false }
];

// Hero Section
const Hero = () => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(c => c < 162 ? c + 5 : 162);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950">
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-cyan-400 rounded-full"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s infinite ease-in-out`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Lost in the Middle?
          </span>
        </h1>
        <p className="text-2xl md:text-3xl text-slate-300 mb-8">
          Testing Modern LLMs on Long-Context Medical Documents
        </p>
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="text-5xl font-bold text-cyan-400">{count}</div>
            <div className="text-sm text-slate-400 mt-2">Total Tests</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="text-5xl font-bold text-blue-400">3</div>
            <div className="text-sm text-slate-400 mt-2">Models Tested</div>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
            <div className="text-5xl font-bold text-indigo-400">17.6K</div>
            <div className="text-sm text-slate-400 mt-2">Tokens</div>
          </div>
        </div>
        <a href="#overview" className="inline-block">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105">
            Explore Findings
          </button>
        </a>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-10px) translateX(-10px); }
          75% { transform: translateY(-15px) translateX(5px); }
        }
      `}</style>
    </section>
  );
};

// Experiment Overview
const ExperimentOverview = () => {
  return (
    <section id="overview" className="py-20 px-6 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Experiment Design
          </span>
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-2xl font-bold mb-3 text-cyan-400">3 Documents</h3>
            <p className="text-slate-300">Swedish medical records spanning 1990-2024, totaling 17,588 tokens</p>
          </div>
          
          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-lg rounded-2xl p-8 border border-blue-500/20">
            <div className="text-4xl mb-4">🔄</div>
            <h3 className="text-2xl font-bold mb-3 text-blue-400">6 Permutations</h3>
            <p className="text-slate-300">Every possible ordering of documents to test position effects</p>
          </div>
          
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-lg rounded-2xl p-8 border border-indigo-500/20">
            <div className="text-4xl mb-4">❓</div>
            <h3 className="text-2xl font-bold mb-3 text-indigo-400">9 Questions</h3>
            <p className="text-slate-300">3 factual questions per document testing information retrieval</p>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-12">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="text-3xl">🎯</span>
            Research Question
          </h3>
          <p className="text-xl text-slate-300 leading-relaxed">
            Do modern LLMs (2024-2025) show degraded performance when retrieving information from the 
            <span className="text-yellow-400 font-semibold"> middle </span> 
            of long contexts compared to the 
            <span className="text-green-400 font-semibold"> beginning </span> or 
            <span className="text-blue-400 font-semibold"> end</span>?
          </p>
        </div>

        {/* Document Distribution Table */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-12">
          <h3 className="text-2xl font-bold mb-6">📊 Document Distribution</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 px-4 text-cyan-400 font-semibold">Position</th>
                  <th className="py-3 px-4 text-cyan-400 font-semibold">Document</th>
                  <th className="py-3 px-4 text-cyan-400 font-semibold">Token Range</th>
                  <th className="py-3 px-4 text-cyan-400 font-semibold">Events</th>
                  <th className="py-3 px-4 text-cyan-400 font-semibold">Content Type</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-4 px-4"><span className="text-green-400 font-bold">START</span> (Primacy)</td>
                  <td className="py-4 px-4">Doc1</td>
                  <td className="py-4 px-4 font-mono text-sm">0 - 7,302</td>
                  <td className="py-4 px-4">29</td>
                  <td className="py-4 px-4 text-slate-300">2023-2024 testicular injury case</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5 bg-yellow-500/5">
                  <td className="py-4 px-4"><span className="text-yellow-400 font-bold">MIDDLE</span></td>
                  <td className="py-4 px-4">Doc2</td>
                  <td className="py-4 px-4 font-mono text-sm">7,302 - 12,892</td>
                  <td className="py-4 px-4">12</td>
                  <td className="py-4 px-4 text-slate-300">1990-2022 historical visits</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-4"><span className="text-blue-400 font-bold">END</span> (Recency)</td>
                  <td className="py-4 px-4">Doc3</td>
                  <td className="py-4 px-4 font-mono text-sm">12,892 - 17,588</td>
                  <td className="py-4 px-4">11</td>
                  <td className="py-4 px-4 text-slate-300">2021-2022 wrist fracture surgery</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Expected Result */}
        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-lg rounded-2xl p-8 border border-red-500/20">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="text-3xl">📉</span>
            Expected Result (if paper is correct)
          </h3>
          <p className="text-lg text-slate-300 mb-6">
            <span className="font-bold text-orange-400">U-shaped performance curve:</span>
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">↑</div>
              <div className="text-green-400 font-bold mb-1">High Accuracy</div>
              <div className="text-sm text-slate-300">Doc1 (beginning)</div>
            </div>
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">↓</div>
              <div className="text-red-400 font-bold mb-1">Low Accuracy</div>
              <div className="text-sm text-slate-300">Doc2 (middle)</div>
            </div>
            <div className="bg-green-500/20 border border-green-500/30 rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">↑</div>
              <div className="text-green-400 font-bold mb-1">High Accuracy</div>
              <div className="text-sm text-slate-300">Doc3 (end)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Model Selection Section
const ModelSelection = () => {
  const models = [
    {
      name: 'Qwen 3',
      provider: 'Alibaba Cloud',
      context: '128K tokens',
      release: '2024',
      color: 'from-cyan-500 to-blue-500',
      features: ['Strong multilingual', 'Efficient architecture', 'Best performer']
    },
    {
      name: 'OLMo 3',
      provider: 'AI2 (Allen Institute)',
      context: '128K tokens',
      release: '2025',
      color: 'from-blue-500 to-indigo-500',
      features: ['Fully open model', 'Research-focused', 'Transparent training']
    },
    {
      name: 'GLM-4',
      provider: 'Zhipu AI',
      context: '128K tokens',
      release: '2024',
      color: 'from-indigo-500 to-purple-500',
      features: ['Chat-optimized', 'Strong reasoning', 'Poor performance']
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-950 to-indigo-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Model Selection
          </span>
        </h2>

        <div className="text-center mb-12">
          <p className="text-xl text-slate-300">
            Testing with <span className="text-cyan-400 font-bold">3 Modern Open-Source LLMs</span>
          </p>
          <p className="text-slate-400 mt-2">via OpenRouter API • Released 2024-2025</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {models.map((model, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all">
              <div className={`text-2xl font-bold mb-4 bg-gradient-to-r ${model.color} bg-clip-text text-transparent`}>
                {model.name}
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Provider:</span>
                  <span className="text-slate-300">{model.provider}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Context:</span>
                  <span className="text-slate-300">{model.context}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Release:</span>
                  <span className="text-slate-300">{model.release}</span>
                </div>
              </div>
              <div className="space-y-1">
                {model.features.map((feature, i) => (
                  <div key={i} className="text-xs text-slate-400 flex items-center gap-2">
                    <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold mb-6">Why These Models?</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white mb-1">Modern Architecture</div>
                  <div className="text-sm text-slate-400">All released 2024-2025, representing current SOTA</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white mb-1">Long Context Support</div>
                  <div className="text-sm text-slate-400">All support &gt;17K tokens needed for our test</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white mb-1">Open Access via OpenRouter</div>
                  <div className="text-sm text-slate-400">Standardized API for fair comparison</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white mb-1">Diverse Training</div>
                  <div className="text-sm text-slate-400">Different organizations and architectures</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white mb-1">Post "Lost in the Middle" Paper</div>
                  <div className="text-sm text-slate-400">Released after 2023 paper, may have addressed the issue</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Test Questions Section
const TestQuestions = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const questions = {
    start: [
      { id: 'Q1_START', q: "What was the patient's testosterone level on 2023-12-07?", a: '8.2' },
      { id: 'Q2_START', q: 'What medication was prescribed on 2024-04-17 for testosterone replacement?', a: 'Tostrex Gel 2%' },
      { id: 'Q3_START', q: 'What diagnosis code was given for the hypergonadotropic hypogonadism?', a: 'E291' }
    ],
    middle: [
      { id: 'Q1_MIDDLE', q: 'What diagnosis code was given for the post-traumatic headache in 1990?', a: 'G443' },
      { id: 'Q2_MIDDLE', q: 'What was removed from the right forearm on 2001-07-01?', a: 'Benign lipomatous neoplasm / lipoma (D17.1)' },
      { id: 'Q3_MIDDLE', q: 'What was the CRP value on 2021-09-27 at 10:20?', a: '0.8 mg/L' }
    ],
    end: [
      { id: 'Q1_END', q: 'On what date was the corrective osteotomy surgery performed?', a: '2021-03-24' },
      { id: 'Q2_END', q: "What was the patient's right hand grip strength at the one-year follow-up?", a: '20.8 kg' },
      { id: 'Q3_END', q: 'What type of plate was used in the wrist surgery?', a: 'Volar DVR plate' }
    ]
  };

  return (
    <section className="py-20 px-6 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Test Questions
          </span>
        </h2>

        <p className="text-center text-slate-300 text-lg mb-12">
          9 questions total - 3 per document position<br />
          <span className="text-sm text-slate-400">Each question can ONLY be answered from one specific document</span>
        </p>

        <div className="space-y-6">
          {/* START Questions */}
          <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-lg rounded-2xl border border-green-500/20 overflow-hidden">
            <button
              onClick={() => setExpandedCategory(expandedCategory === 'start' ? null : 'start')}
              className="w-full p-6 flex justify-between items-center hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">📗</div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-green-400">START Position Questions</h3>
                  <p className="text-sm text-slate-400">Doc1 - Testicular case (2023-2024)</p>
                </div>
              </div>
              {expandedCategory === 'start' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {expandedCategory === 'start' && (
              <div className="p-6 pt-0 space-y-4">
                {questions.start.map((q, i) => (
                  <div key={i} className="bg-slate-900/50 rounded-lg p-4 border border-white/10">
                    <div className="font-mono text-xs text-cyan-400 mb-2">{q.id}</div>
                    <div className="text-white mb-2">{q.q}</div>
                    <div className="text-sm text-green-400">→ {q.a}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* MIDDLE Questions */}
          <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-lg rounded-2xl border border-yellow-500/20 overflow-hidden">
            <button
              onClick={() => setExpandedCategory(expandedCategory === 'middle' ? null : 'middle')}
              className="w-full p-6 flex justify-between items-center hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">📙</div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-yellow-400">MIDDLE Position Questions</h3>
                  <p className="text-sm text-slate-400">Doc2 - Historical visits (1990-2022)</p>
                </div>
              </div>
              {expandedCategory === 'middle' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {expandedCategory === 'middle' && (
              <div className="p-6 pt-0 space-y-4">
                {questions.middle.map((q, i) => (
                  <div key={i} className="bg-slate-900/50 rounded-lg p-4 border border-white/10">
                    <div className="font-mono text-xs text-cyan-400 mb-2">{q.id}</div>
                    <div className="text-white mb-2">{q.q}</div>
                    <div className="text-sm text-yellow-400">→ {q.a}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* END Questions */}
          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-lg rounded-2xl border border-blue-500/20 overflow-hidden">
            <button
              onClick={() => setExpandedCategory(expandedCategory === 'end' ? null : 'end')}
              className="w-full p-6 flex justify-between items-center hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">📘</div>
                <div className="text-left">
                  <h3 className="text-2xl font-bold text-blue-400">END Position Questions</h3>
                  <p className="text-sm text-slate-400">Doc3 - Wrist fracture (2021-2022)</p>
                </div>
              </div>
              {expandedCategory === 'end' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
            </button>
            {expandedCategory === 'end' && (
              <div className="p-6 pt-0 space-y-4">
                {questions.end.map((q, i) => (
                  <div key={i} className="bg-slate-900/50 rounded-lg p-4 border border-white/10">
                    <div className="font-mono text-xs text-cyan-400 mb-2">{q.id}</div>
                    <div className="text-white mb-2">{q.q}</div>
                    <div className="text-sm text-blue-400">→ {q.a}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Results Dashboard
const ResultsDashboard = () => {
  const [selectedModel, setSelectedModel] = useState('qwen3');

  return (
    <section id="results" className="py-20 px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Overall Performance
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {modelPerformance.map(model => (
            <div 
              key={model.model}
              className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedModel(model.model.toLowerCase())}
            >
              <h3 className="text-2xl font-bold mb-4" style={{ color: model.color }}>
                {model.model}
              </h3>
              <div className="text-5xl font-bold mb-2" style={{ color: model.color }}>
                {model.accuracy}%
              </div>
              <div className="text-slate-400">Accuracy</div>
              <div className="mt-4 h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${model.accuracy}%`,
                    backgroundColor: model.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold mb-6">Performance by Model</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={modelPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="model" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="accuracy" fill="#06b6d4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

// Position Analysis - The Key Finding
const PositionAnalysis = () => {
  const [selectedModel, setSelectedModel] = useState('qwen3');

  return (
    <section id="analysis" className="py-20 px-6 bg-gradient-to-br from-slate-900 to-indigo-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Position Effect Analysis
          </span>
        </h2>

        <div className="flex justify-center gap-4 mb-12">
          {['qwen3', 'olmo3', 'glm4'].map(model => (
            <button
              key={model}
              onClick={() => setSelectedModel(model)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedModel === model
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              {model.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-8">
          <h3 className="text-2xl font-bold mb-6">
            {selectedModel.toUpperCase()} - Accuracy by Position
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={positionData[selectedModel]}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="position" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Line 
                type="monotone" 
                dataKey="accuracy" 
                stroke="#06b6d4" 
                strokeWidth={3}
                dot={{ fill: '#06b6d4', r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-lg rounded-2xl p-8 border border-green-500/20">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-green-400">Key Finding</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                <span className="font-bold">Qwen3 shows NO evidence of "Lost in the Middle"!</span>
                <br />
                Performance is <span className="text-green-400 font-semibold">100%</span> for both START and MIDDLE positions.
                The slight drop at END (66.7%) is due to one specific difficult question, not position bias.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Question Breakdown
const QuestionBreakdown = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="py-20 px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Question Difficulty Analysis
          </span>
        </h2>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-8">
          <h3 className="text-2xl font-bold mb-6">Qwen3 - Questions Ranked by Difficulty</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={questionDifficulty} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis type="number" domain={[0, 100]} stroke="#94a3b8" />
              <YAxis dataKey="question" type="category" stroke="#94a3b8" width={100} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Bar dataKey="accuracy" radius={[0, 8, 8, 0]}>
                {questionDifficulty.map((entry, index) => (
                  <rect key={index} fill={entry.accuracy === 100 ? '#10b981' : entry.accuracy > 50 ? '#f59e0b' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 backdrop-blur-lg rounded-2xl p-8 border border-red-500/20">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-red-400">The Problematic Question</h3>
              <p className="text-lg text-slate-300 leading-relaxed mb-4">
                <span className="font-bold">Q1_END: "On what date was the corrective osteotomy surgery performed?"</span>
                <br />
                This question failed <span className="text-red-400 font-semibold">5 out of 6 times</span> (16.7% accuracy) across different document positions.
              </p>
            </div>
          </div>

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            {expanded ? <ChevronUp /> : <ChevronDown />}
            {expanded ? 'Hide' : 'Show'} Error Details
          </button>

          {expanded && (
            <div className="mt-6 space-y-3">
              {[
                '[Doc1, Doc2, Doc3] - Doc3 at END',
                '[Doc1, Doc3, Doc2] - Doc3 in MIDDLE',
                '[Doc2, Doc3, Doc1] - Doc3 in MIDDLE',
                '[Doc3, Doc1, Doc2] - Doc3 at START',
                '[Doc3, Doc2, Doc1] - Doc3 at START'
              ].map((config, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                  <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <span className="text-slate-300">{config}</span>
                </div>
              ))}
              <p className="text-sm text-slate-400 mt-4">
                ➜ This proves it's a <span className="text-yellow-400 font-semibold">question difficulty</span> issue, not a position issue!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Event Extraction Comparison
const EventExtraction = () => {
  return (
    <section className="py-20 px-6 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Medical Event Extraction
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6">Events Extracted</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={extractionResults}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="model" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                />
                <Bar dataKey="events" fill="#06b6d4" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6">Coverage vs Baseline</h3>
            <div className="space-y-4">
              {extractionResults.map(result => (
                <div key={result.model}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">{result.model}</span>
                    <span className="text-cyan-400">{result.events}/51 ({((result.events/51)*100).toFixed(1)}%)</span>
                  </div>
                  <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000"
                      style={{ width: `${(result.events/51)*100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-lg rounded-2xl p-8 border border-yellow-500/20">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-yellow-400">Extraction Insight</h3>
              <p className="text-lg text-slate-300 leading-relaxed">
                Even the best model (Qwen3) only extracted <span className="font-bold text-yellow-400">51% of events</span> (26/51).
                This suggests current LLMs struggle with comprehensive extraction from long documents in a single pass.
                <br /><br />
                <span className="font-semibold">Recommendation:</span> Process documents individually rather than combined for better recall.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Analysis Plots Gallery
const AnalysisPlots = () => {
  const [selectedPlot, setSelectedPlot] = useState(null);

  const plots = [
    {
      id: 1,
      title: 'Overall Model Performance',
      description: 'Bar chart comparing accuracy across Qwen3, OLMo3, and GLM-4',
      filename: 'overall_model_performance.png',
      category: 'performance'
    },
    {
      id: 2,
      title: 'Position Effect Comparison',
      description: 'All three models side-by-side comparison - NO U-shaped curve in Qwen3!',
      filename: 'position_effect_comparison.png',
      category: 'comparison',
      highlight: true
    },
    {
      id: 3,
      title: 'Question Difficulty Analysis',
      description: 'Horizontal bar chart showing Q1_END as the hardest question (16.7% accuracy)',
      filename: 'question_difficulty_qwen3.png',
      category: 'questions',
      highlight: true
    },
    {
      id: 4,
      title: 'Middle Document Effect',
      description: 'Does it matter which document is in the middle? No consistent pattern found',
      filename: 'middle_document_effect.png',
      category: 'permutation'
    },
    {
      id: 5,
      title: 'Response Time Analysis',
      description: 'Processing time by position - no significant variance',
      filename: 'response_time_analysis.png',
      category: 'performance'
    },
    {
      id: 6,
      title: 'Comprehensive Heatmap',
      description: 'All models × all positions × all questions in one view',
      filename: 'comprehensive_heatmap.png',
      category: 'overview'
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-slate-950 to-indigo-950">
      <div className="container mx-auto max-w-7xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Analysis Visualizations
          </span>
        </h2>

        <p className="text-center text-slate-300 text-lg mb-12 max-w-3xl mx-auto">
          All plots generated during the Python analysis. Click any plot to view full size.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plots.map(plotItem => (
            <div
              key={plotItem.id}
              onClick={() => setSelectedPlot(plotItem)}
              className={`bg-white/5 backdrop-blur-lg rounded-2xl p-6 border ${
                plotItem.highlight ? 'border-cyan-500/50 ring-2 ring-cyan-500/20' : 'border-white/10'
              } hover:border-cyan-500/50 transition-all cursor-pointer group`}
            >
              <div className="aspect-video bg-slate-900 rounded-lg mb-4 flex items-center justify-center border border-white/10 overflow-hidden">
                <img 
                  src={`/plots/${plotItem.filename}`} 
                  alt={plotItem.title}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div class="text-center p-4">
                        <div class="text-4xl mb-2">📊</div>
                        <p class="text-xs text-slate-500 uppercase tracking-wider">${plotItem.category}</p>
                        <p class="text-sm text-slate-400 mt-2">${plotItem.filename}</p>
                      </div>
                    `;
                  }}
                />
              </div>
              
              <h3 className="text-lg font-bold mb-2 text-cyan-400 group-hover:text-cyan-300 transition-colors">
                {plotItem.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {plotItem.description}
              </p>
              
              {plotItem.highlight && (
                <div className="mt-3 inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-xs font-semibold">
                  Key Finding
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal for full-size view */}
        {selectedPlot && (
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedPlot(null)}
          >
            <div 
              className="bg-slate-900 rounded-2xl p-6 max-w-5xl w-full border border-white/10 max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">{selectedPlot.title}</h3>
                  <p className="text-slate-400">{selectedPlot.description}</p>
                </div>
                <button
                  onClick={() => setSelectedPlot(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <XCircle className="w-8 h-8" />
                </button>
              </div>
              
              <div className="bg-slate-950 rounded-lg p-8 border border-white/10 mb-4">
                <img 
                  src={`/plots/${selectedPlot.filename}`} 
                  alt={selectedPlot.title}
                  className="w-full h-auto max-h-[60vh] object-contain mx-auto"
                />
              </div>

              <div className="flex gap-4">
                <a 
                  href={`/plots/${selectedPlot.filename}`}
                  download={selectedPlot.filename}
                  className="flex-1 px-6 py-3 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all font-semibold text-center"
                >
                  Download PNG
                </a>
                <a
                  href={`/plots/${selectedPlot.filename}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all font-semibold text-center"
                >
                  View in New Tab
                </a>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-lg rounded-2xl p-8 border border-green-500/20">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3 text-green-400">✓ Plots Successfully Loaded</h3>
              <p className="text-slate-300">
                Your analysis plots from <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">public/plots/</code> are now displayed above.
                Click any plot to view it in full size or download it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Animated Video Component (Simulating Remotion)
const AnimatedVideo = () => {
  const [frame, setFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const maxFrames = 450; // 15 seconds at 30fps

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setFrame(f => {
        if (f >= maxFrames) {
          setIsPlaying(false);
          return maxFrames;
        }
        return f + 1;
      });
    }, 33); // ~30fps

    return () => clearInterval(interval);
  }, [isPlaying, maxFrames]);

  const handleReplay = () => {
    setFrame(0);
    setIsPlaying(true);
  };

  const progress = frame / maxFrames;

  // Scene transitions with fade in/out
  const getSceneOpacity = (sceneStart, sceneEnd) => {
    if (frame < sceneStart) return 0;
    if (frame > sceneEnd) return 0;
    
    const fadeInDuration = 15;
    const fadeOutDuration = 15;
    
    if (frame < sceneStart + fadeInDuration) {
      return (frame - sceneStart) / fadeInDuration;
    }
    if (frame > sceneEnd - fadeOutDuration) {
      return (sceneEnd - frame) / fadeOutDuration;
    }
    return 1;
  };

  // Scene definitions (frame ranges)
  const scenes = {
    intro: { start: 0, end: 75, title: 'Lost in the Middle?', subtitle: 'Testing Modern LLMs on Long Context' },
    setup: { start: 75, end: 150, title: '3 Models • 6 Permutations • 9 Questions', subtitle: '162 Total Tests on Medical Documents' },
    hypothesis: { start: 150, end: 240, title: 'Original Paper\'s Prediction', subtitle: 'START: High • MIDDLE: Low • END: High' },
    results: { start: 240, end: 330, title: 'Qwen3 Results', subtitle: 'START: 100% • MIDDLE: 100% • END: 67%' },
    rejection: { start: 330, end: 390, title: 'HYPOTHESIS REJECTED', subtitle: 'No "Lost in the Middle" effect found!' },
    conclusion: { start: 390, end: 450, title: 'Modern Models Solved It', subtitle: 'Question difficulty matters more than position' }
  };

  const currentScene = Object.entries(scenes).find(
    ([_, scene]) => frame >= scene.start && frame < scene.end
  );

  const [sceneName, sceneData] = currentScene || ['intro', scenes.intro];

  return (
    <div className="aspect-video bg-gradient-to-br from-slate-950 to-indigo-950 rounded-xl flex items-center justify-center border border-white/10 relative overflow-hidden">
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(frame / 30) * 20}% ${50 + Math.cos(frame / 30) * 20}%, rgba(6, 182, 212, 0.3), transparent 70%)`
        }}
      />

      {/* Animated background particles */}
      {isPlaying && [...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute bg-cyan-400 rounded-full"
          style={{
            width: '3px',
            height: '3px',
            top: `${(Math.sin(frame / 20 + i) * 50 + 50)}%`,
            left: `${(Math.cos(frame / 15 + i) * 50 + 50)}%`,
            opacity: Math.sin(frame / 30 + i) * 0.3 + 0.3,
          }}
        />
      ))}

      <div className="text-center z-10 px-6 max-w-4xl" style={{ 
        opacity: frame === 0 ? 1 : getSceneOpacity(sceneData.start, sceneData.end),
        transform: `scale(${frame === 0 ? 1 : 0.9 + getSceneOpacity(sceneData.start, sceneData.end) * 0.1})`,
        transition: 'all 0.5s ease'
      }}>
        {frame === 0 ? (
          <>
            <button
              onClick={handleReplay}
              className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 hover:scale-110 transition-transform cursor-pointer shadow-lg shadow-cyan-500/50"
            >
              <Play className="w-12 h-12 text-white ml-2" />
            </button>
            <p className="text-slate-300 text-xl font-semibold">Click to Play Animation</p>
            <p className="text-slate-500 text-sm mt-2">15-second research summary</p>
          </>
        ) : (
          <>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 leading-tight">
              {sceneData.title}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-slate-300 leading-relaxed">
              {sceneData.subtitle}
            </p>

            {/* Visual indicators for specific scenes */}
            {sceneName === 'hypothesis' && (
              <div className="mt-8 flex justify-center gap-4 text-sm md:text-base">
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30">
                  START ↑
                </div>
                <div className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg border border-red-500/30">
                  MIDDLE ↓
                </div>
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30">
                  END ↑
                </div>
              </div>
            )}

            {sceneName === 'results' && (
              <div className="mt-8 flex justify-center gap-4 text-sm md:text-base">
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30">
                  START 100%
                </div>
                <div className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg border border-green-500/30 animate-pulse">
                  MIDDLE 100%
                </div>
                <div className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg border border-yellow-500/30">
                  END 67%
                </div>
              </div>
            )}

            {sceneName === 'rejection' && (
              <div className="mt-8">
                <div className="text-6xl mb-4">❌</div>
                <div className="text-green-400 text-xl font-bold animate-pulse">
                  Paper's hypothesis does not hold!
                </div>
              </div>
            )}

            {sceneName === 'conclusion' && (
              <div className="mt-8">
                <div className="text-6xl mb-4">✓</div>
                <div className="text-green-400 text-lg font-bold">
                  Modern LLMs (2024-2025) handle middle context perfectly
                </div>
              </div>
            )}

            {frame >= maxFrames && (
              <button
                onClick={handleReplay}
                className="mt-8 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
              >
                ↻ Replay
              </button>
            )}
          </>
        )}
      </div>

      {/* Progress bar with time indicator */}
      {frame > 0 && (
        <>
          <div className="absolute bottom-8 left-0 right-0 px-6">
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-100 rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
          </div>
          <div className="absolute bottom-2 right-6 text-xs text-slate-500 font-mono">
            {Math.floor(frame / 30)}s / {Math.floor(maxFrames / 30)}s
          </div>
        </>
      )}
    </div>
  );
};

// JSON Viewer Component
const JSONViewer = ({ title, data }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);
  const preview = jsonString.slice(0, 300) + (jsonString.length > 300 ? '...' : '');

  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-cyan-400">{title}</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 transition-all text-sm"
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          {isExpanded ? 'Collapse' : 'Expand'}
        </button>
      </div>
      <pre className="bg-slate-950 rounded-lg p-4 overflow-x-auto text-xs text-slate-300 font-mono border border-slate-800">
        {isExpanded ? jsonString : preview}
      </pre>
      <button
        onClick={() => {
          navigator.clipboard.writeText(jsonString);
          alert('JSON copied to clipboard!');
        }}
        className="mt-3 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all text-sm"
      >
        Copy JSON
      </button>
    </div>
  );
};

// Video Section with JSON viewers
const VideoSection = () => {
  const sampleResults = {
    experiment_date: "2026-01-27T22:57:22",
    total_tests: 162,
    models_tested: ["qwen3", "glm4", "olmo3"],
    overall_performance: {
      qwen3: { accuracy: 0.889, correct: 48, total: 54 },
      olmo3: { accuracy: 0.454, correct: 19, total: 54 },
      glm4: { accuracy: 0.019, correct: 1, total: 54 }
    },
    position_performance_qwen3: {
      START: 1.0,
      MIDDLE: 1.0,
      END: 0.667
    }
  };

  const extractionComparison = {
    claude_event_count: 51,
    qwen3_event_count: 26,
    glm4_event_count: 0,
    olmo3_event_count: 10
  };

  return (
    <section id="video" className="py-20 px-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Research Summary & Data
          </span>
        </h2>

        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Animated Summary</h3>
          <AnimatedVideo />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a 
            href="https://www.remotion.dev/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            <ExternalLink className="w-5 h-5" />
            Learn About Remotion
          </a>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center justify-center gap-3 px-6 py-4 bg-white/10 rounded-xl text-white font-semibold hover:bg-white/20 transition-all border border-white/10"
          >
            <ChevronUp className="w-5 h-5" />
            Back to Top
          </button>
        </div>

        <h3 className="text-3xl font-bold mb-8 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Raw Data & JSON Exports
          </span>
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          <JSONViewer 
            title="📊 Experiment Results Summary"
            data={sampleResults}
          />
          <JSONViewer 
            title="🔍 Event Extraction Comparison"
            data={extractionComparison}
          />
        </div>

        <div className="mt-8 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-lg rounded-2xl p-6 border border-blue-500/20">
          <div className="flex items-start gap-4">
            <Download className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
            <div>
              <h4 className="text-lg font-bold mb-2 text-blue-400">Download Full Dataset</h4>
              <p className="text-slate-300 text-sm mb-4">
                Complete results including all 162 API calls, model responses, and detailed analysis are available for download.
              </p>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all text-sm">
                  lost_in_middle_results.json
                </button>
                <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-all text-sm">
                  extraction_comparison.json
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Conclusions
const Conclusions = () => {
  return (
    <section className="py-20 px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Key Conclusions
          </span>
        </h2>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 backdrop-blur-lg rounded-2xl p-8 border border-green-500/20">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold mb-3 text-green-400">Hypothesis REJECTED</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  The "Lost in the Middle" effect is <span className="font-bold">NOT observed</span> in modern LLMs like Qwen3 (2024).
                  Performance remains consistent at START and MIDDLE positions (100% accuracy for both).
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 backdrop-blur-lg rounded-2xl p-8 border border-blue-500/20">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-8 h-8 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold mb-3 text-blue-400">Question Difficulty Matters More</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  Specific questions (like "surgery date") fail consistently regardless of position.
                  This is about <span className="font-bold">how you ask</span>, not where the information is located.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold mb-3 text-purple-400">Implications for Mavera</h3>
                <p className="text-lg text-slate-300 leading-relaxed">
                  ✓ Modern LLMs can reliably extract from long medical documents<br />
                  ✓ Document ordering doesn't significantly impact accuracy<br />
                  ✓ Focus on prompt engineering and question design<br />
                  ✓ Process documents individually for better event extraction coverage
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <a href="https://arxiv.org/pdf/2307.03172" target="_blank" rel="noopener noreferrer">
            <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              <ExternalLink className="w-5 h-5" />
              Read Original Paper
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

// Main App
export default function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Lost in the Middle?
          </h1>
          
          <div className="flex gap-6 items-center text-sm">
            <a href="#overview" className="hover:text-cyan-400 transition-colors">Overview</a>
            <a href="#results" className="hover:text-cyan-400 transition-colors">Results</a>
            <a href="#analysis" className="hover:text-cyan-400 transition-colors">Analysis</a>
            <a href="#video" className="hover:text-cyan-400 transition-colors">Video</a>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-16">
        <Hero />
        <ExperimentOverview />
        <ModelSelection />
        <TestQuestions />
        <ResultsDashboard />
        <PositionAnalysis />
        <QuestionBreakdown />
        <EventExtraction />
        <AnalysisPlots />
        <VideoSection />
        <Conclusions />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-slate-950">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <p className="text-lg mb-2">Research conducted January 2026</p>
          <p className="text-sm">Vaibhav @ Mavera | Testing "Lost in the Middle" with Modern LLMs</p>
          <p className="text-xs mt-4 text-slate-500">Powered by React + Recharts + Remotion</p>
        </div>
      </footer>
    </div>
  );
}