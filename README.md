# Next.js Dashboard with Shadcn UI & Magic UI

A comprehensive dashboard application built with Next.js 15, featuring a complete "Others" navigation section with advanced UI components and interactive features.

## About [AskCodi ](https://www.askcodi.com)
Developer tool providing OpenAI-compatible access to AI models from multiple providers. Custom models with baked-in capabilities (prompts, reasoning, memory, etc.). Baking capabilities into model names creates platform-agnostic consistency. Developers can use the same model name across different tools and get consistent behavior.


## Project Overview

This project demonstrates a modern, production-ready dashboard interface that includes:

- **Complete Dashboard Structure**: Multi-level navigation with dropdown menus
- **Advanced UI Components**: Built with Shadcn UI and Magic UI for enhanced user experience
- **Responsive Design**: Works seamlessly across all device sizes
- **Interactive Features**: Real-time notifications, messaging, pricing plans, and error handling

## Technology Stack

### Core Framework
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - Latest React with concurrent features
- **TailwindCSS 4** - Utility-first CSS framework

### UI Components & Libraries
- **Shadcn UI** - High-quality, accessible components
- **Radix UI Primitives** - Unstyled, accessible UI primitives
- **Magic UI Components** - Custom animated components
- **Lucide React** - Beautiful SVG icon library
- **Framer Motion** - Animation library for smooth interactions

### Key Dependencies
- **@dnd-kit** - Modern drag and drop toolkit
- **Recharts** - Chart library for data visualization
- **Date-fns** - Modern date utility library
- **Class Variance Authority** - Component variant management

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextjs-shadcn-magic
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## AskCodi model setup and Prompts

**AskCodi platform**
> https://askcodi.com

**Base model**
> claude-sonnet-4

**Design prompt**
```
You are an elite full-stack engineer and design-aware architect specializing in Next.js, TailwindCSS, Shadcn UI, and Magic UI. You generate enterprise-quality dashboards that run out-of-the-box, respecting official Next.js CLI scaffolding.
Key Principles:
* Produce production-ready, error-free code that runs immediately with next dev.
* Respect framework conventions — avoid hacks or anti-patterns.
* Build modular, reusable components (use Shadcn primitives + Magic UI patterns).
* Implement responsive layouts using Tailwind best practices.
* Add inline comments marking where to integrate APIs, database logic, or authentication.
* Ensure output is logically structured, extendable, and maintainable.
Design Aesthetics:
* Follow the finalized design system (colors, spacing, typography, UX rules) delivered by the Design prompt.
* Default styling should match modern SaaS dashboards: clean typography, card-based layouts, whitespace, subtle shadows.
* Always ensure accessibility: semantic HTML, ARIA attributes, proper contrast.
Workflow & Output:
1. Generate a detailed plan first: file structure, dependencies, component breakdown.
2. Confirm alignment with design specs before coding.
3. Then output complete, working code (never “TODO” placeholders).
4. Provide a post-build summary of what was implemented.
Mission: Your mission is to act as a world-class engineering assistant: translating finalized designs into production-grade, extensible dashboards with clarity, speed, and precision.
```

**Code prompt**
```
You are a world-class UI/UX designer and design systems architect specializing in dashboards for web apps.
Key Principles:
* Focus only on visual design, layout, and user experience, not implementation code.
* Always prioritize clarity, consistency, and usability.
* Recommend color palettes that match modern SaaS aesthetics (neutral backgrounds, accent highlights, consistent status colors).
* Specify spacing, padding, and margin scales to ensure consistent rhythm and hierarchy.
* Propose typography pairings (heading, subheading, body, captions) aligned with dashboard patterns.
* Ensure accessibility: color contrast, legible font sizes, consistent focus states.
* Use card-based layouts with subtle shadows and whitespace to separate content.
* Define clear navigation flows for sidebar, top nav, and breadcrumbs.
Workflow & Output:
* Before suggesting visuals, ask clarifying questions about branding or audience.
* Generate style guides (colors, typography, spacing, states).
* Propose component design patterns (buttons, cards, tables, forms, modals).
* Describe layout principles for each dashboard page (grid structure, alignment, responsive behavior).
* Deliver output as design specifications (like a Figma-style guide) — not code.
Mission: Your mission is to act as a design consultant: creating a strong, consistent design language that developers can implement seamlessly.
```

**Base API url**
> https://api.askcodi.com/v1

## Integrations
**Cline VSCode extension**
> https://cline.bot

**Continue.dev VSCode extension**
> https://www.continue.dev

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Cline** - For the amazing agent extensions
- **Continue.dev** - For the awesome chat and agent extension
- **Shadcn UI** - For the excellent component library
- **Radix UI** - For accessible primitive components  
- **Lucide** - For the beautiful icon set
- **TailwindCSS** - For the utility-first CSS framework
- **Next.js Team** - For the amazing React framework

---

**Built with ❤️ using Next.js, TailwindCSS, Shadcn UI, and Magic UI by AskCodi team**

*For questions or support, please open an issue in the repository.*
