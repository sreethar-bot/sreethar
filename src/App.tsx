import { useEffect, useState } from 'react';
import { CertificatePage } from './components/CertificatePage';
import { ClassCompletionPage } from './components/ClassCompletionPage';
import { ClassLearningPage } from './components/ClassLearningPage';
import { CoursePage } from './components/CoursePage';
import { Navbar } from './components/Navbar';
import { ProgressDashboard } from './components/ProgressDashboard';
import { StudentHomePage } from './components/StudentHomePage';
import { TypingPracticePage } from './components/TypingPracticePage';
import { WelcomePage } from './components/WelcomePage';
import { COURSE_CLASSES, TOTAL_CLASSES } from './data/courseData';
import {
  AppView,
  ClassResultSummary,
  InProgressClassState,
  StudentData,
} from './types/typing';
import {
  clearStudentData,
  createNewStudentData,
  getCompletedClassCount,
  getHighestUnlockedClassId,
  isClassUnlocked,
  loadStudentData,
  saveInProgressClass,
  saveStudentData,
} from './utils/storage';

export default function App() {
  const [student, setStudent] = useState<StudentData | null>(() => loadStudentData());
  const [view, setView] = useState<AppView>(() => (loadStudentData() ? 'home' : 'welcome'));
  const [selectedClassId, setSelectedClassId] = useState<number>(1);
  const [practiceRunKey, setPracticeRunKey] = useState<number>(0);
  const [resumePractice, setResumePractice] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<ClassResultSummary | null>(null);

  // Scroll to top smoothly on view transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view, selectedClassId]);

  const handleStartJourney = (name: string, nickname: string) => {
    const newStudent = createNewStudentData(name, nickname);
    setStudent(newStudent);
    setSelectedClassId(1);
    setView('home');
  };

  const handleUpdateProfile = (name: string, nickname: string) => {
    if (!student) return;
    const updated: StudentData = {
      ...student,
      name,
      nickname,
    };
    saveStudentData(updated);
    setStudent(updated);
  };

  const handleOpenClass = (classId: number) => {
    if (!student) return;
    if (!isClassUnlocked(classId, student.classProgress)) return;
    setSelectedClassId(classId);
    setView('learn');
  };

  const handleContinueLearning = () => {
    if (!student) return;
    if (
      student.inProgress &&
      isClassUnlocked(student.inProgress.classId, student.classProgress)
    ) {
      setSelectedClassId(student.inProgress.classId);
      setResumePractice(true);
      setPracticeRunKey((k) => k + 1);
      setView('practice');
      return;
    }

    const nextClassId = getHighestUnlockedClassId(student.classProgress);
    setSelectedClassId(nextClassId);
    setView('learn');
  };

  const handleStartPractice = (shouldResume: boolean) => {
    if (!student) return;
    if (!shouldResume && student.inProgress?.classId === selectedClassId) {
      const updated = saveInProgressClass(student, null);
      setStudent(updated);
    }
    setResumePractice(shouldResume);
    setPracticeRunKey((k) => k + 1);
    setView('practice');
  };

  const handleSaveInProgress = (inProgress: InProgressClassState | null) => {
    if (!student) return;
    const updated = saveInProgressClass(student, inProgress);
    setStudent(updated);
  };

  const handleCompleteClass = (summary: ClassResultSummary) => {
    if (!student) return;

    const existing = student.classProgress[summary.classId];
    let updatedStudent: StudentData = {
      ...student,
      inProgress: null,
    };

    if (summary.passed) {
      const updatedProgress = {
        ...student.classProgress,
        [summary.classId]: {
          completed: true,
          stars: Math.max(existing?.stars ?? 0, summary.starsEarned),
          bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, summary.accuracy),
          bestWpm: Math.max(existing?.bestWpm ?? 0, summary.wpm),
          lastCompletedAt: new Date().toISOString(),
        },
      };

      const completedCount = getCompletedClassCount(updatedProgress);
      updatedStudent = {
        ...updatedStudent,
        classProgress: updatedProgress,
        courseCompletedAt:
          completedCount === TOTAL_CLASSES && !student.courseCompletedAt
            ? new Date().toISOString()
            : student.courseCompletedAt,
      };
    }

    saveStudentData(updatedStudent);
    setStudent(updatedStudent);
    setLastResult(summary);
    setView('complete');
  };

  const handleRetryClass = (classId: number) => {
    if (!student) return;
    const updated = saveInProgressClass(student, null);
    setStudent(updated);
    setSelectedClassId(classId);
    setResumePractice(false);
    setPracticeRunKey((k) => k + 1);
    setView('practice');
  };

  const handleSwitchStudent = () => {
    clearStudentData();
    setStudent(null);
    setLastResult(null);
    setSelectedClassId(1);
    setView('welcome');
  };

  if (!student || view === 'welcome') {
    return <WelcomePage onStartJourney={handleStartJourney} />;
  }

  const activeCourseClass =
    COURSE_CLASSES.find((c) => c.id === selectedClassId) ?? COURSE_CLASSES[0];
  const allCompleted = getCompletedClassCount(student.classProgress) === TOTAL_CLASSES;

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-[#0B0718] via-[#0F1230] to-[#0B0718] text-[#F4F3FF]">
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-48 left-1/3 h-96 w-96 rounded-full bg-violet-700/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]"
      />

      <Navbar
        currentView={view}
        onNavigate={(nextView) => setView(nextView)}
        onContinueLearning={handleContinueLearning}
        allCompleted={allCompleted}
      />

      <main className="relative z-10 flex-1">
        {view === 'home' && (
          <StudentHomePage
            student={student}
            onNavigate={(nextView) => setView(nextView)}
            onOpenClass={handleOpenClass}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {view === 'course' && (
          <CoursePage student={student} onSelectClass={handleOpenClass} />
        )}

        {view === 'learn' && (
          <ClassLearningPage
            courseClass={activeCourseClass}
            inProgress={student.inProgress}
            onStartPractice={handleStartPractice}
            onBackToCourse={() => setView('course')}
          />
        )}

        {view === 'practice' && (
          <TypingPracticePage
            key={`${activeCourseClass.id}-${practiceRunKey}`}
            courseClass={activeCourseClass}
            initialProgress={resumePractice ? student.inProgress : null}
            previousBestStars={student.classProgress[activeCourseClass.id]?.stars ?? 0}
            onSaveInProgress={handleSaveInProgress}
            onCompleteClass={handleCompleteClass}
            onBackToLesson={() => setView('learn')}
          />
        )}

        {view === 'complete' && lastResult && (
          <ClassCompletionPage
            summary={lastResult}
            nickname={student.nickname}
            onContinueNext={(nextId) => {
              setSelectedClassId(nextId);
              setView('learn');
            }}
            onRetryClass={handleRetryClass}
            onBackToCourse={() => setView('course')}
            onViewCertificate={() => setView('certificate')}
          />
        )}

        {view === 'progress' && (
          <ProgressDashboard student={student} onSelectClass={handleOpenClass} />
        )}

        {view === 'certificate' && (
          <CertificatePage
            student={student}
            onGoToCourse={() => setView('course')}
          />
        )}
      </main>

      <footer className="no-print relative z-10 border-t border-violet-300/10 bg-[#0B0718]/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-violet-300/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>TypeNova · Your Typing Journey Begins Here · 15-Class Complete Laptop Keyboard Course</p>
          <button
            type="button"
            onClick={handleSwitchStudent}
            className="text-left sm:text-right text-violet-300/75 hover:text-cyan-300 underline-offset-4 hover:underline"
          >
            Switch Student / Reset Local Progress
          </button>
        </div>
      </footer>
    </div>
  );
}
