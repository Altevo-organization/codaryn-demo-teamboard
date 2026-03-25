export const team = {
  name: 'Équipe Orbit',
  description: 'Startup · Développement produit',
  memberCount: 4,
}

export type Priority = 'Critique' | 'Haute' | 'Normale' | 'Basse'
export type TaskStatus = 'À faire' | 'En cours' | 'Terminé'
export type MemberStatus = 'En ligne' | 'Occupé' | 'Absent'

export interface Member {
  id: string
  initials: string
  name: string
  role: string
  status: MemberStatus
  email: string
  tasksCount: number
  completedTasks: number
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: Priority
  projectId: string
  projectName: string
  projectColor: string
  assigneeId: string
  dueDate: string
  tags: string[]
  comments: number
  attachments: number
  createdAt: string
}

export interface Project {
  id: string
  name: string
  description: string
  color: string
  progress: number
  status: 'Actif' | 'En pause' | 'Terminé'
  memberIds: string[]
  dueDate: string
  tasksTotal: number
  tasksDone: number
}

export interface Activity {
  id: string
  memberId: string
  memberName: string
  memberInitials: string
  action: string
  target: string
  projectName: string
  time: string
  type: 'task_done' | 'task_created' | 'comment' | 'member_joined' | 'project_created'
}

export const members: Member[] = [
  { id: 'm1', initials: 'AL', name: 'Alexandre Leclerc', role: 'Lead Developer', status: 'En ligne', email: 'alexandre@orbit.io', tasksCount: 8, completedTasks: 14 },
  { id: 'm2', initials: 'MB', name: 'Marie Bertrand', role: 'UI/UX Designer', status: 'Occupé', email: 'marie@orbit.io', tasksCount: 5, completedTasks: 11 },
  { id: 'm3', initials: 'CR', name: 'Charles Renaud', role: 'Full-Stack Developer', status: 'En ligne', email: 'charles@orbit.io', tasksCount: 6, completedTasks: 9 },
  { id: 'm4', initials: 'SL', name: 'Sophie Lambert', role: 'Product Manager', status: 'Absent', email: 'sophie@orbit.io', tasksCount: 4, completedTasks: 18 },
]

export const projects: Project[] = [
  { id: 'p1', name: 'Orbit App v2', description: "Refonte complète de l'application mobile avec nouveau design system et performances améliorées.", color: '#4F7CFF', progress: 62, status: 'Actif', memberIds: ['m1', 'm2', 'm3', 'm4'], dueDate: '30 avr 2025', tasksTotal: 24, tasksDone: 15 },
  { id: 'p2', name: 'API Gateway', description: "Mise en place d'une API Gateway centralisée avec authentification, rate limiting et monitoring.", color: '#8b5cf6', progress: 40, status: 'Actif', memberIds: ['m1', 'm3'], dueDate: '15 mai 2025', tasksTotal: 18, tasksDone: 7 },
  { id: 'p3', name: 'Design System', description: 'Création du design system complet : tokens, composants, documentation Storybook.', color: '#ec4899', progress: 85, status: 'Actif', memberIds: ['m2', 'm4'], dueDate: '10 avr 2025', tasksTotal: 20, tasksDone: 17 },
]

