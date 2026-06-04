import { useState, useEffect, useRef } from "react";

const COURSE_DATA = {
  title: "AI Automation Specialist",
  subtitle: "From Zero to Expert in 12 Weeks",
  tagline: "No tech background needed. Just ambition.",
  modules: [
    {
      id: 1,
      title: "Introduction to AI & Automation",
      week: "Week 1",
      duration: "6 hours",
      tag: "Foundation",
      color: "#00D4AA",
      icon: "🤖",
      overview: "Before you automate anything, you need to understand what AI and automation actually are — not the sci-fi version, but the real, practical tools that businesses are using right now to save time, reduce errors, and scale operations. This module gives you that foundation.",
      sections: [
        {
          title: "What is Artificial Intelligence — Really?",
          content: `Forget robots and science fiction. In the real world, AI is software that can learn patterns from data and make decisions or predictions based on those patterns.

Think of it like this: imagine you hire a new employee. Over time, they read thousands of customer emails and learn how to respond to each type. AI does the same thing — but it can read millions of examples in seconds and never forgets.

**Three types of AI you'll use as an automation specialist:**

**1. Language AI (Like ChatGPT, Claude)**
These are AI systems trained on billions of pages of text. They can write, summarize, translate, answer questions, write code, and have conversations. You'll use these constantly.

**2. Workflow AI**
AI embedded inside automation tools like Zapier and Make.com. It helps you make decisions inside automated workflows — like "if this email is a complaint, route it to support; if it's a sales enquiry, route it to sales."

**3. Data AI**
AI that finds patterns in spreadsheets and databases — helping businesses predict which customers will leave, which products will sell, or which employees might need support.

**Why does this matter for you?**
As an AI Automation Specialist, you're not building AI from scratch. You're combining existing AI tools with automation platforms to build systems that run on autopilot.`,
        },
        {
          title: "What is Automation?",
          content: `Automation means using software to do repetitive tasks without human intervention.

**A simple real-world example:**
Without automation: A customer fills out a contact form → You manually copy their details into your CRM → You manually send a welcome email → You manually create a task for a salesperson to follow up.

With automation: Customer fills form → Everything else happens automatically in 2 seconds.

**The three levels of automation:**

**Level 1 — Rule-Based Automation**
"If X happens, do Y." Simple, predictable. Example: "When a new order comes in, send a confirmation email."

**Level 2 — Logic-Based Automation**
Multiple conditions and branching paths. Example: "If order is over ₦50,000 AND customer is a first-timer AND product is in stock, send a VIP welcome gift."

**Level 3 — AI-Powered Automation**
The workflow can understand unstructured information (like a customer message in natural language) and make intelligent decisions. Example: "Read this complaint email, determine the sentiment, categorize the issue, draft a response, and route it to the right team."

You will master all three levels in this course.`,
        },
        {
          title: "The AI Automation Ecosystem",
          content: `Here are the tools you'll master — think of them as your toolkit:

**The Big Three Automation Platforms:**
- **Zapier** — Most beginner-friendly. Huge library of app connections. Best for simpler workflows.
- **Make.com (formerly Integromat)** — Visual, powerful, handles complex logic. Best for mid-level to complex workflows.
- **n8n** — Open-source, highly customizable, great for technical workflows. Best for advanced users and developers.

**AI Tools You'll Use:**
- **ChatGPT / Claude / Gemini** — For language tasks: writing, summarizing, classifying, extracting data
- **OpenAI API** — The "engine" behind ChatGPT, usable directly inside automations
- **ElevenLabs** — AI voice generation
- **Midjourney / DALL-E** — AI image generation

**Data & Storage Tools:**
- **Airtable** — A database that looks like a spreadsheet. Perfect for automation backends.
- **Google Sheets** — Familiar, versatile, integrates everywhere
- **Notion** — Flexible workspace database

**Communication Tools You'll Automate:**
- Gmail / Outlook, Slack, WhatsApp Business, Telegram

**The Mental Model:**
Every automation has three parts:
1. **Trigger** — Something that starts the process ("A new form is submitted")
2. **Action(s)** — What happens next ("Add to CRM, Send email, Notify Slack")
3. **Data** — The information that moves between steps`,
        },
        {
          title: "Real-World Use Cases",
          content: `Here's where this gets exciting. These are real automations that businesses run today:

**For Small Businesses:**
- Customer enquiry → Auto-reply with FAQ + notify owner → Schedule follow-up reminder
- New Instagram DM → Capture lead → Add to email list → Send welcome sequence
- Invoice paid → Update accounting sheet → Send receipt → Archive invoice

**For HR Teams:**
- Job application received → Screen CV with AI → Send test to shortlisted candidates → Schedule interview
- Employee submits leave → Check team calendar → Approve/decline → Update attendance sheet → Notify manager

**For Sales Teams:**
- New lead from LinkedIn ad → Enrich with company data → Score lead → Assign to rep → Send personalized email

**For Content Creators:**
- Record a podcast → Auto-transcribe → Generate blog post → Create social media snippets → Schedule posts

**For E-commerce:**
- New order → Check inventory → Update stock → Notify warehouse → Send tracking info → Trigger review request 7 days later

Every single one of these is buildable by the end of this course.`,
        },
      ],
      project: {
        title: "Automation Opportunity Mapping",
        duration: "3–4 hours",
        difficulty: "Beginner",
        description: "Map out 10 real automation opportunities for a business of your choice. This project trains your ability to spot automation potential — the most valuable skill an AI Automation Specialist has.",
        deliverables: [
          "A structured document with 10 identified automation opportunities",
          "For each: trigger, actions, tools needed, estimated time saved per week",
          "Prioritization matrix (impact vs. effort)",
          "A 1-page 'Automation Vision' summary",
        ],
        guide: [
          {
            step: "Step 1: Pick a business (30 mins)",
            detail: "Choose a real or fictional business. Options: A small retail store, a recruitment agency, a dental clinic, a freelance design studio, a restaurant, or your own current employer. The more specific, the better.",
          },
          {
            step: "Step 2: List every repetitive task (45 mins)",
            detail: "Write down every task that happens repeatedly in that business. Think: daily tasks, weekly tasks, tasks triggered by customer actions, tasks triggered by internal events. Aim for at least 20 tasks. Examples: 'Customer calls to check order status', 'Manager sends weekly report manually', 'New employee gets system access after IT request'.",
          },
          {
            step: "Step 3: Filter for automation candidates (30 mins)",
            detail: "Go through your list and mark each task: GREEN = easily automatable (rule-based, repetitive, data-driven), YELLOW = automatable with AI (needs understanding/judgment), RED = human-only (requires empathy, creativity, physical presence). Focus on your GREEN and YELLOW tasks.",
          },
          {
            step: "Step 4: Design each automation (60 mins)",
            detail: "For each of your top 10, write: Trigger (what starts it?), Steps (what happens?), Tools (what platforms would you use?), Input data (what information does it need?), Output (what does it produce?), Time saved per week (estimate honestly).",
          },
          {
            step: "Step 5: Create your priority matrix (30 mins)",
            detail: "Draw a 2x2 grid. X-axis = Effort (Easy → Hard). Y-axis = Impact (Low → High). Plot each automation. Your top priority = High Impact + Low Effort (top-left quadrant). This tells you where to start when you build real systems later.",
          },
          {
            step: "Step 6: Write your Automation Vision (30 mins)",
            detail: "Write a 1-page summary: 'If I automated everything in my priority list, here is what this business would look like in 6 months.' Describe the hours saved, the customer experience improvement, the revenue potential. This trains your ability to sell automation to clients.",
          },
        ],
        tools: ["Google Docs or Notion (for documentation)", "Google Sheets or Airtable (for the matrix)", "No automation tools needed yet — this is a thinking exercise"],
        successCriteria: "You know you've succeeded when you can look at any business and immediately spot 5+ automation opportunities within 10 minutes.",
      },
      resources: [
        {
          type: "article",
          title: "What is AI? A Simple Explanation for Beginners",
          url: "https://www.ibm.com/topics/artificial-intelligence",
          source: "IBM",
          description: "Clear, jargon-free breakdown of AI types and real-world applications from one of the world's leading tech companies.",
        },
        {
          type: "article",
          title: "What is Business Process Automation?",
          url: "https://zapier.com/blog/business-process-automation/",
          source: "Zapier Blog",
          description: "Practical guide to understanding automation in a business context, with real examples across industries.",
        },
        {
          type: "video",
          title: "Zapier AI Tutorial for Beginners: Automation Made Simple 2026",
          url: "https://www.youtube.com/watch?v=BpMZTSmClmo",
          source: "YouTube — March 2026",
          description: "A beginner-friendly walkthrough of how modern automation tools connect apps, reduce manual work, and use AI — fully updated for 2026.",
        },
        {
          type: "video",
          title: "Prompt Engineering 2.0 Course (2026 Edition) — What AI Really Is",
          url: "https://www.youtube.com/watch?v=MYeBSy5eHBk",
          source: "YouTube — January 2026 · 1M+ views",
          description: "Updated from the original 1M-view course — covers how AI has evolved in 2026, what LLMs can now do, and how to get results from them immediately.",
        },
        {
          type: "article",
          title: "The State of Business Automation 2024",
          url: "https://zapier.com/blog/state-of-business-automation/",
          source: "Zapier Blog",
          description: "Data-backed report on how companies are using automation today — great for understanding the landscape you are entering.",
        },
        {
          type: "tool",
          title: "draw.io — Free Flowchart & Diagram Tool",
          url: "https://app.diagrams.net/",
          source: "diagrams.net",
          description: "The best free tool for drawing automation flowcharts and process maps. No account needed.",
        },
      ],
    },
    {
      id: 2,
      title: "Prompt Engineering & AI Productivity",
      week: "Week 2",
      duration: "6 hours",
      tag: "Core Skill",
      color: "#FF6B35",
      icon: "✍️",
      overview: "Prompt engineering is the art of giving AI the right instructions to get exactly what you want. It's the most important skill in AI automation — because every AI-powered workflow depends on it. A bad prompt gives you garbage. A great prompt gives you gold.",
      sections: [
        {
          title: "How AI Language Models Work (Simply)",
          content: `You don't need to understand the maths. Here's a useful mental model:

Imagine an extraordinarily well-read assistant who has read virtually everything ever written — books, articles, code, conversations. When you give them a task, they predict the most likely helpful response based on everything they've read.

**Key insight:** AI doesn't "think" the way humans do. It predicts. So your job is to create prompts that make the RIGHT response the most predictable one.

**This is why context matters so much:**
- "Write a report" → The AI has infinite possibilities. Result: generic.
- "Write a 300-word executive summary for the Head of HR at a Nigerian bank, summarizing Q3 employee attrition data, written in a professional but direct tone, highlighting the top 3 risk areas" → The AI has a narrow, clear target. Result: excellent.

**The three things AI is great at:**
1. **Generating** — Writing, coding, summarizing, translating
2. **Classifying** — Categorizing, labeling, routing, scoring
3. **Extracting** — Pulling structured data from unstructured text

All three are massively useful in automation.`,
        },
        {
          title: "The CRAFT Framework for Prompts",
          content: `Use this framework for every important prompt you write:

**C — Context**
Who is the AI? What situation is it in?
*"You are a customer service agent for a Nigerian fintech company called Kuda..."*

**R — Role / Responsibility**
What is the AI's specific job right now?
*"Your task is to read the following customer complaint and classify it into one of these categories: Billing Issue, Technical Problem, Account Access, General Enquiry."*

**A — Action**
What specific action should it take?
*"Return ONLY the category name, nothing else."*

**F — Format**
How should the output be structured?
*"Output as JSON: { 'category': '...', 'urgency': 'high/medium/low', 'sentiment': 'positive/neutral/negative' }"*

**T — Tone / Constraints**
Any restrictions or style requirements?
*"Do not make assumptions. If you cannot classify with confidence, return 'Unclear'."*

**Full Example Prompt:**
\'\'\`
You are a customer service classifier for a Nigerian bank.

Your task is to read the customer message below and extract key information.

Return your response in this exact JSON format:
{
  "category": "billing | technical | access | general",
  "urgency": "high | medium | low", 
  "sentiment": "positive | neutral | negative",
  "suggested_team": "billing_team | tech_support | security | general_support",
  "summary": "one sentence summary of the issue"
}

Rules:
- Return ONLY the JSON. No extra text.
- If urgency is unclear, default to "medium"
- High urgency = account blocked, fraud, money missing

Customer message: [INSERT MESSAGE HERE]
\'\'\`

This prompt works perfectly inside an automation — the JSON output can be parsed and used to route the message automatically.`,
        },
        {
          title: "Prompt Patterns Every Automator Must Know",
          content: `These are reusable prompt patterns you'll use again and again:

**Pattern 1: The Classifier**
Use case: Route, tag, or categorize incoming data
Template: "Classify the following [input] into one of these categories: [list]. Return only the category name."

**Pattern 2: The Extractor**
Use case: Pull structured data from messy text
Template: "Extract the following fields from the text below and return as JSON: [field list]. If a field is not found, return null."

**Pattern 3: The Transformer**
Use case: Convert content from one format/style to another
Template: "Rewrite the following [content] as a [target format]. Maintain the key information but [style instruction]."

**Pattern 4: The Evaluator**
Use case: Score or assess content
Template: "Rate the following [content] on a scale of 1-10 for [criteria]. Return a JSON object with: score, reasoning (max 2 sentences), and recommendation."

**Pattern 5: The Generator**
Use case: Create content based on structured input
Template: "Using the following data: [data], write a [content type] for [audience]. Tone: [tone]. Length: [length]. Include: [requirements]."

**Pattern 6: The Chain**
Use case: Multi-step processing
Template: "Step 1: [task]. Step 2: Using the result from Step 1, [next task]. Return only the final result."

**Prompt Chaining in Automation:**
Instead of one huge prompt, break complex tasks into a chain:
Prompt 1: Extract key info from email → Prompt 2: Classify the extracted info → Prompt 3: Generate a response using the classification`,
        },
        {
          title: "Building Your AI Prompt Library",
          content: `A prompt library is your competitive advantage. It's a collection of tested, optimized prompts organized by use case.

**How to structure your library:**
Use Notion or Airtable with these fields:
- Prompt Name
- Category (Classify / Extract / Generate / Transform / Evaluate)
- Use Case
- The Prompt (with [PLACEHOLDERS] for variables)
- Sample Input
- Sample Output
- Notes / Variations

**Essential prompts to build this week:**

1. **Email Classifier** — Classifies emails by type and urgency
2. **Lead Qualifier** — Scores leads from form submissions
3. **Complaint Handler** — Extracts complaint details and suggests response
4. **Meeting Notes Processor** — Converts raw meeting notes to structured action items
5. **CV Screener** — Extracts key info from CVs and scores against job criteria
6. **Social Post Generator** — Creates platform-specific posts from a brief
7. **Data Cleaner** — Standardizes messy data (names, phone numbers, addresses)
8. **FAQ Matcher** — Matches a question to the closest FAQ answer
9. **Sentiment Analyzer** — Returns sentiment + key themes from text
10. **Summary Generator** — Condenses long content for specific audiences

**The secret to great prompts: Iteration**
Never expect perfection on the first try. Test → Identify failure modes → Add constraints → Test again. Professional prompt engineers iterate 10-20 times per critical prompt.`,
        },
      ],
      project: {
        title: "AI Workflow Assistant",
        duration: "4–5 hours",
        difficulty: "Beginner",
        description: "Build a personal AI assistant — a prompt library of 10 production-ready prompts for a specific business context. These prompts will become the intelligence layer in your future automations.",
        deliverables: [
          "10 fully tested, documented prompts in a structured library",
          "Sample inputs and outputs for each prompt",
          "A 'Prompt Design Document' explaining your choices",
          "One bonus: a prompt chain (2-3 prompts working in sequence)",
        ],
        guide: [
          {
            step: "Step 1: Choose your business context (15 mins)",
            detail: "Pick a business type you'll build for: e-commerce store, HR department, customer service team, real estate agency, or a content creation business. All 10 prompts should be designed for this context. This makes your library coherent and immediately usable.",
          },
          {
            step: "Step 2: Set up your prompt library in Notion or Airtable (20 mins)",
            detail: "Create a database with columns: Name, Category, Use Case, Prompt Template, Sample Input, Sample Output, Status (Draft/Tested/Production), Notes. If using Notion, create a table view and a gallery view (gallery shows your sample outputs nicely).",
          },
          {
            step: "Step 3: Write your 10 prompts using CRAFT (2 hours)",
            detail: "For each prompt: Draft using CRAFT framework → Test with 3 different inputs → Note where it fails → Refine → Test again. Don't rush this step. One well-tested prompt is worth ten untested ones. Suggested prompts for e-commerce: Order Complaint Handler, Product Review Analyzer, Abandoned Cart Email Writer, Customer Profile Extractor, Return Request Classifier, Product Description Writer, Support Ticket Router, Inventory Alert Summarizer, Customer Feedback Summarizer, FAQ Responder.",
          },
          {
            step: "Step 4: Build your prompt chain (60 mins)",
            detail: "Design a 3-step chain. Example for HR: Step 1 (CV Extractor) — Extract name, experience years, skills, education from CV text. Step 2 (Candidate Scorer) — Using the extracted data, score the candidate 1-10 against job requirements. Step 3 (Interview Question Generator) — Based on the score and profile, generate 5 tailored interview questions. Test this chain end-to-end with 2 different CVs.",
          },
          {
            step: "Step 5: Document your Prompt Design Decisions (45 mins)",
            detail: "For your 3 most important prompts, write a short explanation: What problem does this solve? What did you try that didn't work? What constraints did you add and why? What edge cases does it handle? This is what separates professionals from amateurs — the ability to explain your design decisions.",
          },
        ],
        tools: ["ChatGPT (free tier works)", "Claude.ai (free tier works)", "Notion or Airtable (free tier)", "Google Docs for documentation"],
        successCriteria: "You know you've succeeded when you can give your prompt library to someone else, they can use it without your help, and it produces consistent, useful outputs.",
      },
      resources: [
        {
          type: "article",
          title: "Prompt Engineering Guide — The Definitive Reference",
          url: "https://www.promptingguide.ai/",
          source: "PromptingGuide.ai",
          description: "The most comprehensive free prompt engineering resource available. Covers all major techniques with examples.",
        },
        {
          type: "article",
          title: "OpenAI Prompt Engineering Best Practices",
          url: "https://platform.openai.com/docs/guides/prompt-engineering",
          source: "OpenAI Docs",
          description: "Official guidance from OpenAI on writing effective prompts — directly from the people who built ChatGPT.",
        },
        {
          type: "video",
          title: "Prompt Engineering 2.0 Course (2026 Edition)",
          url: "https://www.youtube.com/watch?v=MYeBSy5eHBk",
          source: "YouTube — January 2026 · 1M+ views on original",
          description: "The 2026 update to one of the most-watched prompt engineering courses ever made. Covers new techniques including context engineering and flow engineering.",
        },
        {
          type: "video",
          title: "Prompt Engineering Full Course 2026 [FREE] — Simplilearn",
          url: "https://www.youtube.com/watch?v=xdbwe9R0NHo",
          source: "YouTube — February 2026",
          description: "Comprehensive 2026 prompt engineering course covering all major techniques: zero-shot, few-shot, chain-of-thought, and structured output prompting.",
        },
        {
          type: "article",
          title: "How to Write AI Prompts That Actually Work",
          url: "https://zapier.com/blog/ai-prompts/",
          source: "Zapier Blog",
          description: "Practical prompt writing guide with business-focused examples perfect for automation contexts.",
        },
        {
          type: "tool",
          title: "PromptPerfect — AI Prompt Optimizer",
          url: "https://promptperfect.jina.ai/",
          source: "Jina AI",
          description: "Paste your prompt and get an AI-optimized version. Great for testing and learning from improvements.",
        },
      ],
    },
    {
      id: 3,
      title: "Automation Thinking & Workflow Design",
      week: "Week 3",
      duration: "6 hours",
      tag: "Foundation",
      color: "#7B61FF",
      icon: "🗺️",
      overview: "Before touching any automation tool, you must be able to design workflows on paper. This module teaches you to think like a systems designer — breaking business processes into logical steps that can be automated. This skill makes everything else easier.",
      sections: [
        {
          title: "Process Mapping: See the Invisible",
          content: `Most business processes are invisible — they exist in people's heads and habits. Your first job is to make them visible.

**How to map any business process:**

1. **Name the process** — "Customer onboarding", "Invoice processing", "Lead follow-up"
2. **Define the trigger** — What event starts this process? A form submission, an email, a payment, a calendar date?
3. **List every step** — Ask "then what?" after each step until you reach a clear endpoint
4. **Identify the actors** — Who or what does each step? (Human, system, or both)
5. **Identify the data** — What information is created, used, or moved at each step?
6. **Find the pain points** — Where do things slow down, get lost, or require manual effort?

**Process Mapping Exercise:**
Let's map "Handling a customer support email":
- Trigger: Customer sends email to support@company.com
- Step 1: Someone notices the email (often delayed)
- Step 2: Person reads the email
- Step 3: Person decides what type of issue it is
- Step 4: Person finds the right team/person to handle it
- Step 5: Person forwards to that team
- Step 6: Team member reads the forwarded email
- Step 7: Team member researches and writes response
- Step 8: Response sent to customer
- Step 9: (Sometimes) Update CRM or ticketing system

**Automation opportunities immediately visible:**
Steps 1, 3, 4, 5, 9 can be fully automated. Steps 7-8 can be partially automated with AI-drafted responses.`,
        },
        {
          title: "Automation Architecture: Triggers, Actions, Logic",
          content: `Every automation you ever build has the same fundamental structure:

**TRIGGER → (CONDITIONS) → ACTIONS → (ERROR HANDLING)**

**Triggers — What starts the automation?**
- **Event-based**: New email received, form submitted, file uploaded, payment received
- **Schedule-based**: Every morning at 8am, every Monday, first day of month
- **Data-based**: When a record changes, when a value exceeds a threshold
- **Manual**: A human presses a button or sends a command

**Conditions — Should the automation proceed?**
Conditions filter your trigger to only run the automation when it makes sense:
- If email is from a known domain
- If order value is over ₦10,000
- If lead score is above 70
- If status is "Approved"

**Actions — What happens?**
Actions are the steps that execute. They can be:
- **Create** — New record, new email, new file
- **Update** — Change a value in a database
- **Send** — Email, Slack message, WhatsApp notification
- **Find** — Look up data in another system
- **Transform** — Process data through AI, format it, calculate it

**Data Mapping — How information flows:**
At each step, data from previous steps is available. You "map" it:
- Step 1 creates: '{customer_name, email, order_id, amount}'
- Step 2 uses: 'customer_name' to personalize, 'email' to send to, 'amount' to check threshold

This data flow is the core of automation design.`,
        },
        {
          title: "Designing for Reliability",
          content: `Amateur automations break. Professional automations handle failure gracefully.

**Common failure points:**
- The trigger fires but the expected data is missing or malformed
- An external service (API, email provider) is temporarily down
- The data doesn't match what the automation expects
- An AI prompt returns unexpected output
- Duplicate triggers fire twice

**Design principles for robust automations:**

**1. Validate your data early**
Add a condition at the start: "If required field is empty, stop and notify admin." Better to fail early than corrupt your data.

**2. Build in error notifications**
Every important automation should have: "If this step fails, send me a Slack/email notification with the error details."

**3. Use idempotency where possible**
Design actions so running them twice doesn't cause double-damage. Example: Instead of "Add 1 to counter," use "Set counter to [calculated value]."

**4. Log everything important**
Create a simple log in Google Sheets or Airtable: date, automation name, status (success/fail), key data processed. This helps you debug and audit.

**5. Test with bad data**
Intentionally send malformed inputs. What happens if the email field is empty? What if a number is sent where text is expected? Build guardrails.

**Automation Documentation Template:**
Every automation should have a README:
- Name and purpose
- Trigger description
- Step-by-step flow
- Data inputs and outputs
- Error handling
- Last tested date
- Owner`,
        },
      ],
      project: {
        title: "Workflow System Design",
        duration: "4 hours",
        difficulty: "Beginner-Intermediate",
        description: "Design three complete automation systems — from scratch, on paper — before building anything. This forces you to think through logic, data flow, and edge cases. Professional automators always design before they build.",
        deliverables: [
          "Three complete automation blueprints (flowcharts + documentation)",
          "Data flow diagram for each automation",
          "Error handling plan for each",
          "Implementation checklist (tools, accounts, APIs needed)",
        ],
        guide: [
          {
            step: "Step 1: Choose your three automation scenarios (20 mins)",
            detail: "Pick three from this list (or create your own): (A) New customer lead from website form → CRM + welcome email + sales rep notification. (B) Job application received → AI CV screening → shortlist notification + rejection email. (C) Social media mention → Sentiment analysis → Route to PR or support team. (D) Monthly report → Pull data from sheets → Generate AI summary → Email to leadership. (E) New order → Inventory check → Fulfillment notification → Customer tracking email.",
          },
          {
            step: "Step 2: Draw the flowchart for each (90 mins total)",
            detail: "Use draw.io (free, browser-based), Miro, or even pen and paper. For each automation: Start with the trigger (use a rounded rectangle). Add decision diamonds for conditions (YES/NO branches). Add rectangles for actions. Add a terminator shape at the end. Use arrows to show flow. Color-code: green = automated, yellow = AI-assisted, red = human review needed.",
          },
          {
            step: "Step 3: Create the data flow diagram (45 mins)",
            detail: "Separately from the flowchart, trace the data. For each automation: List every piece of data that enters the system (what the trigger provides). At each step, list: data consumed, data created, data passed forward. At the end, list: where does all data end up? This diagram reveals gaps — places where you need data that you haven't defined how to get.",
          },
          {
            step: "Step 4: Write the error handling plan (30 mins)",
            detail: "For each automation, answer: What are the 3 most likely failure points? What happens to the user/customer if this fails silently? How will you be notified of failures? What's the manual fallback if the automation is broken? This exercise is what experienced automation architects do — and most beginners skip it.",
          },
          {
            step: "Step 5: Create implementation checklists (35 mins)",
            detail: "For each automation, list every tool, account, and permission you'd need: Platform accounts (Zapier/Make/n8n), App connections (Gmail, CRM, Slack), API keys needed, Webhooks to set up, Test data available, Stakeholder sign-off needed. This checklist is what you'd hand to a client or employer before starting the build.",
          },
        ],
        tools: ["draw.io (free) or Miro", "Google Docs for documentation", "No automation platforms needed yet"],
        successCriteria: "Someone else should be able to read your designs and build the automation without asking you questions.",
      },
      resources: [
        {
          type: "article",
          title: "Business Process Mapping: A Complete Guide",
          url: "https://www.process.st/business-process-mapping/",
          source: "Process Street",
          description: "Step-by-step guide to mapping business processes before automating them — essential reading before building anything.",
        },
        {
          type: "article",
          title: "Workflow Automation Design Patterns",
          url: "https://zapier.com/blog/workflow-automation/",
          source: "Zapier Blog",
          description: "Real-world design patterns for structuring automation workflows — triggers, actions, filters, and logic explained clearly.",
        },
        {
          type: "video",
          title: "How to Use Zapier in 2026: Complete Setup & Strategy",
          url: "https://www.youtube.com/watch?v=AqVB9ZU9cGg",
          source: "YouTube — January 2026",
          description: "Covers workflow strategy and design thinking before building — how to map a process, identify automation points, and structure your first Zap end to end.",
        },
        {
          type: "video",
          title: "What is n8n? Complete Beginner's Guide to Workflow Automation in 2026",
          url: "https://www.youtube.com/watch?v=GEMl9ExpKjM",
          source: "YouTube — February 2026",
          description: "Explains the systems thinking behind workflow automation — triggers, actions, logic, and how all parts connect — before you write a single automation step.",
        },
        {
          type: "article",
          title: "Webhook vs Polling: Which Should You Use?",
          url: "https://zapier.com/blog/what-are-webhooks/",
          source: "Zapier Blog",
          description: "Clear explanation of the two ways automations can be triggered — and when to use each.",
        },
        {
          type: "tool",
          title: "Miro — Visual Collaboration & Workflow Mapping",
          url: "https://miro.com/",
          source: "Miro",
          description: "Free online whiteboard for drawing workflow diagrams and automation blueprints collaboratively.",
        },
      ],
    },
    {
      id: 4,
      title: "Automation with Zapier",
      week: "Week 4",
      duration: "8 hours",
      tag: "Build",
      color: "#FF4F00",
      icon: "⚡",
      overview: "Zapier is the most widely-used automation platform in the world — and the most beginner-friendly. You'll build your first real, live automations this week. By the end, you'll have a working sales automation system that real businesses pay thousands of dollars for.",
      sections: [
        {
          title: "Getting Started with Zapier",
          content: `Zapier connects over 6,000 apps without requiring any coding. The core concept: a **Zap** is an automated workflow. Each Zap has one trigger and one or more actions.

**Setting Up:**
1. Create a free account at zapier.com (the free plan allows 5 Zaps and 100 tasks/month — enough to learn)
2. Navigate to "Create a Zap"
3. You'll see the workflow builder — trigger on the left, actions flowing to the right

**Understanding Zapier's Core Concepts:**

**Trigger Apps** — The app that starts your Zap (e.g., Google Forms, Typeform, Gmail, Stripe, Calendly)

**Action Apps** — The app(s) that respond (e.g., Gmail, Slack, Google Sheets, HubSpot, Notion)

**Tasks** — Each time a Zap runs and completes an action, it uses one task. Free plan = 100 tasks/month.

**Filters** — Conditions that determine if a Zap should continue. Example: "Only continue if email contains 'urgent'"

**Paths** — Like an if/else fork in the road. Path A for one condition, Path B for another.

**Formatter** — A built-in tool to transform data (format dates, split text, do math, clean up strings)

**Delay** — Wait X minutes/hours/days before the next step

**Code by Zapier** — Write simple Python or JavaScript if you need custom logic`,
        },
        {
          title: "Building Your First Zap: Step by Step",
          content: `**Zap #1: Form Submission → Google Sheets + Email Notification**

This is the "Hello World" of automation. Let's build it together.

**What it does:** When someone fills out a Google Form, their details are added to a Google Sheet AND you get an email notification.

**Step 1: Create your trigger**
- Click "Create Zap"
- Search for "Google Forms"
- Select trigger: "New Response in Spreadsheet"
- Connect your Google account
- Select your form
- Click "Test trigger" — Zapier will look for a recent form submission to test with

**Step 2: Add your first action — Google Sheets**
- Click the "+" button
- Search "Google Sheets"
- Select action: "Create Spreadsheet Row"
- Connect your Google account
- Select your target spreadsheet and sheet tab
- Map the fields: First Name → Form field "Name", Email → Form field "Email", etc.
- Test the action — a row should appear in your sheet

**Step 3: Add your second action — Email**
- Click "+" again
- Search "Email by Zapier" (the simplest email option)
- Select: "Send Outbound Email"
- To: your email address
- Subject: "New form submission from [Name]"
- Body: "Name: [Name] | Email: [Email] | Message: [Message]"
- Test and verify

**Step 4: Turn it on**
- Toggle the Zap from "Off" to "On"
- Submit a test form — watch it all happen automatically!

**Congratulations. You just built a real automation.**`,
        },
        {
          title: "Advanced Zapier: Filters, Paths & Formatter",
          content: `**Using Filters:**
Filters let your Zap only continue if certain conditions are met.

Example: Lead scoring filter
- Trigger: New Google Form response
- Filter: "Budget" field contains "above ₦500,000"
- Action: Only THEN notify the senior sales rep

How to add a filter:
- Click "+" between your trigger and action
- Select "Filter"
- Set condition: [Field] [contains/equals/greater than/etc.] [value]

**Using Paths:**
Paths create branching logic — different things happen based on different conditions.

Example: Customer type routing
- Trigger: New form submission
- Path A: If "Customer Type" = "Enterprise" → Notify enterprise team + create CRM deal + schedule demo call
- Path B: If "Customer Type" = "SME" → Add to email nurture sequence + send free resource

**Using Formatter:**
Formatter transforms data. Most used functions:

- **Text > Capitalize** — "john smith" → "John Smith"
- **Text > Split Text** — "John Smith" → ["John", "Smith"]
- **Numbers > Format Number** — 1000000 → "1,000,000" or "₦1M"
- **Date/Time > Format Date** — Unix timestamp → "Monday, 3 June 2026"
- **Utilities > Lookup Table** — Map values: "Lagos" → "NG", "London" → "UK"

**Webhooks (Advanced):**
Webhooks allow any app to trigger your Zap — even apps not in Zapier's library.

A webhook is a URL that "catches" data sent to it.
- Add "Webhooks by Zapier" as your trigger
- Select "Catch Hook"
- Zapier gives you a unique URL
- Configure your app to send data to that URL
- Zapier catches it and runs your workflow`,
        },
      ],
      project: {
        title: "Sales Automation System",
        duration: "5–6 hours",
        difficulty: "Intermediate",
        description: "Build a complete end-to-end sales automation system using Zapier. This is a real system that businesses use — it captures leads, qualifies them, notifies the right people, and tracks everything automatically.",
        deliverables: [
          "Live Zapier workflow with 3+ connected steps",
          "Lead capture form (Google Forms or Typeform)",
          "Automated lead tracking sheet (Google Sheets)",
          "Automated email notifications",
          "Lead qualification filter",
          "Documentation of the complete system",
        ],
        guide: [
          {
            step: "Step 1: Set up your lead capture form (30 mins)",
            detail: "Create a Google Form (or free Typeform) with these fields: Full Name, Email Address, Phone Number, Company Name, What are you looking for? (dropdown: Product A, Product B, Consultation), Budget range (dropdown: Under ₦100k, ₦100k-500k, Above ₦500k), How did you hear about us? Connect the form to a Google Sheet — this stores all responses. Name the sheet 'Lead Tracker'.",
          },
          {
            step: "Step 2: Build the core Zap — form to CRM (45 mins)",
            detail: "Trigger: New Google Forms response. Action 1: Add row to 'Lead Tracker' Google Sheet — include all fields plus: Date submitted, Lead Status (set default to 'New'), Lead Score (leave blank for now). Action 2: Add a Formatter step — Capitalize the person's name. Action 3: Send notification email to yourself with all lead details. Test with 3 different form submissions.",
          },
          {
            step: "Step 3: Add lead qualification logic (45 mins)",
            detail: "Add a Filter or Path: If Budget is 'Above ₦500k' → Path A: Send a priority Slack/email notification tagged URGENT + update Lead Status to 'Hot Lead' in your sheet. If Budget is '₦100k-500k' → Path B: Add to standard follow-up. If Budget is 'Under ₦100k' → Path C: Send automated resource email + mark as 'Nurture'. Use Zapier Paths for this branching logic.",
          },
          {
            step: "Step 4: Build the automated response email (45 mins)",
            detail: "Add a Gmail action (connect your Gmail account) or use Email by Zapier. Send a personalized acknowledgment to the lead: 'Hi [First Name], thanks for reaching out to [Company]. Based on your interest in [What They Want], our team will be in touch within [X hours].' Use Formatter first to: extract first name from full name, properly capitalize it. Make this email feel human, not robotic.",
          },
          {
            step: "Step 5: Add a follow-up delay (30 mins)",
            detail: "Add a Delay step after the initial email. Set delay: 2 days. After the delay: Send a follow-up email to leads who haven't been marked as 'Responded' in your sheet. (Use a Filter: only continue if Lead Status is still 'New'). This is the power of automation — systematic follow-up that never forgets.",
          },
          {
            step: "Step 6: Test the full system and document (60 mins)",
            detail: "Submit 5 test leads with different budget ranges. Verify every step fires correctly. Check your Google Sheet has all data. Check emails were sent. Fix any issues. Then document: take screenshots of every Zap step, write a 1-page system description, create a simple diagram showing the flow. This documentation is part of your portfolio.",
          },
        ],
        tools: ["Zapier (free account)", "Google Forms", "Google Sheets", "Gmail", "Slack (optional, free tier)"],
        successCriteria: "Submit a test lead and watch the entire system run automatically — sheet updated, emails sent, notifications triggered — within 2 minutes.",
      },
      resources: [
        {
          type: "article",
          title: "Zapier Getting Started Guide — Official Documentation",
          url: "https://zapier.com/help/create/basics/getting-started-with-zapier",
          source: "Zapier Help",
          description: "The official beginner guide from Zapier. Read this alongside Module 4 to fill in any gaps.",
        },
        {
          type: "article",
          title: "101 Zapier Automations to Try Right Now",
          url: "https://zapier.com/blog/zapier-automation-ideas/",
          source: "Zapier Blog",
          description: "A huge list of real Zap ideas across different business functions — great for inspiration and expanding your thinking.",
        },
        {
          type: "video",
          title: "How to Use Zapier for Beginners | Complete Tutorial 2026",
          url: "https://www.youtube.com/watch?v=OH1m2urCgt4",
          source: "YouTube — March 2026",
          description: "Complete hands-on Zapier tutorial covering triggers, actions, filters, paths, and formatter — fully updated with Zapier's 2026 AI features.",
        },
        {
          type: "video",
          title: "Zapier Tutorial For Beginners — Updated 2026 (Paths, Filters & Webhooks)",
          url: "https://www.youtube.com/watch?v=-1mApi3JFFE",
          source: "YouTube — February 2026",
          description: "Deep dive into Zapier's advanced features — Paths for branching logic, Filters to gate workflows, Formatter to transform data, and Webhooks for custom triggers.",
        },
        {
          type: "article",
          title: "How to Use Webhooks in Zapier",
          url: "https://zapier.com/blog/what-are-webhooks/",
          source: "Zapier Blog",
          description: "Practical guide to using webhooks as triggers — essential for connecting apps that do not have native Zapier support.",
        },
        {
          type: "tool",
          title: "Zapier Template Library",
          url: "https://zapier.com/apps",
          source: "Zapier",
          description: "Browse thousands of pre-built Zap templates. Great way to learn by studying how others have built automations.",
        },
      ],
    },
    {
      id: 5,
      title: "Automation with Make (Integromat)",
      week: "Week 5–6",
      duration: "10 hours",
      tag: "Build",
      color: "#9B4DCA",
      icon: "🔀",
      overview: "Make.com is the most visually powerful automation platform. Where Zapier is linear, Make is a full visual canvas — you can see your entire system at once. It handles complex logic, error handling, and data transformation far better than Zapier for mid-to-complex workflows.",
      sections: [
        {
          title: "Make vs Zapier: When to Use Which",
          content: `**Use Zapier when:**
- You need to connect apps quickly with minimal configuration
- The workflow is linear (step 1 → step 2 → step 3)
- Non-technical people need to maintain it
- You need the widest app library

**Use Make when:**
- You need complex branching, loops, or parallel processing
- You're working with complex data structures (JSON, arrays)
- You need powerful data transformation
- You want to see the whole workflow visually
- You need more robust error handling
- You want more operations per month at lower cost

**Key Make Concepts:**

**Scenario** — Make's term for an automation workflow

**Module** — Each step in a scenario (like a Zap action)

**Bundle** — A single set of data processed in one run (like one email or one form response)

**Aggregator** — Combines multiple bundles into one (useful for generating reports or summaries)

**Iterator** — Splits an array into individual items to process each one

**Router** — Splits flow into multiple branches based on conditions

**Data Store** — Make's built-in simple database for storing values between scenarios

**Webhooks** — URLs that receive data from external sources to trigger scenarios`,
        },
        {
          title: "Building Your First Make Scenario",
          content: `**Setting Up Make:**
1. Create a free account at make.com (free plan: 1,000 operations/month)
2. Click "Create a new scenario"
3. You'll see a blank canvas with a "+" in the center

**The Make Interface:**
- Each module is a circle on the canvas
- Lines between circles show data flow
- Click a module to configure it
- Right-click for options (add error handler, set breakpoint)

**Building a multi-source lead collection system:**

**Step 1: Add your trigger module**
- Click "+" → Search "Webhooks" → "Custom webhook"
- Click "Add" to create a new webhook
- Make gives you a URL — this is where you'll send data
- Click "OK" to listen for data

**Step 2: Add a Router module**
- Click "+" after your webhook module
- Search "Flow Control" → "Router"
- This creates two (or more) branches

**Step 3: Configure Branch 1 — High-value leads**
- Add a Filter to branch 1: budget > 500000
- Add "Google Sheets" module: Insert Row — log the lead
- Add "Gmail" module: Send email — notify sales manager

**Step 4: Configure Branch 2 — Standard leads**
- This branch catches everything that doesn't meet Branch 1's filter
- Add "Google Sheets" module: Insert Row
- Add "Mailchimp" or "Gmail" module: Add to nurture sequence

**Step 5: Add Error Handler**
- Right-click any critical module
- Select "Add error handler"
- Choose "Resume" or "Rollback" or "Ignore"
- Add notification: send yourself an email if anything fails`,
        },
        {
          title: "Advanced Make: Arrays, Aggregators & Data Transformation",
          content: `**Working with Arrays:**
An array is a list of items. Example: A Google Sheet has multiple rows — that's an array of row objects.

In Make, when you connect a Google Sheets "Search Rows" module, it returns an array. You need an Iterator to process each row individually.

**The Iterator Pattern:**
Google Sheets (get all rows) → Iterator → [process each row individually] → Aggregator (if you need to combine results)

**Common Array Operations in Make:**

**map()** — Transform each item in an array
Example: 'map(1.emails; email)' — extract just the email field from each contact

**filter()** — Keep only items matching a condition
Example: 'filter(1.leads; score > 70)' — only high-scoring leads

**length()** — Count items in array
Example: Show how many leads came in today

**Built-in Functions for Data Transformation:**
Make has hundreds of built-in functions:

*Text functions:*
- 'upper(text)' — UPPERCASE
- 'trim(text)' — Remove spaces
- 'substring(text; start; length)' — Extract part of text
- 'replace(text; search; replace)' — Find and replace

*Date functions:*
- 'now' — Current date/time
- 'formatDate(date; format)' — Format a date
- 'addDays(date; number)' — Add days to a date

*Math functions:*
- 'round(number; precision)' — Round a number
- 'sum(array)' — Sum an array of numbers

**Building a Report Aggregator:**
This pattern is powerful — collect data from multiple runs, then compile into a report:
1. Scheduled trigger (runs daily at 6pm)
2. Google Sheets: Get today's rows
3. Iterator: Process each row
4. Aggregator: Combine into a summary
5. AI module: Generate narrative summary
6. Gmail: Send daily report`,
        },
      ],
      project: {
        title: "Marketing Automation Engine",
        duration: "6–8 hours",
        difficulty: "Intermediate",
        description: "Build a multi-source marketing automation engine in Make.com. This system collects leads from multiple sources, enriches them, scores them with AI, and triggers different follow-up sequences based on score.",
        deliverables: [
          "Make.com scenario with 10+ modules",
          "Multi-source lead collection (2+ sources)",
          "AI-powered lead scoring integration",
          "Automated multi-step email sequence",
          "Lead database in Airtable or Google Sheets",
          "Daily summary report automation",
        ],
        guide: [
          {
            step: "Step 1: Set up your lead sources (45 mins)",
            detail: "You'll collect leads from 2 sources: Source 1: Google Forms (using a webhook trigger). Source 2: A manual webhook you'll test with Postman or directly in Make. For each source, capture: Name, Email, Company, Interest Area, Source (which form/channel). Create a master 'Leads' table in Airtable with these columns plus: Score, Status, Source, Date Added, Sequence Stage.",
          },
          {
            step: "Step 2: Build the ingestion scenario (60 mins)",
            detail: "In Make: Webhook trigger (catches lead from any source) → Router: Branch by source to apply source-specific logic → HTTP module: Call OpenAI API with lead details to generate a lead score (1-10) and reasoning. You'll need a free OpenAI API key for this step. Your prompt: 'Score this lead 1-10. Return JSON: {score: number, reasoning: string, priority: high/medium/low}'. → Airtable module: Create record with all fields including AI score.",
          },
          {
            step: "Step 3: Build the follow-up router (60 mins)",
            detail: "After lead is created in Airtable: Router based on score: High score (8-10) → Immediate email from founder + Slack notification + Tag 'Hot Lead'. Medium score (5-7) → Add to standard nurture sequence + tag 'Warm Lead'. Low score (1-4) → Add to long-term nurture + send free resource. Each path should update the Airtable record with the sequence they entered.",
          },
          {
            step: "Step 4: Build a 3-email nurture sequence for medium leads (90 mins)",
            detail: "This requires a second Make scenario triggered by a schedule or webhook: Email 1 (Day 0): Personalized welcome + relevant content based on interest area (use AI to customize). Email 2 (Day 3): Case study or social proof relevant to their company size. Email 3 (Day 7): Soft CTA — 'Are you ready to explore how we can help [Company Name]?'. Use Make's 'Sleep' module or schedule a second scenario triggered by Airtable record updates.",
          },
          {
            step: "Step 5: Build the daily report scenario (45 mins)",
            detail: "Create a new scenario: Schedule trigger: Daily at 7:30am. Airtable: Search records where 'Date Added' = today. Aggregator: Collect all today's leads. HTTP module: Call AI API with the aggregated data to generate a summary: '10 leads today. 3 high-priority from fintech sector. Top source: Google Ads. Recommended action: Call John from Sterling Bank first.' Gmail: Send this summary to yourself.",
          },
          {
            step: "Step 6: Add error handling and test (45 mins)",
            detail: "Add error handlers to every critical module. Test by sending 10 simulated leads through your webhook with different scores and sources. Verify: All appear in Airtable correctly, Correct sequences triggered, Emails received (check spam), Daily report generates correctly. Fix any issues and document your scenario with screenshots.",
          },
        ],
        tools: ["Make.com (free account)", "Airtable (free)", "OpenAI API (free tier / pay-as-you-go)", "Gmail", "Postman (free) for testing webhooks"],
        successCriteria: "Send 10 test leads through your system with different characteristics and verify each one gets the right treatment — correct score, correct sequence, correct notifications.",
      },
      resources: [
        {
          type: "article",
          title: "Make.com Official Getting Started Guide",
          url: "https://www.make.com/en/help/scenarios",
          source: "Make Help Center",
          description: "Official documentation covering scenarios, modules, connections and all core Make concepts.",
        },
        {
          type: "article",
          title: "Make vs Zapier: Full Comparison for 2024",
          url: "https://zapier.com/blog/make-vs-zapier/",
          source: "Zapier Blog",
          description: "Detailed breakdown of when to use Make versus Zapier — helps you decide which tool fits each project.",
        },
        {
          type: "video",
          title: "Make.com Tutorial for Beginners 2026 (Full Guide)",
          url: "https://www.youtube.com/watch?v=CLutx-rqGgc",
          source: "YouTube — January 2026",
          description: "Full walkthrough of Make.com from account setup to building complex scenarios with routers, filters, AI agents, and web scraping — fully updated for 2026.",
        },
        {
          type: "video",
          title: "Make.com Tutorial for Beginners (2026) — Full Guide incl. AI Agents",
          url: "https://www.youtube.com/watch?v=SVkiqiSVo3k",
          source: "YouTube — January 2026",
          description: "Covers iterators, aggregators, routers, error handling and how to plug AI into Make scenarios — the exact concepts you need for Module 5's project.",
        },
        {
          type: "article",
          title: "Make.com Data Transformation Functions Reference",
          url: "https://www.make.com/en/help/functions",
          source: "Make Help Center",
          description: "Complete list of Make's built-in functions for transforming text, dates, numbers, and arrays.",
        },
        {
          type: "tool",
          title: "Make.com Template Library",
          url: "https://www.make.com/en/templates",
          source: "Make",
          description: "Hundreds of pre-built scenario templates across every business function. Study them to learn advanced patterns.",
        },
      ],
    },
    {
      id: 6,
      title: "Automation with n8n",
      week: "Week 7",
      duration: "8 hours",
      tag: "Build",
      color: "#EA4B71",
      icon: "🔧",
      overview: "n8n is the open-source powerhouse. Unlike Zapier and Make, n8n can be self-hosted (meaning you own your data and pay no per-task fees). It's more technical but incredibly powerful — and it's rapidly becoming the tool of choice for serious automation specialists.",
      sections: [
        {
          title: "n8n vs Zapier vs Make: The Full Picture",
          content: `**n8n's Key Advantages:**
- **Open Source** — The code is publicly available and free to use
- **Self-Hostable** — Run it on your own server; your data never leaves your control
- **No per-task pricing** — Pay for server hosting, not per automation run
- **Code when needed** — Built-in Code node lets you write JavaScript or Python
- **AI-native** — Has built-in AI agent framework and direct LLM integrations
- **Enterprise-friendly** — For large automation volumes, dramatically cheaper

**Three ways to use n8n:**
1. **n8n Cloud** (cloud.n8n.io) — Hosted version, free trial, then paid. Easiest to start.
2. **Railway / Render** — Deploy on a free cloud server (we'll use this in class)
3. **Local Docker** — Run on your own computer (requires Docker knowledge)

**n8n Core Concepts:**

**Workflow** — n8n's term for an automation

**Node** — Each step (like a module in Make)

**Node Types:**
- Trigger nodes (start the workflow)
- Regular nodes (do something)
- Core nodes (built-in tools: Code, IF, Switch, Merge, Loop)
- Integration nodes (connect to apps)
- AI nodes (LangChain-based AI tools)

**Connections** — The lines between nodes

**Execution** — One run of the workflow`,
        },
        {
          title: "n8n AI Agent Framework",
          content: `This is where n8n becomes truly special. n8n has a built-in AI agent framework using LangChain — meaning you can build AI agents that use tools, have memory, and chain multiple AI calls together.

**What is an AI Agent (simply)?**
A regular automation follows fixed steps: Step 1, Step 2, Step 3.
An AI Agent can decide its own steps based on the task. You give it a goal and tools, and it figures out how to accomplish it.

**n8n's AI Nodes:**

**AI Agent node** — The orchestrator. Give it a goal, and it uses available tools to achieve it.

**LLM nodes** — Direct connections to OpenAI, Anthropic, Google Gemini, etc.

**Memory nodes** — Give your agent conversation history (Window Buffer Memory, Vector Store Memory)

**Tool nodes** — Things the agent can use:
- Calculator
- Web search
- Code execution
- Call another workflow
- HTTP request (call any API)
- Custom tools (write your own)

**A Simple AI Agent Example:**
Goal: "Research the company [Company Name] and write a personalized outreach email."

The agent will:
1. Search the web for company information
2. Find the company's recent news/challenges
3. Look up the contact's name and role
4. Write a personalized email using all gathered info

All of this happens autonomously — the agent decides the steps.`,
        },
        {
          title: "Event-Driven Automation & Webhooks",
          content: `Event-driven architecture is the professional standard for automation design. Instead of polling (checking every 5 minutes "did anything change?"), you use webhooks to be notified instantly when something happens.

**Polling vs Event-Driven:**
Polling: "Check Gmail every 5 minutes for new emails" — inefficient, delayed, uses resources
Event-Driven: "When a new email arrives, Gmail immediately sends a notification" — instant, efficient, real-time

**Setting up webhooks in n8n:**
1. Add a Webhook node as your trigger
2. Choose GET or POST (POST is most common)
3. n8n gives you a URL: 'https://your-n8n.com/webhook/abc123'
4. Configure your source app to send data to this URL when an event occurs
5. Every time the event fires, your n8n workflow runs instantly

**Common webhook use cases:**
- Payment processor (Paystack, Stripe) notifies you of successful payments
- GitHub notifies you when code is pushed
- WhatsApp Business API sends you messages
- Your custom app sends events
- Form tools send submissions

**Securing Webhooks:**
Never expose webhooks without authentication:
- Add '?token=mysecretkey' to the URL
- In n8n, validate: "If token header doesn't match, reject"
- Or use n8n's built-in header authentication

**Building Real-Time Pipelines:**
Webhook → n8n processes data → Multiple parallel outputs:
- Update database
- Send notifications
- Trigger downstream automations
- Log to analytics

This architecture handles thousands of events per hour reliably.`,
        },
      ],
      project: {
        title: "Operations Automation System",
        duration: "6–8 hours",
        difficulty: "Intermediate-Advanced",
        description: "Build an intelligent operations automation system in n8n that uses an AI agent to process incoming support tickets, route them intelligently, draft responses, and track resolution.",
        deliverables: [
          "Live n8n workflow (cloud or self-hosted)",
          "AI agent with tool access",
          "Webhook-triggered ticket processing",
          "Automated response drafting",
          "Ticket tracking in Airtable",
          "Escalation logic for urgent tickets",
        ],
        guide: [
          {
            step: "Step 1: Set up n8n (30 mins)",
            detail: "Option A (Easiest): Sign up at cloud.n8n.io — free trial available. Option B (Free forever): Deploy on Railway.app using the n8n template (one-click deploy, requires a free Railway account). Once set up, open your n8n instance and create a new workflow called 'Operations Ticket Processor'.",
          },
          {
            step: "Step 2: Build the webhook intake (30 mins)",
            detail: "Add a Webhook node. Set method: POST. Path: /new-ticket. Note the webhook URL — you'll send test data here. Add a Respond to Webhook node at the end (so the sender gets a confirmation). Test by using Postman or curl to send: {name: 'Adaeze', email: 'adaeze@test.com', issue: 'I cant log into my account', priority: 'high'}.",
          },
          {
            step: "Step 3: Add the AI Classification Agent (60 mins)",
            detail: "Add an OpenAI node (or Claude node). Configure with your API key. Build this prompt system: System: 'You are a support ticket classifier. Analyze the ticket and return JSON: {category: string, urgency: critical/high/medium/low, sentiment: string, suggested_team: string, ai_confidence: number}'. User: '{{$json.issue}}'. Parse the JSON output using a Code node: const result = JSON.parse($input.first().json.message.content); return [result];",
          },
          {
            step: "Step 4: Build the routing logic (45 mins)",
            detail: "Add a Switch node (n8n's multi-branch router). Condition 1: urgency = 'critical' → Branch: Immediate Slack alert + page on-call + create high-priority Airtable record. Condition 2: category = 'billing' → Branch: Route to billing team email + create Airtable record tagged Billing. Condition 3: category = 'technical' → Branch: Route to tech support + create Airtable record tagged Technical. Default: Standard queue + create Airtable record.",
          },
          {
            step: "Step 5: Add AI response drafting (45 mins)",
            detail: "For non-critical tickets, add another AI call: 'You are a helpful support agent for [Company]. Draft a warm, professional response to this support ticket. Keep it under 150 words. Acknowledge their issue, give an ETA for resolution, and provide one immediate self-service tip if applicable. Issue: {{$json.issue}}. Category: {{$json.category}}.' Store this draft in the Airtable record under 'Draft Response'. The human agent reviews and sends — AI saves 70% of writing time.",
          },
          {
            step: "Step 6: Build the escalation checker (45 mins)",
            detail: "Create a second workflow that runs every 2 hours (Cron trigger). Check Airtable: find all tickets with status = 'Open' AND created more than 4 hours ago. For each: Send an escalation notification to the manager. Update status to 'Escalated'. This ensures nothing falls through the cracks. Document and screenshot the full system for your portfolio.",
          },
        ],
        tools: ["n8n (cloud trial or Railway deployment)", "Airtable (free)", "OpenAI API key", "Postman (for testing)", "Slack (optional)"],
        successCriteria: "Send a mock critical support ticket through your webhook and watch: classification happen, routing fire, draft response generate, Airtable record created, and notification sent — all within 10 seconds.",
      },
      resources: [
        {
          type: "article",
          title: "n8n Official Documentation — Getting Started",
          url: "https://docs.n8n.io/getting-started/",
          source: "n8n Docs",
          description: "Official n8n documentation. Bookmark this — you will return to it constantly as you build more complex workflows.",
        },
        {
          type: "article",
          title: "n8n vs Make vs Zapier: The Definitive 2024 Comparison",
          url: "https://n8n.io/blog/n8n-vs-zapier/",
          source: "n8n Blog",
          description: "Honest comparison of all three major platforms covering pricing, complexity, and best use cases for each.",
        },
        {
          type: "video",
          title: "n8n Automation Tutorial 2026: Complete Beginner's Guide",
          url: "https://www.youtube.com/watch?v=jCWPqTDgplk",
          source: "YouTube — April 2026",
          description: "Comprehensive beginner-to-intermediate n8n tutorial covering all core nodes, webhooks, real workflow builds, and the 2026 AI agent framework.",
        },
        {
          type: "video",
          title: "n8n Tutorial for Beginners | Build Your First Automation [2026]",
          url: "https://www.youtube.com/watch?v=dhqNVh-4AMQ",
          source: "YouTube — March 2026",
          description: "Hands-on walkthrough designed for people brand new to automation — builds a real n8n workflow from scratch and introduces AI Agent nodes step by step.",
        },
        {
          type: "article",
          title: "How to Deploy n8n for Free on Railway",
          url: "https://docs.n8n.io/hosting/installation/server-setups/railway/",
          source: "n8n Docs",
          description: "Step-by-step guide to hosting your own n8n instance for free — critical for running production workflows.",
        },
        {
          type: "tool",
          title: "n8n Community Forum",
          url: "https://community.n8n.io/",
          source: "n8n Community",
          description: "The official n8n community. Ask questions, browse solved problems, and find workflow templates shared by others.",
        },
      ],
    },
    {
      id: 7,
      title: "Data Systems for Automation",
      week: "Week 8",
      duration: "7 hours",
      tag: "Data",
      color: "#00B4D8",
      icon: "🗄️",
      overview: "Every automation needs somewhere to store, retrieve, and process data. This module teaches you to design and use data systems that serve as the backbone of your automations — from simple spreadsheets to structured databases to automated reporting pipelines.",
      sections: [
        {
          title: "Choosing the Right Data Storage",
          content: `Not all data storage is equal. Here's your decision guide:

**Google Sheets — Use when:**
- You need something simple that clients can view and edit
- The data volume is small (under 10,000 rows)
- Non-technical stakeholders need access
- You need quick setup with no database knowledge
- Limit: ~5M cells, gets slow with formulas on large datasets

**Airtable — Use when:**
- You need a relational database (linking records across tables)
- You want a user-friendly interface for your data
- You need views (grid, kanban, calendar, gallery)
- Your automation needs to search, filter, and sort records efficiently
- Limit: 1,000 records on free plan, 50,000 on paid

**Notion Database — Use when:**
- The team already uses Notion for documentation
- You need data tied to pages and documents
- You want flexible views and linked databases

**Supabase / PostgreSQL — Use when:**
- You need a proper relational database
- You're handling large volumes (100k+ records)
- You need complex queries, relationships, and indexing
- You're building a production application backend
- Requires more technical setup

**For this course:**
We'll primarily use Airtable (most automation-friendly) and Google Sheets (most accessible). Module 8 introduces APIs and will show you how to use Supabase.`,
        },
        {
          title: "Designing Your Automation Database",
          content: `Database design is a skill that separates amateur automators from professionals. A well-designed database makes every automation faster and more reliable.

**Core Database Design Principles:**

**1. One table per entity type**
Bad: One table with customer info + order info + product info all mixed together
Good: Customers table + Orders table + Products table, linked together

**2. Every record needs a unique ID**
Always have an auto-generated unique ID for every record. This lets you reliably reference, update, and delete specific records.

**3. Normalize repeated data**
Bad: Store "Acme Corp, Lagos, Nigeria" in every order from that company
Good: Store company info once in a Companies table; reference it by ID in orders

**4. Use consistent data types**
Dates should always be dates (not text like "June 3rd"). Numbers should be numbers. Booleans should be checkboxes. Mixing types breaks automations.

**Example: A Lead Management Database in Airtable:**

*Leads Table:*
- Lead ID (auto)
- Name (text)
- Email (email type)
- Phone (phone type)
- Company (link to Companies table)
- Source (single select: Google Ads, Referral, LinkedIn, Website)
- Status (single select: New, Contacted, Qualified, Proposal, Won, Lost)
- Score (number, 1-10)
- Assigned To (link to Team Members table)
- Created Date (date)
- Notes (long text)

*Companies Table:*
- Company ID (auto)
- Name
- Industry
- Size
- Website
- Leads (linked — shows all leads from this company)

*Activities Table:*
- Activity ID (auto)
- Lead (linked to Leads)
- Type (Call, Email, Meeting, Note)
- Date
- Description
- Outcome`,
        },
        {
          title: "Automated Reporting Pipelines",
          content: `Reporting is one of the highest-value automations you can build. Managers spend hours manually compiling reports that can be automated in an afternoon.

**The Anatomy of an Automated Report:**

1. **Data Collection** — Pull from multiple sources (Sheets, Airtable, APIs)
2. **Data Processing** — Calculate metrics, filter, aggregate
3. **AI Narrative** — Generate a written summary of key insights
4. **Formatting** — Create a readable document or email
5. **Distribution** — Send to the right people at the right time

**Building a Weekly HR Report Automation:**

Step 1: Every Monday at 8am (Cron trigger)
Step 2: Pull from Airtable — all employees added/left this month
Step 3: Pull from Google Sheets — attendance data for the week
Step 4: Calculate: headcount, attrition rate, attendance rate
Step 5: Call OpenAI API with all the numbers
Prompt: "Write a 3-paragraph HR summary for the CEO based on this data: [data]. Highlight trends, flag concerns, and end with 2 recommended actions."
Step 6: Format as a clean HTML email
Step 7: Send to CEO and HR Director via Gmail

**Data Visualization for Automation Reports:**
Google Sheets can generate charts that you embed in reports.
Or use Chart.js / Google Charts via API to generate dynamic charts.
These can be embedded in your automated emails.

**Building a Dashboard (No Code):**
Connect Airtable or Google Sheets to:
- Looker Studio (free, by Google) — drag and drop dashboard builder
- Metabase (free, self-hosted) — powerful analytics
These dashboards update automatically as your automation adds new data.`,
        },
      ],
      project: {
        title: "Automated Data Reporting System",
        duration: "5–6 hours",
        difficulty: "Intermediate",
        description: "Build a complete automated reporting system that collects data from multiple sources, processes it, generates an AI-written narrative, and delivers a professional report on a schedule.",
        deliverables: [
          "Structured Airtable or Google Sheets database (3+ linked tables)",
          "Automated data collection from 2+ sources",
          "AI-generated narrative summary",
          "Automated email report (HTML formatted)",
          "Looker Studio or equivalent dashboard",
          "Scheduled delivery system",
        ],
        guide: [
          {
            step: "Step 1: Design and build your database (60 mins)",
            detail: "Choose a report context: Sales report, HR report, Marketing report, or Operations report. Build in Airtable: Main data table (e.g., 'Sales Deals'), Lookup tables (e.g., 'Sales Reps', 'Products'), A 'Reports Archive' table to store historical reports. Add 20+ realistic test records (use ChatGPT to generate realistic dummy data: 'Generate 25 realistic Nigerian sales deal records in CSV format with: deal_name, rep_name, amount_naira, status, close_date, industry').",
          },
          {
            step: "Step 2: Build the data collection automation (45 mins)",
            detail: "In Make.com or n8n: Scheduled trigger (weekly on Mondays, 8am). Airtable module: Get all records from last 7 days. Aggregate key metrics with a Code node: total_deals, won_deals, lost_deals, total_value, win_rate, average_deal_size, top_performer. Test that your metrics calculate correctly with your dummy data.",
          },
          {
            step: "Step 3: Generate the AI narrative (45 mins)",
            detail: "Add an HTTP module calling OpenAI API. System prompt: 'You are a business analyst writing a weekly report for a senior executive. Be direct, insightful, and action-oriented. Write in professional but accessible English.' User prompt: 'Write a 4-paragraph weekly sales summary. Week: {{week_dates}}. Data: {{metrics_json}}. Structure: P1: This week overview, P2: Key wins and concerns, P3: Trend analysis, P4: Top 2 recommendations for next week.' Store the narrative.",
          },
          {
            step: "Step 4: Format as a professional HTML email (60 mins)",
            detail: "Build an HTML email template. Use a Code node in Make/n8n to generate HTML: Header with company logo placeholder and week dates, Summary metrics in a 2x3 grid (with color: green for good metrics, red for concerns), AI narrative text, Data table showing top 5 deals, Footer with 'Auto-generated by Automation System'. This HTML goes into a Gmail 'Send Email' module. Test by sending to yourself.",
          },
          {
            step: "Step 5: Build the Looker Studio dashboard (45 mins)",
            detail: "Go to lookerstudio.google.com (free, sign in with Google). Connect to your Google Sheet or Airtable (via CSV export initially). Create: A scorecard showing total deals and win rate, A bar chart showing deals by rep, A line chart showing weekly volume trend, A pie chart showing deals by status. Share the dashboard link. Add this link to the bottom of your automated email report.",
          },
          {
            step: "Step 6: Schedule and finalize (30 mins)",
            detail: "Set your scheduled trigger: every Monday at 8am. Test a manual run — verify the full report generates and sends correctly. Archive the report: add a step that saves a copy to your 'Reports Archive' Airtable table with the date and key metrics. Document the entire system with a short video walkthrough (use Loom, free) — this is excellent portfolio material.",
          },
        ],
        tools: ["Airtable or Google Sheets", "Make.com or n8n", "OpenAI API", "Gmail", "Looker Studio (free)", "Loom (free, for documentation video)"],
        successCriteria: "The system should run completely automatically every Monday morning and produce a report indistinguishable from one written by a human analyst.",
      },
      resources: [
        {
          type: "article",
          title: "Airtable Guide for Beginners — Everything You Need to Know",
          url: "https://support.airtable.com/docs/getting-started-with-airtable",
          source: "Airtable Support",
          description: "Official Airtable beginner guide covering bases, tables, fields, views and linking records together.",
        },
        {
          type: "article",
          title: "Database Design for Non-Developers",
          url: "https://www.lucidchart.com/blog/database-design-best-practices",
          source: "Lucidchart Blog",
          description: "Plain-English guide to designing data structures that work — essential reading before building any automation database.",
        },
        {
          type: "video",
          title: "Airtable 2026 — Full Course for Beginners",
          url: "https://www.youtube.com/watch?v=9EI_negwSYw",
          source: "YouTube — January 2026",
          description: "Complete Airtable walkthrough from scratch — tables, formulas, linked records, views, and automations — updated for Airtable's 2026 interface.",
        },
        {
          type: "video",
          title: "How to Use Airtable for Beginners — Full Guide 2026 Step by Step",
          url: "https://www.youtube.com/watch?v=bHYGrUipKQg",
          source: "YouTube — February 2026",
          description: "Full Airtable walkthrough covering bases, tables, linked records, formulas, and views — everything you need to build your Module 7 automation database.",
        },
        {
          type: "article",
          title: "Google Looker Studio Complete Beginner Guide",
          url: "https://support.google.com/looker-studio/answer/6370352",
          source: "Google Support",
          description: "Official guide to building dashboards in Looker Studio — the free tool you will use for your automation dashboards.",
        },
        {
          type: "tool",
          title: "Airtable Universe — Community Templates",
          url: "https://www.airtable.com/universe",
          source: "Airtable",
          description: "Browse hundreds of real Airtable database templates across every industry. Great source of design inspiration.",
        },
      ],
    },
    {
      id: 8,
      title: "APIs & System Integration",
      week: "Week 9",
      duration: "8 hours",
      tag: "Technical",
      color: "#2EC4B6",
      icon: "🔌",
      overview: "APIs are the language that software systems use to talk to each other. Understanding APIs unlocks the ability to connect ANY two systems — even if no ready-made integration exists. This is one of the most valuable skills an automation specialist can have.",
      sections: [
        {
          title: "What is an API? (Simply Explained)",
          content: `API stands for Application Programming Interface. Forget the jargon.

**The restaurant analogy:**
You (the customer) want food. The chef (the server/database) makes food. But you don't go directly into the kitchen — you speak to the waiter (the API). The waiter takes your order to the kitchen and brings back your food.

In tech:
- You = Your automation
- Waiter = API
- Kitchen = The other system's data/functionality

**Why APIs matter for automation:**
APIs are how you access services that don't have native Zapier/Make integrations. Also, using APIs directly gives you more control and flexibility than pre-built connectors.

**Types of API calls:**

**GET** — Retrieve data. "Give me the list of all my customers."
**POST** — Send data to create something. "Create a new customer with this information."
**PUT/PATCH** — Update existing data. "Update this customer's phone number."
**DELETE** — Remove data. "Delete this record."

**What an API response looks like:**
\'\'\`json
{
  "status": "success",
  "data": {
    "customer_id": "cust_001",
    "name": "Adeola Okonkwo",
    "email": "adeola@company.com",
    "created_at": "2026-06-03T10:30:00Z"
  }
}
\'\'\`

This is JSON — the most common format for API data. You already know from earlier modules how to work with JSON.`,
        },
        {
          title: "API Authentication",
          content: `APIs don't let just anyone in. You need to prove who you are. Here are the three main authentication methods you'll encounter:

**1. API Key**
The simplest method. You get a long string (your key) and include it in every request.
How it works: In the request header, include: 'Authorization: Bearer sk-abc123yourkey'

Where to find API keys: Account settings → API or Developers section.
Examples: OpenAI API key, Airtable API key, Mailchimp API key.

**Never share your API key.** It's like a password. Don't put it in shared docs or commit it to GitHub.

**2. OAuth 2.0**
Used by Google, Facebook, Twitter, etc. You've seen the "Sign in with Google" button — that's OAuth.
How it works: You redirect the user to the service → They authorize access → The service sends back a temporary token → You use that token.
Good news: Zapier, Make, and n8n handle OAuth flows automatically when you "Connect" an account. You rarely do OAuth manually.

**3. Basic Auth**
Older method. Username and password encoded in the request header.
Used by: Some legacy systems and internal tools.

**Storing API Keys Safely in Automations:**
- In Zapier: Stored in App Connections (encrypted)
- In Make.com: Stored in Connections (encrypted)
- In n8n: Stored in Credentials (encrypted)
- In code: Use environment variables, NEVER hardcode in scripts

**Testing APIs with Postman:**
Postman is a free tool for testing API calls before putting them in your automation.
1. Download Postman (postman.com, free)
2. Create a new Request
3. Set method (GET/POST/etc.), URL, headers, body
4. Click Send — see the response
5. Once it works in Postman, replicate in your automation tool`,
        },
        {
          title: "Building Custom API Integrations",
          content: `**In Make.com: HTTP Module**
Use when no native module exists:
1. Add "HTTP" → "Make a request" module
2. URL: the API endpoint (e.g., https://api.example.com/leads)
3. Method: POST
4. Headers: Add Authorization → Bearer {{your_api_key}}
5. Body type: JSON (application/json)
6. Body: {"name": "{{lead_name}}", "email": "{{lead_email}}"}
7. Parse the response to use the returned data in next steps

**In n8n: HTTP Request Node**
Same concept, slightly different interface:
1. Add "HTTP Request" node
2. Method, URL, Authentication section, Body
3. The response is automatically parsed as JSON

**Real-World API Integration Example: Paystack (Nigerian Payment Gateway)**

Trigger: Paystack webhook fires when a payment is successful
Your automation receives: {event: "charge.success", data: {amount: 500000, customer: {email: "..."}}}

Your automation then:
1. Verify the payment (GET request to Paystack API to confirm it's real)
2. Update CRM record to "Paid"
3. Send receipt email
4. Trigger service delivery workflow

**Building a Paystack Payment Handler in n8n:**
- Webhook trigger (catch Paystack event)
- IF node: Check event type = "charge.success"
- HTTP Request: GET https://api.paystack.co/transaction/verify/{{reference}} with your secret key
- IF node: Verify "status" = "success" in response
- Airtable: Update customer record
- Gmail: Send receipt
- Slack: Notify operations team

This pattern works for any payment gateway: Flutterwave, Stripe, etc.`,
        },
      ],
      project: {
        title: "API Integration Workflow",
        duration: "5–6 hours",
        difficulty: "Intermediate-Advanced",
        description: "Build two real API integrations: one consuming a public API and one producing data via a custom webhook. This demonstrates mastery of both sides of API integration.",
        deliverables: [
          "Working integration with a public API (weather, news, finance, or business data)",
          "Custom webhook receiver processing real-time data",
          "API key management documentation",
          "Error handling for API failures",
          "End-to-end test documentation with Postman screenshots",
        ],
        guide: [
          {
            step: "Step 1: Test your APIs in Postman first (60 mins)",
            detail: "Choose one of these free public APIs: OpenWeatherMap (weather data — free API key), NewsAPI (news headlines — free key), REST Countries (country data — no key needed), ExchangeRate API (currency rates — free key), or Paystack sandbox (Nigerian payments). In Postman: Create a new collection named 'API Integration Project'. Add requests for each API endpoint you'll use. Test them, study the response structure, note which fields you'll need.",
          },
          {
            step: "Step 2: Build the API consumer automation (90 mins)",
            detail: "Build a practical automation that uses your chosen API. Example with OpenWeatherMap: Every morning at 6am (Cron) → Get weather for Lagos, Abuja, and Port Harcourt (3 HTTP requests) → Aggregate results → AI generates a practical business advisory: 'Heavy rain expected in Lagos today — consider rescheduling outdoor site visits. No alerts for Abuja — proceed normally.' → Send to operations team via Gmail. Alternatively with currency rates: Monitor NGN/USD rate → If rate changes by >2% → Send alert to finance team.",
          },
          {
            step: "Step 3: Build a custom API endpoint (60 mins)",
            detail: "You'll build a workflow that acts as a mini-API — accepting external data and processing it. In n8n or Make: Create a webhook that accepts POST requests with a specific structure. The workflow validates the incoming data (required fields present? Correct format?). Processes it (AI enrichment, database lookup, calculation). Returns a structured JSON response to the caller. Example: A 'Lead Scoring API' — receive lead data, return a score and recommendation.",
          },
          {
            step: "Step 4: Add robust error handling (45 mins)",
            detail: "APIs fail. Build for it: Add timeout handling (what if API doesn't respond in 10s?). Add retry logic (try 3 times before giving up). Add fallback values (if weather API fails, use cached data from yesterday). Add error notifications (if critical API fails, alert immediately). Test by intentionally using a wrong API key — verify your error handling catches it gracefully.",
          },
          {
            step: "Step 5: Document everything (45 mins)",
            detail: "Create an API documentation document: For each API used: Base URL, Authentication method, Endpoints used, Sample request (with dummy values), Sample response, Error codes to handle. Create a Postman Collection and export it — this is how professional developers share API specs. Add this to your portfolio.",
          },
        ],
        tools: ["Postman (free)", "n8n or Make.com", "OpenWeatherMap / NewsAPI (free API keys)", "Airtable for storage", "Gmail for output"],
        successCriteria: "Your automation receives data from an external API, processes it meaningfully, and produces a useful output — automatically.",
      },
      resources: [
        {
          type: "article",
          title: "What Is an API? A Beginner's Guide",
          url: "https://www.howtogeek.com/343877/what-is-an-api/",
          source: "How-To Geek",
          description: "The clearest non-technical explanation of APIs available. Read this first if the concept is still fuzzy.",
        },
        {
          type: "article",
          title: "REST API Tutorial — Fundamentals for Beginners",
          url: "https://restfulapi.net/",
          source: "RESTfulAPI.net",
          description: "Comprehensive guide to REST API concepts — GET, POST, PUT, DELETE, authentication, and JSON responses.",
        },
        {
          type: "video",
          title: "API Explained For Beginners 2026 | What Is API and How It Works",
          url: "https://www.youtube.com/watch?v=3GJ6jJ5TDv4",
          source: "YouTube — March 2026 · Simplilearn",
          description: "Fast, visual explanation of what APIs are, how REST APIs work, and how GET/POST requests function — perfect for cementing the concept before building.",
        },
        {
          type: "video",
          title: "API Course for Beginners 2026 | Step By Step API Tutorial",
          url: "https://www.youtube.com/watch?v=ukBCjzC_C6w",
          source: "YouTube — December 2025 · Simplilearn",
          description: "Comprehensive API course covering REST fundamentals, authentication, Postman testing, and how to integrate APIs into real applications.",
        },
        {
          type: "article",
          title: "Paystack Developer Documentation",
          url: "https://paystack.com/docs/api/",
          source: "Paystack Docs",
          description: "Complete API reference for Paystack — the dominant payment gateway in Nigeria. Essential for building payment automations.",
        },
        {
          type: "tool",
          title: "Public APIs Directory — Free APIs to Practice With",
          url: "https://publicapis.dev/",
          source: "publicapis.dev",
          description: "Curated list of hundreds of free public APIs across every category. Use these to practice API integration without needing paid access.",
        },
      ],
    },
    {
      id: 9,
      title: "AI Assistants & Conversational Automation",
      week: "Week 10",
      duration: "8 hours",
      tag: "AI",
      color: "#F72585",
      icon: "💬",
      overview: "Chatbots and AI assistants are the most visible face of AI automation. In this module, you'll build intelligent conversational systems — from simple FAQ bots to sophisticated AI assistants with memory, personality, and access to your business data.",
      sections: [
        {
          title: "Conversational AI Fundamentals",
          content: `**The evolution of chatbots:**

**Generation 1 — Rule-based bots (old)**
"If user says 'hello', reply 'Hi there!'"
Rigid, breaks easily, frustrating to use.

**Generation 2 — Intent-based bots**
Recognizes user intents ("order_tracking", "complaint", "refund") and routes accordingly. Better but still limited.

**Generation 3 — LLM-powered bots (what we're building)**
Full natural language understanding. Can handle any question, remember context, use external data, take actions. This is what makes modern AI assistants powerful.

**Key concepts:**

**System Prompt / Persona**
The instructions that define who the AI assistant is:
- "You are Temi, the customer support assistant for AccessBank. You are warm, professional, and knowledgeable about banking products..."

**Conversation History**
The bot needs to "remember" the conversation to give coherent responses. Every message — both user and AI — is sent back to the AI on each turn.

**Grounding / Knowledge Base**
The AI is connected to a database of your actual business information (FAQs, products, policies) so it answers accurately, not generically.

**Function Calling / Tools**
The AI can call external functions — look up account balances, create tickets, check inventory — and incorporate the results into its response.

**Guardrails**
Instructions that prevent the AI from going off-topic, saying wrong things, or behaving inappropriately.`,
        },
        {
          title: "Building an AI Customer Support Assistant",
          content: `**The Architecture:**

1. User sends message (via WhatsApp, website chat, or email)
2. Message arrives at your automation (webhook)
3. Automation retrieves conversation history (from database)
4. Automation calls AI API with: system prompt + history + user message
5. AI calls tools if needed (look up order status, search knowledge base)
6. AI generates response
7. Response sent back to user
8. Conversation history saved for next turn

**Building the Knowledge Base:**
Your AI needs to know your business. Create a structured FAQ document:

---
PRODUCT INFORMATION
Q: What is your delivery timeframe?
A: Standard delivery is 3-5 business days within Lagos, 5-7 days nationwide.

Q: Do you offer same-day delivery?
A: Yes, for orders placed before 12pm to Lagos Island, Victoria Island, and Lekki.

RETURNS & REFUNDS
Q: What is your return policy?
A: Items can be returned within 14 days of delivery...
---

In your automation, you'll search this document using semantic search (finding the most relevant answer even if the user doesn't use the exact words).

**Simple Version (No Vector DB):**
Pass the entire FAQ document in the system prompt. Works up to ~20,000 words.
"You are a support agent. Here is our knowledge base: [FAQ DOCUMENT]. Answer questions based only on this. If you don't know, say 'Let me escalate this to our team.'"

**Advanced Version (Vector Search):**
Use a vector database (Pinecone, Supabase Vector, Weaviate) to store your knowledge base as embeddings. On each query, find the top 3 most relevant chunks and inject only those into the prompt. This scales to massive knowledge bases.`,
        },
        {
          title: "Deploying on WhatsApp Business API",
          content: `WhatsApp Business API is the most powerful channel in Africa for customer automation. Here's how to set it up.

**Getting Access:**
Option A: Meta Business Suite (direct) — requires business verification
Option B: Twilio for WhatsApp — easier setup, pay-per-message
Option C: 360Dialog — popular in Africa, good pricing
Option D: Wati.io or Respond.io — no-code solutions with built-in chatbot builders

**For this course, we'll use Twilio (has free sandbox for testing):**

1. Create Twilio account (free)
2. Go to Messaging → Try it out → WhatsApp
3. Follow setup to connect your personal WhatsApp to the sandbox
4. Get your Twilio Account SID and Auth Token

**Connecting WhatsApp to Your n8n/Make Automation:**

**Receiving messages:**
Twilio calls your webhook URL when a message arrives
Configure in Twilio: Messaging → Settings → WhatsApp Sandbox → "When a message comes in" → your webhook URL

**Sending messages:**
Your automation calls Twilio API:
POST https://api.twilio.com/2010-04-01/Accounts/[SID]/Messages.json
Body: {To: "whatsapp:+2348012345678", From: "whatsapp:+14155238886", Body: "Hello! How can I help?"}

**The Full Loop:**
1. User sends WhatsApp message
2. Twilio sends webhook to your n8n workflow
3. n8n retrieves conversation history from Airtable
4. n8n calls OpenAI with context
5. OpenAI generates response
6. n8n calls Twilio API to send response
7. n8n saves updated conversation to Airtable
8. User receives reply on WhatsApp`,
        },
      ],
      project: {
        title: "AI Customer Support Assistant",
        duration: "6–8 hours",
        difficulty: "Advanced",
        description: "Build a fully functional AI customer support assistant that runs on WhatsApp (or a web interface), has a distinct persona, uses a knowledge base, can look up real data, remembers conversations, and escalates to humans when needed.",
        deliverables: [
          "Live AI chatbot accessible on WhatsApp or web",
          "Custom persona and system prompt",
          "Business knowledge base (minimum 30 FAQ entries)",
          "Conversation memory (persisted across sessions)",
          "At least 2 tool integrations (order lookup, appointment booking, etc.)",
          "Human escalation system",
          "Test log showing 20 conversation scenarios",
        ],
        guide: [
          {
            step: "Step 1: Define your chatbot's persona and scope (30 mins)",
            detail: "Choose a business context: e-commerce store, bank, clinic, restaurant, or hotel. Define: Name (e.g., 'Kemi from Shoprite'), Personality (warm and helpful, formal and precise, friendly and casual), Scope (what can it help with? what should it NOT answer?), Escalation triggers (when to pass to human). Write a 200-word persona description — this becomes your system prompt foundation.",
          },
          {
            step: "Step 2: Build your knowledge base (60 mins)",
            detail: "Create a document with at least 30 Q&A pairs organized by category. Make it realistic: actual products, actual policies, actual prices (make them up but be specific). Also include: Edge cases the bot should handle gracefully. Things it should NOT answer ('I can't discuss competitor products'). How to handle angry customers. Emergency escalation triggers ('I want to report fraud' → immediate human alert). Store this in a Google Doc or Notion page.",
          },
          {
            step: "Step 3: Set up Twilio WhatsApp sandbox (45 mins)",
            detail: "Create a Twilio account. Join the WhatsApp sandbox (follow Twilio's instructions — takes 5 mins). In n8n: Create a new workflow. Add a Webhook trigger. Configure Twilio to send incoming WhatsApp messages to this webhook. Test: Send 'Hi' on WhatsApp to your sandbox number → verify it arrives in n8n.",
          },
          {
            step: "Step 4: Build the conversation engine (90 mins)",
            detail: "This is the core logic in n8n: Receive message → Get user's phone number (identifier) → Look up conversation history in Airtable (using phone number as key) → Build the messages array: system prompt + history + new message → Call OpenAI API → Parse response → Save updated history to Airtable → Send response via Twilio API. Ensure history only keeps last 10 turns (to manage token costs). Test a 5-message conversation — it should feel coherent.",
          },
          {
            step: "Step 5: Add tool calling — data lookup (60 mins)",
            detail: "Add at least one 'tool' your AI can use. Example: Order status lookup. Create a Google Sheet with 10 fake orders (order_id, customer_name, status, estimated_delivery). Add an IF node: if user message contains an order number → look up in Google Sheets → inject result into AI prompt: 'The customer is asking about order [ID]. Here is the current status: [data]. Answer their question using this information.' Test with 'What's the status of order #1234?'",
          },
          {
            step: "Step 6: Build human escalation (45 mins)",
            detail: "Add escalation logic: Add a check before the AI call — does the message contain escalation keywords? (Keywords: 'human', 'agent', 'speak to someone', 'manager', 'complaint', 'fraud', 'urgent'). If yes: Bypass AI → Send Slack/email notification to human agent → Reply: 'I'm connecting you to a human agent right now. Expected wait: 2 minutes.' Update Airtable record with status: 'Escalated'. This is a critical safety feature — AI assistants must always have a human escape hatch.",
          },
        ],
        tools: ["n8n or Make.com", "Twilio (free sandbox)", "OpenAI API", "Airtable (conversation history)", "Google Sheets (for data lookup tool)"],
        successCriteria: "Have a 15-message conversation with your bot on WhatsApp across multiple sessions — it should remember context, answer from knowledge base, look up data, and escalate when asked.",
      },
      resources: [
        {
          type: "article",
          title: "How to Build an AI Chatbot — Complete Guide",
          url: "https://www.ibm.com/blog/how-to-build-a-chatbot/",
          source: "IBM Blog",
          description: "Comprehensive overview of chatbot architecture — from rule-based bots to LLM-powered assistants.",
        },
        {
          type: "article",
          title: "OpenAI Chat Completions API — Official Guide",
          url: "https://platform.openai.com/docs/guides/text-generation",
          source: "OpenAI Docs",
          description: "Official documentation for the API powering your chatbot. Covers conversation history, system prompts and function calling.",
        },
        {
          type: "video",
          title: "n8n Tutorial for Beginners 2026 | Build Your AI Agent",
          url: "https://www.youtube.com/watch?v=5lNy7mOuIlM",
          source: "YouTube — March 2026",
          description: "End-to-end walkthrough of building an AI agent in n8n that connects to messaging channels — the exact architecture used in Module 9's WhatsApp chatbot project.",
        },
        {
          type: "video",
          title: "What is n8n? Complete Beginner's Guide to Workflow Automation 2026",
          url: "https://www.youtube.com/watch?v=GEMl9ExpKjM",
          source: "YouTube — February 2026",
          description: "Covers n8n webhook setup and real-time event handling — essential for building the WhatsApp message receive-and-respond loop in Module 9.",
        },
        {
          type: "article",
          title: "What is RAG? Retrieval-Augmented Generation Explained Simply",
          url: "https://www.pinecone.io/learn/retrieval-augmented-generation/",
          source: "Pinecone",
          description: "Clear explanation of how to ground AI chatbots in your own business data using retrieval — the technique behind smart knowledge bases.",
        },
        {
          type: "tool",
          title: "Twilio Console — WhatsApp Sandbox",
          url: "https://console.twilio.com/",
          source: "Twilio",
          description: "The platform for testing WhatsApp automation for free. Set up your sandbox here before the module project.",
        },
      ],
    },
    {
      id: 10,
      title: "Business Automation Systems",
      week: "Week 10–11",
      duration: "10 hours",
      tag: "Systems",
      color: "#4CAF50",
      icon: "🏢",
      overview: "Individual automations are powerful. But business automation systems — interconnected automations that work together across an entire function — are transformative. This module shows you how to design and build complete automation systems for sales, HR, and operations.",
      sections: [
        {
          title: "Systems Thinking for Automation",
          content: `A business automation system is a set of interconnected automations that collectively handle an entire business function.

**The difference:**
Single automation: "When a lead fills a form, send a welcome email."
Automation system: "The entire journey from first contact to closed deal — every touchpoint automated."

**How to design a system:**

1. **Map the full customer/employee journey** — Every interaction from start to finish
2. **Identify the data model** — What data exists at each stage? How does it evolve?
3. **Design the state machine** — What are the possible statuses/stages? What triggers a transition?
4. **Build bottom-up, think top-down** — Understand the full system before building the first component
5. **Plan inter-automation communication** — How do automations trigger and pass data to each other?

**The Four Core Business Systems:**

**1. Customer Acquisition System** — Lead capture → qualification → nurturing → conversion
**2. Customer Success System** — Onboarding → engagement → support → renewal
**3. Operations System** — Order/service delivery → tracking → completion → feedback
**4. Internal Operations System** — HR, finance, compliance, reporting

Each of these can be a portfolio project in its own right.`,
        },
        {
          title: "Complete Sales Automation System",
          content: `Here's the architecture for a complete sales automation system:

**Stage 1: Lead Capture (Automations 1-2)**
- Multi-channel lead collection (website, LinkedIn, referral, events)
- Lead deduplication (check if contact already exists before creating)
- Lead enrichment (use Clearbit or Apollo API to add company data)
- Lead scoring (AI-based on company size, industry, budget signals)

**Stage 2: Lead Qualification (Automations 3-4)**
- Automated qualification questionnaire sent to new leads
- Response analysis with AI (qualified/unqualified/nurture)
- CRM record creation with all enriched data
- Assignment to appropriate sales rep based on territory/industry

**Stage 3: Outreach (Automations 5-7)**
- Day 1: Personalized intro email (AI-written, reviewed by rep)
- Day 3: LinkedIn connection request + message
- Day 7: Follow-up email with relevant case study
- Day 14: Last attempt + offer of free resource
- At any point: If they reply → stop sequence → notify rep → move to Active stage

**Stage 4: Active Sales (Automations 8-9)**
- Meeting booked via Calendly → CRM updated → prep brief auto-sent to rep
- Proposal sent → tracking pixel → notify rep when opened → follow-up triggered
- Contract sent → esign reminder sequence

**Stage 5: Close & Onboard (Automations 10-11)**
- Deal marked Won → create customer record → trigger onboarding sequence
- Deal marked Lost → reason captured → enter loss analysis report
- Invoice generation → payment follow-up sequence

**The data spine:**
One CRM record per contact, updated at every stage. Every interaction logged. Full history visible. No manual data entry.`,
        },
        {
          title: "HR Automation System",
          content: `HR is one of the richest areas for automation — lots of repetitive, process-driven work.

**Recruitment Automation System:**

Step 1: Job posting published → auto-shared to LinkedIn, Jobslist.ng, Indeed via API
Step 2: Application received → CV parsed by AI → candidate profile created in ATS (Airtable)
Step 3: AI screening → score against job criteria → auto-reject below threshold with kind email → advance above threshold
Step 4: Assessment sent automatically to shortlisted candidates
Step 5: Results received → ranked by AI → top candidates invited for interview via Calendly
Step 6: Interview scheduled → preparation pack sent to interviewer → reminder sent to candidate

**Employee Lifecycle Automation:**

Onboarding: Offer letter accepted → IT access request → System account creation → Welcome email series → 30/60/90 day check-in schedule

Performance: Quarterly review cycle reminder → Self-assessment form sent → Manager review form sent → Calibration reminder → Final rating update → Compensation review trigger if applicable

Offboarding: Resignation received → Checklist created → IT access revocation scheduled → Exit interview scheduled → Final payment calculation triggered → Reference letter templated

**Leave Management Automation:**
Employee submits leave request → Check team calendar for conflicts → Check balance → Manager notified → Approval/rejection → Employee notified → Calendar updated → Attendance system updated

All of these are buildable with what you've learned.`,
        },
      ],
      project: {
        title: "Business Process Automation System",
        duration: "8–10 hours",
        difficulty: "Advanced",
        description: "Build a complete, multi-automation business system for one function of your choice. This is your most complex project yet — multiple interconnected automations, a shared data model, and a complete process from start to finish.",
        deliverables: [
          "Complete data model (3+ linked Airtable tables)",
          "Minimum 4 interconnected automations",
          "Full process coverage (trigger to conclusion)",
          "Error handling across all automations",
          "Management dashboard (Looker Studio)",
          "System architecture document",
          "Demo video walkthrough",
        ],
        guide: [
          {
            step: "Step 1: Choose your business system and define scope (45 mins)",
            detail: "Choose one: Complete Sales System (lead to close), Recruitment System (posting to offer), Customer Onboarding System (signup to active user), or Event Management System (registration to post-event). Define the start state (what triggers the system?), the end state (what does 'done' look like?), the key stages in between, and the minimum data needed at each stage. Draw this as a flowchart before writing a single line of automation.",
          },
          {
            step: "Step 2: Build your data model (60 mins)",
            detail: "In Airtable, build ALL the tables you'll need. For a Sales System: Leads → Contacts → Companies → Deals → Activities → Communications. Set up all the linked fields between tables. Add formula fields for computed values (deal age, days in current stage, etc.). Add select fields for all status/stage fields. Populate with 15-20 realistic test records. Your data model is the foundation — get this right and everything else is easier.",
          },
          {
            step: "Step 3: Build automation 1 — the intake (60 mins)",
            detail: "Build the automation that starts your system. For Sales: Multi-source lead intake (form + webhook), deduplication check (does this email already exist in Airtable?), create/update record, AI enrichment (use AI to research company based on domain), initial score, assignment to rep. Test with 5 different inputs including edge cases (duplicate email, missing field).",
          },
          {
            step: "Step 4: Build automations 2-3 — the core process (120 mins)",
            detail: "Build the middle-of-funnel automations. These typically involve: Triggered by status changes in Airtable (when status changes to 'Qualified', trigger next automation), Outreach sequences (emails, notifications), Task creation for human actors, AI-assisted content generation (emails, assessments, briefs). Each automation should update the Airtable record so you have full audit trail.",
          },
          {
            step: "Step 5: Build automation 4 — the completion handler (60 mins)",
            detail: "Build the automation that handles the end state. For Sales — Won: Create customer record, trigger onboarding, generate invoice, update metrics. For Sales — Lost: Log reason, enter analytics, start re-engagement sequence for 6 months later. This automation should also update your reporting dashboard metrics.",
          },
          {
            step: "Step 6: Dashboard + documentation + demo video (90 mins)",
            detail: "Looker Studio: Connect to your Airtable (via CSV or direct connector). Build: Pipeline view (count by stage), Conversion rates (% from each stage to next), Activity metrics (emails sent, responses received), Velocity (average days in each stage). Then record a 5-minute Loom demo: show a record moving through your entire system from start to finish. This is your most impressive portfolio piece.",
          },
        ],
        tools: ["Make.com or n8n (your choice)", "Airtable (paid plan may be needed for volume)", "OpenAI API", "Gmail + Calendly", "Looker Studio", "Loom"],
        successCriteria: "A new entry moves from system trigger to completion automatically — every stage logged, every stakeholder notified, every action taken without human intervention except where explicitly designed.",
      },
      resources: [
        {
          type: "article",
          title: "Sales Automation: The Complete Guide",
          url: "https://blog.hubspot.com/sales/sales-automation",
          source: "HubSpot Blog",
          description: "HubSpot's comprehensive guide to automating the entire sales process — from lead capture to closed deal.",
        },
        {
          type: "article",
          title: "HR Process Automation — 10 Workflows to Automate Today",
          url: "https://www.process.st/hr-automation/",
          source: "Process Street",
          description: "Practical guide to the highest-value HR automation opportunities with step-by-step implementation guidance.",
        },
        {
          type: "video",
          title: "Make.com Full Course 2026: Build Complete Business Automation Systems",
          url: "https://www.youtube.com/watch?v=CLutx-rqGgc",
          source: "YouTube — January 2026",
          description: "Walks through building complete business automation systems in Make.com — lead capture, CRM updates, email sequences, and reporting pipelines end to end.",
        },
        {
          type: "video",
          title: "Make.com Tutorial for Beginners (2026) — Full Guide incl. HR & Ops Workflows",
          url: "https://www.youtube.com/watch?v=SVkiqiSVo3k",
          source: "YouTube — January 2026",
          description: "Covers building multi-step business workflows in Make.com with Airtable — including HR and operations use cases directly applicable to Module 10's project.",
        },
        {
          type: "article",
          title: "How to Map and Automate Your Customer Journey",
          url: "https://zapier.com/blog/customer-journey-automation/",
          source: "Zapier Blog",
          description: "Guide to mapping every customer touchpoint and identifying which interactions should be automated versus kept human.",
        },
        {
          type: "tool",
          title: "Looker Studio Gallery — Dashboard Templates",
          url: "https://lookerstudio.google.com/gallery",
          source: "Google Looker Studio",
          description: "Browse real dashboard templates you can copy and adapt for your business automation reporting system.",
        },
      ],
    },
    {
      id: 11,
      title: "Advanced AI Automation Systems",
      week: "Week 11",
      duration: "8 hours",
      tag: "Advanced",
      color: "#FF9800",
      icon: "🧠",
      overview: "You're now in advanced territory. This module covers AI agents — systems that can plan, reason, and take multi-step actions autonomously. You'll also learn to build multi-agent systems where different AI agents collaborate to solve complex problems.",
      sections: [
        {
          title: "AI Agents: What They Are and How They Work",
          content: `**The key difference: Agents can decide their own steps.**

A regular automation: Step 1 → Step 2 → Step 3. Fixed. Predictable. Brittle if inputs change.

An AI agent: Given a goal → Plans steps → Executes steps using tools → Evaluates results → Adjusts if needed → Delivers outcome.

**The ReAct pattern (Reason + Act):**
This is how most AI agents work:
1. **Observe** — What is the current state? What was just returned?
2. **Think** — What should I do next to achieve the goal?
3. **Act** — Use a tool (search, calculate, query database, call API)
4. **Observe** — What did the tool return?
5. **Think** → **Act** (repeat until goal is achieved)
6. **Return** — Provide the final answer

**What gives an agent power: TOOLS**
Without tools, an AI is just text generation. With tools, it can interact with the world:
- **Web search** — Find current information
- **Code execution** — Run Python scripts, do calculations
- **Database queries** — Look up, create, update records
- **API calls** — Interact with external services
- **File operations** — Read, write, process documents
- **Other agents** — Call specialized sub-agents

**Limitations to design around:**
- Context window limits (can't remember infinite conversation)
- Tool call failures (design retry logic)
- Hallucination risks (especially on factual claims — always ground critical agents with real data)
- Cost (agents can use many API calls to complete complex tasks)`,
        },
        {
          title: "Building AI Agents in n8n",
          content: `n8n's AI Agent node (powered by LangChain) is the most accessible way to build production agents without deep coding.

**Setting up the AI Agent:**
1. Add "AI Agent" node
2. Select your LLM (OpenAI GPT-4, Claude, etc.)
3. Write a clear agent prompt (the goal and instructions)
4. Add tools (connect tool nodes)

**Writing effective agent prompts:**
\'\'\`
You are a business research analyst.

Your goal is to research a given company and produce a structured intelligence report.

You have access to these tools:
- web_search: Search the internet for current information
- get_company_data: Look up company details in our database
- calculate: Perform financial calculations

Instructions:
1. Always start by checking our internal database for existing data
2. Then search for recent news (last 6 months)
3. Look for the company's leadership, products, and challenges
4. Calculate relevant metrics if financial data is available
5. Produce a structured report using the template provided

Output format:
- Company Overview (2 sentences)
- Recent Developments (3 bullet points)
- Key Challenges (2 bullet points)  
- Opportunity Assessment (1 paragraph)
- Data sources used (list)
\'\'\`

**Memory types for agents:**

**Window Buffer Memory** — Remembers last N messages. Simple, works for most use cases.

**Summary Memory** — After N messages, summarizes conversation and stores summary. Good for long conversations.

**Vector Store Memory** — Stores memories as embeddings; retrieves relevant memories by semantic similarity. Best for agents that need to remember facts over time.`,
        },
        {
          title: "Multi-Agent Systems",
          content: `**Why multi-agent?**
Complex tasks can exceed the capability of a single agent. Multi-agent systems divide work between specialized agents that collaborate.

**Common patterns:**

**Orchestrator + Specialists:**
One "manager" agent receives the task, breaks it down, and delegates to specialist agents. Each specialist returns results. Manager synthesizes final output.

Example: "Create a marketing campaign for our new product"
- Orchestrator breaks task into: Market research + Copywriting + Visual brief + Distribution plan
- Research Agent: Searches for competitor campaigns, target audience data
- Copy Agent: Writes campaign messages, taglines, email copy
- Strategy Agent: Plans channels, timeline, budget allocation
- Orchestrator: Combines all outputs into a coherent campaign document

**Pipeline pattern:**
Agent 1 → Agent 2 → Agent 3 (each agent processes and passes to the next)

Example: Content production pipeline
- Agent 1 (Researcher): Gathers facts and sources
- Agent 2 (Writer): Writes content based on research
- Agent 3 (Editor): Reviews and improves the writing
- Agent 4 (SEO Agent): Optimizes for search

**Debate pattern (for high-stakes decisions):**
Two agents argue opposing views on a question, a third agent evaluates and reaches a conclusion. Used for risk assessment, strategy decisions, content review.

**Building multi-agent systems in n8n:**
Use sub-workflow calling:
- Each agent is its own n8n workflow
- The orchestrator calls sub-workflows using the "Execute Workflow" node
- Results are passed back and combined`,
        },
      ],
      project: {
        title: "AI Agent System",
        duration: "8–10 hours",
        difficulty: "Expert",
        description: "Build a multi-agent AI system that solves a complex, multi-step business problem. This is your most sophisticated project and the centerpiece of your portfolio.",
        deliverables: [
          "Orchestrator agent with 3+ tool integrations",
          "At least 2 specialized sub-agents",
          "Agent memory system",
          "Error handling and fallback logic",
          "Demonstration with 5+ complex test scenarios",
          "Architecture diagram",
          "Performance analysis (time taken, accuracy, cost per run)",
        ],
        guide: [
          {
            step: "Step 1: Choose your multi-agent system (30 mins)",
            detail: "Choose one: (A) Research & Outreach Agent — researches companies, finds contacts, drafts personalized emails. (B) Recruitment Agent — screens CVs, researches candidates, schedules interviews, briefs interviewers. (C) Content Production Agent — researches topic, writes article, creates social snippets, suggests images. (D) Business Intelligence Agent — monitors news, analyzes impact on your business, generates daily briefing. The more specific your choice, the better your system will be.",
          },
          {
            step: "Step 2: Design the agent architecture (45 mins)",
            detail: "Draw your system: What is the orchestrator's job? What are the specialized agents? What tools does each agent need? What data passes between agents? What is the final output format? Create an architecture diagram (draw.io) before building anything. This design step prevents wasted hours rebuilding.",
          },
          {
            step: "Step 3: Build the specialist agents (120 mins)",
            detail: "Build each specialist agent as a separate n8n workflow. Each should: Have a clear, single responsibility, Accept structured input, Return structured output (JSON), Handle errors gracefully, Be testable in isolation. Build and test each specialist separately before connecting them. Example for Research Agent: Input = {company_name, website}. Output = {summary, recent_news, leadership, challenges, opportunity_score}.",
          },
          {
            step: "Step 4: Build the orchestrator (90 mins)",
            detail: "The orchestrator: Receives the high-level task, Plans the steps (you can use AI to generate the plan or hardcode the flow), Calls specialist agents in the right sequence using Execute Workflow nodes, Handles failures (if specialist fails, retry or use fallback), Combines results from all specialists, Produces the final output. Add memory: store the agent's reasoning and results in Airtable for review.",
          },
          {
            step: "Step 5: Test with complex scenarios (60 mins)",
            detail: "Run 5 complex real-world test cases. Example for Research Agent: 'Find and qualify 3 potential enterprise clients for an HR software company in Nigeria.' Evaluate: Was the output accurate? Were all steps completed? Did it handle ambiguous inputs? How long did it take? How much did it cost (count API calls)? Document failures and improvements made.",
          },
          {
            step: "Step 6: Build architecture documentation (45 mins)",
            detail: "Create: Architecture diagram with all agents and data flows, Agent capability matrix (what each agent can and cannot do), Known limitations and edge cases, Cost analysis (estimated cost per run), Potential improvements (v2 features). Record a demo video showing the system handling a complex task end-to-end. This is the most impressive item in your portfolio.",
          },
        ],
        tools: ["n8n (primary platform for this module)", "OpenAI API (GPT-4 recommended for agents)", "Airtable (agent memory)", "Serper.dev or Tavily (web search API)", "All previous tool stack"],
        successCriteria: "Your multi-agent system can receive a complex, ambiguous task and produce a complete, high-quality output through autonomous collaboration between specialized agents.",
      },
      resources: [
        {
          type: "article",
          title: "What Are AI Agents? A Beginner's Guide",
          url: "https://www.ibm.com/topics/ai-agents",
          source: "IBM",
          description: "Clear, well-structured explainer on what AI agents are, how they work, and where they are being used today.",
        },
        {
          type: "article",
          title: "LangChain Conceptual Guide — Agents",
          url: "https://python.langchain.com/docs/concepts/agents/",
          source: "LangChain Docs",
          description: "The framework underlying n8n's agent system. Understanding these concepts helps you design better agents.",
        },
        {
          type: "video",
          title: "AI Agents Explained: How to Set Up and Use AI Agents in 2026",
          url: "https://www.youtube.com/watch?v=S7CVWaGy4gk",
          source: "YouTube — May 2026",
          description: "The complete guide to agentic AI in 2026: how agents work, which platforms are best, prompt structures for reliable agents, and real deployment examples.",
        },
        {
          type: "video",
          title: "n8n Automation Tutorial 2026: Build AI Agents & Multi-Step Workflows",
          url: "https://www.youtube.com/watch?v=jCWPqTDgplk",
          source: "YouTube — April 2026",
          description: "Advanced n8n tutorial covering AI Agent nodes, tool configuration, sub-workflow calling, and multi-agent orchestration patterns — exactly what Module 11 builds.",
        },
        {
          type: "article",
          title: "Designing Multi-Agent Systems — Patterns and Best Practices",
          url: "https://www.anthropic.com/research/building-effective-agents",
          source: "Anthropic",
          description: "Research-backed guide from Anthropic on how to design reliable, effective AI agent systems — required reading.",
        },
        {
          type: "tool",
          title: "Serper.dev — Web Search API for AI Agents",
          url: "https://serper.dev/",
          source: "Serper",
          description: "Affordable Google Search API that gives your AI agents real-time web access. Free tier available for development.",
        },
      ],
    },
    {
      id: 12,
      title: "Capstone Project",
      week: "Week 12",
      duration: "15 hours",
      tag: "Capstone",
      color: "#FFD700",
      icon: "🏆",
      overview: "The capstone is where everything comes together. You will design, build, document, and present a complete AI automation platform that solves a real business problem. This is your graduation project and the flagship of your professional portfolio.",
      sections: [
        {
          title: "Capstone Project Options",
          content: `Choose one of these capstone tracks, or propose your own:

**Track A: AI-Powered Recruitment Platform**
Build a complete end-to-end recruitment system:
- Job posting distribution (LinkedIn, Jobberman, JobDesk via API)
- Intelligent CV screening with AI scoring
- Automated candidate communication pipeline
- AI-powered interview question generation
- Offer letter automation
- Onboarding trigger system
- Recruitment analytics dashboard

**Track B: Customer Experience Automation Platform**
Build an intelligent CX system:
- Multi-channel lead capture (web, WhatsApp, email, social)
- AI-powered customer segmentation
- Personalized onboarding journey
- AI customer support bot with human escalation
- Proactive churn prediction with intervention workflow
- Customer satisfaction tracking and reporting
- Executive dashboard with real-time metrics

**Track C: Business Intelligence Automation**
Build an automated intelligence platform:
- Data collection from multiple external sources (APIs, web scraping)
- AI analysis and pattern detection
- Automated report generation
- Alert system for threshold breaches
- Predictive modeling (which customers will churn, which leads will convert)
- Executive briefing automation
- Custom dashboard for decision-makers

**Track D: HR Operations Platform**
Build a complete HR automation system:
- Recruitment pipeline (as above)
- Employee onboarding automation
- Performance review cycle management
- Leave and attendance automation
- Learning and development tracking
- HR analytics dashboard
- Payroll preparation automation`,
        },
        {
          title: "Capstone Requirements",
          content: `Your capstone must demonstrate mastery of all course elements:

**Technical Requirements:**
✅ Minimum 8 interconnected automations
✅ At least 3 different automation platforms used (Zapier, Make, n8n)
✅ AI integration (LLM calls for at least 3 distinct use cases)
✅ At least one AI agent with tool use
✅ At least one conversational interface (chatbot or AI assistant)
✅ Proper data architecture (minimum 3 linked tables)
✅ API integrations (minimum 2 external APIs)
✅ Error handling in all critical paths
✅ Reporting and analytics dashboard

**Documentation Requirements:**
✅ System architecture document with diagrams
✅ Process documentation for every automation
✅ API documentation for any custom endpoints
✅ Data model documentation
✅ User guide (how to use the system)
✅ Admin guide (how to maintain the system)

**Presentation Requirements:**
✅ 15-minute live demonstration
✅ Problem statement (what business problem does this solve?)
✅ Solution architecture overview
✅ Live demo of end-to-end flow
✅ Results and metrics (time saved, errors reduced, capacity increased)
✅ Lessons learned and future improvements

**Portfolio Requirements:**
✅ GitHub repository with documentation
✅ Loom video walkthrough (10-15 minutes)
✅ Case study write-up (1,500 words)
✅ Screenshots and architecture diagrams`,
        },
        {
          title: "From Student to Specialist: Your Career Path",
          content: `Completing this course positions you for multiple career paths:

**Career Option 1: AI Automation Specialist (Employee)**
Companies hiring right now: Fintechs, consulting firms, large enterprises building automation COEs.
Typical roles: Automation Engineer, AI Workflow Specialist, Digital Transformation Analyst, HR Tech Specialist
Salary range (Nigeria): ₦3M–₦12M/year. Remote global roles: $40,000–$90,000/year.

**Career Option 2: Automation Consultant (Freelance)**
What you offer: Build custom automation systems for SMEs and enterprises
Typical projects: ₦500,000–₦5,000,000 per project
Retainer clients: ₦150,000–₦500,000/month for maintenance and optimization
Start on: Upwork, Fiverr, LinkedIn, local networking

**Career Option 3: Build Your Own Automation Product**
Package your expertise into a SaaS tool or productized service for a specific niche.
Example: "HR Automation Suite for Nigerian SMEs" — sell to 50 companies at ₦50,000/month = ₦2.5M/month

**Your immediate next steps after graduating:**
1. Finalize and polish your portfolio (5 best projects)
2. Update LinkedIn: Add "AI Automation Specialist" to title + detailed project descriptions
3. Start publishing content: Write about what you built, problems you solved
4. Reach out to 10 businesses in your network: offer a free 30-minute "automation audit"
5. Pitch to convert 1 audit to a paid project within 30 days of graduating

**Communities to join:**
- Zapier Community Forum
- n8n Community (community.n8n.io)
- Make.com Community
- Automation Anywhere / UiPath communities
- African tech Slack groups and Discord servers`,
        },
      ],
      project: {
        title: "Capstone: Full AI Automation Platform",
        duration: "15–20 hours",
        difficulty: "Expert",
        description: "Design, build, document, and present a complete AI automation platform that solves a real, meaningful business problem. This is your professional portfolio centerpiece and demonstrates your capability as an AI Automation Specialist.",
        deliverables: [
          "Complete working system (8+ automations)",
          "All technical and documentation requirements met",
          "Live demonstration readiness",
          "Professional portfolio package (video, case study, diagrams)",
          "GitHub repository with full documentation",
          "Presentation deck",
        ],
        guide: [
          {
            step: "Week 12, Day 1-2: Planning and Architecture (4 hours)",
            detail: "Choose your track. Interview a real person who works in that function (even one person is enough) to understand real pain points. Define your problem statement precisely. Design your complete system architecture before building anything. Create: System diagram, data model, automation inventory (list of all 8+ automations with descriptions), tool stack, timeline for the week. Get mentor/instructor sign-off on your plan before building.",
          },
          {
            step: "Week 12, Day 2-4: Core Build (8 hours)",
            detail: "Build all automations in priority order: Start with the data backbone (your Airtable/database). Build the ingestion automations first (so you have test data flowing). Build core process automations next. Build reporting and analytics last. Test after every component. Keep a build log of issues encountered and how you solved them — this becomes part of your documentation.",
          },
          {
            step: "Week 12, Day 4-5: Integration and Testing (4 hours)",
            detail: "Connect all automations and test end-to-end with realistic scenarios. Run at least 10 complete test cases. Test edge cases and failure scenarios. Fix all critical bugs. Document known limitations. Performance check: is the system fast enough? Reliable enough? Does it cost too much per run?",
          },
          {
            step: "Week 12, Day 5-6: Documentation (4 hours)",
            detail: "Write: System architecture document (with diagrams). Process documentation for each automation (include screenshots). Data model documentation. User guide. Admin guide. Record the Loom walkthrough video. Write the case study. Create the GitHub repository and push all documentation.",
          },
          {
            step: "Week 12, Day 6-7: Presentation Prep and Polish (3 hours)",
            detail: "Build your presentation deck (max 15 slides): Problem statement, Your solution overview, Architecture, Live demo (practice this 3 times), Key metrics and value delivered, Lessons learned, Next steps. Rehearse your demo — have a backup plan (screenshots) if live demo has issues. Polish your case study and share on LinkedIn before your presentation day.",
          },
        ],
        tools: ["All tools from throughout the course", "GitHub (free) for repository", "Loom (free) for video", "Google Slides or PowerPoint for presentation", "Canva for diagrams"],
        successCriteria: "Your capstone should be something you're proud to show any employer or potential client. It should clearly demonstrate the ability to: understand a business problem, design a solution, build it reliably, document it professionally, and present it compellingly.",
      },
      resources: [
        {
          type: "article",
          title: "How to Build an AI Automation Portfolio That Gets You Hired",
          url: "https://zapier.com/blog/automation-portfolio/",
          source: "Zapier Blog",
          description: "Practical advice on documenting and presenting your automation projects to employers and clients.",
        },
        {
          type: "article",
          title: "Freelancing as an Automation Specialist — How to Get Your First Client",
          url: "https://www.upwork.com/resources/how-to-get-first-job-on-upwork",
          source: "Upwork",
          description: "Step-by-step guide to landing your first freelance automation project on Upwork — the world's largest freelance marketplace.",
        },
        {
          type: "video",
          title: "How to Present Your Automation Work in 2026: Setup, Strategy & Pitching",
          url: "https://www.youtube.com/watch?v=AqVB9ZU9cGg",
          source: "YouTube — January 2026",
          description: "Covers how to frame and present automation projects to non-technical decision-makers — strategy, business value framing, and live demo best practices.",
        },
        {
          type: "video",
          title: "How to Build and Showcase Your AI Automation Portfolio in 2026",
          url: "https://www.youtube.com/watch?v=MYeBSy5eHBk",
          source: "YouTube — January 2026",
          description: "Practical guide to documenting your automation projects, recording demo videos, writing case studies, and sharing on LinkedIn to attract clients and employers.",
        },
        {
          type: "article",
          title: "The AI Automation Landscape in Africa — Opportunities for Specialists",
          url: "https://techcabal.com/category/artificial-intelligence/",
          source: "TechCabal",
          description: "Stay current on how African businesses are adopting AI and automation — essential context for building a local client base.",
        },
        {
          type: "tool",
          title: "Loom — Free Screen Recording for Portfolio Documentation",
          url: "https://www.loom.com/",
          source: "Loom",
          description: "The best tool for recording your automation demos. Free plan gives you unlimited videos up to 5 minutes — perfect for portfolio showcases.",
        },
      ],
    },
  ],
};

