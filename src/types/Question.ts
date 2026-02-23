import type Option from "./Option";

export default interface QuestionType {
  _id?: string;
  questionText: string;
  options: Option[];
  timeLimit?: string;
  points: string;
  order: number;
}
