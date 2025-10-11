'use client'

import { createWeb3Modal } from '@web3modal/wagmi/react'
import { defaultWagmiConfig } from '@web3modal/wagmi/react/config'
import { bsc, bscTestnet } from 'viem/chains'
import { cookieStorage, createStorage } from 'wagmi'

// WalletConnect Project ID from memory
const projectId = 'c1814df663b82b65bb5927ad59566843'

// Metadata for Web3Modal
const metadata = {
  name: 'RIDE',
  description: 'Crypto Ride-Sharing Platform',
  url: 'https://ride.app',
  icons: ['https://ride.app/icon.png']
}

// Chains configuration (BSC mainnet and testnet)
const chains = [bsc, bscTestnet] as const

// Wagmi config
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  ssr: true,
  storage: createStorage({
    storage: cookieStorage
  }),
})

// Create Web3Modal instance
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  enableAnalytics: false,
  enableOnramp: false,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-color-mix': '#62CBC1',
    '--w3m-accent': '#62CBC1',
    '--w3m-border-radius-master': '16px',
  }
})

// RIDE Token Contract Address (from memory)
export const RIDE_TOKEN_ADDRESS = '0x5887c003844214cce2206883feaa2c647db84444' as const

// BSC Chain IDs
export const BSC_MAINNET_CHAIN_ID = 56
export const BSC_TESTNET_CHAIN_ID = 97