const tagColors = {
  Foundation: "#6B7280",
  "Core Skill": "#FF6B35",
  Build: "#3B82F6",
  Data: "#00B4D8",
  Technical: "#2EC4B6",
  AI: "#F72585",
  Systems: "#4CAF50",
  Advanced: "#FF9800",
  Capstone: "#FFD700",
};

export default function AIAutomationCourse() {
  const [activeModule, setActiveModule] = useState(null);
  const [activeSection, setActiveSection] = useState(0);
  const [showProject, setShowProject] = useState(false);
  const [activeProjectStep, setActiveProjectStep] = useState(null);
  const [progress, setProgress] = useState({});
  const [view, setView] = useState("home"); // home | module | project

  const module = activeModule !== null ? COURSE_DATA.modules[activeModule] : null;

  const toggleProgress = (modId) => {
    setProgress((p) => ({ ...p, [modId]: !p[modId] }));
  };

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalModules = COURSE_DATA.modules.length;
  const progressPct = Math.round((completedCount / totalModules) * 100);

  if (view === "module" && module) {
    return (
      <ModuleView
        module={module}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        showProject={showProject}
        setShowProject={setShowProject}
        activeProjectStep={activeProjectStep}
        setActiveProjectStep={setActiveProjectStep}
        onBack={() => { setView("home"); setShowProject(false); setActiveSection(0); }}
        completed={progress[module.id]}
        onToggleComplete={() => toggleProgress(module.id)}
        modules={COURSE_DATA.modules}
        onNavModule={(idx) => { setActiveModule(idx); setActiveSection(0); setShowProject(false); }}
      />
    );
  }

  return (
    <HomeView
      course={COURSE_DATA}
      progress={progress}
      completedCount={completedCount}
      progressPct={progressPct}
      onSelectModule={(idx) => { setActiveModule(idx); setView("module"); }}
    />
  );
}

