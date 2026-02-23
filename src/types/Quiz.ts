import type QuestionType from "./Question";

export default interface Quiz {
  title: string;
  description?: string;
  coverImage?: string;
  questions: QuestionType[];
  settings: {
    defaultTimeLimit: string;
    defaultPoints: string;
    showLeaderboardAfterEachQuestion: boolean;
    randomizeQuestionOrder: boolean;
  };
};
