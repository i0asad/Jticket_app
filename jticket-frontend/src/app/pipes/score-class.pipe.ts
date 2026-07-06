import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'scoreClass',
  standalone: true
})
export class ScoreClassPipe implements PipeTransform {
  transform(score: number): string {
    if (score >= 80) return 'score-high';
    if (score >= 40) return 'score-medium';
    return 'score-low';
  }
}
