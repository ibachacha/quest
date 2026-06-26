# FretQuest Sound Assets

This folder is the canonical location for sound files.

All sounds are currently **synthesised at runtime** via the Web Audio API inside
`src/lib/audio/AudioManager.ts`. No binary files are required.

## Swapping a sound for a real audio file

Open `AudioManager.ts` and find the method you want to replace.
For example, to replace the click sound with a real file:

```ts
// Before (synthesis)
private playClick() {
  const ctx = this.getCtx();
  const t = ctx.currentTime;
  this.tone(880, t, 0.07, "sine", 0.25);
}

// After (real file)
private playClick() {
  const audio = new Audio('/assets/sounds/click.mp3');
  audio.volume = this.prefs.sfxVolume;
  audio.play().catch(() => {/* blocked */});
}
```

## Recommended file names (for future use)

| Sound ID              | File                        |
|-----------------------|-----------------------------|
| click                 | click.mp3                   |
| pageTransition        | page-transition.mp3         |
| hover                 | hover.mp3                   |
| lessonStart           | lesson-start.mp3            |
| lessonComplete        | lesson-complete.mp3         |
| tryAgain              | try-again.mp3               |
| picksEarned           | picks-earned.mp3            |
| chestOpen             | chest-open.mp3              |
| coinCollect           | coin-collect.mp3            |
| celebrationSparkle    | celebration-sparkle.mp3     |
| bossEnter             | boss-enter.mp3              |
| bossVictory           | boss-victory.mp3            |
| bossFailure           | boss-failure.mp3            |
| rankingImproved       | ranking-improved.mp3        |
| profileOpen           | profile-open.mp3            |
| achievementUnlock     | achievement-unlock.mp3      |
| menuMusic             | menu-music.mp3 (loop)       |
