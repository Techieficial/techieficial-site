import type { Preview } from "@storybook/nextjs-vite";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import { inter, spaceGrotesk } from "../app/fonts";
import "../app/globals.css";


// Same font variables as app/layout.tsx, set on <html> so every story renders with the site fonts.
if (typeof document !== "undefined") document.documentElement.classList.add(inter.variable, spaceGrotesk.variable);

const preview: Preview = {
  parameters: {
    layout: "padded",
    nextjs: { appDirectory: true },
    controls: { matchers: { color: /(background|color)$/i } },
    // Fail the a11y panel (and npm run storybook:test) on any axe violation.
    a11y: { test: "error" },
    backgrounds: { disable: true },
  },
  decorators: [
    withThemeByDataAttribute({ themes: { light: "light", dark: "dark" }, defaultTheme: "light", attributeName: "data-theme" }),
    (Story) => (
      <div className="bg-bg text-ink">
        <Story />
      </div>
    ),
  ],
};

export default preview;
