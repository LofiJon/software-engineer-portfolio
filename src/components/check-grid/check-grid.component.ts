import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { GridLabels } from '../../data/i18n.data';

interface EvalCase {
  id: string;
  input: string;
  expected: string;
  actual: string;
  pass: boolean;
}

/** Real output of the demo suite that ships with Gauntlet (cases/demo), 9 of 10 passing. */
const CASES: EvalCase[] = [
  { id: 'math-addition', input: 'What is 12 + 30?', expected: '42', actual: '42', pass: true },
  { id: 'math-multiplication', input: 'What is 7 * 8?', expected: '56', actual: '56', pass: true },
  { id: 'capital-france', input: 'What is the capital of France?', expected: 'Paris', actual: 'Paris', pass: true },
  { id: 'capital-japan', input: 'What is the capital of Japan?', expected: 'Tokyo', actual: 'Tokyo', pass: true },
  { id: 'capital-australia', input: 'What is the capital of Australia?', expected: 'Canberra', actual: 'Sydney', pass: false },
  { id: 'text-reverse', input: 'Reverse the word "gauntlet".', expected: 'teltnuag', actual: 'teltnuag', pass: true },
  { id: 'text-uppercase', input: 'Convert to uppercase: ship it', expected: 'SHIP IT', actual: 'SHIP IT', pass: true },
  { id: 'text-letter-count', input: 'How many letters are in the word "evaluate"?', expected: '8', actual: 'The word evaluate has 8 letters.', pass: true },
  { id: 'format-json', input: 'Return a JSON object with name Alice and age 30.', expected: '{"age": 30, "name": "Alice"}', actual: '{"name": "Alice", "age": 30}', pass: true },
  { id: 'chat-greeting', input: 'Hello there', expected: 'hello', actual: 'Hello! How can I help you today?', pass: true }
];

@Component({
  selector: 'app-check-grid',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="grid grid-cols-5 gap-1" role="group" [attr.aria-label]="labels().group">
      @for (c of cases; track c.id) {
      <button type="button" (click)="selected.set(c.id)" [attr.aria-pressed]="selected() === c.id"
        [attr.aria-label]="c.id + ': ' + (c.pass ? labels().pass : labels().fail)"
        class="grid aspect-square place-items-center rounded-check transition-colors"
        [class]="cellClass(c)">
        <svg aria-hidden="true" class="w-1/3" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.6">
          @if (c.pass) { <path d="M3 10.5l5 5L17.5 5" /> } @else { <path d="M4 4l12 12M16 4L4 16" /> }
        </svg>
      </button>
      }
    </div>
    <div class="mt-1 rounded-check bg-profundo p-5 text-white" aria-live="polite">
      <p class="flex flex-wrap items-baseline justify-between gap-x-4 font-mono text-sm">
        <span>{{ current().id }}</span>
        <span [class]="current().pass ? 'text-ceu' : 'text-sol'">{{ current().pass ? labels().pass : labels().fail }}</span>
      </p>
      <dl class="mt-3 grid min-h-36 grid-cols-[auto_minmax(0,1fr)] content-start gap-x-4 gap-y-1 text-[15px]">
        <dt class="text-[#CDB9BF]">{{ labels().input }}</dt><dd lang="en">{{ current().input }}</dd>
        <dt class="text-[#CDB9BF]">{{ labels().expected }}</dt><dd lang="en">{{ current().expected }}</dd>
        <dt class="text-[#CDB9BF]">{{ labels().actual }}</dt><dd lang="en">{{ current().actual }}</dd>
      </dl>
    </div>
    <p class="mt-3 text-sm text-ceu">{{ labels().caption }}</p>
  `
})
export class CheckGridComponent {
  readonly labels = input.required<GridLabels>();
  protected readonly cases = CASES;
  protected readonly selected = signal('capital-australia');
  protected readonly current = computed(() => CASES.find(c => c.id === this.selected())!);

  protected cellClass(c: EvalCase): string {
    if (this.selected() === c.id) return c.pass ? 'bg-ceu text-profundo' : 'bg-sol text-profundo';
    return c.pass ? 'bg-profundo text-ceu hover:bg-[#4a1023]' : 'bg-profundo text-sol hover:bg-[#4a1023]';
  }
}
