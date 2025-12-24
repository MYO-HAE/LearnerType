import { VarkModality, KolbDimension, GardnerIntelligence } from './questions';
import { questionsAndResults } from './questionsandresults';

export interface VarkScores {
  V: number;
  A: number;
  R: number;
  K: number;
}

export type VarkResultType = 'V' | 'A' | 'R' | 'K' | 'V+A' | 'V+R' | 'V+K' | 'A+R' | 'A+K' | 'R+K' | 'BALANCED';

export function calculateVarkScores(answers: (VarkModality | null)[]): VarkScores {
  const scores: VarkScores = { V: 0, A: 0, R: 0, K: 0 };
  
  answers.forEach((answer) => {
    if (answer && answer in scores) {
      scores[answer]++;
    }
  });
  
  return scores;
}

export function determineVarkResult(scores: VarkScores): VarkResultType {
  const rules = questionsAndResults.scoring_rules.vark;
  const sorted = Object.entries(scores)
    .map(([modality, score]) => ({ modality: modality as VarkModality, score }))
    .sort((a, b) => b.score - a.score);
  
  const top1 = sorted[0];
  const top2 = sorted[1];
  const top3 = sorted[2];
  const top4 = sorted[3];
  
  // Check for balanced (all within 2 points and at least 3 within 1 point of top)
  const maxScore = top1.score;
  const minScore = top4.score;
  const withinOneOfTop = sorted.filter(s => maxScore - s.score <= 1).length;
  
  const balancedThreshold = rules.result_selection.balanced_if_max_minus_min_lte || 2;
  const balancedRequiresModalities = rules.result_selection.balanced_requires_modalities_within_1_of_top_at_least || 3;
  
  if (maxScore - minScore <= balancedThreshold && withinOneOfTop >= balancedRequiresModalities) {
    return 'BALANCED';
  }
  
  // Check for multimodal (top 2 within threshold)
  const multimodalThreshold = rules.result_selection.multimodal_if_top1_minus_top2_lte || 1;
  if (top1.score - top2.score <= multimodalThreshold) {
    // Return combined label (e.g., "V+A")
    // Sort in V, A, R, K order (not alphabetical)
    const order: VarkModality[] = ['V', 'A', 'R', 'K'];
    const sortedModalities = [top1.modality, top2.modality].sort((a, b) => 
      order.indexOf(a) - order.indexOf(b)
    );
    const modalities = sortedModalities.join('+') as VarkResultType;
    return modalities;
  }
  
  // Single primary result
  return top1.modality;
}

export function getVarkResultData(resultType: VarkResultType, locale: 'ko' | 'en') {
  const varkResults = questionsAndResults.results.vark as any;
  const result = varkResults[resultType];
  
  if (!result) {
    // Fallback to first available result
    return varkResults['V'];
  }
  
  return {
    title: result.title[locale],
    summary: result.summary[locale],
    traits: result.traits[locale],
    study_tips: result.study_tips[locale],
    recommended_formats: result.recommended_formats[locale],
  };
}

// Kolb Scoring
export interface KolbScores {
  CE: number;
  RO: number;
  AC: number;
  AE: number;
}

export type KolbResultType = 'DIVERGER' | 'ASSIMILATOR' | 'CONVERGER' | 'ACCOMMODATOR' | 'MIXED';

export function calculateKolbScores(answers: (KolbDimension | null)[]): KolbScores {
  const scores: KolbScores = { CE: 0, RO: 0, AC: 0, AE: 0 };
  
  answers.forEach((answer) => {
    if (answer && answer in scores) {
      scores[answer]++;
    }
  });
  
  return scores;
}

export function determineKolbResult(scores: KolbScores): KolbResultType {
  const rules = questionsAndResults.scoring_rules.kolb;
  
  // Calculate quadrant scores using derived styles from JSON
  const derivedStyles = rules.derived_styles;
  const diverger = scores[derivedStyles.DIVERGER[0] as KolbDimension] + scores[derivedStyles.DIVERGER[1] as KolbDimension];
  const assimilator = scores[derivedStyles.ASSIMILATOR[0] as KolbDimension] + scores[derivedStyles.ASSIMILATOR[1] as KolbDimension];
  const converger = scores[derivedStyles.CONVERGER[0] as KolbDimension] + scores[derivedStyles.CONVERGER[1] as KolbDimension];
  const accommodator = scores[derivedStyles.ACCOMMODATOR[0] as KolbDimension] + scores[derivedStyles.ACCOMMODATOR[1] as KolbDimension];
  
  const quadrantScores = [
    { style: 'DIVERGER' as KolbResultType, score: diverger },
    { style: 'ASSIMILATOR' as KolbResultType, score: assimilator },
    { style: 'CONVERGER' as KolbResultType, score: converger },
    { style: 'ACCOMMODATOR' as KolbResultType, score: accommodator },
  ].sort((a, b) => b.score - a.score);
  
  const top1 = quadrantScores[0];
  const top2 = quadrantScores[1];
  
  // Check for mixed based on rules
  const showCloseSecondaryThreshold = rules.result_selection.show_close_secondary_if_top1_minus_top2_lte || 1;
  const mixedIfTie = rules.result_selection.mixed_if_tie_for_top || false;
  
  // If top 2 are equal or within threshold, return MIXED
  if ((mixedIfTie && top1.score === top2.score) || top1.score - top2.score <= showCloseSecondaryThreshold) {
    return 'MIXED';
  }
  
  return top1.style;
}

