export function logStep(message: string): void {
  console.log(`[${new Date().toISOString()}] [PLAYWRIGHT] ${message}`);
}
