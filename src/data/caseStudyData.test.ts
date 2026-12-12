import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TASK_1_DATA, TASK_2_DATA, TASK_3_DATA } from './caseStudyData';

function extractTask1AndTask3LinesFromData(): { task1: string[]; task3: string[] } {
  const task1: string[] = [];
  task1.push(TASK_1_DATA.title);
  task1.push(TASK_1_DATA.intro);
  for (const game of TASK_1_DATA.games) {
    task1.push(game.heading);
    for (const block of game.blocks) {
      if (block.type === 'paragraph') {
        task1.push(block.text);
      }
    }
  }
  task1.push(TASK_1_DATA.takeaways.heading);
  task1.push(...TASK_1_DATA.takeaways.paragraphs);

  const task3: string[] = [];
  task3.push(TASK_3_DATA.title);
  task3.push(TASK_3_DATA.mainHeading);
  task3.push(...TASK_3_DATA.conceptsMeta);
  task3.push(TASK_3_DATA.section31.heading);
  task3.push(...TASK_3_DATA.section31.paragraphs);
  task3.push(TASK_3_DATA.section31.portalSubheading);
  task3.push(...TASK_3_DATA.section31.portalParagraphs);
  task3.push(TASK_3_DATA.section31.researchSubheading);
  task3.push(...TASK_3_DATA.section31.researchIntroParagraphs);
  task3.push(...TASK_3_DATA.section31.researchBullets);
  task3.push(TASK_3_DATA.section31.researchClosingParagraph);

  task3.push(TASK_3_DATA.section32.heading);
  task3.push(TASK_3_DATA.section32.conceptAHeading);
  task3.push(...TASK_3_DATA.section32.conceptAParagraphs);
  task3.push(TASK_3_DATA.section32.conceptBHeading);
  task3.push(...TASK_3_DATA.section32.conceptBParagraphs);

  task3.push(TASK_3_DATA.section33.heading);
  task3.push(...TASK_3_DATA.section33.introParagraphs);
  task3.push(TASK_3_DATA.section33.forwardSlashHeading);
  for (const row of TASK_3_DATA.section33.forwardSlashRows) {
    task3.push(`${row.incoming}| ${row.outgoing}`);
  }
  task3.push(TASK_3_DATA.section33.backslashHeading);
  for (const row of TASK_3_DATA.section33.backslashRows) {
    task3.push(`${row.incoming}| ${row.outgoing}`);
  }
  task3.push(...TASK_3_DATA.section33.postTableParagraphs);
  task3.push(TASK_3_DATA.section33.exampleLead);
  task3.push(TASK_3_DATA.section33.exampleSequence);
  task3.push(TASK_3_DATA.section33.twoMirrorsParagraph1);
  task3.push(TASK_3_DATA.section33.closingParagraph);

  task3.push(TASK_3_DATA.section34.heading);
  task3.push(TASK_3_DATA.section34.leadParagraph);
  task3.push(...TASK_3_DATA.section34.bullets);
  task3.push(...TASK_3_DATA.section34.closingParagraphs);

  task3.push(TASK_3_DATA.section35.heading);
  task3.push(...TASK_3_DATA.section35.paragraphs);

  task3.push(TASK_3_DATA.section36.heading);
  task3.push(...TASK_3_DATA.section36.introParagraphs);
  task3.push(...TASK_3_DATA.section36.postImageParagraphs);
  task3.push(TASK_3_DATA.section36.feedbackLead);
  task3.push(...TASK_3_DATA.section36.feedbackBullets);

  task3.push(TASK_3_DATA.section37.heading);
  task3.push(...TASK_3_DATA.section37.introParagraphs);
  task3.push(...TASK_3_DATA.section37.reflectionSteps);
  task3.push(TASK_3_DATA.section37.repeatParagraph);
  task3.push(...TASK_3_DATA.section37.continuityParagraphs);
  task3.push(TASK_3_DATA.section37.exitParagraph);

  task3.push(TASK_3_DATA.section38.heading);
  task3.push(TASK_3_DATA.section38.introParagraph);
  task3.push(TASK_3_DATA.section38.prototypeLabel);
  task3.push(TASK_3_DATA.section38.prototypeUrl);
  task3.push(TASK_3_DATA.section38.inspirationLabel);
  task3.push(TASK_3_DATA.section38.inspirationUrl);
  task3.push(...TASK_3_DATA.section38.closingParagraphs);

  return { task1, task3 };
}

