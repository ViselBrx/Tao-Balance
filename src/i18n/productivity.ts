import { TaskPriority } from '../core/productivity';
import { TaoElement } from '../core/tao';

export interface ProductivityCopy {
  navigation: string;
  timer: string;
  tasks: string;
  insights: string;
  newTask: string;
  title: string;
  placeholder: string;
  add: string;
  priority: string;
  priorities: Record<TaskPriority, string>;
  pending: string;
  completed: string;
  options: string;
  edit: string;
  remove: string;
  removeTitle: string;
  removeDetail: string;
  cancel: string;
  completeTask: string;
  reopenTask: string;
  editTitle: string;
  invalidTitle: string;
  sessionTask: string;
  noTask: string;
  taskLocked: string;
  focusTime: string;
  completedSessions: string;
  taskCompletions: string;
  interruptedSessions: string;
  allTime: string;
  period: string;
  sevenDays: string;
  thirtyDays: string;
  chart: string;
  values: string;
  day: string;
  time: string;
  minutes: string;
  hours: string;
  progress: string;
  measurement: string;
  saveError: string;
  nature: Record<
    TaoElement,
    { empty: string; completed: string; reflection: string; progress: string }
  >;
}

export const productivityEn: ProductivityCopy = {
  navigation: 'Your place in the circle',
  timer: 'Tao Timer',
  tasks: 'Tao Tasks',
  insights: 'Tao Insights',
  newTask: 'New task',
  title: 'Task',
  placeholder: 'e.g. Review form validation',
  add: 'Create task',
  priority: 'Priority',
  priorities: { high: 'High', normal: 'Normal', low: 'Low' },
  pending: 'Pending',
  completed: 'Completed',
  options: 'Actions',
  edit: 'Rename',
  remove: 'Delete',
  removeTitle: 'Release this task?',
  removeDetail:
    '“{title}” will leave your task list. Its recorded focus time stays in Tao Insights.',
  cancel: 'Keep it',
  completeTask: 'Complete {title}',
  reopenTask: 'Reopen {title}',
  editTitle: 'Give this intention a new name',
  invalidTitle: 'Write a task with 1 to 200 characters.',
  sessionTask: 'Task (optional)',
  noTask: 'No task',
  taskLocked: 'The task stays linked until this session ends.',
  focusTime: 'Focus time',
  completedSessions: 'Sessions completed',
  taskCompletions: 'Task completions',
  interruptedSessions: 'Sessions ended early',
  allTime: 'Focus since your first passage',
  period: 'Period',
  sevenDays: 'Last 7 days',
  thirtyDays: 'Last 30 days',
  chart: 'Focus along the days',
  values: 'Read daily values',
  day: 'Day',
  time: 'Focus',
  minutes: 'min',
  hours: 'h',
  progress: '{done} of {total} tasks completed',
  measurement:
    'Only time in Tao Timer sessions is counted. Pauses stay outside the sum. Reopening and completing a task records another completion. Everything stays on this device.',
  saveError:
    'This record could not take root: VS Code could not save your tasks or focus time. Try again.',
  nature: {
    wood: {
      empty: 'The clearing is open. Name the first branch you want to grow.',
      completed: 'A branch has found its form. Leave room for the next to grow.',
      reflection: 'Growth can be seen in the rings already formed; it does not need a race.',
      progress: 'Branches and leaves',
    },
    fire: {
      empty: 'The ember waits for a purpose. Give your first task a name.',
      completed: 'This ember has served its purpose. Let the heat settle before the next.',
      reflection:
        'These embers trace where your attention rested. No flame needs to burn without pause.',
      progress: 'A passage of flames',
    },
    earth: {
      empty: 'There is room for a first stone. Name the foundation you want to lay.',
      completed: 'One stone is settled. Your foundation has another layer.',
      reflection: 'Each layer bears the work that came before it. The ground keeps no ranking.',
      progress: 'Mineral layers',
    },
    metal: {
      empty: 'The gesture has not yet been drawn. Give the first line a name.',
      completed: 'The line is complete. Set down the edge before choosing another.',
      reflection: 'The shape of your attention appears one measured gesture at a time.',
      progress: 'Geometric facets',
    },
    water: {
      empty: 'The shore is quiet. Name the passage you want to follow.',
      completed: 'One current has reached its shore. Take a breath before the next crossing.',
      reflection: 'The current leaves a trace without asking every day to follow the same course.',
      progress: 'Flowing waves',
    },
  },
};

