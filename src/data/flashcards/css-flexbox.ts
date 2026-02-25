import type { FlashcardSet } from '@/schemas/flashcard.schema'

export const cssFlexbox: FlashcardSet = {
  meta: {
    id: 'css-flexbox',
    title: 'CSS Flexbox',
    description: 'Key flexbox properties, axes, and alignment concepts for layout interviews.',
    sourceUrl: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/',
    tags: ['CSS', 'Layout', 'Flexbox'],
    createdAt: '2026-02-24',
  },
  cards: [
    {
      id: 'fc1',
      front: 'What does `display: flex` do to an element\'s children?',
      back: 'It makes the element a **flex container**. Its direct children become **flex items** that are laid out along the main axis (row by default).',
      hint: 'Think about what changes for the children, not just the container.',
    },
    {
      id: 'fc2',
      front: 'What is the difference between the **main axis** and the **cross axis** in flexbox?',
      back: '- **Main axis**: the primary direction items flow (set by `flex-direction`). Default is horizontal (row).\n- **Cross axis**: perpendicular to the main axis. Default is vertical.',
      hint: 'flex-direction determines which axis is which.',
    },
    {
      id: 'fc3',
      front: 'What does `justify-content` control?',
      back: 'Alignment of flex items along the **main axis**.\n\nCommon values:\n- `flex-start` (default)\n- `flex-end`\n- `center`\n- `space-between`\n- `space-around`\n- `space-evenly`',
      hint: "Think 'justify = main axis'",
    },
    {
      id: 'fc4',
      front: 'What does `align-items` control?',
      back: 'Alignment of flex items along the **cross axis**.\n\nCommon values:\n- `stretch` (default)\n- `flex-start`\n- `flex-end`\n- `center`\n- `baseline`',
      hint: "Think 'align = cross axis'",
    },
    {
      id: 'fc5',
      front: 'What does `flex: 1` mean as shorthand?',
      back: '`flex: 1` expands to:\n```css\nflex-grow: 1;\nflex-shrink: 1;\nflex-basis: 0%;\n```\nThe item will **grow** to fill available space and **shrink** as needed, starting from a base size of 0.',
      hint: "It's shorthand for grow / shrink / basis.",
    },
    {
      id: 'fc6',
      front: 'How do you **center** an item both horizontally and vertically with flexbox?',
      back: 'On the container:\n```css\ndisplay: flex;\njustify-content: center; /* main axis */\nalign-items: center;     /* cross axis */\n```',
      hint: 'You need two properties — one per axis.',
    },
  ],
}
