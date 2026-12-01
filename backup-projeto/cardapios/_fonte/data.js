// Itens e preços copiados do cardápio atual (BRIEF). Não alterar sem o dono.
module.exports = {
  porcoes: {
    title: "Porções", kicker: "Cardápio de", tagline: "Porções deliciosas, cerveja gelada e aquele chopp trincando!",
    cols: [
      [
        { n: "Anéis de cebola empanados", w: "400 g", p: "35,00" },
        { n: "Batata frita", w: "400 g", p: "35,00" },
        { n: "Batata rica", w: "400 g", d: "Bacon, mussarela e cheddar", p: "50,00" },
        { n: "Calabresa acebolada", w: "400 g", p: "40,00" },
        { n: "Polenta frita", w: "400 g", p: "30,00" },
        { n: "Mandioca frita", w: "350 g", p: "25,00" },
        { n: "Mandioca frita cremosa empanada", w: "350 g", p: "30,00" },
        { n: "Lambari frito", w: "400 g", p: "36,00" },
        { n: "Bolinho de bacalhau", w: "400 g", p: "60,00" },
      ],
      [
        { n: "Coxinha de costela", w: "400 g", p: "45,00" },
        { n: "Kibe recheado", w: "400 g", p: "45,00" },
        { n: "Costelinha de pacu sem espinho", w: "450 g", p: "50,00" },
        { n: "Filé de tilápia", w: "450 g", p: "50,00" },
        { n: "Filé de carne com acompanhamento", w: "400 g", d: "Escolha entre mandioca frita ou batata frita", p: "70,00" },
        { n: "Frango a passarinho", w: "400 g", p: "35,00" },
        { n: "Frango crocante empanado na farinha panko", w: "400 g", p: "45,00" },
        { n: "Panceta de rolo", w: "400 a 450 g", p: "55,00" },
        { n: "Tábua de frios", d: "Salame, azeitona, queijo prato, mussarela, mortadela, ovo de codorna e pimenta-biquinho", p: "65,00" },
      ],
    ],
  },
  espetos: {
    title: "Espetos", kicker: "Cardápio de", tagline: "Sabor, qualidade e aquela prosa boa!",
    sections: [
      { h: "Sabores", items: [
        { n: "Carne", p: "10,00" },
        { n: "Kafta", p: "10,00" },
        { n: "Frango", d: "Coxa sobre coxa desossada", p: "10,00" },
        { n: "Medalhão de frango", d: "Frango e bacon", p: "12,00" },
        { n: "Linguiça", d: "Pimenta-biquinho ou queijo", p: "10,00" },
      ]},
      { h: "Como pedir", items: [
        { n: "Avulso", d: "Somente o espeto (exceto medalhão)", p: "10,00" },
        { n: "Espeto simples", d: "Acompanha mandioca e molho de alho", p: "15,00" },
        { n: "Espeto completo", d: "Arroz, mandioca, vinagrete, farofa e molho", p: "25,00", star: true },
      ]},
      { h: "Adicionais", items: [
        { n: "Arroz", p: "6,00" },
        { n: "Farofa", p: "6,00" },
        { n: "Vinagrete", p: "6,00" },
        { n: "Salada", p: "6,00" },
      ]},
    ],
  },
  bebidas: {
    title: "Bebidas", kicker: "Cardápio de", tagline: "Aquele chopp gelado combina demais!",
    // Itens sugeridos; preços em branco para o dono preencher.
    sections: [
      { h: "Chopp", items: [
        { n: "Caneca 330 ml", p: null },
      ]},
      { h: "Long neck", items: [
        { n: "Long neck", d: "Diversas marcas", p: "10,00" },
        { n: "Corona", p: "12,00" },
      ]},
      { h: "Cerveja 600 ml", items: [
        { n: "Pilsen", d: "Skol, Brahma, Antarctica ou Conti", p: "10,00" },
        { n: "Puro malte", d: "Spaten ou Original", p: "13,00" },
        { n: "Heineken", p: "15,00" },
      ]},
      { h: "Lata", items: [
        { n: "Cerveja lata", p: "5,00" },
      ]},
      { h: "Doses", items: [
        { n: "Whisky", p: null },
      ]},
      { h: "Sem álcool", items: [
        { n: "Refrigerante", d: "Lata", p: null }, { n: "Água mineral", d: "Com ou sem gás", p: null }, { n: "Suco", p: null }, { n: "Energético", p: null },
      ]},
    ],
  },
};
