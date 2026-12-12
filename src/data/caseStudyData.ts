export interface ReportImage {
  src: string;
  alt: string;
  caption?: string;
  aspect: 'portrait' | 'landscape' | 'square';
  badge?: string;
}

export interface DirectionRow {
  incoming: string;
  outgoing: string;
}

export interface Task1GameSection {
  id: string;
  heading: string;
  studio: string;
  accentColor: string;
  tintBg: string;
  blocks: Array<
    | { type: 'paragraph'; text: string }
    | { type: 'image'; image: ReportImage }
  >;
}

export interface Task2GameSection {
  id: string;
  heading: string;
  accentColor: string;
  tintBg: string;
  isReferenceForProposal: boolean;
  blocks: Array<
    | { type: 'paragraph'; text: string }
    | { type: 'image'; image: ReportImage }
  >;
}

export const TASK_1_DATA = {
  id: 'task-1',
  title: 'TASK 1 — HIDDEN-OBJECT GAME EVALUATION',
  intro:
    'I evaluated five hidden-object games: Find ’Em All, Find the Cat 2, Differences: Find & Spot It, Hidden Objects: Seek It, and Search It. Although they share the same basic idea of finding objects in a scene, they approach the experience differently. Some focus on a relaxed and cute atmosphere, while others add more challenge through lives, timers, or a larger number of targets. I found that the strongest games are not necessarily the ones with the most features, but the ones where the core gameplay, theme, and additional systems work well together.',
  games: [
    {
      id: 'find-em-all',
      heading: '1. Find ’Em All — Agave Games',
      studio: 'Agave Games',
      accentColor: '#E85D3F',
      tintBg: '#FFF5F2',
      blocks: [
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/findemall_main_f80af9d6.jpeg',
            alt: 'Find ’Em All main screen showing Rainy Cat and level progression',
            caption: 'Find ’Em All — Main screen and visual identity',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Find ’Em All has a simple and accessible core mechanic. Players search for objects in illustrated scenes, with the game gradually introducing more content around this basic loop. The visual style is friendly, and the cat theme gives the game a clear identity.',
        },
        {
          type: 'paragraph',
          text: 'One of its more meaningful progression features is the cat collection, which becomes available at Level 24. Cats are introduced through themed groups, with a new group appearing every three levels. Players also receive a magnifier when collecting a themed cat. I like that the reward is connected to completing a collection rather than being presented as a completely separate milestone.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/find_em_all_collection_themed_cat_4f86435e.jpeg',
            alt: 'Find ’Em All themed cat collection progression screen',
            caption: 'Themed cat collection and reward progress',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The game also includes daily tasks, a lucky wheel, and an automatic scanning feature. These additions give players reasons to return without changing the core gameplay too much. The encouraging messages that appear when finding difficult objects are another nice detail. They make the experience feel more supportive, especially in a game that is meant to be relaxing.',
        },
        {
          type: 'paragraph',
          text: 'One thing I noticed is that advertising can interrupt the experience. Find ’Em All uses banner ads and interstitial ads after levels, and I also encountered them when starting levels. I would be interested in testing whether delaying forced ads during the first 20 levels could improve early retention. I would not treat this as an automatic recommendation, though; it should be evaluated through retention and monetization data.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_14.56.09_48390f53.jpeg',
            alt: 'Screenshot of an interstitial advertisement encountered in Find ’Em All',
            caption: 'Example of an interstitial advertisement encountered in Find ’Em All.',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Overall: Find ’Em All provides a straightforward hidden-object experience with a friendly theme and a useful collection system. Its progression features add value, although I think there is room to make the overall experience feel more engaging.',
        },
      ],
    },
    {
      id: 'find-the-cat-2',
      heading: '2. Find the Cat 2 — Agave Games',
      studio: 'Agave Games',
      accentColor: '#F59E0B',
      tintBg: '#FFFBEB',
      blocks: [
        {
          type: 'paragraph',
          text: 'Find the Cat 2 feels like a more developed version of Find ’Em All. Both games have similar foundations, but I think Find the Cat 2 makes better use of its cat theme. Collecting cats feels more meaningful because it is closely connected to the entire identity of the game, rather than being just one feature among many.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/ftc2_game_page_aa3799df.jpeg',
            alt: 'Find the Cat 2 gameplay scene with hidden cats in an office setting',
            caption: 'Find the Cat 2 — Core gameplay scene',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Its strongest aspect is the way it combines the main gameplay with secondary activities. Key Hunt and Scoop Treasures offer different ways to play, while Scoop Treasures also gives players two scoops per game. These activities help break up the usual level progression and give players another reason to keep playing.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/ftc2_key_hunt_42ebbf1b.jpeg',
            alt: 'Find the Cat 2 Key Hunt secondary activity progression',
            caption: 'Key Hunt secondary activity progression',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'I particularly liked Epic Journey. It appears to reuse levels from Find ’Em All, but presents them within a separate progression experience. I think this is a smart approach: existing content can be given another purpose through a different layer of progression, without requiring the team to create an entirely new set of levels.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/ftc2_epic_journey_027a6368.jpeg',
            alt: 'Find the Cat 2 Epic Journey home screen and themed cat',
            caption: 'Epic Journey & meta-game hub',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The Daily Tasks activity is another good example. Players have a limited time to find cats, and the levels appear to reuse content from the first Find the Cat game. It gives players a reason to return regularly while making use of content that already exists.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/ftc2_daily_challenge_f0f4b0bb.jpeg',
            alt: 'Find the Cat 2 Daily Challenge timed black-and-white scene',
            caption: 'Daily Challenge timed level',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'I also noticed a recent change to the automatic scanning feature. When I first played the game, around two or three weeks earlier, it did not have an auto-scan feature. The feature has since been added across all levels. This is a useful quality-of-life improvement because it makes the searching process smoother.',
        },
        {
          type: 'paragraph',
          text: 'The game also uses encouraging messages when players find difficult objects. Together with the cat-focused presentation and secondary activities, these small details make the experience feel rewarding without creating unnecessary pressure.',
        },
        {
          type: 'paragraph',
          text: 'Overall: Find the Cat 2 has the strongest meta-game structure among the games I evaluated. Its secondary activities are especially successful because they give players different reasons to return, while reusing content from other games is an efficient way to expand the experience.',
        },
      ],
    },
    {
      id: 'differences',
      heading: '3. Differences: Find & Spot It — Guru Puzzle Game',
      studio: 'Guru Puzzle Game',
      accentColor: '#2563EB',
      tintBg: '#EFF6FF',
      blocks: [
        {
          type: 'paragraph',
          text: 'Unlike the other games in this comparison, Differences: Find & Spot It is based on comparing two images rather than searching for objects in a single scene. Players usually need to find 15 differences, although some special levels contain 20.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/differences_game_page_72e26d5a.jpeg',
            alt: 'Differences: Find & Spot It two-image comparison level with green circles and five lives',
            caption: 'Two-image comparison gameplay',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The game clearly communicates correct and incorrect interactions. Correctly identifying a difference creates a green circle, while an incorrect tap produces a red cross and costs one of the player\'s five lives. The onboarding also introduces the zoom feature, which is useful for inspecting smaller details.',
        },
        {
          type: 'paragraph',
          text: 'I think the life system makes the game more challenging than the other experiences in this comparison. However, it also means that mistakes have a more immediate consequence. Whether this is positive depends on the type of experience the game is trying to create. For a more challenging game, a wrong-tap penalty can make sense. For a cozy game such as Find the Cat 2, I think the same mechanic could create unnecessary pressure.',
        },
        {
          type: 'paragraph',
          text: 'The Daily Puzzle adds a separate timed activity and gives players an opportunity to earn coins. It is a good way to offer something different from the regular levels.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/differencces_daily_challegence_8afd70ae.jpeg',
            alt: 'Differences: Find & Spot It Daily Puzzle laundry scene',
            caption: 'Daily Puzzle activity',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Compared with the other games, however, I found its longer-term progression less developed. The main experience is focused on completing individual puzzles, and there is less of a collection or meta-game layer to make progression feel more personal. I also noticed that returning to the home screen can sometimes reset the current level, without a clear confirmation step. This can be frustrating when a player leaves a level unintentionally.',
        },
        {
          type: 'paragraph',
          text: 'Overall: Differences has a clear and familiar mechanic, and its visual feedback makes the gameplay easy to understand. Its main strength is the challenge of comparing images, but its progression and navigation could offer a more consistent experience.',
        },
      ],
    },
    {
      id: 'seek-it',
      heading: '4. Hidden Objects: Seek It — NimbleMind',
      studio: 'NimbleMind',
      accentColor: '#7C3AED',
      tintBg: '#F5F3FF',
      blocks: [
        {
          type: 'paragraph',
          text: 'Seek It is one of the games I enjoyed playing. Its scenes are built around recognizable themes and locations, with objects that generally fit the setting. Some targets can be difficult to spot, which gives the searching process a satisfying level of challenge.',
        },
        {
          type: 'paragraph',
          text: 'Another thing I liked about Seek It was the variety of themes used in its scenes. Some are inspired by recognizable films, characters, and pop-culture references, such as Titanic, The Little Mermaid, Taylor Swift, Totoro, and The Girl with the Dragon Tattoo. I found this approach interesting because players may come across themes they personally recognize or are already interested in. It also makes exploring each new scene more exciting, as you never know what kind of theme you might encounter next.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/seek_it_pinoyo_game_page_5a42e776.jpeg',
            alt: 'Seek It Pinocchio-themed workshop scene with 30-object target tray',
            caption: 'Pinocchio-themed scene',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'In the levels I played, the target list usually contained 30 objects. Players have five lives, and incorrect taps cost a life. The game also provides hints, and players can continue after running out of lives by spending 500 coins. A tournament feature becomes available during progression, adding another activity beyond the regular levels.',
        },
        {
          type: 'paragraph',
          text: 'One of the strongest parts of Seek It is how alive its scenes can feel. Objects can move, but I particularly noticed the characters on screen. For example, in the Titanic-themed scene, the two main characters move back and forth. This kind of animation makes the environment feel more dynamic and gives the player something interesting to notice beyond the objects on the target list.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/seek_it_titanic_game_page_e1825f8d.jpeg',
            alt: 'Seek It Titanic-themed scene with animated characters and 30-object target tray',
            caption: 'Titanic-themed animated scene',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The scene itself also takes up a relatively smaller portion of the screen compared with some other games I tried. Even so, I think the visual presentation and animations help the game stand out. The themed environments are enjoyable to explore, and I like that the objects generally belong to the scene rather than feeling completely disconnected from it.',
        },
        {
          type: 'paragraph',
          text: 'The tournament feature provides an additional reason to keep playing. I would also consider giving the fox character shown during loading a more visible role in the main experience, perhaps by featuring it on the home screen or using it as part of the game\'s visual identity.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/seek_it_loading_dog_79909f97.jpeg',
            alt: 'Seek It loading screen featuring the mascot character with magnifying glass',
            caption: 'Loading screen mascot character',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Overall: Seek It\'s biggest strength, for me, is the atmosphere of its scenes. The character animations make the environments feel more alive, and the combination of recognizable themes and challenging objects makes it a game I genuinely enjoy returning to.',
        },
      ],
    },
    {
      id: 'search-it',
      heading: '5. Search It — Leap Game Studios',
      studio: 'Leap Game Studios',
      accentColor: '#0D9488',
      tintBg: '#F0FDFA',
      blocks: [
        {
          type: 'paragraph',
          text: 'Search It offers a slightly different approach to hidden-object gameplay. After the early levels, the scenes generally contain around 50 objects to find. The target list can include several different object types, with different required quantities for each one. This adds variety, but it can also make the search feel less focused.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/search_it_game_page_d0731883.jpeg',
            alt: 'Search It Greece scene with 50 objects across multiple target categories',
            caption: 'Scene and multi-quantity target list',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'I sometimes found myself tapping objects just to check whether they were part of the target list. There are many different things to look for, and switching between target types can make it harder to concentrate on one search. This is not necessarily a problem with the difficulty itself, but it does affect how clear the searching process feels.',
        },
        {
          type: 'paragraph',
          text: 'An important difference is that incorrect taps do not result in a life penalty. This makes the experience more forgiving and allows players to explore the scene without worrying about making mistakes.',
        },
        {
          type: 'paragraph',
          text: 'The Compass is one of the features I liked most. It is a useful tool that helps players when they get stuck, and it fits naturally into the core gameplay. The game also includes Mushroom Hunt, which appears to use a mechanic similar to Find the Cat 2\'s Key Hunt. I think these kinds of secondary activities are a good way to give players something different to do between regular levels.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/search_it_compass_4f543851.jpeg',
            alt: 'Search It Compass guidance tool highlighting an area of the night village scene',
            caption: 'Compass guidance feature',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Search It also includes achievements, such as rewarding players for completing levels on consecutive days. In terms of monetization, I encountered banner and interstitial ads from around Level 20 in my playthrough. Players can also watch rewarded ads to multiply their coin rewards.',
        },
        {
          type: 'paragraph',
          text: 'Overall: Search It has a good variety of objects and useful additional features, particularly the Compass. Its more forgiving approach is appealing, although the large number of different targets can sometimes make the searching experience feel less focused.',
        },
      ],
    },
  ] as Task1GameSection[],
  monetizationExperiment: {
    id: 'task-1-monetization',
    kicker: 'Proposed A/B Experiment · Find ’Em All',
    heading: 'Monetization Experiment',
    observation:
      'In my playthrough, I noticed that Search It by Leap Games introduced banner and interstitial ads at around Level 20. This made me wonder whether a similar approach could work for Find ’Em All, giving players more time to engage with the game before introducing forced ads.',
    groupsHeading: 'A/B Test Proposal',
    groups: [
      {
        label: 'Control Group',
        timing: 'Current Ad Setup',
        description: 'Keeps Find ’Em All\'s current ad setup.',
        accentColor: '#5E5A6D',
        surfaceBg: '#FAF8F5',
      },
      {
        label: 'Test Group A',
        timing: 'After Level 10',
        description: 'Introduces forced interstitial ads after Level 10.',
        accentColor: '#B45309',
        surfaceBg: '#FFFBEB',
      },
      {
        label: 'Test Group B',
        timing: 'After Level 20',
        description: 'Introduces forced interstitial ads after Level 20.',
        accentColor: '#C83E20',
        surfaceBg: '#FFF5F2',
      },
    ],
    groupFollowUp:
      'Banner ads could remain unchanged across all groups. We could also test whether showing interstitials after completing a level creates a smoother experience than showing them when players are about to start one.',
    metricsHeading: 'How Success Would Be Measured',
    metrics: [
      'Day 1 and Day 7 retention',
      'Level completion rate',
      'Average session length',
      'Average number of interstitial ads seen per player',
      'Revenue per daily active user (ARPDAU)',
    ],
    scopeHeading: 'Implementation Scope',
    scopeParagraphs: [
      'The technical setup could potentially be completed within one development sprint, provided the existing ad system supports configurable ad placements and tracking.',
      'However, collecting enough data and evaluating the experiment would likely take longer than one sprint.',
    ],
    closingGoal:
      'The goal would be to find the right balance between early player experience and monetization, rather than simply reducing the number of ads.',
  },
  takeaways: {
    heading: 'Overall Comparison and Key Takeaways',
    paragraphs: [
      'The games show that small differences in the way hidden-object gameplay is presented can create very different experiences.',
      'Find the Cat 2 has the strongest meta-game structure. Its secondary activities create additional reasons to play, and its cat-focused identity makes collecting rewards feel meaningful. The use of existing levels in Epic Journey and Daily Tasks is also a practical way to add more content and progression without building everything from scratch.',
      'Seek It stands out through its scene presentation and animations. The moving characters and themed environments make the scenes enjoyable to explore. It is also a game I personally enjoy more than Find ’Em All, which shows how much the overall presentation can influence the experience beyond the basic searching mechanic.',
      'Search It offers variety, but sometimes at the cost of focus. Its larger target lists and different object categories create a more demanding search, while features such as Compass and Mushroom Hunt help make the experience more engaging.',
      'Differences takes a more challenge-oriented approach. Its five-life system gives incorrect taps a consequence, while the other games show that removing this pressure can be more suitable for a relaxed experience.',
      'One important difference across the games is how they handle mistakes. I do not think a wrong-tap penalty is automatically good or bad. It depends on the intended player experience. A more challenging game can benefit from it, but applying the same system to a cozy, collection-focused game could make the experience less enjoyable.',
      'Finally, I think monetization should be considered together with early player experience. Forced ads can interrupt the flow of a hidden-object game, particularly before players have become invested in its progression. Testing different ad introduction points could help identify a better balance between monetization and early retention.',
      'Overall, my main takeaway is that a strong hidden-object game does not need to make every level more complicated. A clear core mechanic, a theme that supports the experience, and a few well-integrated secondary activities can be more effective than adding many features that do not strengthen the main loop.',
    ],
  },
};

