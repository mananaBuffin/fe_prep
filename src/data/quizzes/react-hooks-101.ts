import type { Quiz } from '@/schemas/quiz.schema'

export const reactHooks101: Quiz = {
  meta: {
    id: 'react-hooks-101',
    title: 'React Hooks 101',
    description: 'Test your knowledge of React\'s core hooks and rules of hooks.',
    sourceUrl: 'https://react.dev/reference/react',
    tags: ['React', 'Hooks', 'JavaScript'],
    createdAt: '2026-02-24',
  },
  questions: [
    {
      id: 'q1',
      type: 'single',
      question: 'Which hook runs **after every render** by default (no dependency array)?',
      options: [
        { id: 'a', text: '`useMemo`' },
        { id: 'b', text: '`useEffect`' },
        { id: 'c', text: '`useRef`' },
        { id: 'd', text: '`useCallback`' },
      ],
      correctIds: ['b'],
      explanation:
        '`useEffect` with no dependency array runs after **every** render. Pass an empty array `[]` to run only on mount.',
    },
    {
      id: 'q2',
      type: 'single',
      question: 'What does `useRef` return?',
      options: [
        { id: 'a', text: 'A stateful value that triggers re-renders on change' },
        { id: 'b', text: 'A memoized value' },
        { id: 'c', text: 'A mutable object with a `.current` property that persists across renders' },
        { id: 'd', text: 'A DOM node directly' },
      ],
      correctIds: ['c'],
      explanation:
        '`useRef` returns `{ current: initialValue }`. Mutating `.current` does **not** cause a re-render, making it useful for imperative DOM access or storing previous values.',
    },
    {
      id: 'q3',
      type: 'multi',
      question: 'Which of the following are **Rules of Hooks**? Select all that apply.',
      options: [
        { id: 'a', text: 'Only call hooks at the top level of a React function' },
        { id: 'b', text: 'Hooks can be called inside loops or conditions' },
        { id: 'c', text: 'Only call hooks from React functions or custom hooks' },
        { id: 'd', text: 'Hooks must start with the word `use`' },
      ],
      correctIds: ['a', 'c'],
      explanation:
        'The two official Rules of Hooks are: (1) call hooks only at the **top level** (not inside loops, conditions, or nested functions), and (2) only call hooks from **React function components** or **custom hooks**.',
    },
    {
      id: 'q4',
      type: 'single',
      question: 'What is the correct way to update state based on the **previous** state value?',
      options: [
        { id: 'a', text: '`setCount(count + 1)`' },
        { id: 'b', text: '`setCount(prev => prev + 1)`' },
        { id: 'c', text: '`count++`' },
        { id: 'd', text: '`setState({ count: count + 1 })`' },
      ],
      correctIds: ['b'],
      explanation:
        'Using the functional updater form `setCount(prev => prev + 1)` guarantees you work with the **latest** state, even if multiple updates are batched. Direct mutation (`count++`) never works in React.',
    },
    {
      id: 'q5',
      type: 'multi',
      question: 'Which hooks can you use to **avoid re-running expensive computations** on every render?',
      options: [
        { id: 'a', text: '`useMemo`' },
        { id: 'b', text: '`useCallback`' },
        { id: 'c', text: '`useEffect`' },
        { id: 'd', text: '`useRef`' },
      ],
      correctIds: ['a', 'b'],
      explanation:
        '`useMemo` memoizes a **computed value**; `useCallback` memoizes a **function reference**. Both re-compute only when dependencies change. `useEffect` is for side effects, and `useRef` doesn\'t memoize computations.',
    },
  ],
}
