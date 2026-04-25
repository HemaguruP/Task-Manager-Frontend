import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../../core/services/task.service';
import { AuthService } from '../../../core/services/auth.service';
import { TaskItem } from '../../../shared/models/task.model';

type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss'
})
export class TasksPageComponent implements OnInit {
  tasks: TaskItem[] = [];
  loading = true;
  filter: FilterType = 'all';
  searchQuery = '';
  sidebarOpen = false;

  showAddModal = false;
  addForm: FormGroup;
  addLoading = false;

  editingTask: TaskItem | null = null;
  editForm: FormGroup;
  editLoading = false;

  deleteConfirmId: number | null = null;

  username = '';

  constructor(
    private taskService: TaskService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.addForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: ['']
    });
    this.editForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      isCompleted: [false]
    });
  }

  ngOnInit() {
    this.username = this.authService.getUsername();
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.taskService.getAll().subscribe({
      next: (tasks) => { this.tasks = tasks; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  get filteredTasks(): TaskItem[] {
    let list = this.tasks;
    if (this.filter === 'active') list = list.filter(t => !t.isCompleted);
    if (this.filter === 'completed') list = list.filter(t => t.isCompleted);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    return list;
  }

  get completedCount() { return this.tasks.filter(t => t.isCompleted).length; }
  get activeCount() { return this.tasks.filter(t => !t.isCompleted).length; }
  get totalCount() { return this.tasks.length; }
  get progressPercent() { return this.totalCount ? Math.round((this.completedCount / this.totalCount) * 100) : 0; }

  setFilter(f: FilterType) { this.filter = f; }

  openAddModal() {
    this.addForm.reset();
    this.showAddModal = true;
  }

  closeAddModal() { this.showAddModal = false; }

  submitAdd() {
    if (this.addForm.invalid) { this.addForm.markAllAsTouched(); return; }
    this.addLoading = true;
    this.taskService.create(this.addForm.value).subscribe({
      next: (task) => {
        this.tasks.unshift(task);
        this.addLoading = false;
        this.showAddModal = false;
      },
      error: () => { this.addLoading = false; }
    });
  }

  openEdit(task: TaskItem) {
    this.editingTask = task;
    this.editForm.patchValue({ title: task.title, description: task.description, isCompleted: task.isCompleted });
  }

  closeEdit() { this.editingTask = null; }

  submitEdit() {
    if (!this.editingTask || this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    this.editLoading = true;
    this.taskService.update(this.editingTask.id, this.editForm.value).subscribe({
      next: (updated) => {
        const idx = this.tasks.findIndex(t => t.id === updated.id);
        if (idx > -1) this.tasks[idx] = updated;
        this.editLoading = false;
        this.editingTask = null;
      },
      error: () => { this.editLoading = false; }
    });
  }

  toggleComplete(task: TaskItem) {
    this.taskService.update(task.id, {
      title: task.title,
      description: task.description,
      isCompleted: !task.isCompleted
    }).subscribe({
      next: (updated) => {
        const idx = this.tasks.findIndex(t => t.id === updated.id);
        if (idx > -1) this.tasks[idx] = updated;
      }
    });
  }

  confirmDelete(id: number) { this.deleteConfirmId = id; }
  cancelDelete() { this.deleteConfirmId = null; }

  doDelete() {
    if (this.deleteConfirmId === null) return;
    const id = this.deleteConfirmId;
    this.taskService.delete(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.deleteConfirmId = null;
      }
    });
  }

  logout() { this.authService.logout(); }

  getInitials(name: string): string {
    return name.charAt(0).toUpperCase();
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
