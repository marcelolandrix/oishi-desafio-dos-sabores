export const levels = [
  { id: 'mirim', name: 'Explorador Mirim', ages: '5 a 7 anos', icon: '✦' },
  { id: 'aventureiro', name: 'Aventureiro dos Sabores', ages: '8 a 10 anos', icon: '✦✦' },
  { id: 'mestre', name: 'Mestre dos Sabores', ages: '11 a 12 anos', icon: '✦✦✦' },
];

export const characters = [
  { id: 'oishi-kun', category: 'japao', theme: 'Japão', name: 'Oishi-kun', title: 'O Mestre dos Sabores', specialty: 'Gastronomia japonesa', personality: 'Alegre, curioso, determinado e apaixonado por gastronomia.', bio: 'O protagonista da turma é um menino aventureiro de cabelo preto espetado, com faixa japonesa, uniforme branco e vermelho, sandálias e mochila marrom.', medal: 'Medalha do Sushi', icon: '🍣', color: 'red', cheer: 'Oishii! Você acertou!' },
  { id: 'ebi-chan', category: 'oceano', theme: 'Oceanos', name: 'Ebi-chan', title: 'A Exploradora dos Mares', specialty: 'Oceanos e animais marinhos', personality: 'Corajosa, alegre e curiosa.', bio: 'Esta exploradora inspirada no camarão tem cabelo laranja, antenas, cauda e óculos de aviadora com lentes azuis. Usa lenço vermelho e leva sua mochila nas expedições.', medal: 'Medalha dos Oceanos', icon: '🌊', color: 'blue', cheer: 'Rumo a novos sabores!' },
  { id: 'mido-kun', category: 'natureza', theme: 'Natureza', name: 'Mido-kun', title: 'O Dragão dos Temperos', specialty: 'Plantas, natureza e temperos', personality: 'Tem um olfato extraordinário.', bio: 'Um pequeno dragão verde de juba de folhas, chifres dourados e barriga creme. Carrega uma mochila marrom e um recipiente de temperos.', medal: 'Medalha da Natureza', icon: '🌿', color: 'green', cheer: 'Meu faro dizia que você conseguiria!' },
  { id: 'gyo-kun', category: 'cozinha', theme: 'Cozinha', name: 'Gyo-kun', title: 'O Guardião da Turma', specialty: 'Culinária e ingredientes', personality: 'Forte, leal, divertido e comilão.', bio: 'O guardião robusto tem cabeça em forma de guioza, veste um kimono azul estampado e cinto amarelo e carrega utensílios culinários na mochila.', medal: 'Medalha da Cozinha', icon: '🥟', color: 'indigo', cheer: 'Força, foco e muito sabor!' },
  { id: 'manga-chan', category: 'brasil', theme: 'Brasil', name: 'Manga-chan', title: 'A Guardiã dos Sabores Tropicais', specialty: 'Brasil, frutas tropicais e cultura maranhense', personality: 'Alegre, generosa, curiosa e aventureira.', bio: 'A aventureira brasileira tem cabelo de folhas verdes e uma flor vermelha de hibisco. Usa roupa amarela, lenço verde com símbolo brasileiro, pulseiras e sandálias.', medal: 'Medalha Tropical', icon: '🥭', color: 'orange', cheer: 'Arrasou, minha gente!' },
];

