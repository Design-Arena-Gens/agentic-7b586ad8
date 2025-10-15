'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Activity, Brain, Target, Zap, BarChart3 } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

interface MarketData {
  time: string
  price: number
  volume: number
  ma20: number
  ma50: number
  rsi: number
  sentiment: number
}

interface Algorithm {
  name: string
  type: string
  signal: 'BUY' | 'SELL' | 'HOLD'
  confidence: number
  profit: number
  trades: number
  winRate: number
  icon: any
  color: string
}

export default function TradingPlatform() {
  const [marketData, setMarketData] = useState<MarketData[]>([])
  const [currentPrice, setCurrentPrice] = useState(45230.50)
  const [priceChange, setPriceChange] = useState(2.34)
  const [algorithms, setAlgorithms] = useState<Algorithm[]>([])
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Initialize market data
    const initData: MarketData[] = []
    let basePrice = 45000

    for (let i = 0; i < 50; i++) {
      basePrice += (Math.random() - 0.48) * 200
      initData.push({
        time: `${i}m`,
        price: basePrice,
        volume: Math.random() * 1000000 + 500000,
        ma20: basePrice * (1 + (Math.random() - 0.5) * 0.01),
        ma50: basePrice * (1 + (Math.random() - 0.5) * 0.02),
        rsi: Math.random() * 100,
        sentiment: Math.random() * 100
      })
    }
    setMarketData(initData)

    // Initialize algorithms
    setAlgorithms([
      {
        name: 'Momentum Strategy',
        type: 'Technical',
        signal: 'BUY',
        confidence: 87.5,
        profit: 12.4,
        trades: 1243,
        winRate: 68.2,
        icon: TrendingUp,
        color: 'text-green-400'
      },
      {
        name: 'Mean Reversion',
        type: 'Statistical',
        signal: 'SELL',
        confidence: 72.3,
        profit: 8.7,
        trades: 987,
        winRate: 64.5,
        icon: Activity,
        color: 'text-blue-400'
      },
      {
        name: 'Sentiment Analysis',
        type: 'AI/ML',
        signal: 'BUY',
        confidence: 91.2,
        profit: 15.8,
        trades: 2145,
        winRate: 71.3,
        icon: Brain,
        color: 'text-purple-400'
      },
      {
        name: 'Pattern Recognition',
        type: 'Deep Learning',
        signal: 'HOLD',
        confidence: 65.8,
        profit: 6.3,
        trades: 756,
        winRate: 58.9,
        icon: Target,
        color: 'text-yellow-400'
      },
      {
        name: 'Arbitrage Scanner',
        type: 'Quantitative',
        signal: 'BUY',
        confidence: 94.6,
        profit: 18.2,
        trades: 3421,
        winRate: 76.8,
        icon: Zap,
        color: 'text-cyan-400'
      },
      {
        name: 'Volume Profile',
        type: 'Order Flow',
        signal: 'BUY',
        confidence: 79.4,
        profit: 10.5,
        trades: 1567,
        winRate: 66.7,
        icon: BarChart3,
        color: 'text-orange-400'
      }
    ])

    // Real-time updates
    const interval = setInterval(() => {
      setMarketData(prev => {
        const latest = prev[prev.length - 1]
        const newPrice = latest.price + (Math.random() - 0.48) * 150
        const newData = {
          time: `${prev.length}m`,
          price: newPrice,
          volume: Math.random() * 1000000 + 500000,
          ma20: newPrice * (1 + (Math.random() - 0.5) * 0.01),
          ma50: newPrice * (1 + (Math.random() - 0.5) * 0.02),
          rsi: Math.random() * 100,
          sentiment: Math.random() * 100
        }
        return [...prev.slice(-49), newData]
      })

      setCurrentPrice(prev => {
        const change = (Math.random() - 0.48) * 50
        const newPrice = prev + change
        setPriceChange((change / prev) * 100)
        return newPrice
      })

      // Update algorithm signals
      setAlgorithms(prev => prev.map(algo => ({
        ...algo,
        confidence: Math.max(50, Math.min(99, algo.confidence + (Math.random() - 0.5) * 5)),
        signal: Math.random() > 0.7 ? (['BUY', 'SELL', 'HOLD'][Math.floor(Math.random() * 3)] as 'BUY' | 'SELL' | 'HOLD') : algo.signal
      })))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const consensusSignal = () => {
    if (algorithms.length === 0) return 'HOLD'

    const signals = algorithms.reduce((acc, algo) => {
      acc[algo.signal] = (acc[algo.signal] || 0) + algo.confidence
      return acc
    }, {} as Record<string, number>)

    const entries = Object.entries(signals)
    if (entries.length === 0) return 'HOLD'

    const maxSignal = entries.reduce((a, b) => a[1] > b[1] ? a : b)
    return maxSignal[0]
  }

  const avgConfidence = algorithms.length > 0 ? algorithms.reduce((sum, algo) => sum + algo.confidence, 0) / algorithms.length : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white p-6">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent mb-2">
                Elite Trading Analytics
              </h1>
              <p className="text-gray-400">Multi-Algorithm Trading Intelligence Platform</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <div className={`text-lg flex items-center justify-end gap-2 ${priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {priceChange >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
              </div>
            </div>
          </div>

          {/* Consensus Panel */}
          <div className="bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm text-gray-400 mb-1">CONSENSUS SIGNAL</h3>
                <div className="flex items-center gap-4">
                  <span className={`text-3xl font-bold ${
                    consensusSignal() === 'BUY' ? 'text-green-400' :
                    consensusSignal() === 'SELL' ? 'text-red-400' : 'text-yellow-400'
                  }`}>
                    {consensusSignal()}
                  </span>
                  <div className="text-sm text-gray-300">
                    <div>Avg Confidence: <span className="text-white font-semibold">{avgConfidence.toFixed(1)}%</span></div>
                    <div>Active Algorithms: <span className="text-white font-semibold">{algorithms.length}</span></div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{algorithms.filter(a => a.signal === 'BUY').length}</div>
                  <div className="text-xs text-gray-400">BUY</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{algorithms.filter(a => a.signal === 'HOLD').length}</div>
                  <div className="text-xs text-gray-400">HOLD</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">{algorithms.filter(a => a.signal === 'SELL').length}</div>
                  <div className="text-xs text-gray-400">SELL</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['overview', 'charts', 'algorithms'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800/50 text-gray-400 hover:bg-slate-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Main Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Price Chart */}
            <div className="xl:col-span-2 bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                Live Price Action
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={marketData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={['dataMin - 200', 'dataMax + 200']} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                    labelStyle={{ color: '#94a3b8' }}
                  />
                  <Area type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} fill="url(#colorPrice)" />
                  <Line type="monotone" dataKey="ma20" stroke="#10b981" strokeWidth={1} dot={false} />
                  <Line type="monotone" dataKey="ma50" stroke="#f59e0b" strokeWidth={1} dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Key Metrics */}
            <div className="space-y-4">
              <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">24h Volume</div>
                    <div className="text-2xl font-bold">$2.4B</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Market Cap</div>
                    <div className="text-2xl font-bold">$876.5B</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Volatility (24h)</div>
                    <div className="text-2xl font-bold text-yellow-400">3.8%</div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-4">Technical Indicators</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">RSI (14)</span>
                    <span className="font-semibold">{marketData[marketData.length - 1]?.rsi.toFixed(1) || '0'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">MACD</span>
                    <span className="font-semibold text-green-400">Bullish</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Bollinger Bands</span>
                    <span className="font-semibold text-yellow-400">Neutral</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Sentiment</span>
                    <span className="font-semibold">{marketData[marketData.length - 1]?.sentiment.toFixed(0) || '0'}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'charts' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">RSI Indicator</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={marketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="rsi" stroke="#8b5cf6" strokeWidth={2} />
                  <Line type="monotone" dataKey={() => 70} stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" />
                  <Line type="monotone" dataKey={() => 30} stroke="#10b981" strokeWidth={1} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">Volume Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Bar dataKey="volume" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">Sentiment Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={marketData}>
                  <defs>
                    <linearGradient id="colorSentiment" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="sentiment" stroke="#10b981" fill="url(#colorSentiment)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-xl font-semibold mb-4">Moving Averages</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={marketData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} name="Price" />
                  <Line type="monotone" dataKey="ma20" stroke="#10b981" strokeWidth={2} name="MA20" />
                  <Line type="monotone" dataKey="ma50" stroke="#f59e0b" strokeWidth={2} name="MA50" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'algorithms' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {algorithms.map((algo, idx) => {
              const Icon = algo.icon
              return (
                <div key={idx} className="bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/50 transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 bg-slate-800 rounded-lg ${algo.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{algo.name}</h3>
                        <p className="text-sm text-gray-400">{algo.type}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Signal</span>
                      <span className={`font-bold px-3 py-1 rounded ${
                        algo.signal === 'BUY' ? 'bg-green-500/20 text-green-400' :
                        algo.signal === 'SELL' ? 'bg-red-500/20 text-red-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {algo.signal}
                      </span>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Confidence</span>
                        <span className="font-semibold">{algo.confidence.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${algo.confidence}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700">
                      <div>
                        <div className="text-xs text-gray-400">Profit</div>
                        <div className="text-sm font-semibold text-green-400">+{algo.profit}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Trades</div>
                        <div className="text-sm font-semibold">{algo.trades}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-400">Win Rate</div>
                        <div className="text-sm font-semibold">{algo.winRate}%</div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Algorithm Performance Summary */}
        <div className="mt-6 bg-slate-900/50 border border-slate-700 rounded-xl p-6 backdrop-blur-sm">
          <h3 className="text-xl font-semibold mb-4">Algorithm Performance Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="text-sm text-gray-400 mb-1">Total Trades</div>
              <div className="text-2xl font-bold">{algorithms.reduce((sum, a) => sum + a.trades, 0).toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-1">Avg Win Rate</div>
              <div className="text-2xl font-bold text-green-400">
                {(algorithms.reduce((sum, a) => sum + a.winRate, 0) / algorithms.length).toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-1">Total Profit</div>
              <div className="text-2xl font-bold text-green-400">
                +{algorithms.reduce((sum, a) => sum + a.profit, 0).toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-400 mb-1">Algorithms Active</div>
              <div className="text-2xl font-bold text-blue-400">{algorithms.length}/6</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