export const productivityPt: ProductivityCopy = {
  navigation: 'Seu lugar no círculo',
  timer: 'Tao Timer',
  tasks: 'Tao Tasks',
  insights: 'Tao Insights',
  newTask: 'Nova tarefa',
  title: 'Tarefa',
  placeholder: 'Ex.: revisar a validação do formulário',
  add: 'Criar tarefa',
  priority: 'Prioridade',
  priorities: { high: 'Alta', normal: 'Normal', low: 'Baixa' },
  pending: 'Pendentes',
  completed: 'Concluídas',
  options: 'Ações',
  edit: 'Renomear',
  remove: 'Excluir',
  removeTitle: 'Liberar esta tarefa?',
  removeDetail:
    '“{title}” sairá da sua lista. O tempo de foco registrado permanece no Tao Insights.',
  cancel: 'Manter',
  completeTask: 'Concluir {title}',
  reopenTask: 'Reabrir {title}',
  editTitle: 'Dê outro nome a esta intenção',
  invalidTitle: 'Escreva uma tarefa com 1 a 200 caracteres.',
  sessionTask: 'Tarefa (opcional)',
  noTask: 'Sem tarefa',
  taskLocked: 'A tarefa fica vinculada até o fim desta sessão.',
  focusTime: 'Tempo de foco',
  completedSessions: 'Sessões concluídas',
  taskCompletions: 'Conclusões de tarefas',
  interruptedSessions: 'Sessões encerradas antes do fim',
  allTime: 'Foco desde a primeira travessia',
  period: 'Período',
  sevenDays: 'Últimos 7 dias',
  thirtyDays: 'Últimos 30 dias',
  chart: 'O foco ao longo dos dias',
  values: 'Ler os valores por dia',
  day: 'Dia',
  time: 'Foco',
  minutes: 'min',
  hours: 'h',
  progress: '{done} de {total} tarefas concluídas',
  measurement:
    'Conta apenas o tempo das sessões do Tao Timer. As pausas ficam fora da soma. Reabrir e concluir uma tarefa registra outra conclusão. Tudo permanece neste dispositivo.',
  saveError:
    'Este registro não pôde criar raízes: o VS Code não conseguiu salvar suas tarefas ou seu tempo de foco. Tente novamente.',
  nature: {
    wood: {
      empty: 'A clareira está aberta. Dê nome ao primeiro ramo que deseja cultivar.',
      completed: 'Um ramo encontrou sua forma. Deixe espaço para o próximo crescer.',
      reflection:
        'O crescimento pode ser visto nos anéis já formados; ele não precisa de uma corrida.',
      progress: 'Galhos e folhas',
    },
    fire: {
      empty: 'A brasa espera um propósito. Dê um nome à sua primeira tarefa.',
      completed: 'Esta brasa cumpriu seu propósito. Deixe o calor assentar antes da próxima.',
      reflection:
        'Estas brasas mostram onde sua atenção repousou. Nenhuma chama precisa arder sem pausa.',
      progress: 'Uma passagem de chamas',
    },
    earth: {
      empty: 'Há espaço para a primeira pedra. Dê nome ao fundamento que deseja assentar.',
      completed: 'Uma pedra está firme. Seu fundamento ganhou outra camada.',
      reflection: 'Cada camada sustenta o trabalho anterior. O chão não guarda classificações.',
      progress: 'Camadas minerais',
    },
    metal: {
      empty: 'O gesto ainda não foi traçado. Dê um nome à primeira linha.',
      completed: 'A linha está completa. Pouse a lâmina antes de escolher outra.',
      reflection: 'A forma da sua atenção aparece em um gesto medido de cada vez.',
      progress: 'Facetas geométricas',
    },
    water: {
      empty: 'A margem está quieta. Dê nome à travessia que deseja seguir.',
      completed: 'Uma corrente alcançou a margem. Respire antes da próxima travessia.',
      reflection: 'A corrente deixa um traço sem exigir que todos os dias sigam o mesmo curso.',
      progress: 'Ondas em movimento',
    },
  },
};

