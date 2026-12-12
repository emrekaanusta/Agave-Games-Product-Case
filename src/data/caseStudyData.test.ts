import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { TASK_1_DATA, TASK_2_DATA, TASK_3_DATA } from './caseStudyData';

function extractAllTextLinesFromData(): string[] {
  const lines: string[] = [];

  // Task 1
  lines.push(TASK_1_DATA.title);
  lines.push(TASK_1_DATA.intro);
  for (const game of TASK_1_DATA.games) {
    lines.push(game.heading);
    for (const block of game.blocks) {
      if (block.type === 'paragraph') {
        lines.push(block.text);
      }
    }
  }
  lines.push(TASK_1_DATA.takeaways.heading);
  lines.push(...TASK_1_DATA.takeaways.paragraphs);

  // Task 2
  lines.push(TASK_2_DATA.title);
  lines.push(...TASK_2_DATA.intro);
  lines.push(TASK_2_DATA.comparisonHeading);
  for (const game of TASK_2_DATA.games) {
    lines.push(game.heading);
    for (const block of game.blocks) {
      if (block.type === 'paragraph') {
        lines.push(block.text);
      }
    }
  }
  lines.push(TASK_2_DATA.observations.heading);
  lines.push(...TASK_2_DATA.observations.paragraphs);
  lines.push(TASK_2_DATA.recommendation.heading);
  lines.push(...TASK_2_DATA.recommendation.paragraphs);

  // Task 3
  lines.push(TASK_3_DATA.title);
  lines.push(TASK_3_DATA.mainHeading);
  lines.push(...TASK_3_DATA.conceptsMeta);
  lines.push(TASK_3_DATA.section31.heading);
  lines.push(...TASK_3_DATA.section31.paragraphs);
  lines.push(TASK_3_DATA.section31.portalSubheading);
  lines.push(...TASK_3_DATA.section31.portalParagraphs);
  lines.push(TASK_3_DATA.section31.researchSubheading);
  lines.push(...TASK_3_DATA.section31.researchIntroParagraphs);
  lines.push(...TASK_3_DATA.section31.researchBullets);
  lines.push(TASK_3_DATA.section31.researchClosingParagraph);

  lines.push(TASK_3_DATA.section32.heading);
  lines.push(TASK_3_DATA.section32.conceptAHeading);
  lines.push(...TASK_3_DATA.section32.conceptAParagraphs);
  lines.push(TASK_3_DATA.section32.conceptBHeading);
  lines.push(...TASK_3_DATA.section32.conceptBParagraphs);

  lines.push(TASK_3_DATA.section33.heading);
  lines.push(...TASK_3_DATA.section33.introParagraphs);
  lines.push(TASK_3_DATA.section33.forwardSlashHeading);
  for (const row of TASK_3_DATA.section33.forwardSlashRows) {
    lines.push(`${row.incoming}| ${row.outgoing}`);
  }
  lines.push(TASK_3_DATA.section33.backslashHeading);
  for (const row of TASK_3_DATA.section33.backslashRows) {
    lines.push(`${row.incoming}| ${row.outgoing}`);
  }
  lines.push(...TASK_3_DATA.section33.postTableParagraphs);
  lines.push(TASK_3_DATA.section33.exampleLead);
  lines.push(TASK_3_DATA.section33.exampleSequence);
  lines.push(TASK_3_DATA.section33.twoMirrorsParagraph1);
  lines.push(TASK_3_DATA.section33.closingParagraph);

  lines.push(TASK_3_DATA.section34.heading);
  lines.push(TASK_3_DATA.section34.leadParagraph);
  lines.push(...TASK_3_DATA.section34.bullets);
  lines.push(...TASK_3_DATA.section34.closingParagraphs);

  lines.push(TASK_3_DATA.section35.heading);
  lines.push(...TASK_3_DATA.section35.paragraphs);

  lines.push(TASK_3_DATA.section36.heading);
  lines.push(...TASK_3_DATA.section36.introParagraphs);
  lines.push(...TASK_3_DATA.section36.postImageParagraphs);
  lines.push(TASK_3_DATA.section36.feedbackLead);
  lines.push(...TASK_3_DATA.section36.feedbackBullets);

  lines.push(TASK_3_DATA.section37.heading);
  lines.push(...TASK_3_DATA.section37.introParagraphs);
  lines.push(...TASK_3_DATA.section37.reflectionSteps);
  lines.push(TASK_3_DATA.section37.repeatParagraph);
  lines.push(...TASK_3_DATA.section37.continuityParagraphs);
  lines.push(TASK_3_DATA.section37.exitParagraph);

  lines.push(TASK_3_DATA.section38.heading);
  lines.push(TASK_3_DATA.section38.introParagraph);
  lines.push(TASK_3_DATA.section38.prototypeLabel);
  lines.push(TASK_3_DATA.section38.prototypeUrl);
  lines.push(TASK_3_DATA.section38.inspirationLabel);
  lines.push(TASK_3_DATA.section38.inspirationUrl);
  lines.push(...TASK_3_DATA.section38.closingParagraphs);

  return lines;
}

test('verbatim report text matches source attachment plus exact requested updates', () => {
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

  // Apply the exact requested content updates to expected sourceLines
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

  const oldPaperPlaneLogic =
    'The selection logic would prioritize the earliest unrevealed letters. First, the plane would reveal the first unrevealed letter in an unfinished word. If all eligible words already have their first letters revealed, it would move to the second letters, and continue in the same way. Each remaining unrevealed letter after the plane\'s reveal would give the player 1 gold.';
  const newPaperPlaneLogic =
    'The selection logic would prioritize the longest unfinished word. First, the plane would reveal the first unrevealed letter of the longest eligible word. If multiple words are eligible at the same letter position, the longest word would be prioritized. Once all eligible words have their first letters revealed, the plane would move to the second letters, and continue in the same way. Each remaining unrevealed letter after the plane\'s reveal would give the player 1 gold.';

  const sourceLines: string[] = [];
  for (const line of baseLines) {
    if (line === oldAutoScan) {
      sourceLines.push(newAutoScan);
    } else if (line === oldSeekItIntro) {
      sourceLines.push(newSeekItIntro);
      sourceLines.push(addedSeekItThemes);
    } else if (line === oldPaperPlaneLogic) {
      sourceLines.push(newPaperPlaneLogic);
    } else {
      sourceLines.push(line);
    }
  }

  const dataLines = extractAllTextLinesFromData();

  assert.equal(
    dataLines.length,
    sourceLines.length,
    `Line count mismatch: data has ${dataLines.length}, source has ${sourceLines.length}`
  );

  for (let i = 0; i < sourceLines.length; i++) {
    assert.equal(dataLines[i], sourceLines[i], `Mismatch at index ${i}`);
  }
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
