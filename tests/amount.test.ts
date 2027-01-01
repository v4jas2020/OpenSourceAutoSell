import {describe,it,expect} from 'vitest';
import {parseGameAmount} from '../src/exchange/amount.js';
describe('game amounts',()=>{it('parses exact units',()=>{expect(parseGameAmount('2.5b')).toBe(2500000000n);expect(parseGameAmount('500m')).toBe(500000000n);expect(parseGameAmount('9007199254740993')).toBe(9007199254740993n)});it('rejects invalid values',()=>{for(const v of ['0','-1','1e9','0.1','1.0000001m']) expect(()=>parseGameAmount(v)).toThrow()})});
