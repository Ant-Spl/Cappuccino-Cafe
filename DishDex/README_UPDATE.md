# DishDex v8.8 — Café Quiz per-ingredient points

- In **What's the recipe?**, earn **+1 point per correctly selected ingredient**, including the Fancy ingredient, instead of only +1 for the whole recipe.
- Points are counted once when submitting the answer, not when toggling ingredient choices. Points earned are kept even when the recipe is almost right or incorrect (unless time ran out).
- **What's the dish?** remains worth +1 for a correct answer.
- Exactly one wrong/missing ingredient still costs ½ heart; two or more mistakes or a timeout still cost one heart. Only fully correct answers advance the 3-question healing streak.
- Score gains appear beside the recipe result with existing translated Score label; high score now updates after partial-credit answers too.
- Added a translated short "Correct!" text for recipe feedback, to avoid the previous misleading "+1 point" message.
- Updated CSS/JS cache keys and 20 UI translation XMLs. No other features changed.

# DishDex v8.7 — Café Quiz adjustments

- Compressed the quiz screen for short laptop displays and mobile devices.
- What's the recipe? gets 60 seconds. What's the dish? remains 20 seconds.
- Recipe questions still award +1 only for fully correct sets, with a half-heart penalty for exactly one missing or extra ingredient. Two Fancy choices are now mutually exclusive.
- Hearts display ❤️ (full), 💔 (half), 🖤 (empty), and newly healed full hearts briefly 💚 before returning to ❤️. Three correct answers in a row restore one heart as before.
- Correct-ingredient feedback displays icons with translated tooltips instead of a long name list (accessible names retained).
- What's the dish? clue ingredients follow their order in CafeItems.xml, with Fancy last; five answer choices now display dish art and names.
- Updated the 20 quiz-language XML files; no ingredient sprite changes, XML recipe calculations, Café Link, or other feature changes.
- Updated cache keys for the CSS and JavaScript.

# DishDex v8.6 — Café Quiz

Added a small **🎮 Café Quiz** button at the bottom-right of the homepage, alongside the existing Café shortcuts. The six main mode cards are unchanged.

## Gameplay
- Each question is independently selected with a 50/50 chance of being one of the two types.
- **What's the dish?**: 20 seconds, full ingredient clues, five named dish options. Four distractors share at least one ingredient with the answer; only one has the same complete ingredient set.
- **What's the recipe?**: 30 seconds, a dish photo/name, eight regular ingredient icons and two Fancy ingredient icons. Pick every required ingredient and press Check recipe. All correct ingredient IDs appear among the choices.
- Start with five hearts. Correct: +1 point. One missing or one extra ingredient on a recipe question: −½ heart. Other mistakes or timeout: −1 heart. Three consecutive correct answers restore one heart (maximum five).
- Wrong answers reset the streak. Show the answer after submission. Game over at zero hearts; play again from the result screen.
- Timers use real timestamps and continue counting down when switching tabs; browser scheduling cannot pause the allotted time.
- Player's best score is saved locally using `dishDexCafeQuizHighScore`. An active game is never saved; reloading starts fresh.

## Implementation
- All questions are generated client-side from the already loaded Café XML. No new network requests, accounts or backend changes.
- Ingredient buttons use the existing `DishDex/ingredients/<ID>.png` assets. The existing language-based dish/ingredient names are reused. Missing icons fall back to their ingredient names.
- Quiz strings were added to the 20 UI-language files. English, Portuguese, Spanish, French, German and Italian are localized; other languages have translated core UI labels and English fallback text for remaining quiz instructions until native-language review.
- The gameplay view is responsive and fits screens as narrow as 320px without horizontal scrolling.
- Updated script.js/style.css cache keys to v8.6. Existing modes, Café Link, data imports, and settings are unchanged.

## Testing
- Validated JavaScript syntax and all 20 language XML files.
- Tested 100 generated questions against the available 169 dishes; dish distractors share ingredients and recipe selections have 8 regular + 2 Fancy choices including every correct ingredient.
- Tested 20s / 30s timers, timeout penalty, correct-answer streak healing, half-heart penalty, full-heart penalty, game over, restart, high-score persistence, and viewport widths 320–1365px in a mocked-browser environment (real external page navigation is blocked by this environment).
- The newer live 181-dish XML was not included in this bundle. Question generation automatically uses whichever dish data the deployment loads.

## v8.9 — Compact Café Quiz answer feedback
- Removed the second list of correct ingredient icons from recipe answer feedback.
- Keep the green/red answer rings on ingredient options and the accessible answer label.
- Show only the result and earned points in a smaller feedback panel for both quiz modes.
- Remove heart-loss wording from all 20 language files, and leave the correct answer accessible to screen readers.
- Updated script and stylesheet cache versions; no scoring changes.


### v8.10 — Café Quiz ingredient feedback
- Recipe question ingredient count now appears beside the label (e.g., "Ingredients: 3 · choose all that apply"). This counts regular ingredients only; Fancy remains a separate single choice.
- Correctly selected ingredients have green rings, missed required ingredients yellow rings, and incorrectly selected ingredients red rings.
- No changes to hearts, scoring, timers, or other DishDex features.
- Updated the existing label in all 20 language XML files and refreshed asset cache versions.
