export interface GuidingQuestion {
  id: string;
  text: string;
}

export interface Topic {
  id: number;
  topic: string;
  content: TopicContent[];
}

export interface TopicContent {
  id: number;
  subtopic: string;
  questions: Question[];
}

export interface Question {
  id: number;
  title: string;
}

export interface QuestionWithContext {
  topicId: number;
  topicTitle: string;
  subtopicId: number;
  subtopicTitle: string;
  questionId: number;
  questionTitle: string;
}

export interface TopicResult {
  topicId: number;
  topicTitle: string;
  subtopicId: number;
  subtopicTitle: string;
  questionId: number;
  questionTitle: string;
  timeSpent: number; // in seconds
}

export interface CheckSession {
  selectedTopics: Topic[];
  numberOfQuestions: number;
  results: TopicResult[];
  startTime: number;
}