// Formato: enunciado | resposta correta | alternativa | alternativa | explicação.
const bank = [
[
`Onde surgiu o sushi como o conhecemos hoje?|Japão|Brasil|Itália|O sushi moderno se desenvolveu no Japão.
Qual grão é a base do sushi tradicional?|Arroz|Milho|Trigo|O arroz temperado é a base do sushi.
Qual alimento dá nome à sopa de missô?|Pasta de soja fermentada|Purê de batata|Geleia de manga|Missô é uma pasta fermentada, geralmente feita de soja.
Qual destes costuma ser servido em uma tigela com caldo e macarrão?|Lámen|Onigiri|Mochi|O lámen combina macarrão, caldo e várias coberturas.
Qual destes é um bolinho japonês feito de arroz?|Onigiri|Tempurá|Yakitori|O onigiri é feito com arroz moldado, muitas vezes em triângulo.`,
`Que ingrediente costuma envolver um rolinho de sushi?|Alga nori|Folha de alface|Casca de banana|A nori é uma alga seca em folhas finas.
Qual sobremesa japonesa costuma levar arroz glutinoso?|Mochi|Tempurá|Missoshiru|O arroz glutinoso dá ao mochi uma textura elástica.
Qual prato japonês reúne legumes ou frutos do mar fritos em massa leve?|Tempurá|Sashimi|Onigiri|A massa fina e crocante é característica do tempurá.
Como se chama o prato de fatias de peixe cru servido sem arroz?|Sashimi|Nigiri|Temaki|O sashimi costuma ser peixe cru cortado em fatias.
Qual sushi costuma ter formato de cone?|Temaki|Nigiri|Uramaki|O temaki é enrolado à mão em forma de cone.`,
`Qual sabor básico é associado ao glutamato do kombu?|Umami|Azedo|Doce|O kombu é uma alga rica em glutamato, ligado ao sabor umami.
Qual ingrediente dá acidez ao arroz do sushi?|Vinagre de arroz|Gergelim|Óleo de soja|O vinagre de arroz integra o tempero típico do arroz de sushi.
Qual ingrediente seco de peixe é usado em muitos caldos dashi?|Katsuobushi|Panko|Shoyu|Katsuobushi são lascas de bonito seco usadas para dar sabor ao caldo.
Qual ingrediente do shoyu passa por fermentação?|Soja|Batata|Arroz glutinoso|Em muitos tipos de shoyu, fermenta-se soja junto com trigo.
O que distingue o uramaki de muitos outros rolinhos de sushi?|O arroz fica por fora|O arroz sempre é integral|O recheio tem de ser doce|No uramaki, o arroz envolve a folha de nori pelo lado de fora.`
],
[
`Qual destes animais vive no oceano?|Camarão|Galinha|Cavalo|Muitas espécies de camarão vivem em água salgada.
Quantos braços tem um polvo?|Oito|Quatro|Seis|O polvo usa seus oito braços para explorar e pegar alimento.
Qual destes animais marinhos vive dentro de uma concha de duas partes?|Ostra|Golfinho|Sardinha|A ostra é um molusco com uma concha de duas partes.
Qual animal sobe à superfície para respirar pelo espiráculo?|Baleia|Sardinha|Polvo|A baleia é mamífera e respira ar pelo espiráculo.
Qual destes animais tem nadadeiras e brânquias?|Sardinha|Golfinho|Tartaruga-marinha|A sardinha é um peixe e respira por brânquias.`,
`Quem carrega os ovos numa bolsa entre os cavalos-marinhos?|O macho|A fêmea|Os dois juntos|A fêmea deposita os ovos na bolsa do macho, onde se desenvolvem.
Qual destes animais costuma voltar à praia para pôr ovos?|Tartaruga-marinha|Golfinho|Caranguejo-eremita|As tartarugas-marinhas enterram seus ovos na areia.
O que são os corais que constroem recifes?|Animais|Pedras|Plantas|Muitos corais vivem em colônias e formam esqueletos duros.
O que os camarões fazem quando crescem e a carapaça fica apertada?|Trocam a carapaça|Alongam a carapaça|Guardam a carapaça dentro do corpo|A troca do exoesqueleto permite que o camarão cresça.
Por que o polvo pode soltar tinta?|Para confundir predadores|Para iluminar o fundo do mar|Para atrair a luz do sol|A tinta ajuda o polvo a escapar ao dificultar a visão do predador.`,
`Qual destes processos ajuda a explicar o branqueamento de corais em águas muito quentes?|Perda de algas que vivem no coral|Aumento da quantidade de areia no recife|Troca de concha dos corais|O calor pode fazer os corais perderem as algas que lhes dão cor e alimento.
Qual gás as brânquias de um peixe retiram da água?|Oxigênio|Hélio|Vapor de água|As brânquias captam o oxigênio dissolvido na água.
Qual astro tem a maior influência nas marés da Terra?|Lua|Marte|Júpiter|A gravidade da Lua tem a maior influência nas marés, com contribuição do Sol.
A que grupo pertence o tubarão?|Peixes cartilaginosos|Mamíferos marinhos|Répteis marinhos|O esqueleto do tubarão é formado principalmente por cartilagem.
Como baleias-jubarte adultas filtram alimento da água?|Com barbatanas na boca|Com as brânquias|Com os dentes da frente|As placas de barbatana retêm presas pequenas quando a água sai da boca.`
],
[
`Qual destas plantas usamos para temperar molhos?|Manjericão|Roseira|Girassol|As folhas de manjericão dão aroma a molhos e saladas.
Qual parte da planta geralmente absorve água do solo?|Raiz|Flor|Fruto|As raízes absorvem água e ajudam a prender a planta ao solo.
Que parte da hortelã costuma perfumar chás?|Folhas|Sementes|Raízes|As folhas da hortelã têm substâncias aromáticas.
De onde pode nascer um novo pé de feijão?|Da semente|Da casca de um ovo|De uma pedra|O próprio grão do feijão é uma semente.
Qual destes animais pode levar pólen de uma flor a outra?|Abelha|Sardinha|Polvo|O pólen pode grudar no corpo da abelha quando ela visita flores.`,
`De qual parte da caneleira vem a canela em pau?|Casca|Fruto|Raiz|A parte interna da casca seca enrola e vira canela em pau.
Que parte da planta chamamos de cravo-da-índia na cozinha?|Botão floral seco|Raiz fresca|Semente assada|O cravo-da-índia é colhido antes de a flor abrir.
Qual tempero é retirado da parte subterrânea chamada rizoma?|Gengibre|Orégano|Louro|O gengibre é um caule subterrâneo, chamado rizoma.
Qual é um dos papéis das minhocas no solo?|Abrir túneis que deixam passar ar e água|Impedir que as raízes cresçam|Transformar folhas em pedras|Os túneis das minhocas ajudam a arejar o solo.
O que uma planta usa como fonte de energia na fotossíntese?|Luz|Areia|Vento|A planta usa energia luminosa para produzir açúcares.`,
`Qual gás a planta absorve do ar para produzir açúcares na fotossíntese?|Gás carbônico|Hélio|Hidrogênio|O carbono do gás carbônico passa a fazer parte dos açúcares.
Qual estrutura das folhas regula trocas gasosas e perda de água?|Estômatos|Pétalas|Espinhos|Os estômatos são poros que podem abrir e fechar.
Qual composto é responsável pela ardência das pimentas do gênero Capsicum?|Capsaicina|Clorofila|Amido|A capsaicina ativa sensores ligados à sensação de calor.
Em qual processo fungos e bactérias ajudam a transformar folhas em matéria orgânica do solo?|Decomposição|Polinização|Germinação|Decompositores quebram resíduos e devolvem nutrientes ao ambiente.
Como o sal pode afetar a absorção de água por uma planta?|Pode dificultar a entrada de água nas raízes|Faz a raiz absorver água do ar|Faz a folha substituir a raiz|Muito sal no solo pode reduzir a capacidade de a raiz absorver água.`
],
[
`Qual destes alimentos é uma leguminosa?|Feijão|Maçã|Alface|O feijão cresce em vagens e pertence à família das leguminosas.
Com que utensílio podemos mexer uma sopa?|Colher|Peneira|Ralador|Uma colher permite mexer o líquido e os ingredientes juntos.
Qual desses alimentos vem da galinha?|Ovo|Pão|Arroz|Galinhas botam ovos, usados em muitas receitas.
Que utensílio ajuda a separar o macarrão da água?|Escorredor|Tábua|Rolo de massa|A água passa pelos furos e o macarrão fica no escorredor.
O que fazemos com as mãos antes de preparar a comida?|Lavamos com água e sabão|Limpamos só no avental|Passamos farinha|Água e sabão ajudam a remover microrganismos das mãos.`,
`O que faz a massa de pão crescer quando usamos fermento biológico?|Gás liberado pelas leveduras|Água evaporando antes de assar|Cristais de sal crescendo|As leveduras produzem gás carbônico que forma bolhas na massa.
Para que serve uma peneira ao preparar farinha?|Separar grumos e partículas maiores|Medir a temperatura|Torrar a farinha|A malha deixa a farinha fina passar e retém pedaços maiores.
Qual transformação acontece quando a água de uma panela ferve?|Parte vira vapor|Parte vira gelo|Parte vira óleo|Ao ferver, a água líquida passa ao estado gasoso.
Que alimento é obtido ao bater creme de leite até a gordura se separar?|Manteiga|Queijo ralado|Gelatina|Ao bater o creme, a gordura se agrupa e se separa do líquido.
Qual parte da mandioca costumamos comer cozida?|Raiz|Flor|Semente|A raiz da mandioca é rica em amido.`,
`Por que uma panela de pressão cozinha feijão mais rápido?|A água pode passar de 100 °C antes de ferver|O feijão cozinha em água mais fria|O vapor retira toda a água dos grãos|Com pressão maior, a água ferve a uma temperatura mais alta.
Qual processo doura a crosta do pão ao reagirem açúcares e compostos das proteínas?|Reação de Maillard|Congelamento|Fermentação alcoólica|A reação de Maillard produz cor e aromas durante o aquecimento.
Por que aquecer amido com água pode engrossar um molho?|Os grânulos absorvem água e incham|A água se transforma em gordura|O sal congela dentro do molho|Durante a gelatinização, os grânulos de amido incham e aumentam a viscosidade.
Qual parte do ovo ajuda a manter óleo e água misturados numa maionese?|Gema|Casca|Membrana da casca|A lecitina da gema ajuda a estabilizar a emulsão.
Por que separar a tábua da carne crua da usada para salada?|Para evitar transferir microrganismos|Para deixar a salada mais doce|Para cozinhar a carne mais rápido|Usar tábuas separadas reduz o risco de contaminação cruzada.`
],
[
`Qual é a capital do Maranhão?|São Luís|Belém|Fortaleza|São Luís é a capital maranhense.
Qual destas frutas tem uma castanha do lado de fora?|Caju|Manga|Banana|A castanha fica na ponta da parte carnuda do caju.
Qual fruta tem uma coroa de folhas e casca áspera?|Abacaxi|Mamão|Goiaba|No topo do abacaxi cresce uma coroa de folhas.
Qual festa maranhense tem um boi enfeitado que dança?|Bumba meu boi|Festa do Divino|Tambor de Crioula|O bumba meu boi reúne música, dança e um boi de armação enfeitada.
Qual destas frutas costuma ter uma semente grande e achatada no centro?|Manga|Melancia|Uva|A manga tem um caroço achatado que protege a semente.`,
`O que reveste muitas fachadas antigas do Centro Histórico de São Luís?|Azulejos|Folhas de palmeira|Conchas inteiras|Os azulejos estampados são famosos no Centro Histórico.
Qual paisagem é típica dos Lençóis Maranhenses na época das lagoas?|Dunas com lagoas|Montanhas com neve|Florestas inundadas de água salgada|A chuva forma lagoas entre as dunas de areia.
Qual folha é usada no arroz de cuxá?|Vinagreira|Hortelã|Manjericão|A vinagreira dá o sabor azedinho ao cuxá.
De qual região do Brasil o Maranhão faz parte?|Nordeste|Sul|Sudeste|O Maranhão fica no Nordeste e tem litoral no Atlântico.
Em que tipo de árvore cresce o buriti?|Palmeira|Pinheiro|Mangueira|O buriti é fruto de uma palmeira comum em áreas úmidas.`,
`O que é a parte carnuda e suculenta do caju na botânica?|Pedúnculo desenvolvido|Raiz engrossada|Semente germinada|A parte carnuda é o pedúnculo. O fruto verdadeiro é a estrutura que chamamos de castanha.
Qual é outro nome do Mercado das Tulhas, em São Luís?|Casa das Tulhas|Palácio dos Leões|Teatro Arthur Azevedo|A Casa das Tulhas abriga um mercado tradicional do Centro Histórico.
Qual característica distingue o Tambor de Crioula do Maranhão?|Dança em roda acompanhada de tambores|Apresentação de orquestra sem dança|Canto sem percussão|O Tambor de Crioula reúne canto, percussão e dança em roda.
Por que as lagoas dos Lençóis Maranhenses diminuem na estação seca?|A água evapora e há menos chuva|As dunas congelam|O mar leva toda a areia|Sem o abastecimento da chuva, a evaporação ajuda a baixar o nível das lagoas.
Que organização reconheceu o Centro Histórico de São Luís como Patrimônio Mundial?|UNESCO|ONU Turismo|Organização Mundial da Saúde|O Centro Histórico entrou na lista do Patrimônio Mundial da UNESCO em 1997.`
]
];

