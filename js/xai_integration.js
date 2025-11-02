/**
 * Integration of Explainable AI Engine with Thinkazoo Web Application
 * © 2025 Adam Gurley. All Rights Reserved.
 */

// Import the Explainable AI Engine
const ExplainableAIEngine = require('../explainable_ai_engine');

// Initialize the engine
const xaiEngine = new ExplainableAIEngine();

// Recommendation Module with XAI Integration
const recommendationModule = (function() {
  // Store user responses
  let userResponses = [];
  let userType = null;
  
  // Initialize responses array
  const initializeResponses = () => {
    userResponses = Array(11).fill(null); // 1 user type question + 10 specific questions
    return userResponses;
  };
  
  // Calculate recommendations using the Explainable AI Engine
  const calculateRecommendations = (type, responses) => {
    console.log('Calculating recommendations with Explainable AI Engine');
    
    // Set user type and responses
    userType = type;
    userResponses = responses;
    
    // Generate recommendations using the XAI engine
    return xaiEngine.generateRecommendations(type, responses);
  };
  
  // Get explanation for a specific recommendation
  const getRecommendationExplanation = (recommendationId) => {
    const recommendation = findRecommendationById(recommendationId);
    if (!recommendation) return null;
    
    return recommendation.explanation;
  };
  
  // Get factor contributions for visualization
  const getFactorContributions = (recommendationId) => {
    const recommendation = findRecommendationById(recommendationId);
    if (!recommendation) return null;
    
    return recommendation.factorContributions;
  };
  
  // Find recommendation by ID
  const findRecommendationById = (id) => {
    // First check individual recommendations
    const individualRecs = xaiEngine.generateRecommendations(0, userResponses);
    const individualMatch = individualRecs.find(rec => rec.id === id);
    if (individualMatch) return individualMatch;
    
    // Then check business recommendations
    const businessRecs = xaiEngine.generateRecommendations(1, userResponses);
    return businessRecs.find(rec => rec.id === id);
  };
  
  // Get detailed implementation plan
  const getDetailedPlan = (recommendationId) => {
    const recommendation = findRecommendationById(recommendationId);
    if (!recommendation) return null;
    
    return recommendation.detailedPlan;
  };
  
  // Generate visualization data for transparency
  const generateVisualizationData = (recommendationId) => {
    const recommendation = findRecommendationById(recommendationId);
    if (!recommendation) return null;
    
    const factorContributions = recommendation.factorContributions;
    const visualizationData = {
      factors: [],
      weights: [],
      userScores: [],
      affinityScores: [],
      compatibility: [],
      impact: []
    };
    
    for (const factor in factorContributions) {
      const contribution = factorContributions[factor];
      const readableFactor = getReadableFactorName(factor);
      
      visualizationData.factors.push(readableFactor);
      visualizationData.weights.push(contribution.weight);
      visualizationData.userScores.push(contribution.userScore);
      visualizationData.affinityScores.push(contribution.affinityScore);
      visualizationData.compatibility.push(contribution.compatibility);
      visualizationData.impact.push(contribution.impact);
    }
    
    return visualizationData;
  };
  
  // Get readable name for a factor
  const getReadableFactorName = (factor) => {
    switch (factor) {
      case 'technicalExpertise':
        return 'Technical Expertise';
      case 'budgetConstraints':
        return 'Budget Constraints';
      case 'implementationTimeline':
        return 'Implementation Timeline';
      case 'specificUseCase':
        return 'Specific Use Case';
      case 'organizationalReadiness':
        return 'Organizational Readiness';
      default:
        return factor;
    }
  };
  
  // Public API
  return {
    initializeResponses,
    calculateRecommendations,
    getRecommendationExplanation,
    getFactorContributions,
    getDetailedPlan,
    generateVisualizationData,
    getReadableFactorName
  };
})();

// Export the recommendation module
window.recommendationModule = recommendationModule;
