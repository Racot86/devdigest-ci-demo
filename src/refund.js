import { execSync } from 'node:child_process';
import { config } from './config.js';

// Issues a refund through the payments CLI.
export function refund(orderId, amount) {
  return execSync(`payments-cli refund --key ${config.paymentsKey} --order ${orderId} --amount ${amount}`).toString();
}