export const tasks: Task[] = [
  // À faire
  { id: 't1', title: 'Intégrer le module de notifications push', description: 'Mettre en place Firebase Cloud Messaging pour les notifications iOS et Android.', status: 'À faire', priority: 'Haute', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm1', dueDate: '15 avr 2025', tags: ['mobile', 'firebase'], comments: 3, attachments: 1, createdAt: '20 mar 2025' },
  { id: 't2', title: 'Maquettes onboarding v2', description: "Revoir le flow d'onboarding pour améliorer le taux d'activation (objectif +20%).", status: 'À faire', priority: 'Haute', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm2', dueDate: '12 avr 2025', tags: ['design', 'ux'], comments: 5, attachments: 3, createdAt: '22 mar 2025' },
  { id: 't3', title: 'Rate limiting par endpoint', description: 'Configurer des limites de requêtes par endpoint et par utilisateur.', status: 'À faire', priority: 'Normale', projectId: 'p2', projectName: 'API Gateway', projectColor: '#8b5cf6', assigneeId: 'm3', dueDate: '20 avr 2025', tags: ['api', 'sécurité'], comments: 1, attachments: 0, createdAt: '23 mar 2025' },
  { id: 't4', title: 'Documentation composants Button', description: 'Documenter toutes les variantes du composant Button dans Storybook.', status: 'À faire', priority: 'Basse', projectId: 'p3', projectName: 'Design System', projectColor: '#ec4899', assigneeId: 'm2', dueDate: '8 avr 2025', tags: ['docs', 'storybook'], comments: 0, attachments: 2, createdAt: '18 mar 2025' },
  { id: 't5', title: 'Roadmap Q2 2025', description: 'Préparer et valider la roadmap produit pour le trimestre Q2.', status: 'À faire', priority: 'Critique', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm4', dueDate: '1 avr 2025', tags: ['product', 'planning'], comments: 8, attachments: 1, createdAt: '15 mar 2025' },
  // En cours
  { id: 't6', title: "Refonte écran d'accueil", description: "Nouveau layout de l'écran d'accueil avec feed personnalisé et widgets.", status: 'En cours', priority: 'Haute', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm2', dueDate: '5 avr 2025', tags: ['design', 'mobile'], comments: 4, attachments: 5, createdAt: '10 mar 2025' },
  { id: 't7', title: 'Authentification JWT + refresh tokens', description: "Implémenter l'auth JWT avec rotation des refresh tokens et blacklist Redis.", status: 'En cours', priority: 'Critique', projectId: 'p2', projectName: 'API Gateway', projectColor: '#8b5cf6', assigneeId: 'm1', dueDate: '3 avr 2025', tags: ['auth', 'sécurité'], comments: 6, attachments: 2, createdAt: '8 mar 2025' },
  { id: 't8', title: 'Tokens de couleur du design system', description: 'Définir et exporter les tokens de couleurs (primary, semantic, neutral) en CSS vars et JSON.', status: 'En cours', priority: 'Haute', projectId: 'p3', projectName: 'Design System', projectColor: '#ec4899', assigneeId: 'm2', dueDate: '2 avr 2025', tags: ['tokens', 'css'], comments: 2, attachments: 1, createdAt: '5 mar 2025' },
  { id: 't9', title: 'Tests E2E parcours utilisateur', description: 'Écrire les tests Playwright pour les parcours critiques : login, onboarding, achat.', status: 'En cours', priority: 'Normale', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm3', dueDate: '10 avr 2025', tags: ['tests', 'playwright'], comments: 3, attachments: 0, createdAt: '12 mar 2025' },
  // Terminé
  { id: 't10', title: 'Setup CI/CD GitHub Actions', description: 'Pipeline de déploiement automatique vers staging et production.', status: 'Terminé', priority: 'Haute', projectId: 'p2', projectName: 'API Gateway', projectColor: '#8b5cf6', assigneeId: 'm1', dueDate: '20 mar 2025', tags: ['devops', 'ci/cd'], comments: 2, attachments: 3, createdAt: '1 mar 2025' },
  { id: 't11', title: 'Composants Card + Badge', description: 'Développement et documentation des composants Card et Badge dans Storybook.', status: 'Terminé', priority: 'Normale', projectId: 'p3', projectName: 'Design System', projectColor: '#ec4899', assigneeId: 'm2', dueDate: '18 mar 2025', tags: ['composants'], comments: 1, attachments: 2, createdAt: '5 mar 2025' },
  { id: 't12', title: 'Audit performances app v1', description: 'Analyse des métriques de performance et identification des points de blocage.', status: 'Terminé', priority: 'Haute', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm3', dueDate: '15 mar 2025', tags: ['performance'], comments: 4, attachments: 1, createdAt: '1 mar 2025' },
  { id: 't13', title: 'Interviews utilisateurs (10 sessions)', description: 'Conduire 10 entretiens utilisateurs pour valider les hypothèses produit.', status: 'Terminé', priority: 'Critique', projectId: 'p1', projectName: 'Orbit App v2', projectColor: '#4F7CFF', assigneeId: 'm4', dueDate: '10 mar 2025', tags: ['research', 'ux'], comments: 7, attachments: 4, createdAt: '20 fév 2025' },
]

export const activities: Activity[] = [
  { id: 'a1', memberId: 'm1', memberName: 'Alexandre Leclerc', memberInitials: 'AL', action: 'a démarré', target: 'Authentification JWT + refresh tokens', projectName: 'API Gateway', time: 'Il y a 1h', type: 'task_done' },
  { id: 'a2', memberId: 'm2', memberName: 'Marie Bertrand', memberInitials: 'MB', action: 'a commenté sur', target: 'Maquettes onboarding v2', projectName: 'Orbit App v2', time: 'Il y a 2h', type: 'comment' },
  { id: 'a3', memberId: 'm3', memberName: 'Charles Renaud', memberInitials: 'CR', action: 'a terminé', target: 'Audit performances app v1', projectName: 'Orbit App v2', time: 'Il y a 3h', type: 'task_done' },
  { id: 'a4', memberId: 'm4', memberName: 'Sophie Lambert', memberInitials: 'SL', action: 'a créé la tâche', target: 'Roadmap Q2 2025', projectName: 'Orbit App v2', time: 'Hier à 17h30', type: 'task_created' },
  { id: 'a5', memberId: 'm2', memberName: 'Marie Bertrand', memberInitials: 'MB', action: 'a terminé', target: 'Composants Card + Badge', projectName: 'Design System', time: 'Hier à 14h15', type: 'task_done' },
  { id: 'a6', memberId: 'm1', memberName: 'Alexandre Leclerc', memberInitials: 'AL', action: 'a terminé', target: 'Setup CI/CD GitHub Actions', projectName: 'API Gateway', time: 'Hier à 11h00', type: 'task_done' },
  { id: 'a7', memberId: 'm4', memberName: 'Sophie Lambert', memberInitials: 'SL', action: 'a terminé', target: 'Interviews utilisateurs (10 sessions)', projectName: 'Orbit App v2', time: '22 mars', type: 'task_done' },
  { id: 'a8', memberId: 'm3', memberName: 'Charles Renaud', memberInitials: 'CR', action: 'a rejoint le projet', target: 'API Gateway', projectName: 'API Gateway', time: '20 mars', type: 'member_joined' },
]

export const memberColors: Record<string, string> = {
  m1: '#4F7CFF',
  m2: '#ec4899',
  m3: '#8b5cf6',
  m4: '#10b981',
}
