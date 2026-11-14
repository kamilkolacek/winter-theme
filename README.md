# Winter Wonderland

A Classic Christmas look for the Claude desktop and mobile apps.

| Day | Night |
| --- | --- |
| ![Light mode: a waving snowman, decorated tree, gingerbread cottage and Santa's sleigh under a pale blue sky with falling snow](docs/scene-light.png) | ![Dark mode: the same scene at dusk under a sleepy crescent moon and twinkling stars](docs/scene-dark.png) |

*The scene is animated in the app: snow tumbles, lights blink, the snowman waves, chimney smoke puffs and the sleigh flies across the sky.*

- **Colors:** cream and pine green by day; by night a warm cocoa room lit with twinkle-light gold and candy colors.
- **Backdrop:** a cartoon winter scene. A snowman waves beside a decorated tree with blinking lights and a glowing star. Smoke puffs from a gingerbread cottage, a sleigh and reindeer fly across the sky, Christmas lights hang along the top, and chunky snowflakes tumble down. By day a smiling cloud floats overhead; at night a sleepy moon and twinkling stars come out. The art stays on screen at any window shape. If your system asks for reduced motion, the scene holds still.
- **Countdown:** the status line reads `🎄 N days to Christmas` and updates every hour, with a different festive emoji each day.
- **`/snow`:** turns the falling snow on or off. Use `/snow on` or `/snow off` to set it directly. Your choice is remembered across sessions.

The terminal and editor extensions don't draw themes, so only the countdown and `/snow` show up there.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install winter-wonderland --marketplace kamilkolacek/winter-theme
```

Answer `y` to add the marketplace, then press Enter to install at the user scope.

From a shell:

```bash
claude plugin install winter-wonderland --marketplace kamilkolacek/winter-theme
```

In the Claude desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, choose **Add marketplace** and enter `kamilkolacek/winter-theme`, then **Add plugin**.

See [INSTRUCTIONS.md](INSTRUCTIONS.md) for usage, file layout and customizing.

## License

MIT, see [LICENSE](LICENSE).
