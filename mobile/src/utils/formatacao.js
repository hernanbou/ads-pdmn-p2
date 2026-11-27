export function formatarNota(nota) {
  if (nota === 0 || nota === null) {
    return 'Sem nota';
  }

  return '★ ' + nota.toFixed(1).replace('.', ',');
}