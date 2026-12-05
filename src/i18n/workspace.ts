export interface WorkspaceCopy {
  previous: string;
  next: string;
  showing: string;
  searchTasks: string;
  noResults: string;
  tao: string;
  timer: string;
  tasks: string;
  insights: string;
  timerHint: string;
  tasksHint: string;
  insightsHint: string;
  moreOptions: string;
  sessionRunning: string;
  sessionPaused: string;
  focusTask: string;
  details: string;
}

export const workspaceEn: WorkspaceCopy = {
  previous: 'Previous',
  next: 'Next',
  showing: '{start}–{end} of {total}',
  searchTasks: 'Search tasks',
  noResults: 'No tasks found.',
  tao: 'My Tao',
  timer: 'Timer',
  tasks: 'Tasks',
  insights: 'Insights',
  timerHint: 'Choose a duration and start. You can link a task if you want.',
  tasksHint: 'Organize your tasks and choose one for your next session.',
  insightsHint: 'See the focus time and completions recorded in your sessions.',
  moreOptions: 'More options',
  sessionRunning: 'Timer running · return to session',
  sessionPaused: 'Timer paused · return to session',
  focusTask: 'Use in timer',
  details: 'About these records',
};

export const workspacePt: WorkspaceCopy = {
  previous: 'Anterior',
  next: 'Próxima',
  showing: '{start}–{end} de {total}',
  searchTasks: 'Buscar tarefas',
  noResults: 'Nenhuma tarefa encontrada.',
  tao: 'Meu Tao',
  timer: 'Cronômetro',
  tasks: 'Tarefas',
  insights: 'Estatísticas',
  timerHint: 'Escolha a duração e inicie. Se quiser, vincule uma tarefa.',
  tasksHint: 'Organize suas tarefas e escolha uma para a próxima sessão.',
  insightsHint: 'Veja o tempo de foco e as conclusões registrados nas suas sessões.',
  moreOptions: 'Mais opções',
  sessionRunning: 'Cronômetro em andamento · voltar à sessão',
  sessionPaused: 'Cronômetro pausado · voltar à sessão',
  focusTask: 'Usar no cronômetro',
  details: 'Sobre estes registros',
};

export const workspaceEs: WorkspaceCopy = {
  previous: 'Anterior',
  next: 'Siguiente',
  showing: '{start}–{end} de {total}',
  searchTasks: 'Buscar tareas',
  noResults: 'No se encontraron tareas.',
  tao: 'Mi Tao',
  timer: 'Temporizador',
  tasks: 'Tareas',
  insights: 'Estadísticas',
  timerHint: 'Elige la duración y empieza. Puedes vincular una tarea si quieres.',
  tasksHint: 'Organiza tus tareas y elige una para la próxima sesión.',
  insightsHint: 'Consulta el tiempo de concentración y las finalizaciones de tus sesiones.',
  moreOptions: 'Más opciones',
  sessionRunning: 'Temporizador en marcha · volver a la sesión',
  sessionPaused: 'Temporizador pausado · volver a la sesión',
  focusTask: 'Usar en temporizador',
  details: 'Sobre estos registros',
};
