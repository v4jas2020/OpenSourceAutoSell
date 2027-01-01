export type Network = 'litecoin' | 'solana';
export type Asset = {network:'litecoin';symbol:'LTC'} | {network:'solana';symbol:'SOL'|'USDT'|'USDC'};
// Contract only; no signing or broadcasting implemented in Phase 1.
export interface ReadOnlyAdapter { validateAddress(address:string):Promise<boolean>; balance(asset:Asset):Promise<bigint>; }