function HomeView({ course, progress, completedCount, progressPct, onSelectModule }) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: "#E8E8F0",
    }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #0A0A0F 0%, #12121F 50%, #0F0F1A 100%)",
        borderBottom: "1px solid #1E1E35",
        padding: "48px 24px 40px",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(0,212,170,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,170,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", maxWidth: 800, margin: "0 auto" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.3)",
            borderRadius: 20, padding: "4px 14px", marginBottom: 20,
            fontSize: 12, color: "#00D4AA", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600,
          }}>
            <span>●</span> 12-Week Intensive Program
          </div>
          <h1 style={{
            fontSize: "clamp(32px, 6vw, 56px)", fontWeight: 800,
            lineHeight: 1.1, marginBottom: 16,
            background: "linear-gradient(135deg, #FFFFFF 0%, #00D4AA 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            {course.title}
          </h1>
          <p style={{ fontSize: 18, color: "#8888AA", marginBottom: 8 }}>{course.subtitle}</p>
          <p style={{ fontSize: 14, color: "#00D4AA", marginBottom: 32 }}>{course.tagline}</p>

          {/* Stats */}
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 32 }}>
            {[
              { label: "Modules", value: "12" },
              { label: "Projects", value: "12" },
              { label: "Hours", value: "100+" },
              { label: "Tools", value: "15+" },
            ].map(s => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "#FFFFFF" }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#8888AA", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#8888AA" }}>Your Progress</span>
              <span style={{ fontSize: 13, color: "#00D4AA", fontWeight: 600 }}>{completedCount}/{12} modules completed</span>
            </div>
            <div style={{ height: 6, background: "#1E1E35", borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                height: "100%", width: `${progressPct}%`,
                background: "linear-gradient(90deg, #00D4AA, #7B61FF)",
                borderRadius: 3, transition: "width 0.5s ease",
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Module Grid */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#FFFFFF", marginBottom: 24 }}>Course Modules</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {course.modules.map((mod, idx) => (
            <ModuleCard
              key={mod.id}
              module={mod}
              index={idx}
              completed={progress[mod.id]}
              onClick={() => onSelectModule(idx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ module, index, completed, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        border: `1px solid ${hovered ? module.color + "60" : "#1E1E35"}`,
        borderRadius: 12, padding: "16px 20px",
        cursor: "pointer", transition: "all 0.2s ease",
        display: "flex", alignItems: "center", gap: 16,
      }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 10,
        background: `${module.color}15', border: '1px solid ${module.color}40`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20, flexShrink: 0,
      }}>
        {module.icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: module.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            {module.week}
          </span>
          <span style={{
            fontSize: 10, background: `${tagColors[module.tag]}20`,
            color: tagColors[module.tag], padding: "2px 8px", borderRadius: 10,
            fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em",
          }}>
            {module.tag}
          </span>
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "#E8E8F0", marginBottom: 2 }}>
          {index + 1}. {module.title}
        </div>
        <div style={{ fontSize: 12, color: "#6666AA" }}>{module.duration} · {module.sections.length} lessons + project</div>
      </div>
      {completed && (
        <div style={{
          width: 24, height: 24, borderRadius: "50%",
          background: "#00D4AA", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 12, flexShrink: 0,
        }}>✓</div>
      )}
      <div style={{ color: "#4444AA", fontSize: 16, flexShrink: 0 }}>›</div>
    </div>
  );
}

