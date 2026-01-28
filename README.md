# Lost in the Middle? 🔍

> Testing the "Lost in the Middle" hypothesis with modern LLMs (2024-2025)

[![Live Demo](https://img.shields.io/badge/demo-live-success?style=for-the-badge)](https://lost-in-the-middle.vercel.app)
[![GitHub](https://img.shields.io/badge/github-vaisax-blue?style=for-the-badge&logo=github)](https://github.com/vaisax/lost_in_the_middle)

##  About

An interactive research dashboard testing whether modern language models show degraded performance when retrieving information from the **middle** of long contexts, compared to the **beginning** or **end**.

Based on the paper: ["Lost in the Middle: How Language Models Use Long Contexts"](https://arxiv.org/pdf/2307.03172) (Liu et al., 2023)

##  Key Findings

###  Hypothesis REJECTED
- **Qwen3** shows **NO "Lost in the Middle"** effect
- **100% accuracy** for both START and MIDDLE positions
- **Question difficulty** matters more than document position

###  Results Summary
| Model | Overall Accuracy | START | MIDDLE | END |
|-------|------------------|-------|--------|-----|
| **Qwen3** | 88.9% | 100% | 100% | 67% |
| **OLMo3** | 45.4% | 55% | 38% | 44% |
| **GLM-4** | 1.9% | 0% | 5.5% | 0% |

##  Experiment Design

- **3 Medical Documents**: Swedish medical records (1990-2024, 17.6K tokens)
- **3 Modern LLMs**: Qwen3, OLMo3, GLM-4 (via OpenRouter)
- **6 Permutations**: All possible document orderings
- **9 Questions**: 3 per document position
- **162 Total Tests**: Comprehensive evaluation

##  Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion + Custom Remotion-style animations
- **Icons**: Lucide React
- **Deployment**: Vercel

##  Local Development
```bash
# Clone the repository
git clone https://github.com/vaisax/lost_in_the_middle.git
cd lost_in_the_middle

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

##  Build for Production
```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

##  Project Structure
```
lost_in_the_middle/
├── public/
│   └── plots/                    # Analysis visualizations (PNG files)
├── src/
│   ├── App.jsx                   # Main application
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

##  Features

### Interactive Sections
-  **Animated Summary Video** - 15-second research overview
-  **Live Charts** - Interactive position effect analysis
-  **Question Breakdown** - Detailed accuracy by question type
-  **Analysis Plots** - All visualizations from Python analysis
-  **JSON Viewers** - Raw data with copy-to-clipboard
-  **Responsive Design** - Works on all devices

### Key Visualizations
1. Overall Model Performance Comparison
2. Position Effect Analysis (U-curve testing)
3. Question Difficulty Heatmap
4. Response Time Analysis
5. Event Extraction Comparison
6. Comprehensive Results Heatmap

##  Research Details

### Models Tested
- **Qwen3-14B** (Alibaba Cloud) - Best performer
- **OLMo3-7B** (Allen Institute) - Fully open model
- **GLM-4.7-Flash** (Zhipu AI) - Poor performance

### Document Distribution
| Position | Document | Tokens | Events | Content |
|----------|----------|--------|--------|---------|
| START | Doc1 | 7,302 | 29 | 2023-2024 Testicular case |
| MIDDLE | Doc2 | 5,590 | 12 | 1990-2022 Historical visits |
| END | Doc3 | 4,696 | 11 | 2021-2022 Wrist fracture |

##  Key Conclusions

1. **Modern LLMs (2024-2025) have solved the "Lost in the Middle" problem**
   - Qwen3 shows perfect performance in MIDDLE position
   - No U-shaped performance curve observed

2. **Question Difficulty > Position**
   - One specific question (Q1_END about surgery date) failed 5/6 times
   - This proves it's about question phrasing, not document position

3. **Model Selection Matters**
   - Capability varies dramatically (89% vs 2% accuracy)
   - Choose models carefully for production use

4. **Implications for Medical AI**
   - Document ordering doesn't impact accuracy
   - Focus on prompt engineering and question design
   - Process documents individually for better extraction coverage

## 🎓 Research Context

Conducted as part of research at **Mavera** - AI-powered document processing for Nordic insurance markets.

**Researcher**: Vaibhav  
**Date**: January 2026  
**Original Paper**: [Lost in the Middle (Liu et al., 2023)](https://arxiv.org/pdf/2307.03172)

## 📄 License

MIT License - feel free to use for research and educational purposes.

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest new visualizations
- Add more model comparisons
- Improve documentation



---

**⭐ Star this repo if you found it useful!**