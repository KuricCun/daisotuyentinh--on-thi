import type { Exam, ExamQuestion, QuestionGroup } from '../../types/exam';
import { EXAM_1_HK241 } from './exam1_hk241';
import { EXAM_2_HK242 } from './exam2_hk242';
import { EXAM_3_HK251 } from './exam3_hk251';
import { EXAM_4_HK252 } from './exam4_hk252';
import { EXAM_5_HK253 } from './exam5_hk253';

export const EXAMS: Exam[] = [
  EXAM_1_HK241,
  EXAM_2_HK242,
  EXAM_3_HK251,
  EXAM_4_HK252,
  EXAM_5_HK253,
];

export function getExamById(examId: string): Exam | undefined {
  return EXAMS.find((exam) => exam.id === examId);
}

export interface QuestionWithContext {
  exam: Exam;
  question: ExamQuestion;
  group?: QuestionGroup;
}

export function getQuestionWithContext(questionId: string): QuestionWithContext | undefined {
  for (const exam of EXAMS) {
    const question = exam.questions.find((q) => q.id === questionId);
    if (question) {
      const group = question.groupId
        ? exam.groups.find((g) => g.id === question.groupId)
        : undefined;
      return { exam, question, group };
    }
  }
  return undefined;
}