test('Task 1 and Task 3 remain unchanged against verbatim baseline and Task 2 updates match requirements', () => {
  const rawPath = path.resolve(
    process.cwd(),
    'public/assets/aistudio/Paste_December_12__2026_-_12_30PM_f74ed4d2'
  );
  const rawText = fs.readFileSync(rawPath, 'utf-8');

  const baseLines = rawText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .filter((line) => !line.startsWith('[VISUAL') && !line.startsWith('[SCREENSHOT'))
    .filter((line) => line !== 'Incoming Direction| Outgoing Direction')
    .map((line) =>
      line
        .replace(/^#{1,4}\s+/, '')
        .replace(/^- /, '')
        .replace(/^\d+\.\s+(?=The arrow|Contact|The arrow changes|Its arrowhead|It continues)/, '')
    );

  const oldAutoScan =
    'I also noticed a recent change to the automatic scanning feature. When I first played the game, around two or three weeks earlier, it did not scan automatically in every level. It has since been added across all levels. This is a useful quality-of-life improvement because it makes the searching process smoother.';
  const newAutoScan =
    'I also noticed a recent change to the automatic scanning feature. When I first played the game, around two or three weeks earlier, it did not have an auto-scan feature. The feature has since been added across all levels. This is a useful quality-of-life improvement because it makes the searching process smoother.';

  const oldSeekItIntro =
    'Seek It is one of the games I enjoy playing in general, and I personally prefer its overall experience to Find ’Em All. Its scenes are built around recognizable themes and locations, with objects that generally fit the setting. Some targets can be difficult to spot, which gives the searching process a satisfying level of challenge.';
  const newSeekItIntro =
    'Seek It is one of the games I enjoyed playing. Its scenes are built around recognizable themes and locations, with objects that generally fit the setting. Some targets can be difficult to spot, which gives the searching process a satisfying level of challenge.';
  const addedSeekItThemes =
    'Another thing I liked about Seek It was the variety of themes used in its scenes. Some are inspired by recognizable films, characters, and pop-culture references, such as Titanic, The Little Mermaid, Taylor Swift, Totoro, and The Girl with the Dragon Tattoo. I found this approach interesting because players may come across themes they personally recognize or are already interested in. It also makes exploring each new scene more exciting, as you never know what kind of theme you might encounter next.';

  const sourceLines: string[] = [];
  for (const line of baseLines) {
    if (line === oldAutoScan) {
      sourceLines.push(newAutoScan);
    } else if (line === oldSeekItIntro) {
      sourceLines.push(newSeekItIntro);
      sourceLines.push(addedSeekItThemes);
    } else {
      sourceLines.push(line);
    }
  }

  const task2Start = sourceLines.indexOf('Task 2 — Word Game Evaluation');
  const task3Start = sourceLines.indexOf('TASK 3 — AMAZE GO!');
  assert.notEqual(task2Start, -1);
  assert.notEqual(task3Start, -1);

  const expectedTask1 = sourceLines.slice(0, task2Start);
  const expectedTask3 = sourceLines.slice(task3Start);
  const { task1, task3 } = extractTask1AndTask3LinesFromData();

  assert.deepEqual(task1, expectedTask1, 'Task 1 copy must remain completely unchanged');
  assert.deepEqual(task3, expectedTask3, 'Task 3 copy must remain completely unchanged');

  // Verify Task 2 requirements
  const { recommendation, evaluation } = TASK_2_DATA;
  assert.equal(
    recommendation.introParagraphs[1],
    'The existing bonus-word system encourages players to explore additional word combinations, but its reward is mainly currency-based. I think there is an opportunity to make this progression more useful to the main puzzle as well.'
  );
  assert.equal(
    recommendation.coreParagraph.includes('20-word threshold') &&
      recommendation.coreParagraph.includes('20 to 15 gold'),
    true
  );
  assert.deepEqual(recommendation.logicParagraphs, [
    'The selection logic would prioritize the longest unfinished word. First, the plane would reveal the first unrevealed letter of the longest eligible word. If multiple words have the same length, one of them would be selected. On each subsequent activation, the plane would again prioritize the longest unfinished word and reveal its first unrevealed letter.',
    'Each remaining unrevealed letter after the plane\'s reveal would give the player 1 gold.',
  ]);
  assert.equal(
    recommendation.closingParagraphs.includes(
      'More importantly, this direction fits what I like about Agave Games\' presentation. Its games already have modern visuals, smooth transitions, and polished interactions. A satisfying Paper Plane animation could build on these strengths while keeping Word Tiles simple and enjoyable.'
    ),
    true
  );

  assert.equal(evaluation.heading, 'How I Would Evaluate the Feature');
  assert.equal(
    evaluation.introParagraph,
    'I would evaluate the feature by looking at both engagement and its effect on level progression.'
  );
  assert.equal(evaluation.metricsLead, 'Some useful metrics would include:');
  assert.deepEqual(evaluation.metrics, [
    'Bonus words found per level',
    'Percentage of players reaching the 20-word reward',
    'Paper Plane reward activation rate',
    'Level completion rate',
    'Average number of hints used per level',
    'Player retention',
  ]);
  assert.equal(
    evaluation.closingParagraph,
    'I would also compare player behaviour before and after introducing the feature. This would help determine whether the Paper Plane makes bonus words more engaging without reducing the satisfaction of solving the main puzzle.'
  );

  const task2Json = JSON.stringify(TASK_2_DATA).toLowerCase();
  assert.equal(
    task2Json.includes('earliest unrevealed') || task2Json.includes('earliest letter'),
    false,
    'Task 2 must not contain outdated earliest-letter logic'
  );
});

test('all referenced image files exist on disk, Pinocchio screenshot is included in Seek It, and no Switch Gate screenshot is included', () => {
  const allSrcs: string[] = [];

  for (const game of TASK_1_DATA.games) {
    for (const block of game.blocks) {
      if (block.type === 'image') allSrcs.push(block.image.src);
    }
  }
  assert.equal(
    allSrcs.includes('/assets/aistudio/seek_it_pinoyo_game_page_5a42e776.jpeg'),
    true,
    'Pinocchio screenshot must be included in Seek It'
  );

  for (const game of TASK_2_DATA.games) {
    for (const block of game.blocks) {
      if (block.type === 'image') allSrcs.push(block.image.src);
    }
  }
  assert.equal(
    allSrcs.includes('/assets/aistudio/WhatsApp_Image_2026-12-12_at_13.11.51_806ec2d1.jpeg'),
    true,
    'Wordscapes core gameplay screenshot must be included'
  );
  assert.equal(
    allSrcs.includes('/assets/aistudio/wordscapes_progress_page_748a52b4.jpeg'),
    true,
    'Wordscapes environmental progression screenshot must remain included'
  );
  assert.equal(
    allSrcs.includes('/assets/aistudio/wordscapes_animal_217d1672.jpeg'),
    true,
    'Wordscapes Wildlife screenshot must remain included'
  );
  allSrcs.push(TASK_2_DATA.recommendation.design1.src);
  allSrcs.push(TASK_2_DATA.recommendation.design2.src);

  allSrcs.push(TASK_3_DATA.section31.portalImage.src);
  allSrcs.push(TASK_3_DATA.section32.mirrorArtworkImage.src);
  allSrcs.push(TASK_3_DATA.section33.singleMirrorImage.src);
  allSrcs.push(TASK_3_DATA.section33.twoMirrorsImage.src);
  allSrcs.push(TASK_3_DATA.section34.completedRouteImage.src);
  allSrcs.push(TASK_3_DATA.section35.boardMirrorImage.src);
  allSrcs.push(TASK_3_DATA.section36.contactEffectImage.src);
  allSrcs.push(TASK_3_DATA.section37.approachingImage.src);
  allSrcs.push(TASK_3_DATA.section37.changingDirectionImage.src);
  allSrcs.push(TASK_3_DATA.section37.sequentialImage.src);
  allSrcs.push(TASK_3_DATA.section38.prototypePreviewImage.src);

  assert.equal(
    TASK_3_DATA.section31.researchReferenceUrl,
    'https://amazego.dumlu.dev/',
    'Section 3.1 reference website URL must match requested URL'
  );

  assert.equal(
    allSrcs.includes('/assets/aistudio/WhatsApp_Image_2026-12-12_at_14.56.09_48390f53.jpeg'),
    true,
    'Find ’Em All interstitial ad screenshot must be included'
  );
  assert.equal(TASK_1_DATA.monetizationExperiment.groups.length, 3);
  assert.equal(TASK_1_DATA.monetizationExperiment.metrics.length, 5);
  assert.equal(
    TASK_1_DATA.monetizationExperiment.closingGoal,
    'The goal would be to find the right balance between early player experience and monetization, rather than simply reducing the number of ads.'
  );

  for (const faviconFile of [
    'public/favicon.svg',
    'public/favicon-32x32.png',
    'public/favicon-16x16.png',
    'public/apple-touch-icon.png',
  ]) {
    assert.equal(
      fs.existsSync(path.resolve(process.cwd(), faviconFile)),
      true,
      `Missing favicon asset: ${faviconFile}`
    );
  }

  for (const src of allSrcs) {
    assert.equal(src.includes('switch_gate'), false, 'Switch Gate screenshot must not be included');
    assert.equal(src.includes('closed_gate'), false, 'Closed Gate screenshot must not be included');
    const diskPath = path.resolve(process.cwd(), 'public', src.replace(/^\//, ''));
    assert.equal(fs.existsSync(diskPath), true, `Missing asset file: ${diskPath}`);
  }
});
