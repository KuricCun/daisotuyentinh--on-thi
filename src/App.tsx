import React, { useState } from 'react';
import { EXAMS, getExamById } from './data/exams';
import { LanguageProvider } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import { gradeExam } from './lib/scoring';
import {
  loadExamBests,
  loadExamPracticeMap,
  loadWrongBank,
  removeFromWrongBank,
  saveExamBest,
  syncWrongBankFromGrading,
  upsertWrongBankEntry,
} from './lib/storage';
import type {
  ChoiceKey,
  ExamBestRecord,
  ExamGradingResult,
  TopicId,
  WrongBankEntry,
} from './types/exam';
import {
  ComputationLab,
  type ComputationNavigationTarget,
} from './components/ComputationLab';
import { ExamList } from './components/ExamList';
import { ExamPractice } from './components/ExamPractice';
import { ExamResult } from './components/ExamResult';
import { ExamRunner } from './components/ExamRunner';
import { Navbar, type AppTab } from './components/Navbar';
import { TheoryLab, type TheoryNavigationTarget } from './components/TheoryLab';
import { WrongReview } from './components/WrongReview';

type ExamViewState =
  | { mode: 'list' }
  | { mode: 'running'; examId: string; attemptKey: number }
  | { mode: 'practice'; examId: string }
  | { mode: 'result'; examId: string; result: ExamGradingResult };

function AppContent() {
  const [activeTab, setActiveTab] = useState<AppTab>('exams');
  const [examView, setExamView] = useState<ExamViewState>({ mode: 'list' });
  const [theoryTarget, setTheoryTarget] = useState<TheoryNavigationTarget | null>(
    null
  );
  const [computationTarget, setComputationTarget] =
    useState<ComputationNavigationTarget | null>(null);
  const [wrongBank, setWrongBank] = useState<WrongBankEntry[]>(() =>
    loadWrongBank()
  );
  const [examBests, setExamBests] = useState<Record<string, ExamBestRecord>>(() =>
    loadExamBests()
  );
  const [examPracticeCounts, setExamPracticeCounts] = useState<Record<string, number>>(
    () => {
      const map = loadExamPracticeMap();
      const counts: Record<string, number> = {};
      for (const [id, ans] of Object.entries(map)) {
        counts[id] = Object.keys(ans).length;
      }
      return counts;
    }
  );

  const handleStartExam = (examId: string) => {
    setActiveTab('exams');
    setExamView({ mode: 'running', examId, attemptKey: Date.now() });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartPractice = (examId: string) => {
    setActiveTab('exams');
    setExamView({ mode: 'practice', examId });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const refreshPracticeCounts = () => {
    const map = loadExamPracticeMap();
    const counts: Record<string, number> = {};
    for (const [id, ans] of Object.entries(map)) {
      counts[id] = Object.keys(ans).length;
    }
    setExamPracticeCounts(counts);
  };

  const handleSubmitExam = (
    examId: string,
    answers: Record<string, ChoiceKey | undefined>
  ) => {
    const exam = getExamById(examId);
    if (!exam) return;
    const result = gradeExam(exam.id, exam.questions, answers);
    const updatedBank = syncWrongBankFromGrading(exam.id, result);
    const updatedBests = saveExamBest(exam.id, result.finalScore);
    setWrongBank(updatedBank);
    setExamBests(updatedBests);
    setExamView({ mode: 'result', examId: exam.id, result });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRecordPracticeResult = (
    examId: string,
    questionId: string,
    isCorrect: boolean,
    selected: ChoiceKey
  ) => {
    const updated = isCorrect
      ? removeFromWrongBank(questionId)
      : upsertWrongBankEntry(examId, questionId, selected);
    setWrongBank(updated);
    refreshPracticeCounts();
  };

  const handleMasteredWrongQuestion = (questionId: string) => {
    const updated = removeFromWrongBank(questionId);
    setWrongBank(updated);
  };

  const handleSelectTab = (tab: AppTab) => {
    if (tab === 'exams') {
      refreshPracticeCounts();
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateToTheory = (
    topicId: TopicId,
    subTab: 'cards' | 'quiz' = 'quiz'
  ) => {
    setTheoryTarget((prev) => ({
      topicId,
      subTab,
      requestId: (prev?.requestId ?? 0) + 1,
    }));
    setActiveTab('theory');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNavigateToComputation = (topicId: TopicId) => {
    setComputationTarget((prev) => ({
      topicId,
      requestId: (prev?.requestId ?? 0) + 1,
    }));
    setActiveTab('computations');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const activeExam =
    examView.mode === 'running' ||
    examView.mode === 'result' ||
    examView.mode === 'practice'
      ? getExamById(examView.examId)
      : undefined;

  return (
    <div className="bg-math-canvas min-h-screen text-[#131B2E] transition-colors duration-200 dark:text-slate-100">
      <Navbar
        activeTab={activeTab}
        wrongCount={wrongBank.length}
        onSelectTab={handleSelectTab}
      />

      <main className="pb-12">
        <div
          key={activeTab}
          className="animate-stagger"
          style={{ '--stagger': 0 } as React.CSSProperties}
        >
          {activeTab === 'exams' && (
            <>
              {examView.mode === 'list' && (
                <ExamList
                  exams={EXAMS}
                  examBests={examBests}
                  examPracticeCounts={examPracticeCounts}
                  onStartExam={handleStartExam}
                  onStartPractice={handleStartPractice}
                />
              )}

              {examView.mode === 'running' && activeExam && (
                <ExamRunner
                  key={`${activeExam.id}-${examView.attemptKey}`}
                  exam={activeExam}
                  onSubmit={(answers) => handleSubmitExam(activeExam.id, answers)}
                  onExit={() => setExamView({ mode: 'list' })}
                />
              )}

              {examView.mode === 'practice' && activeExam && (
                <ExamPractice
                  key={`practice-${activeExam.id}`}
                  exam={activeExam}
                  onRecordPracticeResult={handleRecordPracticeResult}
                  onNavigateToTheory={handleNavigateToTheory}
                  onNavigateToComputation={handleNavigateToComputation}
                  onExit={() => {
                    refreshPracticeCounts();
                    setExamView({ mode: 'list' });
                  }}
                />
              )}

              {examView.mode === 'result' && activeExam && (
                <ExamResult
                  exam={activeExam}
                  result={examView.result}
                  onRetry={() => handleStartExam(activeExam.id)}
                  onBackToList={() => setExamView({ mode: 'list' })}
                  onGoToWrongReview={() => handleSelectTab('wrong-review')}
                  onNavigateToTheory={handleNavigateToTheory}
                  onNavigateToComputation={handleNavigateToComputation}
                />
              )}
            </>
          )}

          {activeTab === 'wrong-review' && (
            <WrongReview
              wrongBank={wrongBank}
              onMastered={handleMasteredWrongQuestion}
              onGoToExams={() => {
                setExamView({ mode: 'list' });
                handleSelectTab('exams');
              }}
              onGoToTheory={() => handleSelectTab('theory')}
              onNavigateToTheory={handleNavigateToTheory}
              onNavigateToComputation={handleNavigateToComputation}
            />
          )}

          {activeTab === 'theory' && <TheoryLab navigationTarget={theoryTarget} />}

          {activeTab === 'computations' && (
            <ComputationLab navigationTarget={computationTarget} />
          )}
        </div>
      </main>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
