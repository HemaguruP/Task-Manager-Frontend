export interface TaskItem {
  id: number;
  title: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
  userId: number;
}

export interface TaskCreateDto {
  title: string;
  description: string;
}

export interface TaskUpdateDto {
  title: string;
  description: string;
  isCompleted: boolean;
}
