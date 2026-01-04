# AGI Assessment Framework

A React application to evaluate AI models using the cognitive framework from the paper ["A Definition of AGI"](https://arxiv.org/abs/2510.18212) by Dan Hendrycks et al.

## Overview

This tool assesses AI models across **8 text-based cognitive sectors** based on CHC (Cattell-Horn-Carroll) theory:

| Sector | Description |
|--------|-------------|
| General Knowledge (K) | Factual understanding of the world |
| Fluid Reasoning (Gf) | Novel problem solving and logic |
| Crystallized Knowledge (Gc) | Acquired knowledge and comprehension |
| Quantitative Reasoning (Gq) | Mathematical concepts and problem solving |
| Reading & Writing (Grw) | Language proficiency |
| Short-Term Working Memory (Gsm) | Hold and manipulate information |
| Long-Term Storage & Retrieval (Glr) | Store and recall information |
| Processing Speed (Gs) | Quick cognitive task completion |

## Features

- **40 Assessment Questions** across 8 cognitive sectors
- **4 AI Provider Support**: DeepSeek, Google Gemini, Anthropic Claude, Mistral AI
- **Automated Scoring** with AI-based evaluation
- **Benchmark Comparison** with GPT-4 (27%) and GPT-5 (57%) scores from the paper
- **Radar Chart Visualization** of cognitive profiles
- **Export Results** as JSON

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

## Usage

1. Enter your API key for your preferred provider
2. Click "Test" to verify connection
3. Select the provider card
4. Click "Start Assessment"
5. View results with comparison to GPT-4/GPT-5 benchmarks

## Tech Stack

- React + Vite
- Tailwind CSS
- Recharts (radar chart)
- Lucide React (icons)

## Reference

Based on: [A Definition of AGI](https://arxiv.org/abs/2510.18212) - Dan Hendrycks et al.

> "AGI is an AI that can match or exceed the cognitive versatility and proficiency of a well-educated adult."