export function getKolbResultData(resultType: KolbResultType, locale: 'ko' | 'en') {
  const kolbResults = questionsAndResults.results.kolb as any;
  
  if (resultType === 'MIXED') {
    // For mixed, use a template or combine top 2
    const mixedTemplate = kolbResults['MIXED_TEMPLATE'];
    if (mixedTemplate) {
      return {
        title: mixedTemplate.title[locale],
        summary: mixedTemplate.summary[locale],
        traits: mixedTemplate.traits[locale],
        study_tips: mixedTemplate.study_tips[locale],
        recommended_formats: mixedTemplate.recommended_formats[locale],
      };
    }
  }
  
  const result = kolbResults[resultType];
  
  if (!result) {
    return kolbResults['DIVERGER'];
  }
  
  return {
    title: result.title[locale],
    summary: result.summary[locale],
    traits: result.traits[locale],
    study_tips: result.study_tips[locale],
    recommended_formats: result.recommended_formats[locale],
  };
}

// Gardner Scoring
export interface GardnerScores {
  LOG: number;
  LIN: number;
  SPA: number;
  MUS: number;
  KIN: number;
  INTER: number;
  INTRA: number;
}

export type GardnerIntelligenceType = 'LOG' | 'LIN' | 'SPA' | 'MUS' | 'KIN' | 'INTER' | 'INTRA';

export function calculateGardnerScores(answers: (number | null)[], intelligences: GardnerIntelligence[]): GardnerScores {
  const scores: GardnerScores = { LOG: 0, LIN: 0, SPA: 0, MUS: 0, KIN: 0, INTER: 0, INTRA: 0 };
  const counts: GardnerScores = { LOG: 0, LIN: 0, SPA: 0, MUS: 0, KIN: 0, INTER: 0, INTRA: 0 };
  
  answers.forEach((answer, idx) => {
    if (answer !== null && intelligences[idx]) {
      const intelligence = intelligences[idx];
      scores[intelligence] += answer;
      counts[intelligence]++;
    }
  });
  
  // Calculate averages
  const averages: GardnerScores = { LOG: 0, LIN: 0, SPA: 0, MUS: 0, KIN: 0, INTER: 0, INTRA: 0 };
  Object.keys(averages).forEach((key) => {
    const k = key as GardnerIntelligenceType;
    averages[k] = counts[k] > 0 ? scores[k] / counts[k] : 0;
  });
  
  return averages;
}

export function determineGardnerResult(scores: GardnerScores): GardnerIntelligenceType[] {
  const rules = questionsAndResults.scoring_rules.gardner;
  const sorted = Object.entries(scores)
    .map(([intelligence, score]) => ({ intelligence: intelligence as GardnerIntelligenceType, score }))
    .sort((a, b) => b.score - a.score);
  
  const top1 = sorted[0];
  const top2 = sorted[1];
  const top3 = sorted[2];
  
  const primaryTopN = rules.result_selection.primary_top_n || 2;
  const showTop3Threshold = rules.result_selection.show_top_3_if_score2_minus_score3_lte || 0.3;
  const includeTiesCap = rules.result_selection.include_ties_cap || 3;
  
  const results: GardnerIntelligenceType[] = [];
  
  // Add primary top N
  for (let i = 0; i < primaryTopN && i < sorted.length; i++) {
    results.push(sorted[i].intelligence);
  }
  
  // Include top 3 if within threshold
  if (top2.score - top3.score <= showTop3Threshold || top1.score - top2.score <= showTop3Threshold) {
    if (!results.includes(top3.intelligence) && results.length < includeTiesCap) {
      results.push(top3.intelligence);
    }
  }
  
  // Cap at include_ties_cap
  return results.slice(0, includeTiesCap);
}

export function getGardnerResultData(intelligences: GardnerIntelligenceType[], locale: 'ko' | 'en') {
  const gardnerResults = questionsAndResults.results.gardner as any;
  
  // Return data for top intelligence (primary)
  const primary = intelligences[0];
  const result = gardnerResults[primary];
  
  if (!result) {
    return gardnerResults['LOG'];
  }
  
  return {
    primary: {
      title: result.title[locale],
      summary: result.summary[locale],
      traits: result.traits[locale],
      study_tips: result.study_tips[locale],
      recommended_formats: result.recommended_formats[locale],
    },
    secondary: intelligences.length > 1 ? gardnerResults[intelligences[1]] : null,
    tertiary: intelligences.length > 2 ? gardnerResults[intelligences[2]] : null,
    allIntelligences: intelligences.map(int => ({
      type: int,
      data: gardnerResults[int],
    })),
  };
}

