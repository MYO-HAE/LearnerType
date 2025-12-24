import questionsAndResultsData from '@/questionsandresults.json';
import { Locale } from './i18n';
import { VarkModality, KolbDimension, GardnerIntelligence, Question, LikertQuestion } from './questions';

// Type definitions based on JSON structure
type QuestionsAndResults = typeof questionsAndResultsData;

// Load questions from JSON
export function getVarkQuestions(): Question[] {
  const questions = questionsAndResultsData.questions.vark;
  return questions.map((q) => ({
    id: q.id,
    question: q.prompt,
    options: q.options.map((opt) => ({
      text: opt.text,
      value: opt.tag as VarkModality,
    })),
  }));
}

export function getKolbQuestions(): Question[] {
  const questions = questionsAndResultsData.questions.kolb;
  return questions.map((q) => ({
    id: q.id,
    question: q.prompt,
    options: q.options.map((opt) => ({
      text: opt.text,
      value: opt.tag as KolbDimension,
    })),
  }));
}

export function getGardnerQuestions(): LikertQuestion[] {
  const questions = questionsAndResultsData.questions.gardner;
  return questions.map((q) => ({
    id: q.id,
    statement: q.prompt,
    intelligence: q.tag as GardnerIntelligence,
  }));
}

// Get UI strings from JSON
export function getUIString(key: string, locale: Locale = 'ko'): string {
  const keys = key.split('.');
  let value: any = questionsAndResultsData.ui_strings;
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  if (value && typeof value === 'object' && locale in value) {
    return value[locale];
  }
  
  return typeof value === 'string' ? value : key;
}

// Get model metadata
export function getModelMetadata(model: 'vark' | 'kolb' | 'gardner', locale: Locale) {
  const modelData = questionsAndResultsData.models[model];
  return {
    title: modelData.title[locale],
    timeEstimate: modelData.time_estimate[locale],
    questionType: modelData.question_type,
    tags: modelData.tags,
  };
}

// Get Likert scale labels
export function getLikertLabels(locale: Locale) {
  const scale = questionsAndResultsData.models.gardner.likert_scale;
  const labels: Record<number, string> = {};
  
  Object.entries(scale.labels).forEach(([key, value]) => {
    labels[parseInt(key)] = value[locale];
  });
  
  return {
    min: scale.min,
    max: scale.max,
    labels,
  };
}

// Export the full data structure for scoring
export const questionsAndResults = questionsAndResultsData;

