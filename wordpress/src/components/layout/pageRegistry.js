import { lazy } from 'react';

// Keep the shared shell independent of each route’s React code.
const PAGE_COMPONENTS = {
  '/': lazy(() => import('../../views/Home/Home')),
  '/about-us': lazy(() => import('../../views/AboutUs/AboutUs')),
  '/programs': lazy(() => import('../../views/Programs/Programs')),
  '/self-learning': lazy(() => import('../../views/SelfLearning/SelfLearning')),
  '/programs/course': lazy(() => import('../../views/Programs/ProgramCourseDetail')),
  '/products': lazy(() => import('../../views/Products/Products')),
  '/online-assessment-platform': lazy(() => import('../../views/OnlineAssessmentPlatform/OnlineAssessmentPlatform')),
  '/code-arena': lazy(() => import('../../views/CodeArena/CodeArena')),
  '/learnsmart-lms': lazy(() => import('../../views/LearnSmartLms/LearnSmartLms')),
  '/training-upskilling': lazy(() => import('../../views/TrainingUpskilling/TrainingUpskilling')),
  '/training': lazy(() => import('../../views/TrainingProgram/TrainingProgram')),
  '/corporate': lazy(() => import('../../views/Corporate/Corporate')),
  '/individual-learner': lazy(() => import('../../views/IndividualLearner/IndividualLearner')),
  '/institution': lazy(() => import('../../views/Institution/Institution')),
  '/blogs': lazy(() => import('../../views/Blogs/Blogs')),
  '/contact-us': lazy(() => import('../../views/ContactUs/ContactUs')),
  '/careers': lazy(() => import('../../views/Careers/Careers')),
  '/careers/apply': lazy(() => import('../../views/CareerApply/CareerApply')),
  '/book-career-counselling': lazy(() => import('../../views/BookCareerCounselling/BookCareerCounselling')),
  '/thank-you': lazy(() => import('../../views/ThankYou/ThankYou')),
  '/terms-conditions': lazy(() => import('../../views/TermsConditions/TermsConditions')),
  '/privacy-policy': lazy(() => import('../../views/PrivacyPolicy/PrivacyPolicy')),
  '/courses/master-data-engineering-program-bangalore': lazy(() => import('../../views/MasterDataEngineeringProgram/MasterDataEngineeringProgram')),
  '/courses/data-engineering-course-bangalore': lazy(() => import('../../views/DataEngineeringProgram/DataEngineeringProgram')),
  '/courses/data-analytics-course-bangalore': lazy(() => import('../../views/DataAnalyticsProgram/DataAnalyticsProgram')),
  '/courses/data-science-course-bangalore': lazy(() => import('../../views/DataScienceProgram/DataScienceProgram')),
  '/courses/pyspark-course-bangalore': lazy(() => import('../../views/PysparkProgram/PysparkProgram')),
  '/courses/databricks-data-engineering-course-bangalore': lazy(() => import('../../views/DatabricksDataEngineeringProgram/DatabricksDataEngineeringProgram')),
  '/courses/microsoft-fabric-data-engineering-course-bangalore': lazy(() => import('../../views/MicrosoftFabricDataEngineeringProgram/MicrosoftFabricDataEngineeringProgram')),
  '/courses/tableau-course-bangalore': lazy(() => import('../../views/TableauProgram/TableauProgram')),
  '/courses/advanced-excel-course-bangalore': lazy(() => import('../../views/AdvancedExcelProgram/AdvancedExcelProgram')),
  '/courses/sql-bootcamp-bangalore': lazy(() => import('../../views/SqlBootcampProgram/SqlBootcampProgram')),
  '/courses/python-bootcamp-bangalore': lazy(() => import('../../views/PythonBootcampProgram/PythonBootcampProgram')),
  '/courses/mern-full-stack-course-bangalore': lazy(() => import('../../views/FullStackMernProgram/FullStackMernProgram')),
  '/courses/java-full-stack-course-bangalore': lazy(() => import('../../views/FullStackJavaProgram/FullStackJavaProgram')),
  '/courses/python-full-stack-course-bangalore': lazy(() => import('../../views/FullStackPythonProgram/FullStackPythonProgram')),
  '/corporate-elp': lazy(() => import('../../views/CorporateElp/CorporateElp')),
  '/corporate-content-creation': lazy(() => import('../../views/CorporateContentCreation/CorporateContentCreation')),
  '/institution-expert-talks': lazy(() => import('../../views/InstitutionExpertTalks/InstitutionExpertTalks')),
  '/institution-epbl': lazy(() => import('../../views/InstitutionEpbl/InstitutionEpbl')),
  '/institution-faculty-development-program': lazy(() => import('../../views/InstitutionFacultyDevelopmentProgram/InstitutionFacultyDevelopmentProgram')),
  '/institution-soft-skills-for-college-students': lazy(() => import('../../views/InstitutionSoftSkillsForCollegeStudents/InstitutionSoftSkillsForCollegeStudents')),
  '/institution-content-creation': lazy(() => import('../../views/InstitutionContentCreation/InstitutionContentCreation')),
  '/institution-online-offline-programs': lazy(() => import('../../views/InstitutionOnlineOfflinePrograms/InstitutionOnlineOfflinePrograms')),
  '/institution-it-and-non-it-programs-for-institutions': lazy(() => import('../../views/InstitutionItAndNonItPrograms/InstitutionItAndNonItPrograms')),
  '/institution-self-transformation-sessions-for-students-and-faculty': lazy(() => import('../../views/InstitutionSelfTransformationSessions/InstitutionSelfTransformationSessions')),
  '/institution-weekly-and-monthly-programs': lazy(() => import('../../views/InstitutionWeeklyAndMonthlyPrograms/InstitutionWeeklyAndMonthlyPrograms')),
  '/institution-experiential-learning-platform': lazy(() => import('../../views/InstitutionExperientialLearningPlatform/InstitutionExperientialLearningPlatform')),
  '/turning-pharma-reports-into-real-time-insights': lazy(() => import('../../views/blog-articles/TurningPharmaReportsIntoRealTimeInsights/TurningPharmaReportsIntoRealTimeInsights')),
  '/the-power-of-communication-why-college-students-must-master-it': lazy(() => import('../../views/blog-articles/ThePowerOfCommunicationWhyCollegeStudentsMustMasterIt/ThePowerOfCommunicationWhyCollegeStudentsMustMasterIt')),
  '/from-concept-to-clarity-breaking-down-llms-for-everyone-by-s-n-raghavan': lazy(() => import('../../views/blog-articles/FromConceptToClarityBreakingDownLlmsForEveryoneBySNRaghavan/FromConceptToClarityBreakingDownLlmsForEveryoneBySNRaghavan')),
  '/sql-queries-on-pandas-dataframe': lazy(() => import('../../views/blog-articles/SqlQueriesOnPandasDataframe/SqlQueriesOnPandasDataframe')),
  '/advantages-of-data-visualization-tools': lazy(() => import('../../views/blog-articles/AdvantagesOfDataVisualizationTools/AdvantagesOfDataVisualizationTools')),
  '/when-you-offer-visualization-analysis': lazy(() => import('../../views/blog-articles/WhenYouOfferVisualizationAnalysis/WhenYouOfferVisualizationAnalysis')),
  '/making-every-graduate-employable': lazy(() => import('../../views/blog-articles/MakingEveryGraduateEmployable/MakingEveryGraduateEmployable')),
  '/why-is-data-engineering-a-promising-career-choice': lazy(() => import('../../views/blog-articles/WhyIsDataEngineeringAPromisingCareerChoice/WhyIsDataEngineeringAPromisingCareerChoice')),
  '/ways-of-calculating-roi-from-bidw-implementations': lazy(() => import('../../views/blog-articles/WaysOfCalculatingRoiFromBidwImplementations/WaysOfCalculatingRoiFromBidwImplementations')),
  '/implementation-of-analytics-in-stages': lazy(() => import('../../views/blog-articles/ImplementationOfAnalyticsInStages/ImplementationOfAnalyticsInStages')),
  '/404': lazy(() => import('../../views/NotFound/NotFound')),
};

export function resolvePageComponent(pathname = '/') {
  const path = (pathname || '/').replace(/\/+$/, '') || '/';

  if (PAGE_COMPONENTS[path]) return PAGE_COMPONENTS[path];

  if (path.startsWith('/careers/apply/')) return PAGE_COMPONENTS['/careers/apply'];
  if (path.startsWith('/programs/course/')) return PAGE_COMPONENTS['/programs/course'];
  if (path.startsWith('/training/') && path !== '/training-upskilling') {
    return PAGE_COMPONENTS['/training'];
  }

  return PAGE_COMPONENTS['/404'];
}
