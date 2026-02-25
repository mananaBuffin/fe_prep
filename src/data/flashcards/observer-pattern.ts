import type { FlashcardSet } from '@/schemas/flashcard.schema'

export const observerPattern: FlashcardSet = {
  meta: {
    id: 'observer-pattern',
    title: 'Observer Pattern',
    description: 'How the Observer pattern works in JavaScript — subscribing, notifying, and use cases.',
    sourceUrl: 'https://www.patterns.dev/vanilla/observer-pattern/',
    tags: ['JavaScript', 'Design Patterns', 'Architecture'],
    createdAt: '2026-02-24',
  },
  cards: [
    {
      id: 'fc1',
      front: 'What is the **Observer Pattern**?',
      back: 'A design pattern where **observers** subscribe to an **observable** (subject), and the observable automatically notifies all subscribed observers whenever an event occurs.',
      hint: 'Think: pub/sub — one thing happens, many things react.',
    },
    {
      id: 'fc2',
      front: 'What are the three core methods of an Observable?',
      back: '- **`subscribe(fn)`** — adds an observer to the list\n- **`unsubscribe(fn)`** — removes an observer from the list\n- **`notify(data)`** — calls every subscribed observer with the given data',
    },
    {
      id: 'fc3',
      front: 'What internal state does a basic Observable hold?',
      back: 'An array of observer functions:\n```js\nconstructor() {\n  this.observers = [];\n}\n```\nSubscribers are pushed in and filtered out as needed.',
    },
    {
      id: 'fc4',
      front: 'How does `subscribe()` work in a typical Observable implementation?',
      back: '```js\nsubscribe(func) {\n  this.observers.push(func);\n}\n```\nIt simply appends the observer function to the internal array.',
    },
    {
      id: 'fc5',
      front: 'How does `unsubscribe()` work in a typical Observable implementation?',
      back: '```js\nunsubscribe(func) {\n  this.observers = this.observers\n    .filter(observer => observer !== func);\n}\n```\nIt uses reference equality to remove the specific function.',
      hint: 'You must pass the same function reference you used to subscribe.',
    },
    {
      id: 'fc6',
      front: 'How does `notify()` work in a typical Observable implementation?',
      back: '```js\nnotify(data) {\n  this.observers.forEach(observer => observer(data));\n}\n```\nIt iterates through all observers and calls each one with the provided data.',
    },
    {
      id: 'fc7',
      front: 'What is the relationship between **observers** and **observables** in terms of coupling?',
      back: 'They are **loosely coupled**. The observable only knows that observers are callable functions — it has no knowledge of what they do. Observers don\'t know about each other.',
    },
    {
      id: 'fc8',
      front: 'What design principles does the Observer Pattern support?',
      back: '- **Separation of concerns** — the observable handles event tracking; observers handle reactions independently\n- **Single Responsibility Principle** — each observer does one thing',
    },
    {
      id: 'fc9',
      front: 'Name three real-world use cases for the Observer Pattern.',
      back: '- **Event-based systems** — user interactions triggering multiple responses\n- **Asynchronous data handling** — notifying components when a download or fetch completes\n- **Real-time updates** — alerting parts of the UI when new messages or data arrive',
    },
    {
      id: 'fc10',
      front: 'What is a key **disadvantage** of the Observer Pattern?',
      back: 'If observers are complex or there are many of them, calling `notify()` can become a **performance bottleneck** — every notification synchronously runs all subscriber callbacks.',
      hint: 'Think about what happens when notify() is called with 1000 observers.',
    },
    {
      id: 'fc11',
      front: 'How does **RxJS** relate to the Observer Pattern?',
      back: 'RxJS is a library that implements the Observer Pattern at scale. It manages **sequences of events** using observables, and combines observer, iterator, and functional programming patterns.',
    },
    {
      id: 'fc12',
      front: 'What is the difference between an **observer** and a **subscriber**?',
      back: 'The terms are often used interchangeably. Both refer to the **function (or object) that reacts** when the observable calls `notify()`. "Subscriber" emphasises the act of signing up; "observer" emphasises the watching behaviour.',
    },
    {
      id: 'fc13',
      front: 'Why must you pass the **same function reference** to `unsubscribe()`?',
      back: 'The typical implementation removes observers using `filter` with strict equality (`===`). If you pass a new arrow function, it won\'t match the stored reference and the observer will **not** be removed.',
      hint: 'Store the function in a variable if you need to unsubscribe later.',
    },
  ],
}
