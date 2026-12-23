// MarginShield centralized configuration (non-custodial, MIT-licensed public infrastructure)
export const MARGINSHIELD_CONFIG = {
  brand: "MarginShield",
  taglineEn: "Zero-custody, MIT-licensed emergency safety infrastructure that prevents avoidable liquidations and stranded cross-chain funds.",
  taglineJp: "非カストディアル・MITライセンスの緊急安全インフラ。防げたはずの強制ロスカットとクロスチェーン資金滞留をゼロへ。",
  lifiQuoteEndpoint: "https://li.quest/v1/quote",
  feeRate: 0.003, // 0.30% (30 bps) transparent LI.FI distributionFees
  feeBps: 30,
  feeReceivers: {
    evm: "0xa22BbF67c85264e2606E133315858f9567DEfF8D",
    sol: "27f9r4obVczWnFMiUxq34jMN5eve5CuNTWYhY7EyCQsR"
  },
  QF_ROUND_URL: "",
  QF_ROUND_LABEL: "Active Quadratic Funding Round — $1 support gets matched by ecosystem pools",
  donationDisclaimer:
    "Voluntary, non-refundable donation for MIT open-source maintenance. No equity, no token, no SLA, no warranty, and no obligation of future work.",
  donationWallets: [
    { symbol: "SUI", label: "SUI", address: "0x711ec17bc04d82d6b9da72922647c71772973de42a84c9c89ebf6f08fa582557" },
    { symbol: "EVM", label: "ETH / EVM", address: "0xa22BbF67c85264e2606E133315858f9567DEfF8D" },
    { symbol: "SOL", label: "SOL", address: "27f9r4obVczWnFMiUxq34jMN5eve5CuNTWYhY7EyCQsR" },
    { symbol: "TON", label: "TON", address: "UQBimKw2uQPOZYXFYHNL6pcT3NwtUiBKrsQCPayIhPoArNlV" },
    { symbol: "BTC", label: "BTC", address: "bc1qundf3kjswctgmhz9k2tdggmu4xgx60hsjrxap4" },
    { symbol: "USDT_TRC20", label: "USDT (TRC-20)", address: "TQTtLjSknfuu9Esd2bzYTgXMkNJH8FKWdg" },
    { symbol: "APT", label: "APT", address: "0x8153e3b24171a17a8dce96b11e11d95328cc4ec193595b3865f31cc91b93422c" },
    { symbol: "ATOM", label: "ATOM", address: "cosmos156ga4ygep3tsle8kd3rezk7r8r0uzpma3tpt3u" },
    { symbol: "NEAR", label: "NEAR", address: "099388ec47e5c114dc1d8203e7edf5de59db2d2aa3a3ad6514bac06574e33b7e" },
    { symbol: "LTC", label: "LTC", address: "ltc1q36gg8k4t2arwpz307p4pkqhkdnudgfw6hlkfru" }
  ],
  sourceChains: [
    {
      id: 42161,
      key: "arb",
      name: "Arbitrum",
      type: "EVM",
      tokens: [
        { symbol: "USDC", address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
        { symbol: "USDT", address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", decimals: 6 }
      ]
    },
    {
      id: 8453,
      key: "bas",
      name: "Base",
      type: "EVM",
      tokens: [
        { symbol: "USDC", address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", decimals: 6 }
      ]
    },
    {
      id: 10,
      key: "opt",
      name: "OP Mainnet",
      type: "EVM",
      tokens: [
        { symbol: "USDC", address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
        { symbol: "USDT", address: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", decimals: 6 }
      ]
    },
    {
      id: 1,
      key: "eth",
      name: "Ethereum",
      type: "EVM",
      tokens: [
        { symbol: "USDC", address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", decimals: 6 },
        { symbol: "USDT", address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", decimals: 6 }
      ]
    },
    {
      id: 1151111081099710,
      key: "sol",
      name: "Solana",
      type: "SVM",
      tokens: [
        { symbol: "USDC", address: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", decimals: 6 },
        { symbol: "SOL", address: "11111111111111111111111111111111", decimals: 9 }
      ]
    }
  ],
  destinations: [
    {
      id: "hyperevm-usdc",
      venue: "HyperEVM (Fast Intents ~11s)",
      chainId: 999,
      chainName: "HyperEVM",
      tokenSymbol: "USDC",
      tokenAddress: "0xb88339CB7199b77E23DB6E890353E22632Ba630f",
      decimals: 6
    },
    {
      id: "hyperliquid-perps",
      venue: "Hyperliquid Perps Margin (Direct USDC)",
      chainId: 1337,
      chainName: "Hyperliquid",
      tokenSymbol: "USDC",
      tokenAddress: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      decimals: 6
    },
    {
      id: "arbitrum-hl-bridge",
      venue: "Arbitrum USDC (Hyperliquid Standard Deposit)",
      chainId: 42161,
      chainName: "Arbitrum",
      tokenSymbol: "USDC",
      tokenAddress: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
      decimals: 6
    },
    {
      id: "solana-drift-jup",
      venue: "Solana USDC (Drift / Jupiter Perps)",
      chainId: 1151111081099710,
      chainName: "Solana",
      tokenSymbol: "USDC",
      tokenAddress: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
      decimals: 6
    }
  ]
};

// Fee recipients are pinned: frozen at load, never read from URL, cookies or storage.
Object.freeze(MARGINSHIELD_CONFIG.feeReceivers);
Object.freeze(MARGINSHIELD_CONFIG);
