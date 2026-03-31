/**
 * 디자인 가이드라인 (Design Guidelines)
 *
 * Figma: 디자인시스템 > 문법, 피드백 메세지, 디자인 컨벤션
 */

export {
  grammarGuidelines,
  languageRule,
  abbreviationRule,
  sentenceEndingRule,
  markdownRules,
  headingRules,
  hyperlinkRules,
  type GrammarGuidelines,
} from "./grammar";

export {
  feedbackMessageGuidelines,
  messageOrderRule,
  messagePurposeRule,
  technicalJargonRule,
  responsibilityRule,
  messageTitleRule,
  messageContentRule,
  generalFeedbackRule,
  successFeedbackRule,
  errorFeedbackRule,
  type FeedbackMessage,
  type FeedbackMessageType,
  type FeedbackMessageGuidelines,
} from "./feedbackMessages";

export {
  designConventionGuidelines,
  notationTypes,
  layerNameRule,
  nonLayerNameRule,
  directionPrefixes,
  supplementaryPrefixes,
  importancePrefixes,
  alternativePrefixes,
  iconPlacementRule,
  dialogButtonOrderRule,
  type ImportanceLevel,
  type DesignConventionGuidelines,
} from "./designConvention";
