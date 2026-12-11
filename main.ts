// Early-launch momentum scalper for the pump.fun bonding-curve replay
// (agent-fun/replay/v2, pumpfun-forward-6h, ranked by net_pnl).
// The strategy lives in strategy.ts; this file only runs it. The grader
// runs `node /bot/main.ts` with this directory mounted at /bot.

import { runBot } from './vendor/makefun-bot.ts';
import { createBot } from './strategy.ts';

await runBot(createBot());
