import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido para pessoa 1', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('FOO,BOLA', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo inválido para pessoa 2', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'BAR,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedos duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,RATO,BOLA', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
  });

  test('Deve rejeitar lista de animais vazia ou duplicada', () => {
    const vazio = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', '');
    expect(vazio.erro).toBe('Animal inválido');

    const duplicado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex,Rex');
    expect(duplicado.erro).toBe('Animal inválido');
  });

  test('Se ambas pessoas puderem adotar, animal vai para abrigo (empate)', () => {
    const res = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,BOLA', 'Rex');
    expect(res.lista).toContain('Rex - abrigo');
    expect(res.erro).toBeFalsy();
  });

  test('Limite de 3 animais por pessoa', () => {
    const pessoa1 = 'RATO,BOLA,CAIXA,NOVELO,LASER,SKATE';
    const pessoa2 = 'RATO,BOLA,CAIXA,NOVELO,LASER,SKATE';
    const ordem = 'Rex,Bola,Bebe,Loco,Mimi,Zero,Fofo';
    const res = new AbrigoAnimais().encontraPessoas(pessoa1, pessoa2, ordem);
    const adotadosP1 = res.lista.filter((x) => x.endsWith('pessoa 1'));
    const adotadosP2 = res.lista.filter((x) => x.endsWith('pessoa 2'));
    expect(adotadosP1.length).toBeLessThanOrEqual(3);
    expect(adotadosP2.length).toBeLessThanOrEqual(3);
  });

  test('Loco exige ordem se ainda não há companhia', () => {
    const pessoa1 = 'RATO,SKATE';
    const pessoa2 = 'SKATE';
    const res = new AbrigoAnimais().encontraPessoas(pessoa1, pessoa2, 'Loco');
    expect(res.lista).toContain('Loco - abrigo');
  });

  test('Loco ignora ordem se já houver companhia e tiver todos os brinquedos', () => {
    const pessoa1 = 'BOLA,RATO,SKATE';
    const pessoa2 = 'BOLA,RATO,SKATE';
    const ordem = 'Rex,Loco';
    const res = new AbrigoAnimais().encontraPessoas(pessoa1, pessoa2, ordem);
    const locoLinha = res.lista.find((l) => l.startsWith('Loco -'));
    expect(locoLinha).toBe('Loco - abrigo');
  });
});
