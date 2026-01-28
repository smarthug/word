# Word Shorts
## Problem

Many learners struggle to retain English vocabulary in long-term memory.
Even with repeated memorization, words are often forgotten quickly because they lack strong associative context.

Research and practical experience show that visual association significantly improves long-term memory retention. However, most vocabulary learning methods rely heavily on text-based repetition and fail to leverage this effect.

## Solution

Word Shorts addresses this problem by generating short, visually meaningful videos for each vocabulary word.

Using ComfyUI, the project creates short-form videos (Shorts) that visually represent the meaning and typical usage of a word.
By watching a small set of videos (around 10 per learning session) and understanding their context, learners naturally associate the visual scene with the word’s meaning.

This process allows vocabulary to be memorized implicitly and intuitively, rather than through forced repetition.

## Key Idea

* Vocabulary is reinforced through visual storytelling

* Short-form videos enhance long-term memory retention

* Understanding comes first, memorization follows naturally

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
