import { COMPUTATION_CHAPTERS } from '../data/computations';
import { THEORY_CHAPTERS } from '../data/theory';
import type { Exam, ExamGradingResult, TopicId } from '../types/exam';

export interface ChapterRecommendation {
  topicId: TopicId;
  title: string;
  titleEn: string;
  totalInExam: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  missedCount: number;
  missedQuestionNumbers: number[];
  quizCount: number;
  exerciseCount: number;
}

export interface TopicRecommendationMeta {
  topicId: TopicId;
  title: string;
  titleEn: string;
  quizCount: number;
  exerciseCount: number;
}

const THEORY_MAP = new Map(THEORY_CHAPTERS.map((ch) => [ch.id, ch]));
const COMPUTATION_MAP = new Map(COMPUTATION_CHAPTERS.map((ch) => [ch.id, ch]));
const CHAPTER_ORDER = new Map<TopicId, number>(
  THEORY_CHAPTERS.map((ch, idx) => [ch.id, idx])
);

export function getTopicRecommendationMeta(
  topicId: TopicId
): TopicRecommendationMeta {
  const theory = THEORY_MAP.get(topicId);
  const comp = COMPUTATION_MAP.get(topicId);
  return {
    topicId,
    title: theory?.title ?? comp?.title ?? topicId,
    titleEn: theory?.titleEn ?? comp?.titleEn ?? topicId,
    quizCount: theory?.quizzes.length ?? 0,
    exerciseCount: comp?.exercises.length ?? 0,
  };
}

export function buildExamRecommendations(
  exam: Exam,
  result: ExamGradingResult
): ChapterRecommendation[] {
  const detailMap = new Map(result.details.map((d) => [d.questionId, d]));

  const buckets = new Map<
    TopicId,
    {
      totalInExam: number;
      correctCount: number;
      wrongCount: number;
      blankCount: number;
      missedQuestionNumbers: number[];
    }
  >();

  for (const q of exam.questions) {
    let bucket = buckets.get(q.topic);
    if (!bucket) {
      bucket = {
        totalInExam: 0,
        correctCount: 0,
        wrongCount: 0,
        blankCount: 0,
        missedQuestionNumbers: [],
      };
      buckets.set(q.topic, bucket);
    }

    bucket.totalInExam += 1;
    const status = detailMap.get(q.id)?.status ?? 'blank';
    if (status === 'correct') {
      bucket.correctCount += 1;
    } else if (status === 'wrong') {
      bucket.wrongCount += 1;
      bucket.missedQuestionNumbers.push(q.number);
    } else {
      bucket.blankCount += 1;
      bucket.missedQuestionNumbers.push(q.number);
    }
  }

  const recommendations: ChapterRecommendation[] = [];
  for (const [topicId, bucket] of buckets.entries()) {
    const missedCount = bucket.wrongCount + bucket.blankCount;
    if (missedCount <= 0) continue;

    const meta = getTopicRecommendationMeta(topicId);
    recommendations.push({
      topicId,
      title: meta.title,
      titleEn: meta.titleEn,
      totalInExam: bucket.totalInExam,
      correctCount: bucket.correctCount,
      wrongCount: bucket.wrongCount,
      blankCount: bucket.blankCount,
      missedCount,
      missedQuestionNumbers: [...bucket.missedQuestionNumbers].sort((a, b) => a - b),
      quizCount: meta.quizCount,
      exerciseCount: meta.exerciseCount,
    });
  }

  recommendations.sort((a, b) => {
    if (b.missedCount !== a.missedCount) return b.missedCount - a.missedCount;
    if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
    return (
      (CHAPTER_ORDER.get(a.topicId) ?? Number.MAX_SAFE_INTEGER) -
      (CHAPTER_ORDER.get(b.topicId) ?? Number.MAX_SAFE_INTEGER)
    );
  });

  return recommendations;
}
