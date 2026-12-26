// Ícones próprios em traço, no mesmo peso, sem biblioteca externa.
const T = {
  orcamento: <><rect x="4" y="2.5" width="16" height="19" rx="2.5" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01" /></>,
  ferramentas: <path d="M20.5 7.2a5.2 5.2 0 0 1-7 5.6L6.8 19.500a2.100 2.100 0 0 1-3-3L10.500 9.800a5.200 5.200 0 0 1 6.300-6.700L13.700 6.200l.6 3 3 .6z" />,
  doacoes: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M5 12v7.500a1.500 1.500 0 0 0 1.500 1.500h11a1.500 1.500 0 0 0 1.500-1.500V12M12 8v13M12 8C9 8 7 7 7 5.200S9.500 2.500 12 8c2.500-5.500 5-4.600 5-2.800S15 8 12 8z" /></>,
  guia: <path d="M12 6.500C10 5 7 4.500 3 4.500v14c4 0 7 .5 9 2 2-1.500 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.500v14" />,
  seguro: <><path d="M12 2.500 4.500 5.500V11c0 5 3.200 8.700 7.500 10.500 4.300-1.800 7.500-5.500 7.500-10.500V5.500z" /><path d="m8.800 11.800 2.300 2.300 4.200-4.400" /></>,
  sustentabilidade: <path d="M4 20.500c1-5 4-8.500 9-10.500M6 17.500C3.500 12 6 5 20 4c.5 12-6 17-14 13.500z" />,
  inicio: <path d="m3.500 11 8.500-7.500 8.500 7.500M6 9v11h4.500v-6h3v6H18V9" />,
  sobre: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5.500M12 7.500h.01" /></>,
  voltar: <path d="m14.500 5-7 7 7 7" />,
  avaliar: <><path d="M4 4.500h16v12H10l-4.500 4v-4H4z" /><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01" /></>,
  mais: <path d="M12 5v14M5 12h14" />,
  fechar: <path d="m6 6 12 12M18 6 6 18" />,
  telefone: <path d="M5 3.500h4l1.500 5-2.300 1.700a12 12 0 0 0 5.600 5.600l1.700-2.300 5 1.500v4a1.500 1.500 0 0 1-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5A1.500 1.500 0 0 1 5 3.500z" />,
};

export default function Icone({ nome, tamanho = 24 }) {
  return (
    <svg className="icone" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {T[nome]}
    </svg>
  );
}
