import { definePreview } from '@storybook/nextjs-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { manrope, playfair } from '../src/app/fonts';
import '../src/app/globals.css';

// layout.tsx у Storybook не працює, тому змінні шрифтів вішаємо на <html> тут.
document.documentElement.classList.add(playfair.variable, manrope.variable);

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 font-body text-body text-ink">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});