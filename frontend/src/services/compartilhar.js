export async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Reserva para quando o app é aberto pela rede local, sem https.
    const area = document.createElement('textarea');
    area.value = texto;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

// Abre o menu de compartilhar do celular; no computador, copia o texto.
export async function compartilhar(titulo, texto) {
  if (navigator.share) {
    try {
      await navigator.share({ title: titulo, text: texto });
      return '';
    } catch (erro) {
      if (erro.name === 'AbortError') return '';
    }
  }
  return (await copiar(texto)) ? 'Texto copiado. Cole no WhatsApp ou no e-mail.' : 'Não foi possível copiar o texto.';
}

export function baixar(nome, conteudo, tipo) {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const link = document.createElement('a');
  link.href = url;
  link.download = nome;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
