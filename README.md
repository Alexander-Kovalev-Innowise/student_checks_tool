# Student Checks Tool

Application for conducting theoretical checks for interns on predefined topics.

## Features

- Topic selection from available topics list
- Configuration of number of questions for discussion
- Random topic order
- Timer for tracking time spent on each topic
- Guiding questions for each topic
- Detailed statistics upon check completion

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd student_checks_tool
```

2. Install dependencies:
```bash
npm install
```

3. Run the application in development mode:
```bash
npm run dev
```

4. Open your browser and navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. On the main page, select topics for the check
2. Specify the number of questions for discussion
3. Click "Start check"
4. On the warning page, make sure the camera is set up and recording has started
5. Click "Start check" to begin
6. Answer questions for each topic using the guiding questions
7. Move to the next topic after completing the current one
8. After completing all topics, view the statistics

## Technologies

- Next.js 14
- React 18
- TypeScript
- Mantine UI
- CSS Modules
- i18n (Internationalization) - ready for extension to other languages
- ESLint (flat configuration)

## Project Structure

```
student_checks_tool/
├── app/
│   ├── page.tsx          # Main topic selection page
│   ├── page.module.css   # Main page styles
│   ├── warning/
│   │   ├── page.tsx      # Warning page
│   │   └── page.module.css
│   ├── check/
│   │   ├── page.tsx      # Check page with timer
│   │   └── page.module.css
│   ├── results/
│   │   ├── page.tsx      # Results page
│   │   └── page.module.css
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── data/
│   └── topics.ts         # Topic data with guiding questions
├── i18n/
│   ├── locales/
│   │   └── en.json       # English translations
│   ├── types.ts          # Translation types
│   └── index.ts          # i18n function exports
├── hooks/
│   └── useTranslation.ts # Hook for using translations
├── types/
│   ├── topic.ts          # TypeScript types
│   └── css-modules.d.ts  # CSS modules types
├── eslint.config.js      # ESLint configuration (flat config)
└── package.json
```

## Adding New Topics

To add new topics, edit the `data/topics.ts` file and add a new topic to the `allTopics` array:

```typescript
{
  id: 'unique-id',
  title: 'Topic Title',
  description: 'Topic description',
  guidingQuestions: [
    { id: 'q1', text: 'Question 1' },
    { id: 'q2', text: 'Question 2' },
    // ...
  ],
}
```

## Internationalization (i18n)

The application uses an internationalization system ready for extension to other languages. Currently, only English is supported.

### Using Translations in Components

```typescript
import { useTranslation } from '@/hooks/useTranslation';

export default function MyComponent(): JSX.Element {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('home.title')}</h1>
      <p>{t('home.subtitle')}</p>
    </div>
  );
}
```

### Translations with Parameters

```typescript
{t('warning.topicsSelected', { count: 5 })}
// Result: "You have selected 5 topics for discussion"
```

### Adding a New Language

1. Create a file `i18n/locales/[locale].json` with translations
2. Update `i18n/types.ts` to add the new language
3. Update `i18n/index.ts` to register the new language
