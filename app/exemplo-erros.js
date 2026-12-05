'use client'

import { useState } from "react";

// Arquivo de teste: contém erros propositais de ESLint e Prettier
export default function ExemploErros({ ativo }) {
  if (ativo) {
    // Erro de ESLint: hook chamado condicionalmente (react-hooks/rules-of-hooks)
    const [contador] = useState(0);
    return <p>{contador}</p>;
  }

  return null;
}
