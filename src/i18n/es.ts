import { SidebarCopy } from './types';
import { productivityEs } from './productivity';
import { workspaceEs } from './workspace';

export const es: SidebarCopy = {
  workspace: workspaceEs,
  productivity: productivityEs,
  titles: {
    discovery: 'Descubre tu Tao',
    identity: 'Identidad del Tao',
    affinity: 'Afinidad',
    dominance: 'Dominancia',
    antithesis: 'Antítesis',
    resonance: 'Resonancia',
  },
  languageLabel: 'Idioma',
  autoLanguage: 'Automático (VS Code)',
  languagePicker: 'Elige el idioma de tu Tao',
  languageError:
    'VS Code no pudo guardar el idioma. Tus palabras actuales permanecen; intenta elegir de nuevo.',
  timer: {
    title: 'El tiempo dentro del círculo',
    minutes: 'Duración (minutos)',
    start: 'Iniciar',
    pause: 'Pausar',
    resume: 'Continuar',
    reset: 'Reiniciar',
    save: 'Guardar como predeterminado de {element}',
    saved: '{element} guardará esta duración para tu próxima travesía.',
    invalidDuration: 'Elige una duración entera de 1 a 240 minutos.',
    saveError:
      'VS Code no pudo guardar la duración de este Tao. Aún puedes usarla para esta cuenta.',
    durationHint: 'Cada naturaleza guarda una duración editable. Elige la tuya antes de comenzar.',
    status: {
      idle: 'Listo para iniciar',
      running: 'En marcha',
      paused: 'Pausado',
      completed: 'Completado',
    },
    messages: {
      wood: {
        idle: 'Prepara el terreno. ¿Cuánto tiempo darás a esta nueva rama?',
        running: 'Las raíces encuentran paso, un instante a la vez.',
        paused: 'Las raíces pueden esperar. Vuelve cuando haya espacio para crecer.',
        completed:
          'Esta rama ha llegado a su fin. Deja que el claro respire antes de la siguiente.',
      },
      fire: {
        idle: 'Pon un límite a la brasa. ¿Cuánto tiempo cuidarás esta llama?',
        running: 'Mantén la llama cerca de su propósito; no necesita consumir el bosque entero.',
        paused: 'La brasa descansa bajo la ceniza. Su calor puede esperar.',
        completed: 'La llama terminó su paso. Retrocede y deja que el calor se asiente.',
      },
      earth: {
        idle: 'Asienta una piedra en el círculo. ¿Cuánto tiempo darás a este cimiento?',
        running: 'El suelo sostiene cada instante sin prisa.',
        paused: 'El suelo sigue bajo tus pies. Descansa antes de colocar otra piedra.',
        completed: 'Esta capa está firme. Deja espacio para descansar antes de construir más alto.',
      },
      metal: {
        idle: 'Mide el gesto antes de mover la hoja. Elige su duración.',
        running: 'Un filo mesurado sigue una línea a la vez.',
        paused: 'La hoja está inmóvil. La pausa también pertenece al gesto.',
        completed: 'El gesto se completó. Deja la hoja y suelta la mano.',
      },
      water: {
        idle: 'Lee la orilla antes de entrar en la corriente. Elige el tiempo de esta travesía.',
        running: 'La corriente sigue su curso sin forzar la orilla.',
        paused: 'El agua se reúne en quietud. No hace falta apresurar su regreso.',
        completed:
          'La corriente llegó a la orilla. Deja que las aguas se asienten antes de otra travesía.',
      },
    },
  },
  language: 'es',
  eyebrow: 'Cinco elementos. Cinco caminos. Una elección.',
  intro:
    'En las orillas de Shinsenkyo, las flores ocultan lo que los ojos no alcanzan. Percibir el Tao es mirar bajo esa belleza: fuerza y fragilidad comparten las mismas raíces.',
  invitation:
    'Madera, Fuego, Tierra, Metal, Agua. Conoce el fluir de cada naturaleza antes de nombrar tu afinidad. Ninguna prueba elegirá por ti.',
  begin: 'Entrar en el círculo de los cinco',
  steps: ['I · Conocimiento', 'II · Reflexión', 'III · Elección'],
  reflection: 'Lee las cinco naturalezas. Detente en cada una hasta percibir qué te acerca a ella.',
  choice: 'Elige tu afinidad.',
  choiceHint: 'Deja a un lado el poder que deseas tener. ¿Qué naturaleza reconoces ya en ti?',
  noSelection: 'El círculo sigue abierto. Explora un elemento antes de establecer tu afinidad.',
  continue: 'Seguir con esta naturaleza',
  back: 'Volver a la orilla',
  explore: 'Volver a las cinco naturalezas',
  establish: 'Establecer afinidad',
  cancel: 'Seguir explorando',
  confirmTitle: '¿Dar un nombre a tu Tao?',
  identityIntro: 'Una naturaleza en el círculo de los cinco. Sigue su fuerza y conoce dónde cede.',
  relations: {
    dominance:
      '{affinity} contiene a {other}. Es una relación del ciclo; no otorga dominio sobre el conjunto.',
    antithesis:
      '{other} contiene a {affinity}. Incluso en Shinsenkyo, percibir dónde cede la fuerza es parte de comprender el Tao.',
    resonance:
      '{other} nutre a {affinity}. Ningún Tao permanece aislado: lo que otra naturaleza ofrece, la tuya puede recibir.',
  },
  cycleHeading: 'El círculo de los cinco',
  cycleIntro:
    'Sigue las flechas exteriores para ver qué nutre cada naturaleza. Las interiores muestran qué la contiene.',
  generation: 'Exterior · generación',
  dominance: 'Interior · dominancia',
  diagramAlt:
    'Cinco atributos del Tao. Flechas exteriores: generación; flechas interiores discontinuas: dominancia. Todas las relaciones también se describen debajo.',
  cycleAction: 'Leer el ciclo elemental',
  closing: {
    discovery: 'La belleza de Shinsenkyo no revela todos sus caminos. Antes de cruzar la isla, conoce la naturaleza de tu Tao.',
    wood: 'En Shinsenkyo, no toda flor revela lo que guarda. Crece sin perder de vista tus propias raíces.',
    fire: 'Entre las flores de Shinsenkyo, guarda una brasa para el camino de regreso. La voluntad de volver también alimenta el Tao.',
    earth: 'Incluso bajo los jardines de los Tensen, el suelo sostiene cada paso. Encuentra allí la firmeza para continuar.',
    metal: 'Como una hoja en manos de un Asaemon, la fuerza pide un gesto consciente. Percibe el instante antes del corte.',
    water: 'Las aguas que rodean Shinsenkyo no ofrecen un camino recto. Lee la corriente antes de elegir la próxima orilla.',
  },
  note: 'Homenaje independiente a Hell’s Paradise: Jigokuraku. Estas reflexiones se escribieron para Tao Balance; no son diálogos de personajes ni un sistema oficial de personalidad.',
  companion:
    'Creada para acompañar Hells Paraside Theme. El panel sigue los colores de tu tema actual de VS Code.',
  resetTitle: '¿Soltar tu vínculo con el círculo?',
  reset: 'Restablecer afinidad',
  resetDone:
    'Tu afinidad ha sido liberada. Las cinco naturalezas te esperan de nuevo en la orilla.',
  noAffinity:
    'Ninguna afinidad lleva tu nombre todavía. Abre Descubre tu Tao para conocer las cinco naturalezas.',
  saveError:
    'Esta afinidad no pudo echar raíces: VS Code no pudo guardarla. Tu Tao anterior permanece. Intenta establecerla de nuevo.',
  resetError:
    'VS Code no pudo liberar la afinidad guardada. Tu Tao actual permanece. Intenta Restablecer Tao de nuevo.',
  elements: {
    wood: {
      name: 'Madera',
      principle: 'Crecimiento',
      traits: ['Creatividad', 'Adaptación', 'Renovación'],
      description:
        'Shinsenkyo florece más allá de cualquier límite. La Madera lleva ese movimiento inquieto: raíces buscando paso, ramas que se doblan sin abandonar su dirección. Su fuerza está en aceptar una nueva forma.',
      reflection: 'Cuando el camino se cierra, ¿buscas una grieta por donde pasaría una raíz?',
      confirmation:
        'Has elegido Madera. ¿Quieres marcar tu lugar en el círculo con raíces, crecimiento y renovación?',
      established:
        'La Madera ha echado raíces. {resonance} nutre tu Tao; {antithesis} es su Antítesis. El crecimiento encontró su lugar en el círculo.',
      release:
        'Estás a punto de liberar Madera. Las raíces que reconociste no tienen que atar tu próxima elección. ¿Volver a las cinco naturalezas?',
    },
    fire: {
      name: 'Fuego',
      principle: 'Intensidad',
      traits: ['Valor', 'Convicción', 'Iniciativa'],
      description:
        'Ante la quietud engañosa de la isla, una brasa insiste en moverse. El Fuego es intención que ganó calor: el valor de actuar mientras la duda sigue presente. Su naturaleza pregunta hacia dónde va la llama, tanto como con qué intensidad arde.',
      reflection: 'Cuando la vacilación se acumula, ¿qué brasa te hace dar el primer paso?',
      confirmation:
        'Has elegido Fuego. ¿Quieres marcar tu lugar en el círculo con la brasa de la intención?',
      established:
        'El Fuego encontró su brasa. {resonance} nutre tu Tao; {antithesis} es su Antítesis. Que la llama lleve un propósito.',
      release:
        'Estás a punto de liberar Fuego. Puedes dejar una brasa sin negar el calor que te dio. ¿Volver a las cinco naturalezas?',
    },
    earth: {
      name: 'Tierra',
      principle: 'Estabilidad',
      traits: ['Paciencia', 'Perseverancia', 'Constancia'],
      description:
        'Bajo las flores imposibles de Shinsenkyo está el suelo que las sostiene. La Tierra es el trabajo silencioso de sostener: permanecer durante el cambio, soportar el peso y dejar que se forme una base antes de alcanzar lo alto.',
      reflection: 'Mientras todo cambia a tu alrededor, ¿qué eliges mantener firme?',
      confirmation:
        'Has elegido Tierra. ¿Quieres marcar tu lugar en el círculo con paciencia y unos cimientos firmes?',
      established:
        'La Tierra se asentó en el círculo. {resonance} nutre tu Tao; {antithesis} es su Antítesis. Hay fuerza bajo las flores.',
      release:
        'Estás a punto de liberar Tierra. Un cimiento puede sostener un capítulo sin sostener todos los siguientes. ¿Volver a las cinco naturalezas?',
    },
    metal: {
      name: 'Metal',
      principle: 'Disciplina',
      traits: ['Precisión', 'Contención', 'Claridad'],
      description:
        'La hoja de un Asaemon sugiere algo más que un filo: un gesto medido, una pausa, una línea sostenida con cuidado. El Metal es refinamiento. Da forma a la intención al reconocer qué conservar y qué dejar partir.',
      reflection: 'Antes del gesto, ¿reconoces el instante que pide contención?',
      confirmation:
        'Has elegido Metal. ¿Quieres marcar tu lugar en el círculo con precisión y un filo mesurado?',
      established:
        'El Metal encontró su forma. {resonance} nutre tu Tao; {antithesis} es su Antítesis. Un filo cobra sentido mediante la contención.',
      release:
        'Estás a punto de liberar Metal. Dejar una hoja puede ser tan deliberado como darle forma. ¿Volver a las cinco naturalezas?',
    },
    water: {
      name: 'Agua',
      principle: 'Sabiduría',
      traits: ['Observación', 'Intuición', 'Serenidad'],
      description:
        'Las aguas de Shinsenkyo no ofrecen un camino recto. El Agua escucha la forma de la orilla, se reúne en las profundidades y avanza cuando se abre un paso. Ceder en un punto puede ser la manera de continuar en otro.',
      reflection:
        'Antes de insistir contra un obstáculo, ¿percibes la corriente que pasa a su alrededor?',
      confirmation:
        'Has elegido Agua. ¿Quieres marcar tu lugar en el círculo con profundidad, percepción y un camino que fluye?',
      established:
        'El Agua encontró su curso. {resonance} nutre tu Tao; {antithesis} es su Antítesis. La corriente puede ceder y seguir adelante.',
      release:
        'Estás a punto de liberar Agua. Una corriente puede cambiar de curso sin perder el mar. ¿Volver a las cinco naturalezas?',
    },
  },
};

export default es;
