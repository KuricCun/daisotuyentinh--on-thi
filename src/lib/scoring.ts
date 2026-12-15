import type {
  ChoiceKey,
  ExamGradingResult,
  ExamQuestion,
  QuestionGradeDetail,
} from '../types/exam';

export const MAX_SCORE = 10;
export const PENALTY_RATIO = 0.2; // Mỗi câu sai bị trừ 1/5 số điểm của câu đó

export function gradeExam(
  examId: string,
  questions: ExamQuestion[],
  answers: Record<string, ChoiceKey | undefined>
): ExamGradingResult {
  const totalQuestions = questions.length;
  const pointPerQuestion = totalQuestions > 0 ? MAX_SCORE / totalQuestions : 0;
  const penaltyPerWrong = pointPerQuestion * PENALTY_RATIO;

  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const details: QuestionGradeDetail[] = questions.map((q) => {
    const selected = answers[q.id];
    if (!selected) {
      blankCount += 1;
      return {
        questionId: q.id,
        questionNumber: q.number,
        status: 'blank',
        selected: undefined,
        correctKey: q.correctKey,
        delta: 0,
      };
    }

    if (selected === q.correctKey) {
      correctCount += 1;
      return {
        questionId: q.id,
        questionNumber: q.number,
        status: 'correct',
        selected,
        correctKey: q.correctKey,
        delta: pointPerQuestion,
      };
    }

    wrongCount += 1;
    return {
      questionId: q.id,
      questionNumber: q.number,
      status: 'wrong',
      selected,
      correctKey: q.correctKey,
      delta: -penaltyPerWrong,
    };
  });

  const earnedPoints = correctCount * pointPerQuestion;
  const deductedPoints = wrongCount * penaltyPerWrong;
  const rawScore = earnedPoints - deductedPoints;
  const finalScore = Math.max(0, Math.round(rawScore * 100) / 100);

  return {
    examId,
    totalQuestions,
    correctCount,
    wrongCount,
    blankCount,
    earnedPoints,
    deductedPoints,
    rawScore,
    finalScore,
    pointPerQuestion,
    penaltyPerWrong,
    details,
  };
}
