# Architecture

Modular TypeScript monolith with PostgreSQL as the source of truth. Planned services: Discord, Minecraft, exchange, verification, liquidity, payout, administration and audit. Litecoin and Solana adapters isolate chain-specific operations. Phase 1 provides only read-only adapter contracts. Future payout states: queued, prepared, broadcasting, confirming, confirmed, uncertain, manual review. Uncertain broadcasts must be reconciled before retry. Production payouts are not implemented.