const comicBank = `Onde Oishi-kun encontrou a receita incompleta?|No Livro dos Sabores|No Mercado das Tulhas|No cardápio do OiSH!|A receita incompleta estava no Livro dos Sabores.
Que tipo de fruta a pista indicava?|Uma fruta dourada|Uma fruta vermelha|Uma fruta roxa|A pista dizia que faltava encontrar uma fruta dourada.
Que lugar a pista citava?|Ilha dos Amores|Mercado das Tulhas|Restaurante OiSH!|A Ilha dos Amores é o lugar citado na pista.
Em que cidade a turma procurou a fruta?|São Luís do Maranhão|Belém do Pará|Fortaleza do Ceará|A aventura passou pelo Centro Histórico de São Luís.
Quais frutas a turma encontrou durante a busca, antes da manga?|Abacaxi e caju|Manga e caju|Manga e abacaxi|Abacaxi e caju apareceram antes da descoberta da manga.
Quem deu a pista sobre as árvores grandes e suas sombras?|Uma feirante|Oishi-kun|Os clientes do restaurante|A feirante explicou que a fruta crescia em árvores grandes que faziam sombra.
Qual era a fruta misteriosa?|Manga|Abacaxi|Caju|A turma encontrou uma mangueira cheia de frutos.
Qual prato a turma preparou de volta ao restaurante?|Sushi Tropical|Sushi de Caju|Sushi de Abacaxi|A turma uniu sabores do Japão e do Brasil no Sushi Tropical.
O que Oishi-kun fez depois do sucesso do prato?|Registrou a receita no Livro dos Sabores|Devolveu o livro à feirante|Colheu a primeira manga|Oishi-kun guardou a nova receita no Livro dos Sabores.
Qual frase fecha o gibi?|Espalhando felicidade pelo mundo, um sabor de cada vez.|Uma fruta dourada muda tudo.|O melhor sabor está sempre no Japão.|A mensagem final liga cada sabor à felicidade que a turma quer espalhar.`;

function parseRows(rows, character, category, difficulty) {
  return rows.split('\n').map((row, index) => {
    const [prompt, correct, second, third, explanation] = row.split('|');
    return {
      id: `${category}-${difficulty}-${index + 1}`,
      category, character, difficulty, prompt,
      options: [correct, second, third], correct, explanation,
    };
  });
}

export const questions = bank.flatMap((groups, characterIndex) => {
  const { id, category } = characters[characterIndex];
  return groups.flatMap((rows, levelIndex) => parseRows(rows, id, category, levels[levelIndex].id));
});
export const comicQuestions = parseRows(comicBank, characters[0].id, 'gibi', 'gibi');

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function drawQuestions({ mode, level, character }) {
  let pool;
  if (mode === 'comic') {
    pool = comicQuestions;
  } else if (mode === 'character') {
    pool = questions.filter(question => question.difficulty === level && question.character === character);
  } else {
    // Duas de cada anfitrião em toda partida da aventura.
    pool = characters.flatMap(host => shuffle(questions.filter(question =>
      question.difficulty === level && question.character === host.id)).slice(0, 2));
  }
  const size = mode === 'character' ? 5 : 10;
  return shuffle(pool).slice(0, size).map(question => ({ ...question, options: shuffle(question.options) }));
}
