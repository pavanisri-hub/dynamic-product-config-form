# Dynamic Product Configuration Form

A responsive, accessible multi-step product configuration form built with React, TypeScript, and Vite.  
The app guides users through selecting a product type, configuring components, adding custom options, reviewing the summary, and simulating a final submission with loading and error states.

## Features

- Multi-step product configuration flow.
- Centralized state management using React Context + `useReducer`.
- Controlled form inputs.
- Step-level validation with inline error messages.
- Conditional rendering based on previous selections.
- Local persistence with `localStorage`.
- Simulated async submission with loading, success, and error states.
- Accessible keyboard-friendly interactions.
- Responsive UI for mobile, tablet, and desktop.
- Unit and integration tests with Vitest + React Testing Library.
- Dockerized production build using Nginx.

## Tech Stack

- React
- TypeScript
- Vite
- React Context API
- `useReducer`
- Vitest
- React Testing Library
- user-event
- Docker
- Nginx

## Project Structure

```txt
dynamic-product-config-form/
├─ Dockerfile
├─ nginx.conf
├─ .env.example
├─ README.md
├─ package.json
├─ vite.config.ts
├─ index.html
└─ src/
   ├─ main.tsx
   ├─ App.tsx
   ├─ state/
   │  ├─ initialState.ts
   │  ├─ types.ts
   │  ├─ actions.ts
   │  ├─ reducer.ts
   │  ├─ ConfigContext.tsx
   │  └─ selectors.ts
   ├─ components/
   │  ├─ layout/
   │  │  ├─ StepWrapper.tsx
   │  │  ├─ Stepper.tsx
   │  │  └─ NavigationButtons.tsx
   │  ├─ steps/
   │  │  ├─ ProductTypeStep.tsx
   │  │  ├─ ComponentConfigStep.tsx
   │  │  ├─ CustomizationStep.tsx
   │  │  ├─ ReviewAndSubmitStep.tsx
   │  │  └─ index.ts
   │  └─ common/
   │     ├─ TextInput.tsx
   │     ├─ NumberInput.tsx
   │     ├─ RadioGroup.tsx
   │     ├─ Checkbox.tsx
   │     └─ ErrorMessage.tsx
   ├─ hooks/
   │  └─ usePersistentConfig.ts
   ├─ utils/
   │  ├─ validationRules.ts
   │  ├─ storage.ts
   │  └─ submissionMock.ts
   ├─ styles/
   └─ tests/
      ├─ setup.ts
      ├─ state.test.ts
      ├─ validation.test.ts
      └─ formFlow.test.tsx
```

## Setup

### Prerequisites

- Node.js 18 or higher.
- npm.
- Docker, if you want to run the app in a container.

### Install dependencies

```bash
npm install
```

## Running Locally

### Start the development server

```bash
npm run dev
```

The app will be available at the local Vite URL, usually:

```bash
http://localhost:5173
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Running Tests

### Run all tests

```bash
npm test
```

### Run tests in watch mode

```bash
npm run test:watch
```

## Docker

This project includes a production Docker setup using a multi-stage build.

### Build the Docker image

```bash
docker build -t dynamic-product-config-form .
```

### Run the Docker container

```bash
docker run -p 8080:80 dynamic-product-config-form
```

After that, open:

```bash
http://localhost:8080
```

## State Management

The app uses **React Context + useReducer** as a Redux-like centralized state solution.

### Why this pattern was chosen

- It keeps all global form state in one place.
- It makes navigation and validation logic predictable.
- Reducers are pure and easy to test.
- State updates are immutable and follow one-way data flow.
- It avoids prop drilling across multiple steps and nested components.

### State shape

The main state includes:

- `currentStep`
- `formData`
- `validationErrors`
- `isSubmitting`
- `submissionError`

### Actions

Key actions include:

- `SET_FORM_DATA`
- `NEXT_STEP`
- `PREVIOUS_STEP`
- `SET_VALIDATION_ERRORS`
- `START_SUBMISSION`
- `SUBMISSION_SUCCESS`
- `SUBMISSION_FAILURE`
- `HYDRATE_STATE`
- `RESET_FORM`

## Validation Behavior

Each step validates before moving forward.

- Step 1 validates product type selection.
- Step 2 validates component fields.
- Step 3 validates customization rules.
- The Next button is disabled when validation errors exist.
- Validation errors are shown inline and announced to assistive technology.

## Conditional Rendering

Some fields are rendered dynamically based on user choices.

Examples:

- Selecting a product type influences the configuration flow.
- Engraving text appears only when engraving is enabled.
- Validation rules adapt to visible fields.

## Accessibility

The form is designed with accessibility in mind:

- Semantic HTML elements such as `form`, `section`, `fieldset`, `legend`, and `label`.
- Keyboard-accessible inputs and buttons.
- Visible focus handling.
- `aria-current="step"` on the active step indicator.
- `aria-invalid` and `aria-describedby` on invalid inputs.
- Error messages announced using `role="alert"`.
- Focus moves to the active step heading when the step changes.

## Persistence

The app saves progress to `localStorage` so users can refresh and continue later.

Stored state includes:

- `currentStep`
- `formData`

On app load, saved state is restored automatically.

## Simulated Submission

The final step simulates an async submission using `setTimeout`.

- Shows a loading message while submitting.
- Randomly succeeds or fails to demonstrate both states.
- Displays a success message on completion.
- Displays an error message if submission fails.

## Screenshots

Add your screenshots in a folder like:

```txt
docs/screenshots/
```

Recommended screenshots:

- Mobile view at 375px.
- Tablet view at 768px.
- Desktop view at 1440px.
- Validation error state.
- Final summary screen.
- Loading state.
- Submission success/error state.

Example paths you can reference in this README:

- `docs/screenshots/mobile.png`
- `docs/screenshots/tablet.png`
- `docs/screenshots/desktop.png`
- `docs/screenshots/validation.png`
- `docs/screenshots/summary.png`

## Environment Variables

Copy `.env.example` to `.env` if needed.

Example variables:

```env
VITE_STORAGE_KEY=product-config-state
VITE_SUBMISSION_DELAY_MS=2500
```

## Known Limitations

- Submission is simulated and not connected to a real backend.
- Submission success/failure is random for demonstration purposes.
- Component options and validation rules are intentionally simplified for the training task.

## Troubleshooting

### Build fails inside Docker

Ensure:

- All source files are committed.
- The project builds locally with `npm run build`.
- `nginx.conf` exists at the repo root.
- No invalid imports or missing files remain.

### Tests fail unexpectedly

Try:

```bash
npm test
```

If persistence affects tests, clear localStorage before running or in test setup.

## Commit Workflow

After major changes, commit and push to GitHub:

```bash
git add .
git commit -m "your message"
git push origin main
```

Suggested commit messages:

- `chore: scaffold Vite React TypeScript app`
- `feat: add centralized config state`
- `feat: implement multi-step navigation`
- `feat: add controlled form fields and validation`
- `feat: add persistence and accessibility improvements`
- `test: add reducer and form flow tests`
- `chore: add docker setup and documentation`

## License

This project is created for training and evaluation purposes.