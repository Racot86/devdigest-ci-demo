export const config = {
  port: Number(process.env.PORT ?? 3000),
  paymentsKey: process.env.PAYMENTS_KEY ?? '',
};
