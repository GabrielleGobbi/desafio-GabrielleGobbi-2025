class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animalsCatalog = {
      Rex: { tipo: 'cão', favoritos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', favoritos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', favoritos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', favoritos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', favoritos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', favoritos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', favoritos: ['SKATE', 'RATO'] },
    };

    const validAnimals = new Set(Object.keys(animalsCatalog));
    const validToys = new Set(
      Object.values(animalsCatalog).flatMap((a) => a.favoritos)
    );

    const parseCsv = (text) =>
      (text || '')
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

    const hasDuplicates = (arr) => new Set(arr).size !== arr.length;

    const isSubsequence = (sequence, target) => {
      let idx = 0;
      for (const toy of target) {
        if (toy === sequence[idx]) {
          idx += 1;
          if (idx === sequence.length) return true;
        }
      }
      return sequence.length === 0 ? true : idx === sequence.length;
    };

    const containsAll = (required, target) => {
      const setTarget = new Set(target);
      return required.every((t) => setTarget.has(t));
    };

    const pessoa1Toys = parseCsv(brinquedosPessoa1);
    const pessoa2Toys = parseCsv(brinquedosPessoa2);
    const ordem = parseCsv(ordemAnimais);

    if (
      pessoa1Toys.some((t) => !validToys.has(t)) ||
      hasDuplicates(pessoa1Toys)
    ) {
      return { erro: 'Brinquedo inválido' };
    }
    if (
      pessoa2Toys.some((t) => !validToys.has(t)) ||
      hasDuplicates(pessoa2Toys)
    ) {
      return { erro: 'Brinquedo inválido' };
    }

    if (ordem.length === 0 || hasDuplicates(ordem)) {
      return { erro: 'Animal inválido' };
    }
    if (ordem.some((a) => !validAnimals.has(a))) {
      return { erro: 'Animal inválido' };
    }

    const adocoesPorPessoa = { 1: [], 2: [] };

    const podeAdotar = (animalNome, pessoaNumero) => {
      const { favoritos } = animalsCatalog[animalNome];
      const toys = pessoaNumero === 1 ? pessoa1Toys : pessoa2Toys;
      const adotados = adocoesPorPessoa[pessoaNumero];

      if (adotados.length >= 3) return false;

      if (animalNome === 'Loco') {
        if (adotados.length >= 1) {
          return containsAll(favoritos, toys);
        }
        return isSubsequence(favoritos, toys);
      }

      return isSubsequence(favoritos, toys);
    };

    const atribuicoes = [];
    for (const animal of ordem) {
      const p1 = podeAdotar(animal, 1);
      const p2 = podeAdotar(animal, 2);

      let destino = 'abrigo';
      if (p1 && !p2) {
        destino = 'pessoa 1';
        adocoesPorPessoa[1].push(animal);
      } else if (!p1 && p2) {
        destino = 'pessoa 2';
        adocoesPorPessoa[2].push(animal);
      } else if (p1 && p2) {
        destino = 'abrigo';
      }

      atribuicoes.push({ animal, destino });
    }

    const lista = atribuicoes
      .sort((a, b) => a.animal.localeCompare(b.animal))
      .map((x) => `${x.animal} - ${x.destino}`);

    return { lista };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