export const TASK_2_DATA = {
  id: 'task-2',
  title: 'Task 2 — Word Game Evaluation',
  intro: [
    'I evaluated four word games: Word Tiles by Agave Games, Zen Word by Oakever, Word Search Explorer by PlaySimple, and Wordscapes by PeopleFun. Although all four games revolve around finding words, they approach the experience in different ways through their core mechanics and progression systems.',
    'My main goal was to understand what makes each game engaging and identify features that could make sense for Word Tiles. I don\'t think every successful feature from another game should automatically be added. The important part is finding something that fits the existing experience.',
  ],
  comparisonHeading: '1. Game Comparison',
  games: [
    {
      id: 'word-tiles',
      heading: 'Word Tiles — Agave Games',
      accentColor: '#3B5BDB',
      tintBg: '#EEF2FF',
      isReferenceForProposal: false,
      blocks: [
        {
          type: 'paragraph',
          text: 'Word Tiles is built around connecting available letters to form words. Completed words are displayed in straight horizontal or vertical lines rather than intersecting with each other in a traditional crossword structure.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/word_tiles_game_page_a259ab41.jpeg',
            alt: 'Word Tiles core gameplay showing straight horizontal word tiles and letter grid',
            caption: 'Word Tiles — Core gameplay and straight word layout',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The game has a modern and polished presentation, with smooth transitions and animations. I think this is one of Agave Games\' strengths: the experience feels visually clean and enjoyable without becoming unnecessarily complicated.',
        },
        {
          type: 'paragraph',
          text: 'It also includes a bonus-word system. Players can find additional words that are not part of the main puzzle, and every 20 bonus words grant a reward of 20 gold. This encourages players to explore more possible word combinations instead of stopping as soon as they complete the level.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/word_tiles_bonus_word_04323aac.jpeg',
            alt: 'Word Tiles Ekstra Kelime bonus-word modal showing 10/20 progress toward 20 gold',
            caption: 'Existing bonus-word system (10/20 progress)',
            aspect: 'portrait',
          },
        },
      ],
    },
    {
      id: 'zen-word',
      heading: 'Zen Word — Oakever',
      accentColor: '#059669',
      tintBg: '#ECFDF5',
      isReferenceForProposal: true,
      blocks: [
        {
          type: 'paragraph',
          text: 'Zen Word uses a ring of letters that players connect to form words. Completed words appear in a vertical list rather than a crossword-style board. The game also includes shuffle and hint options.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/zen_word_game_page_dce72afb.jpeg',
            alt: 'Zen Word gameplay with circular letter ring and vertical word board',
            caption: 'Zen Word — Letter ring and vertical word layout',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'One feature that stood out to me was its Extra Words reward system. Players collect progress by finding words beyond the required answers. Once enough extra words have been found, a Paper Plane animation is triggered. I like this approach because it turns an otherwise optional action into a more satisfying reward experience.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/zen_game_paper_plane_b0e27c5a.jpeg',
            alt: 'Zen Word Paper Plane animation reference screenshot',
            caption: 'Reference Example (Zen Word) — Paper Plane animation trigger',
            aspect: 'portrait',
            badge: 'Reference Game — Zen Word',
          },
        },
        {
          type: 'paragraph',
          text: 'Rather than simply giving players coins, the animation makes the reward feel more engaging. It is a relatively small feature, but it adds a nice touch to the overall experience.',
        },
      ],
    },
    {
      id: 'word-search-explorer',
      heading: 'Word Search Explorer — PlaySimple',
      accentColor: '#0284C7',
      tintBg: '#F0F9FF',
      isReferenceForProposal: false,
      blocks: [
        {
          type: 'paragraph',
          text: 'Word Search Explorer uses a traditional letter-grid mechanic. Players find words by tracing them through the grid, which gradually becomes larger as they progress through the levels. The game also includes power-ups that can rotate the board or remove letters.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/word_search_game_page_ef41f1f7.jpeg',
            alt: 'Word Search Explorer letter-grid puzzle',
            caption: 'Letter-grid mechanic',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Its progression system includes a Wisdom Tree, while the Daily Quote Challenge offers a separate activity. Players complete quote-based puzzles and can build a collection of quotes.',
        },
        {
          type: 'paragraph',
          text: 'I found this challenge particularly interesting because it gives the word-search mechanic a different context. Instead of simply finding words from a list, players work towards completing familiar quotes. It adds variety while still making use of the game\'s main mechanic.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/word_search_quote_2793279a.jpeg',
            alt: 'Word Search Explorer Daily Quote Challenge featuring Mark Twain quote',
            caption: 'Daily Quote Challenge',
            aspect: 'portrait',
          },
        },
      ],
    },
    {
      id: 'wordscapes',
      heading: 'Wordscapes — PeopleFun',
      accentColor: '#16A34A',
      tintBg: '#F0FDF4',
      isReferenceForProposal: false,
      blocks: [
        {
          type: 'paragraph',
          text: 'Wordscapes also uses a circular letter-selection mechanic, but completed words fill a crossword-style board. Unlike Word Tiles, words intersect and share letters, creating a connected puzzle structure.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/WhatsApp_Image_2026-12-12_at_13.11.51_806ec2d1.jpeg',
            alt: 'Wordscapes gameplay showing circular letter selector and intersecting crossword board',
            caption: 'Circular letter wheel and intersecting crossword board',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Its presentation is built around environmental progression, with different locations and landscapes appearing as players advance.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/wordscapes_progress_page_748a52b4.jpeg',
            alt: 'Wordscapes environmental progression map through snowy pine forest',
            caption: 'Environmental progression map',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'The most significant additional system I looked at was Wildlife, which becomes available at Level 36. Players collect animals from eggs, with different rarity levels, and can upgrade and interact with them. Duplicate animals contribute to progression, while the system also connects to other parts of the game, including Wisdom and leaderboards.',
        },
        {
          type: 'image',
          image: {
            src: '/assets/aistudio/wordscapes_animal_217d1672.jpeg',
            alt: 'Wordscapes Wildlife collection hub showing the fox companion',
            caption: 'Wildlife meta-game collection system',
            aspect: 'portrait',
          },
        },
        {
          type: 'paragraph',
          text: 'Wildlife is a substantial meta-game system. It gives players another long-term goal beyond completing word puzzles and creates an additional collection and upgrade loop. However, I don\'t think this necessarily means Word Tiles should introduce something similar. It would require considerably more development and could make a relatively relaxed word game feel more complicated.',
        },
      ],
    },
  ] as Task2GameSection[],
  observations: {
    heading: '2. Key Observations',
    paragraphs: [
      'Looking at these games together, I noticed that additional features do not always need to be large progression systems.',
      'Zen Word\'s Extra Words reward is a good example of how a small addition can make an existing mechanic more enjoyable. Word Search Explorer\'s Daily Quote Challenge provides a different type of puzzle without moving too far away from its core gameplay. Wordscapes, on the other hand, shows how a much larger collection system can support long-term engagement.',
      'For Word Tiles, the existing bonus-word system provides a natural starting point for this kind of smaller improvement.',
    ],
  },
  recommendation: {
    heading: '3. Product Recommendation — Paper Plane for Word Tiles',
    design1: {
      src: '/assets/aistudio/ka__t_u_ak_1_9d978143.png',
      alt: 'Proposed Word Tiles Paper Plane design step 1: paper plane approaching an unfinished word',
      caption: 'Proposed Word Tiles Design (1/2) — Paper Plane approaching the target word',
      aspect: 'portrait' as const,
      badge: 'Original Proposal — Word Tiles',
    },
    design2: {
      src: '/assets/aistudio/ka__t_u_ak_2_57c7208d.png',
      alt: 'Proposed Word Tiles Paper Plane design step 2: first unrevealed letter K revealed in the longest unfinished word and gold coins awarded on remaining tiles',
      caption: 'Proposed Word Tiles Design (2/2) — First unrevealed letter revealed + 1 gold per remaining letter',
      aspect: 'portrait' as const,
      badge: 'Original Proposal — Word Tiles',
    },
    introParagraphs: [
      'I would introduce a Paper Plane reward inspired by Zen Word, adapting it to Word Tiles\' existing bonus-word system.',
      'The existing bonus-word system encourages players to explore additional word combinations, but its reward is mainly currency-based. I think there is an opportunity to make this progression more useful to the main puzzle as well.',
    ],
    coreParagraph:
      'Currently, players receive 20 gold after finding 20 bonus words. I would keep the same 20-word threshold but reduce the direct reward from 20 to 15 gold. When players reach the threshold, a Paper Plane animation would appear and reveal an unrevealed letter in one of the unfinished words.',
    logicParagraphs: [
      'The selection logic would prioritize the longest unfinished word. First, the plane would reveal the first unrevealed letter of the longest eligible word. If multiple words have the same length, one of them would be selected. On each subsequent activation, the plane would again prioritize the longest unfinished word and reveal its first unrevealed letter.',
      'Each remaining unrevealed letter after the plane\'s reveal would give the player 1 gold.',
    ],
    closingParagraphs: [
      'This gives players a reason to keep looking for bonus words even when they are not necessary to complete the level.',
      'Because Paper Plane builds on Word Tiles\' existing bonus-word system rather than introducing a new progression layer, it could be implemented relatively quickly, potentially within one or two development sprints.',
      'More importantly, this direction fits what I like about Agave Games\' presentation. Its games already have modern visuals, smooth transitions, and polished interactions. A satisfying Paper Plane animation could build on these strengths while keeping Word Tiles simple and enjoyable.',
    ],
  },
  evaluation: {
    id: 'task-2-evaluation',
    heading: 'How I Would Evaluate the Feature',
    introParagraph:
      'I would evaluate the feature by looking at both engagement and its effect on level progression.',
    metricsLead: 'Some useful metrics would include:',
    metrics: [
      'Bonus words found per level',
      'Percentage of players reaching the 20-word reward',
      'Paper Plane reward activation rate',
      'Level completion rate',
      'Average number of hints used per level',
      'Player retention',
    ],
    closingParagraph:
      'I would also compare player behaviour before and after introducing the feature. This would help determine whether the Paper Plane makes bonus words more engaging without reducing the satisfaction of solving the main puzzle.',
  },
};

