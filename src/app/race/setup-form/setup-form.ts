import { Component, output, signal, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../../services/storage.service';

type EditorMode = 'textarea' | 'list';

@Component({
  selector: 'app-setup-form',
  imports: [FormsModule],
  templateUrl: './setup-form.html',
  styleUrl: './setup-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SetupForm {
  private readonly storage = inject(StorageService);

  readonly namesSubmitted = output<string[]>();

  protected readonly namesInput = signal<string>('');
  protected readonly errorMessage = signal<string>('');
  protected readonly editorMode = signal<EditorMode>('textarea');
  protected readonly namesList = signal<string[]>([]);

  protected readonly hasLastNames = computed(() => this.storage.getLastNames() !== null);

  protected handleSubmit(): void {
    let names: string[];

    if (this.editorMode() === 'textarea') {
      const input = this.namesInput().trim();

      if (!input) {
        this.errorMessage.set('Please enter at least 2 names');
        return;
      }

      names = input
        .split('\n')
        .map(name => name.trim())
        .filter(name => name.length > 0);
    } else {
      names = this.namesList().filter(name => name.trim().length > 0);
    }

    if (names.length < 2) {
      this.errorMessage.set('Please enter at least 2 names');
      return;
    }

    if (names.length > 30) {
      this.errorMessage.set('Maximum 30 participants allowed');
      return;
    }

    this.errorMessage.set('');
    this.storage.saveLastNames(names);
    this.namesSubmitted.emit(names);
  }

  protected updateNames(value: string): void {
    this.namesInput.set(value);
    this.errorMessage.set('');
  }

  protected handleLoadLastNames(): void {
    const lastNames = this.storage.getLastNames();
    if (lastNames) {
      if (this.editorMode() === 'textarea') {
        this.namesInput.set(lastNames.join('\n'));
      } else {
        this.namesList.set([...lastNames]);
      }
      this.errorMessage.set('');
    }
  }

  protected handleExportNames(): void {
    const names = this.editorMode() === 'textarea'
      ? this.namesInput().split('\n').map(n => n.trim()).filter(n => n.length > 0)
      : this.namesList().filter(n => n.trim().length > 0);

    if (names.length === 0) {
      this.errorMessage.set('No names to export');
      return;
    }

    const jsonString = JSON.stringify({ names }, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'horse-race-names.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  protected handleImportNames(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonString = e.target?.result as string;
        const names = this.storage.importNames(jsonString);

        if (names) {
          if (this.editorMode() === 'textarea') {
            this.namesInput.set(names.join('\n'));
          } else {
            this.namesList.set([...names]);
          }
          this.errorMessage.set('');
        } else {
          this.errorMessage.set('Invalid file format. Expected JSON with names array.');
        }
      } catch (error) {
        this.errorMessage.set('Failed to import names. Please check file format.');
      }
    };
    reader.readAsText(file);

    // Reset input so same file can be selected again
    input.value = '';
  }

  protected toggleEditorMode(): void {
    if (this.editorMode() === 'textarea') {
      // Switch to list mode: convert textarea to array
      const names = this.namesInput()
        .split('\n')
        .map(n => n.trim())
        .filter(n => n.length > 0);
      this.namesList.set(names.length > 0 ? names : ['']);
      this.editorMode.set('list');
    } else {
      // Switch to textarea mode: convert array to text
      const names = this.namesList().filter(n => n.trim().length > 0);
      this.namesInput.set(names.join('\n'));
      this.editorMode.set('textarea');
    }
    this.errorMessage.set('');
  }

  protected updateNameAtIndex(index: number, value: string): void {
    const names = [...this.namesList()];
    names[index] = value;
    this.namesList.set(names);
    this.errorMessage.set('');
  }

  protected removeNameAtIndex(index: number): void {
    const names = this.namesList().filter((_, i) => i !== index);
    this.namesList.set(names.length > 0 ? names : ['']);
    this.errorMessage.set('');
  }

  protected addEmptyName(): void {
    this.namesList.set([...this.namesList(), '']);
  }
}