function ModuleView({ module, activeSection, setActiveSection, showProject, setShowProject, activeProjectStep, setActiveProjectStep, onBack, completed, onToggleComplete, modules, onNavModule }) {
  const [showResources, setShowResources] = useState(false);

  const goToSection = (i) => { setActiveSection(i); setShowProject(false); setShowResources(false); };
  const goToProject = () => { setShowProject(true); setShowResources(false); };
  const goToResources = () => { setShowResources(true); setShowProject(false); };

  const isLesson = !showProject && !showResources;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: "#E8E8F0",
    }}>
      {/* Module Header */}
      <div style={{
        background: "#0D0D18",
        borderBottom: "1px solid #1E1E35",
        padding: "16px 24px",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={onBack} style={{
            background: "none", border: "1px solid #2A2A45",
            color: "#8888AA", borderRadius: 8, padding: "6px 12px",
            cursor: "pointer", fontSize: 13,
          }}>← Back</button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 11, color: module.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{module.week}</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {module.icon} {module.title}
            </div>
          </div>
          <button
            onClick={onToggleComplete}
            style={{
              background: completed ? "#00D4AA15" : "none",
              border: `1px solid ${completed ? "#00D4AA" : "#2A2A45"}`,
              color: completed ? "#00D4AA" : "#8888AA",
              borderRadius: 8, padding: "6px 12px",
              cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
            }}
          >
            {completed ? "✓ Done" : "Mark Done"}
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "24px" }}>
        {/* Overview */}
        <div style={{
          background: `${module.color}08`,
          border: `1px solid ${module.color}25`,
          borderRadius: 12, padding: "20px",
          marginBottom: 24,
        }}>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#C0C0D8", margin: 0 }}>{module.overview}</p>
        </div>

        {/* Tab Nav */}
        <div style={{
          display: "flex", gap: 3,
          background: "#0D0D18", border: "1px solid #1E1E35",
          borderRadius: 10, padding: 4, marginBottom: 24, flexWrap: "nowrap",
        }}>
          {module.sections.map((s, i) => (
            <button
              key={i}
              onClick={() => goToSection(i)}
              style={{
                flex: 1, background: isLesson && activeSection === i ? `${module.color}20` : "none",
                border: isLesson && activeSection === i ? `1px solid ${module.color}50` : "1px solid transparent",
                color: isLesson && activeSection === i ? "#FFFFFF" : "#6666AA",
                borderRadius: 7, padding: "8px 4px", cursor: "pointer",
                fontSize: "clamp(9px, 2vw, 12px)", fontWeight: 600, transition: "all 0.2s",
              }}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={goToProject}
            style={{
              flex: 2, background: showProject ? "#FFD70020" : "none",
              border: showProject ? "1px solid #FFD70050" : "1px solid transparent",
              color: showProject ? "#FFD700" : "#6666AA",
              borderRadius: 7, padding: "8px 6px", cursor: "pointer",
              fontSize: "clamp(9px, 2vw, 12px)", fontWeight: 700, transition: "all 0.2s", whiteSpace: "nowrap",
            }}
          >
            🏗 Project
          </button>
          <button
            onClick={goToResources}
            style={{
              flex: 2, background: showResources ? "#7B61FF20" : "none",
              border: showResources ? "1px solid #7B61FF60" : "1px solid transparent",
              color: showResources ? "#A594FF" : "#6666AA",
              borderRadius: 7, padding: "8px 6px", cursor: "pointer",
              fontSize: "clamp(9px, 2vw, 12px)", fontWeight: 700, transition: "all 0.2s", whiteSpace: "nowrap",
            }}
          >
            📚 Resources
          </button>
        </div>

        {/* Content */}
        {isLesson ? (
          <SectionView section={module.sections[activeSection]} color={module.color} />
        ) : showProject ? (
          <ProjectView
            project={module.project}
            color={module.color}
            activeStep={activeProjectStep}
            setActiveStep={setActiveProjectStep}
          />
        ) : (
          <ResourcesView resources={module.resources} color={module.color} />
        )}

        {/* Module Nav */}
        <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
          {module.id > 1 && (
            <button
              onClick={() => onNavModule(module.id - 2)}
              style={{
                flex: 1, background: "#0D0D18", border: "1px solid #1E1E35",
                color: "#8888AA", borderRadius: 10, padding: "12px",
                cursor: "pointer", fontSize: 13,
              }}
            >
              ← Module {module.id - 1}
            </button>
          )}
          {module.id < modules.length && (
            <button
              onClick={() => onNavModule(module.id)}
              style={{
                flex: 1, background: `${module.color}15`,
                border: `1px solid ${module.color}40`,
                color: module.color, borderRadius: 10, padding: "12px",
                cursor: "pointer", fontSize: 13, fontWeight: 600,
              }}
            >
              Module {module.id + 1} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionView({ section, color }) {
  const renderContent = (text) => {
    const lines = text.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("```")) return null;
      if (line.startsWith("**") && line.endsWith("**") && !line.slice(2, -2).includes("**")) {
        return (
          <p key={i} style={{ fontWeight: 700, color: "#FFFFFF", fontSize: 15, marginTop: 20, marginBottom: 6 }}>
            {line.slice(2, -2)}
          </p>
        );
      }
      if (line.startsWith("- ")) {
        const content = line.slice(2);
        const parts = content.split(/\*\*(.+?)\*\*/g);
        return (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, paddingLeft: 8 }}>
            <span style={{ color, flexShrink: 0, marginTop: 2 }}>•</span>
            <span style={{ fontSize: 14, lineHeight: 1.7, color: "#C0C0D8" }}>
              {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#FFFFFF" }}>{part}</strong> : part)}
            </span>
          </div>
        );
      }
      if (line.match(/^\d+\. /)) {
        const parts = line.replace(/^\d+\. /, "").split(/\*\*(.+?)\*\*/g);
        return (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, paddingLeft: 8 }}>
            <span style={{ color, flexShrink: 0, marginTop: 2, fontWeight: 700, fontSize: 13 }}>{line.match(/^\d+/)[0]}.</span>
            <span style={{ fontSize: 14, lineHeight: 1.7, color: "#C0C0D8" }}>
              {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#FFFFFF" }}>{part}</strong> : part)}
            </span>
          </div>
        );
      }
      if (line.trim() === "") return <div key={i} style={{ height: 8 }} />;
      const parts = line.split(/\*\*(.+?)\*\*/g);
      return (
        <p key={i} style={{ fontSize: 14, lineHeight: 1.8, color: "#C0C0D8", marginBottom: 4 }}>
          {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#FFFFFF" }}>{part}</strong> : part)}
        </p>
      );
    });
  };

  return (
    <div style={{
      background: "#0D0D18", border: "1px solid #1E1E35",
      borderRadius: 12, padding: "24px",
    }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#FFFFFF", marginBottom: 20, lineHeight: 1.3 }}>
        {section.title}
      </h2>
      <div>{renderContent(section.content)}</div>
    </div>
  );
}

function ProjectView({ project, color, activeStep, setActiveStep }) {
  return (
    <div>
      {/* Project Header */}
      <div style={{
        background: "linear-gradient(135deg, rgba(255,215,0,0.08), rgba(255,215,0,0.03))",
        border: "1px solid rgba(255,215,0,0.25)",
        borderRadius: 12, padding: "20px", marginBottom: 20,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
          <div style={{ fontSize: 32 }}>🏗</div>
          <div>
            <div style={{ fontSize: 11, color: "#FFD700", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
              Module Project
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: "#FFFFFF", margin: 0 }}>{project.title}</h3>
          </div>
        </div>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "#C0C0D8", marginBottom: 16 }}>{project.description}</p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <div style={{ fontSize: 12, color: "#8888AA" }}>⏱ {project.duration}</div>
          <div style={{ fontSize: 12, color: "#8888AA" }}>📊 {project.difficulty}</div>
        </div>
      </div>

      {/* Deliverables */}
      <div style={{
        background: "#0D0D18", border: "1px solid #1E1E35",
        borderRadius: 12, padding: "20px", marginBottom: 20,
      }}>
        <h4 style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 12 }}>
          ✅ What You'll Deliver
        </h4>
        {project.deliverables.map((d, i) => (
          <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <span style={{ color, flexShrink: 0 }}>◆</span>
            <span style={{ fontSize: 14, color: "#C0C0D8" }}>{d}</span>
          </div>
        ))}
      </div>

      {/* Step-by-step guide */}
      <div style={{
        background: "#0D0D18", border: "1px solid #1E1E35",
        borderRadius: 12, padding: "20px", marginBottom: 20,
      }}>
        <h4 style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          📋 Step-by-Step Guide
        </h4>
        {project.guide.map((g, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <button
              onClick={() => setActiveStep(activeStep === i ? null : i)}
              style={{
                width: "100%", background: activeStep === i ? `${color}10` : "rgba(255,255,255,0.02)",
                border: `1px solid ${activeStep === i ? color + "40" : "#1E1E35"}`,
                borderRadius: 8, padding: "12px 16px",
                cursor: "pointer", textAlign: "left",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: activeStep === i ? "#FFFFFF" : "#C0C0D8" }}>
                {g.step}
              </span>
              <span style={{ color: activeStep === i ? color : "#4444AA", fontSize: 16 }}>
                {activeStep === i ? "−" : "+"}
              </span>
            </button>
            {activeStep === i && (
              <div style={{
                background: "#080810", border: `1px solid ${color}25`,
                borderTop: "none", borderRadius: "0 0 8px 8px",
                padding: "16px", fontSize: 14, lineHeight: 1.8, color: "#A0A0C0",
              }}>
                {g.detail}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tools */}
      <div style={{
        background: "#0D0D18", border: "1px solid #1E1E35",
        borderRadius: 12, padding: "20px", marginBottom: 20,
      }}>
        <h4 style={{ fontSize: 12, fontWeight: 700, color: "#FFFFFF", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          🛠 Tools Required
        </h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {project.tools.map((t, i) => (
            <span key={i} style={{
              background: "#1A1A30", border: "1px solid #2A2A45",
              borderRadius: 20, padding: "4px 12px",
              fontSize: 12, color: "#8888AA",
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Success Criteria */}
      <div style={{
        background: "rgba(0,212,170,0.05)", border: "1px solid rgba(0,212,170,0.2)",
        borderRadius: 12, padding: "20px",
      }}>
        <h4 style={{ fontSize: 12, fontWeight: 700, color: "#00D4AA", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          🎯 How You'll Know You've Succeeded
        </h4>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "#C0C0D8", margin: 0 }}>{project.successCriteria}</p>
      </div>
    </div>
  );
}

const typeConfig = {
  article: { icon: "📄", label: "Article", bg: "#3B82F615", border: "#3B82F640", badge: "#3B82F6" },
  video:   { icon: "🎬", label: "Video",   bg: "#EF444415", border: "#EF444440", badge: "#EF4444" },
  tool:    { icon: "🛠",  label: "Tool",    bg: "#F59E0B15", border: "#F59E0B40", badge: "#F59E0B" },
};

function ResourcesView({ resources, color }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!resources || resources.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0", color: "#6666AA" }}>
        No resources found for this module.
      </div>
    );
  }

  const grouped = resources.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {});

  const order = ["video", "article", "tool"];
  const groupLabels = { video: "Watch", article: "Read", tool: "Use" };
  const groupIcons  = { video: "📺", article: "📖", tool: "🛠" };

  return (
    <div>
      {/* Header banner */}
      <div style={{
        background: "linear-gradient(135deg, rgba(123,97,255,0.08), rgba(123,97,255,0.03))",
        border: "1px solid rgba(123,97,255,0.25)",
        borderRadius: 12, padding: "20px", marginBottom: 24,
        display: "flex", gap: 14, alignItems: "flex-start",
      }}>
        <span style={{ fontSize: 30, flexShrink: 0 }}>📚</span>
        <div>
          <div style={{ fontSize: 11, color: "#A594FF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>
            Further Learning
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", margin: "0 0 6px" }}>
            Resources for this Module
          </h3>
          <p style={{ fontSize: 13, color: "#8888AA", margin: 0, lineHeight: 1.6 }}>
            Hand-picked videos, articles and tools to reinforce every concept. Watch the videos while the lessons are fresh, read the articles when you need depth, and bookmark the tools before your project.
          </p>
        </div>
      </div>

      {/* Grouped sections */}
      {order.filter(g => grouped[g] && grouped[g].length > 0).map(group => {
        const cfg = typeConfig[group];
        return (
          <div key={group} style={{ marginBottom: 28 }}>
            {/* Group heading */}
            <div style={{
              display: "flex", alignItems: "center", gap: 8, marginBottom: 12,
            }}>
              <span style={{ fontSize: 15 }}>{groupIcons[group]}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {groupLabels[group]}
              </span>
              <span style={{
                background: "#1E1E35", borderRadius: 10,
                padding: "1px 8px", fontSize: 11, color: "#6666AA", fontWeight: 600,
              }}>
                {grouped[group].length}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {grouped[group].map((r, i) => {
                const key = group + "-" + i;
                const isHov = hoveredIdx === key;
                return (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredIdx(key)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    style={{
                      display: "flex", gap: 14, alignItems: "flex-start",
                      background: isHov ? cfg.bg : "rgba(255,255,255,0.02)",
                      border: "1px solid " + (isHov ? cfg.border : "#1E1E35"),
                      borderRadius: 10, padding: "14px 16px",
                      textDecoration: "none", transition: "all 0.2s ease", cursor: "pointer",
                    }}
                  >
                    {/* Type icon */}
                    <div style={{
                      width: 38, height: 38, borderRadius: 8, flexShrink: 0,
                      background: cfg.bg, border: "1px solid " + cfg.border,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16,
                    }}>
                      {cfg.icon}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontSize: 13, fontWeight: 700, lineHeight: 1.4, marginBottom: 6,
                        color: isHov ? "#FFFFFF" : "#D0D0E8",
                      }}>
                        {r.title}
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 6 }}>
                        <span style={{
                          background: "#1A1A30", border: "1px solid #2A2A45",
                          borderRadius: 10, padding: "1px 8px", fontSize: 11, color: "#6666AA",
                        }}>
                          {r.source}
                        </span>
                        <span style={{
                          background: cfg.bg, border: "1px solid " + cfg.border,
                          borderRadius: 10, padding: "1px 8px",
                          fontSize: 11, color: cfg.badge, fontWeight: 600,
                        }}>
                          {cfg.label}
                        </span>
                      </div>
                      <p style={{ fontSize: 12, color: "#7777AA", margin: 0, lineHeight: 1.6 }}>
                        {r.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div style={{
                      color: isHov ? cfg.badge : "#2A2A45", fontSize: 16, flexShrink: 0,
                      marginTop: 2, transition: "all 0.2s",
                      transform: isHov ? "translateX(3px)" : "translateX(0)",
                    }}>
                      →
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Pro tip */}
      <div style={{
        background: color + "08", border: "1px solid " + color + "25",
        borderRadius: 10, padding: "14px 16px",
        display: "flex", gap: 10, alignItems: "flex-start",
      }}>
        <span style={{ fontSize: 16, flexShrink: 0 }}>💡</span>
        <p style={{ fontSize: 13, color: "#9999BB", margin: 0, lineHeight: 1.6 }}>
          <strong style={{ color: "#FFFFFF" }}>Pro tip:</strong> Do not try to consume everything before starting your project. Watch one video, start building, then return to the articles when you hit a specific problem. Active building beats passive watching every time.
        </p>
      </div>
    </div>
  );
}
