// DishDex/script.js


function buildLanguageFilePaths() {
  const entries = {};
  ['cs', 'da', 'de', 'el', 'en', 'es', 'fi', 'fr', 'hu', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'sv', 'tr', 'zh_CN', 'zh_TW'].forEach(code => {
    entries[code] = [
      `../langs/Cafe_${code}.xml`,
      `../langs/cafe_${code}.xml`,
      `../Cafe_${code}.xml`,
      `../cafe_${code}.xml`
    ];
  });
  return entries;
}

function buildUiLanguageFilePaths() {
  const entries = {};
  ['cs', 'da', 'de', 'el', 'en', 'es', 'fi', 'fr', 'hu', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'sv', 'tr', 'zh_CN', 'zh_TW'].forEach(code => {
    entries[code] = [
      `./dishdexlangs/dishdex_${code}.xml`,
      `dishdexlangs/dishdex_${code}.xml`
    ];
  });
  return entries;
}

const PATHS = {
  cafeItems: '../CafeItems.xml',
  levelLimits: [
    '../CafeLevelXp.xml',
    '../CafeLevelXP.xml',
    '../CafeLevelXp.XML'
  ],
  languageFiles: buildLanguageFilePaths(),
  imageBase: '../dishimages/',
  coopIconBase: './coopicons/',
  uiLanguageFiles: buildUiLanguageFilePaths()
};

const STORAGE_KEY = 'dishDexUserDataV1';
const CAFE_QUIZ_RECORDS_KEY = 'dishDexCafeQuizModeRecordsV2';
const CAFE_SYNC_BASE_URL = 'https://cappuccino.gabrb.net/sync/dishdex/';
const CAFE_SYNC_STATE_KEY = 'dishDexCafeSyncState';
// Capture and erase the callback before any hash navigation or asynchronous loading.
const pendingCafeSyncReturn = captureCafeSyncReturn();
let cafeSyncUndoSnapshot = null;
const MASTERY_VIEW_STORAGE_KEY = 'dishDexMasteryViewMode';
const MASTERY_SORT_STORAGE_KEY = 'dishDexMasterySortMode';
const MASTERY_HOLIDAY_STORAGE_KEY = 'dishDexMasteryHolidayMode';
const FULL_USE_MASTERIES_STORAGE_KEY = 'dishDexFullUseMasteries';
const MYDEX_USE_MASTERIES_STORAGE_KEY = 'dishDexMyDexUseMasteries';
const FANCY_STORAGE_KEY = 'dishDexFancyBoost';
const FULL_SORT_STORAGE_KEY = 'dishDexFullSort';
const FULL_CATEGORY_STORAGE_KEY = 'dishDexFullCategory';
const FULL_INGREDIENT_STORAGE_KEY = 'dishDexFullIngredient';
const VERY_LONG_STORAGE_KEY = 'dishDexRecommendVeryLong';
const GRID_STORAGE_PREFIX = 'dishDexGridView-';
const FULL_COMPACT_STORAGE_KEY = 'dishDexFullCompactView';
const MYDEX_SPECIAL_VISIBLE_KEY = 'dishDexMyDexSpecialVisible';
const MYDEX_HOLIDAY_VISIBLE_KEY = 'dishDexMyDexHolidayVisible';
const COOP_SORT_STORAGE_KEY = 'dishDexCoopSort';
const COOP_ELIGIBILITY_STORAGE_KEY = 'dishDexCoopEligibility';
const MYDEX_COOP_RECOMMEND_SORT_KEY = 'dishDexMyDexCoopRecommendSort';
const MYDEX_CHALLENGE_COOPS_KEY = 'dishDexMyDexIncludeChallengeCoops';
const MYTIME_AVOID_DUPLICATES_KEY = 'dishDexMyTimeAvoidDuplicates';
const CHALLENGE_COOP_NAMES = [
  'omelettes to the max', 'omelettes to the max lite', 'grill fry and slice',
  'its getting juicy', 'its getting very juicy'
];
const MAX_COOP_TEAMS = 10;
const MAX_COOP_MEMBERS = 5;
const COOP_GOLD_LEVEL_REDUCTION_TIERS = [
  { levelsAbove: 30, multiplier: 0.10 },
  { levelsAbove: 20, multiplier: 0.30 },
  { levelsAbove: 10, multiplier: 0.50 }
];
const COOP_WORKLOAD_WEIGHTS = {
  minimum: 0.05,
  low: 0.65,
  equal: 1,
  high: 1.45,
  veryHigh: 2,
  manual: 1
};
const MASTERY_PAGE_SIZE = 4;
const MASTERY_DAYS_LV1 = 1;
const MASTERY_DAYS_LV2 = 5;
const MASTERY_DAYS_LV3 = 13;
const MASTERY_STOVE_COUNT = 4;
const MASTERY_SERVING_BONUS = 1.05;
const MASTERY_XP_BONUS = 1.05;
const MASTERY_TIME_BONUS = 0.70;
const MIN_COOKING_TIME = 0.5;
let activeCoopGoldMasteryMemberIndex = null;
let coopGoldMasterySearchTerm = '';
let activeCoopManualAssignmentMemberSlot = null;

// Original Goodgame Café's 55 recipes. Source: CafeItemsOG.xml (dish IDs 1201–1255).
// Holiday dishes retain their classic marker, but count toward Holiday progress.
const OG_DISH_IDS = new Set(Array.from({ length: 55 }, (_, index) => String(1201 + index)));
const SPECIAL_DISH_KEYS = ['Superchocolatecake'];
const HOLIDAY_EVENT_TYPES = { 2: 'Halloween', 3: 'Christmas', 5: 'Easter' };
const VERY_LONG_DISH_MINUTES = 48 * 60;
const SPECIAL_INGREDIENT_KEYS = [
  'Orange',
  'Cocktailcherry',
  'Goldeneggs'
];


const CATEGORY_NAMES = {
  en: {
    '0': 'Dessert',
    '1': 'Main Dish',
    '2': 'Soup',
    '3': 'Salad',
    '4': 'Vegetarian',
    '5': 'Snack'
  },
  pt: {
    '0': 'Sobremesa',
    '1': 'Prato principal',
    '2': 'Sopa',
    '3': 'Salada',
    '4': 'Vegetariano',
    '5': 'Lanche'
  }
};


const SUPPORTED_LANGUAGE_CODES = [
  'cs', 'da', 'de', 'el', 'en', 'es', 'fi', 'fr', 'hu', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'ru', 'sv', 'tr', 'zh_CN', 'zh_TW'
];

const NEW_UI_FALLBACK = {
  en: {coopRecommendSort: 'Sort recommendations', coopRecommendXp: 'Best XP', coopRecommendGold: 'Best Gold', coopRecommendCash: 'Best Cash', coopRecommendQuickest: 'Quickest', coopRecommendLongest: 'Longest', coopIncludeChallenges: 'Include challenge Co-Ops?', coopNumberLabel: 'Co-Op nº', coopRateEstimateTooltip: 'XP/min estimate based on Gold status completion', coopCompletionsToLevel: 'Completions to level up', avoidDuplicateSuggestions: 'Avoid duplicate suggestions?', showSection: 'Show', hideSection: 'Hide', holidayMasteryCompletionProgress: 'Mastery completion progress (holiday):', coopsToLevelUp: 'Gold completions to level up', cookableDishes: 'Dishes you can cook', applyFancyBoost: 'Apply Fancy?', recommendVeryLong: 'Recommend very long dishes (over 48h)?', filterCategory: 'Filter by category', allCategories: 'All categories', viewDisplay: 'Display', listView: 'List', gridView: 'Grid', compactView: 'Compact view', gameOrder: 'Cookbook order', coopEligibleOnly: 'Only co-ops my team can cook', coopSortLabel: 'Sort co-ops', coopSortNumber: 'Co-op number', coopSortMaxLevel: 'Highest required dish level', coopSortGoldXpMin: 'Gold XP/min', myDexCoopTitle: 'Recommended Co-Ops', coopGoldOnlyNote: 'Gold reward XP ÷ Gold deadline; cooking XP excluded.', coopScopeLabel: 'Team coverage', coopCanCookAll: 'Team can cook every required dish', coopCanCookSome: 'Team can cook at least one required dish', highestRequiredLevel: 'Highest required level', goldXpMin: 'Gold XP/min', noEligibleCoops: 'No compatible co-ops for the selected team.', teamEstimatedXpMin: 'Estimated team XP/min', personalEstimatedXpMin: 'Estimated chef XP/min', coopEstimateDisclaimer: 'Estimates use assigned cooking time and predicted medal; actual game progress may differ.', playCafe: 'Play Cappuccino Café!', category0: 'Dessert', category1: 'Main dish', category2: 'Soup', category3: 'Salad', category4: 'Vegetarian', category5: 'Snack', fullTagOver48h: 'Very long (48h+)', bestOver48h: 'Best 48h+', over48hWord: 'over 48h', over48hPlan: '48h+ plan', over48hNote: 'Original cooking duration over 48 hours.'},
  pt: {coopRecommendSort: 'Ordenar recomendações', coopRecommendXp: 'Melhor XP', coopRecommendGold: 'Mais ouro', coopRecommendCash: 'Mais dinheiro', coopRecommendQuickest: 'Mais rápidas', coopRecommendLongest: 'Mais demoradas', coopIncludeChallenges: 'Incluir Co-Ops de desafio?', coopNumberLabel: 'Co-Op nº', coopRateEstimateTooltip: 'Estimativa de XP/min com conclusão em ouro', coopCompletionsToLevel: 'Conclusões para subir de nível', avoidDuplicateSuggestions: 'Evitar sugestões repetidas?', showSection: 'Mostrar', hideSection: 'Ocultar', holidayMasteryCompletionProgress: 'Progresso de maestrias (festivos):', coopsToLevelUp: 'Conclusões com ouro para subir de nível', cookableDishes: 'Pratos que você pode preparar', applyFancyBoost: 'Aplicar Fancy?', recommendVeryLong: 'Recomendar pratos muito demorados (mais de 48h)?', filterCategory: 'Filtrar por categoria', allCategories: 'Todas as categorias', viewDisplay: 'Visualização', listView: 'Lista', gridView: 'Grade', compactView: 'Visualização compacta', gameOrder: 'Ordem do livro de receitas', coopEligibleOnly: 'Apenas Co-Ops que minha equipe consegue cozinhar', coopSortLabel: 'Ordenar Co-Ops', coopSortNumber: 'Número da Co-Op', coopSortMaxLevel: 'Maior nível exigido pelos pratos', coopSortGoldXpMin: 'XP/min de ouro', myDexCoopTitle: 'Co-Ops recomendadas', coopGoldOnlyNote: 'XP da recompensa de ouro ÷ prazo para ouro; XP do preparo não incluído.', coopScopeLabel: 'Capacidade da equipe', coopCanCookAll: 'Equipe consegue cozinhar todos os pratos', coopCanCookSome: 'Equipe consegue cozinhar ao menos um prato', highestRequiredLevel: 'Maior nível exigido', goldXpMin: 'XP/min de ouro', noEligibleCoops: 'Nenhuma Co-Op compatível com a equipe escolhida.', teamEstimatedXpMin: 'XP/min estimado da equipe', personalEstimatedXpMin: 'XP/min estimado do chef', coopEstimateDisclaimer: 'Estimativas usam o tempo de preparo atribuído e a medalha prevista; o progresso real pode ser diferente.', playCafe: 'Jogar Cappuccino Café!', category0: 'Sobremesa', category1: 'Prato principal', category2: 'Sopa', category3: 'Salada', category4: 'Vegetariano', category5: 'Lanche', fullTagOver48h: 'Muito demorado (48h+)', bestOver48h: 'Melhor acima de 48h', over48hWord: 'acima de 48h', over48hPlan: 'Plano 48h+', over48hNote: 'Tempo original de preparo acima de 48 horas.'},
};

NEW_UI_FALLBACK.en.masteryOgProgress = 'Mastery completion progress (OG):';
NEW_UI_FALLBACK.en.masteryExclusiveProgress = 'Mastery completion progress (Cappuccino Exclusive):';
NEW_UI_FALLBACK.en.classicDishTooltip = 'OG';
NEW_UI_FALLBACK.pt.masteryOgProgress = 'Progresso de maestrias (OG):';
NEW_UI_FALLBACK.pt.masteryExclusiveProgress = 'Progresso de maestrias (Exclusivos do Cappuccino):';
NEW_UI_FALLBACK.pt.classicDishTooltip = 'OG';

Object.assign(NEW_UI_FALLBACK.en, {
  cafeLink: 'Café Link', syncFromCafe: 'Sync from Cappuccino Café',
  cafeSyncSuccess: 'Synced from Café', cafeSyncUndo: 'Undo',
  cafeSyncUndone: 'Café sync undone.',
  cafeSyncError: 'Café sync could not be verified. Please press Sync again.',
  cafeSyncStartError: 'Could not start Café sync. Please try again.',
  cafeNeverSynced: 'Never synced', cafeLastSynced: 'Last synced: {0}',
  cafeJustNow: 'Just now', cafeMinutesAgo: '{0} min ago',
  cafeHoursAgo: '{0}h ago', cafeDaysAgo: '{0}d ago'
});
Object.assign(NEW_UI_FALLBACK.pt, {
  cafeLink: 'Café Link', syncFromCafe: 'Sincronizar com Cappuccino Café',
  cafeSyncSuccess: 'Sincronizado com o Café', cafeSyncUndo: 'Desfazer',
  cafeSyncUndone: 'Sincronização com o Café desfeita.',
  cafeSyncError: 'Não foi possível verificar a sincronização com o Café. Clique em Sincronizar novamente.',
  cafeSyncStartError: 'Não foi possível iniciar a sincronização com o Café. Tente novamente.',
  cafeNeverSynced: 'Nunca sincronizado', cafeLastSynced: 'Última sincronização: {0}',
  cafeJustNow: 'Agora mesmo', cafeMinutesAgo: 'há {0} min',
  cafeHoursAgo: 'há {0} h', cafeDaysAgo: 'há {0} d'
});

NEW_UI_FALLBACK.en.filterByIngredient = 'Filter by ingredient';
NEW_UI_FALLBACK.en.searchDishesIngredients = 'Search dishes or ingredients';
NEW_UI_FALLBACK.en.searchDishesIngredientsPlaceholder = 'Search by dish or ingredient name...';
NEW_UI_FALLBACK.en.searchIngredients = 'Search ingredients';
NEW_UI_FALLBACK.en.searchIngredientsPlaceholder = 'Search ingredient names...';
NEW_UI_FALLBACK.en.clearIngredientFilter = 'Clear ingredient filter';
NEW_UI_FALLBACK.en.clearSearch = 'Clear search';
NEW_UI_FALLBACK.en.showingDishesCount = 'Showing {0} of {1} dishes';
NEW_UI_FALLBACK.en.noIngredientMatches = 'No ingredients found.';
NEW_UI_FALLBACK.en.noMatchingDishes = 'No dishes match your search or filters.';
NEW_UI_FALLBACK.pt.filterByIngredient = 'Filtrar por ingrediente';
NEW_UI_FALLBACK.pt.searchDishesIngredients = 'Buscar pratos ou ingredientes';
NEW_UI_FALLBACK.pt.searchDishesIngredientsPlaceholder = 'Buscar pelo nome do prato ou ingrediente...';
NEW_UI_FALLBACK.pt.searchIngredients = 'Buscar ingredientes';
NEW_UI_FALLBACK.pt.searchIngredientsPlaceholder = 'Buscar ingredientes...';
NEW_UI_FALLBACK.pt.clearIngredientFilter = 'Limpar filtro de ingrediente';
NEW_UI_FALLBACK.pt.clearSearch = 'Limpar busca';
NEW_UI_FALLBACK.pt.showingDishesCount = 'Exibindo {0} de {1} pratos';
NEW_UI_FALLBACK.pt.noIngredientMatches = 'Nenhum ingrediente encontrado.';
NEW_UI_FALLBACK.pt.noMatchingDishes = 'Nenhum prato corresponde à busca ou aos filtros.';

const CAFE_LANGUAGE_CODES = new Set(SUPPORTED_LANGUAGE_CODES);

const I18N = {
  en: {
    mainSubtitle: 'Access information about all dishes!',
    chooseMode: 'Choose a mode',
    chooseModeNote: 'Select how you want to use DishDex.',
    languageLabel: '🌐 Language',
    darkTheme: 'Dark Theme',
    myDexDescription: 'Access your personal DishDex based on your level, XP and available time.',
    toFashionDex: 'To FashionDex',
    fashionDexDescription: 'Open Cappuccino Fashion FashionDex.',
    fullDishDexTitle: 'Full DishDex',
    fullDishDexDescription: 'Access the complete DishDex with all information.',
    myTimeTitle: 'My Time',
    myTimeDescription: 'Plan dishes according to your time.',
    myTimeEyebrow: 'Time planning',
    myTimeSettings: 'My Time Settings',
    myTimeQuestion: 'How long do you want to cook for?',
    targetTime: 'Target time',
    hoursShort: 'h',
    minutesShort: 'min',
    myTimeMargin: 'Margin',
    myTimePlayerLevelLabel: 'Player level:',
    myTimeTargetLabel: 'Target:',
    myTimeMarginLabel: 'Margin:',
    myTimeBestMatches: 'Best matches',
    myTimeBestMatchesNote: 'Best dishes inside your chosen time window.',
    myTimeAllMatches: 'All matching dishes',
    myTimeAllMatchesNote: 'All available dishes in this time window, sorted by level.',
    myTimeWindowLabel: 'Showing dishes from {0} to {1}.',
    myTimeNoWindow: 'Set a target time above 0.',
    clearCookTime: 'Clear cook time',
    clearMargin: 'Clear margin',
    playerLevelShort: 'Player level',
    targetShort: 'Target',
    marginShort: 'Margin',
    noTimeMatches: 'No dishes match this time window. Try increasing the margin.',
    myProfileTitle: 'My Profile',
    myProfileDescription: 'Save your chef name, level and default stove count.',
    myMasteriesTitle: 'My Masteries',
    myMasteriesDescription: 'Register your dish mastery stars and apply them to MyDex.',
    coopPlannerTitle: 'Co-Op Planner',
    coopPlannerDescription: 'Browse and plan your next Co-Op here.',
    coopPlannerEyebrow: 'Team cooking',
    coopListTitle: 'Co-Op Planner',
    coopListNote: 'Browse and plan your next Co-Op here!',
    coopSearch: 'Search co-op',
    coopSearchPlaceholder: 'Search co-op...',
    coopNumber: 'Co-Op',
    maxMembers: 'Max members',
    baseRewards: 'Base rewards',
    maxRewardsYourLevel: 'Max Rewards (your level)',
    rewardDetails: 'Reward Details',
    cashReward: 'Cash',
    goldReward: 'Gold',
    goldDeadline: 'Gold deadline',
    silverDeadline: 'Silver deadline',
    bronzeDeadline: 'Bronze deadline',
    planCoop: 'Plan!',
    selectedCoopPlanTitle: 'Selected Co-Op Plan',
    noCoopSelected: 'Choose a co-op and click Plan!',
    noCoopsAvailable: 'No co-ops available.',
    coopShortDescription: 'Description',
    coopRequirements: 'Required dishes',
    minimumDishLevel: 'Minimum dish level',
    totalStoveHours: 'Total stove-hours',
    rewardEstimateAtYourLevel: 'XP estimate at your level',
    coopTeamTitle: 'Co-Op Team',
    coopTeamNote: 'Register up to five chefs and save up to ten teams.',
    loadTeam: 'Load team',
    teamName: 'Team name',
    newTeam: 'New team',
    saveTeam: 'Save team',
    deleteTeam: 'Delete team',
    useProfileForChef1: 'Use My Profile for Chef 1',
    chef: 'Chef',
    chefFallback: 'Chef',
    teamSaved: 'Team saved locally.',
    teamDeleted: 'Team deleted.',
    teamLimitReached: 'You can save up to 10 teams.',
    confirmDeleteTeam: 'Delete this saved team?',
    selectedTeam: 'Selected team',
    teamRewardsGold: 'Team rewards if Gold',
    noTeamMembers: 'Add at least one chef to this team.',
    assignmentComingSoon: 'Dish assignment comes in the next phase.',
    assignmentPlanTitle: 'Dish assignment plan',
    copyAssignment: 'Copy assignment',
    assignmentCopied: 'Assignment copied!',
    assignmentCopyFailed: 'Could not copy assignment.',
    workload: 'Workload',
    workloadMinimum: 'Minimum',
    workloadLow: 'Low',
    workloadEqual: 'Equal',
    workloadHigh: 'High',
    workloadVeryHigh: 'Very high',
    workloadManual: 'Manual',
    manualDishes: 'Manual dishes',
    manualDishesShort: 'dishes',
    editManualDishes: 'Edit dishes',
    manualAssignmentTitle: 'Manual assignment',
    manualAssignmentNote: 'Choose exactly which required dishes this chef should cook. The planner assigns the remaining dishes after this.',
    manualAssignmentSaved: 'Manual assignment saved.',
    manualAssignmentSummaryEmpty: 'No manual dishes set',
    manualAssignmentUnavailable: 'Choose a Co-Op first to edit manual dishes.',
    cannotCookDish: 'Cannot cook',
    useMyMasteriesForChef1: 'Use my gold masteries for Chef 1',
    goldMasteries: 'Gold masteries',
    editGoldMasteries: 'Edit gold masteries',
    goldMasteriesNote: 'Only Gold mastery matters here because it reduces cooking time.',
    searchDishes: 'Search dishes',
    noGoldMasteriesSelected: 'No Gold masteries selected yet.',
    myMasteriesActive: 'Using My Masteries for Chef 1',
    manualCountWarning: 'One or more manual workloads could not be filled completely.',
    estimatedWithTeam: 'Estimated with this team',
    predictedStatus: 'Predicted Status',
    assignedDishes: 'Assigned dishes',
    noAssignedDishes: 'No dishes assigned',
    noEligibleChef: 'No eligible chef can cook one or more required dishes.',
    impossibleMissingUnlock: 'Impossible: missing dish unlock',
    notDoable: 'Not doable',
    predictedRewards: 'Team rewards at predicted status',
    noRewardNoContribution: 'No reward without contribution',
    contributionWarning: 'Each chef must cook at least one required dish to receive rewards.',
    unassignedDishes: 'Unassigned dishes',
    chefCookTime: 'Cook time',
    bronze: 'Bronze',
    silver: 'Silver',
    gold: 'Gold',
    backButton: '← Back',
    personalRecommendations: 'Personal recommendations',
    myDexSettings: 'MyDex Settings',
    playerLevel: 'Player Level',
    xpNeeded: 'XP Needed',
    availableStoves: 'Available Stoves',
    holidayMode: 'Include holiday foods?',
    includeSpecialDishes: 'Include special dishes?',
    showIngredients: 'Show ingredients?',
    ingredientDetails: 'Ingredients',
    ingredientCost: 'Ingredient cost',
    exclude: 'Exclude',
    include: 'Include',
    auto: 'Auto',
    myDexHint: 'Insert your data for personalized recommendations.',
    bestSummaryTitle: 'Best of Summary',
    bestSummaryXpMin: 'Best XP/min',
    bestSummaryRawXp: 'Best raw XP',
    bestSummaryProfitMin: 'Best profit/min',
    bestSummaryRawProfit: 'Best raw profit',
    bestSummaryPortionMin: 'Best portion/min',
    bestSummaryRawPortion: 'Best raw portion',
    recommendedMasteriesTitle: 'Recommended Next Masteries',
    recommendedMasteriesNote: 'Best dishes for your next mastery!',
    useRegisteredMasteries: 'Use my registered masteries',
    currentMastery: 'Current Mastery',
    recommendedStar: 'Recommended Star',
    benefit: 'Benefit',
    requirement: 'Requirement',
    noRecommendedMasteries: 'No mastery recommendations available for this level/settings.',
    alreadyMasteredBest: 'You already mastered the best dish for this! Nice!',
    dishesRequired: 'dishes required',
    masteryTotalForGold: 'Total: {0} dishes required for Gold',
    bestXpTitle: 'Best Dishes (XP)',
    bestProfitTitle: 'Best Dishes (Profit)',
    bestPortionsTitle: 'Best dishes (Portions)',
    image: 'Image',
    recommendation: 'Recommendation',
    dish: 'Dish',
    level: 'Level',
    duration: 'Duration',
    category: 'Category',
    profit: 'Profit',
    profitMin: 'Profit/min',
    portions: 'Portions',
    portionsMin: 'Portions/min',
    xpPlansTitle: 'XP Needed Plans',
    xpPlansNote: 'Best level up plans to base your needs and availability.',
    plan: 'Plan',
    xpEach: 'XP Each',
    dishesNeeded: 'Dishes Needed',
    batches: 'Batches',
    totalCookTime: 'Total Cook Time',
    stoves: 'Stoves',
    actions: 'Actions',
    clearChef: 'Clear chef',
    resetWorkloads: 'Reset workloads',
    note: 'Note',
    specialDishes: 'Special Dishes',
    specialDishesNote: 'Special dishes are shown separately.',
    holidayDishes: 'Holiday Dishes',
    holidayDishesNote: 'Enable Auto mode to include these automatically.',
    completeDishList: 'Complete dish list',
    sortFullDishDex: 'Sort Full DishDex',
    sortBy: 'Sort by',
    availableDishDex: 'Available DishDex',
    availableDishDexNote: 'Complete dish list with XP, profit, portions, time, category and requirements.',
    cost: 'Cost',
    revenue: 'Revenue',
    requirements: 'Requirements',
    type: 'Type',
    loadingXml: 'Loading Café XML...',
    dataLoaded: 'Café data loaded!',
    couldNotLoadData: 'Could not load Café data.',
    dishesReady: 'dishes ready',
    noXpRecommendations: 'No XP recommendations available for this level/settings.',
    noProfitRecommendations: 'No profit recommendations available for this level/settings.',
    noPortionRecommendations: 'No portion recommendations available for this level/settings.',
    noDishesAvailable: 'No dishes available.',
    noAvailableDish: 'No available dish',
    setXpAboveZero: 'Set XP Needed above 0.',
    noDishMatchesPlan: 'No dish matches this plan.',
    special: 'Special',
    holiday: 'Holiday',
    regular: 'Regular',
    fullTagSpecial: 'Special',
    fullTagChristmas: 'Christmas',
    fullTagEaster: 'Easter',
    fullTagHalloween: 'Halloween',
    holidayActive: 'Holiday: Active',
    holidayInactive: 'Holiday: Inactive',
    profitLower: 'profit',
    bestActive: 'Best active',
    bestFast: 'Best fast',
    bestShort: 'Best short',
    bestMedium: 'Best medium',
    bestLong: 'Best long',
    bestVeryLong: 'Best very long',
    bestDayOff: 'Best day-off',
    activeWord: 'active',
    fastWord: 'fast',
    shortWord: 'short',
    mediumWord: 'medium',
    longWord: 'long',
    veryLongWord: 'very long',
    dayOffWord: 'day-off',
    metricXpMin: 'XP/min',
    metricProfitMin: 'profit/min',
    metricPortionMin: 'portion/min',
    activePlan: 'Active-time',
    fastPlan: 'Fast-time',
    shortPlan: 'Short-time',
    mediumPlan: 'Medium-time',
    longPlan: 'Long-time',
    veryLongPlan: 'Very long',
    dayOffPlan: 'Day off',
    activeNote: 'Best XP/min for 10 minutes or less.',
    fastNote: 'Best XP/min between 11 minutes and 1 hour.',
    shortNote: 'Best XP/min between 1 h 1 min and 3 h.',
    mediumNote: 'Best XP/min between 3 h 1 min and 6 h.',
    longNote: 'Best XP/min between 6 h 1 min and 12 h.',
    veryLongNote: 'Best XP/min between 12 h 1 min and 23 h.',
    dayOffNote: 'Best XP/min for 23 h 1 min or more.',
    sortStandard: 'Cookbook order',
    sortLevelAsc: 'Level: low to high',
    sortLevelDesc: 'Level: high to low',
    sortNameAsc: 'Alphabetical A-Z',
    sortNameDesc: 'Alphabetical Z-A',
    sortCategory: 'Category',
    sortDurationAsc: 'Time: Short to Long',
    sortDurationDesc: 'Time: Long to Short',
    sortProfitAsc: 'Raw Profit: low to high',
    sortProfitDesc: 'Raw Profit: high to low',
    sortXpAsc: 'Raw XP: low to high',
    sortXpDesc: 'Raw XP: high to low',
    sortProfitPerMinAsc: 'Profit/min: low to high',
    sortProfitPerMinDesc: 'Profit/min: high to low',
    sortXpPerMinAsc: 'XP/min: low to high',
    sortXpPerMinDesc: 'XP/min: high to low',
    sortServingsAsc: 'Portions: low to high',
    sortServingsDesc: 'Portions: high to low',
    sortServingsPerMinAsc: 'Portions/min: low to high',
    sortServingsPerMinDesc: 'Portions/min: high to low',
    profileSettingsTitle: 'Chef Profile',
    profileSettingsNote: 'Your profile is saved locally in this browser only.',
    profileLevelUnlocksTitle: 'Level {0} unlocks:',
    fridges: 'Fridges',
    counters: 'Counters',
    waiters: 'Waiters',
    instantCookings: 'Instant cookings',
    chefName: 'Chef name',
    profileSaved: 'Profile saved locally.',
    masteriesEyebrow: 'Dish perks',
    loadData: 'Load data',
    downloadData: 'Download data',
    deleteData: 'Delete data',
    searchDish: 'Search dish',
    searchDishPlaceholder: 'Search dish...',
    mastery: 'Mastery',
    effects: 'Effects',
    bronze: 'Bronze',
    silver: 'Silver',
    gold: 'Gold',
    portionsLower: 'portion(s)',
    xpUpper: 'XP',
    confirmDelete: 'Are you sure? This will delete your saved profile, masteries and Co-Op teams.',
    dataDeleted: 'Saved profile, masteries and Co-Op teams deleted.',
    dataLoadedMessage: 'Data loaded successfully.',
    dataLoadError: 'Could not load this data file.',
    dataDownloaded: 'Data file downloaded.',
    noMasteryRows: 'No dishes match this search.',
    masteryView: 'View',
    masteryListVertical: 'List (vertical reader)',
    masteryListHorizontal: 'List (horizontal reader)',
    masteryCookbook: 'Cook Book (Legacy)',
    previousPage: '← Previous',
    nextPage: 'Next →',
    masteryBookPage: 'Page',
    masteryCompletionProgress: 'Mastery completion progress:'
  },

  pt: {
    mainSubtitle: 'Acesse informações sobre todos os pratos!',
    chooseMode: 'Escolha um modo',
    chooseModeNote: 'Selecione como você quer usar o DishDex.',
    languageLabel: '🌐 Idioma',
    darkTheme: 'Tema escuro',
    myDexDescription: 'Acesse seu DishDex pessoal com base no seu nível, XP e tempo disponível.',
    toFashionDex: 'Ir para o FashionDex',
    fashionDexDescription: 'Abrir o FashionDex do Cappuccino Fashion.',
    fullDishDexTitle: 'DishDex completo',
    fullDishDexDescription: 'Acesse o DishDex completo com todas as informações.',
    myTimeTitle: 'Meu Tempo',
    myTimeDescription: 'Planeje pratos de acordo com seu tempo.',
    myTimeEyebrow: 'Planejamento de tempo',
    myTimeSettings: 'Configurações do Meu Tempo',
    myTimeQuestion: 'Por quanto tempo você quer cozinhar?',
    targetTime: 'Tempo alvo',
    hoursShort: 'h',
    minutesShort: 'min',
    myTimeMargin: 'Margem',
    myTimePlayerLevelLabel: 'Nível:',
    myTimeTargetLabel: 'Tempo:',
    myTimeMarginLabel: 'Margem:',
    myTimeBestMatches: 'Melhores resultados',
    myTimeBestMatchesNote: 'Melhores pratos dentro do tempo escolhido.',
    myTimeAllMatches: 'Todos os pratos encontrados',
    myTimeAllMatchesNote: 'Todos os pratos disponíveis nesse intervalo, ordenados por nível.',
    myTimeWindowLabel: 'Mostrando pratos de {0} até {1}.',
    myTimeNoWindow: 'Defina um tempo alvo acima de 0.',
    clearCookTime: 'Limpar tempo',
    clearMargin: 'Limpar margem',
    playerLevelShort: 'Nível do jogador',
    targetShort: 'Alvo',
    marginShort: 'Margem',
    noTimeMatches: 'Nenhum prato combina com esse intervalo. Tente aumentar a margem.',
    myProfileTitle: 'Meu Perfil',
    myProfileDescription: 'Salve o nome do chef, nível e quantidade padrão de fogões.',
    myMasteriesTitle: 'Minhas Estrelas',
    myMasteriesDescription: 'Registre as estrelas dos pratos e aplique os bônus no MyDex.',
    coopPlannerTitle: 'Planejador de Co-Ops',
    coopPlannerDescription: 'Consulte e planeje sua próxima Co-Op aqui.',
    coopPlannerEyebrow: 'Cozinha em equipe',
    coopListTitle: 'Co-Op planner',
    coopListNote: 'Consulte e planeje sua próxima Co-Op aqui!',
    coopSearch: 'Procurar Co-Op',
    coopSearchPlaceholder: 'Procurar Co-Op...',
    coopNumber: 'Co-Op',
    maxMembers: 'Máx. membros',
    baseRewards: 'Recompensas base',
    maxRewardsYourLevel: 'Recompensas máximas (seu nível)',
    rewardDetails: 'Detalhes da recompensa',
    cashReward: 'Cafédólares',
    goldReward: 'Ouro',
    goldDeadline: 'Prazo para Ouro',
    silverDeadline: 'Prazo para Prata',
    bronzeDeadline: 'Prazo para Bronze',
    planCoop: 'Planejar!',
    selectedCoopPlanTitle: 'Plano de Co-Op selecionado',
    noCoopSelected: 'Escolha uma Co-Op e clique em Planejar!',
    noCoopsAvailable: 'Nenhuma Co-Op disponível.',
    coopShortDescription: 'Descrição',
    coopRequirements: 'Pratos necessários',
    minimumDishLevel: 'Nível mínimo dos pratos',
    totalStoveHours: 'Horas de fogão totais',
    rewardEstimateAtYourLevel: 'Estimativa de XP no seu nível',
    coopTeamTitle: 'Equipe de Co-Op',
    coopTeamNote: 'Registre até cinco chefs e salve até dez equipes.',
    loadTeam: 'Carregar equipe',
    teamName: 'Nome da equipe',
    newTeam: 'Nova equipe',
    saveTeam: 'Salvar equipe',
    deleteTeam: 'Apagar equipe',
    useProfileForChef1: 'Usar Meu Perfil no Chef 1',
    chef: 'Chef',
    chefFallback: 'Chef',
    teamSaved: 'Equipe salva localmente.',
    teamDeleted: 'Equipe apagada.',
    teamLimitReached: 'Você pode salvar até 10 equipes.',
    confirmDeleteTeam: 'Apagar esta equipe salva?',
    selectedTeam: 'Equipe selecionada',
    teamRewardsGold: 'Recompensas da equipe com Ouro',
    noTeamMembers: 'Adicione pelo menos um chef nesta equipe.',
    assignmentComingSoon: 'A distribuição dos pratos vem na próxima fase.',
    assignmentPlanTitle: 'Distribuição dos pratos',
    workload: 'Carga',
    workloadMinimum: 'Mínima',
    workloadLow: 'Baixa',
    workloadEqual: 'Igual',
    workloadHigh: 'Alta',
    workloadVeryHigh: 'Muito alta',
    workloadManual: 'Manual',
    manualDishes: 'Pratos manuais',
    manualDishesShort: 'pratos',
    editManualDishes: 'Editar pratos',
    manualAssignmentTitle: 'Distribuição manual',
    manualAssignmentNote: 'Escolha exatamente quais pratos necessários este chef deve cozinhar. O planejador distribui o restante depois disso.',
    manualAssignmentSaved: 'Distribuição manual salva.',
    manualAssignmentSummaryEmpty: 'Nenhum prato manual definido',
    manualAssignmentUnavailable: 'Escolha uma Co-Op primeiro para editar os pratos manuais.',
    cannotCookDish: 'Não pode cozinhar',
    useMyMasteriesForChef1: 'Usar minhas estrelas douradas no Chef 1',
    goldMasteries: 'Estrelas douradas',
    editGoldMasteries: 'Editar estrelas douradas',
    goldMasteriesNote: 'Aqui só a estrela de Ouro importa, porque ela reduz o tempo de preparo.',
    searchDishes: 'Procurar pratos',
    noGoldMasteriesSelected: 'Nenhuma estrela dourada selecionada ainda.',
    myMasteriesActive: 'Usando Minhas Estrelas no Chef 1',
    manualCountWarning: 'Uma ou mais cargas manuais não puderam ser preenchidas completamente.',
    estimatedWithTeam: 'Estimado com esta equipe',
    predictedStatus: 'Status previsto',
    assignedDishes: 'Pratos atribuídos',
    noAssignedDishes: 'Nenhum prato atribuído',
    noEligibleChef: 'Nenhum chef elegível pode cozinhar um ou mais pratos necessários.',
    impossibleMissingUnlock: 'Impossível: falta desbloquear prato',
    notDoable: 'Não viável',
    predictedRewards: 'Recompensas no status previsto',
    noRewardNoContribution: 'Sem recompensa sem contribuição',
    contributionWarning: 'Cada chef precisa cozinhar pelo menos um prato necessário para receber recompensas.',
    unassignedDishes: 'Pratos não atribuídos',
    chefCookTime: 'Tempo de preparo',
    bronze: 'Bronze',
    silver: 'Prata',
    gold: 'Ouro',
    copyAssignment: 'Copiar distribuição',
    assignmentCopied: 'Distribuição copiada!',
    assignmentCopyFailed: 'Não foi possível copiar a distribuição.',
    backButton: '← Voltar',
    personalRecommendations: 'Recomendações pessoais',
    myDexSettings: 'Configurações do MyDex',
    playerLevel: 'Nível do jogador',
    xpNeeded: 'XP necessário',
    availableStoves: 'Fogões disponíveis',
    holidayMode: 'Incluir comidas de feriado?',
    includeSpecialDishes: 'Incluir pratos especiais?',
    showIngredients: 'Mostrar ingredientes?',
    ingredientDetails: 'Ingredientes',
    ingredientCost: 'Custo dos ingredientes',
    exclude: 'Excluir',
    include: 'Incluir',
    auto: 'Auto',
    myDexHint: 'Insira seus dados para recomendações personalizadas.',
    bestSummaryTitle: 'Resumo dos Melhores Pratos',
    bestSummaryXpMin: 'Melhor XP/min',
    bestSummaryRawXp: 'Melhor XP bruto',
    bestSummaryProfitMin: 'Melhor lucro/min',
    bestSummaryRawProfit: 'Melhor lucro bruto',
    bestSummaryPortionMin: 'Melhor porção/min',
    bestSummaryRawPortion: 'Melhor porção bruta',
    recommendedMasteriesTitle: 'Próximas estrelas recomendadas',
    recommendedMasteriesNote: 'Melhores pratos para sua próxima estrela!',
    useRegisteredMasteries: 'Use minhas estrelas registradas',
    currentMastery: 'Estrelas atuais',
    recommendedStar: 'Estrela recomendada',
    benefit: 'Benefício',
    requirement: 'Requisito',
    noRecommendedMasteries: 'Nenhuma recomendação de estrela disponível para este nível/configuração.',
    alreadyMasteredBest: 'Você já dominou o melhor prato para isso! Boa!',
    dishesRequired: 'pratos necessários',
    masteryTotalForGold: 'Total: {0} pratos necessários para Ouro',
    bestXpTitle: 'Melhores pratos (XP)',
    bestProfitTitle: 'Melhores pratos (Lucro)',
    bestPortionsTitle: 'Melhores pratos (Porções)',
    image: 'Imagem',
    recommendation: 'Recomendação',
    dish: 'Prato',
    level: 'Nível',
    duration: 'Duração',
    category: 'Categoria',
    profit: 'Lucro',
    profitMin: 'Lucro/min',
    portions: 'Porções',
    portionsMin: 'Porções/min',
    xpPlansTitle: 'Planos de XP necessário',
    xpPlansNote: 'Melhores planos para subir de nível com base nas suas necessidades e disponibilidade.',
    plan: 'Plano',
    xpEach: 'XP por prato',
    dishesNeeded: 'Pratos necessários',
    batches: 'Rodadas',
    totalCookTime: 'Tempo total',
    stoves: 'Fogões',
    actions: 'Ações',
    clearChef: 'Limpar chef',
    resetWorkloads: 'Resetar cargas',
    note: 'Nota',
    specialDishes: 'Pratos especiais',
    specialDishesNote: 'Pratos especiais são exibidos separadamente.',
    holidayDishes: 'Pratos de feriado',
    holidayDishesNote: 'Ative o modo Auto para incluir esses pratos automaticamente.',
    completeDishList: 'Lista completa de pratos',
    sortFullDishDex: 'Ordenar DishDex completo',
    sortBy: 'Ordenar por',
    availableDishDex: 'DishDex disponível',
    availableDishDexNote: 'Lista completa de pratos com XP, lucro, porções, tempo, categoria e requisitos.',
    cost: 'Custo',
    revenue: 'Receita',
    requirements: 'Requisitos',
    type: 'Tipo',
    loadingXml: 'Carregando XML do Café...',
    dataLoaded: 'Dados do Café carregados!',
    couldNotLoadData: 'Não foi possível carregar os dados do Café.',
    dishesReady: 'pratos prontos',
    noXpRecommendations: 'Nenhuma recomendação de XP disponível para este nível/configuração.',
    noProfitRecommendations: 'Nenhuma recomendação de lucro disponível para este nível/configuração.',
    noPortionRecommendations: 'Nenhuma recomendação de porções disponível para este nível/configuração.',
    noDishesAvailable: 'Nenhum prato disponível.',
    noAvailableDish: 'Nenhum prato disponível',
    setXpAboveZero: 'Defina o XP necessário acima de 0.',
    noDishMatchesPlan: 'Nenhum prato combina com este plano.',
    special: 'Especial',
    holiday: 'Feriado',
    regular: 'Normal',
    fullTagSpecial: 'Especial',
    fullTagChristmas: 'Natal',
    fullTagEaster: 'Páscoa',
    fullTagHalloween: 'Halloween',
    holidayActive: 'Feriado: ativo',
    holidayInactive: 'Feriado: inativo',
    profitLower: 'lucro',
    bestActive: 'Melhor ativo',
    bestFast: 'Melhor rápido',
    bestShort: 'Melhor curto',
    bestMedium: 'Melhor médio',
    bestLong: 'Melhor longo',
    bestVeryLong: 'Melhor muito longo',
    bestDayOff: 'Melhor folga',
    activeWord: 'ativo',
    fastWord: 'rápido',
    shortWord: 'curto',
    mediumWord: 'médio',
    longWord: 'longo',
    veryLongWord: 'muito longo',
    dayOffWord: 'de folga',
    metricXpMin: 'XP/min',
    metricProfitMin: 'lucro/min',
    metricPortionMin: 'porção/min',
    activePlan: 'Ativo',
    fastPlan: 'Rápido',
    shortPlan: 'Curto',
    mediumPlan: 'Médio',
    longPlan: 'Longo',
    veryLongPlan: 'Muito longo',
    dayOffPlan: 'Dia de folga',
    activeNote: 'Melhor XP/min para 10 minutos ou menos.',
    fastNote: 'Melhor XP/min entre 11 minutos e 1 hora.',
    shortNote: 'Melhor XP/min entre 1 h 1 min e 3 h.',
    mediumNote: 'Melhor XP/min entre 3 h 1 min e 6 h.',
    longNote: 'Melhor XP/min entre 6 h 1 min e 12 h.',
    veryLongNote: 'Melhor XP/min entre 12 h 1 min e 23 h.',
    dayOffNote: 'Melhor XP/min para 23 h 1 min ou mais.',
    sortStandard: 'Ordem do livro',
    sortLevelAsc: 'Nível: menor para maior',
    sortLevelDesc: 'Nível: maior para menor',
    sortNameAsc: 'Alfabética A-Z',
    sortNameDesc: 'Alfabética Z-A',
    sortCategory: 'Categoria',
    sortDurationAsc: 'Tempo: curto para longo',
    sortDurationDesc: 'Tempo: longo para curto',
    sortProfitAsc: 'Lucro bruto: menor para maior',
    sortProfitDesc: 'Lucro bruto: maior para menor',
    sortXpAsc: 'XP bruto: menor para maior',
    sortXpDesc: 'XP bruto: maior para menor',
    sortProfitPerMinAsc: 'Lucro/min: menor para maior',
    sortProfitPerMinDesc: 'Lucro/min: maior para menor',
    sortXpPerMinAsc: 'XP/min: menor para maior',
    sortXpPerMinDesc: 'XP/min: maior para menor',
    sortServingsAsc: 'Porções: menor para maior',
    sortServingsDesc: 'Porções: maior para menor',
    sortServingsPerMinAsc: 'Porções/min: menor para maior',
    sortServingsPerMinDesc: 'Porções/min: maior para menor',
    profileSettingsTitle: 'Perfil do Chef',
    profileSettingsNote: 'Seu perfil é salvo localmente apenas neste navegador.',
    profileLevelUnlocksTitle: 'Nível {0} desbloqueia:',
    fridges: 'Geladeiras',
    counters: 'Balcões',
    waiters: 'Garçons',
    instantCookings: 'Preparos instantâneos',
    chefName: 'Nome do chef',
    profileSaved: 'Perfil salvo localmente.',
    masteriesEyebrow: 'Bônus dos pratos',
    loadData: 'Carregar dados',
    downloadData: 'Baixar dados',
    deleteData: 'Apagar dados',
    searchDish: 'Procurar prato',
    searchDishPlaceholder: 'Procurar prato...',
    mastery: 'Estrelas',
    effects: 'Efeitos',
    bronze: 'Bronze',
    silver: 'Prata',
    gold: 'Ouro',
    portionsLower: 'porções',
    xpUpper: 'XP',
    confirmDelete: 'Tem certeza? Isso apagará seu perfil, suas estrelas e suas equipes de Co-Op salvas.',
    dataDeleted: 'Perfil, estrelas e equipes de Co-Op salvos foram apagados.',
    dataLoadedMessage: 'Dados carregados com sucesso.',
    dataLoadError: 'Não foi possível carregar este arquivo de dados.',
    dataDownloaded: 'Arquivo de dados baixado.',
    noMasteryRows: 'Nenhum prato combina com esta busca.',
    masteryView: 'Visualização',
    masteryListVertical: 'Lista (leitura vertical)',
    masteryListHorizontal: 'Lista (leitura horizontal)',
    masteryCookbook: 'Livro de receitas (legado)',
    previousPage: '← Anterior',
    nextPage: 'Próxima →',
    masteryBookPage: 'Página',
    masteryCompletionProgress: 'Progresso de conclusão das estrelas:'
  }
};

const SORT_OPTIONS = [
  ['level-asc', 'sortLevelAsc'],
  ['level-desc', 'sortLevelDesc'],
  ['name-asc', 'sortNameAsc'],
  ['name-desc', 'sortNameDesc'],
  ['duration-asc', 'sortDurationAsc'],
  ['duration-desc', 'sortDurationDesc'],
  ['profit-asc', 'sortProfitAsc'],
  ['profit-desc', 'sortProfitDesc'],
  ['xp-asc', 'sortXpAsc'],
  ['xp-desc', 'sortXpDesc'],
  ['profitPerMin-asc', 'sortProfitPerMinAsc'],
  ['profitPerMin-desc', 'sortProfitPerMinDesc'],
  ['xpPerMin-asc', 'sortXpPerMinAsc'],
  ['xpPerMin-desc', 'sortXpPerMinDesc'],
  ['servings-asc', 'sortServingsAsc'],
  ['servings-desc', 'sortServingsDesc'],
  ['servingsPerMin-asc', 'sortServingsPerMinAsc'],
  ['servingsPerMin-desc', 'sortServingsPerMinDesc']
];

let allDishRecords = [];
let allIngredientRecords = [];
let ingredientRecordById = new Map();
let cafeTextById = new Map();
let allCoopRecords = [];
const DISH_CALCULATOR_MAX_INGREDIENTS = 5;
const DISH_CALCULATOR_MIN_XP_PER_MIN = 1;
let dishCalculatorState = {
  existingDishId: null,
  cooktimeUnit: 'minutes',
  cooktimeMinutes: 60,
  similarDishes: []
};
let levelLimitsByLevel = new Map();
let currentLanguage = 'en';
let uiTranslations = {};
let userData = loadUserData();
let masteryCookbookPage = 0;

document.addEventListener('DOMContentLoaded', main);

async function main() {
  try {
    setupTimeBackground();
    setupTheme();
    setupLanguage();
    await loadDishDexUiLanguage(currentLanguage);
    setupNavigation();
    setupDataActions();
    setupClassicDishTooltip();
    setupIngredientIconTooltips();
    setupDishCalculator();
    setupCafeQuiz();
    applyUiLanguage();

    setStatus(t('loadingXml'), 'ok');

    levelLimitsByLevel = await loadLevelLimits();
    ensureUserDefaults();
    ensureCoopTeamDefaults();
    syncProfileInputs();
    syncMyDexInputs();
    syncMyTimeInputs();
    renderCoopTeamEditor();

    allDishRecords = await loadDishRecords(getCafeLanguageCode(currentLanguage));
    allCoopRecords = await loadCoopRecords(getCafeLanguageCode(currentLanguage));

    setStatus(t('dataLoaded'), 'ok');
    updateDataSummary();

    bindInputs();
    renderMyDex();
    renderFullIngredientPicker();
    renderFullDishDex();
    renderMyTime();
    renderCoopPlanner();
    restoreLastCoopPlanPreview();
    renderMasteries();
    refreshDishCalculator();
    renderCafeQuizLanding();
    if (pendingCafeSyncReturn) finishCafeSyncReturn(pendingCafeSyncReturn);
    if (!window.location.hash) {
      history.replaceState(null, '', '#home');
    }
    handleHashNavigation();
  } catch (error) {
    console.error(error);
    setStatus(t('couldNotLoadData'), 'bad');
    document.getElementById('dataSummary').textContent = String(error.message || error);
  }
}


// The Café site performs login and consent. DishDex only generates a one-time
// state and accepts a validated JSON profile on the return redirect.
function startCafeSync() {
  try {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    const state = btoa(String.fromCharCode(...bytes))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    sessionStorage.setItem(CAFE_SYNC_STATE_KEY, state);
    window.location.assign(`${CAFE_SYNC_BASE_URL}?state=${encodeURIComponent(state)}`);
  } catch (error) {
    navigateToScreen('profileScreen');
    showCafeSyncFeedback('error', t('cafeSyncStartError'));
  }
}

function captureCafeSyncReturn() {
  const hash = window.location.hash.slice(1);
  if (!hash.startsWith('cafe-sync=')) return null;

  // Remove the private payload from the address bar immediately, even if malformed.
  history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}#profile`);

  let expectedState = null;
  try {
    expectedState = sessionStorage.getItem(CAFE_SYNC_STATE_KEY);
    sessionStorage.removeItem(CAFE_SYNC_STATE_KEY); // Single use, including failures.
  } catch (_) {
    // Storage is unavailable: fail closed.
  }
  const params = new URLSearchParams(hash);
  return {
    expectedState,
    receivedStates: params.getAll('state'),
    encodedPayloads: params.getAll('cafe-sync')
  };
}

function parseCafeSyncProfile(encoded) {
  if (typeof encoded !== 'string' || !encoded || encoded.length > 20000 ||
      !/^[A-Za-z0-9_-]+$/.test(encoded) || encoded.length % 4 === 1) {
    throw new Error('Invalid Café sync encoding');
  }
  const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
  const profile = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  const plain = obj => obj !== null && typeof obj === 'object' &&
    !Array.isArray(obj) && Object.getPrototypeOf(obj) === Object.prototype;

  if (!plain(profile) || profile.type !== 'cappuccino-dishdex-profile' ||
      profile.version !== 1 || typeof profile.chefName !== 'string' ||
      profile.chefName.length < 1 || profile.chefName.length > 50 ||
      !Number.isInteger(profile.level) || profile.level < 0 || profile.level > 999 ||
      (Object.hasOwn(profile, 'xpNeeded') &&
        (typeof profile.xpNeeded !== 'number' || !Number.isFinite(profile.xpNeeded) || profile.xpNeeded < 0)) ||
      !plain(profile.masteries)) {
    throw new Error('Invalid Café sync profile');
  }

  const entries = Object.entries(profile.masteries);
  if (entries.length > 1000 || entries.some(([id, level]) =>
      !/^\d{1,6}$/.test(id) || !Number.isInteger(level) || level < 1 || level > 3)) {
    throw new Error('Invalid Café sync masteries');
  }
  const masteries = Object.fromEntries(entries);
  return {
    chefName: profile.chefName,
    level: profile.level,
    masteries,
    ...(Object.hasOwn(profile, 'xpNeeded') ? { xpNeeded: profile.xpNeeded } : {})
  };
}

// Display only the age of the last successful manual Café Link.
function updateCafeSyncStatus() {
  const element = document.getElementById('cafeLinkLastSynced');
  if (!element) return;
  const timestamp = userData.cafeLastSyncedAt;
  if (!Number.isFinite(timestamp) || timestamp <= 0) {
    element.textContent = t('cafeNeverSynced');
    return;
  }

  const age = Math.max(0, Date.now() - timestamp);
  let relative;
  if (age < 60 * 1000) relative = t('cafeJustNow');
  else if (age < 60 * 60 * 1000) relative = t('cafeMinutesAgo').replace('{0}', String(Math.floor(age / 60000)));
  else if (age < 24 * 60 * 60 * 1000) relative = t('cafeHoursAgo').replace('{0}', String(Math.floor(age / 3600000)));
  else relative = t('cafeDaysAgo').replace('{0}', String(Math.floor(age / 86400000)));
  element.textContent = t('cafeLastSynced').replace('{0}', relative);
}

function refreshAfterCafeSync() {
  updateCafeSyncStatus();
  // Match the screens and inputs refreshed by the existing JSON importer.
  syncProfileInputs(false);
  syncMyDexInputs(true);
  syncMyTimeInputs(false);
  renderCoopTeamEditor();
  renderCoopPlanner();
  restoreLastCoopPlanPreview();
  renderMasteries();
  renderMyDex();
  renderFullDishDex();
  renderMyTime();
}

function finishCafeSyncReturn(callback) {
  const [receivedState] = callback.receivedStates;
  if (!callback.expectedState || callback.receivedStates.length !== 1 ||
      receivedState !== callback.expectedState || callback.encodedPayloads.length !== 1) {
    showCafeSyncFeedback('error', t('cafeSyncError'));
    return;
  }

  let profile;
  try {
    profile = parseCafeSyncProfile(callback.encodedPayloads[0]);
  } catch (_) {
    showCafeSyncFeedback('error', t('cafeSyncError'));
    return;
  }

  const snapshot = JSON.parse(JSON.stringify(userData));
  const oldLevel = userData.level;
  const usedDefaultStoves = userData.availableStoves === getDefaultStovesForLevel(oldLevel);
  userData.chefName = profile.chefName;
  userData.level = profile.level;
  userData.masteries = profile.masteries; // Full replacement removes old stars.
  if (Object.hasOwn(profile, 'xpNeeded')) userData.xpNeeded = profile.xpNeeded;
  userData.myTime.playerLevel = profile.level;
  if (usedDefaultStoves) userData.availableStoves = getDefaultStovesForLevel(profile.level);
  userData.cafeLastSyncedAt = Date.now();
  saveUserData();
  cafeSyncUndoSnapshot = snapshot;
  refreshAfterCafeSync();
  showCafeSyncFeedback('success', t('cafeSyncSuccess'));
}

function showCafeSyncFeedback(status, message) {
  const feedback = document.getElementById('cafeSyncFeedback');
  const label = document.getElementById('cafeSyncMessage');
  const undo = document.getElementById('cafeSyncUndoButton');
  if (!feedback || !label || !undo) return;
  label.textContent = message; // Never interpolate received text as HTML.
  feedback.dataset.status = status;
  feedback.classList.remove('hidden');
  undo.classList.toggle('hidden', status !== 'success' || !cafeSyncUndoSnapshot);
}

function undoCafeSync() {
  if (!cafeSyncUndoSnapshot) return;
  userData = cafeSyncUndoSnapshot;
  cafeSyncUndoSnapshot = null;
  saveUserData();
  refreshAfterCafeSync();
  showCafeSyncFeedback('undo', t('cafeSyncUndone'));
}

function setupTimeBackground() {
  applyTimeBackground();

  // Re-check once per minute so the background can change while the page is open.
  window.setInterval(applyTimeBackground, 60 * 1000);
}

function applyTimeBackground() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();

  let backgroundClass = 'bg-night';

  // Morning: 4:00 AM to 9:00 AM
  if (minutes >= 4 * 60 && minutes <= 9 * 60) {
    backgroundClass = 'bg-morning';
  }

  // Day: 9:01 AM to 4:45 PM
  else if (minutes >= 9 * 60 + 1 && minutes <= 16 * 60 + 45) {
    backgroundClass = 'bg-day';
  }

  // Sunset: 4:46 PM to 6:30 PM
  else if (minutes >= 16 * 60 + 46 && minutes <= 18 * 60 + 30) {
    backgroundClass = 'bg-sunset';
  }

  // Night: 6:31 PM to 3:59 AM
  else {
    backgroundClass = 'bg-night';
  }

  document.body.classList.remove(
    'bg-morning',
    'bg-day',
    'bg-sunset',
    'bg-night'
  );

  document.body.classList.add(backgroundClass);
}

function setupTheme() {
  const toggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('dishDexTheme');
  const shouldUseDark = savedTheme === null ? true : savedTheme === 'dark';

  document.body.classList.toggle('dark-theme', shouldUseDark);
  toggle.checked = shouldUseDark;

  toggle.addEventListener('change', () => {
    const isDark = toggle.checked;
    document.body.classList.toggle('dark-theme', isDark);
    localStorage.setItem('dishDexTheme', isDark ? 'dark' : 'light');
  });
}

function setupLanguage() {
  const select = document.getElementById('languageSelect');
  const savedLanguage = localStorage.getItem('dishDexLanguage');

  currentLanguage = normalizeUiLanguage(savedLanguage || detectBrowserLanguage());
  select.value = currentLanguage;
  document.documentElement.lang = getHtmlLanguageCode(currentLanguage);

  select.addEventListener('change', async () => {
    currentLanguage = normalizeUiLanguage(select.value);
    localStorage.setItem('dishDexLanguage', currentLanguage);
    document.documentElement.lang = getHtmlLanguageCode(currentLanguage);
    await loadDishDexUiLanguage(currentLanguage);
    applyUiLanguage();
    renderProfileUnlocks();
    syncSearchPlaceholder();

    try {
      setStatus(t('loadingXml'), 'ok');
      document.getElementById('dataSummary').textContent = '';
      allDishRecords = await loadDishRecords(getCafeLanguageCode(currentLanguage));
      allCoopRecords = await loadCoopRecords(getCafeLanguageCode(currentLanguage));
      setStatus(t('dataLoaded'), 'ok');
      updateDataSummary();
      syncProfileInputs();
      syncMyDexInputs(true);
      syncMyTimeInputs(false);
      renderCoopTeamEditor();
      renderMyDex();
      renderFullIngredientPicker();
      renderFullDishDex();
      renderMyTime();
      renderCoopPlanner();
      restoreLastCoopPlanPreview();
      renderMasteries();
      refreshDishCalculator();
      updateCafeQuizLanguage();
    } catch (error) {
      console.error(error);
      setStatus(t('couldNotLoadData'), 'bad');
      document.getElementById('dataSummary').textContent = String(error.message || error);
    }
  });
}

function detectBrowserLanguage() {
  const language = String(navigator.language || navigator.userLanguage || '').replace('-', '_');
  const lower = language.toLowerCase();
  if (lower.startsWith('zh_cn') || lower === 'zh') return 'zh_CN';
  if (lower.startsWith('zh_tw') || lower.startsWith('zh_hk')) return 'zh_TW';
  const shortCode = lower.slice(0, 2);
  const matched = SUPPORTED_LANGUAGE_CODES.find(code => code.toLowerCase() === shortCode);
  return matched || 'en';
}

function normalizeUiLanguage(languageCode) {
  const code = String(languageCode || 'en');
  if (SUPPORTED_LANGUAGE_CODES.includes(code)) return code;
  const normalized = code.replace('-', '_');
  if (SUPPORTED_LANGUAGE_CODES.includes(normalized)) return normalized;
  const shortCode = normalized.toLowerCase().slice(0, 2);
  return SUPPORTED_LANGUAGE_CODES.find(candidate => candidate.toLowerCase() === shortCode) || 'en';
}

function getCafeLanguageCode(languageCode = currentLanguage) {
  const normalizedLanguage = normalizeUiLanguage(languageCode);
  return CAFE_LANGUAGE_CODES.has(normalizedLanguage) ? normalizedLanguage : 'en';
}

function getHtmlLanguageCode(languageCode = currentLanguage) {
  const normalizedLanguage = normalizeUiLanguage(languageCode);
  if (normalizedLanguage === 'pt') return 'pt-BR';
  if (normalizedLanguage === 'zh_CN') return 'zh-CN';
  if (normalizedLanguage === 'zh_TW') return 'zh-TW';
  return normalizedLanguage.replace('_', '-');
}

const SCREEN_HASHES = {
  welcomeScreen: 'home',
  myDexScreen: 'mydex',
  fullDishDexScreen: 'fulldishdex',
  myTimeScreen: 'mytime',
  coopPlannerScreen: 'coopplanner',
  profileScreen: 'profile',
  masteriesScreen: 'masteries',
  dishCalculatorScreen: 'dishcalculator',
  cafeQuizScreen: 'cafequiz'
};

const HASH_SCREENS = Object.fromEntries(
  Object.entries(SCREEN_HASHES).map(([screenId, hash]) => [hash, screenId])
);

function setupNavigation() {
  document.getElementById('openMyDex').addEventListener('click', () => {
    navigateToScreen('myDexScreen');
  });

  document.getElementById('openFullDishDex').addEventListener('click', () => {
    navigateToScreen('fullDishDexScreen');
  });

  document.getElementById('openMyTime').addEventListener('click', () => {
    navigateToScreen('myTimeScreen');
  });

  document.getElementById('openCoopPlanner').addEventListener('click', () => {
    navigateToScreen('coopPlannerScreen');
  });

  document.getElementById('openProfile').addEventListener('click', () => {
    navigateToScreen('profileScreen');
  });

  document.getElementById('openMasteries').addEventListener('click', () => {
    navigateToScreen('masteriesScreen');
  });

  document.getElementById('openCafeQuiz').addEventListener('click', () => {
    navigateToScreen('cafeQuizScreen');
  });

  document.querySelectorAll('[data-back]').forEach(button => {
    button.addEventListener('click', () => navigateToScreen('welcomeScreen'));
  });

  window.addEventListener('hashchange', handleHashNavigation);
  const fullSort = document.getElementById('fullSortSelect');
  fullSort.value = localStorage.getItem(FULL_SORT_STORAGE_KEY) || 'level-asc';
  fullSort.addEventListener('change', () => {
    localStorage.setItem(FULL_SORT_STORAGE_KEY, fullSort.value);
    renderFullDishDex();
  });
  const categoryFilter = document.getElementById('fullCategoryFilter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', () => {
      localStorage.setItem(FULL_CATEGORY_STORAGE_KEY, categoryFilter.value);
      renderFullDishDex();
    });
  }

  setupFullDishDexDiscovery();

  const fullUseMasteriesToggle = document.getElementById('fullUseMasteriesToggle');
  if (fullUseMasteriesToggle) {
    fullUseMasteriesToggle.checked = getFullUseMasteriesSetting();
    fullUseMasteriesToggle.addEventListener('change', () => {
      localStorage.setItem(FULL_USE_MASTERIES_STORAGE_KEY, fullUseMasteriesToggle.checked ? 'true' : 'false');
      renderFullDishDex();
    });
  }
}

// Full DishDex discovery: the search matches localized dish AND ingredient names.
// The ingredient picker filters by stable XML IDs (not translated names).
function setupFullDishDexDiscovery() {
  const search = document.getElementById('fullDishSearch');
  const clearSearch = document.getElementById('fullDishClearSearch');
  const picker = document.getElementById('fullIngredientPicker');
  const toggle = document.getElementById('fullIngredientFilterButton');
  const clearIngredient = document.getElementById('fullIngredientClearButton');
  const pickerSearch = document.getElementById('fullIngredientPickerSearch');
  const grid = document.getElementById('fullIngredientPickerGrid');
  if (!search || !picker || !toggle || !pickerSearch || !grid) return;

  search.addEventListener('input', () => renderFullDishDex());
  clearSearch.addEventListener('click', () => {
    search.value = '';
    renderFullDishDex();
    search.focus();
  });
  toggle.addEventListener('click', () => {
    const willOpen = picker.classList.contains('hidden');
    picker.classList.toggle('hidden', !willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) { renderFullIngredientPicker(); pickerSearch.focus(); }
  });
  pickerSearch.addEventListener('input', renderFullIngredientPicker);
  pickerSearch.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    picker.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter-ingredient]');
    if (!button) return;
    const selected = String(button.dataset.filterIngredient || '');
    const next = getFullIngredientFilterId() === selected ? '' : selected;
    if (next) localStorage.setItem(FULL_INGREDIENT_STORAGE_KEY, next);
    else localStorage.removeItem(FULL_INGREDIENT_STORAGE_KEY);
    picker.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    pickerSearch.value = ''; // Reopening the picker shows every ingredient again.
    renderFullIngredientPicker();
    renderFullDishDex();
    toggle.focus();
  });
  clearIngredient.addEventListener('click', () => {
    localStorage.removeItem(FULL_INGREDIENT_STORAGE_KEY);
    renderFullIngredientPicker();
    renderFullDishDex();
    toggle.focus();
  });
}

function getFullIngredientFilterId() {
  const id = localStorage.getItem(FULL_INGREDIENT_STORAGE_KEY) || '';
  if (id && allIngredientRecords.length && !ingredientRecordById.has(id)) {
    localStorage.removeItem(FULL_INGREDIENT_STORAGE_KEY);
    return '';
  }
  return id;
}

function updateFullIngredientFilterStatus() {
  const id = getFullIngredientFilterId();
  const ingredient = ingredientRecordById.get(id);
  const clear = document.getElementById('fullIngredientClearButton');
  const toggle = document.getElementById('fullIngredientFilterButton');
  if (!clear || !toggle) return;
  clear.classList.toggle('hidden', !ingredient);
  clear.textContent = ingredient ? `${ingredient.name} ×` : '';
  clear.setAttribute('aria-label', t('clearIngredientFilter'));
  toggle.classList.toggle('has-ingredient-filter', !!ingredient);
}

function renderFullIngredientPicker() {
  const grid = document.getElementById('fullIngredientPickerGrid');
  if (!grid) return;
  const query = normalizeSearch(document.getElementById('fullIngredientPickerSearch')?.value || '');
  const selected = getFullIngredientFilterId();
  // Only offer ingredients used by at least one recipe.
  const used = new Set(allDishRecords.flatMap(record => (record.requirementItems || []).map(item => String(item.id))));
  const ingredients = allIngredientRecords.filter(ingredient => used.has(ingredient.id) &&
    (!query || normalizeSearch(`${ingredient.name} ${ingredient.key} ${ingredient.id}`).includes(query)));
  grid.innerHTML = ingredients.length ? ingredients.map(ingredient => {
    const id = String(ingredient.id);
    const name = escapeHtml(ingredient.name);
    const type = ingredient.category === 'fancy' ? ' fancy' : Number(ingredient.events) ? ' event' : '';
    const selectedClass = selected === id ? ' selected' : '';
    const icon = /^\d{1,6}$/.test(id)
      ? `<img class="ingredient-icon-image" src="./ingredients/${id}.png" alt="" loading="lazy" decoding="async"><span class="ingredient-icon-fallback" hidden>${name}</span>`
      : `<span class="ingredient-icon-fallback">${name}</span>`;
    return `<button type="button" class="full-ingredient-option${type}${selectedClass}" data-filter-ingredient="${escapeHtml(id)}" aria-pressed="${selected === id}" aria-label="${name}"><span class="full-ingredient-option-image">${icon}</span><span class="full-ingredient-option-name">${name}</span></button>`;
  }).join('') : `<p class="full-ingredient-no-match">${escapeHtml(t('noIngredientMatches'))}</p>`;
  updateFullIngredientFilterStatus();
}

function getFullUseMasteriesSetting() {
  const saved = localStorage.getItem(FULL_USE_MASTERIES_STORAGE_KEY);
  return saved === null ? true : saved === 'true';
}

function navigateToScreen(screenId) {
  const hash = SCREEN_HASHES[screenId] || 'home';
  if (window.location.hash === `#${hash}`) {
    showScreen(screenId);
    return;
  }
  window.location.hash = hash;
}

function handleHashNavigation() {
  const rawHash = String(window.location.hash || '#home').replace(/^#/, '') || 'home';
  const screenId = HASH_SCREENS[rawHash] || 'welcomeScreen';
  showScreen(screenId);
}

function setupDataActions() {
  ['homeCafeLinkButton', 'profileCafeSyncButton'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', startCafeSync);
  });
  document.getElementById('cafeSyncUndoButton')?.addEventListener('click', undoCafeSync);
  window.setInterval(updateCafeSyncStatus, 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateCafeSyncStatus();
  });

  const dataFileInput = document.getElementById('dataFileInput');
  ['loadDataButton', 'profileLoadDataButton'].forEach(id => {
    const button = document.getElementById(id);
    if (button) button.addEventListener('click', () => dataFileInput?.click());
  });

  if (dataFileInput) {
    dataFileInput.addEventListener('change', event => {
      const file = event.target.files && event.target.files[0];
      if (file) importUserData(file);
      event.target.value = '';
    });
  }

  ['downloadDataButton', 'profileDownloadDataButton'].forEach(id => {
    const button = document.getElementById(id);
    if (button) button.addEventListener('click', exportUserData);
  });

  ['deleteDataButton', 'profileDeleteDataButton'].forEach(id => {
    const button = document.getElementById(id);
    if (button) button.addEventListener('click', deleteUserData);
  });

  const coopSearch = document.getElementById('coopSearch');
  if (coopSearch) coopSearch.addEventListener('input', renderCoopPlanner);

  const coopListBody = document.getElementById('coopListBody');
  if (coopListBody) {
    coopListBody.addEventListener('click', event => {
      const button = event.target.closest('[data-coop-number]');
      if (!button) return;
      const coopNumber = Math.max(0, Math.floor(Number(button.getAttribute('data-coop-number') || 0)));
      userData.selectedCoopNumber = coopNumber;
      saveUserData();
      renderCoopPlanPreview(coopNumber);
    });
  }

  const coopPlanPreview = document.getElementById('coopPlanPreview');
  if (coopPlanPreview) {
    coopPlanPreview.addEventListener('change', event => {
      const select = event.target.closest('[data-plan-workload]');
      if (select) {
        updateCoopMemberWorkload(select);
        return;
      }

    });

    coopPlanPreview.addEventListener('input', event => {
    });

    coopPlanPreview.addEventListener('click', event => {
      const manualButton = event.target.closest('[data-open-manual-assignment]');
      if (manualButton) {
        openManualAssignmentEditor(Number(manualButton.getAttribute('data-member-slot')));
        return;
      }

      const resetButton = event.target.closest('[data-reset-workloads]');
      if (resetButton) {
        resetCoopWorkloads();
        return;
      }

      const button = event.target.closest('[data-copy-assignment]');
      if (!button) return;
      copyCurrentCoopAssignment(button);
    });
  }

  bindCoopTeamControls();

  document.getElementById('masterySearch').addEventListener('input', () => {
    masteryCookbookPage = 0;
    renderMasteries();
  });

  const masteryViewMode = document.getElementById('masteryViewMode');
  if (masteryViewMode) {
    masteryViewMode.value = localStorage.getItem(MASTERY_VIEW_STORAGE_KEY) || 'vertical';
    masteryViewMode.addEventListener('change', () => {
      masteryCookbookPage = 0;
      localStorage.setItem(MASTERY_VIEW_STORAGE_KEY, masteryViewMode.value);
      renderMasteries();
    });
  }

  const masteryHolidayMode = document.getElementById('masteryHolidayMode');
  if (masteryHolidayMode) {
    const saved = localStorage.getItem(MASTERY_HOLIDAY_STORAGE_KEY);
    masteryHolidayMode.value = ['Auto', 'Include', 'Exclude'].includes(saved) ? saved : 'Auto';
    masteryHolidayMode.addEventListener('change', () => {
      localStorage.setItem(MASTERY_HOLIDAY_STORAGE_KEY, masteryHolidayMode.value);
      masteryCookbookPage = 0;
      renderMasteries();
    });
  }

  const masterySortSelect = document.getElementById('masterySortSelect');
  if (masterySortSelect) {
    masterySortSelect.value = getMasterySortMode();
    masterySortSelect.addEventListener('change', () => {
      masteryCookbookPage = 0;
      localStorage.setItem(MASTERY_SORT_STORAGE_KEY, getMasterySortMode());
      renderMasteries();
    });
  }

  const prevButton = document.getElementById('masteryBookPrev');
  const nextButton = document.getElementById('masteryBookNext');
  if (prevButton) {
    prevButton.addEventListener('click', () => {
      masteryCookbookPage = Math.max(0, masteryCookbookPage - 1);
      renderMasteries();
    });
  }
  if (nextButton) {
    nextButton.addEventListener('click', () => {
      masteryCookbookPage += 1;
      renderMasteries();
    });
  }

  const handleMasteryClick = event => {
    const button = event.target.closest('[data-mastery-level]');
    if (!button) return;

    const dishId = String(button.getAttribute('data-dish-id'));
    const clickedLevel = Number(button.getAttribute('data-mastery-level'));
    const currentLevel = getMasteryLevel(dishId);
    const nextLevel = currentLevel === clickedLevel ? clickedLevel - 1 : clickedLevel;

    setMasteryLevel(dishId, nextLevel);
  };

  document.getElementById('masteriesBody').addEventListener('click', handleMasteryClick);
  document.getElementById('masteriesCookbook').addEventListener('click', handleMasteryClick);
}


async function loadDishDexUiLanguage(languageCode = currentLanguage) {
  const normalizedLanguage = normalizeUiLanguage(languageCode);
  const paths = PATHS.uiLanguageFiles?.[normalizedLanguage] || PATHS.uiLanguageFiles.en;

  try {
    const text = await fetchFirstWorkingText(paths);
    const xml = parseNormalOrLooseXml(text, `DishDex ${normalizedLanguage} language XML`);
    const translations = {};
    Array.from(xml.getElementsByTagName('text')).forEach(node => {
      const id = getAttr(node, 'id');
      const name = getAttr(node, 'name');
      if (id) translations[id] = name;
    });
    uiTranslations[normalizedLanguage] = translations;
  } catch (error) {
    console.warn(`Could not load DishDex UI language file for ${normalizedLanguage}. Using embedded fallback.`, error);
    uiTranslations[normalizedLanguage] = I18N[normalizedLanguage] || I18N.en || {};
  }
}

function applyUiLanguage() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.textContent = t(key);
  });
  populateSortSelect();
  syncSearchPlaceholder();
  syncMyDexExtraSections();
  updateCafeSyncStatus();
  renderFullIngredientPicker();
  updateCafeQuizLanguage();
}

function syncSearchPlaceholder() {
  const search = document.getElementById('masterySearch');
  if (search) search.placeholder = t('searchDishPlaceholder');
  const coopSearch = document.getElementById('coopSearch');
  if (coopSearch) coopSearch.placeholder = t('coopSearchPlaceholder');
  const fullSearch = document.getElementById('fullDishSearch');
  if (fullSearch) fullSearch.placeholder = t('searchDishesIngredientsPlaceholder');
  const ingredientSearch = document.getElementById('fullIngredientPickerSearch');
  if (ingredientSearch) ingredientSearch.placeholder = t('searchIngredientsPlaceholder');
}

function populateSortSelect() {
  const select = document.getElementById('fullSortSelect');
  if (!select) return;

  const previousValue = select.value || localStorage.getItem(FULL_SORT_STORAGE_KEY) || 'level-asc';
  select.innerHTML = SORT_OPTIONS.map(([value, labelKey]) => {
    return `<option value="${escapeHtml(value)}">${escapeHtml(t(labelKey))}</option>`;
  }).join('');

  select.value = SORT_OPTIONS.some(option => option[0] === previousValue) ? previousValue : 'level-asc';
  populateCategoryFilter();
}

function populateCategoryFilter() {
  const select = document.getElementById('fullCategoryFilter');
  if (!select) return;
  const previous = select.value || localStorage.getItem(FULL_CATEGORY_STORAGE_KEY) || 'all';
  select.innerHTML = `<option value="all">${escapeHtml(t('allCategories'))}</option>` +
    Object.keys(CATEGORY_NAMES.en).map(key => `<option value="${key}">${escapeHtml(getCategoryName(key))}</option>`).join('');
  select.value = previous === 'all' || Object.hasOwn(CATEGORY_NAMES.en, previous) ? previous : 'all';
}

function t(key) {
  return uiTranslations[currentLanguage]?.[key]
    || NEW_UI_FALLBACK[currentLanguage]?.[key]
    || I18N[currentLanguage]?.[key]
    || uiTranslations.en?.[key]
    || NEW_UI_FALLBACK.en[key]
    || I18N.en[key]
    || key;
}

function updateDataSummary() {
  // The loaded counts are internal diagnostics, not player-facing homepage content.
  const summary = document.getElementById('dataSummary');
  if (summary) {
    summary.textContent = '';
    summary.classList.add('hidden');
  }
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.add('hidden'));
  document.getElementById(screenId).classList.remove('hidden');
  if (screenId === 'cafeQuizScreen') updateCafeQuizTimer();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getTimeBuckets() {
  const buckets = [
    { key: 'active', recommendationLabel: t('bestActive'), positionLabel: t('activeWord'), planLabel: t('activePlan'), note: t('activeNote'), matches: record => record.duration <= 10 },
    { key: 'fast', recommendationLabel: t('bestFast'), positionLabel: t('fastWord'), planLabel: t('fastPlan'), note: t('fastNote'), matches: record => record.duration >= 11 && record.duration <= 60 },
    { key: 'short', recommendationLabel: t('bestShort'), positionLabel: t('shortWord'), planLabel: t('shortPlan'), note: t('shortNote'), matches: record => record.duration >= 61 && record.duration <= 180 },
    { key: 'medium', recommendationLabel: t('bestMedium'), positionLabel: t('mediumWord'), planLabel: t('mediumPlan'), note: t('mediumNote'), matches: record => record.duration >= 181 && record.duration <= 360 },
    { key: 'long', recommendationLabel: t('bestLong'), positionLabel: t('longWord'), planLabel: t('longPlan'), note: t('longNote'), matches: record => record.duration >= 361 && record.duration <= 720 },
    { key: 'veryLong', recommendationLabel: t('bestVeryLong'), positionLabel: t('veryLongWord'), planLabel: t('veryLongPlan'), note: t('veryLongNote'), matches: record => record.duration >= 721 && record.duration <= 1380 },
    { key: 'dayOff', recommendationLabel: t('bestDayOff'), positionLabel: t('dayOffWord'), planLabel: t('dayOffPlan'), note: t('dayOffNote'), matches: record => record.duration >= 1381 && getBaseDuration(record) <= VERY_LONG_DISH_MINUTES }
  ];
  if (shouldRecommendVeryLong()) buckets.push({
    key: 'over48h', recommendationLabel: t('bestOver48h'), positionLabel: t('over48hWord'),
    planLabel: t('over48hPlan'), note: t('over48hNote'),
    matches: record => getBaseDuration(record) > VERY_LONG_DISH_MINUTES
  });
  return buckets;
}

async function loadLevelLimits() {
  try {
    const text = await fetchFirstWorkingText(PATHS.levelLimits);
    const xml = parseNormalOrLooseXml(text, 'CafeLevelXp.xml');
    const map = new Map();

    Array.from(xml.getElementsByTagName('limit')).forEach(node => {
      const level = Number(getAttr(node, 'l'));
      if (!Number.isFinite(level)) return;

      map.set(level, {
        stoves: toFiniteNumber(getAttr(node, 's'), 3),
        fridges: toFiniteNumber(getAttr(node, 'f'), 1),
        counters: toFiniteNumber(getAttr(node, 'c'), 3),
        waiters: toFiniteNumber(getAttr(node, 'w'), 1),
        instantCookings: toFiniteNumber(getAttr(node, 'i'), 12)
      });
    });

    return map;
  } catch (error) {
    console.warn('Could not load CafeLevelXp.xml:', error);
    return new Map();
  }
}

async function loadDishRecords(languageCode) {
  const cafeItemsText = await fetchText(PATHS.cafeItems);
  const cafeItemsXml = parseLooseXml(cafeItemsText, 'CafeItems.xml');
  const languageResult = await fetchFirstWorkingLanguageFile(PATHS.languageFiles[languageCode]);
  const cafeLanguageXml = parseNormalOrLooseXml(languageResult.text, 'Cafe language XML');

  const wodNodes = Array.from(cafeItemsXml.getElementsByTagName('wod'));
  const dishNodes = wodNodes.filter(node => getAttr(node, 'g') === 'Dish');
  const ingredientNodes = wodNodes.filter(node => getAttr(node, 'g') === 'Ingredient');
  const textNodes = Array.from(cafeLanguageXml.getElementsByTagName('text'));

  cafeTextById = new Map(textNodes.map(node => [String(getAttr(node, 'id') || '').toLowerCase(), decodeEntities(getAttr(node, 'name') || '')]).filter(([id]) => id));
  const recipeNameByDishKey = buildRecipeNameMap(textNodes);
  const ingredientNameByKey = buildIngredientNameMap(textNodes);
  const costById = {};
  const ingredientNameById = {};
  const ingredientKeyById = {};

  ingredientNodes.forEach(node => {
    const id = getAttr(node, 'id');
    const ingredientKey = getAttr(node, 't');
    if (!id) return;
    costById[id] = Number(getAttr(node, 'cash') || 0);
    ingredientKeyById[id] = ingredientKey;
    ingredientNameById[id] = ingredientNameByKey[ingredientKey.toLowerCase()] || prettyName(ingredientKey);
  });

  allIngredientRecords = ingredientNodes.map(node => {
    const id = getAttr(node, 'id');
    const ingredientKey = getAttr(node, 't');
    return {
      id: String(id || ''),
      key: ingredientKey,
      name: ingredientNameById[id] || prettyName(ingredientKey),
      level: Number(getAttr(node, 'level') || 0),
      cash: Number(getAttr(node, 'cash') || 0),
      gold: Number(getAttr(node, 'gold') || 0),
      category: String(getAttr(node, 'category') || '').toLowerCase(),
      events: Number(getAttr(node, 'events') || 0)
    };
  }).filter(item => item.id).sort((a, b) => a.name.localeCompare(b.name));
  ingredientRecordById = new Map(allIngredientRecords.map(item => [item.id, item]));

  const records = dishNodes.map((node, sourceIndex) => {
    const dishId = getAttr(node, 'id');
    const dishKey = getAttr(node, 't');
    const level = Number(getAttr(node, 'level') || 0);
    const xp = Number(getAttr(node, 'xp') || 0);
    const duration = Number(getAttr(node, 'duration') || 0);
    const servings = Number(getAttr(node, 'servings') || 0);
    const incomePerServing = Number(getAttr(node, 'incomePerServing') || 0);
    const categoryId = getAttr(node, 'dishcategory');
    const requirements = getAttr(node, 'requirements');
    const ingredientCost = calculateRequirementCost(requirements, costById);
    const revenue = incomePerServing * servings;
    const profit = revenue - ingredientCost;

    return {
      dishId,
      dishKey,
      sourceIndex,
      dishName: recipeNameByDishKey[dishKey.toLowerCase()] || prettyName(dishKey),
      level,
      xp,
      xpPerMin: duration > 0 ? xp / duration : 0,
      duration,
      durationText: formatDuration(duration),
      servings,
      servingsPerMin: duration > 0 ? servings / duration : 0,
      incomePerServing,
      ingredientCost,
      revenue,
      profit,
      profitPerMin: duration > 0 ? profit / duration : 0,
      categoryId,
      categoryName: getCategoryName(categoryId),
      requirements: formatRequirements(requirements, ingredientNameById),
      rawRequirements: requirements,
      requirementItems: parseDishRequirementItems(requirements),
      events: Number(getAttr(node, 'events') || 0),
      dishType: getDishType(dishKey, requirements, ingredientKeyById, Number(getAttr(node, 'events') || 0)),
      imageUrl: PATHS.imageBase + dishKey + '.png'
    };
  });

  records.forEach(record => {
    const holidayOffset = record.dishType === 'Holiday' ? 100000 : 0;
    record.cookbookSortIndex = holidayOffset + Number(record.sourceIndex || 0);
  });

  records.sort(standardDishSort);
  return records;
}

async function loadCoopRecords(languageCode) {
  const cafeItemsText = await fetchText(PATHS.cafeItems);
  const cafeItemsXml = parseLooseXml(cafeItemsText, 'CafeItems.xml');
  const languageResult = await fetchFirstWorkingLanguageFile(PATHS.languageFiles[languageCode]);
  const cafeLanguageXml = parseNormalOrLooseXml(languageResult.text, 'Cafe language XML');
  const textNodes = Array.from(cafeLanguageXml.getElementsByTagName('text'));
  const coopTextByNumber = buildCoopTextMap(textNodes);
  let englishCoopTextByNumber = coopTextByNumber;
  if (languageCode !== 'en') {
    try {
      const englishXmlResponse = await fetchFirstWorkingLanguageFile(PATHS.languageFiles.en);
      const englishXml = parseNormalOrLooseXml(englishXmlResponse.text, 'English Café language XML');
      englishCoopTextByNumber = buildCoopTextMap(Array.from(englishXml.getElementsByTagName('text')));
    } catch (error) {
      // Localized names remain usable if the English language file is unavailable.
      englishCoopTextByNumber = coopTextByNumber;
    }
  }
  const dishById = new Map(allDishRecords.map(record => [String(record.dishId), record]));

  return Array.from(cafeItemsXml.getElementsByTagName('wod'))
    .filter(node => getAttr(node, 'g') === 'Coop')
    .map((node, sourceIndex) => {
      const wodId = getAttr(node, 'id');
      const coopNumber = Number(getAttr(node, 't') || 0);
      const duration = Number(getAttr(node, 'duration') || 0);
      const requirementText = getAttr(node, 'dishes');
      const requirements = parseCoopRequirements(requirementText, dishById);
      const text = coopTextByNumber[String(coopNumber)] || {};
      const levels = requirements
        .map(req => Number(req.dish?.level || 0))
        .filter(level => Number.isFinite(level) && level > 0);
      const totalStoveMinutes = requirements.reduce((sum, req) => {
        return sum + Number(req.amount || 0) * Number(req.dish?.duration || 0);
      }, 0);

      return {
        wodId,
        coopNumber,
        sourceIndex,
        title: text.title || `Co-Op ${coopNumber}`,
        englishTitle: englishCoopTextByNumber[String(coopNumber)]?.title || text.title || '',
        eventCode: Number(getAttr(node, 'events') || 0),
        shortDescription: text.shortDescription || '',
        longDescription: text.longDescription || '',
        maxMembers: Number(getAttr(node, 'maxMember') || 0),
        maxLevel: Number(getAttr(node, 'maxLevel') || 129),
        rewardCash: Number(getAttr(node, 'chips') || 0),
        baseXp: Number(getAttr(node, 'xp') || 0),
        rewardGold: Number(getAttr(node, 'gold') || 0),
        duration,
        durationText: formatDuration(duration),
        goldDeadline: Math.floor(duration * 0.5),
        silverDeadline: Math.floor(duration * 0.75),
        requirements,
        requirementText,
        minDishLevel: levels.length ? Math.min(...levels) : 0,
        maxRequiredDishLevel: levels.length ? Math.max(...levels) : 0,
        totalStoveMinutes,
        iconUrl: `${PATHS.coopIconBase}${coopNumber}.png`
      };
    })
    .filter(coop => coop.coopNumber > 0 && coop.coopNumber !== 29)
    .sort((a, b) => a.coopNumber - b.coopNumber);
}

function getCategoryName(categoryId) {
  return uiTranslations[currentLanguage]?.['category' + String(categoryId)] || NEW_UI_FALLBACK[currentLanguage]?.['category' + String(categoryId)] || CATEGORY_NAMES[currentLanguage]?.[String(categoryId)] || CATEGORY_NAMES.en[String(categoryId)] || String(categoryId);
}

function bindInputs() {
  ['playerLevel', 'xpNeeded', 'stoveCount', 'holidayMode', 'includeSpecialDishesToggle', 'showIngredientsToggle'].forEach(id => {
    const element = document.getElementById(id);
    element.addEventListener('input', handleMyDexInputChange);
    element.addEventListener('change', handleMyDexInputChange);
  });

  ['myTimePlayerLevel', 'myTimeHours', 'myTimeMinutes', 'myTimeMarginPlusHours', 'myTimeMarginPlusMinutes', 'myTimeMarginMinusHours', 'myTimeMarginMinusMinutes', 'myTimeUseMasteriesToggle', 'myTimeAvoidDuplicatesToggle'].forEach(id => {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener('input', handleMyTimeInputChange);
    element.addEventListener('change', handleMyTimeInputChange);
  });

  setupRecommendationControls();
  setupMyDexExtraSections();
  setupGridViews();
  setupCoopDiscoveryControls();
  setupMyDexCoopRecommendationControls();

  const clearMyTimeTargetButton = document.getElementById('clearMyTimeTarget');
  if (clearMyTimeTargetButton) clearMyTimeTargetButton.addEventListener('click', clearMyTimeTarget);

  const clearMyTimeMarginButton = document.getElementById('clearMyTimeMargin');
  if (clearMyTimeMarginButton) clearMyTimeMarginButton.addEventListener('click', clearMyTimeMargin);

  document.getElementById('profileChefName').addEventListener('input', handleProfileInputChange);
  document.getElementById('profileLevel').addEventListener('input', handleProfileLevelChange);
  document.getElementById('profileStoves').addEventListener('input', handleProfileInputChange);
}

function handleMyDexInputChange() {
  userData.level = clampNumber(Number(document.getElementById('playerLevel').value || 1), 0, 999);
  userData.xpNeeded = Math.max(0, Number(document.getElementById('xpNeeded').value || 0));
  userData.availableStoves = Math.max(1, Number(document.getElementById('stoveCount').value || 1));
  userData.includeSpecialDishes = Boolean(document.getElementById('includeSpecialDishesToggle')?.checked);
  userData.showIngredients = Boolean(document.getElementById('showIngredientsToggle')?.checked);
  userData.myTime = normalizeMyTimeSettings(userData.myTime, userData.level);
  userData.myTime.playerLevel = userData.level;
  saveUserData();
  syncProfileInputs(false);
  syncMyTimeInputs(false);
  renderMyDex();
  renderMyTime();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
}

function handleProfileLevelChange() {
  const level = clampNumber(Number(document.getElementById('profileLevel').value || 1), 0, 999);
  userData.level = level;
  userData.availableStoves = getDefaultStovesForLevel(level);
  userData.myTime = normalizeMyTimeSettings(userData.myTime, level);
  userData.myTime.playerLevel = level;
  saveUserData();
  syncProfileInputs(false);
  syncMyDexInputs(true);
  syncMyTimeInputs(false);
  setProfileStatus(t('profileSaved'));
  renderMyDex();
  renderMyTime();
  renderCoopTeamEditor();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
}


function handleProfileInputChange() {
  userData.chefName = document.getElementById('profileChefName').value.trim();
  userData.level = clampNumber(Number(document.getElementById('profileLevel').value || 1), 0, 999);
  userData.availableStoves = Math.max(1, Number(document.getElementById('profileStoves').value || 1));
  userData.myTime = normalizeMyTimeSettings(userData.myTime, userData.level);
  userData.myTime.playerLevel = userData.level;
  saveUserData();
  syncMyDexInputs(true);
  syncMyTimeInputs(false);
  setProfileStatus(t('profileSaved'));
  renderMyDex();
  renderMyTime();
  renderCoopTeamEditor();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
}


const MYDEX_EXTRA_SECTIONS = {
  special: { contentId: 'myDexSpecialContent', storageKey: MYDEX_SPECIAL_VISIBLE_KEY, titleKey: 'specialDishes' },
  holiday: { contentId: 'myDexHolidayContent', storageKey: MYDEX_HOLIDAY_VISIBLE_KEY, titleKey: 'holidayDishes' }
};

function syncMyDexExtraSections() {
  for (const [name, section] of Object.entries(MYDEX_EXTRA_SECTIONS)) {
    const button = document.querySelector(`[data-mydex-extra-toggle="${name}"]`);
    const content = document.getElementById(section.contentId);
    if (!button || !content) continue;
    const visible = localStorage.getItem(section.storageKey) === 'true';
    content.hidden = !visible;
    button.setAttribute('aria-expanded', String(visible));
    button.setAttribute('aria-label', `${t(visible ? 'hideSection' : 'showSection')} ${t(section.titleKey)}`);
    const text = button.querySelector('[data-mydex-toggle-label]');
    if (text) text.textContent = t(visible ? 'hideSection' : 'showSection');
  }
}

function setupMyDexExtraSections() {
  for (const [name, section] of Object.entries(MYDEX_EXTRA_SECTIONS)) {
    const button = document.querySelector(`[data-mydex-extra-toggle="${name}"]`);
    if (!button) continue;
    button.addEventListener('click', () => {
      const wasVisible = localStorage.getItem(section.storageKey) === 'true';
      localStorage.setItem(section.storageKey, String(!wasVisible));
      syncMyDexExtraSections();
    });
  }
  syncMyDexExtraSections();
}

function renderMyDex() {
  if (!allDishRecords.length) return;

  const settings = getSettings();
  const availableDishes = allDishRecords
    .map(record => getDisplayDishRecord(record, getMyDexUseMasteriesSetting(), getFancyBoostSetting()))
    .filter(record => record.level <= settings.playerLevel);

  const regularCandidates = availableDishes.filter(record => {
    if (record.dishType === 'Special') return settings.includeSpecialDishes;
    if (record.dishType === 'Holiday') return shouldIncludeHolidayDish(record, settings.holidayMode);
    return true;
  });

  const specialDishes = availableDishes.filter(record => record.dishType === 'Special');
  const holidayDishes = availableDishes.filter(record => record.dishType === 'Holiday');

  const recommendedCandidates = regularCandidates.filter(recommendationDurationEligible);
  renderBestSummary(recommendedCandidates);
  renderRecommendedMasteries(recommendedCandidates);
  renderBestXp(buildBucketRecommendations(recommendedCandidates, 'metricXpMin', record => record.xpPerMin, 'xp'));
  renderBestProfit(buildBucketRecommendations(recommendedCandidates, 'metricProfitMin', record => record.profitPerMin, 'profit'));
  renderBestPortions(buildBucketRecommendations(recommendedCandidates, 'metricPortionMin', record => record.servingsPerMin, 'portions'));
  renderPlans(settings, buildXpPlans(recommendedCandidates));
  renderDishCards('specialDishesBody', specialDishes, 'Special');
  renderDishCards('holidayDishesBody', holidayDishes, 'Holiday');
  renderMyDexCoopSuggestions();
}

function renderBestSummary(records) {
  const items = [
    [t('bestSummaryXpMin'), findBestDish(records, record => record.xpPerMin), 'best-xp-1'],
    [t('bestSummaryRawXp'), findBestDish(records, record => record.xp), 'best-xp-3'],
    [t('bestSummaryProfitMin'), findBestDish(records, record => record.profitPerMin), 'best-profit-1'],
    [t('bestSummaryRawProfit'), findBestDish(records, record => record.profit), 'best-profit-3'],
    [t('bestSummaryPortionMin'), findBestDish(records, record => record.servingsPerMin), 'best-portions-1'],
    [t('bestSummaryRawPortion'), findBestDish(records, record => record.servings), 'best-portions-3']
  ];

  const body = document.getElementById('bestSummaryBody');
  const validItems = items.filter(item => item[1]);

  if (validItems.length === 0) {
    body.innerHTML = emptyRow(9, t('noDishesAvailable'));
    return;
  }

  body.innerHTML = validItems.map(([label, record, rowClass]) => summaryRowHtml(label, record, rowClass)).join('');
}


function renderRecommendedMasteries(records) {
  const items = [
    [t('bestSummaryXpMin'), findBestDish(records, record => record.xpPerMin, record => getMasteryLevel(record.dishId) < 3), 3, 'best-xp-1'],
    [t('bestSummaryRawXp'), findBestDish(records, record => record.xp, record => getMasteryLevel(record.dishId) < 2), 2, 'best-xp-3'],
    [t('bestSummaryProfitMin'), findBestDish(records, record => record.profitPerMin, record => getMasteryLevel(record.dishId) < 3), 3, 'best-profit-1'],
    [t('bestSummaryRawProfit'), findBestDish(records, record => record.profit, record => getMasteryLevel(record.dishId) < 1), 1, 'best-profit-3'],
    [t('bestSummaryPortionMin'), findBestDish(records, record => record.servingsPerMin, record => getMasteryLevel(record.dishId) < 3), 3, 'best-portions-1'],
    [t('bestSummaryRawPortion'), findBestDish(records, record => record.servings, record => getMasteryLevel(record.dishId) < 1), 1, 'best-portions-3']
  ];

  const body = document.getElementById('recommendedMasteriesBody');
  if (!body) return;

  const validItems = items.filter(item => item[1]);
  if (validItems.length === 0) {
    body.innerHTML = emptyRow(7, t('noRecommendedMasteries'));
    return;
  }

  body.innerHTML = validItems.map(([label, record, targetLevel, rowClass]) => {
    const currentLevel = getMasteryLevel(record.dishId);
    const requirement = getMasteryCountByLevel(record.dishId, getBaseDuration(record), targetLevel);

    return `
      <tr class="${rowClass}">
        <td>${imageHtml(record)}</td>
        <td>${escapeHtml(label)}</td>
        <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
        <td>${masteryStarsReadOnlyHtml(record)}</td>
        <td>${escapeHtml(starTitle(targetLevel))}</td>
        <td class="effects-cell">${recommendedMasteryBenefitHtml(record, targetLevel)}</td>
        <td>${number(requirement)} ${escapeHtml(t('dishesRequired'))}</td>
      </tr>
    `;
  }).join('');
}

function recommendedMasteryBenefitHtml(record, targetLevel) {
  const baseServings = getBaseServings(record);
  const baseXp = getBaseXp(record);
  const baseDuration = getBaseDuration(record);

  if (targetLevel === 1) {
    const bronzeBonus = Math.ceil(baseServings * MASTERY_SERVING_BONUS) - baseServings;
    return `<span class="effect-line effect-bronze">★ ${escapeHtml(t('bronze'))}: +${number(bronzeBonus)} ${escapeHtml(t('portionsLower'))}</span>`;
  }

  if (targetLevel === 2) {
    const silverBonus = Math.ceil(baseXp * MASTERY_XP_BONUS) - baseXp;
    return `<span class="effect-line effect-silver">★ ${escapeHtml(t('silver'))}: +${number(silverBonus)} ${escapeHtml(t('xpUpper'))}</span>`;
  }

  const finalTime = getMasteredDuration(baseDuration, 3);
  const savedTime = Math.max(0, baseDuration - finalTime);
  return `<span class="effect-line effect-gold">★ ${escapeHtml(t('gold'))}: -${escapeHtml(formatDuration(savedTime))}: ${escapeHtml(formatDuration(finalTime))}</span>`;
}


function assetIconHtml(type, className = 'stat-icon') {
  const icons = {
    cash: { src: 'cash.png', alt: t('cashReward') },
    xp: { src: 'xp.png', alt: 'XP' },
    gold: { src: 'gold.png', alt: t('goldReward') }
  };
  const icon = icons[type];
  if (!icon) return '';
  return `<img src="${escapeHtml(icon.src)}" alt="${escapeHtml(icon.alt)}" class="${escapeHtml(className)}" onerror="this.style.display='none'">`;
}

function valueWithIconHtml(type, value) {
  return `<span class="value-with-icon">${number(value)} ${assetIconHtml(type)}</span>`;
}

function decimalWithIconHtml(type, value) {
  return `<span class="value-with-icon">${decimal(value)} ${assetIconHtml(type)}</span>`;
}

function metricStackHtml(type, value, perMin) {
  return `
    <div class="metric-stack">
      <span>${number(value)} ${assetIconHtml(type)}</span>
      <small>${decimal(perMin)} ${assetIconHtml(type, 'stat-icon tiny-stat-icon')}/min</small>
    </div>
  `;
}

function portionMetricStackHtml(value, perMin) {
  return `
    <div class="metric-stack">
      <span>${number(value)}</span>
      <small>${decimal(perMin)}/min</small>
    </div>
  `;
}

// The recipe icons use dish requirement IDs, not translated names or filenames.
// Unknown or missing images fall back to their translated ingredient names.
function recipeIngredientIconsHtml(record) {
  const items = record?.requirementItems || [];
  if (!items.length) return '<span>—</span>';

  const buttons = items.map(item => {
    const id = String(item.id || '');
    const ingredient = ingredientRecordById.get(id);
    const ingredientName = ingredient?.name || `Unknown Item ${id}`;
    const quantity = Number(item.amount) || 0;
    const accessibleName = escapeHtml(`${ingredientName} ×${quantity}`);
    const safeName = escapeHtml(ingredientName);
    const safeQuantity = escapeHtml(String(quantity));
    const isFancy = ingredient?.category === 'fancy';
    const isEvent = Number(ingredient?.events || 0) !== 0;
    const kind = isFancy ? ' ingredient-icon-fancy' : isEvent ? ' ingredient-icon-event' : '';
    // Only numeric IDs may become file paths. Keep text fallback for unexpected IDs.
    const hasValidId = /^\d{1,6}$/.test(id);
    const artwork = hasValidId
      ? `<img class="ingredient-icon-image" src="./ingredients/${id}.png" alt="" loading="lazy" decoding="async"><span class="ingredient-icon-fallback" hidden>${safeName}</span>`
      : `<span class="ingredient-icon-fallback">${safeName}</span>`;
    return `<button type="button" class="ingredient-icon-chip${kind}" data-ingredient-icon data-ingredient-name="${safeName}" aria-label="${accessibleName}" aria-expanded="false">${artwork}<span class="ingredient-icon-quantity">×${safeQuantity}</span></button>`;
  });
  return `<span class="recipe-ingredient-icons" role="group" aria-label="${escapeHtml(t('ingredientDetails'))}">${buttons.join('')}</span>`;
}

function setupIngredientIconTooltips() {
  const tooltip = document.createElement('div');
  tooltip.className = 'ingredient-name-tooltip hidden';
  tooltip.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltip);
  let active = null;
  let pinned = false;

  const close = () => {
    if (active) active.setAttribute('aria-expanded', 'false');
    active = null;
    pinned = false;
    tooltip.classList.add('hidden');
  };
  const show = (button, pin = false) => {
    if (active && active !== button) active.setAttribute('aria-expanded', 'false');
    active = button;
    pinned = pin;
    // Attribute is text-only, so accented/localized names cannot inject markup.
    tooltip.textContent = button.getAttribute('aria-label') || button.getAttribute('data-ingredient-name') || '';
    tooltip.classList.remove('hidden');
    button.setAttribute('aria-expanded', 'true');
    const rect = button.getBoundingClientRect();
    const tip = tooltip.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - tip.width - 8, rect.left + (rect.width - tip.width) / 2));
    const above = rect.top - tip.height - 9;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${above >= 8 ? above : Math.min(window.innerHeight - tip.height - 8, rect.bottom + 9)}px`;
  };

  // Image error events don't bubble; use capture to support dynamically rendered rows.
  document.addEventListener('error', event => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.classList.contains('ingredient-icon-image')) return;
    image.hidden = true;
    const fallback = image.nextElementSibling;
    if (fallback?.classList.contains('ingredient-icon-fallback')) fallback.hidden = false;
    image.closest('.ingredient-icon-chip')?.classList.add('ingredient-icon-unavailable');
  }, true);
  document.addEventListener('pointerover', event => {
    const button = event.target.closest?.('[data-ingredient-icon]');
    if (button && !pinned) show(button);
  });
  document.addEventListener('pointerout', event => {
    const button = event.target.closest?.('[data-ingredient-icon]');
    if (button && active === button && !pinned && !button.contains(event.relatedTarget)) close();
  });
  document.addEventListener('focusin', event => {
    const button = event.target.closest?.('[data-ingredient-icon]');
    if (button && !pinned) show(button);
  });
  document.addEventListener('focusout', event => {
    if (event.target === active && !pinned) close();
  });
  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-ingredient-icon]');
    if (!button) { if (pinned) close(); return; }
    if (button === active && pinned) close();
    else show(button, true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && active) close();
  });
  window.addEventListener('scroll', () => { if (active) close(); }, true);
  window.addEventListener('resize', () => { if (active) close(); });
}

function ingredientDetailsRowHtml(record, colspan, rowClass = '') {
  if (!getSettings().showIngredients || !record) return '';
  return `
    <tr class="ingredient-detail-row ${escapeHtml(rowClass)}">
      <td colspan="${number(colspan)}">
        <div class="ingredient-detail-content">
          <strong>${escapeHtml(t('ingredientDetails'))}:</strong>
          ${recipeIngredientIconsHtml(record)}
          <span class="ingredient-cost"><strong>${escapeHtml(t('ingredientCost'))}:</strong> ${valueWithIconHtml('cash', record.ingredientCost)}</span>
        </div>
      </td>
    </tr>
  `;
}

function summaryRowHtml(label, record, rowClass) {
  return `
    <tr class="${rowClass}">
      <td>${imageHtml(record)}</td>
      <td>${escapeHtml(label)}</td>
      <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${metricStackHtml('xp', record.xp, record.xpPerMin)}</td>
      <td>${metricStackHtml('cash', record.profit, record.profitPerMin)}</td>
      <td>${portionMetricStackHtml(record.servings, record.servingsPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
    </tr>
    ${ingredientDetailsRowHtml(record, 9, rowClass)}
  `;
}

function buildBucketRecommendations(records, metricLabelKey, scoreFunction, sectionKey) {
  return getTimeBuckets().map((bucket, index) => {
    return [
      formatRecommendationLabel(bucket, metricLabelKey),
      findBestDish(records, scoreFunction, bucket.matches),
      `best-${sectionKey}-${index + 1}`
    ];
  });
}

function formatRecommendationLabel(bucket, metricLabelKey) {
  if (currentLanguage === 'pt') return `Melhor ${t(metricLabelKey)} ${bucket.positionLabel}`;
  return `${bucket.recommendationLabel} ${t(metricLabelKey)}`;
}

function buildXpPlans(records) {
  return getTimeBuckets().map(bucket => {
    return [bucket.planLabel, findBestDish(records, record => record.xpPerMin, bucket.matches), bucket.note, `row-${bucket.key}`];
  });
}

function getSettings() {
  return {
    playerLevel: clampNumber(Number(document.getElementById('playerLevel').value || 0), 0, 999),
    xpNeeded: Math.max(0, Number(document.getElementById('xpNeeded').value || 0)),
    stoveCount: Math.max(1, Number(document.getElementById('stoveCount').value || 1)),
    holidayMode: document.getElementById('holidayMode').value || 'Auto',
    includeSpecialDishes: Boolean(document.getElementById('includeSpecialDishesToggle')?.checked),
    showIngredients: Boolean(document.getElementById('showIngredientsToggle')?.checked)
  };
}

function renderBestXp(items) {
  const body = document.getElementById('bestXpBody');
  const validItems = items.filter(item => item[1]);
  if (validItems.length === 0) {
    body.innerHTML = emptyRow(7, t('noXpRecommendations'));
    return;
  }
  body.innerHTML = validItems.map(([label, record, rowClass]) => `
    <tr class="${rowClass}">
      <td>${imageHtml(record)}</td>
      <td>${escapeHtml(label)}</td>
      <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${metricStackHtml('xp', record.xp, record.xpPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
    </tr>
    ${ingredientDetailsRowHtml(record, 7, rowClass)}
  `).join('');
}

function renderBestProfit(items) {
  const body = document.getElementById('bestProfitBody');
  const validItems = items.filter(item => item[1]);
  if (validItems.length === 0) {
    body.innerHTML = emptyRow(7, t('noProfitRecommendations'));
    return;
  }
  body.innerHTML = validItems.map(([label, record, rowClass]) => `
    <tr class="${rowClass}">
      <td>${imageHtml(record)}</td>
      <td>${escapeHtml(label)}</td>
      <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${metricStackHtml('cash', record.profit, record.profitPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
    </tr>
    ${ingredientDetailsRowHtml(record, 7, rowClass)}
  `).join('');
}

function renderBestPortions(items) {
  const body = document.getElementById('bestPortionsBody');
  const validItems = items.filter(item => item[1]);
  if (validItems.length === 0) {
    body.innerHTML = emptyRow(7, t('noPortionRecommendations'));
    return;
  }
  body.innerHTML = validItems.map(([label, record, rowClass]) => `
    <tr class="${rowClass}">
      <td>${imageHtml(record)}</td>
      <td>${escapeHtml(label)}</td>
      <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${portionMetricStackHtml(record.servings, record.servingsPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
    </tr>
    ${ingredientDetailsRowHtml(record, 7, rowClass)}
  `).join('');
}

function renderPlans(settings, planItems) {
  const body = document.getElementById('xpPlansBody');
  body.innerHTML = planItems.map(([planName, record, note, rowClass]) => {
    if (!record || settings.xpNeeded <= 0) {
      return `
        <tr class="${rowClass}">
          <td></td>
          <td>${escapeHtml(planName)}</td>
          <td class="dish-name">${t('noAvailableDish')}</td>
          <td></td><td></td><td></td><td></td><td></td>
          <td>${number(settings.stoveCount)}</td>
          <td class="note-cell">${settings.xpNeeded <= 0 ? t('setXpAboveZero') : t('noDishMatchesPlan')}</td>
        </tr>
      `;
    }

    const dishesNeeded = Math.ceil(settings.xpNeeded / record.xp);
    const batchesNeeded = Math.ceil(dishesNeeded / settings.stoveCount);
    const totalCookTime = formatDuration(batchesNeeded * record.duration);

    return `
      <tr class="${rowClass}">
        <td>${imageHtml(record)}</td>
        <td>${escapeHtml(planName)}</td>
        <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
        <td>${valueWithIconHtml('xp', record.xp)}</td>
        <td>${escapeHtml(record.durationText)}</td>
        <td>${number(dishesNeeded)}</td>
        <td>${number(batchesNeeded)}</td>
        <td>${escapeHtml(totalCookTime)}</td>
        <td>${number(settings.stoveCount)}</td>
        <td class="note-cell">${escapeHtml(note)}</td>
      </tr>
      ${ingredientDetailsRowHtml(record, 10, rowClass)}
    `;
  }).join('');
}

function renderDishCards(containerId, records, fallbackType) {
  const container = document.getElementById(containerId);
  if (records.length === 0) {
    container.innerHTML = `<div class="empty">${escapeHtml(t('noDishesAvailable'))}</div>`;
    return;
  }

  container.innerHTML = records.map(record => {
    let typeLabel = dishTypeLabel(fallbackType);
    if (fallbackType === 'Holiday') {
      typeLabel = isHolidayDishActive(record, new Date()) ? t('holidayActive') : t('holidayInactive');
    }
    const ingredientLine = getSettings().showIngredients
      ? `<p class="dish-card-ingredients"><strong>${escapeHtml(t('ingredientDetails'))}:</strong> ${recipeIngredientIconsHtml(record)} · <strong>${escapeHtml(t('ingredientCost'))}:</strong> ${valueWithIconHtml('cash', record.ingredientCost)}</p>`
      : '';
    return `
      <article class="dish-card ${categoryClass(record.categoryId)}">
        <div>${imageHtml(record)}</div>
        <div>
          <h3>${dishNameWithClassicBadgeHtml(record)}</h3>
          <p><span class="dish-card-type-label">${escapeHtml(typeLabel)}</span> · ${t('level')} ${number(record.level)} · ${valueWithIconHtml('xp', record.xp)} · ${escapeHtml(record.durationText)}</p>
          <p>${valueWithIconHtml('cash', record.profit)} · ${decimalWithIconHtml('xp', record.xpPerMin)}/min</p>
          ${ingredientLine}
        </div>
      </article>
    `;
  }).join('');
}

function bindCoopTeamControls() {
  const teamSelect = document.getElementById('coopTeamSelect');
  const teamName = document.getElementById('coopTeamName');
  const membersBody = document.getElementById('coopTeamMembersBody');
  const newButton = document.getElementById('newCoopTeamButton');
  const saveButton = document.getElementById('saveCoopTeamButton');
  const deleteButton = document.getElementById('deleteCoopTeamButton');
  const profileButton = document.getElementById('useProfileForLeaderButton');
  const useMyMasteriesToggle = document.getElementById('useMyMasteriesChef1Toggle');
  const goldMasteryEditor = document.getElementById('coopGoldMasteryEditor');
  const manualAssignmentEditor = document.getElementById('coopManualAssignmentEditor');

  if (teamSelect) {
    teamSelect.addEventListener('change', () => {
      userData.selectedCoopTeamId = teamSelect.value;
      saveUserData();
      activeCoopGoldMasteryMemberIndex = null;
      activeCoopManualAssignmentMemberSlot = null;
      renderCoopTeamEditor();
      renderCoopPlanner();
      clearCoopPlanPreview();
    });
  }

  if (teamName) {
    teamName.addEventListener('input', () => {
      const team = getSelectedCoopTeam();
      team.name = teamName.value.trim() || team.name;
      saveUserData();
      renderCoopTeamSelectOnly();
      refreshCurrentCoopPlanPreview();
      setCoopTeamStatus(t('teamSaved'));
    });
  }

  if (membersBody) {
    membersBody.addEventListener('input', event => {
      const input = event.target.closest('[data-team-field]');
      if (!input) return;
      updateSelectedTeamFromMemberInput(input);
      setCoopTeamStatus(t('teamSaved'));
    });

    membersBody.addEventListener('change', event => {
      const input = event.target.closest('[data-team-field]');
      if (!input) return;
      updateSelectedTeamFromMemberInput(input, true);
      setCoopTeamStatus(t('teamSaved'));
    });

    membersBody.addEventListener('click', event => {
      const masteryButton = event.target.closest('[data-edit-member-masteries-index]');
      if (masteryButton) {
        activeCoopGoldMasteryMemberIndex = Number(masteryButton.getAttribute('data-edit-member-masteries-index'));
        coopGoldMasterySearchTerm = '';
        renderCoopGoldMasteryEditor();
        return;
      }

      const button = event.target.closest('[data-clear-member-index]');
      if (!button) return;
      clearCoopTeamMember(Number(button.getAttribute('data-clear-member-index')));
    });
  }

  if (newButton) newButton.addEventListener('click', createNewCoopTeam);
  if (saveButton) saveButton.addEventListener('click', () => {
    saveSelectedTeamFromInputs();
    setCoopTeamStatus(t('teamSaved'));
  });
  if (deleteButton) deleteButton.addEventListener('click', deleteSelectedCoopTeam);
  if (profileButton) profileButton.addEventListener('click', fillTeamLeaderFromProfile);

  if (useMyMasteriesToggle) {
    useMyMasteriesToggle.addEventListener('change', () => {
      const team = getSelectedCoopTeam();
      team.useMyMasteriesForChef1 = Boolean(useMyMasteriesToggle.checked);
      saveUserData();
      renderCoopGoldMasteryEditor();
      refreshCurrentCoopPlanPreview();
      setCoopTeamStatus(t('teamSaved'));
    });
  }

  if (goldMasteryEditor) {
    goldMasteryEditor.addEventListener('input', event => {
      const input = event.target.closest('[data-coop-gold-mastery-search]');
      if (!input) return;
      coopGoldMasterySearchTerm = input.value;
      const cursorPosition = input.selectionStart;
      renderCoopGoldMasteryEditor();
      const nextInput = document.querySelector('[data-coop-gold-mastery-search]');
      if (nextInput) {
        nextInput.focus();
        if (Number.isFinite(cursorPosition)) nextInput.setSelectionRange(cursorPosition, cursorPosition);
      }
    });

    goldMasteryEditor.addEventListener('click', event => {
      if (event.target === goldMasteryEditor) {
        activeCoopGoldMasteryMemberIndex = null;
        renderCoopGoldMasteryEditor();
        return;
      }

      const toggleButton = event.target.closest('[data-toggle-coop-gold-mastery]');
      if (toggleButton) {
        toggleCoopGoldMastery(
          Number(toggleButton.getAttribute('data-member-index')),
          String(toggleButton.getAttribute('data-dish-id'))
        );
        return;
      }

      const closeButton = event.target.closest('[data-close-gold-mastery-editor]');
      if (closeButton) {
        activeCoopGoldMasteryMemberIndex = null;
        renderCoopGoldMasteryEditor();
      }
    });
  }


  if (manualAssignmentEditor) {
    manualAssignmentEditor.addEventListener('input', event => {
      const input = event.target.closest('[data-manual-assignment-dish-id]');
      if (!input) return;
      updateManualAssignmentDish(input);
    });

    manualAssignmentEditor.addEventListener('click', event => {
      if (event.target === manualAssignmentEditor) {
        activeCoopManualAssignmentMemberSlot = null;
        renderCoopManualAssignmentEditor();
        return;
      }

      const closeButton = event.target.closest('[data-close-manual-assignment-editor]');
      if (closeButton) {
        activeCoopManualAssignmentMemberSlot = null;
        renderCoopManualAssignmentEditor();
      }
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    let shouldRender = false;
    if (activeCoopGoldMasteryMemberIndex !== null && activeCoopGoldMasteryMemberIndex !== undefined) {
      activeCoopGoldMasteryMemberIndex = null;
      shouldRender = true;
    }
    if (activeCoopManualAssignmentMemberSlot !== null && activeCoopManualAssignmentMemberSlot !== undefined) {
      activeCoopManualAssignmentMemberSlot = null;
      renderCoopManualAssignmentEditor();
    }
    if (shouldRender) renderCoopGoldMasteryEditor();
  });
}

function renderCoopTeamEditor() {
  const teamSelect = document.getElementById('coopTeamSelect');
  const teamName = document.getElementById('coopTeamName');
  const membersBody = document.getElementById('coopTeamMembersBody');
  const newButton = document.getElementById('newCoopTeamButton');
  if (!teamSelect || !teamName || !membersBody) return;

  ensureCoopTeamDefaults();
  const selectedTeam = getSelectedCoopTeam();

  renderCoopTeamSelectOnly();
  teamName.value = selectedTeam?.name || '';
  const useMyMasteriesToggle = document.getElementById('useMyMasteriesChef1Toggle');
  if (useMyMasteriesToggle) useMyMasteriesToggle.checked = Boolean(selectedTeam.useMyMasteriesForChef1);
  membersBody.innerHTML = selectedTeam.members.map((member, index) => coopTeamMemberRowHtml(member, index)).join('');
  renderCoopGoldMasteryEditor();
  renderCoopManualAssignmentEditor();
  if (newButton) newButton.disabled = userData.coopTeams.length >= MAX_COOP_TEAMS;
}

function renderCoopTeamSelectOnly() {
  const teamSelect = document.getElementById('coopTeamSelect');
  if (!teamSelect) return;
  const currentValue = userData.selectedCoopTeamId;
  teamSelect.innerHTML = (userData.coopTeams || []).map((team, index) => {
    const name = team.name || (currentLanguage === 'pt' ? `Equipe ${index + 1}` : `Team ${index + 1}`);
    return `<option value="${escapeHtml(team.id)}">${escapeHtml(name)}</option>`;
  }).join('');
  teamSelect.value = currentValue;
}

function coopTeamMemberRowHtml(member, index) {
  const slot = index + 1;
  const levelValue = member.level === '' || member.level === null || member.level === undefined ? '' : number(member.level);
  const stovesValue = member.stoves === '' || member.stoves === null || member.stoves === undefined ? '' : number(member.stoves);

  return `
    <tr>
      <td><strong>${escapeHtml(t('chef'))} ${number(slot)}</strong></td>
      <td><input data-team-field="name" data-member-index="${index}" type="text" maxlength="40" value="${escapeHtml(member.name || '')}" placeholder="${escapeHtml(`${t('chefFallback')} ${slot}`)}"></td>
      <td><input data-team-field="level" data-member-index="${index}" type="number" min="0" max="999" value="${escapeHtml(levelValue)}"></td>
      <td><input data-team-field="stoves" data-member-index="${index}" type="number" min="0" value="${escapeHtml(stovesValue)}"></td>
      <td class="coop-member-action-cell">
        <button type="button" class="gold-mastery-button" data-edit-member-masteries-index="${index}" title="${escapeHtml(t('editGoldMasteries'))}" aria-label="${escapeHtml(t('editGoldMasteries'))}">⭐</button>
        <button type="button" class="clear-chef-button" data-clear-member-index="${index}" title="${escapeHtml(t('clearChef'))}" aria-label="${escapeHtml(t('clearChef'))}">🗑️</button>
      </td>
    </tr>
  `;
}

function clearCoopTeamMember(index) {
  const team = getSelectedCoopTeam();
  if (!team || !Number.isFinite(index) || !team.members[index]) return;

  team.members[index] = {
    name: '',
    level: '',
    stoves: '',
    workload: 'equal',
    manualCount: '',
    manualAssignments: {},
    goldMasteries: {}
  };

  saveUserData();
  activeCoopGoldMasteryMemberIndex = null;
  renderCoopTeamEditor();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
  setCoopTeamStatus(t('teamSaved'));
}

function updateSelectedTeamFromMemberInput(input, allowAutoStove = false) {
  const team = getSelectedCoopTeam();
  const index = Number(input.getAttribute('data-member-index'));
  const field = input.getAttribute('data-team-field');
  if (!team || !Number.isFinite(index) || !team.members[index]) return;

  const member = team.members[index];
  if (field === 'name') {
    member.name = input.value;
  } else if (field === 'level') {
    const level = input.value === '' ? '' : clampNumber(Number(input.value || 0), 0, 999);
    member.level = level;
    if (allowAutoStove && level !== '') {
      member.stoves = getDefaultStovesForLevel(level);
      const stoveInput = document.querySelector(`[data-team-field="stoves"][data-member-index="${index}"]`);
      if (stoveInput) stoveInput.value = member.stoves;
    }
  } else if (field === 'stoves') {
    member.stoves = input.value === '' ? '' : Math.max(0, Number(input.value || 0));
  }

  saveUserData();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
}

function saveSelectedTeamFromInputs() {
  const team = getSelectedCoopTeam();
  if (!team) return;
  const teamName = document.getElementById('coopTeamName');
  if (teamName) team.name = teamName.value.trim() || team.name;

  document.querySelectorAll('#coopTeamMembersBody [data-team-field]').forEach(input => {
    updateSelectedTeamFromMemberInput(input, false);
  });

  saveUserData();
  renderCoopTeamSelectOnly();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
}

function createNewCoopTeam() {
  ensureCoopTeamDefaults();
  if (userData.coopTeams.length >= MAX_COOP_TEAMS) {
    setCoopTeamStatus(t('teamLimitReached'));
    return;
  }

  const team = createDefaultCoopTeam();
  userData.coopTeams.push(team);
  userData.selectedCoopTeamId = team.id;
  saveUserData();
  renderCoopTeamEditor();
  renderCoopPlanner();
  clearCoopPlanPreview();
  setCoopTeamStatus(t('teamSaved'));
}

function deleteSelectedCoopTeam() {
  ensureCoopTeamDefaults();
  if (!window.confirm(t('confirmDeleteTeam'))) return;
  const selectedId = userData.selectedCoopTeamId;
  userData.coopTeams = userData.coopTeams.filter(team => team.id !== selectedId);
  if (!userData.coopTeams.length) userData.coopTeams.push(createDefaultCoopTeam());
  userData.selectedCoopTeamId = userData.coopTeams[0].id;
  saveUserData();
  renderCoopTeamEditor();
  renderCoopPlanner();
  clearCoopPlanPreview();
  setCoopTeamStatus(t('teamDeleted'));
}

function fillTeamLeaderFromProfile() {
  const team = getSelectedCoopTeam();
  if (!team || !team.members[0]) return;
  const level = clampNumber(Number(userData.level || 1), 0, 999);
  team.members[0].name = (userData.chefName || '').trim();
  team.members[0].level = level;
  team.members[0].stoves = Number(userData.availableStoves || getDefaultStovesForLevel(level));
  saveUserData();
  renderCoopTeamEditor();
  renderCoopPlanner();
  refreshCurrentCoopPlanPreview();
  setCoopTeamStatus(t('teamSaved'));
}

function setCoopTeamStatus(message) {
  const status = document.getElementById('coopTeamStatus');
  if (status) status.textContent = message;
}


function normalizeCoopWorkload(value) {
  return Object.prototype.hasOwnProperty.call(COOP_WORKLOAD_WEIGHTS, value) ? value : 'equal';
}

function coopWorkloadLabel(value) {
  const normalized = normalizeCoopWorkload(value);
  const keyByValue = {
    minimum: 'workloadMinimum',
    low: 'workloadLow',
    equal: 'workloadEqual',
    high: 'workloadHigh',
    veryHigh: 'workloadVeryHigh',
    manual: 'workloadManual'
  };
  return t(keyByValue[normalized] || 'workloadEqual');
}

function manualAssignmentSummary(member) {
  const assignments = normalizeManualAssignments(member?.manualAssignments);
  const parts = Object.entries(assignments)
    .filter(([, amount]) => Number(amount) > 0)
    .map(([dishId, amount]) => {
      const dish = allDishRecords.find(record => String(record.dishId) === String(dishId));
      return `${number(amount)}× ${dish ? dish.dishName : dishId}`;
    });
  return parts.length ? parts.join(', ') : t('manualAssignmentSummaryEmpty');
}

function workloadSelectHtml(member) {
  const current = normalizeCoopWorkload(member.workload);
  const options = ['minimum', 'low', 'equal', 'high', 'veryHigh', 'manual'];
  return `
    <div class="workload-control-stack">
      <label class="mini-select-label">
        <span>${escapeHtml(t('workload'))}</span>
        <select data-plan-workload data-member-slot="${number(member.slot)}">
          ${options.map(option => `<option value="${escapeHtml(option)}" ${option === current ? 'selected' : ''}>${escapeHtml(coopWorkloadLabel(option))}</option>`).join('')}
        </select>
      </label>
      ${current === 'manual' ? `
        <div class="manual-workload-actions">
          <button type="button" class="manual-assignment-button" data-open-manual-assignment data-member-slot="${number(member.slot)}">${escapeHtml(t('editManualDishes'))}</button>
          <small>${escapeHtml(manualAssignmentSummary(member))}</small>
        </div>
      ` : ''}
    </div>
  `;
}

function refreshCurrentCoopPlanPreview() {
  const preview = document.getElementById('coopPlanPreview');
  const coopNumber = Number(preview?.getAttribute('data-current-coop-number') || 0);
  if (coopNumber) renderCoopPlanPreview(coopNumber, false);
}

function updateCoopMemberWorkload(select) {
  const team = getSelectedCoopTeam();
  const slot = Number(select.getAttribute('data-member-slot'));
  if (!team || !Number.isFinite(slot) || !team.members[slot - 1]) return;
  const member = team.members[slot - 1];
  member.workload = normalizeCoopWorkload(select.value);
  if (member.workload !== 'manual') {
    member.manualCount = '';
    member.manualAssignments = {};
  } else {
    if (!member.manualAssignments || typeof member.manualAssignments !== 'object') member.manualAssignments = {};
    activeCoopManualAssignmentMemberSlot = slot;
  }
  saveUserData();
  refreshCurrentCoopPlanPreview();
  renderCoopManualAssignmentEditor();
}

function updateCoopMemberManualCount(input) {
  const team = getSelectedCoopTeam();
  const slot = Number(input.getAttribute('data-member-slot'));
  if (!team || !Number.isFinite(slot) || !team.members[slot - 1]) return;
  team.members[slot - 1].manualCount = input.value === '' ? '' : Math.max(0, Math.floor(Number(input.value || 0)));
  saveUserData();
  refreshCurrentCoopPlanPreview();
}

function resetCoopWorkloads() {
  const team = getSelectedCoopTeam();
  if (!team || !Array.isArray(team.members)) return;
  team.members.forEach(member => {
    if (member) {
      member.workload = 'equal';
      member.manualCount = '';
      member.manualAssignments = {};
    }
  });
  saveUserData();
  activeCoopManualAssignmentMemberSlot = null;
  renderCoopManualAssignmentEditor();
  refreshCurrentCoopPlanPreview();
}


function getStatusMultiplier(status) {
  if (status === 'gold') return 4;
  if (status === 'silver') return 2;
  if (status === 'bronze') return 1;
  return 0;
}

function statusLabel(status) {
  if (status === 'gold') return t('gold');
  if (status === 'silver') return t('silver');
  if (status === 'bronze') return t('bronze');
  if (status === 'impossible') return t('impossibleMissingUnlock');
  return t('notDoable');
}

function statusClass(status) {
  return ['gold', 'silver', 'bronze', 'impossible'].includes(status) ? `status-${status}` : 'status-not-doable';
}


function estimateMemberCookMinutes(member) {
  if (!member || Number(member.stoves || 0) <= 0) return Infinity;
  const durations = [];
  Array.from(member.assignments?.values?.() || []).forEach(item => {
    const duration = Number(item.duration ?? item.req?.duration ?? 0);
    const amount = Number(item.amount || 0);
    for (let index = 0; index < amount; index += 1) {
      durations.push(duration);
    }
  });

  if (!durations.length) return 0;

  const stoveCount = Math.max(1, Math.floor(Number(member.stoves || 1)));
  const loads = Array.from({ length: Math.min(stoveCount, durations.length) }, () => 0);
  durations.sort((a, b) => b - a).forEach(duration => {
    let lightestIndex = 0;
    for (let index = 1; index < loads.length; index += 1) {
      if (loads[index] < loads[lightestIndex]) lightestIndex = index;
    }
    loads[lightestIndex] += duration;
  });

  return Math.max(...loads);
}

function buildCoopAssignmentPlan(coop, team = getSelectedCoopTeam()) {
  const useMyMasteriesForChef1 = Boolean(team?.useMyMasteriesForChef1);
  const members = getValidCoopTeamMembers(team).map(member => ({
    ...member,
    weight: COOP_WORKLOAD_WEIGHTS[normalizeCoopWorkload(member.workload)] || 1,
    manualLimit: null,
    manualAssignments: normalizeManualAssignments(member.manualAssignments),
    useMyMasteries: member.slot === 1 && useMyMasteriesForChef1,
    assignments: new Map(),
    assignedCount: 0,
    stoveMinutes: 0
  }));

  const requirements = (coop.requirements || []).map(req => ({
    ...req,
    remaining: Number(req.amount || 0),
    duration: Number(req.dish?.duration || 0),
    level: Number(req.dish?.level || 0)
  }));

  const unassigned = [];
  const warnings = [];

  if (!members.length) {
    return {
      status: 'impossible',
      estimatedMinutes: Infinity,
      members,
      requirements,
      unassigned: requirements.map(req => ({ ...req, amount: req.remaining })),
      warnings: [t('noTeamMembers')]
    };
  }

  let impossible = false;
  requirements.forEach(req => {
    if (!req.dish || req.level < 0 || !members.some(member => member.level >= req.level)) {
      impossible = true;
      unassigned.push({ ...req, amount: req.remaining });
      req.remaining = 0;
    }
  });

  if (!impossible) {
    const manualWarnings = [];

    members
      .filter(member => normalizeCoopWorkload(member.workload) === 'manual')
      .forEach(member => {
        Object.entries(normalizeManualAssignments(member.manualAssignments)).forEach(([dishId, requestedAmount]) => {
          let assigned = 0;
          const req = requirements.find(item => String(item.dishId) === String(dishId));
          const target = Math.max(0, Math.floor(Number(requestedAmount || 0)));
          while (assigned < target && req && req.remaining > 0 && member.level >= req.level && member.stoves > 0) {
            assignCoopDishUnit(member, req);
            assigned += 1;
          }
          if (assigned < target) manualWarnings.push(member.name);
        });
      });

    members
      .filter(member => normalizeCoopWorkload(member.workload) === 'minimum')
      .forEach(member => {
        if (member.assignedCount > 0) return;
        const req = getShortestEligibleRequirement(member, requirements);
        if (req) assignCoopDishUnit(member, req);
      });

    members
      .filter(member => normalizeCoopWorkload(member.workload) !== 'minimum' && normalizeCoopWorkload(member.workload) !== 'manual')
      .forEach(member => {
        if (member.assignedCount > 0) return;
        const req = getShortestEligibleRequirement(member, requirements);
        if (req) assignCoopDishUnit(member, req);
      });

    if (manualWarnings.length) warnings.push(t('manualCountWarning'));

    const orderedRequirements = [...requirements].sort((a, b) => {
      const aEligible = members.filter(member => member.level >= a.level).length;
      const bEligible = members.filter(member => member.level >= b.level).length;
      if (aEligible !== bEligible) return aEligible - bEligible;
      return b.duration - a.duration;
    });

    orderedRequirements.forEach(req => {
      while (req.remaining > 0) {
        const eligibleMembers = members.filter(member => canAssignRequirementToMember(member, req));

        if (!eligibleMembers.length) {
          unassigned.push({ ...req, amount: req.remaining });
          req.remaining = 0;
          impossible = true;
          break;
        }

        const chosen = eligibleMembers.sort((a, b) => {
          const durationA = getMemberDishDuration(a, req);
          const durationB = getMemberDishDuration(b, req);
          const scoreA = ((a.stoveMinutes + durationA) / Math.max(1, a.stoves)) / Math.max(0.05, a.weight);
          const scoreB = ((b.stoveMinutes + durationB) / Math.max(1, b.stoves)) / Math.max(0.05, b.weight);
          if (scoreA !== scoreB) return scoreA - scoreB;
          return b.level - a.level;
        })[0];

        assignCoopDishUnit(chosen, req);
      }
    });
  }

  members.forEach(member => {
    member.estimatedMinutes = estimateMemberCookMinutes(member);
  });

  const estimatedMinutes = members.length
    ? Math.max(...members.map(member => Number.isFinite(member.estimatedMinutes) ? member.estimatedMinutes : Infinity))
    : Infinity;

  let status = 'notDoable';
  if (impossible || unassigned.length) {
    status = 'impossible';
  } else if (estimatedMinutes <= coop.goldDeadline) {
    status = 'gold';
  } else if (estimatedMinutes <= coop.silverDeadline) {
    status = 'silver';
  } else if (estimatedMinutes <= coop.duration) {
    status = 'bronze';
  }

  const zeroContribution = members.filter(member => member.assignedCount <= 0);
  if (zeroContribution.length) warnings.push(t('contributionWarning'));
  if (status === 'impossible') warnings.push(t('noEligibleChef'));

  return { status, estimatedMinutes, members, requirements, unassigned, warnings };
}

function canAssignRequirementToMember(member, req) {
  if (!member || !req) return false;
  if (member.level < req.level) return false;
  if (member.stoves <= 0) return false;
  const workload = normalizeCoopWorkload(member.workload);
  if (workload === 'minimum' && member.assignedCount > 0) return false;
  if (workload === 'manual') return false;
  return true;
}

function getShortestEligibleRequirement(member, requirements) {
  return requirements
    .filter(req => req.remaining > 0 && member.level >= req.level && member.stoves > 0)
    .sort((a, b) => {
      const durationA = getMemberDishDuration(member, a);
      const durationB = getMemberDishDuration(member, b);
      if (durationA !== durationB) return durationA - durationB;
      const eligibleA = requirements.length ? 0 : 0;
      return String(a.dishName || '').localeCompare(String(b.dishName || '')) || eligibleA;
    })[0] || null;
}

function getMemberDishDuration(member, req) {
  const baseDuration = Number(req?.dish?.duration ?? req?.duration ?? 0);
  if (baseDuration <= 0) return 0;
  if (memberHasGoldMastery(member, req?.dishId || req?.dish?.dishId)) {
    return getMasteredDuration(baseDuration, 3);
  }
  return baseDuration;
}

function memberHasGoldMastery(member, dishId) {
  const key = String(dishId || '');
  if (!key) return false;
  if (member?.useMyMasteries && getMasteryLevel(key) >= 3) return true;
  return Boolean(member?.goldMasteries?.[key]);
}

function assignCoopDishUnit(member, req) {
  req.remaining = Math.max(0, Number(req.remaining || 0) - 1);
  member.assignedCount += 1;
  const duration = getMemberDishDuration(member, req);
  member.stoveMinutes += duration;
  const key = String(req.dishId || req.dishName);
  const current = member.assignments.get(key) || { req, amount: 0, duration };
  current.amount += 1;
  current.duration = duration;
  current.goldMastered = memberHasGoldMastery(member, req.dishId || req.dish?.dishId);
  member.assignments.set(key, current);
}

function memberAssignmentsHtml(member) {
  const assignments = Array.from(member.assignments.values());
  if (!assignments.length) return `<span class="muted-small">${escapeHtml(t('noAssignedDishes'))}</span>`;
  return assignments.map(item => `<span class="requirement-pill">${number(item.amount)}× ${escapeHtml(item.req.dishName)}${item.goldMastered ? ' ★' : ''}</span>`).join(' ');
}

function unassignedDishesHtml(plan) {
  if (!plan.unassigned.length) return '';
  return `
    <div class="assignment-warning">
      <strong>${escapeHtml(t('unassignedDishes'))}:</strong>
      ${plan.unassigned.map(item => `<span class="requirement-pill">${number(item.amount)}× ${escapeHtml(item.dishName)}</span>`).join(' ')}
    </div>
  `;
}

function planWarningsHtml(plan) {
  const uniqueWarnings = [...new Set(plan.warnings || [])];
  if (!uniqueWarnings.length) return '';
  return `<div class="assignment-warning">${uniqueWarnings.map(warning => `<p>${escapeHtml(warning)}</p>`).join('')}</div>`;
}

function predictedRewardsHtml(coop, plan) {
  const multiplier = getStatusMultiplier(plan.status);
  if (!multiplier) return `<p class="hint">${escapeHtml(t('notDoable'))}</p>`;

  return `
    <div class="coop-team-reward-list compact-reward-list predicted-reward-list">
      ${plan.members.map(member => {
        if (member.assignedCount <= 0) {
          return `
            <div class="coop-member-reward-item compact-reward-row muted-reward-row">
              <strong>${escapeHtml(member.name)}</strong>
              <span>${escapeHtml(t('noRewardNoContribution'))}</span>
            </div>
          `;
        }
        const reward = getCoopRewardAtLevel(coop, multiplier, member.level);
        const goldPart = reward.gold > 0 ? ` ${rewardAmountHtml('gold', reward.gold)}` : '';
        return `
          <div class="coop-member-reward-item compact-reward-row">
            <strong>${escapeHtml(member.name)}</strong>
            <span class="compact-reward-amounts">${rewardAmountHtml('cash', reward.cash)} ${rewardAmountHtml('xp', reward.xp)}${goldPart}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function assignmentPersonalXpRate(coop, plan, member) {
  if (plan.status === 'impossible' || member.assignedCount <= 0 || !(member.estimatedMinutes > 0)) return null;
  const multiplier = getStatusMultiplier(plan.status);
  if (!multiplier) return null;
  return getCoopRewardAtLevel(coop, multiplier, member.level).xp / member.estimatedMinutes;
}

function assignmentPlanHtml(coop, plan) {
  return `
    <section class="coop-assignment-section">
      <div class="assignment-heading-row">
        <h4>${escapeHtml(t('assignmentPlanTitle'))}</h4>
        <button type="button" class="copy-assignment-button" data-copy-assignment>${escapeHtml(t('copyAssignment'))}</button>
      </div>
      <div class="assignment-list">
        ${plan.members.map(member => {
          const xpRate = assignmentPersonalXpRate(coop, plan, member);
          return `
          <article class="assignment-card">
            <div class="assignment-card-heading">
              <strong>${escapeHtml(member.name)}</strong>
              <div class="assignment-cook-meta">
                <span>${escapeHtml(t('chefCookTime'))}: ${escapeHtml(formatDuration(member.estimatedMinutes || 0))}</span>
                ${xpRate !== null ? `<span class="assignment-meta-divider">–</span><span class="assignment-inline-xp-rate"><img src="xp.png" alt="XP" class="assignment-xp-icon">/min ${decimal(xpRate)}</span>` : ''}
              </div>
            </div>
            <div class="assignment-pills">${memberAssignmentsHtml(member)}</div>
          </article>
          `;
        }).join('')}
      </div>
      ${unassignedDishesHtml(plan)}
      ${planWarningsHtml(plan)}
    </section>
  `;
}

function assignmentMarkdownLine(member) {
  const assignments = Array.from(member.assignments.values());
  if (!assignments.length) return `- **${member.name}**: ${t('noAssignedDishes')}`;
  const assignmentText = assignments
    .map(item => `${number(item.amount)}× ${item.req.dishName}${item.goldMastered ? ' ★' : ''}`)
    .join(', ');
  const cookTime = formatDuration(member.estimatedMinutes || 0);
  return `- **${member.name}** (${cookTime}): ${assignmentText}`;
}

function buildCoopAssignmentMarkdown(coop, plan) {
  const lines = [
    `## ${coop.title} — Co-Op ${number(coop.coopNumber)}`,
    `Estimated with this team: ${Number.isFinite(plan.estimatedMinutes) ? formatDuration(plan.estimatedMinutes) : '—'}`,
    `Predicted status: ${statusLabel(plan.status)}`,
    '',
    `### ${t('assignmentPlanTitle')}`,
    ...plan.members.map(member => assignmentMarkdownLine(member))
  ];

  if (plan.unassigned.length) {
    lines.push('', `**${t('unassignedDishes')}:**`);
    plan.unassigned.forEach(item => {
      lines.push(`- ${number(item.amount)}× ${item.dishName}`);
    });
  }

  const uniqueWarnings = [...new Set(plan.warnings || [])];
  if (uniqueWarnings.length) {
    lines.push('', '**Warnings:**');
    uniqueWarnings.forEach(warning => lines.push(`- ${warning}`));
  }

  return lines.join('\n');
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  if (!ok) throw new Error('copy failed');
}

async function copyCurrentCoopAssignment(button) {
  const preview = document.getElementById('coopPlanPreview');
  const coopNumber = Number(preview?.getAttribute('data-current-coop-number') || 0);
  const coop = allCoopRecords.find(item => Number(item.coopNumber) === coopNumber);
  if (!coop) return;

  const plan = buildCoopAssignmentPlan(coop, getSelectedCoopTeam());
  const originalText = button.textContent;

  try {
    await copyTextToClipboard(buildCoopAssignmentMarkdown(coop, plan));
    button.textContent = t('assignmentCopied');
    button.classList.add('copied');
  } catch (error) {
    button.textContent = t('assignmentCopyFailed');
  }

  setTimeout(() => {
    button.textContent = originalText || t('copyAssignment');
    button.classList.remove('copied');
  }, 1800);
}

function clearCoopPlanPreview() {
  const container = document.getElementById('coopPlanPreview');
  if (!container) return;
  container.className = 'coop-plan-preview empty-coop-plan';
  container.textContent = t('noCoopSelected');
}

function renderCoopPlanner() {
  const body = document.getElementById('coopListBody');
  if (!body) return;

  const search = normalizeSearch(document.getElementById('coopSearch')?.value || '');
  const eligibilityOnly = Boolean(document.getElementById('coopTeamEligibleOnly')?.checked);
  const sortMode = document.getElementById('coopSortSelect')?.value || 'number';
  renderMyDexCoopSuggestions();
  const records = allCoopRecords.filter(coop => {
    if (eligibilityOnly && !getCoopTeamCoverage(coop).all) return false;
    if (!search) return true;
    const haystack = [
      coop.coopNumber,
      coop.title,
      coop.shortDescription,
      coop.longDescription,
      coop.requirements.map(req => req.dishName).join(' ')
    ].join(' ');
    return normalizeSearch(haystack).includes(search);
  });

  if (!records.length) {
    body.innerHTML = emptyRow(6, t('noCoopsAvailable'));
    return;
  }
  records.sort((a, b) => {
    if (sortMode === 'maxLevel') return a.maxRequiredDishLevel - b.maxRequiredDishLevel || a.coopNumber - b.coopNumber;
    if (sortMode === 'goldXpMin') return getCoopGoldXpMin(b) - getCoopGoldXpMin(a) || a.coopNumber - b.coopNumber;
    return a.coopNumber - b.coopNumber;
  });
  body.innerHTML = records.map(coop => coopRowHtml(coop)).join('');
}

function restoreLastCoopPlanPreview() {
  const coopNumber = Math.max(0, Math.floor(Number(userData.selectedCoopNumber || 0)));
  if (!coopNumber) {
    clearCoopPlanPreview();
    return;
  }

  const exists = allCoopRecords.some(item => Number(item.coopNumber) === coopNumber);
  if (!exists) {
    userData.selectedCoopNumber = 0;
    saveUserData();
    clearCoopPlanPreview();
    return;
  }

  renderCoopPlanPreview(coopNumber, false);
}

function getCoopGoldRewardAtLevel(coop, playerLevel) {
  const baseGold = Math.max(0, Math.trunc(Number(coop?.rewardGold || 0)));
  if (baseGold <= 0) return 0;

  const maxLevel = Number(coop?.maxLevel);
  if (!Number.isFinite(maxLevel)) return baseGold;

  const levelsAbove = Number(playerLevel || 0) - maxLevel;
  const tier = COOP_GOLD_LEVEL_REDUCTION_TIERS.find(item => levelsAbove >= item.levelsAbove);
  if (!tier) return baseGold;

  return Math.max(1, Math.floor(baseGold * tier.multiplier));
}

function getCoopRewardAtLevel(coop, multiplier = 4, levelOverride = null) {
  const playerLevel = clampNumber(Number(levelOverride ?? userData.level ?? 1), 0, 999);
  return {
    cash: Number(coop.rewardCash || 0) * multiplier,
    xp: Math.trunc(Number(coop.baseXp || 0) * (playerLevel / 3) * multiplier),
    gold: multiplier >= 4 ? getCoopGoldRewardAtLevel(coop, playerLevel) : 0,
    playerLevel
  };
}

function coopDurationStackHtml(coop) {
  return `
    <div class="duration-stack">
      <strong>${escapeHtml(coop.durationText)}</strong>
      <small>${escapeHtml(formatDuration(coop.goldDeadline))} (${escapeHtml(String(t('gold')).toLowerCase())})</small>
    </div>
  `;
}

function rewardIconHtml(type) {
  return assetIconHtml(type, 'reward-icon');
}

function rewardAmountHtml(type, value) {
  return `<span class="reward-amount reward-${escapeHtml(type)}">${rewardIconHtml(type)}<span>${number(value)}</span></span>`;
}

function coopRewardTierPillHtml(label, reward, className = '') {
  const goldPart = reward.gold > 0 ? rewardAmountHtml('gold', reward.gold) : '';
  return `
    <div class="coop-reward-pill ${escapeHtml(className)}">
      <strong>${escapeHtml(label)}</strong>
      <span>${rewardAmountHtml('cash', reward.cash)}</span>
      <span>${rewardAmountHtml('xp', reward.xp)}</span>
      ${goldPart ? `<span>${goldPart}</span>` : ''}
    </div>
  `;
}

function coopRewardDetailsHtml(coop, levelOverride = null) {
  const goldReward = getCoopRewardAtLevel(coop, 4, levelOverride);
  const silverReward = getCoopRewardAtLevel(coop, 2, levelOverride);
  const bronzeReward = getCoopRewardAtLevel(coop, 1, levelOverride);
  return `
    <div class="coop-reward-cell coop-reward-pills">
      ${coopRewardTierPillHtml(t('gold'), goldReward, 'gold-tier')}
      ${coopRewardTierPillHtml(t('silver'), silverReward, 'silver-tier')}
      ${coopRewardTierPillHtml(t('bronze'), bronzeReward, 'bronze-tier')}
    </div>
  `;
}

function coopMaxRewardHtml(coop) {
  return coopRewardDetailsHtml(coop);
}

function coopTeamPreviewHtml(coop) {
  const team = getSelectedCoopTeam();
  const members = getValidCoopTeamMembers(team);

  if (!members.length) {
    return `
      <section class="coop-team-preview-section coop-team-compact-section">
        <h4>${escapeHtml(t('selectedTeam'))}</h4>
        <p>${escapeHtml(t('noTeamMembers'))}</p>
      </section>
    `;
  }

  const plan = buildCoopAssignmentPlan(coop, team);
  const countClass = `team-count-${Math.min(members.length, MAX_COOP_MEMBERS)}`;

  const memberRows = plan.members.map(member => `
    <div class="coop-team-summary-item compact-team-card">
      <strong class="compact-chef-name">${escapeHtml(member.name)}${member.useMyMasteries ? ' ★' : ''}</strong>
      <span class="compact-chef-meta">${escapeHtml(t('level'))} ${number(member.level)} · ${number(member.stoves)} ${escapeHtml(t('stoves'))}</span>
      <div class="compact-chef-workload">${workloadSelectHtml(member)}</div>
    </div>
  `).join('');

  return `
    <section class="coop-team-preview-section coop-team-compact-section">
      <h4>${escapeHtml(t('selectedTeam'))}: ${escapeHtml(team.name)}</h4>
      <div class="coop-team-compact-grid final-plan-grid">
        <div class="coop-team-compact-column selected-team-column">
          <div class="coop-team-summary-list compact-card-grid ${escapeHtml(countClass)}">${memberRows}</div>
          <div class="reset-workloads-row">
            <button type="button" class="reset-workloads-button" data-reset-workloads>${escapeHtml(t('resetWorkloads'))}</button>
          </div>
        </div>
        <div class="coop-team-compact-column plan-summary-column">
          <div class="plan-status-card ${escapeHtml(statusClass(plan.status))}">
            <span>${escapeHtml(t('estimatedWithTeam'))}</span>
            <strong>${Number.isFinite(plan.estimatedMinutes) ? escapeHtml(formatDuration(plan.estimatedMinutes)) : '—'}</strong>
            <small>${escapeHtml(t('predictedStatus'))}: ${escapeHtml(statusLabel(plan.status))}</small>
          </div>
          <h5>${escapeHtml(t('predictedRewards'))}</h5>
          ${predictedRewardsHtml(coop, plan)}
        </div>
      </div>
      ${assignmentPlanHtml(coop, plan)}
    </section>
  `;
}

function coopRowHtml(coop) {
  return `
    <tr>
      <td>${coopIconHtml(coop)}</td>
      <td class="coop-title-cell">
        <strong>${escapeHtml(coop.title)}</strong>
        <span>Co-Op ${number(coop.coopNumber)}</span>
        ${coop.shortDescription ? `<small>${escapeHtml(coop.shortDescription)}</small>` : ''}
      </td>
      <td>${coopDurationStackHtml(coop)}</td>
      <td>${coopMaxRewardHtml(coop)}</td>
      <td class="requirements-cell coop-requirements-cell">${coopRequirementPillsHtml(coop.requirements)}</td>
      <td><button type="button" class="plan-button" data-coop-number="${number(coop.coopNumber)}">${escapeHtml(t('planCoop'))}</button></td>
    </tr>
  `;
}

function renderCoopPlanPreview(coopNumber, shouldScroll = true) {
  const container = document.getElementById('coopPlanPreview');
  if (!container) return;

  const coop = allCoopRecords.find(item => Number(item.coopNumber) === Number(coopNumber));
  if (!coop) {
    container.className = 'coop-plan-preview empty-coop-plan';
    container.setAttribute('data-i18n', 'noCoopSelected');
    container.textContent = t('noCoopSelected');
    return;
  }

  const playerLevel = Number(userData.level || 1);

  userData.selectedCoopNumber = Number(coop.coopNumber || coopNumber);
  saveUserData();

  container.className = 'coop-plan-preview';
  container.setAttribute('data-current-coop-number', String(coopNumber));
  container.removeAttribute('data-i18n');
  container.innerHTML = `
    <article class="coop-plan-card">
      <div class="coop-plan-heading">
        ${coopIconHtml(coop, 'large')}
        <div>
          <p class="eyebrow">Co-Op ${number(coop.coopNumber)}</p>
          <h3>${escapeHtml(coop.title)}</h3>
          ${coop.longDescription ? `<p>${escapeHtml(coop.longDescription)}</p>` : ''}
        </div>
      </div>
      <div class="coop-stat-grid">
        <div><strong>${escapeHtml(t('duration'))}</strong><span>${escapeHtml(coop.durationText)}</span></div>
        <div><strong>${escapeHtml(t('goldDeadline'))}</strong><span>${escapeHtml(formatDuration(coop.goldDeadline))}</span></div>
        <div><strong>${escapeHtml(t('silverDeadline'))}</strong><span>${escapeHtml(formatDuration(coop.silverDeadline))}</span></div>
        <div><strong>${escapeHtml(t('minimumDishLevel'))}</strong><span>${number(coop.minDishLevel)}</span></div>
        <div><strong>${escapeHtml(t('highestRequiredLevel'))}</strong><span>${number(coop.maxRequiredDishLevel)}</span></div>
        <div><strong>${escapeHtml(t('goldXpMin'))}</strong><span>${decimal(getCoopGoldXpMin(coop))}</span></div>
        <div><strong>${escapeHtml(t('totalStoveHours'))}</strong><span>${escapeHtml(formatDuration(coop.totalStoveMinutes))}</span></div>
      </div>
      <div class="coop-detail-grid">
        <section>
          <h4>${escapeHtml(t('rewardDetails'))}</h4>
          ${coopRewardDetailsHtml(coop)}
          <small>${escapeHtml(t('rewardEstimateAtYourLevel'))}: ${number(playerLevel)}</small>
        </section>
        <section>
          <h4>${escapeHtml(t('coopRequirements'))}</h4>
          <div class="coop-requirement-list">${coopRequirementListHtml(coop.requirements)}</div>
        </section>
        ${coopTeamPreviewHtml(coop)}
      </div>
    </article>
  `;

  if (shouldScroll) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function coopIconHtml(coop, size = 'normal') {
  const className = size === 'large' ? 'coop-icon coop-icon-large' : 'coop-icon';
  const coopNumber = Number(coop.coopNumber || 0);
  const primarySrc = `./coopicons/${coopNumber}.png`;
  const fallbackSrc = `${PATHS.coopIconBase}${coopNumber}.png`;
  const fallbackMarkup = '&lt;span class=&quot;missing-img coop-missing-icon&quot;&gt;Co-Op&lt;/span&gt;';
  return `<img src="${escapeHtml(primarySrc)}" data-fallback-src="${escapeHtml(fallbackSrc)}" alt="${escapeHtml(coop.title)}" class="${className}" loading="lazy" onerror="if(!this.dataset.triedFallback && this.dataset.fallbackSrc && this.dataset.fallbackSrc !== this.src){this.dataset.triedFallback='1';this.src=this.dataset.fallbackSrc;}else{this.outerHTML='${fallbackMarkup}';}">`;
}

function coopRequirementPillsHtml(requirements) {
  if (!requirements.length) return '—';
  return requirements.map(req => {
    return `<span class="requirement-pill">${number(req.amount)}× ${escapeHtml(req.dishName)}</span>`;
  }).join(' ');
}

function coopRequirementListHtml(requirements) {
  if (!requirements.length) return '<p>—</p>';
  return requirements.map(req => `
    <div class="coop-requirement-item">
      ${req.dish ? imageHtml(req.dish) : '<span class="missing-img">?</span>'}
      <div>
        <strong>${number(req.amount)}× ${escapeHtml(req.dishName)}</strong>
        <span>${escapeHtml(t('level'))} ${number(req.dish?.level || 0)} · ${escapeHtml(req.dish?.durationText || '')}</span>
      </div>
    </div>
  `).join('');
}


function getMyTimeMatchingRecords() {
  if (!allDishRecords.length) return { matches: [], bestCandidates: [], windowInfo: myTimeSettingsToWindow(userData.myTime) };
  const settings = readMyTimeSettingsFromInputs();
  userData.myTime = settings;
  const windowInfo = myTimeSettingsToWindow(settings);
  if (windowInfo.target <= 0 || windowInfo.max <= 0) return { matches: [], bestCandidates: [], windowInfo };

  const playerLevel = clampNumber(Number(settings.playerLevel || userData.level || 1), 0, 999);
  const records = settings.useMasteries
    ? allDishRecords.map(record => getDisplayDishRecord(record, true, getFancyBoostSetting()))
    : allDishRecords.map(record => getDisplayDishRecord(record, false, getFancyBoostSetting()));

  const matches = records
    .filter(record => record.level <= playerLevel)
    .filter(record => Number(record.duration || 0) >= windowInfo.min && Number(record.duration || 0) <= windowInfo.max);

  const bestCandidates = matches.filter(record => {
    if (!recommendationDurationEligible(record)) return false;
    if (record.dishType === 'Special') return false;
    if (record.dishType === 'Holiday') return isHolidayDishActive(record, new Date());
    return true;
  });

  matches.sort((a, b) => {
    if (Number(a.level || 0) !== Number(b.level || 0)) return Number(a.level || 0) - Number(b.level || 0);
    if (Number(a.duration || 0) !== Number(b.duration || 0)) return Number(a.duration || 0) - Number(b.duration || 0);
    return a.dishName.localeCompare(b.dishName);
  });

  return { matches, bestCandidates, windowInfo };
}

function bestMyTimePair(records, perMinuteMetric, rawMetric, perMinuteLabel, rawLabel, rateClass, rawClass, avoidDuplicates) {
  const first = findBestDish(records, perMinuteMetric);
  const second = findBestDish(records, rawMetric, record => !avoidDuplicates || !first || record.dishId !== first.dishId);
  return [[t(perMinuteLabel), first, rateClass], [t(rawLabel), second, rawClass]].filter(item => item[1]);
}

function renderMyTime() {
  const bestBody = document.getElementById('myTimeBestBody');
  const allBody = document.getElementById('myTimeAllBody');
  if (!bestBody || !allBody) return;
  updateMyTimeWindowSummary();

  const { matches, bestCandidates, windowInfo } = getMyTimeMatchingRecords();
  if (windowInfo.target <= 0) {
    bestBody.innerHTML = emptyRow(9, t('myTimeNoWindow'));
    allBody.innerHTML = emptyRow(8, t('myTimeNoWindow'));
    return;
  }

  const avoidDuplicates = Boolean(document.getElementById('myTimeAvoidDuplicatesToggle')?.checked);
  const bestItems = [
    ...bestMyTimePair(bestCandidates, record => record.xpPerMin, record => record.xp, 'bestSummaryXpMin', 'bestSummaryRawXp', 'best-xp-1', 'best-xp-3', avoidDuplicates),
    ...bestMyTimePair(bestCandidates, record => record.profitPerMin, record => record.profit, 'bestSummaryProfitMin', 'bestSummaryRawProfit', 'best-profit-1', 'best-profit-3', avoidDuplicates),
    ...bestMyTimePair(bestCandidates, record => record.servingsPerMin, record => record.servings, 'bestSummaryPortionMin', 'bestSummaryRawPortion', 'best-portions-1', 'best-portions-3', avoidDuplicates)
  ];

  bestBody.innerHTML = bestItems.length
    ? bestItems.map(([label, record, rowClass]) => summaryRowHtml(label, record, rowClass)).join('')
    : emptyRow(9, t('noTimeMatches'));

  allBody.innerHTML = matches.length
    ? matches.map(record => myTimeAllRowHtml(record)).join('')
    : emptyRow(8, t('noTimeMatches'));
}

function myTimeAllRowHtml(record) {
  return `
    <tr class="${categoryClass(record.categoryId)}">
      <td>${imageHtml(record)}</td>
      <td class="dish-name">${fullDishNameHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${metricStackHtml('xp', record.xp, record.xpPerMin)}</td>
      <td>${metricStackHtml('cash', record.profit, record.profitPerMin)}</td>
      <td>${portionMetricStackHtml(record.servings, record.servingsPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
    </tr>
  `;
}

function renderFullDishDex() {
  if (!allDishRecords.length) return;
  const body = document.getElementById('fullDishDexBody');
  const sortMode = document.getElementById('fullSortSelect').value;
  const category = document.getElementById('fullCategoryFilter')?.value || 'all';
  const search = normalizeSearch(document.getElementById('fullDishSearch')?.value || '');
  const words = search.split(/\s+/).filter(Boolean);
  const ingredientId = getFullIngredientFilterId();
  const rows = getSortedFullDishDex(sortMode, getFullUseMasteriesSetting()).filter(record => {
    if (category !== 'all' && String(record.categoryId) !== category) return false;
    if (ingredientId && !(record.requirementItems || []).some(item => String(item.id) === ingredientId)) return false;
    if (!words.length) return true;
    const ingredientNames = (record.requirementItems || []).map(item => {
      const ingredient = ingredientRecordById.get(String(item.id));
      return ingredient ? `${ingredient.name} ${ingredient.key}` : '';
    }).join(' ');
    const haystack = normalizeSearch(`${record.dishName} ${record.dishKey} ${record.dishId} ${ingredientNames}`);
    return words.every(word => haystack.includes(word));
  });
  const count = document.getElementById('fullDishDexMatchCount');
  if (count) count.textContent = t('showingDishesCount').replace('{0}', String(rows.length)).replace('{1}', String(allDishRecords.length));
  document.getElementById('fullDishClearSearch')?.classList.toggle('hidden', !search);
  updateFullIngredientFilterStatus();

  if (rows.length === 0) {
    body.innerHTML = emptyRow(11, t('noMatchingDishes'));
    return;
  }

  body.innerHTML = rows.map(record => `
    <tr class="${categoryClass(record.categoryId)}">
      <td>${imageHtml(record)}</td>
      <td class="dish-name">${fullDishNameHtml(record)}</td>
      <td>${number(record.level)}</td>
      <td>${metricStackHtml('xp', record.xp, record.xpPerMin)}</td>
      <td>${metricStackHtml('cash', record.profit, record.profitPerMin)}</td>
      <td>${portionMetricStackHtml(record.servings, record.servingsPerMin)}</td>
      <td>${escapeHtml(record.durationText)}</td>
      <td>${valueWithIconHtml('cash', record.ingredientCost)}</td>
      <td>${valueWithIconHtml('cash', record.revenue)}</td>
      <td>${escapeHtml(record.categoryName)}</td>
      <td class="requirements-cell">${recipeIngredientIconsHtml(record)}</td>
    </tr>
  `).join('');
}

function renderMasteries() {
  renderMasteryCompletionProgress();
  const body = document.getElementById('masteriesBody');
  if (!body || !allDishRecords.length) return;

  const viewMode = getMasteryViewMode();
  const sortMode = getMasterySortMode();
  const search = normalizeSearch(document.getElementById('masterySearch').value);
  const holidayMode = getMasteryHolidayMode();
  const filteredRecords = getSortedMasteryRecords(allDishRecords, sortMode).filter(record => {
    if (record.dishType === 'Holiday' && !shouldIncludeHolidayDish(record, holidayMode)) return false;
    if (!search) return true;
    return normalizeSearch(record.dishName).includes(search) || normalizeSearch(record.dishKey).includes(search);
  });

  const tableWrap = document.getElementById('masteryTableWrap');
  const cookbookWrap = document.getElementById('masteriesCookbook');
  const cookbookControls = document.getElementById('masteryBookControls');

  if (viewMode === 'cookbook') {
    if (tableWrap) tableWrap.classList.add('hidden');
    if (cookbookWrap) cookbookWrap.classList.remove('hidden');
    if (cookbookControls) cookbookControls.classList.remove('hidden');
    renderMasteriesCookbook(filteredRecords);
    return;
  }

  if (tableWrap) tableWrap.classList.remove('hidden');
  if (cookbookWrap) cookbookWrap.classList.add('hidden');
  if (cookbookControls) cookbookControls.classList.add('hidden');

  const records = viewMode === 'horizontal'
    ? getHorizontalReaderRecords(filteredRecords)
    : filteredRecords;

  if (records.length === 0) {
    body.innerHTML = emptyRow(5, t('noMasteryRows'));
    return;
  }

  body.innerHTML = records.map(record => {
    return `
      <tr class="${categoryClass(record.categoryId)}">
        <td>${imageHtml(record)}</td>
        <td class="dish-name">${dishNameWithClassicBadgeHtml(record)}</td>
        <td>${masteryStarsHtml(record)}</td>
        <td class="effects-cell">${masteryEffectsHtml(record)}</td>
        <td>${number(record.level)}</td>
      </tr>
    `;
  }).join('');
}

function getMasteryHolidayMode() {
  const mode = document.getElementById('masteryHolidayMode')?.value || localStorage.getItem(MASTERY_HOLIDAY_STORAGE_KEY) || 'Auto';
  return ['Auto', 'Include', 'Exclude'].includes(mode) ? mode : 'Auto';
}

function renderMasteryCompletionProgress() {
  const regularText = document.getElementById('masteryCompletionText');
  const regularFill = document.getElementById('masteryCompletionFill');
  const exclusiveText = document.getElementById('exclusiveMasteryCompletionText');
  const exclusiveFill = document.getElementById('exclusiveMasteryCompletionFill');
  const holidayText = document.getElementById('holidayMasteryCompletionText');
  const holidayFill = document.getElementById('holidayMasteryCompletionFill');
  if (!regularText || !regularFill) return;

  const updateProgress = (records, text, fill) => {
    if (!text || !fill) return 0;
    const totalStars = records.length * 3;
    const earnedStars = records.reduce((sum, record) => sum + getMasteryLevel(record.dishId), 0);
    const percentValue = totalStars > 0 ? 100 * earnedStars / totalStars : 0;
    text.textContent = `${number(earnedStars)} / ${number(totalStars)} (${number(Math.round(percentValue))}%)`;
    fill.style.width = `${Math.max(0, Math.min(100, percentValue))}%`;
    return earnedStars;
  };

  updateProgress(allDishRecords.filter(record => record.dishType !== 'Holiday' && isClassicDish(record)), regularText, regularFill);
  updateProgress(allDishRecords.filter(record => record.dishType !== 'Holiday' && !isClassicDish(record)), exclusiveText, exclusiveFill);
  updateProgress(allDishRecords.filter(record => record.dishType === 'Holiday'), holidayText, holidayFill);
}

function renderMasteriesCookbook(records) {
  const container = document.getElementById('masteriesCookbook');
  const pageStatus = document.getElementById('masteryBookPageStatus');
  const prevButton = document.getElementById('masteryBookPrev');
  const nextButton = document.getElementById('masteryBookNext');

  if (!container) return;

  if (records.length === 0) {
    container.innerHTML = `<div class="empty">${escapeHtml(t('noMasteryRows'))}</div>`;
    if (pageStatus) pageStatus.textContent = '';
    if (prevButton) prevButton.disabled = true;
    if (nextButton) nextButton.disabled = true;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(records.length / MASTERY_PAGE_SIZE));
  masteryCookbookPage = Math.min(Math.max(0, masteryCookbookPage), totalPages - 1);

  const start = masteryCookbookPage * MASTERY_PAGE_SIZE;
  const pageRecords = records.slice(start, start + MASTERY_PAGE_SIZE);

  container.innerHTML = `
    <div class="cookbook-spread">
      ${pageRecords.map((record, index) => masteryCookbookCardHtml(record, index)).join('')}
    </div>
  `;

  if (pageStatus) {
    pageStatus.textContent = `${t('masteryBookPage')} ${number(masteryCookbookPage + 1)} / ${number(totalPages)}`;
  }
  if (prevButton) prevButton.disabled = masteryCookbookPage <= 0;
  if (nextButton) nextButton.disabled = masteryCookbookPage >= totalPages - 1;
}

function masteryCookbookCardHtml(record, index) {
  const positionClass = ['book-slot-left-top', 'book-slot-right-top', 'book-slot-left-bottom', 'book-slot-right-bottom'][index] || '';

  return `
    <article class="cookbook-dish-card ${positionClass}">
      <div class="cookbook-dish-main">
        <div>${imageHtml(record)}</div>
        <div>
          <h3>${dishNameWithClassicBadgeHtml(record)}</h3>
          <p>${t('level')} ${number(record.level)}</p>
        </div>
      </div>
      <div class="cookbook-stars">${masteryStarsHtml(record)}</div>
      <div class="cookbook-effects">${masteryEffectsHtml(record)}</div>
    </article>
  `;
}

function getMasteryViewMode() {
  const select = document.getElementById('masteryViewMode');
  const value = select ? select.value : 'vertical';
  return ['vertical', 'horizontal', 'cookbook'].includes(value) ? value : 'vertical';
}

function getMasterySortMode() {
  const select = document.getElementById('masterySortSelect');
  const value = select ? select.value : (localStorage.getItem(MASTERY_SORT_STORAGE_KEY) || 'level-asc');
  return ['level-asc', 'level-desc', 'game-order'].includes(value) ? value : 'level-asc';
}

// Verified against screenshots: only these positions are authoritative.
// Dishes not visible in screenshots still fall back to level/source order.
const COOKBOOK_VERIFIED_SEQUENCE = [
  'Greensalad', 'Tomatosoup', 'Omelette', 'Brigadeiro',
  'Chocmousse', 'Instantnoodles', 'Spagetti', 'Hamburger',
  'TripleOmelette', 'Cappuccino', 'Cheesedish', 'Pizzasalad',
  'Mixedsalad', 'Chocolatewaffles', 'Toast', 'Noodlesalad'
];
const COOKBOOK_VERIFIED_CURRY_SEQUENCE = ['Chickencurry', 'Veggiecurry', 'Curry', 'Chickenbiryani'];
function getScreenshotCookbookOrder(records) {
  const early = new Map(COOKBOOK_VERIFIED_SEQUENCE.map((key, i) => [normalizeItemKey(key), i]));
  const curries = new Map(COOKBOOK_VERIFIED_CURRY_SEQUENCE.map((key, i) => [normalizeItemKey(key), i]));
  return [...records].sort((a, b) => {
    // Seasonal dishes appear after ordinary recipes in the game's cookbook.
    const holidayA = a.dishType === 'Holiday';
    const holidayB = b.dishType === 'Holiday';
    if (holidayA !== holidayB) return holidayA ? 1 : -1;
    const firstA = early.get(normalizeItemKey(a.dishKey));
    const firstB = early.get(normalizeItemKey(b.dishKey));
    if (firstA !== undefined || firstB !== undefined) {
      if (firstA === undefined) return 1;
      if (firstB === undefined) return -1;
      return firstA - firstB;
    }
    const curryA = curries.get(normalizeItemKey(a.dishKey));
    const curryB = curries.get(normalizeItemKey(b.dishKey));
    if (curryA !== undefined || curryB !== undefined) {
      if (curryA !== undefined && curryB !== undefined) return curryA - curryB;
      if (curryA !== undefined) return Number(b.level) < 36 ? 1 : -1;
      return Number(a.level) < 36 ? -1 : 1;
    }
    if (Number(a.level) !== Number(b.level)) return Number(a.level) - Number(b.level);
    return standardDishSort(a, b);
  });
}

function getSortedMasteryRecords(records, sortMode = 'level-asc') {
  if (sortMode === 'game-order') return getScreenshotCookbookOrder(records);
  const rows = [...records];
  const direction = sortMode === 'level-desc' ? 'desc' : 'asc';

  rows.sort((a, b) => {
    const levelDiff = Number(a.level || 0) - Number(b.level || 0);
    if (levelDiff !== 0) return direction === 'asc' ? levelDiff : -levelDiff;
    return standardDishSort(a, b);
  });

  return rows;
}

function getCookbookOrderedRecords(records) {
  return getSortedMasteryRecords(records, 'game-order');
}

function getHorizontalReaderRecords(records) {
  const out = [];
  for (let index = 0; index < records.length; index += MASTERY_PAGE_SIZE) {
    const chunk = records.slice(index, index + MASTERY_PAGE_SIZE);
    [0, 2, 1, 3].forEach(chunkIndex => {
      if (chunk[chunkIndex]) out.push(chunk[chunkIndex]);
    });
  }
  return out;
}

function masteryStarsHtml(record) {
  const level = getMasteryLevel(record.dishId);
  return `
    <div class="mastery-stars" aria-label="${escapeHtml(t('mastery'))}">
      ${starButtonHtml(record.dishId, 1, 'bronze', level)}
      ${starButtonHtml(record.dishId, 2, 'silver', level)}
      ${starButtonHtml(record.dishId, 3, 'gold', level)}
    </div>
  `;
}

function starButtonHtml(dishId, starLevel, colorClass, currentLevel) {
  const filled = currentLevel >= starLevel;
  return `
    <button
      type="button"
      class="star-button ${colorClass} ${filled ? 'filled' : ''}"
      data-dish-id="${escapeHtml(dishId)}"
      data-mastery-level="${starLevel}"
      title="${escapeHtml(starTitle(starLevel))}"
    >${filled ? '★' : '☆'}</button>
  `;
}

function starTitle(level) {
  if (level === 1) return t('bronze');
  if (level === 2) return t('silver');
  return t('gold');
}


function masteryStarsReadOnlyHtml(record) {
  const level = getMasteryLevel(record.dishId);
  return `
    <div class="mastery-stars readonly-stars" aria-label="${escapeHtml(t('mastery'))}">
      ${starReadOnlyHtml(1, 'bronze', level)}
      ${starReadOnlyHtml(2, 'silver', level)}
      ${starReadOnlyHtml(3, 'gold', level)}
    </div>
  `;
}

function starReadOnlyHtml(starLevel, colorClass, currentLevel) {
  const filled = currentLevel >= starLevel;
  return `<span class="star-button readonly ${colorClass} ${filled ? 'filled' : ''}">${filled ? '★' : '☆'}</span>`;
}

function masteryEffectsHtml(record) {
  const masteryLevel = getMasteryLevel(record.dishId);
  const bronzeBonus = Math.ceil(record.servings * MASTERY_SERVING_BONUS) - record.servings;
  const silverBonus = Math.ceil(record.xp * MASTERY_XP_BONUS) - record.xp;
  const finalTime = getMasteredDuration(record.duration, 3);
  const savedTime = Math.max(0, record.duration - finalTime);
  const bronzeRequirement = getMasteryCountByLevel(record.dishId, record.duration, 1);
  const silverTotalRequirement = getMasteryCountByLevel(record.dishId, record.duration, 2);
  const goldTotalRequirement = getMasteryCountByLevel(record.dishId, record.duration, 3);
  const silverRequirement = Math.max(0, silverTotalRequirement - bronzeRequirement);
  const goldRequirement = Math.max(0, goldTotalRequirement - silverTotalRequirement);
  const goldTotalText = t('masteryTotalForGold').replace('{0}', number(goldTotalRequirement));

  return `
    <span class="effect-line effect-bronze">★ <span class="effect-name">${escapeHtml(t('bronze'))}${effectCheckHtml(masteryLevel, 1)}</span>: +${number(bronzeBonus)} ${escapeHtml(t('portionsLower'))} <span class="effect-requirement">(${number(bronzeRequirement)} ${escapeHtml(t('dishesRequired'))})</span></span>
    <span class="effect-line effect-silver">★ <span class="effect-name">${escapeHtml(t('silver'))}${effectCheckHtml(masteryLevel, 2)}</span>: +${number(silverBonus)} ${escapeHtml(t('xpUpper'))} <span class="effect-requirement">(${number(silverRequirement)} ${escapeHtml(t('dishesRequired'))})</span></span>
    <span class="effect-line effect-gold">★ <span class="effect-name">${escapeHtml(t('gold'))}${effectCheckHtml(masteryLevel, 3)}</span>: -${escapeHtml(formatDuration(savedTime))}: ${escapeHtml(formatDuration(finalTime))} <span class="effect-requirement">(${number(goldRequirement)} ${escapeHtml(t('dishesRequired'))})</span></span>
    <span class="effect-line effect-total"><span class="effect-name">${escapeHtml(goldTotalText)}</span></span>
  `;
}

function effectCheckHtml(currentLevel, requiredLevel) {
  return currentLevel >= requiredLevel ? ' <span class="effect-check">✓</span>' : '';
}

function getSortedFullDishDex(sortMode, useRegisteredMasteries = true) {
  const rows = allDishRecords.map(record => getDisplayDishRecord(record, useRegisteredMasteries, getFancyBoostSetting()));
  const numericSort = (key, direction) => {
    rows.sort((a, b) => {
      const diff = Number(a[key] || 0) - Number(b[key] || 0);
      if (diff !== 0) return direction === 'asc' ? diff : -diff;
      return standardDishSort(a, b);
    });
  };

  switch (sortMode) {
    case 'level-asc': numericSort('level', 'asc'); break;
    case 'level-desc': numericSort('level', 'desc'); break;
    case 'name-asc': rows.sort((a, b) => a.dishName.localeCompare(b.dishName)); break;
    case 'name-desc': rows.sort((a, b) => b.dishName.localeCompare(a.dishName)); break;
    case 'duration-asc': numericSort('duration', 'asc'); break;
    case 'duration-desc': numericSort('duration', 'desc'); break;
    case 'profit-asc': numericSort('profit', 'asc'); break;
    case 'profit-desc': numericSort('profit', 'desc'); break;
    case 'xp-asc': numericSort('xp', 'asc'); break;
    case 'xp-desc': numericSort('xp', 'desc'); break;
    case 'profitPerMin-asc': numericSort('profitPerMin', 'asc'); break;
    case 'profitPerMin-desc': numericSort('profitPerMin', 'desc'); break;
    case 'xpPerMin-asc': numericSort('xpPerMin', 'asc'); break;
    case 'xpPerMin-desc': numericSort('xpPerMin', 'desc'); break;
    case 'servings-asc': numericSort('servings', 'asc'); break;
    case 'servings-desc': numericSort('servings', 'desc'); break;
    case 'servingsPerMin-asc': numericSort('servingsPerMin', 'asc'); break;
    case 'servingsPerMin-desc': numericSort('servingsPerMin', 'desc'); break;
    default: numericSort('level', 'asc'); break;
  }
  return rows;
}

function standardDishSort(a, b) {
  const orderA = Number.isFinite(Number(a.cookbookSortIndex)) ? Number(a.cookbookSortIndex) : Number(a.sourceIndex || 0);
  const orderB = Number.isFinite(Number(b.cookbookSortIndex)) ? Number(b.cookbookSortIndex) : Number(b.sourceIndex || 0);

  if (orderA !== orderB) return orderA - orderB;
  if (Number(a.dishId || 0) !== Number(b.dishId || 0)) return Number(a.dishId || 0) - Number(b.dishId || 0);
  return a.dishName.localeCompare(b.dishName);
}


function getBaseServings(record) {
  return Number(record.baseServings ?? record.servings ?? 0);
}

function getBaseXp(record) {
  return Number(record.baseXp ?? record.xp ?? 0);
}

function getBaseDuration(record) {
  return Number(record.baseDuration ?? record.duration ?? 0);
}

function as3RoundPositive(value) {
  return Math.floor(Number(value || 0) + 0.5);
}

function getMasteryCountByLevel(dishId, durationMinutes, level) {
  const numericLevel = Number(level || 0);
  if (numericLevel < 1 || numericLevel > 3) return 0;

  const numericDishId = Number(dishId || 0);
  if (numericDishId === 1201) return [0, 120, 600, 1560][numericLevel];
  if (numericDishId === 1204) return [0, 48, 240, 624][numericLevel];

  const duration = Number(durationMinutes || 0);
  if (duration <= 0) return 0;

  const durationHours = duration / 60.0;
  const loc4 = Math.min(24.0, durationHours * Math.ceil(0.5 / durationHours) * 3.0);
  const factor = (loc4 / durationHours) * MASTERY_STOVE_COUNT;

  if (numericLevel === 1) return as3RoundPositive(factor * MASTERY_DAYS_LV1);
  if (numericLevel === 2) return as3RoundPositive(factor * MASTERY_DAYS_LV2);
  return as3RoundPositive(factor * MASTERY_DAYS_LV3);
}

function applyMasteryToRecord(record) {
  const masteryLevel = getMasteryLevel(record.dishId);
  const servings = masteryLevel >= 1 ? Math.ceil(record.servings * MASTERY_SERVING_BONUS) : record.servings;
  const xp = masteryLevel >= 2 ? Math.ceil(record.xp * MASTERY_XP_BONUS) : record.xp;
  const duration = getMasteredDuration(record.duration, masteryLevel);
  const revenue = record.incomePerServing * servings;
  const profit = revenue - record.ingredientCost;

  return {
    ...record,
    baseServings: record.servings,
    baseXp: record.xp,
    baseDuration: record.duration,
    masteryLevel,
    servings,
    xp,
    duration,
    durationText: formatDuration(duration),
    revenue,
    profit,
    xpPerMin: duration > 0 ? xp / duration : 0,
    profitPerMin: duration > 0 ? profit / duration : 0,
    servingsPerMin: duration > 0 ? servings / duration : 0
  };
}

function getDisplayDishRecord(record, useMasteries = true, useFancy = false) {
  const mastered = useMasteries ? applyMasteryToRecord(record) : { ...record };
  if (!useFancy) return mastered;
  // Fancy adds 20% of the post-mastery values; the extra bonus rounds down.
  const xp = mastered.xp + Math.floor(mastered.xp * 0.20);
  const servings = mastered.servings + Math.floor(mastered.servings * 0.20);
  const revenue = mastered.incomePerServing * servings;
  const profit = revenue - mastered.ingredientCost;
  return {
    ...mastered, xp, servings, revenue, profit,
    fancyBonusXp: xp - mastered.xp,
    fancyBonusServings: servings - mastered.servings,
    xpPerMin: mastered.duration > 0 ? xp / mastered.duration : 0,
    servingsPerMin: mastered.duration > 0 ? servings / mastered.duration : 0,
    profitPerMin: mastered.duration > 0 ? profit / mastered.duration : 0
  };
}

function getFancyBoostSetting() { return localStorage.getItem(FANCY_STORAGE_KEY) === 'true'; }
function getMyDexUseMasteriesSetting() { return localStorage.getItem(MYDEX_USE_MASTERIES_STORAGE_KEY) !== 'false'; }
function shouldRecommendVeryLong() { return localStorage.getItem(VERY_LONG_STORAGE_KEY) === 'true'; }
function recommendationDurationEligible(record) {
  return shouldRecommendVeryLong() || getBaseDuration(record) <= VERY_LONG_DISH_MINUTES;
}

function getMasteredDuration(baseDuration, masteryLevel) {
  if (masteryLevel < 3) return baseDuration;
  return Math.max(MIN_COOKING_TIME, Math.floor(baseDuration * MASTERY_TIME_BONUS));
}

function getMasteryLevel(dishId) {
  const raw = userData.masteries?.[String(dishId)] || 0;
  return clampNumber(Number(raw), 0, 3);
}

function setMasteryLevel(dishId, level) {
  const normalizedLevel = clampNumber(Number(level), 0, 3);
  if (!userData.masteries) userData.masteries = {};

  if (normalizedLevel <= 0) {
    delete userData.masteries[String(dishId)];
  } else {
    userData.masteries[String(dishId)] = normalizedLevel;
  }

  saveUserData();
  renderMasteries();
  renderMyDex();
  renderFullDishDex();
  renderMyTime();
}

function imageHtml(record) {
  const alt = escapeHtml(record.dishName);
  const src = escapeHtml(record.imageUrl);
  return `
    <span class="dish-image-frame">
      <img
        class="dish-img"
        src="${src}"
        alt="${alt}"
        loading="lazy"
        onerror="this.outerHTML='<div class=&quot;missing-img&quot;>No image</div>'"
      >
      ${classicDishBadgeHtml(record)}
    </span>
  `;
}

function findBestDish(records, scoreFunction, filterFunction) {
  let bestRecord = null;
  let bestScore = -Infinity;
  records.forEach(record => {
    if (filterFunction && !filterFunction(record)) return;
    const score = Number(scoreFunction(record));
    if (!Number.isFinite(score)) return;
    if (score > bestScore) {
      bestScore = score;
      bestRecord = record;
    }
  });
  return bestRecord;
}

function loadUserData() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return normalizeUserData(parsed);
  } catch (error) {
    return normalizeUserData({});
  }
}

function normalizeUserData(raw) {
  const data = raw && typeof raw === 'object' ? raw : {};
  return {
    version: 1,
    chefName: typeof data.chefName === 'string' ? data.chefName : '',
    level: clampNumber(Number(data.level ?? 1), 0, 999),
    xpNeeded: Math.max(0, Number(data.xpNeeded ?? 1000)),
    cafeLastSyncedAt: Number.isFinite(data.cafeLastSyncedAt) && data.cafeLastSyncedAt > 0
      ? data.cafeLastSyncedAt : null,
    availableStoves: Number(data.availableStoves || 0),
    includeSpecialDishes: Boolean(data.includeSpecialDishes),
    showIngredients: Boolean(data.showIngredients),
    myTime: normalizeMyTimeSettings(data.myTime, clampNumber(Number(data.level ?? 1), 0, 999)),
    masteries: normalizeMasteries(data.masteries),
    coopTeams: normalizeCoopTeams(data.coopTeams),
    selectedCoopTeamId: typeof data.selectedCoopTeamId === 'string' ? data.selectedCoopTeamId : '',
    selectedCoopNumber: Math.max(0, Math.floor(Number(data.selectedCoopNumber || 0)))
  };
}


function normalizeMyTimeSettings(rawSettings, fallbackLevel = 1) {
  const data = rawSettings && typeof rawSettings === 'object' ? rawSettings : {};
  return {
    playerLevel: clampNumber(Number(data.playerLevel ?? fallbackLevel), 0, 999),
    hours: clampNumber(Number(data.hours ?? 0), 0, 999),
    minutes: clampNumber(Number(data.minutes ?? 0), 0, 59),
    marginPlusHours: clampNumber(Number(data.marginPlusHours ?? 0), 0, 999),
    marginPlusMinutes: clampNumber(Number(data.marginPlusMinutes ?? 0), 0, 59),
    marginMinusHours: clampNumber(Number(data.marginMinusHours ?? 0), 0, 999),
    marginMinusMinutes: clampNumber(Number(data.marginMinusMinutes ?? 0), 0, 59),
    useMasteries: data.useMasteries === undefined ? true : Boolean(data.useMasteries)
  };
}

function normalizeCoopTeams(rawTeams) {
  if (!Array.isArray(rawTeams)) return [];
  const seen = new Set();

  return rawTeams
    .map((team, index) => normalizeCoopTeam(team, index + 1))
    .filter(team => {
      if (!team.id || seen.has(team.id)) return false;
      seen.add(team.id);
      return true;
    })
    .slice(0, MAX_COOP_TEAMS);
}

function normalizeCoopTeam(rawTeam, fallbackNumber = 1) {
  const team = rawTeam && typeof rawTeam === 'object' ? rawTeam : {};
  const id = typeof team.id === 'string' && team.id.trim() ? team.id.trim() : createTeamId();
  const fallbackName = currentLanguage === 'pt' ? `Equipe ${fallbackNumber}` : `Team ${fallbackNumber}`;
  const name = typeof team.name === 'string' && team.name.trim() ? team.name.trim() : fallbackName;
  const rawMembers = Array.isArray(team.members) ? team.members : [];
  const members = Array.from({ length: MAX_COOP_MEMBERS }, (_, index) => normalizeCoopMember(rawMembers[index], index));

  return { id, name, members, useMyMasteriesForChef1: Boolean(team.useMyMasteriesForChef1) };
}

function normalizeCoopMember(rawMember, index = 0) {
  const member = rawMember && typeof rawMember === 'object' ? rawMember : {};
  const levelRaw = member.level === '' || member.level === null || member.level === undefined ? '' : clampNumber(Number(member.level), 0, 999);
  const stovesRaw = member.stoves === '' || member.stoves === null || member.stoves === undefined ? '' : Math.max(0, Number(member.stoves));
  const workload = normalizeCoopWorkload(member.workload);
  const manualCount = member.manualCount === '' || member.manualCount === null || member.manualCount === undefined
    ? ''
    : Math.max(0, Math.floor(Number(member.manualCount || 0)));
  const goldMasteries = normalizeCoopGoldMasteries(member.goldMasteries);
  const manualAssignments = normalizeManualAssignments(member.manualAssignments);

  return {
    name: typeof member.name === 'string' ? member.name : '',
    level: levelRaw,
    stoves: stovesRaw,
    workload,
    manualCount,
    manualAssignments,
    goldMasteries,
    slot: index + 1
  };
}

function createTeamId() {
  return `team_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeCoopGoldMasteries(rawMasteries) {
  const out = {};
  if (!rawMasteries || typeof rawMasteries !== 'object') return out;
  Object.entries(rawMasteries).forEach(([dishId, value]) => {
    if (value) out[String(dishId)] = true;
  });
  return out;
}

function normalizeManualAssignments(rawAssignments) {
  const out = {};
  if (!rawAssignments || typeof rawAssignments !== 'object') return out;
  Object.entries(rawAssignments).forEach(([dishId, value]) => {
    const amount = Math.max(0, Math.floor(Number(value || 0)));
    if (amount > 0) out[String(dishId)] = amount;
  });
  return out;
}

function renderCoopGoldMasteryEditor() {
  const editor = document.getElementById('coopGoldMasteryEditor');
  if (!editor) return;

  const team = getSelectedCoopTeam();
  if (activeCoopGoldMasteryMemberIndex === null || activeCoopGoldMasteryMemberIndex === undefined || activeCoopGoldMasteryMemberIndex === '') {
    editor.classList.add('hidden');
    editor.innerHTML = '';
    return;
  }

  const index = Number(activeCoopGoldMasteryMemberIndex);
  if (!team || !Number.isFinite(index) || index < 0 || !team.members[index]) {
    editor.classList.add('hidden');
    editor.innerHTML = '';
    return;
  }

  const member = team.members[index];
  const memberName = String(member.name || '').trim() || `${t('chefFallback')} ${index + 1}`;
  const selected = normalizeCoopGoldMasteries(member.goldMasteries);
  const searchTerm = normalizeSearch(coopGoldMasterySearchTerm || '');
  const selectedCount = Object.keys(selected).length;

  const dishRows = allDishRecords
    .filter(record => {
      if (!searchTerm) return true;
      return normalizeSearch(record.dishName).includes(searchTerm) || normalizeSearch(record.internalName).includes(searchTerm);
    })
    .sort(standardDishSort)
    .map(record => {
      const dishId = String(record.dishId);
      const active = Boolean(selected[dishId]);
      return `
        <button type="button" class="gold-mastery-dish-button ${active ? 'active' : ''}" data-toggle-coop-gold-mastery data-member-index="${index}" data-dish-id="${escapeHtml(dishId)}">
          <span>${active ? '★' : '☆'}</span>
          ${escapeHtml(record.dishName)}
        </button>
      `;
    }).join('') || `<p class="hint">${escapeHtml(t('noDishesAvailable'))}</p>`;

  editor.classList.remove('hidden');
  editor.innerHTML = `
    <div class="gold-mastery-editor-card">
      <div class="gold-mastery-editor-heading">
        <div>
          <h3>${escapeHtml(t('goldMasteries'))}: ${escapeHtml(memberName)}</h3>
          <p>${escapeHtml(t('goldMasteriesNote'))}</p>
        </div>
        <button type="button" class="close-editor-button" data-close-gold-mastery-editor>×</button>
      </div>
      <label class="gold-mastery-search-label">
        <span>${escapeHtml(t('searchDishes'))}</span>
        <input data-coop-gold-mastery-search type="search" value="${escapeHtml(coopGoldMasterySearchTerm || '')}" autocomplete="off">
      </label>
      ${index === 0 && team.useMyMasteriesForChef1 ? `<p class="gold-mastery-profile-note">★ ${escapeHtml(t('myMasteriesActive'))}</p>` : ''}
      ${selectedCount ? `<p class="gold-mastery-count">${number(selectedCount)} ${escapeHtml(t('goldMasteries'))}</p>` : `<p class="gold-mastery-count">${escapeHtml(t('noGoldMasteriesSelected'))}</p>`}
      <div class="gold-mastery-dish-grid">${dishRows}</div>
    </div>
  `;
}

function toggleCoopGoldMastery(index, dishId) {
  const team = getSelectedCoopTeam();
  if (!team || !Number.isFinite(index) || !team.members[index]) return;
  const member = team.members[index];
  if (!member.goldMasteries || typeof member.goldMasteries !== 'object') member.goldMasteries = {};
  const key = String(dishId || '');
  if (!key) return;
  if (member.goldMasteries[key]) delete member.goldMasteries[key];
  else member.goldMasteries[key] = true;
  saveUserData();
  renderCoopGoldMasteryEditor();
  refreshCurrentCoopPlanPreview();
  setCoopTeamStatus(t('teamSaved'));
}

function openManualAssignmentEditor(slot) {
  const team = getSelectedCoopTeam();
  if (!team || !Number.isFinite(slot) || !team.members[slot - 1]) return;
  team.members[slot - 1].workload = 'manual';
  if (!team.members[slot - 1].manualAssignments || typeof team.members[slot - 1].manualAssignments !== 'object') {
    team.members[slot - 1].manualAssignments = {};
  }
  activeCoopManualAssignmentMemberSlot = slot;
  saveUserData();
  refreshCurrentCoopPlanPreview();
  renderCoopManualAssignmentEditor();
}

function getCurrentPreviewCoop() {
  const preview = document.getElementById('coopPlanPreview');
  const coopNumber = Number(preview?.getAttribute('data-current-coop-number') || 0);
  return allCoopRecords.find(item => Number(item.coopNumber) === Number(coopNumber)) || null;
}

function renderCoopManualAssignmentEditor() {
  const editor = document.getElementById('coopManualAssignmentEditor');
  if (!editor) return;
  const team = getSelectedCoopTeam();
  const slot = Number(activeCoopManualAssignmentMemberSlot);
  const coop = getCurrentPreviewCoop();

  if (!team || !Number.isFinite(slot) || !team.members[slot - 1]) {
    editor.classList.add('hidden');
    editor.innerHTML = '';
    return;
  }

  const member = team.members[slot - 1];
  const memberName = String(member.name || '').trim() || `${t('chefFallback')} ${slot}`;
  const assignments = normalizeManualAssignments(member.manualAssignments);

  if (!coop) {
    editor.classList.remove('hidden');
    editor.innerHTML = `
      <div class="manual-assignment-card">
        <div class="gold-mastery-editor-heading">
          <div>
            <h3>${escapeHtml(t('manualAssignmentTitle'))}: ${escapeHtml(memberName)}</h3>
            <p>${escapeHtml(t('manualAssignmentUnavailable'))}</p>
          </div>
          <button type="button" class="close-editor-button" data-close-manual-assignment-editor>×</button>
        </div>
      </div>
    `;
    return;
  }

  const rows = (coop.requirements || []).map(req => {
    const dishId = String(req.dishId || req.dish?.dishId || '');
    const amount = Math.min(Number(req.amount || 0), Number(assignments[dishId] || 0));
    const canCook = Number(member.level || 0) >= Number(req.dish?.level || req.level || 0) && Number(member.stoves || 0) > 0;
    return `
      <div class="manual-assignment-row ${canCook ? '' : 'disabled'}">
        <div class="manual-assignment-dish-info">
          ${req.dish ? imageHtml(req.dish) : '<span class="missing-img">?</span>'}
          <div>
            <strong>${escapeHtml(req.dishName)}</strong>
            <span>${number(req.amount)} ${escapeHtml(t('dishesRequired'))} · ${escapeHtml(t('level'))} ${number(req.dish?.level || req.level || 0)}${canCook ? '' : ` · ${escapeHtml(t('cannotCookDish'))}`}</span>
          </div>
        </div>
        <input data-manual-assignment-dish-id="${escapeHtml(dishId)}" data-manual-assignment-member-slot="${number(slot)}" type="number" min="0" max="${number(req.amount)}" step="1" value="${number(amount)}" ${canCook ? '' : 'disabled'}>
      </div>
    `;
  }).join('') || `<p class="hint">${escapeHtml(t('noDishesAvailable'))}</p>`;

  editor.classList.remove('hidden');
  editor.innerHTML = `
    <div class="manual-assignment-card">
      <div class="gold-mastery-editor-heading">
        <div>
          <h3>${escapeHtml(t('manualAssignmentTitle'))}: ${escapeHtml(memberName)}</h3>
          <p>${escapeHtml(t('manualAssignmentNote'))}</p>
        </div>
        <button type="button" class="close-editor-button" data-close-manual-assignment-editor>×</button>
      </div>
      <div class="manual-assignment-list">${rows}</div>
    </div>
  `;
}

function updateManualAssignmentDish(input) {
  const team = getSelectedCoopTeam();
  const slot = Number(input.getAttribute('data-manual-assignment-member-slot'));
  const dishId = String(input.getAttribute('data-manual-assignment-dish-id') || '');
  const coop = getCurrentPreviewCoop();
  if (!team || !Number.isFinite(slot) || !team.members[slot - 1] || !dishId || !coop) return;

  const req = (coop.requirements || []).find(item => String(item.dishId || item.dish?.dishId || '') === dishId);
  const max = Math.max(0, Math.floor(Number(req?.amount || input.max || 0)));
  const value = Math.min(max, Math.max(0, Math.floor(Number(input.value || 0))));
  input.value = value;

  const member = team.members[slot - 1];
  member.workload = 'manual';
  if (!member.manualAssignments || typeof member.manualAssignments !== 'object') member.manualAssignments = {};
  if (value > 0) member.manualAssignments[dishId] = value;
  else delete member.manualAssignments[dishId];
  saveUserData();
  refreshCurrentCoopPlanPreview();
  setCoopTeamStatus(t('manualAssignmentSaved'));
}

function normalizeMasteries(rawMasteries) {
  const out = {};
  if (!rawMasteries || typeof rawMasteries !== 'object') return out;

  Object.entries(rawMasteries).forEach(([dishId, value]) => {
    const level = clampNumber(Number(value), 0, 3);
    if (level > 0) out[String(dishId)] = level;
  });
  return out;
}

function ensureUserDefaults() {
  if (!Number.isFinite(Number(userData.level))) userData.level = 1;
  if (!Number.isFinite(Number(userData.xpNeeded)) || Number(userData.xpNeeded) < 0) {
    userData.xpNeeded = 1000;
  }
  if (!Number.isFinite(Number(userData.availableStoves)) || Number(userData.availableStoves) <= 0) {
    userData.availableStoves = getDefaultStovesForLevel(userData.level);
  }
  userData.myTime = normalizeMyTimeSettings(userData.myTime);
  saveUserData();
}

function ensureCoopTeamDefaults() {
  userData.coopTeams = normalizeCoopTeams(userData.coopTeams);

  if (!userData.coopTeams.length) {
    const team = createDefaultCoopTeam();
    userData.coopTeams.push(team);
    userData.selectedCoopTeamId = team.id;
  }

  if (!userData.selectedCoopTeamId || !userData.coopTeams.some(team => team.id === userData.selectedCoopTeamId)) {
    userData.selectedCoopTeamId = userData.coopTeams[0]?.id || '';
  }

  saveUserData();
}

function createDefaultCoopTeam() {
  const numberSuffix = getNextCoopTeamNumber();
  const profileName = (userData.chefName || '').trim();
  const profileLevel = clampNumber(Number(userData.level || 1), 0, 999);
  const profileStoves = Number(userData.availableStoves || getDefaultStovesForLevel(profileLevel));
  const members = Array.from({ length: MAX_COOP_MEMBERS }, (_, index) => ({
    name: index === 0 ? profileName : '',
    level: index === 0 ? profileLevel : '',
    stoves: index === 0 ? profileStoves : '',
    workload: 'equal',
    manualCount: '',
    manualAssignments: {},
    goldMasteries: {},
    slot: index + 1
  }));

  return {
    id: createTeamId(),
    name: currentLanguage === 'pt' ? `Equipe ${numberSuffix}` : `Team ${numberSuffix}`,
    members,
    useMyMasteriesForChef1: false
  };
}

function getNextCoopTeamNumber() {
  const used = new Set((userData.coopTeams || []).map(team => {
    const match = String(team.name || '').match(/(\d+)$/);
    return match ? Number(match[1]) : 0;
  }));
  let number = 1;
  while (used.has(number)) number += 1;
  return number;
}

function getSelectedCoopTeam() {
  ensureCoopTeamDefaults();
  return userData.coopTeams.find(team => team.id === userData.selectedCoopTeamId) || userData.coopTeams[0];
}

function getValidCoopTeamMembers(team = getSelectedCoopTeam()) {
  if (!team || !Array.isArray(team.members)) return [];
  return team.members
    .map((member, index) => ({
      ...member,
      slot: index + 1,
      name: String(member.name || '').trim() || `${t('chefFallback')} ${index + 1}`,
      level: member.level === '' ? 0 : clampNumber(Number(member.level || 0), 0, 999),
      stoves: member.stoves === '' ? 0 : Math.max(0, Number(member.stoves || 0)),
      workload: normalizeCoopWorkload(member.workload),
      manualCount: member.manualCount === '' ? '' : Math.max(0, Math.floor(Number(member.manualCount || 0))),
      manualAssignments: normalizeManualAssignments(member.manualAssignments),
      goldMasteries: normalizeCoopGoldMasteries(member.goldMasteries)
    }))
    .filter(member => member.level > 0 && member.stoves > 0);
}

function saveUserData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
}

const FALLBACK_LEVEL_LIMITS = {
  stoves: 3,
  fridges: 1,
  counters: 3,
  waiters: 1,
  instantCookings: 12
};

function getLevelLimitsForLevel(level) {
  const numericLevel = clampNumber(Number(level ?? 1), 0, 999);
  if (levelLimitsByLevel.has(numericLevel)) {
    return { ...FALLBACK_LEVEL_LIMITS, ...levelLimitsByLevel.get(numericLevel) };
  }

  const levels = Array.from(levelLimitsByLevel.keys()).sort((a, b) => a - b);
  let best = null;
  for (const candidate of levels) {
    if (candidate <= numericLevel) best = candidate;
  }

  return best === null
    ? { ...FALLBACK_LEVEL_LIMITS }
    : { ...FALLBACK_LEVEL_LIMITS, ...levelLimitsByLevel.get(best) };
}

function getDefaultStovesForLevel(level) {
  return Number(getLevelLimitsForLevel(level).stoves || FALLBACK_LEVEL_LIMITS.stoves);
}

function renderProfileUnlocks() {
  const levelInput = document.getElementById('profileLevel');
  const level = clampNumber(Number(levelInput?.value || userData.level || 1), 0, 999);
  const limits = getLevelLimitsForLevel(level);

  const title = document.getElementById('profileUnlocksTitle');
  if (title) title.textContent = t('profileLevelUnlocksTitle').replace('{0}', number(level));

  const pairs = {
    profileUnlockStoves: limits.stoves,
    profileUnlockFridges: limits.fridges,
    profileUnlockCounters: limits.counters,
    profileUnlockWaiters: limits.waiters,
    profileUnlockInstantCookings: limits.instantCookings
  };

  Object.entries(pairs).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = number(value || 0);
  });
}

function syncProfileInputs(clearStatus = true) {
  document.getElementById('profileChefName').value = userData.chefName || '';
  document.getElementById('profileLevel').value = Number(userData.level ?? 1);
  document.getElementById('profileStoves').value = Number(userData.availableStoves || getDefaultStovesForLevel(userData.level));
  renderProfileUnlocks();
  if (clearStatus) setProfileStatus('');
}

function syncMyDexInputs(updateStoves = true) {
  document.getElementById('playerLevel').value = Number(userData.level ?? 1);
  document.getElementById('xpNeeded').value = Math.max(0, Number(userData.xpNeeded ?? 1000));
  if (updateStoves) {
    document.getElementById('stoveCount').value = Number(userData.availableStoves || getDefaultStovesForLevel(userData.level));
  }
  const includeSpecialDishesToggle = document.getElementById('includeSpecialDishesToggle');
  if (includeSpecialDishesToggle) includeSpecialDishesToggle.checked = Boolean(userData.includeSpecialDishes);
  const myDexMasteries = document.getElementById('myDexUseMasteriesToggle');
  if (myDexMasteries) myDexMasteries.checked = getMyDexUseMasteriesSetting();
  const veryLong = document.getElementById('recommendVeryLongToggle');
  if (veryLong) veryLong.checked = shouldRecommendVeryLong();
  const showIngredientsToggle = document.getElementById('showIngredientsToggle');
  if (showIngredientsToggle) showIngredientsToggle.checked = Boolean(userData.showIngredients);
}

function syncMyTimeInputs(clearSummary = true) {
  userData.myTime = normalizeMyTimeSettings(userData.myTime);
  const settings = userData.myTime;
  const pairs = {
    myTimePlayerLevel: settings.playerLevel ?? userData.level ?? 1,
    myTimeHours: settings.hours,
    myTimeMinutes: settings.minutes,
    myTimeMarginPlusHours: settings.marginPlusHours,
    myTimeMarginPlusMinutes: settings.marginPlusMinutes,
    myTimeMarginMinusHours: settings.marginMinusHours,
    myTimeMarginMinusMinutes: settings.marginMinusMinutes
  };

  Object.entries(pairs).forEach(([id, value]) => {
    const input = document.getElementById(id);
    if (input) input.value = Number(value || 0);
  });

  const toggle = document.getElementById('myTimeUseMasteriesToggle');
  if (toggle) toggle.checked = Boolean(settings.useMasteries);
  const duplicatesToggle = document.getElementById('myTimeAvoidDuplicatesToggle');
  if (duplicatesToggle) duplicatesToggle.checked = localStorage.getItem(MYTIME_AVOID_DUPLICATES_KEY) === 'true';
  if (clearSummary) updateMyTimeWindowSummary();
}

function readMyTimeSettingsFromInputs() {
  return normalizeMyTimeSettings({
    playerLevel: Number(document.getElementById('myTimePlayerLevel')?.value || userData.level || 1),
    hours: Number(document.getElementById('myTimeHours')?.value || 0),
    minutes: Number(document.getElementById('myTimeMinutes')?.value || 0),
    marginPlusHours: Number(document.getElementById('myTimeMarginPlusHours')?.value || 0),
    marginPlusMinutes: Number(document.getElementById('myTimeMarginPlusMinutes')?.value || 0),
    marginMinusHours: Number(document.getElementById('myTimeMarginMinusHours')?.value || 0),
    marginMinusMinutes: Number(document.getElementById('myTimeMarginMinusMinutes')?.value || 0),
    useMasteries: Boolean(document.getElementById('myTimeUseMasteriesToggle')?.checked)
  });
}

function handleMyTimeInputChange() {
  userData.myTime = readMyTimeSettingsFromInputs();
  const duplicatesToggle = document.getElementById('myTimeAvoidDuplicatesToggle');
  if (duplicatesToggle) localStorage.setItem(MYTIME_AVOID_DUPLICATES_KEY, String(duplicatesToggle.checked));

  const myTimeLevel = clampNumber(Number(userData.myTime.playerLevel || 1), 0, 999);
  if (myTimeLevel !== Number(userData.level || 1)) {
    userData.level = myTimeLevel;
    userData.availableStoves = getDefaultStovesForLevel(myTimeLevel);
    syncProfileInputs(false);
    syncMyDexInputs(true);
    renderCoopTeamEditor();
    renderCoopPlanner();
  }

  saveUserData();
  updateMyTimeWindowSummary();
  renderMyTime();
  renderMyDex();
}

function clearMyTimeTarget() {
  ['myTimeHours', 'myTimeMinutes'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.value = 0;
  });
  handleMyTimeInputChange();
}

function clearMyTimeMargin() {
  ['myTimeMarginPlusHours', 'myTimeMarginPlusMinutes', 'myTimeMarginMinusHours', 'myTimeMarginMinusMinutes'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.value = 0;
  });
  handleMyTimeInputChange();
}

function myTimeSettingsToWindow(settings = readMyTimeSettingsFromInputs()) {
  const target = Number(settings.hours || 0) * 60 + Number(settings.minutes || 0);
  const marginPlus = Number(settings.marginPlusHours || 0) * 60 + Number(settings.marginPlusMinutes || 0);
  const marginMinus = Number(settings.marginMinusHours || 0) * 60 + Number(settings.marginMinusMinutes || 0);
  return {
    target,
    min: Math.max(0, target - marginMinus),
    max: Math.max(0, target + marginPlus),
    useMasteries: Boolean(settings.useMasteries)
  };
}

function updateMyTimeWindowSummary() {
  const element = document.getElementById('myTimeWindowSummary');
  if (!element) return;
  const windowInfo = myTimeSettingsToWindow(userData.myTime || readMyTimeSettingsFromInputs());
  if (windowInfo.target <= 0) {
    element.textContent = t('myTimeNoWindow');
    return;
  }
  element.textContent = t('myTimeWindowLabel')
    .replace('{0}', formatDuration(windowInfo.min))
    .replace('{1}', formatDuration(windowInfo.max));
}

function setProfileStatus(message) {
  const status = document.getElementById('profileSaveStatus');
  if (status) status.textContent = message;
}

function setMasteryStatus(message) {
  const status = document.getElementById('masteryDataStatus');
  if (status) status.textContent = message;
}

function setDataStatus(message) {
  setMasteryStatus(message);
  setProfileStatus(message);
}

function exportUserData() {
  const hasProfile = Boolean((userData.chefName || '').trim());
  const data = hasProfile
    ? {
        version: 1,
        chefName: userData.chefName.trim(),
        level: Number(userData.level || 1),
        xpNeeded: Math.max(0, Number(userData.xpNeeded ?? 1000)),
        availableStoves: Number(userData.availableStoves || getDefaultStovesForLevel(userData.level)),
        includeSpecialDishes: Boolean(userData.includeSpecialDishes),
        showIngredients: Boolean(userData.showIngredients),
        myTime: normalizeMyTimeSettings(userData.myTime),
        masteries: userData.masteries || {},
        coopTeams: normalizeCoopTeams(userData.coopTeams),
        selectedCoopTeamId: userData.selectedCoopTeamId || '',
        selectedCoopNumber: Math.max(0, Math.floor(Number(userData.selectedCoopNumber || 0)))
      }
    : {
        version: 1,
        xpNeeded: Math.max(0, Number(userData.xpNeeded ?? 1000)),
        includeSpecialDishes: Boolean(userData.includeSpecialDishes),
        showIngredients: Boolean(userData.showIngredients),
        myTime: normalizeMyTimeSettings(userData.myTime),
        masteries: userData.masteries || {},
        coopTeams: normalizeCoopTeams(userData.coopTeams),
        selectedCoopTeamId: userData.selectedCoopTeamId || '',
        selectedCoopNumber: Math.max(0, Math.floor(Number(userData.selectedCoopNumber || 0)))
      };

  const filename = hasProfile
    ? `${sanitizeFilename(userData.chefName)}_data.json`
    : 'mastery_data.json';

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setDataStatus(t('dataDownloaded'));
}

function importUserData(file) {
  const reader = new FileReader();

  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || '{}'));
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');

      userData.masteries = normalizeMasteries(parsed.masteries);
      if ('xpNeeded' in parsed) {
        userData.xpNeeded = Math.max(0, Number(parsed.xpNeeded || 0));
      }
      if ('includeSpecialDishes' in parsed) {
        userData.includeSpecialDishes = Boolean(parsed.includeSpecialDishes);
      }
      if ('showIngredients' in parsed) {
        userData.showIngredients = Boolean(parsed.showIngredients);
      }
      if ('myTime' in parsed) {
        userData.myTime = normalizeMyTimeSettings(parsed.myTime);
      }

      if ('chefName' in parsed || 'level' in parsed || 'availableStoves' in parsed) {
        userData.chefName = typeof parsed.chefName === 'string' ? parsed.chefName : userData.chefName;
        userData.level = clampNumber(Number(parsed.level || userData.level || 1), 0, 999);
        userData.availableStoves = Number(parsed.availableStoves || getDefaultStovesForLevel(userData.level));
      }

      if ('coopTeams' in parsed) {
        userData.coopTeams = normalizeCoopTeams(parsed.coopTeams);
      }
      if ('selectedCoopTeamId' in parsed) {
        userData.selectedCoopTeamId = typeof parsed.selectedCoopTeamId === 'string' ? parsed.selectedCoopTeamId : '';
      }
      if ('selectedCoopNumber' in parsed) {
        userData.selectedCoopNumber = Math.max(0, Math.floor(Number(parsed.selectedCoopNumber || 0)));
      }

      userData.myTime = normalizeMyTimeSettings(userData.myTime, userData.level);
      userData.myTime.playerLevel = userData.level;
      ensureUserDefaults();
      ensureCoopTeamDefaults();
      saveUserData();
      syncProfileInputs(false);
      syncMyDexInputs(true);
      syncMyTimeInputs(false);
      renderCoopTeamEditor();
      renderCoopPlanner();
      restoreLastCoopPlanPreview();
      renderMasteries();
      renderMyDex();
      renderFullDishDex();
      renderMyTime();
      setDataStatus(t('dataLoadedMessage'));
    } catch (error) {
      console.error(error);
      setDataStatus(t('dataLoadError'));
    }
  };

  reader.onerror = () => setDataStatus(t('dataLoadError'));
  reader.readAsText(file);
}

function deleteUserData() {
  if (!window.confirm(t('confirmDelete'))) return;
  localStorage.removeItem(STORAGE_KEY);
  userData = normalizeUserData({});
  ensureUserDefaults();
  updateCafeSyncStatus();
  ensureCoopTeamDefaults();
  syncProfileInputs(false);
  syncMyDexInputs(true);
  syncMyTimeInputs(false);
  renderCoopTeamEditor();
  renderCoopPlanner();
  restoreLastCoopPlanPreview();
  renderMasteries();
  renderMyDex();
  renderFullDishDex();
  renderMyTime();
  setDataStatus(t('dataDeleted'));
}



/* Hidden Dish Calculator (#dishcalculator) */
// Shared, persisted preference controls (no changes to the player's export format).
function setupRecommendationControls() {
  const fancyToggles = Array.from(document.querySelectorAll('.fancy-boost-toggle'));
  function updateFancyCheckboxes() {
    fancyToggles.forEach(input => { input.checked = getFancyBoostSetting(); });
  }
  updateFancyCheckboxes();
  fancyToggles.forEach(input => input.addEventListener('change', () => {
    localStorage.setItem(FANCY_STORAGE_KEY, input.checked ? 'true' : 'false');
    updateFancyCheckboxes();
    renderMyDex(); renderMyTime(); renderFullDishDex();
  }));
  const myDexMasteries = document.getElementById('myDexUseMasteriesToggle');
  if (myDexMasteries) {
    myDexMasteries.checked = getMyDexUseMasteriesSetting();
    myDexMasteries.addEventListener('change', () => {
      localStorage.setItem(MYDEX_USE_MASTERIES_STORAGE_KEY, myDexMasteries.checked ? 'true' : 'false');
      renderMyDex();
    });
  }
  const veryLongToggles = Array.from(document.querySelectorAll('.recommend-very-long-toggle'));
  const syncVeryLongToggles = () => veryLongToggles.forEach(toggle => { toggle.checked = shouldRecommendVeryLong(); });
  syncVeryLongToggles();
  veryLongToggles.forEach(toggle => toggle.addEventListener('change', () => {
    localStorage.setItem(VERY_LONG_STORAGE_KEY, toggle.checked ? 'true' : 'false');
    syncVeryLongToggles();
    renderMyDex(); renderMyTime();
  }));
}

const GRID_TABLES = {
  fullDishDexScreen: ['fullDishDexBody']
};

function getFullCompactViewSetting() {
  return localStorage.getItem(FULL_COMPACT_STORAGE_KEY) === 'true';
}

function setupGridViews() {
  const compactToggle = document.getElementById('fullCompactViewToggle');
  if (compactToggle) {
    compactToggle.checked = getFullCompactViewSetting();
    compactToggle.addEventListener('change', () => {
      localStorage.setItem(FULL_COMPACT_STORAGE_KEY, compactToggle.checked ? 'true' : 'false');
      applyGridView('fullDishDexScreen');
    });
  }
  // Only Full DishDex offers a grid. MyDex and My Time always use their color-coded lists.
  for (const screenId of ['myDexScreen', 'myTimeScreen']) {
    localStorage.removeItem(GRID_STORAGE_PREFIX + screenId);
  }
  Object.entries(GRID_TABLES).forEach(([screenId, ids]) => {
    const scope = document.querySelector(`[data-grid-scope="${screenId}"]`);
    if (!scope) return;
    const saved = localStorage.getItem(GRID_STORAGE_PREFIX + screenId);
    const view = saved === 'grid' ? 'grid' : 'list';
    scope.querySelectorAll('[data-view]').forEach(button => {
      button.addEventListener('click', () => {
        localStorage.setItem(GRID_STORAGE_PREFIX + screenId, button.dataset.view);
        applyGridView(screenId);
      });
    });
    ids.forEach(id => {
      const body = document.getElementById(id);
      if (!body) return;
      new MutationObserver(() => {
        if (localStorage.getItem(GRID_STORAGE_PREFIX + screenId) === 'grid') buildTableCards(id);
      }).observe(body, { childList: true });
    });
    applyGridView(screenId, view);
  });
}

function applyGridView(screenId, initialView = null) {
  const view = initialView || localStorage.getItem(GRID_STORAGE_PREFIX + screenId) || 'list';
  const scope = document.querySelector(`[data-grid-scope="${screenId}"]`);
  scope?.querySelectorAll('[data-view]').forEach(button => {
    const selected = button.dataset.view === view;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
  });
  document.getElementById('fullCompactViewSetting')?.classList.toggle('hidden', !(screenId === 'fullDishDexScreen' && view === 'grid'));
  (GRID_TABLES[screenId] || []).forEach(id => {
    const tableBody = document.getElementById(id);
    const wrap = tableBody?.closest('.table-wrap');
    if (!wrap) return;
    wrap.classList.toggle('dish-grid-mode', view === 'grid');
    if (view === 'grid') buildTableCards(id);
  });
}

function buildTableCards(bodyId) {
  const body = document.getElementById(bodyId);
  const table = body?.closest('table');
  const wrap = table?.closest('.table-wrap');
  if (!body || !table || !wrap) return;
  let cards = wrap.querySelector('.dish-dynamic-grid');
  if (!cards) {
    cards = document.createElement('div');
    cards.className = 'dish-dynamic-grid';
    cards.setAttribute('aria-live', 'polite');
    wrap.appendChild(cards);
  }
  const headerCells = [...table.querySelectorAll('thead tr:first-child th')];
  const headingOverrides = {
    bestSummaryBody: { 4: 'XP/min', 5: t('profit') + '/min' },
    bestXpBody: { 4: 'XP/min' },
    bestProfitBody: { 4: t('profit') + '/min' },
    myTimeBestBody: { 4: 'XP/min', 5: t('profit') + '/min' },
    myTimeAllBody: { 3: 'XP/min', 4: t('profit') + '/min' },
    fullDishDexBody: { 3: 'XP/min', 4: t('profit') + '/min' }
  }[bodyId] || {};
  const headings = headerCells.map((cell, index) => {
    if (headingOverrides[index]) return headingOverrides[index];
    return (cell.textContent || '').trim();
  });
  const compact = bodyId === 'fullDishDexBody' && getFullCompactViewSetting();
  cards.classList.toggle('compact-dish-grid', compact);
  const isSummary = ['bestSummaryBody', 'myTimeBestBody', 'bestXpBody', 'bestProfitBody', 'bestPortionsBody', 'recommendedMasteriesBody', 'xpPlansBody'].includes(bodyId);
  const titleIndex = isSummary ? 2 : 1;
  let output = '';
  for (const row of body.querySelectorAll(':scope > tr')) {
    const cells = [...row.querySelectorAll(':scope > td')];
    if (row.classList.contains('ingredient-detail-row')) {
      if (output) output = output.replace(/<\/article>$/, `<div class="dish-grid-extra">${cells[0]?.innerHTML || ''}</div></article>`);
      continue;
    }
    if (cells.length <= 1) {
      output += `<article class="dish-grid-empty">${escapeHtml(row.textContent.trim())}</article>`;
      continue;
    }
    const title = cells[titleIndex]?.innerHTML || '';
    const image = cells[0]?.innerHTML || '';
    if (compact) {
      // Raw XP is the total per cook (with active mastery/Fancy choices), not XP/min.
      const rawXp = cells[3]?.querySelector('.metric-stack > span')?.innerHTML || cells[3]?.innerHTML || '';
      const level = cells[2]?.innerHTML || '';
      output += `<article class="dish-grid-card dish-grid-card-compact ${escapeHtml(row.className || '')}">
        <div class="dish-grid-heading">${image}<strong>${title}</strong></div>
        <div class="dish-grid-compact-stats"><span><b>${escapeHtml(t('level'))}</b> ${level}</span><span><b>XP</b> ${rawXp}</span></div>
      </article>`;
      continue;
    }
    const stats = cells.map((cell, index) => {
      if (index === 0 || index === titleIndex) return '';
      const content = cell.innerHTML.trim();
      if (!content) return '';
      return `<div class="dish-grid-stat"><span>${escapeHtml(headings[index] || '')}</span><div>${content}</div></div>`;
    }).filter(Boolean).join('');
    output += `<article class="dish-grid-card ${escapeHtml(row.className || '')}"><div class="dish-grid-heading">${image}<strong>${title}</strong></div><div class="dish-grid-stats">${stats}</div></article>`;
  }
  cards.innerHTML = output || `<div class="dish-grid-empty">${escapeHtml(t('noDishesAvailable'))}</div>`;
}

function getCoopGoldXpMin(coop, playerLevel = userData.level) {
  const deadline = Number(coop.goldDeadline || 0);
  return deadline > 0 ? getCoopRewardAtLevel(coop, 4, playerLevel).xp / deadline : 0;
}

function getCoopTeamCoverage(coop) {
  const members = getValidCoopTeamMembers();
  if (!members.length || !coop.requirements?.length) return { all: false, some: false };
  const supported = coop.requirements.filter(req => req.dish && members.some(member => Number(member.level) >= Number(req.dish.level) && Number(member.stoves) > 0));
  return { all: supported.length === coop.requirements.length, some: supported.length > 0 };
}

function setupCoopDiscoveryControls() {
  const filter = document.getElementById('coopTeamEligibleOnly');
  if (filter) {
    filter.checked = localStorage.getItem(COOP_ELIGIBILITY_STORAGE_KEY) === 'true';
    filter.addEventListener('change', () => {
      localStorage.setItem(COOP_ELIGIBILITY_STORAGE_KEY, filter.checked ? 'true' : 'false');
      renderCoopPlanner();
    });
  }
  const sort = document.getElementById('coopSortSelect');
  if (sort) {
    sort.value = localStorage.getItem(COOP_SORT_STORAGE_KEY) || 'number';
    sort.addEventListener('change', () => {
      localStorage.setItem(COOP_SORT_STORAGE_KEY, sort.value);
      renderCoopPlanner();
    });
  }
}

function getPlayerCookableDishCount(coop, playerLevel = userData.level) {
  const requirements = coop.requirements || [];
  const cookable = requirements.filter(req => req.dish && Number(req.dish.level) <= Number(playerLevel)).length;
  return { cookable, total: requirements.length };
}

function isCoopRecommendationInSeason(coop, date = new Date()) {
  // The game's Christmas co-op runs December 1 through 31, not through January 6.
  if (Number(coop.eventCode) === 3) return date.getMonth() === 11;
  // Don't automatically recommend unfamiliar timed events outside their known season.
  if (Number(coop.eventCode) !== 0) return false;
  return true;
}

function isChallengeCoop(coop) {
  if (Number(coop.coopNumber) === 42) return true; // Grill, Fry and Slice!
  const simplify = value => String(value || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const titles = [coop.title, coop.englishTitle].map(simplify);
  return titles.some(title => CHALLENGE_COOP_NAMES.some(name => title.includes(name)));
}

function setupMyDexCoopRecommendationControls() {
  const select = document.getElementById('myDexCoopRecommendSort');
  const challenge = document.getElementById('myDexIncludeChallengeCoops');
  if (select) {
    const saved = localStorage.getItem(MYDEX_COOP_RECOMMEND_SORT_KEY) || 'xp';
    select.value = ['xp', 'gold', 'cash', 'quickest', 'longest'].includes(saved) ? saved : 'xp';
    select.addEventListener('change', () => {
      localStorage.setItem(MYDEX_COOP_RECOMMEND_SORT_KEY, select.value);
      renderMyDexCoopSuggestions();
    });
  }
  if (challenge) {
    challenge.checked = localStorage.getItem(MYDEX_CHALLENGE_COOPS_KEY) === 'true';
    challenge.addEventListener('change', () => {
      localStorage.setItem(MYDEX_CHALLENGE_COOPS_KEY, String(challenge.checked));
      renderMyDexCoopSuggestions();
    });
  }
}

function coopRecommendationMetric(item, mode) {
  if (mode === 'gold') return item.goldReward.gold;
  if (mode === 'cash') return item.goldReward.cash;
  if (mode === 'quickest' || mode === 'longest') return item.coop.goldDeadline;
  return item.goldXpMin;
}

function getRecommendedCoops(date = new Date()) {
  const level = clampNumber(Number(userData.level || 1), 0, 999);
  const mode = document.getElementById('myDexCoopRecommendSort')?.value || 'xp';
  const includeChallenge = Boolean(document.getElementById('myDexIncludeChallengeCoops')?.checked);
  return allCoopRecords.map(coop => ({
    coop,
    coverage: getPlayerCookableDishCount(coop, level),
    goldReward: getCoopRewardAtLevel(coop, 4, level),
    goldXpMin: getCoopGoldXpMin(coop, level)
  })).filter(item => item.coverage.cookable > 0 && item.goldReward.xp > 0
      && isCoopRecommendationInSeason(item.coop, date)
      && (includeChallenge || !isChallengeCoop(item.coop)))
    .sort((a, b) => b.coverage.cookable - a.coverage.cookable
      || (b.coverage.cookable / Math.max(1, b.coverage.total)) - (a.coverage.cookable / Math.max(1, a.coverage.total))
      || (mode === 'quickest' ? coopRecommendationMetric(a, mode) - coopRecommendationMetric(b, mode)
        : coopRecommendationMetric(b, mode) - coopRecommendationMetric(a, mode))
      || a.coop.coopNumber - b.coop.coopNumber).slice(0, 5);
}

function renderMyDexCoopSuggestions() {
  const container = document.getElementById('myDexCoopSuggestions');
  if (!container) return;
  if (!allCoopRecords.length) {
    container.textContent = t('noCoopsAvailable');
    return;
  }
  const xpNeeded = Math.max(0, Number(userData.xpNeeded || 0));
  const recommended = getRecommendedCoops();
  const xpLabel = escapeHtml(t('coopRateEstimateTooltip'));
  container.innerHTML = recommended.length ? recommended.map(({coop, coverage, goldReward, goldXpMin}) => {
    const completions = xpNeeded > 0 ? Math.ceil(xpNeeded / goldReward.xp) : 0;
    return `<article class="coop-suggestion-card">
      <div class="coop-suggestion-heading">${coopIconHtml(coop)}<strong>${escapeHtml(coop.title)}</strong></div>
      <p class="coop-suggestion-number">${escapeHtml(t('coopNumberLabel'))}${number(coop.coopNumber)}</p>
      <p class="coop-suggestion-coverage">${escapeHtml(t('cookableDishes'))}: ${number(coverage.cookable)} / ${number(coverage.total)}</p>
      <p class="coop-suggestion-xp"><strong><img src="xp.png" class="inline-stat-icon" alt="XP">/min: ${decimal(goldXpMin)}</strong>
        <span class="coop-rate-help-wrap"><button class="coop-rate-help" type="button" aria-label="${xpLabel}" title="${xpLabel}" aria-expanded="false">?</button><span class="coop-rate-tooltip" role="tooltip" hidden>${xpLabel}</span></span></p>
      <p class="coop-suggestion-deadline">${escapeHtml(t('goldDeadline'))}: ${escapeHtml(formatDuration(coop.goldDeadline))}</p>
      ${completions ? `<p class="coop-level-count"><strong>${escapeHtml(t('coopCompletionsToLevel'))}: ${number(completions)}×</strong></p>` : ''}
      <button class="plan-button" type="button" data-mydex-coop="${number(coop.coopNumber)}">${escapeHtml(t('planCoop'))}</button>
    </article>`;
  }).join('') : `<p class="hint">${escapeHtml(t('noEligibleCoops'))}</p>`;
  container.querySelectorAll('.coop-rate-help').forEach(button => button.addEventListener('click', () => {
    const tooltip = button.nextElementSibling;
    const opening = tooltip.hidden;
    container.querySelectorAll('.coop-rate-tooltip').forEach(item => {
      item.hidden = true;
      item.previousElementSibling?.setAttribute('aria-expanded', 'false');
    });
    tooltip.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
  }));
  container.querySelectorAll('[data-mydex-coop]').forEach(button => button.addEventListener('click', () => {
    const coopNumber = Number(button.dataset.mydexCoop);
    navigateToScreen('coopPlannerScreen');
    renderCoopPlanPreview(coopNumber);
  }));
}

function setupDishCalculator() {
  const screen = document.getElementById('dishCalculatorScreen');
  if (!screen || screen.dataset.bound === 'true') return;
  screen.dataset.bound = 'true';

  buildDishCalculatorIngredientRows();

  const recalculationIds = [
    'dishCalcCategory', 'dishCalcLevel',
    'dishCalcProfitMode', 'dishCalcProfitValue', 'dishCalcPortionsMode',
    'dishCalcPortionsValue', 'dishCalcPriceMode', 'dishCalcPriceValue',
    'dishCalcXpBonus', 'dishCalcCooktime'
  ];
  recalculationIds.forEach(id => {
    const element = document.getElementById(id);
    if (!element) return;
    element.addEventListener('input', calculateDishCalculator);
    element.addEventListener('change', calculateDishCalculator);
  });

  const nameInput = document.getElementById('dishCalcName');
  nameInput?.addEventListener('input', () => {
    renderDishCalculatorLanguageFields({ preserve: true });
    calculateDishCalculator();
  });

  document.getElementById('dishCalcFancy')?.addEventListener('change', () => {
    renderDishCalculatorLanguageFields({ preserve: true });
    calculateDishCalculator();
  });

  document.getElementById('dishCalcIngredientRows')?.addEventListener('input', handleDishCalculatorIngredientChange);
  document.getElementById('dishCalcIngredientRows')?.addEventListener('change', handleDishCalculatorIngredientChange);
  document.getElementById('dishCalcLangFields')?.addEventListener('input', calculateDishCalculator);
  document.getElementById('dishCalcCooktimeUnit')?.addEventListener('change', handleDishCalculatorCooktimeUnitChange);
  document.getElementById('dishCalcSearch')?.addEventListener('input', renderDishCalculatorCurrentList);
  document.getElementById('dishCalcResetButton')?.addEventListener('click', resetDishCalculator);
  document.getElementById('dishCalcCopyButton')?.addEventListener('click', copyDishCalculatorOutput);
  document.getElementById('dishCalcCurrentBody')?.addEventListener('click', event => {
    const button = event.target.closest('[data-dish-calc-load-id]');
    if (!button) return;
    loadDishIntoCalculator(String(button.getAttribute('data-dish-calc-load-id') || ''));
  });
}

function refreshDishCalculator() {
  if (!document.getElementById('dishCalculatorScreen')) return;
  populateDishCalculatorIngredientOptions();
  renderDishCalculatorLanguageFields({ preserve: true });
  renderDishCalculatorCurrentList();
  calculateDishCalculator();
}

function buildDishCalculatorIngredientRows() {
  const container = document.getElementById('dishCalcIngredientRows');
  if (!container || container.children.length) return;
  container.innerHTML = Array.from({ length: DISH_CALCULATOR_MAX_INGREDIENTS }, (_, index) => `
    <div class="dish-calc-ingredient-row" data-ingredient-slot="${index}">
      <input class="dish-calc-ingredient-search" type="search" autocomplete="off" placeholder="Search ingredient..." aria-label="Search ingredient ${index + 1}">
      <select class="dish-calc-ingredient-select" aria-label="Ingredient ${index + 1}">
        <option value="">— Ingredient ${index + 1} —</option>
      </select>
      <label class="dish-calc-amount-label">
        <span>×</span>
        <input class="dish-calc-ingredient-amount" type="number" min="1" max="99" step="1" value="1" aria-label="Ingredient ${index + 1} amount">
      </label>
    </div>
  `).join('');
}

function populateDishCalculatorIngredientOptions() {
  document.querySelectorAll('.dish-calc-ingredient-row').forEach((row, index) => {
    populateDishCalculatorIngredientSelect(row, index);
  });

  const fancyIngredients = allIngredientRecords.filter(item => item.category === 'fancy');
  const fancySelect = document.getElementById('dishCalcFancy');
  if (fancySelect) {
    const previous = fancySelect.value;
    fancySelect.innerHTML = `<option value="">None</option>` + fancyIngredients.map(item => {
      return `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} (${escapeHtml(item.key)})</option>`;
    }).join('');
    if (fancyIngredients.some(item => item.id === previous)) fancySelect.value = previous;
  }
}

function populateDishCalculatorIngredientSelect(row, index) {
  if (!row) return;
  const select = row.querySelector('.dish-calc-ingredient-select');
  if (!select) return;
  const search = normalizeItemKey(row.querySelector('.dish-calc-ingredient-search')?.value || '');
  const previous = String(select.value || '');
  const regularIngredients = allIngredientRecords.filter(item => item.category !== 'fancy');
  let filtered = regularIngredients.filter(item => {
    if (!search) return true;
    return normalizeItemKey(`${item.name} ${item.key} ${item.id} ${item.level}`).includes(search);
  });
  const selectedItem = regularIngredients.find(item => item.id === previous);
  if (selectedItem && !filtered.some(item => item.id === previous)) filtered = [selectedItem, ...filtered];
  select.innerHTML = `<option value="">— Ingredient ${index + 1} —</option>` + filtered.map(item => {
    const price = item.gold > 0 ? `${item.gold} gold` : `${number(item.cash)} cash`;
    return `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} · Lv ${number(item.level)} · ${escapeHtml(price)}</option>`;
  }).join('');
  if (selectedItem) select.value = previous;
}

function handleDishCalculatorIngredientChange(event) {
  const target = event?.target;
  if (target?.classList?.contains('dish-calc-ingredient-search')) {
    const row = target.closest('.dish-calc-ingredient-row');
    const index = Number(row?.getAttribute('data-ingredient-slot') || 0);
    populateDishCalculatorIngredientSelect(row, index);
    return;
  }
  if (target?.classList?.contains('dish-calc-ingredient-select')) {
    enforceDishCalculatorUniqueIngredients();
    renderDishCalculatorLanguageFields({ preserve: true });
  }
  calculateDishCalculator();
}

function enforceDishCalculatorUniqueIngredients() {
  const selects = Array.from(document.querySelectorAll('.dish-calc-ingredient-select'));
  const seen = new Set();
  selects.forEach(select => {
    const value = String(select.value || '');
    if (!value) return;
    if (seen.has(value)) select.value = '';
    else seen.add(value);
  });
}

function handleDishCalculatorCooktimeUnitChange() {
  const unitSelect = document.getElementById('dishCalcCooktimeUnit');
  const input = document.getElementById('dishCalcCooktime');
  if (!unitSelect || !input) return;
  const nextUnit = unitSelect.value === 'hours' ? 'hours' : 'minutes';
  const currentUnit = dishCalculatorState.cooktimeUnit || 'minutes';
  const currentValue = Math.max(0, Number(input.value || 0));

  let minutes = currentUnit === 'hours' ? currentValue * 60 : currentValue;
  if (!Number.isFinite(minutes)) minutes = 0;
  dishCalculatorState.cooktimeMinutes = minutes;
  dishCalculatorState.cooktimeUnit = nextUnit;

  input.value = nextUnit === 'hours'
    ? formatDishCalculatorInputNumber(minutes / 60, 4)
    : formatDishCalculatorInputNumber(minutes, 2);
  input.step = nextUnit === 'hours' ? '0.01' : '0.5';
  calculateDishCalculator();
}

function getDishCalculatorCooktimeMinutes() {
  const input = document.getElementById('dishCalcCooktime');
  const unit = document.getElementById('dishCalcCooktimeUnit')?.value === 'hours' ? 'hours' : 'minutes';
  const value = Math.max(0.5, Number(input?.value || 0.5));
  const minutes = unit === 'hours' ? value * 60 : value;
  dishCalculatorState.cooktimeUnit = unit;
  dishCalculatorState.cooktimeMinutes = minutes;
  return minutes;
}

function getDishCalculatorSelectedIngredients() {
  const ingredientById = new Map(allIngredientRecords.map(item => [item.id, item]));
  return Array.from(document.querySelectorAll('.dish-calc-ingredient-row')).map(row => {
    const id = String(row.querySelector('.dish-calc-ingredient-select')?.value || '');
    const amount = Math.max(1, Math.floor(Number(row.querySelector('.dish-calc-ingredient-amount')?.value || 1)));
    const ingredient = ingredientById.get(id);
    return ingredient ? { ...ingredient, amount } : null;
  }).filter(Boolean);
}

function getDishCalculatorFancyIngredient() {
  const id = String(document.getElementById('dishCalcFancy')?.value || '');
  return allIngredientRecords.find(item => item.id === id && item.category === 'fancy') || null;
}

function getDishCalculatorExistingLangValues() {
  const values = new Map();
  document.querySelectorAll('.dish-calc-lang-input').forEach(input => {
    values.set(String(input.getAttribute('data-lang-id') || '').toLowerCase(), input.value);
  });
  return values;
}

function buildDishCalculatorLanguageDescriptors(dishKey, selectedIngredients, fancy) {
  const key = String(dishKey || '').toLowerCase();
  if (!key) return [];
  const descriptors = [
    { id: `recipe_${key}`, label: 'Recipe name', kind: 'recipe' },
    { id: `cookstep_${key}1`, label: 'Cook step 1', kind: 'cookstep' },
    { id: `cookstep_${key}2`, label: 'Cook step 2', kind: 'cookstep' }
  ];
  selectedIngredients.forEach(ingredient => {
    descriptors.push({
      id: `preparestep_${key}_${String(ingredient.key || '').toLowerCase()}`,
      label: `Prepare · ${ingredient.name}`,
      kind: 'prepare'
    });
  });
  if (fancy) {
    descriptors.push({
      id: `preparestep_${key}_${String(fancy.key || '').toLowerCase()}`,
      label: `Prepare · Fancy: ${fancy.name}`,
      kind: 'prepare'
    });
  }
  descriptors.push(
    { id: `preparestep_${key}_cookfest`, label: 'Prepare · Cookfest fallback', kind: 'fallback', defaultValue: 'use fast ingredients' },
    { id: `preparestep_${key}_eventspice`, label: 'Prepare · Event Spice fallback', kind: 'fallback', defaultValue: 'spread event spice' }
  );
  return descriptors;
}

function renderDishCalculatorLanguageFields({ preserve = true, fromSource = false } = {}) {
  const container = document.getElementById('dishCalcLangFields');
  if (!container) return;
  const heading = document.getElementById('dishCalcLangHeading');
  const languageCode = getCafeLanguageCode(currentLanguage);
  if (heading) heading.textContent = `Language strings (${languageCode})`;

  const dishName = String(document.getElementById('dishCalcName')?.value || '').trim();
  const dishKey = normalizeDishCalculatorKey(dishName);
  const selectedIngredients = getDishCalculatorSelectedIngredients();
  const fancy = getDishCalculatorFancyIngredient();
  const previousValues = preserve ? getDishCalculatorExistingLangValues() : new Map();
  const descriptors = buildDishCalculatorLanguageDescriptors(dishKey, selectedIngredients, fancy);

  if (!descriptors.length) {
    container.innerHTML = '<div class="dish-calc-lang-empty">Enter a Dish name first. The localization IDs will appear here automatically.</div>';
    return;
  }

  const editingExisting = Boolean(dishCalculatorState.existingDishId);
  container.innerHTML = descriptors.map(descriptor => {
    const idKey = descriptor.id.toLowerCase();
    let value = previousValues.has(idKey) ? previousValues.get(idKey) : '';
    if (fromSource) value = cafeTextById.get(idKey) || '';
    if (!value && !editingExisting && descriptor.defaultValue && languageCode === 'en') value = descriptor.defaultValue;
    return `
      <label class="dish-calc-lang-field ${descriptor.kind === 'prepare' || descriptor.kind === 'fallback' ? 'dish-calc-lang-compact' : ''}">
        <span>${escapeHtml(descriptor.label)}</span>
        <input class="dish-calc-lang-input" data-lang-id="${escapeHtml(descriptor.id)}" type="text" autocomplete="off" value="${escapeHtml(value)}" placeholder="${escapeHtml(descriptor.id)}">
        <small>${escapeHtml(descriptor.id)}</small>
      </label>
    `;
  }).join('');
}

function getDishCalculatorLanguageStrings() {
  return Array.from(document.querySelectorAll('.dish-calc-lang-input')).map(input => ({
    id: String(input.getAttribute('data-lang-id') || ''),
    value: String(input.value || '').trim()
  })).filter(item => item.id);
}

function enforceDishCalculatorMinimumLevel(selectedIngredients) {
  const input = document.getElementById('dishCalcLevel');
  if (!input) return 0;
  const minimumLevel = selectedIngredients.reduce((max, ingredient) => Math.max(max, Number(ingredient.level || 0)), 0);

  // Keep typing free-form. Deleting "18" to type "50" must not make the
  // intermediate "5" snap back to 18. Ingredient level is validation only.
  input.min = '0';
  const rawValue = String(input.value ?? '').trim();
  const parsedLevel = Number(rawValue);
  const level = Number.isFinite(parsedLevel) ? Math.max(0, Math.floor(parsedLevel)) : 0;
  const isBelowMinimum = rawValue !== '' && level < minimumLevel;

  const hint = document.getElementById('dishCalcLevelHint');
  if (hint) {
    hint.textContent = isBelowMinimum
      ? `Minimum dish level: ${minimumLevel}`
      : `Minimum from ingredients: ${minimumLevel}`;
  }
  input.setAttribute('aria-invalid', isBelowMinimum ? 'true' : 'false');
  return level;
}

function calculateDishCalculatorXp(level, cooktimeMinutes, multiplier) {
  const rawXpPerMin = 1.7 + (level * 0.045);
  const longTimePenalty = cooktimeMinutes * 0.001 * 0.7;
  const spreadsheetBaseXpPerMin = rawXpPerMin - longTimePenalty;
  // The old sheet could become negative on very long dishes.  Christmas Roast
  // already demonstrates the intended practical floor: 1 XP/min. Apply the
  // floor BEFORE the bonus so bonus multipliers stay positive and intuitive.
  const baseXpPerMin = Math.max(DISH_CALCULATOR_MIN_XP_PER_MIN, spreadsheetBaseXpPerMin);
  const safeMultiplier = Math.max(0.01, Number(multiplier || 1));
  const exactXp = baseXpPerMin * cooktimeMinutes * safeMultiplier;
  return {
    rawXpPerMin,
    longTimePenalty,
    spreadsheetBaseXpPerMin,
    baseXpPerMin,
    multiplier: safeMultiplier,
    exactXp,
    xp: Math.max(1, Math.round(exactXp))
  };
}

function inferDishCalculatorPeerXpBoost(record) {
  if (!record || Number(record.duration || 0) <= 0 || Number(record.xp || 0) <= 0) return 1;
  const baseline = calculateDishCalculatorXp(Number(record.level || 0), Number(record.duration || 0), 1);
  const baselineXp = Math.max(1, Number(baseline.xp || 1));
  const actualXp = Number(record.xp || 0);

  // Integer XP creates fake-looking boosts on tiny recipes. Ignore differences
  // small enough to be normal rounding/noise.
  const roundingTolerance = Math.max(2, Math.round(baselineXp * 0.025));
  if (actualXp - baselineXp <= roundingTolerance) return 1;

  const impliedBoost = baseline.exactXp > 0 ? actualXp / baseline.exactXp : 1;
  if (!Number.isFinite(impliedBoost) || impliedBoost <= 1) return 1;

  // Some legacy/special regular dishes have extreme hand-authored XP (2×–10×).
  // Those are special-case rewards, not useful baselines for an ordinary new
  // recipe. Only moderate boosts are allowed to influence the suggestion.
  if (impliedBoost > 1.75) return 1;
  return impliedBoost;
}

function suggestDishCalculatorXpBoost(similarDishes) {
  const peers = Array.isArray(similarDishes) ? similarDishes.filter(Boolean) : [];
  if (!peers.length) return { boost: 1, peerBoosts: [], boostedPeers: [] };

  const peerBoosts = peers.map(record => ({
    record,
    boost: inferDishCalculatorPeerXpBoost(record)
  }));
  const boostedPeers = peerBoosts.filter(item => item.boost > 1.0001);

  // Include normal 1.00× peers in the mean. Example: one 1.50× peer among four
  // normal peers suggests 1.10× instead of blindly copying 1.50×.
  const meanBoost = peerBoosts.reduce((sum, item) => sum + item.boost, 0) / peerBoosts.length;
  const boost = boostedPeers.length ? Math.max(1, Math.round(meanBoost * 100) / 100) : 1;
  return { boost, peerBoosts, boostedPeers };
}

function findDishCalculatorSimilarDishes(level, duration, categoryId, excludeDishId = null) {
  if (!allDishRecords.length || duration <= 0) return [];
  return allDishRecords
    .filter(record => String(record.dishId) !== String(excludeDishId || ''))
    .filter(record => record.dishType === 'Regular' && record.duration > 0 && record.servings > 0)
    .map(record => {
      const durationDistance = Math.abs(Math.log((record.duration + 1) / (duration + 1)));
      const levelDistance = Math.abs(Number(record.level || 0) - level) / 20;
      const categoryPenalty = String(record.categoryId) === String(categoryId) ? 0 : 0.35;
      return { record, score: durationDistance * 4 + levelDistance + categoryPenalty };
    })
    .sort((a, b) => a.score - b.score || a.record.level - b.record.level)
    .slice(0, 5)
    .map(item => item.record);
}

function estimateDishCalculatorPortions(level, duration, categoryId, excludeDishId = null) {
  const similar = findDishCalculatorSimilarDishes(level, duration, categoryId, excludeDishId);
  if (!similar.length) return { portions: 100, similar: [], scaledPortions: [100] };
  const scaled = similar.map(record => {
    const durationRatio = duration / Math.max(0.5, record.duration);
    // Light scaling keeps the estimate near actual comparable dishes without
    // making cooktime the only thing that controls portions.
    return record.servings * Math.pow(durationRatio, 0.55);
  }).sort((a, b) => a - b);
  const middle = Math.floor(scaled.length / 2);
  const median = scaled.length % 2 ? scaled[middle] : (scaled[middle - 1] + scaled[middle]) / 2;
  return { portions: Math.max(1, Math.round(median)), similar, scaledPortions: scaled };
}

function getDishCalculatorNicePortionStep(portions) {
  const value = Math.max(1, Number(portions || 1));
  if (value < 250) return 5;
  if (value < 1000) return 10;
  if (value < 2500) return 25;
  if (value < 5000) return 50;
  return 100;
}

function addDishCalculatorPortionCandidates(set, value, step) {
  const numeric = Math.max(1, Number(value || 1));
  set.add(Math.max(1, Math.round(numeric)));
  const nice = Math.max(1, Math.round(numeric / step) * step);
  for (let offset = -3; offset <= 3; offset += 1) {
    const candidate = nice + offset * step;
    if (candidate > 0) set.add(candidate);
  }
}

function chooseDishCalculatorAutomaticPrice(targetRevenue, portions) {
  const safePortions = Math.max(1, Math.round(Number(portions || 1)));
  if (targetRevenue <= 0) return 1;
  const exact = targetRevenue / safePortions;
  const candidates = new Set([
    Math.max(1, Math.floor(exact)),
    Math.max(1, Math.ceil(exact)),
    Math.max(1, Math.round(exact))
  ]);
  return Array.from(candidates).sort((a, b) => {
    const aError = Math.abs(a * safePortions - targetRevenue);
    const bError = Math.abs(b * safePortions - targetRevenue);
    if (aError !== bError) return aError - bError;
    const aUnder = a * safePortions < targetRevenue ? 1 : 0;
    const bUnder = b * safePortions < targetRevenue ? 1 : 0;
    return aUnder - bUnder || a - b;
  })[0] || 1;
}

function solveDishCalculatorEconomy({
  targetRevenue,
  portionsMode,
  customPortions,
  priceMode,
  customPrice,
  similarEstimate
}) {
  const anchor = Math.max(1, Math.round(Number(similarEstimate?.portions || 100)));
  const scaledPortions = Array.isArray(similarEstimate?.scaledPortions) && similarEstimate.scaledPortions.length
    ? similarEstimate.scaledPortions
    : [anchor];
  const fixedPortions = Math.max(1, Math.round(Number(customPortions || anchor)));
  const fixedPrice = Math.max(1, Math.round(Number(customPrice || 1)));

  if (portionsMode === 'custom' && priceMode === 'custom') {
    return {
      portions: fixedPortions,
      pricePerPortion: fixedPrice,
      strategy: 'Both portions and price are custom; profit is informational only.'
    };
  }

  if (portionsMode === 'custom') {
    const pricePerPortion = chooseDishCalculatorAutomaticPrice(targetRevenue, fixedPortions);
    return {
      portions: fixedPortions,
      pricePerPortion,
      strategy: `Automatic price balanced against the profit target with ${fixedPortions} custom portions.`
    };
  }

  const step = getDishCalculatorNicePortionStep(anchor);
  const basePortionCandidates = new Set();
  addDishCalculatorPortionCandidates(basePortionCandidates, anchor, step);
  scaledPortions.forEach(value => addDishCalculatorPortionCandidates(basePortionCandidates, value, step));

  const priceCandidates = new Set();
  if (priceMode === 'custom') {
    priceCandidates.add(fixedPrice);
  } else {
    const similarPrices = (similarEstimate?.similar || [])
      .map(record => Math.max(1, Math.round(Number(record.incomePerServing || 1))))
      .filter(Number.isFinite);
    similarPrices.forEach(price => priceCandidates.add(price));
    const exactAtAnchor = targetRevenue > 0 ? targetRevenue / anchor : 1;
    const maxSimilarPrice = similarPrices.length ? Math.max(...similarPrices) : 1;
    const maxPrice = Math.min(999, Math.max(8, maxSimilarPrice + 4, Math.ceil(exactAtAnchor * 2) + 2));
    for (let price = 1; price <= maxPrice; price += 1) priceCandidates.add(price);
  }

  const candidates = [];
  priceCandidates.forEach(price => {
    const safePrice = Math.max(1, Math.round(Number(price || 1)));
    const portionCandidates = new Set(basePortionCandidates);
    if (targetRevenue > 0) addDishCalculatorPortionCandidates(portionCandidates, targetRevenue / safePrice, step);
    portionCandidates.forEach(portions => {
      const safePortions = Math.max(1, Math.round(Number(portions || 1)));
      const revenue = safePortions * safePrice;
      const targetBase = Math.max(1, targetRevenue || revenue || 1);
      const revenueErrorRatio = Math.abs(revenue - targetRevenue) / targetBase;
      // If revenue is already within ~2.5% of the target, prioritize a natural
      // portion count close to comparable dishes rather than chasing decimals.
      const profitPenalty = Math.max(0, revenueErrorRatio - 0.025) * 20;
      const portionDeviation = Math.abs(Math.log(safePortions / anchor));
      const nicePenalty = safePortions % step === 0 ? 0 : 0.035;
      const underTargetPenalty = revenue < targetRevenue && revenueErrorRatio > 0.025 ? 0.03 : 0;
      const score = profitPenalty + portionDeviation * 0.55 + nicePenalty + underTargetPenalty;
      candidates.push({ portions: safePortions, pricePerPortion: safePrice, revenue, score, revenueErrorRatio });
    });
  });

  candidates.sort((a, b) => {
    if (a.score !== b.score) return a.score - b.score;
    if (a.revenueErrorRatio !== b.revenueErrorRatio) return a.revenueErrorRatio - b.revenueErrorRatio;
    const aPortionDistance = Math.abs(a.portions - anchor);
    const bPortionDistance = Math.abs(b.portions - anchor);
    return aPortionDistance - bPortionDistance || a.pricePerPortion - b.pricePerPortion;
  });

  const best = candidates[0] || { portions: anchor, pricePerPortion: fixedPrice };
  return {
    portions: best.portions,
    pricePerPortion: best.pricePerPortion,
    strategy: priceMode === 'custom'
      ? `Portions auto-balanced around similar dishes for the profit target at ${fixedPrice} cash per portion.`
      : 'Portions and price auto-balanced together using similar dishes as a soft target.'
  };
}

function calculateDishCalculator() {
  const screen = document.getElementById('dishCalculatorScreen');
  if (!screen) return;

  const selectedIngredients = getDishCalculatorSelectedIngredients();
  const fancy = getDishCalculatorFancyIngredient();
  const level = enforceDishCalculatorMinimumLevel(selectedIngredients);
  const duration = getDishCalculatorCooktimeMinutes();
  const categoryId = String(document.getElementById('dishCalcCategory')?.value || '1');
  const xpBonus = Math.max(0.01, Number(document.getElementById('dishCalcXpBonus')?.value || 1));

  const cashCost = selectedIngredients.reduce((sum, ingredient) => sum + Number(ingredient.cash || 0) * ingredient.amount, 0);
  const goldCost = selectedIngredients.reduce((sum, ingredient) => sum + Number(ingredient.gold || 0) * ingredient.amount, 0);
  const costLabel = document.getElementById('dishCalcIngredientCost');
  if (costLabel) {
    costLabel.textContent = `Ingredient cost: ${number(cashCost)} cash${goldCost ? ` + ${number(goldCost)} gold` : ''}`;
  }

  const profitMode = document.getElementById('dishCalcProfitMode')?.value === 'amount' ? 'amount' : 'percent';
  const profitValueInput = document.getElementById('dishCalcProfitValue');
  const profitValue = Math.max(0, Number(profitValueInput?.value || 0));
  const profitUnit = document.getElementById('dishCalcProfitUnit');
  if (profitUnit) profitUnit.textContent = profitMode === 'percent' ? '%' : 'cash';
  if (profitValueInput) profitValueInput.step = profitMode === 'percent' ? '0.1' : '1';
  const targetProfit = profitMode === 'percent' ? cashCost * (profitValue / 100) : profitValue;
  const targetRevenue = cashCost + targetProfit;

  const portionsMode = document.getElementById('dishCalcPortionsMode')?.value === 'custom' ? 'custom' : 'similar';
  const portionsInput = document.getElementById('dishCalcPortionsValue');
  const customPortions = Math.max(1, Math.round(Number(portionsInput?.value || 1)));
  const similarEstimate = estimateDishCalculatorPortions(level, duration, categoryId, dishCalculatorState.existingDishId);
  dishCalculatorState.similarDishes = similarEstimate.similar;

  const priceMode = document.getElementById('dishCalcPriceMode')?.value === 'custom' ? 'custom' : 'automatic';
  const priceInput = document.getElementById('dishCalcPriceValue');
  const customPrice = Math.max(1, Math.round(Number(priceInput?.value || 1)));
  const economy = solveDishCalculatorEconomy({
    targetRevenue,
    portionsMode,
    customPortions,
    priceMode,
    customPrice,
    similarEstimate
  });
  const portions = economy.portions;
  const pricePerPortion = economy.pricePerPortion;

  if (portionsInput) {
    portionsInput.disabled = portionsMode === 'similar';
    if (portionsMode === 'similar') portionsInput.value = String(portions);
  }
  if (priceInput) {
    priceInput.disabled = priceMode === 'automatic';
    if (priceMode === 'automatic') priceInput.value = String(pricePerPortion);
  }

  const similarHint = document.getElementById('dishCalcSimilarHint');
  if (similarHint) {
    similarHint.textContent = portionsMode === 'similar' && similarEstimate.similar.length
      ? `Based on: ${similarEstimate.similar.map(record => record.dishName).join(', ')}`
      : '';
  }
  const economyHint = document.getElementById('dishCalcEconomyHint');
  if (economyHint) economyHint.textContent = economy.strategy;

  const xpBoostSuggestion = suggestDishCalculatorXpBoost(similarEstimate.similar);
  const xpBoostHint = document.getElementById('dishCalcXpBoostHint');
  if (xpBoostHint) {
    xpBoostHint.textContent = `Suggested boost: ${Number(xpBoostSuggestion.boost || 1).toFixed(2)}×`;
    xpBoostHint.title = xpBoostSuggestion.boostedPeers.length
      ? `Boosted comparable dishes: ${xpBoostSuggestion.boostedPeers.map(item => `${item.record.dishName} (${formatDishCalculatorInputNumber(item.boost, 2)}×)`).join(', ')}`
      : 'No meaningful XP boosts detected among the comparable dishes.';
  }

  const revenue = portions * pricePerPortion;
  const actualProfit = revenue - cashCost;
  const actualProfitPercent = cashCost > 0 ? (actualProfit / cashCost) * 100 : 0;
  const xpResult = calculateDishCalculatorXp(level, duration, xpBonus);
  const requirements = buildDishCalculatorRequirements(selectedIngredients, fancy);
  const dishName = String(document.getElementById('dishCalcName')?.value || '').trim();
  const dishKey = normalizeDishCalculatorKey(dishName);
  const languageStrings = getDishCalculatorLanguageStrings();

  renderDishCalculatorResultCards({
    level, duration, cashCost, goldCost, portions, pricePerPortion, revenue,
    actualProfit, actualProfitPercent, xpResult, requirements
  });

  const output = buildDishCalculatorCopyBlock({
    dishName, dishKey, categoryId, level, duration, selectedIngredients, fancy,
    cashCost, goldCost, profitMode, profitValue, targetProfit, targetRevenue,
    portionsMode, portions, priceMode, pricePerPortion, revenue, actualProfit,
    actualProfitPercent, xpResult, requirements, similar: similarEstimate.similar,
    xpBoostSuggestion,
    economyStrategy: economy.strategy,
    languageStrings, languageCode: getCafeLanguageCode(currentLanguage)
  });
  const outputElement = document.getElementById('dishCalcOutput');
  if (outputElement) outputElement.value = output;
}

function buildDishCalculatorRequirements(ingredients, fancy) {
  const parts = ingredients.map(ingredient => `${ingredient.id}+${ingredient.amount}`);
  if (fancy) parts.push(`${fancy.id}+1`);
  return parts.join('#');
}

function renderDishCalculatorResultCards(result) {
  const container = document.getElementById('dishCalcResultCards');
  if (!container) return;
  const floorWasUsed = result.xpResult.spreadsheetBaseXpPerMin < DISH_CALCULATOR_MIN_XP_PER_MIN;
  const cards = [
    ['XP', number(result.xpResult.xp), `${decimal(result.xpResult.baseXpPerMin)} base XP/min × ${formatDishCalculatorInputNumber(result.xpResult.multiplier, 3)}×${floorWasUsed ? ' · long-time floor active' : ''}`],
    ['Level', number(result.level), `Minimum ingredient level enforced`],
    ['Cooktime', formatDuration(result.duration), `${formatDishCalculatorInputNumber(result.duration, 2)} minutes`],
    ['Ingredient cost', `${number(result.cashCost)} cash${result.goldCost ? ` + ${number(result.goldCost)} gold` : ''}`, 'Fancy ingredient excluded from normal profit cost'],
    ['Portions', number(result.portions), 'Final servings'],
    ['Price / portion', number(result.pricePerPortion), 'Cash per serving'],
    ['Revenue', number(result.revenue), 'Cash'],
    ['Actual profit', `${number(result.actualProfit)} (${formatDishCalculatorInputNumber(result.actualProfitPercent, 2)}%)`, 'After integer portion price'],
    ['Requirements', result.requirements || '—', 'CafeItems requirement string']
  ];
  container.innerHTML = cards.map(([title, value, note]) => `
    <article class="dish-calc-result-card">
      <span>${escapeHtml(title)}</span>
      <strong>${escapeHtml(value)}</strong>
      <small>${escapeHtml(note)}</small>
    </article>
  `).join('');
}

function buildDishCalculatorCopyBlock(data) {
  const action = dishCalculatorState.existingDishId
    ? `UPDATE EXISTING DISH (ID ${dishCalculatorState.existingDishId})`
    : 'NEW DISH';
  const categoryName = CATEGORY_NAMES.en[String(data.categoryId)] || String(data.categoryId);
  const ingredientLines = data.selectedIngredients.length
    ? data.selectedIngredients.map(item => `- ${item.name} [${item.id}] x${item.amount} (Lv ${item.level}, ${item.cash} cash${item.gold ? `, ${item.gold} gold` : ''})`).join('\n')
    : '- None selected';
  const fancyLine = data.fancy ? `${data.fancy.name} [${data.fancy.id}] x1` : 'None';
  const similarLine = data.similar.length ? data.similar.map(record => `${record.dishName} (Lv ${record.level}, ${formatDuration(record.duration)}, ${record.servings} portions)`).join('; ') : 'None';
  const idAttribute = dishCalculatorState.existingDishId ? ` id="${dishCalculatorState.existingDishId}"` : ' id="NEW_ID"';
  const xmlName = data.dishKey || 'DishKey';
  const suggestedXml = `<wod${idAttribute} n="Basic" g="Dish" t="${escapeXmlAttribute(xmlName)}" events="0" xp="${data.xpResult.xp}" incomePerServing="${data.pricePerPortion}" servings="${data.portions}" duration="${formatDishCalculatorInputNumber(data.duration, 4)}" level="${data.level}" dishcategory="${data.categoryId}" requirements="${escapeXmlAttribute(data.requirements)}" />`;
  const languageLines = (data.languageStrings || []).filter(item => item.value).map(item => `<text id="${escapeXmlAttribute(item.id)}" name="${escapeXmlAttribute(item.value)}" />`);
  const languageSummary = (data.languageStrings || []).map(item => `- ${item.id}: ${item.value || '(blank)'}`).join('\n') || '- None';

  return `DISH CALCULATOR DATA\nAction: ${action}\nDish name: ${data.dishName || `Basic_Dish_${xmlName}`}\nInternal key: ${xmlName}\nCategory: ${categoryName} (${data.categoryId})\nLevel: ${data.level}\n\nIngredients:\n${ingredientLines}\nFancy: ${fancyLine}\nRequirements: ${data.requirements || '(none)'}\n\nCooktime: ${formatDishCalculatorInputNumber(data.duration, 4)} minutes (${formatDuration(data.duration)})\nXP bonus: ${formatDishCalculatorInputNumber(data.xpResult.multiplier, 3)}x\nSuggested boost: ${Number(data.xpBoostSuggestion?.boost || 1).toFixed(2)}x\nBase XP/min after long-time floor: ${formatDishCalculatorInputNumber(data.xpResult.baseXpPerMin, 6)}\nCalculated XP: ${data.xpResult.xp}\n\nIngredient cost: ${data.cashCost} cash${data.goldCost ? ` + ${data.goldCost} gold` : ''}\nProfit target: ${data.profitMode === 'percent' ? `${formatDishCalculatorInputNumber(data.profitValue, 3)}%` : `${formatDishCalculatorInputNumber(data.profitValue, 2)} cash`}\nTarget profit amount: ${formatDishCalculatorInputNumber(data.targetProfit, 2)} cash\nPortions mode: ${data.portionsMode}\nPortions: ${data.portions}\nPrice per portion mode: ${data.priceMode}\nPrice per portion: ${data.pricePerPortion}\nRevenue: ${data.revenue} cash\nActual profit: ${data.actualProfit} cash (${formatDishCalculatorInputNumber(data.actualProfitPercent, 3)}%)\nEconomy balance: ${data.economyStrategy || 'Custom values'}\nSimilar dishes used: ${similarLine}\n\nLANG STRINGS (${data.languageCode || 'en'}):\n${languageSummary}\n\nSuggested CafeItems XML:\n${suggestedXml}\n\nSuggested language XML entries:\n${languageLines.length ? languageLines.join('\n') : '(no non-blank language strings)'}\n`;
}

function normalizeDishCalculatorKey(value) {
  return String(value || '').trim().replace(/^Basic_Dish_/i, '').replace(/\s+/g, '');
}

function escapeXmlAttribute(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatDishCalculatorInputNumber(value, decimals = 3) {
  const numberValue = Number(value || 0);
  if (!Number.isFinite(numberValue)) return '0';
  return Number(numberValue.toFixed(decimals)).toString();
}

function renderDishCalculatorCurrentList() {
  const body = document.getElementById('dishCalcCurrentBody');
  if (!body) return;
  const query = normalizeItemKey(document.getElementById('dishCalcSearch')?.value || '');
  const ingredientById = new Map(allIngredientRecords.map(item => [item.id, item]));
  const records = allDishRecords.filter(record => {
    if (!query) return true;
    const requirementNames = (record.requirementItems || []).map(item => ingredientById.get(item.id)?.name || '').join(' ');
    const haystack = normalizeItemKey(`${record.dishName} ${record.dishKey} ${record.dishId} ${record.requirements} ${requirementNames}`);
    return haystack.includes(query);
  });

  if (!records.length) {
    body.innerHTML = emptyRow(8, 'No dishes match this search.');
    return;
  }

  body.innerHTML = records.map(record => `
    <tr class="${categoryClass(record.categoryId)}">
      <td>${imageHtml(record)}</td>
      <td class="dish-name dish-calc-dish-cell">
        <strong>${dishNameWithClassicBadgeHtml(record)}</strong>
        <small>${escapeHtml(`Basic_Dish_${record.dishKey}`)} · ID ${escapeHtml(record.dishId)}</small>
      </td>
      <td><button type="button" class="plan-button dish-calc-load-button" data-dish-calc-load-id="${escapeHtml(record.dishId)}">Load</button></td>
      <td><strong>Lv ${number(record.level)}</strong><br><small>${number(record.xp)} XP</small></td>
      <td>${escapeHtml(record.durationText)}</td>
      <td><strong>${number(record.servings)} portions</strong><br><small>${number(record.incomePerServing)} each</small></td>
      <td><strong>Cost ${number(record.ingredientCost)}</strong><br><small>Revenue ${number(record.revenue)} · Profit ${number(record.profit)} (${record.ingredientCost > 0 ? formatDishCalculatorInputNumber((record.profit / record.ingredientCost) * 100, 1) : '0'}%)</small></td>
      <td class="requirements-cell">${recipeIngredientIconsHtml(record)}</td>
    </tr>
  `).join('');
}

function loadDishIntoCalculator(dishId) {
  const record = allDishRecords.find(item => String(item.dishId) === String(dishId));
  if (!record) return;
  const ingredientById = new Map(allIngredientRecords.map(item => [item.id, item]));
  const requirementItems = (record.requirementItems || []).map(item => ({ ...item, ingredient: ingredientById.get(item.id) })).filter(item => item.ingredient);
  const regular = requirementItems.filter(item => item.ingredient.category !== 'fancy').slice(0, DISH_CALCULATOR_MAX_INGREDIENTS);
  const fancy = requirementItems.find(item => item.ingredient.category === 'fancy')?.ingredient || null;

  dishCalculatorState.existingDishId = String(record.dishId);
  document.getElementById('dishCalcName').value = `Basic_Dish_${record.dishKey}`;
  document.getElementById('dishCalcCategory').value = String(record.categoryId || '1');
  document.getElementById('dishCalcLevel').value = String(record.level);
  document.getElementById('dishCalcProfitMode').value = 'percent';
  document.getElementById('dishCalcProfitValue').value = record.ingredientCost > 0
    ? formatDishCalculatorInputNumber((record.profit / record.ingredientCost) * 100, 6)
    : '0';
  document.getElementById('dishCalcPortionsMode').value = 'custom';
  document.getElementById('dishCalcPortionsValue').value = String(record.servings);
  document.getElementById('dishCalcPriceMode').value = 'custom';
  document.getElementById('dishCalcPriceValue').value = String(record.incomePerServing);

  dishCalculatorState.cooktimeUnit = 'minutes';
  dishCalculatorState.cooktimeMinutes = record.duration;
  document.getElementById('dishCalcCooktimeUnit').value = 'minutes';
  document.getElementById('dishCalcCooktime').value = formatDishCalculatorInputNumber(record.duration, 4);
  document.getElementById('dishCalcCooktime').step = '0.5';

  const baseXp = calculateDishCalculatorXp(record.level, record.duration, 1).exactXp;
  const inferredMultiplier = baseXp > 0 ? record.xp / baseXp : 1;
  document.getElementById('dishCalcXpBonus').value = formatDishCalculatorInputNumber(Math.max(0.01, inferredMultiplier), 4);

  const rows = Array.from(document.querySelectorAll('.dish-calc-ingredient-row'));
  rows.forEach((row, index) => {
    const item = regular[index];
    const searchInput = row.querySelector('.dish-calc-ingredient-search');
    if (searchInput) searchInput.value = '';
    populateDishCalculatorIngredientSelect(row, index);
    row.querySelector('.dish-calc-ingredient-select').value = item?.ingredient.id || '';
    row.querySelector('.dish-calc-ingredient-amount').value = String(item?.amount || 1);
  });
  document.getElementById('dishCalcFancy').value = fancy?.id || '';
  renderDishCalculatorLanguageFields({ preserve: false, fromSource: true });

  const notice = document.getElementById('dishCalcExistingNotice');
  if (notice) {
    notice.classList.remove('hidden');
    notice.textContent = `Editing current dish ID ${record.dishId}: ${record.dishName}. The copied block will mark this as an update.`;
  }

  calculateDishCalculator();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetDishCalculator() {
  dishCalculatorState.existingDishId = null;
  dishCalculatorState.cooktimeUnit = 'minutes';
  dishCalculatorState.cooktimeMinutes = 60;
  document.getElementById('dishCalcName').value = '';
  document.getElementById('dishCalcCategory').value = '1';
  document.getElementById('dishCalcLevel').value = '1';
  document.getElementById('dishCalcFancy').value = '';
  document.getElementById('dishCalcProfitMode').value = 'percent';
  document.getElementById('dishCalcProfitValue').value = '30';
  document.getElementById('dishCalcPortionsMode').value = 'similar';
  document.getElementById('dishCalcPortionsValue').value = '100';
  document.getElementById('dishCalcPriceMode').value = 'automatic';
  document.getElementById('dishCalcPriceValue').value = '1';
  document.getElementById('dishCalcXpBonus').value = '1.00';
  document.getElementById('dishCalcCooktimeUnit').value = 'minutes';
  document.getElementById('dishCalcCooktime').value = '60';
  document.getElementById('dishCalcCooktime').step = '0.5';
  document.querySelectorAll('.dish-calc-ingredient-row').forEach((row, index) => {
    const searchInput = row.querySelector('.dish-calc-ingredient-search');
    if (searchInput) searchInput.value = '';
    populateDishCalculatorIngredientSelect(row, index);
    row.querySelector('.dish-calc-ingredient-select').value = '';
    row.querySelector('.dish-calc-ingredient-amount').value = '1';
  });
  renderDishCalculatorLanguageFields({ preserve: false, fromSource: false });
  const notice = document.getElementById('dishCalcExistingNotice');
  if (notice) notice.classList.add('hidden');
  calculateDishCalculator();
}

async function copyDishCalculatorOutput() {
  const output = document.getElementById('dishCalcOutput')?.value || '';
  const status = document.getElementById('dishCalcCopyStatus');
  try {
    await navigator.clipboard.writeText(output);
    if (status) status.textContent = 'Copied!';
  } catch (error) {
    const textarea = document.getElementById('dishCalcOutput');
    if (textarea) {
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
    }
    if (status) status.textContent = 'Copied!';
  }
  window.setTimeout(() => {
    if (status) status.textContent = '';
  }, 1800);
}

function parseDishRequirementItems(requirements) {
  if (!requirements) return [];
  return String(requirements).split('#').map(part => {
    const [id, amount] = String(part || '').split('+');
    return { id: String(id || ''), amount: Math.max(0, Number(amount || 0)) };
  }).filter(item => item.id && item.amount > 0);
}

async function fetchText(path) {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load ${path} — HTTP ${response.status}`);
  return await response.text();
}

async function fetchFirstWorkingText(paths) {
  const errors = [];
  for (const path of paths) {
    try {
      return await fetchText(path);
    } catch (error) {
      errors.push(path);
    }
  }
  throw new Error('Could not load file. Tried: ' + errors.join(', '));
}

async function fetchFirstWorkingLanguageFile(paths) {
  const errors = [];
  for (const path of paths) {
    try {
      const text = await fetchText(path);
      return { path, text };
    } catch (error) {
      errors.push(path);
    }
  }
  throw new Error('Could not load any language file. Tried: ' + errors.join(', '));
}

function parseLooseXml(text, label) {
  const cleaned = String(text || '').replace(/^\uFEFF/, '').replace(/<\?xml[^>]*\?>/g, '').trim();
  const wrapped = `<root>\n${cleaned}\n</root>`;
  const xml = new DOMParser().parseFromString(wrapped, 'application/xml');
  throwIfParserError(xml, label);
  return xml;
}

function parseNormalOrLooseXml(text, label) {
  const cleaned = String(text || '').replace(/^\uFEFF/, '').trim();
  let xml = new DOMParser().parseFromString(cleaned, 'application/xml');
  if (!xml.getElementsByTagName('parsererror')[0]) return xml;

  xml = new DOMParser().parseFromString(`<root>\n${cleaned}\n</root>`, 'application/xml');
  throwIfParserError(xml, label);
  return xml;
}

function throwIfParserError(xml, label) {
  const parserError = xml.getElementsByTagName('parsererror')[0];
  if (parserError) throw new Error(`XML parser error in ${label}: ${parserError.textContent}`);
}

function buildRecipeNameMap(textNodes) {
  const map = {};
  textNodes.forEach(node => {
    const id = getAttr(node, 'id');
    const name = getAttr(node, 'name');
    if (!id || !name) return;
    const lowerId = id.toLowerCase();
    if (!lowerId.startsWith('recipe_')) return;
    map[lowerId.replace(/^recipe_/, '')] = decodeEntities(name);
  });
  return map;
}

function buildCoopTextMap(textNodes) {
  const map = {};
  textNodes.forEach(node => {
    const id = getAttr(node, 'id');
    const name = getAttr(node, 'name');
    if (!id || !name) return;

    let match = id.match(/^coop_title_(\d+)$/i);
    if (match) {
      map[match[1]] = map[match[1]] || {};
      map[match[1]].title = decodeEntities(name);
      return;
    }

    match = id.match(/^coop_desc_short_(\d+)$/i);
    if (match) {
      map[match[1]] = map[match[1]] || {};
      map[match[1]].shortDescription = decodeEntities(name);
      return;
    }

    match = id.match(/^coop_desc_long_(\d+)$/i);
    if (match) {
      map[match[1]] = map[match[1]] || {};
      map[match[1]].longDescription = decodeEntities(name);
    }
  });
  return map;
}

function buildIngredientNameMap(textNodes) {
  const map = {};
  textNodes.forEach(node => {
    const id = getAttr(node, 'id');
    const name = getAttr(node, 'name');
    if (!id || !name) return;
    const lowerId = id.toLowerCase();
    if (!lowerId.startsWith('ingredient_')) return;
    map[lowerId.replace(/^ingredient_/, '')] = decodeEntities(name);
  });
  return map;
}

function parseCoopRequirements(requirements, dishById) {
  if (!requirements) return [];
  return requirements.split('#').map(part => {
    const [dishId, amount] = part.split('+');
    const dish = dishById.get(String(dishId));
    return {
      dishId: String(dishId || ''),
      amount: Number(amount || 0),
      dish,
      dishName: dish ? dish.dishName : `Dish ${dishId}`
    };
  }).filter(req => req.dishId && Number.isFinite(req.amount) && req.amount > 0);
}

function calculateRequirementCost(requirements, costById) {
  if (!requirements) return 0;
  return requirements.split('#').reduce((total, part) => {
    const pieces = part.split('+');
    const itemId = pieces[0];
    const quantity = Number(pieces[1] || 0);
    const itemCost = Number(costById[itemId] || 0);
    return total + itemCost * quantity;
  }, 0);
}

function formatRequirements(requirements, ingredientNameById) {
  if (!requirements) return '';
  return requirements.split('#').map(part => {
    const pieces = part.split('+');
    const itemId = pieces[0];
    const quantity = Number(pieces[1] || 0);
    const ingredientName = ingredientNameById[itemId] || `Unknown Item ${itemId}`;
    return `${ingredientName} x${quantity}`;
  }).join(', ');
}

function normalizeItemKey(value) {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function getRequirementItemIds(requirements) {
  if (!requirements) return [];
  return String(requirements).split('#')
    .map(part => String(part || '').split('+')[0])
    .filter(Boolean);
}

function hasSpecialIngredient(requirements, ingredientKeyById) {
  const specialKeys = SPECIAL_INGREDIENT_KEYS.map(normalizeItemKey);
  return getRequirementItemIds(requirements).some(itemId => {
    const ingredientKey = ingredientKeyById[String(itemId)] || '';
    return specialKeys.includes(normalizeItemKey(ingredientKey));
  });
}

function getDishType(dishKey, requirements, ingredientKeyById, events = 0) {
  const key = normalizeItemKey(dishKey);
  if (Number(events) > 0) return 'Holiday';
  if (SPECIAL_DISH_KEYS.some(item => normalizeItemKey(item) === key)) return 'Special';
  if (hasSpecialIngredient(requirements, ingredientKeyById)) return 'Special';
  return 'Regular';
}

function dishTypeLabel(type) {
  if (type === 'Special') return t('special');
  if (type === 'Holiday') return t('holiday');
  return t('regular');
}

function getHolidayType(recordOrKey) {
  if (typeof recordOrKey === 'object' && recordOrKey) {
    return HOLIDAY_EVENT_TYPES[Number(recordOrKey.events)] || null;
  }
  const record = allDishRecords.find(item => normalizeItemKey(item.dishKey) === normalizeItemKey(recordOrKey));
  return record ? (HOLIDAY_EVENT_TYPES[Number(record.events)] || null) : null;
}


function isClassicDish(record) {
  return Boolean(record && OG_DISH_IDS.has(String(record.dishId)));
}

function classicDishBadgeHtml(record) {
  if (!isClassicDish(record)) return '';
  const label = escapeHtml(t('classicDishTooltip'));
  return `<button type="button" class="classic-dish-badge" data-classic-dish-badge aria-label="${label}" aria-expanded="false">?</button>`;
}

function dishNameWithClassicBadgeHtml(record) {
  // Keep titles free of decorations: the classic badge lives inside the image frame.
  return escapeHtml(record.dishName);
}

function setupClassicDishTooltip() {
  const tooltip = document.createElement('div');
  tooltip.id = 'classicDishTooltip';
  tooltip.className = 'classic-dish-tooltip hidden';
  tooltip.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltip);
  let activeBadge = null;
  let pinned = false;

  const close = () => {
    if (activeBadge) activeBadge.setAttribute('aria-expanded', 'false');
    activeBadge = null;
    pinned = false;
    tooltip.classList.add('hidden');
  };
  const show = (badge, lock = false) => {
    if (activeBadge && activeBadge !== badge) activeBadge.setAttribute('aria-expanded', 'false');
    activeBadge = badge;
    pinned = lock;
    tooltip.textContent = t('classicDishTooltip');
    tooltip.classList.remove('hidden');
    badge.setAttribute('aria-expanded', 'true');
    const rect = badge.getBoundingClientRect();
    const bubble = tooltip.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - bubble.width - 8, rect.left + rect.width / 2 - bubble.width / 2));
    const above = rect.top - bubble.height - 10;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${above >= 8 ? above : Math.min(window.innerHeight - bubble.height - 8, rect.bottom + 10)}px`;
  };

  document.addEventListener('pointerover', event => {
    const badge = event.target.closest?.('[data-classic-dish-badge]');
    if (badge && !pinned) show(badge);
  });
  document.addEventListener('pointerout', event => {
    const badge = event.target.closest?.('[data-classic-dish-badge]');
    if (badge && activeBadge === badge && !pinned && !badge.contains(event.relatedTarget)) close();
  });
  document.addEventListener('focusin', event => {
    const badge = event.target.closest?.('[data-classic-dish-badge]');
    if (badge && !pinned) show(badge);
  });
  document.addEventListener('focusout', event => {
    if (activeBadge && event.target === activeBadge && !pinned) close();
  });
  document.addEventListener('click', event => {
    const badge = event.target.closest?.('[data-classic-dish-badge]');
    if (!badge) { if (pinned) close(); return; }
    if (activeBadge === badge && pinned) close();
    else show(badge, true);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && activeBadge) close();
  });
  window.addEventListener('scroll', () => { if (activeBadge) close(); }, true);
  window.addEventListener('resize', () => { if (activeBadge) close(); });
}

function fullDishNameHtml(record) {
  const baseName = dishNameWithClassicBadgeHtml(record);
  const tag = fullDishTypeTag(record);
  return tag ? `${baseName} <span class="dish-type-tag">(${escapeHtml(tag)})</span>` : baseName;
}

function fullDishTypeTag(record) {
  if (record?.dishType === 'Special') return t('fullTagSpecial');
  const eventType = getHolidayType(record);
  if (eventType === 'Christmas') return t('fullTagChristmas');
  if (eventType === 'Easter') return t('fullTagEaster');
  if (eventType === 'Halloween') return t('fullTagHalloween');
  if (record?.dishType === 'Holiday') return t('holiday');
  if (getBaseDuration(record) > VERY_LONG_DISH_MINUTES) return t('fullTagOver48h');
  return '';
}

function shouldIncludeHolidayDish(recordOrKey, mode) {
  if (mode === 'Include') return true;
  if (mode === 'Exclude') return false;
  return isHolidayDishActive(recordOrKey, new Date());
}

function isHolidayDishActive(recordOrKey, date) {
  const eventType = getHolidayType(recordOrKey);
  const current = stripTime(date);
  const year = current.getFullYear();
  const month = current.getMonth() + 1;
  const day = current.getDate();

  if (eventType === 'Christmas') return month === 12 || (month === 1 && day <= 6);
  if (eventType === 'Halloween') return month === 10 || (month === 11 && day <= 2);
  if (eventType === 'Easter') {
    const easter = calculateEasterDate(year);
    return current >= addDays(easter, -14) && current <= addDays(easter, 7);
  }
  return false;
}

function calculateEasterDate(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return stripTime(new Date(year, month - 1, day));
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return stripTime(result);
}

function formatDuration(totalMinutes) {
  const minutesNumber = Number(totalMinutes || 0);
  if (minutesNumber === 0.5) return currentLanguage === 'pt' ? '30 s' : '30 sec';
  const roundedMinutes = Math.round(minutesNumber);
  if (roundedMinutes <= 0) return '0 min';
  const hours = Math.floor(roundedMinutes / 60);
  const minutes = roundedMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} h`;
  return `${hours} h ${minutes} min`;
}

function prettyName(key) {
  return String(key || '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ').trim();
}

function categoryClass(categoryId) {
  const classes = {
    '0': 'category-dessert',
    '1': 'category-main',
    '2': 'category-soup',
    '3': 'category-salad',
    '4': 'category-vegetarian',
    '5': 'category-snack'
  };
  return classes[String(categoryId)] || '';
}

function getAttr(node, name) {
  return node.getAttribute(name) || '';
}

function decodeEntities(text) {
  const textarea = document.createElement('textarea');
  textarea.innerHTML = String(text || '');
  return textarea.value;
}

function number(value) {
  return Number(value || 0).toLocaleString(currentLanguage === 'pt' ? 'pt-BR' : 'en-US');
}

function decimal(value) {
  return Number(value || 0).toLocaleString(currentLanguage === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function toFiniteNumber(value, fallback = 0) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : fallback;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function emptyRow(colspan, text) {
  return `
    <tr>
      <td colspan="${colspan}">
        <div class="empty">${escapeHtml(text)}</div>
      </td>
    </tr>
  `;
}

function setStatus(message, type) {
  const status = document.getElementById('loadStatus');
  if (!status) return;
  const isError = type === 'bad';
  status.textContent = isError ? message : '';
  status.className = isError ? 'home-load-status home-load-error' : 'home-load-status hidden';
  const details = document.getElementById('dataSummary');
  if (details) {
    if (isError) details.classList.remove('hidden');
    else { details.classList.add('hidden'); details.textContent = ''; }
  }
}

function sanitizeFilename(name) {
  return String(name || 'chef')
    .trim()
    .replace(/[^a-z0-9_-]+/gi, '_')
    .replace(/^_+|_+$/g, '') || 'chef';
}

function normalizeSearch(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}


// Café Quiz: three independent modes and locally stored records; no server requests.
let cafeQuiz = null;
let cafeQuizTimer = null;
const CAFE_QUIZ_MAX_HALF_HEARTS = 10;
const CAFE_QUIZ_SECONDS = { dish: 20, recipe: 60 };
const CAFE_QUIZ_ROUND_MS = 5 * 60 * 1000;
const CAFE_QUIZ_TARGET = 100;
const CAFE_QUIZ_MODES = [
  { id: 'timed', icon: '⏱️', titleKey: 'quizModeTimed', descKey: 'quizModeTimedDesc', levels: ['easy','normal','hard','challenge'] },
  { id: 'hundred', icon: '🏅', titleKey: 'quizModeHundred', descKey: 'quizModeHundredDesc', levels: ['easy','normal','hard','challenge'] },
  { id: 'endless', icon: '♾️', titleKey: 'quizModeEndless', descKey: 'quizModeEndlessDesc', levels: ['normal','hard','challenge','impossible'] }
];
const CAFE_QUIZ_DIFFICULTIES = {
  easy: { icon: '1314', nameKey: 'quizDifficultyEasy', helpKey: 'quizRulesEasy', hearts: 10 },
  normal: { icon: '1311', nameKey: 'quizDifficultyNormal', helpKey: 'quizRulesNormal', hearts: 10 },
  hard: { icon: '1402', nameKey: 'quizDifficultyHard', helpKey: 'quizRulesHard', hearts: 10 },
  challenge: { icon: '1340', nameKey: 'quizDifficultyChallenge', helpKey: 'quizRulesChallenge', hearts: 2 },
  impossible: { icon: '1450', nameKey: 'quizDifficultyImpossible', helpKey: 'quizRulesImpossible', hearts: 2 }
};

function quizModeRecordKey(mode, difficulty) { return `${mode}:${difficulty}`; }
function quizLoadRecords() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CAFE_QUIZ_RECORDS_KEY) || '{}');
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}
function quizRecordValue(mode, difficulty) {
  const value = Number(quizLoadRecords()[quizModeRecordKey(mode,difficulty)]);
  return Number.isFinite(value) && value > 0 ? value : null;
}
function quizSaveRecord() {
  if (!cafeQuiz) return;
  if (cafeQuiz.mode === 'hundred' && !cafeQuiz.completed) return;
  const key = quizModeRecordKey(cafeQuiz.mode, cafeQuiz.difficulty);
  const value = cafeQuiz.mode === 'hundred' ? cafeQuiz.finishedMs : cafeQuiz.score;
  if (!Number.isFinite(value) || value < 0) return;
  const records = quizLoadRecords();
  const old = Number(records[key]);
  if (!Object.hasOwn(records,key) || !Number.isFinite(old) ||
      (cafeQuiz.mode === 'hundred' ? value < old : value > old)) {
    records[key] = value;
    try { localStorage.setItem(CAFE_QUIZ_RECORDS_KEY, JSON.stringify(records)); } catch { /* storage unavailable */ }
  }
}
function quizFormatClock(ms, tenths = false) {
  const safe = Math.max(0, ms);
  const seconds = Math.floor(safe / 1000);
  const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,'0')}`;
  return tenths ? `${clock}.${Math.floor(safe % 1000 / 100)}` : clock;
}
function quizLocalizedBest(mode, difficulty) {
  const value = quizRecordValue(mode, difficulty);
  if (value === null) return '—';
  return mode === 'hundred' ? quizFormatClock(value, true) : String(value);
}
function quizHeading() {
  if (!cafeQuiz) return '';
  return `${t(CAFE_QUIZ_MODES.find(m => m.id === cafeQuiz.mode)?.titleKey || 'quizModeEndless')} · ${t(CAFE_QUIZ_DIFFICULTIES[cafeQuiz.difficulty].nameKey)}`;
}
function renderCafeQuizModes() {
  const list = document.getElementById('quizModeList');
  if (!list) return;
  list.innerHTML = CAFE_QUIZ_MODES.map(mode => `<section class="quiz-mode-card" aria-label="${escapeHtml(t(mode.titleKey))}">
    <div class="quiz-mode-heading"><h3>${mode.icon} ${escapeHtml(t(mode.titleKey))}</h3><p>${escapeHtml(t(mode.descKey))}</p></div>
    <div class="quiz-difficulty-list">${mode.levels.map(level => {
      const diff = CAFE_QUIZ_DIFFICULTIES[level];
      const name = t(diff.nameKey);
      const description = t(diff.helpKey);
      const best = quizLocalizedBest(mode.id, level);
      return `<div class="quiz-difficulty-row">
        <button type="button" class="quiz-difficulty-start" data-quiz-start-mode="${mode.id}" data-quiz-start-level="${level}" aria-label="${escapeHtml(t(mode.titleKey))} · ${escapeHtml(name)}">
          <img src="./ingredients/${diff.icon}.png" alt="" loading="lazy"><span>${escapeHtml(name)}</span><small>${escapeHtml(t('quizBest'))}: ${escapeHtml(best)}</small></button>
        <button type="button" class="quiz-difficulty-help" data-quiz-help="${mode.id}:${level}" aria-label="${escapeHtml(name)} · ${escapeHtml(t('quizRulesHelp'))}" aria-expanded="false" aria-controls="quizHelp-${mode.id}-${level}">?</button>
        <div id="quizHelp-${mode.id}-${level}" class="quiz-difficulty-help-text hidden" role="status">${escapeHtml(description)}</div>
      </div>`;
    }).join('')}</div></section>`).join('');
}

function quizRandomSample(items, count) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function quizDishIngredientIds(dish) {
  return [...new Set((dish.requirementItems || []).map(item => String(item.id)))]
    .filter(id => ingredientRecordById.has(id));
}

function quizEligibleDishes(mode) {
  const known = allDishRecords.filter(dish => {
    const items = (dish.requirementItems || []).map(item => String(item.id));
    return items.length && items.every(id => ingredientRecordById.has(id));
  });
  if (mode === 'dish') return known.filter(dish => {
    const ids = quizDishIngredientIds(dish);
    const signature = ids.slice().sort().join(',');
    return known.filter(other => {
      if (other === dish) return false;
      const otherIds = quizDishIngredientIds(other);
      return otherIds.some(id => ids.includes(id)) && otherIds.slice().sort().join(',') !== signature;
    }).length >= 4;
  });
  const regularPool = allIngredientRecords.filter(ingredient => ingredient.category !== 'fancy').map(ingredient => ingredient.id);
  const fancyPool = allIngredientRecords.filter(ingredient => ingredient.category === 'fancy').map(ingredient => ingredient.id);
  return known.filter(dish => {
    const ids = quizDishIngredientIds(dish);
    const regularCount = ids.filter(id => regularPool.includes(id)).length;
    const fancyCount = ids.filter(id => fancyPool.includes(id)).length;
    return regularCount <= 8 && fancyCount === 1 && regularPool.length >= 8 && fancyPool.length >= 2;
  });
}

function quizChooseDish(pool) {
  if (!pool.length) return null;
  const available = pool.filter(d => !cafeQuiz.usedDishes.has(String(d.dishId)));
  if (!available.length) {
    cafeQuiz.usedDishes.clear();
    return quizRandomSample(pool, 1)[0];
  }
  return quizRandomSample(available, 1)[0];
}

function quizMakeQuestion() {
  const preferred = cafeQuiz.mode === 'hundred' ? (cafeQuiz.questionCount % 2 === 0 ? 'dish' : 'recipe') : (Math.random() < .5 ? 'dish' : 'recipe');
  const pool = quizEligibleDishes(preferred);
  const mode = pool.length ? preferred : preferred === 'dish' ? 'recipe' : 'dish';
  const finalPool = pool.length ? pool : quizEligibleDishes(mode);
  const dish = quizChooseDish(finalPool);
  if (!dish) return null;
  cafeQuiz.usedDishes.add(String(dish.dishId));
  const ids = quizDishIngredientIds(dish);
  if (mode === 'dish') {
    const correctSignature = ids.slice().sort().join(',');
    const distractors = quizRandomSample(allDishRecords.filter(other => {
      if (other === dish) return false;
      const otherIds = quizDishIngredientIds(other);
      return otherIds.some(id => ids.includes(id)) && otherIds.slice().sort().join(',') !== correctSignature;
    }), 4);
    // Respect the requirements order from CafeItems.xml; only move Fancy to the end.
    const orderedIds = ids.filter(id => ingredientRecordById.get(id)?.category !== 'fancy')
      .concat(ids.filter(id => ingredientRecordById.get(id)?.category === 'fancy'));
    return { mode, dish, ingredientIds: orderedIds,
      options: quizRandomSample([dish, ...distractors], 5), selected: null };
  }
  const fancyIds = new Set(allIngredientRecords.filter(item => item.category === 'fancy').map(item => item.id));
  const regularCorrect = ids.filter(id => !fancyIds.has(id));
  const fancyCorrect = ids.filter(id => fancyIds.has(id));
  const regularOthers = allIngredientRecords.filter(item => item.category !== 'fancy' && !ids.includes(item.id)).map(item => item.id);
  const fancyOthers = allIngredientRecords.filter(item => item.category === 'fancy' && !ids.includes(item.id)).map(item => item.id);
  const regularOptions = quizRandomSample([...regularCorrect, ...quizRandomSample(regularOthers, 8 - regularCorrect.length)], 8);
  const fancyOptions = quizRandomSample([...fancyCorrect, ...quizRandomSample(fancyOthers, 2 - fancyCorrect.length)], 2);
  return { mode, dish, ingredientIds: ids, regularOptions, fancyOptions, selected: new Set() };
}

function setupCafeQuiz() {
  document.getElementById('quizModeList')?.addEventListener('click', event => {
    const start = event.target.closest('button[data-quiz-start-mode]');
    if (start) { startCafeQuiz(start.dataset.quizStartMode, start.dataset.quizStartLevel); return; }
    const help = event.target.closest('button[data-quiz-help]');
    if (!help) return;
    const wasExpanded = help.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.quiz-difficulty-help[aria-expanded="true"]').forEach(button => {
      button.setAttribute('aria-expanded','false');
      document.getElementById(button.getAttribute('aria-controls'))?.classList.add('hidden');
    });
    if (!wasExpanded) {
      help.setAttribute('aria-expanded','true');
      document.getElementById(help.getAttribute('aria-controls'))?.classList.remove('hidden');
    }
  });
  document.getElementById('quizRestartButton')?.addEventListener('click', () => {
    if (cafeQuiz) startCafeQuiz(cafeQuiz.mode, cafeQuiz.difficulty);
  });
  document.getElementById('quizModesButton')?.addEventListener('click', renderCafeQuizLanding);
  document.getElementById('quizEndButton')?.addEventListener('click', () => {
    if (cafeQuiz && !cafeQuiz.finished) finishCafeQuiz('quit');
  });
  document.getElementById('quizNextButton')?.addEventListener('click', () => {
    if (!cafeQuiz || cafeQuiz.finished || !cafeQuiz.answered) return;
    if (updateCafeQuizTimer()) return;
    if (cafeQuiz.halfHearts <= 0) finishCafeQuiz('lives');
    else {
      nextCafeQuizQuestion();
      if (window.innerWidth <= 620) document.getElementById('quizPlaying')?.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  });
  document.getElementById('quizQuestionContent')?.addEventListener('click', event => {
    if (!cafeQuiz || cafeQuiz.finished || cafeQuiz.answered) return;
    const choice = event.target.closest('button[data-quiz-choice]');
    if (!choice || choice.disabled) return;
    if (updateCafeQuizTimer()) return;
    const id = choice.getAttribute('data-quiz-choice');
    if (cafeQuiz.question.mode === 'dish') submitCafeQuizAnswer(id);
    else selectCafeQuizIngredient(id, choice);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateCafeQuizTimer();
  });
  window.addEventListener('focus', updateCafeQuizTimer);
}

// Recipe choices are committed on tap: reveal each correct/wrong ring immediately.
// Automatically finish after the required regular picks and one Fancy pick.
// Each card can be picked only once, so players cannot farm points by toggling.
function selectCafeQuizIngredient(id, choice) {
  const question = cafeQuiz?.question;
  if (!question || question.mode !== 'recipe' || cafeQuiz.answered || question.selected.has(id)) return;
  const fancy = ingredientRecordById.get(id)?.category === 'fancy';
  const selectedIds = [...question.selected];
  const regularTarget = question.ingredientIds.filter(itemId => ingredientRecordById.get(itemId)?.category !== 'fancy').length;
  const alreadyRegular = selectedIds.filter(itemId => ingredientRecordById.get(itemId)?.category !== 'fancy').length;
  const alreadyFancy = selectedIds.length - alreadyRegular;
  if ((fancy && alreadyFancy >= 1) || (!fancy && alreadyRegular >= regularTarget)) return;

  question.selected.add(id);
  const correct = question.ingredientIds.includes(id);
  choice.classList.add(correct ? 'quiz-answer-correct' : 'quiz-answer-wrong');
  choice.setAttribute('aria-pressed', 'true');
  const ingredientName = ingredientRecordById.get(id)?.name || id;
  choice.setAttribute('aria-label', `${ingredientName} — ${t(correct ? 'quizRecipeCorrect' : 'quizWrong')}`);
  choice.disabled = true;
  // One incorrect tap ends Challenge/Impossible immediately. The penalty is
  // applied once to the question, with points for prior correct selections.
  if (!correct && ['challenge','impossible'].includes(cafeQuiz.difficulty)) {
    submitCafeQuizAnswer(null, false, true);
    return;
  }
  const newRegular = alreadyRegular + (fancy ? 0 : 1);
  const newFancy = alreadyFancy + (fancy ? 1 : 0);
  if (newRegular === regularTarget && newFancy === 1) submitCafeQuizAnswer();
}

function renderCafeQuizLanding() {
  clearInterval(cafeQuizTimer);
  if (cafeQuiz) cafeQuiz.finished = true;
  document.getElementById('quizIntro')?.classList.remove('hidden');
  document.getElementById('quizPlaying')?.classList.add('hidden');
  document.getElementById('quizGameOver')?.classList.add('hidden');
  document.getElementById('quizScoreboard')?.classList.add('hidden');
  renderCafeQuizModes();
}

function startCafeQuiz(mode = 'endless', difficulty = 'normal') {
  const config = CAFE_QUIZ_MODES.find(item => item.id === mode);
  if (!config?.levels.includes(difficulty) || !allDishRecords.length || !allIngredientRecords.length) return;
  clearInterval(cafeQuizTimer);
  const now = Date.now();
  cafeQuiz = { mode, difficulty, startedAt: now, finished: false, completed: false,
    finishedMs: 0, score: 0, correctStreak: 0, halfHearts: CAFE_QUIZ_DIFFICULTIES[difficulty].hearts,
    questionCount: 0, question: null, answered: false, deadline: 0, questionSeconds: 0,
    usedDishes: new Set() };
  document.getElementById('quizIntro').classList.add('hidden');
  document.getElementById('quizGameOver').classList.add('hidden');
  document.getElementById('quizPlaying').classList.remove('hidden');
  document.getElementById('quizScoreboard').classList.remove('hidden');
  document.getElementById('quizRunLabel').textContent = quizHeading();
  updateCafeQuizScoreboard();
  nextCafeQuizQuestion();
}

function nextCafeQuizQuestion() {
  if (!cafeQuiz || cafeQuiz.finished) return;
  clearInterval(cafeQuizTimer);
  if (updateCafeQuizTimer()) return;
  const question = quizMakeQuestion();
  if (!question) { finishCafeQuiz('noquestions'); return; }
  cafeQuiz.question = question;
  cafeQuiz.questionCount += 1;
  cafeQuiz.answered = false;
  cafeQuiz.questionSeconds = CAFE_QUIZ_SECONDS[question.mode] * (cafeQuiz.difficulty === 'impossible' ? .5 : 1);
  cafeQuiz.deadline = Date.now() + cafeQuiz.questionSeconds * 1000;
  document.getElementById('quizQuestionNumber').textContent = t('quizQuestion').replace('{0}', String(cafeQuiz.questionCount));
  document.getElementById('quizQuestionTitle').textContent = t(question.mode === 'dish' ? 'quizWhatsDish' : 'quizWhatsRecipe');
  document.getElementById('quizPrompt').textContent = t(question.mode === 'dish' ? 'quizDishPrompt' : 'quizRecipePrompt');
  document.getElementById('quizFeedback').classList.add('hidden');
  document.getElementById('quizNextButton').classList.add('hidden');
  renderCafeQuizQuestion();
  updateCafeQuizScoreboard();
  updateCafeQuizTimer();
  if (!cafeQuiz.finished) cafeQuizTimer = window.setInterval(updateCafeQuizTimer, 200);
}

function quizIngredientCardHtml(id, selectable = false, fancy = false) {
  const ingredient = ingredientRecordById.get(String(id));
  const safeId = escapeHtml(String(id));
  const name = escapeHtml(ingredient?.name || `Ingredient ${id}`);
  const cls = fancy || ingredient?.category === 'fancy' ? ' quiz-ingredient-fancy' : '';
  const choiceAttr = selectable ? `data-quiz-choice="${safeId}" aria-pressed="false"` : 'data-ingredient-icon aria-expanded="false"';
  return `<button type="button" class="quiz-ingredient${cls}${selectable ? ' quiz-ingredient-choice' : ''}" ${choiceAttr} data-ingredient-name="${name}" aria-label="${name}" title="${name}"><img src="./ingredients/${safeId}.png" class="ingredient-icon-image" alt="" loading="lazy" decoding="async"><span class="ingredient-icon-fallback" hidden>${name}</span></button>`;
}

function renderCafeQuizQuestion() {
  const question = cafeQuiz?.question;
  if (!question) return;
  const container = document.getElementById('quizQuestionContent');
  if (question.mode === 'dish') {
    container.innerHTML = `<div class="quiz-ingredient-grid quiz-clue-grid">${question.ingredientIds.map(id => quizIngredientCardHtml(id)).join('')}</div>
      <div class="quiz-dish-options">${question.options.map(record => `<button type="button" class="quiz-dish-option" data-quiz-choice="${escapeHtml(String(record.dishId))}" title="${escapeHtml(record.dishName)}"><img class="quiz-dish-option-art" src="${escapeHtml(record.imageUrl)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'"><span class="quiz-dish-option-name">${escapeHtml(record.dishName)}</span></button>`).join('')}</div>`;
  } else {
    container.innerHTML = `<div class="quiz-dish-image"><img src="${escapeHtml(question.dish.imageUrl)}" alt="${escapeHtml(question.dish.dishName)}" onerror="this.style.display='none'"><strong>${escapeHtml(question.dish.dishName)}</strong></div>
      ${cafeQuiz.difficulty === 'impossible' ? '' : `<p class="quiz-option-label">${escapeHtml(t('quizRegularIngredients').replace('{0}', String(question.ingredientIds.filter(id => ingredientRecordById.get(id)?.category !== 'fancy').length)))}</p>`}
      <div class="quiz-ingredient-grid">${question.regularOptions.map(id => quizIngredientCardHtml(id, true)).join('')}</div>
      <p class="quiz-option-label">${escapeHtml(t('quizFancyIngredients'))}</p>
      <div class="quiz-ingredient-grid">${question.fancyOptions.map(id => quizIngredientCardHtml(id, true, true)).join('')}</div>`;
    // Preserve committed choices if the interface language changes mid-question.
    const correct = new Set(question.ingredientIds);
    container.querySelectorAll('.quiz-ingredient-choice').forEach(button => {
      const id = button.dataset.quizChoice;
      if (!question.selected.has(id)) return;
      const isCorrect = correct.has(id);
      button.classList.add(isCorrect ? 'quiz-answer-correct' : 'quiz-answer-wrong');
      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', `${ingredientRecordById.get(id)?.name || id} — ${t(isCorrect ? 'quizRecipeCorrect' : 'quizWrong')}`);
      button.disabled = true;
    });
  }
}

function updateCafeQuizScoreboard() {
  const score = cafeQuiz?.score || 0;
  const difficulty = cafeQuiz?.difficulty || 'normal';
  const maxHearts = CAFE_QUIZ_DIFFICULTIES[difficulty].hearts;
  const halfHearts = cafeQuiz?.halfHearts ?? maxHearts;
  document.getElementById('quizScore').textContent = String(score);
  document.getElementById('quizBest').textContent = cafeQuiz
    ? quizLocalizedBest(cafeQuiz.mode, cafeQuiz.difficulty) : '—';
  const streak = document.getElementById('quizStreakWrap');
  streak?.classList.toggle('hidden', difficulty !== 'normal');
  document.getElementById('quizStreak').textContent = `${cafeQuiz?.correctStreak || 0}/3`;
  const hearts = document.getElementById('quizHearts');
  if (hearts) {
    hearts.setAttribute('aria-label', `${t('quizLives')}: ${halfHearts / 2}/${maxHearts / 2}`);
    const healedIndices = cafeQuiz?.healedHeartIndices || new Set();
    hearts.innerHTML = Array.from({length: maxHearts / 2}, (_, i) => {
      const halves = Math.min(2, Math.max(0, halfHearts - i * 2));
      const symbol = halves === 2 ? '❤️' : halves === 1 ? '💔' : '🖤';
      const healEffect = halves === 2 && healedIndices.has(i)
        ? '<span class="quiz-heart-heal" aria-hidden="true">💚</span>' : '';
      return `<span class="quiz-heart" aria-hidden="true">${symbol}${healEffect}</span>`;
    }).join('');
    if (cafeQuiz) cafeQuiz.healedHeartIndices = null;
  }
}

function updateCafeQuizTimer() {
  if (!cafeQuiz || cafeQuiz.finished) return false;
  const now = Date.now();
  const elapsed = now - cafeQuiz.startedAt;
  const timed = cafeQuiz.mode === 'timed';
  const remainingRound = Math.max(0, CAFE_QUIZ_ROUND_MS - elapsed);
  const clock = document.getElementById('quizRunClock');
  if (clock) {
    if (timed) clock.textContent = `⏱️ ${quizFormatClock(Math.ceil(remainingRound / 1000) * 1000)}`;
    else if (cafeQuiz.mode === 'hundred') clock.textContent = `🏅 ${quizFormatClock(elapsed)} · ${cafeQuiz.score}/${CAFE_QUIZ_TARGET}`;
    else clock.textContent = '♾️';
    clock.classList.toggle('quiz-clock-low', timed && remainingRound <= 30000);
  }
  if (timed && remainingRound <= 0) {
    finishCafeQuiz('time');
    return true;
  }
  if (!cafeQuiz.question || cafeQuiz.answered) return false;
  const seconds = cafeQuiz.questionSeconds;
  const remainingMs = Math.max(0, cafeQuiz.deadline - now);
  const bar = document.getElementById('quizTimerFill');
  const track = bar?.parentElement;
  if (bar) bar.style.width = `${remainingMs / (seconds * 1000) * 100}%`;
  if (track) {
    track.setAttribute('aria-valuenow', String(Math.ceil(remainingMs / (seconds * 1000) * 100)));
    track.classList.toggle('quiz-time-low', remainingMs <= 5000);
  }
  document.getElementById('quizTimerText').textContent = `${Math.ceil(remainingMs / 1000)}s`;
  if (remainingMs <= 0) {
    submitCafeQuizAnswer(null, true);
    return true;
  }
  return false;
}

function submitCafeQuizAnswer(chosenId = null, expired = false, wrongTap = false) {
  if (!cafeQuiz || cafeQuiz.finished || cafeQuiz.answered || !cafeQuiz.question) return;
  if (cafeQuiz.mode === 'timed' && Date.now() - cafeQuiz.startedAt >= CAFE_QUIZ_ROUND_MS) {
    finishCafeQuiz('time');
    return;
  }
  if (!expired && Date.now() >= cafeQuiz.deadline) expired = true;
  const question = cafeQuiz.question;
  let result = 'incorrect';
  let earnedPoints = 0;
  let mistakes = 1;
  if (!expired) {
    if (question.mode === 'dish') {
      if (chosenId === String(question.dish.dishId)) {
        result = 'correct'; earnedPoints = 1; mistakes = 0;
      }
    } else {
      const correct = new Set(question.ingredientIds);
      const selected = question.selected;
      earnedPoints = [...selected].filter(id => correct.has(id)).length;
      const missedCount = [...correct].filter(id => !selected.has(id)).length;
      const wrongCount = [...selected].filter(id => !correct.has(id)).length;
      // A swapped ingredient counts as one error (not both a miss and a wrong).
      mistakes = Math.max(missedCount, wrongCount);
      if (wrongTap) mistakes = Math.max(1, wrongCount);
      result = mistakes === 0 ? 'correct' : mistakes === 1 ? 'almost' : 'incorrect';
    }
  }
  cafeQuiz.answered = true;
  cafeQuiz.score += earnedPoints;
  const difficulty = cafeQuiz.difficulty;
  if (result === 'correct') {
    if (difficulty === 'easy') {
      quizHealHearts(2);
    } else if (difficulty === 'normal') {
      cafeQuiz.correctStreak += 1;
      if (cafeQuiz.correctStreak >= 3) {
        quizHealHearts(2);
        cafeQuiz.correctStreak = 0;
      }
    }
  } else {
    cafeQuiz.correctStreak = 0;
    const loss = difficulty === 'easy'
      ? Math.max(1, Math.min(10, mistakes))
      : difficulty === 'normal' ? (result === 'almost' ? 1 : 2)
      : difficulty === 'hard' ? 2 : CAFE_QUIZ_DIFFICULTIES[difficulty].hearts;
    cafeQuiz.halfHearts = Math.max(0, cafeQuiz.halfHearts - loss);
  }
  // In one-life modes, a mistake always wins over the score threshold.
  if (cafeQuiz.halfHearts <= 0 && ['challenge','impossible'].includes(difficulty)) {
    finishCafeQuiz('lives');
    return;
  }
  // The 100-point timer stops immediately when enough points are earned.
  if (cafeQuiz.mode === 'hundred' && cafeQuiz.score >= CAFE_QUIZ_TARGET) {
    cafeQuiz.completed = true;
    finishCafeQuiz('target');
    return;
  }
  // Pause the per-question clock, but keep the round clock running.
  document.querySelectorAll('#quizQuestionContent button').forEach(button => button.disabled = true);
  if (question.mode === 'dish') {
    document.querySelectorAll('.quiz-dish-option').forEach(button => {
      if (button.dataset.quizChoice === String(question.dish.dishId)) button.classList.add('quiz-answer-correct');
      else if (!expired && button.dataset.quizChoice === chosenId) button.classList.add('quiz-answer-wrong');
    });
  } else {
    const correct = new Set(question.ingredientIds);
    document.querySelectorAll('.quiz-ingredient-choice').forEach(button => {
      const id = button.dataset.quizChoice;
      const isCorrect = correct.has(id);
      const wasSelected = question.selected.has(id);
      button.classList.toggle('quiz-answer-correct', isCorrect && wasSelected);
      button.classList.toggle('quiz-answer-missed', isCorrect && !wasSelected);
      button.classList.toggle('quiz-answer-wrong', !isCorrect && wasSelected);
    });
  }
  const feedback = document.getElementById('quizFeedback');
  const label = expired ? t('quizTimeUp') : t(result === 'correct'
    ? 'quizRecipeCorrect' : result === 'almost' ? 'quizAlmost' : 'quizWrong');
  const pointsLabel = `${t('quizScore')}: +${earnedPoints}`;
  const answerDetails = question.mode === 'dish'
    ? t('quizCorrectAnswer').replace('{0}', question.dish.dishName)
    : t('quizCorrectIngredients').replace('{0}', question.ingredientIds
        .map(id => ingredientRecordById.get(id)?.name || id).join(', '));
  feedback.setAttribute('aria-label', `${label} ${pointsLabel} ${answerDetails}`);
  feedback.innerHTML = `<span class="quiz-feedback-result">${escapeHtml(label)}</span>
    <strong class="quiz-feedback-points">${escapeHtml(pointsLabel)}</strong>`;
  feedback.dataset.result = expired ? 'incorrect' : result;
  feedback.classList.remove('hidden');
  const next = document.getElementById('quizNextButton');
  next.textContent = t(cafeQuiz.halfHearts <= 0 ? 'quizShowResults' : 'quizNext');
  next.classList.remove('hidden');
  updateCafeQuizScoreboard();
}

function quizHealHearts(amount) {
  if (!cafeQuiz) return;
  const old = cafeQuiz.halfHearts;
  cafeQuiz.halfHearts = Math.min(CAFE_QUIZ_DIFFICULTIES[cafeQuiz.difficulty].hearts, old + amount);
  cafeQuiz.healedHeartIndices = new Set(Array.from({length: 5}, (_, i) => i)
    .filter(i => old < (i + 1) * 2 && cafeQuiz.halfHearts >= (i + 1) * 2));
}

function finishCafeQuiz(reason = 'lives') {
  if (!cafeQuiz || cafeQuiz.finished) return;
  cafeQuiz.finished = true;
  cafeQuiz.finishedMs = Math.max(0, Date.now() - cafeQuiz.startedAt);
  clearInterval(cafeQuizTimer);
  quizSaveRecord();
  document.getElementById('quizPlaying').classList.add('hidden');
  document.getElementById('quizGameOver').classList.remove('hidden');
  const headingKey = reason === 'target' ? 'quizTargetReached'
    : reason === 'time' ? 'quizTimedComplete' : reason === 'quit' ? 'quizRunEnded' : 'quizGameOver';
  document.getElementById('quizResultHeading').textContent = t(headingKey);
  document.getElementById('quizFinalScore').textContent = t('quizFinalScore').replace('{0}', String(cafeQuiz.score));
  const timeLine = document.getElementById('quizFinalTime');
  timeLine.textContent = cafeQuiz.mode === 'hundred'
    ? `${t('quizTime')}: ${quizFormatClock(cafeQuiz.finishedMs, true)}` : '';
  const bestLabel = quizLocalizedBest(cafeQuiz.mode,cafeQuiz.difficulty);
  document.getElementById('quizFinalBest').textContent = cafeQuiz.mode === 'hundred' && !cafeQuiz.completed && bestLabel === '—'
    ? t('quizNoRecordYet') : `${t('quizBest')}: ${bestLabel}`;
  updateCafeQuizScoreboard();
  renderCafeQuizModes();
}

function updateCafeQuizLanguage() {
  if (!document.getElementById('cafeQuizScreen')) return;
  renderCafeQuizModes();
  if (cafeQuiz) {
    document.getElementById('quizRunLabel').textContent = quizHeading();
    if (cafeQuiz.finished) document.getElementById('quizFinalBest').textContent =
      `${t('quizBest')}: ${quizLocalizedBest(cafeQuiz.mode, cafeQuiz.difficulty)}`;
  }
  // The Café XML is reloaded for the new language; keep the active question
  // but refresh its localized dish names from the newly loaded records.
  if (cafeQuiz?.question) {
    const byId = new Map(allDishRecords.map(record => [String(record.dishId), record]));
    const question = cafeQuiz.question;
    question.dish = byId.get(String(question.dish.dishId)) || question.dish;
    if (question.options) question.options = question.options.map(record =>
      byId.get(String(record.dishId)) || record);
  }
  if (cafeQuiz?.question && !cafeQuiz.answered) {
    document.getElementById('quizQuestionNumber').textContent = t('quizQuestion').replace('{0}', String(cafeQuiz.questionCount));
    document.getElementById('quizQuestionTitle').textContent = t(cafeQuiz.question.mode === 'dish' ? 'quizWhatsDish' : 'quizWhatsRecipe');
    document.getElementById('quizPrompt').textContent = t(cafeQuiz.question.mode === 'dish' ? 'quizDishPrompt' : 'quizRecipePrompt');
    renderCafeQuizQuestion();
  }
  updateCafeQuizScoreboard();
}
