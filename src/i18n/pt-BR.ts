import { SidebarCopy } from './types';
import { productivityPt } from './productivity';
import { workspacePt } from './workspace';

export const pt: SidebarCopy = {
  workspace: workspacePt,
  productivity: productivityPt,
  titles: {
    discovery: 'Descubra seu Tao',
    identity: 'Identidade do Tao',
    affinity: 'Afinidade',
    dominance: 'Dominância',
    antithesis: 'Antítese',
    resonance: 'Ressonância',
  },
  languageLabel: 'Idioma',
  autoLanguage: 'Automático (VS Code)',
  languagePicker: 'Escolha o idioma do seu Tao',
  languageError:
    'O VS Code não conseguiu salvar o idioma. Suas palavras atuais permanecem; tente escolher novamente.',
  timer: {
    title: 'O tempo dentro do círculo',
    minutes: 'Duração (minutos)',
    start: 'Iniciar',
    pause: 'Pausar',
    resume: 'Retomar',
    reset: 'Zerar',
    save: 'Salvar como padrão de {element}',
    saved: '{element} guardará esta duração para sua próxima travessia.',
    invalidDuration: 'Escolha uma duração inteira de 1 a 240 minutos.',
    saveError:
      'O VS Code não conseguiu salvar a duração deste Tao. Você ainda pode usá-la nesta contagem.',
    durationHint: 'Cada natureza guarda uma duração editável. Escolha a sua antes de começar.',
    status: {
      idle: 'Pronto para iniciar',
      running: 'Em andamento',
      paused: 'Pausado',
      completed: 'Concluído',
    },
    messages: {
      wood: {
        idle: 'Prepare o terreno. Quanto tempo você dará a este novo ramo?',
        running: 'As raízes encontram passagem, um instante de cada vez.',
        paused: 'As raízes podem esperar. Retome quando houver espaço para crescer.',
        completed: 'Este ramo chegou ao fim. Deixe a clareira respirar antes do próximo.',
      },
      fire: {
        idle: 'Dê um limite à brasa. Por quanto tempo você cuidará desta chama?',
        running:
          'Mantenha a chama perto do seu propósito; ela não precisa consumir a floresta inteira.',
        paused: 'A brasa repousa sob a cinza. Seu calor pode esperar.',
        completed: 'A chama concluiu sua passagem. Recue um pouco e deixe o calor assentar.',
      },
      earth: {
        idle: 'Assente uma pedra no círculo. Quanto tempo você dará a este fundamento?',
        running: 'O chão sustenta cada instante sem pressa.',
        paused: 'O chão continua sob seus pés. Descanse antes de assentar a próxima pedra.',
        completed:
          'Esta camada está firme. Reserve espaço para descansar antes de construir mais alto.',
      },
      metal: {
        idle: 'Meça o gesto antes que a lâmina se mova. Escolha sua duração.',
        running: 'Um fio conduzido com cuidado acompanha uma linha por vez.',
        paused: 'A lâmina está imóvel. A pausa também pertence ao gesto.',
        completed: 'O gesto se completou. Pouse a lâmina e solte a mão.',
      },
      water: {
        idle: 'Leia a margem antes de entrar na corrente. Escolha o tempo desta travessia.',
        running: 'A corrente acompanha seu curso sem forçar a margem.',
        paused: 'A água se reúne em quietude. Não é preciso apressar seu retorno.',
        completed:
          'A corrente alcanãou a margem. Deixe as águas assentarem antes de outra travessia.',
      },
    },
  },
  language: 'pt-BR',
  eyebrow: 'Cinco elementos. Cinco caminhos. Uma escolha.',
  intro:
    'Nas margens de Shinsenkyo, as flores escondem o que os olhos não alcançam. Perceber o Tao é olhar sob essa beleza: força e fragilidade partilham as mesmas raízes.',
  invitation:
    'Madeira, Fogo, Terra, Metal, Água. Conheça o fluxo de cada natureza antes de nomear sua afinidade. Nenhuma prova escolherá por você.',
  begin: 'Entrar no círculo dos cinco',
  steps: ['I · Conhecimento', 'II · Reflexão', 'III · Escolha'],
  reflection:
    'Leia as cinco naturezas. Demore em cada uma o suficiente para perceber o que aproxima você dela.',
  choice: 'Escolha sua afinidade.',
  choiceHint: 'Deixe de lado o poder que gostaria de ter. Que natureza você já reconhece em si?',
  noSelection:
    'O círculo ainda está aberto. Explore um elemento antes de estabelecer sua afinidade.',
  continue: 'Seguir com esta natureza',
  back: 'Voltar à margem',
  explore: 'Revisitar as cinco naturezas',
  establish: 'Estabelecer afinidade',
  cancel: 'Continuar explorando',
  confirmTitle: 'Dar um nome ao seu Tao?',
  identityIntro:
    'Uma natureza dentro do círculo dos cinco. Acompanhe sua força e conheça os pontos em que ela cede.',
  relations: {
    dominance:
      '{affinity} contém {other}. É uma relação do ciclo; não concede domínio sobre o todo.',
    antithesis:
      '{other} contém {affinity}. Mesmo em Shinsenkyo, perceber onde a força cede faz parte de compreender o Tao.',
    resonance:
      '{other} nutre {affinity}. Nenhum Tao permanece isolado: o que outra natureza oferece, a sua pode receber.',
  },
  cycleHeading: 'O círculo dos cinco',
  cycleIntro:
    'Siga as setas externas para ver o que nutre cada natureza. As setas internas mostram o que a contém.',
  generation: 'Exterior · geração',
  dominance: 'Interior · dominância',
  diagramAlt:
    'Cinco atributos do Tao. Setas externas indicam geração; setas internas tracejadas indicam dominância. Todas as relações também estão descritas abaixo.',
  cycleAction: 'Ler o ciclo elemental',
  closing: {
    discovery: 'A beleza de Shinsenkyo não revela todos os seus caminhos. Antes de atravessar a ilha, conheça a natureza do seu Tao.',
    wood: 'Em Shinsenkyo, nem toda flor revela o que guarda. Cresça sem perder de vista as próprias raízes.',
    fire: 'Entre as flores de Shinsenkyo, guarde uma brasa para o caminho de volta. A vontade de retornar também alimenta o Tao.',
    earth: 'Mesmo sob os jardins dos Tensen, há um chão que sustenta cada passo. Encontre nele a firmeza para continuar.',
    metal: 'Como uma lâmina nas mãos de um Asaemon, a força pede um gesto consciente. Perceba o instante antes do corte.',
    water: 'As águas que cercam Shinsenkyo não entregam um caminho reto. Leia a corrente antes de escolher a próxima margem.',
  },
  note: 'Homenagem independente a Hell’s Paradise: Jigokuraku. Estas reflexões foram escritas para Tao Balance; não são falas de personagens nem um sistema oficial de personalidade.',
  companion:
    'Criada para acompanhar Hells Paraside Theme. O painel segue as cores do seu tema atual do VS Code.',
  resetTitle: 'Soltar seu vínculo com o círculo?',
  reset: 'Redefinir afinidade',
  resetDone: 'Sua afinidade foi liberada. As cinco naturezas esperam você novamente à margem.',
  noAffinity:
    'Nenhuma afinidade leva seu nome ainda. Abra Descubra seu Tao para conhecer as cinco naturezas.',
  saveError:
    'Esta afinidade não pôde criar raízes: o VS Code não conseguiu salvá-la. Seu Tao anterior permanece. Tente estabelecer o vínculo novamente.',
  resetError:
    'O VS Code não conseguiu liberar a afinidade salva. Seu Tao atual permanece. Tente Redefinir Tao novamente.',
  elements: {
    wood: {
      name: 'Madeira',
      principle: 'Crescimento',
      traits: ['Criatividade', 'Adaptação', 'Renovação'],
      description:
        'Shinsenkyo floresce além de qualquer limite. A Madeira carrega esse movimento inquieto: raízes buscando passagem, galhos que se curvam sem abandonar sua direção. Sua força está na disposição de ganhar outra forma.',
      reflection: 'Quando o caminho se fecha, você procura uma fresta por onde uma raiz passaria?',
      confirmation:
        'Você escolheu Madeira. Deseja marcar seu lugar no círculo com raízes, crescimento e renovação?',
      established:
        'A Madeira criou raízes. {resonance} nutre seu Tao; {antithesis} é sua Antítese. O crescimento encontrou seu lugar no círculo.',
      release:
        'Você está prestes a liberar Madeira. As raízes que reconheceu não precisam prender sua próxima escolha. Retornar às cinco naturezas?',
    },
    fire: {
      name: 'Fogo',
      principle: 'Intensidade',
      traits: ['Coragem', 'Convicção', 'Iniciativa'],
      description:
        'Diante da quietude enganosa da ilha, uma brasa insiste em se mover. O Fogo é intenção que ganhou calor: a coragem de agir enquanto a dúvida ainda existe. Sua natureza pergunta para onde a chama se dirige, tanto quanto com que intensidade arde.',
      reflection: 'Quando a hesitação se acumula, que brasa faz você dar o primeiro passo?',
      confirmation:
        'Você escolheu Fogo. Deseja marcar seu lugar no círculo com a brasa que transforma intenção em movimento?',
      established:
        'O Fogo encontrou sua brasa. {resonance} nutre seu Tao; {antithesis} é sua Antítese. Que a chama carregue um propósito.',
      release:
        'Você está prestes a liberar Fogo. É possível deixar uma brasa sem negar o calor que ela ofereceu. Retornar às cinco naturezas?',
    },
    earth: {
      name: 'Terra',
      principle: 'Estabilidade',
      traits: ['Paciência', 'Perseverança', 'Constância'],
      description:
        'Sob as flores impossíveis de Shinsenkyo existe o chão que as sustenta. A Terra é o trabalho silencioso de amparar: permanecer durante a mudança, suportar o peso e permitir que uma base se forme antes de alcançar o alto.',
      reflection: 'Enquanto tudo ao redor muda, o que você escolhe manter firme?',
      confirmation:
        'Você escolheu Terra. Deseja marcar seu lugar no círculo com paciência e um fundamento firme?',
      established:
        'A Terra assentou no círculo. {resonance} nutre seu Tao; {antithesis} é sua Antítese. Há força sob o florescer.',
      release:
        'Você está prestes a liberar Terra. Um fundamento pode sustentar um capítulo sem precisar sustentar todos os seguintes. Retornar às cinco naturezas?',
    },
    metal: {
      name: 'Metal',
      principle: 'Disciplina',
      traits: ['Precisão', 'Contenção', 'Clareza'],
      description:
        'A lâmina de um Asaemon sugere mais que um fio: um gesto medido, uma pausa, uma linha sustentada com cuidado. O Metal é refinamento. Dá forma à intenção ao reconhecer o que preservar e o que deixar partir.',
      reflection: 'Antes do gesto, você reconhece o instante que pede contenção?',
      confirmation:
        'Você escolheu Metal. Deseja marcar seu lugar no círculo com precisão e um fio conduzido com cuidado?',
      established:
        'O Metal encontrou sua forma. {resonance} nutre seu Tao; {antithesis} é sua Antítese. Um fio ganha sentido pela contenção.',
      release:
        'Você está prestes a liberar Metal. Deixar uma lâmina pode ser tão deliberado quanto dar forma a ela. Retornar às cinco naturezas?',
    },
    water: {
      name: 'Água',
      principle: 'Sabedoria',
      traits: ['Observação', 'Intuição', 'Serenidade'],
      description:
        'As águas ao redor de Shinsenkyo não oferecem uma estrada reta. A Água escuta a forma da margem, reúne-se nas profundezas e avança quando uma passagem se abre. Ceder em um ponto pode ser a maneira de continuar em outro.',
      reflection:
        'Antes de insistir contra um obstáculo, você percebe a corrente que passa ao redor dele?',
      confirmation:
        'Você escolheu Água. Deseja marcar seu lugar no círculo com profundidade, percepção e um caminho que flui?',
      established:
        'A Água encontrou seu curso. {resonance} nutre seu Tao; {antithesis} é sua Antítese. A corrente pode ceder e ainda seguir.',
      release:
        'Você está prestes a liberar Água. Uma corrente pode mudar de curso sem perder o mar. Retornar às cinco naturezas?',
    },
  },
};

export default pt;