export const productivityEs: ProductivityCopy = {
  navigation: 'Tu lugar en el círculo',
  timer: 'Tao Timer',
  tasks: 'Tao Tasks',
  insights: 'Tao Insights',
  newTask: 'Nueva tarea',
  title: 'Tarea',
  placeholder: 'P. ej. revisar la validación del formulario',
  add: 'Crear tarea',
  priority: 'Prioridad',
  priorities: { high: 'Alta', normal: 'Normal', low: 'Baja' },
  pending: 'Pendientes',
  completed: 'Completadas',
  options: 'Acciones',
  edit: 'Renombrar',
  remove: 'Eliminar',
  removeTitle: '¿Liberar esta tarea?',
  removeDetail:
    '“{title}” saldrá de tu lista. El tiempo de concentración registrado permanece en Tao Insights.',
  cancel: 'Conservar',
  completeTask: 'Completar {title}',
  reopenTask: 'Reabrir {title}',
  editTitle: 'Da otro nombre a esta intención',
  invalidTitle: 'Escribe una tarea de 1 a 200 caracteres.',
  sessionTask: 'Tarea (opcional)',
  noTask: 'Sin tarea',
  taskLocked: 'La tarea queda vinculada hasta el final de esta sesión.',
  focusTime: 'Tiempo de concentración',
  completedSessions: 'Sesiones completadas',
  taskCompletions: 'Finalizaciones de tareas',
  interruptedSessions: 'Sesiones terminadas antes del final',
  allTime: 'Concentración desde la primera travesía',
  period: 'Periodo',
  sevenDays: 'Últimos 7 días',
  thirtyDays: 'Últimos 30 días',
  chart: 'La concentración a lo largo de los días',
  values: 'Leer los valores diarios',
  day: 'Día',
  time: 'Concentración',
  minutes: 'min',
  hours: 'h',
  progress: '{done} de {total} tareas completadas',
  measurement:
    'Solo cuenta el tiempo de las sesiones de Tao Timer. Las pausas quedan fuera de la suma. Reabrir y completar una tarea registra otra finalización. Todo permanece en este dispositivo.',
  saveError:
    'Este registro no pudo echar raíces: VS Code no pudo guardar tus tareas o tu tiempo de concentración. Inténtalo de nuevo.',
  nature: {
    wood: {
      empty: 'El claro está abierto. Nombra la primera rama que deseas cultivar.',
      completed: 'Una rama encontró su forma. Deja espacio para que crezca la siguiente.',
      reflection: 'El crecimiento se ve en los anillos ya formados; no necesita una carrera.',
      progress: 'Ramas y hojas',
    },
    fire: {
      empty: 'La brasa espera un propósito. Da un nombre a tu primera tarea.',
      completed:
        'Esta brasa cumplió su propósito. Deja que el calor se asiente antes de la siguiente.',
      reflection:
        'Estas brasas muestran dónde descansó tu atención. Ninguna llama necesita arder sin pausa.',
      progress: 'Un paso de llamas',
    },
    earth: {
      empty: 'Hay espacio para una primera piedra. Nombra el cimiento que deseas asentar.',
      completed: 'Una piedra está firme. Tu cimiento ganó otra capa.',
      reflection: 'Cada capa sostiene el trabajo anterior. El suelo no guarda clasificaciones.',
      progress: 'Capas minerales',
    },
    metal: {
      empty: 'El gesto todavía no se ha trazado. Da un nombre a la primera línea.',
      completed: 'La línea está completa. Deja la hoja antes de elegir otra.',
      reflection: 'La forma de tu atención aparece en un gesto medido a la vez.',
      progress: 'Facetas geométricas',
    },
    water: {
      empty: 'La orilla está quieta. Nombra la travesía que deseas seguir.',
      completed: 'Una corriente llegó a la orilla. Respira antes de la siguiente travesía.',
      reflection:
        'La corriente deja una huella sin exigir que todos los días sigan el mismo curso.',
      progress: 'Ondas en movimiento',
    },
  },
};
