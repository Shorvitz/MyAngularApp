export interface Task {
    id: number;
    title: string;
    description?: string;
    priority: 'נמוכה' | 'בינונית' | 'גבוהה';
    dueDate: Date;
    status: 'ממתינה' | 'בתהליך' | 'הושלמה';
}