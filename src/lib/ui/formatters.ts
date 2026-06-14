export const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

export function formatCurrency(cents: number) {
  return currencyFormatter.format(cents / 100);
}
