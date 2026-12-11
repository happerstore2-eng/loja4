import { ENABLED, SANDBOX, send } from './lib.mjs';
export default function handler(req, res) { send(res, 200, { enabled: ENABLED, sandbox: SANDBOX }); }