export const TASK_3_DATA = {
  id: 'task-3',
  title: 'TASK 3 — AMAZE GO!',
  mainHeading: '3. Designing a New Obstacle: Mirror',
  conceptsMeta: [
    'Selected Concept: Mirror',
    'Alternative Concept: Switch Gate',
  ],
  section31: {
    heading: '3.1 Objective & Design Approach',
    paragraphs: [
      'The objective was to introduce a new obstacle that expands Amaze GO!\'s existing arrow-based puzzle mechanic without changing its fundamental controls.',
      'I wanted to explore how the board itself could influence arrow movement and create new route-planning decisions. Rather than adding a completely different gameplay system, my goal was to build on the game\'s existing directional mechanics.',
    ],
    portalSubheading: 'Initial Idea — Portal',
    portalParagraphs: [
      'My first idea was a portal mechanic. The concept allowed arrows to enter one portal and emerge from another location on the board. This would create new paths and make players consider how different parts of the board are connected.',
      'I developed an initial prototype to test how this interaction could work within the game\'s grid structure.',
    ],
    portalImage: {
      src: '/assets/aistudio/portal_prototype_6be97461.jpeg',
      alt: 'Initial Portal prototype diagram on dark grid with blue and orange portals',
      caption: 'Initial Portal prototype — Early spatial connection test',
      aspect: 'landscape' as const,
    },
    researchSubheading: 'Further Research & Concept Development',
    researchReferenceUrl: 'https://amazego.dumlu.dev/',
    researchIntroParagraphs: [
      'After experimenting with the initial portal idea, I continued researching obstacle concepts online to explore other possible directions. During this process, I came across a reference website showcasing different obstacle ideas, including portal-based and safe/box-based mechanics.',
      'These examples gave me a new perspective on how obstacles could interact with the game\'s existing movement system. Rather than directly reproducing them, I explored how their underlying ideas could be adapted to Amaze GO!.',
      'This led to two refined concepts:',
    ],
    researchBullets: [
      'Mirror: I reinterpreted the portal idea as a reflective surface. Instead of transporting arrows between two locations, the mirror changes their direction by 90 degrees.',
      'Switch Gate: I adapted the safe/box idea into a locked barrier that disappears when a key-carrying arrow successfully exits the board.',
    ],
    researchClosingParagraph:
      'I developed interactive prototypes for both concepts. After comparing their potential, I selected Mirror as the main proposal because it creates new route-planning challenges while remaining closely connected to the game\'s original directional mechanic.',
  },
  section32: {
    heading: '3.2 Concept Development',
    conceptAHeading: 'Concept A — Switch Gate',
    conceptAParagraphs: [
      'The safe/box-inspired idea was adapted into a locked barrier placed within the board.',
      'Some arrows carry a key icon. When a key-carrying arrow successfully exits, the key detaches and travels toward the corresponding gate, unlocking it.',
      'The gate then breaks apart and completely disappears, allowing previously blocked arrows to continue along their routes.',
      'Only arrows whose actual paths intersect the closed gate are blocked. The gate does not redirect arrows or change their original paths.',
      'If a player taps an arrow whose route intersects a closed gate, the arrow remains in place and the player loses one life.',
      'A key-carrying arrow blocked by another arrow cannot activate the gate.',
      'For the prototype, one key opens one gate.',
    ],
    conceptBHeading: 'Concept B — Mirror',
    conceptBParagraphs: [
      'The portal-inspired idea was reinterpreted as a fixed reflective surface.',
      'Instead of transporting an arrow between two locations, the mirror changes its direction by 90 degrees. This creates a more direct relationship between the obstacle and the existing movement system.',
      'The mirror has two possible orientations: forward slash (/) and backslash (\\). Its orientation determines how an incoming arrow is redirected.',
    ],
    mirrorArtworkImage: {
      src: '/assets/aistudio/final_mirror_artwork_cdc80532.png',
      alt: 'Mirror directional artwork showing forward slash and backslash mirrors on the Amaze GO! dot grid',
      caption: 'Mirror artwork and both diagonal orientations on the board',
      aspect: 'square' as const,
    },
  },
  section33: {
    heading: '3.3 Mirror — Gameplay Mechanics',
    introParagraphs: [
      'The Mirror is a fixed obstacle that occupies one grid position.',
      'Players cannot rotate or move it. Its orientation determines how an incoming arrow changes direction.',
      'There are two orientations:',
    ],
    forwardSlashHeading: 'Forward Slash (/)',
    forwardSlashRows: [
      { incoming: 'Right', outgoing: 'Up' },
      { incoming: 'Left', outgoing: 'Down' },
      { incoming: 'Down', outgoing: 'Left' },
      { incoming: 'Up', outgoing: 'Right' },
    ] as DirectionRow[],
    backslashHeading: 'Backslash (\\)',
    backslashRows: [
      { incoming: 'Right', outgoing: 'Down' },
      { incoming: 'Left', outgoing: 'Up' },
      { incoming: 'Down', outgoing: 'Right' },
      { incoming: 'Up', outgoing: 'Left' },
    ] as DirectionRow[],
    postTableParagraphs: [
      'Every arrow is affected by the mirror. No special arrow type is required.',
      'An arrow can also encounter multiple mirrors during a single move. Each mirror evaluates the arrow\'s current direction rather than its original direction.',
    ],
    exampleLead: 'For example:',
    exampleSequence: 'Right → / → Up → \\ → Left',
    singleMirrorImage: {
      src: '/assets/aistudio/mirror_c110a363.png',
      alt: 'Single and chained reflection trajectory diagram with forward slash and backslash mirrors',
      caption: 'Reflection trajectory showing how each mirror redirects the current direction',
      aspect: 'landscape' as const,
    },
    twoMirrorsParagraph1:
      'The first mirror changes the direction from right to up. The second mirror then changes the new upward direction to the left.',
    twoMirrorsImage: {
      src: '/assets/aistudio/two_mirrors_71538c60.png',
      alt: 'Board diagram showing route planning with two mirror orientations',
      caption: 'Route planning involving multiple mirrors',
      aspect: 'square' as const,
    },
    closingParagraph:
      'This makes the order and orientation of mirrors important when planning a route. Players need to consider not only the arrow\'s initial direction but also how each reflection will affect its next movement.',
  },
  section34: {
    heading: '3.4 Level Design Potential',
    leadParagraph: 'The mechanic allows several difficulty levels:',
    bullets: [
      'Single Mirror: Introduces the reflection rule through one simple interaction.',
      'Multiple Mirrors: Requires players to calculate several consecutive direction changes.',
      'Complex Routes: Uses mirrors to redirect arrows into different areas of the board.',
      'Combined Challenges: Places mirrors among other obstacles to create more involved route-planning puzzles.',
    ],
    closingParagraphs: [
      'The mechanic can therefore be introduced gradually. Players first learn the basic reflection behavior before encountering more complicated arrangements.',
      'I think the possibility of combining multiple mirrors is particularly interesting. Even though the obstacle has a simple rule, changing the orientation and position of each mirror can create many different route combinations.',
    ],
    completedRouteImage: {
      src: '/assets/aistudio/Completed_route_involving_multiple_mirrors_2c92cfdc.png',
      alt: 'Completed route involving multiple mirrors placed across a larger dot grid',
      caption: 'Complex route example involving multiple mirrors',
      aspect: 'square' as const,
    },
  },
  section35: {
    heading: '3.5 Graphics',
    paragraphs: [
      'The mirror needs to communicate its orientation immediately.',
      'Its diagonal shape provides a visual indication of how the arrow will be redirected. The two orientations must be easy to distinguish, even when placed among multiple arrows and other board elements.',
      'I wanted the obstacle to feel like a natural part of the game rather than a separate interface element. It should be recognizable as a reflective surface while remaining visually consistent with the board.',
      'The arrow remains the main interactive object, while the mirror acts as an environmental element that modifies its route.',
      'The design should therefore remain visually clear without adding unnecessary decorative detail. Most importantly, players should be able to understand the mirror\'s orientation at a glance.',
    ],
    boardMirrorImage: {
      src: '/assets/aistudio/mirror_c110a363.png',
      alt: 'Mirror obstacle integrated visually in the dot-grid board environment',
      caption: 'Mirror visual clarity within the game board',
      aspect: 'landscape' as const,
    },
  },
  section36: {
    heading: '3.6 Particles & Special Effects',
    introParagraphs: [
      'The effects are intended to reinforce the interaction rather than simply decorate it.',
      'When an arrow contacts a mirror, a brief visual response emphasizes the reflection point. A subtle flash or sparkle can communicate the contact and make the interaction feel responsive.',
    ],
    contactEffectImage: {
      src: '/assets/aistudio/mirror_contact_effect_793a6367.png',
      alt: 'Mirror contact flash and ring highlight when an arrow reflects upward',
      caption: 'Contact flash effect at the point of reflection',
      aspect: 'portrait' as const,
    },
    postImageParagraphs: [
      'A short movement trail can also help players follow the arrow\'s trajectory. This becomes especially useful when multiple reflections occur during a single move, as the player needs to understand how the arrow travels across the board.',
      'The effects should remain short and readable. They should highlight the important moments without covering the arrow or making the board visually crowded.',
    ],
    feedbackLead: 'The main visual feedback would therefore consist of:',
    feedbackBullets: [
      'A brief flash or sparkle at the point of contact.',
      'A subtle effect when the arrow changes direction.',
      'A short trail that follows the arrow\'s movement.',
    ],
  },
  section37: {
    heading: '3.7 Animation Style',
    introParagraphs: [
      'The arrow should follow its actual calculated route rather than simply appearing at its final position.',
      'When the player selects an arrow, it moves smoothly along the board.',
      'At the moment of reflection:',
    ],
    reflectionSteps: [
      'The arrow approaches the mirror.',
      'Contact is visually emphasized.',
      'The arrow changes direction by 90 degrees.',
      'Its arrowhead rotates to match the new direction.',
      'It continues along the new route.',
    ],
    approachingImage: {
      src: '/assets/aistudio/arrow_getting_closer_aa1145e8.png',
      alt: 'Arrow with short dotted trail approaching a forward slash mirror',
      caption: '1. Arrow approaching the Mirror with movement trail',
      aspect: 'landscape' as const,
    },
    repeatParagraph: 'The same sequence repeats when the arrow encounters additional mirrors.',
    changingDirectionImage: {
      src: '/assets/aistudio/arrow_changing_direction_0d74fb82.png',
      alt: 'Arrow bending 90 degrees at the moment of mirror contact and reflection',
      caption: '2. Moment of contact and 90-degree direction change',
      aspect: 'portrait' as const,
    },
    continuityParagraphs: [
      'I think this is particularly important because the player needs to understand how the obstacle affects movement. Showing the complete route makes the mechanic easier to follow and makes each reflection feel more satisfying.',
      'The movement should feel continuous, with no sudden jumps or teleportation. The arrow should visibly reach the mirror, turn, and continue in its new direction.',
    ],
    sequentialImage: {
      src: '/assets/aistudio/sequential_mirrors_3affc7ab.png',
      alt: 'Arrow moving smoothly after first mirror toward a second mirror below',
      caption: '3. Continuous movement through consecutive reflections',
      aspect: 'portrait' as const,
    },
    exitParagraph:
      'When an arrow successfully exits the board, its movement should conclude naturally before it disappears.',
  },
  section38: {
    heading: '3.8 Final Prototype & Concept Selection',
    introParagraph:
      'Both concepts were developed into interactive prototypes and remain accessible through the accompanying website.',
    prototypeLabel: 'Interactive Prototype — Switch Gate & Mirror',
    prototypeUrl: 'https://emrekaanusta.github.io/Amaze-Go/',
    inspirationLabel: 'Inspiration Reference',
    inspirationUrl: 'https://amazego.dumlu.dev/',
    prototypePreviewImage: {
      src: '/assets/aistudio/final_prototype_review_cbbece8d.png',
      alt: 'Amaze GO! interactive prototype website preview showcasing the Mirror obstacle',
      caption: 'Interactive Prototype Website Preview',
      aspect: 'landscape' as const,
    },
    closingParagraphs: [
      'Although both concepts offer different ways to add new decisions to the game, I selected Mirror as the main proposal.',
      'The main reason is that Mirror expands the game\'s existing directional mechanic more directly. Players do not need to learn an entirely new interaction. They already understand how arrows move; they simply need to consider how the mirrors will change their routes.',
      'It also offers room for increasingly complex level designs through different mirror positions, orientations and combinations. Multiple reflections can create challenging puzzles while keeping the core rule relatively simple.',
      'Switch Gate remains available as an alternative prototype. It demonstrates another possible direction, but Mirror felt like the stronger extension of Amaze GO!\'s original gameplay.',
      'Overall, I believe Mirror adds a meaningful layer of route planning without taking the game too far away from what makes its core mechanic enjoyable.',
    ],
  },
};
