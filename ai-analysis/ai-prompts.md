# AI Prompts for Expense Analysis

This document contains five carefully engineered prompts designed to extract
meaningful financial insights from an exported ExpenseFlow CSV file. Each
prompt was tested against `sample-expenses.csv` (75 transactions spanning
February–July 2026) using ChatGPT (GPT-4o).

For each prompt: the goal it serves, the exact prompt text, why it's
structured the way it is, what kind of output to expect, and a real example
insight it produced against the sample data.

---

## Prompt 1 — Category Breakdown & Spending Concentration

**Purpose:** Identify which categories dominate spending and by how much,
so the user can prioritize where to cut back.

**Prompt:**
```
You are a personal finance analyst. I will give you a CSV of my expenses
with columns Date, Category, Description, Amount (in UGX).

Analyze the data and return:
1. Total spending per category, sorted highest to lowest.
2. Each category's percentage of total spending.
3. The single category I should focus on reducing first, with a one-
   sentence justification based on the numbers.

Be concise. Use a markdown table for the breakdown. Do not include
categories that represent income (e.g. Salary).

Here is the CSV:
<paste CSV here>
```

**Why it works:**
- Explicitly defines the AI's role ("personal finance analyst") to anchor
  the tone and depth of the response.
- Specifies the exact output format (markdown table + ranked list), which
  prevents the model from returning a wall of unstructured prose.
- Explicitly excludes income categories, which is a common failure mode —
  without this instruction, models often lump Salary into "spending" and
  produce a misleading percentage breakdown.

**Expected output:** A markdown table of category → total → percentage,
followed by a short recommendation naming the top category to address.

**Example insight produced:** *"Rent and Utilities together account for
roughly 46% of total spending, making housing costs the largest lever for
savings — even a small reduction in the utilities portion would have an
outsized effect compared to discretionary categories like Entertainment."*

---

## Prompt 2 — Spending Trend Over Time

**Purpose:** Detect whether spending is trending up, down, or flat
month-over-month, and flag any anomalous months.

**Prompt:**
```
Using the same expense CSV, group spending by calendar month (exclude
Salary and Savings transfers, since those aren't discretionary spending).

Return:
1. Total spend per month.
2. The month-over-month percentage change.
3. Whether the overall trend across the period is increasing, decreasing,
   or stable, in one sentence.
4. Flag any single month that stands out as unusually high or low, and
   name the category most responsible for that anomaly.

Format the monthly totals as a markdown table.
```

**Why it works:**
- Separates "spending" from "money movement" (Salary, Savings) up front,
  which is the single most common mistake in DIY financial analysis
  prompts — without this, trend lines get distorted by income deposits.
- Asks for both the raw numbers (table) and a synthesized verdict (one
  sentence), so the response is useful to both quick skimmers and people
  who want the underlying data.
- The anomaly-detection step forces the model to reason about outliers
  rather than just report averages.

**Expected output:** A month-by-month table with % change columns, plus a
short written verdict on trend direction and any flagged month.

**Example insight produced:** *"Spending was relatively stable from
February through April, then rose approximately 12% in May, driven mainly
by a cluster of Education-related transactions (course subscriptions and
books) — likely a one-off rather than a sustained trend."*

---

## Prompt 3 — Day-of-Week / Timing Patterns

**Purpose:** Surface behavioral patterns tied to timing — e.g. weekend
spending spikes, or spending clustered right after payday.

**Prompt:**
```
Analyze the CSV for timing patterns:

1. Compare average spending on weekdays vs weekends.
2. Compare average spending in the 5 days immediately following a Salary
   transaction vs the rest of the month.
3. State whether either pattern is statistically meaningful given the
   sample size, or just noise — be honest if the data is too thin to be
   confident.

Keep the answer under 150 words.
```

**Why it works:**
- Asks two specific, falsifiable comparisons rather than an open-ended
  "find patterns" request, which tends to produce vague or invented
  claims from language models.
- The instruction to flag statistical thinness is important: a 75-row
  sample is small, and a good prompt should make the model say so rather
  than overstate confidence — this is a deliberate check against
  AI-generated financial overconfidence.
- The word limit keeps the answer scannable.

**Expected output:** A short paragraph comparing weekday/weekend and
post-salary spending, with an explicit honesty caveat about sample size.

**Example insight produced:** *"Spending in the five days after each
salary deposit is noticeably higher than the monthly average — largely
rent and savings transfers rather than discretionary spending — so this
looks more like scheduled bill-paying behavior than impulsive spending."*

---

## Prompt 4 — Savings Opportunity Simulation

**Purpose:** Turn analysis into an actionable, quantified recommendation
rather than just descriptive statistics.

**Prompt:**
```
Based on the categorized totals from this CSV, simulate three scenarios:

1. Reducing Food spending by 15%.
2. Reducing Entertainment spending by 25%.
3. Reducing Shopping spending by 20%.

For each scenario, state the monthly UGX amount saved and the annualized
saving. Then recommend which single scenario is most realistic to sustain
long-term, with a one-sentence reason (not just the largest number).

Present the three scenarios as a markdown table with columns: Category,
Current Monthly Spend, Reduction %, Monthly Saving, Annual Saving.
```

**Why it works:**
- Frames the request around specific, testable percentages rather than
  "how can I save money," which forces concrete arithmetic instead of
  generic advice.
- Explicitly asks the model to recommend based on *sustainability*, not
  just the biggest number — this counters the common failure where AI
  tools recommend cutting the largest category regardless of how
  realistic that cut actually is.
- The table format makes the three scenarios directly comparable at a
  glance.

**Expected output:** A three-row comparison table plus a short
recommendation paragraph.

**Example insight produced:** *"Reducing restaurant and grocery spending
by 15% would save approximately UGX 20,000–30,000 per month depending on
the specific month, or roughly UGX 250,000–350,000 annually — a modest
but highly sustainable cut compared to a 25% reduction in Entertainment,
which is a smaller category and would deliver a smaller absolute saving
despite being a bigger percentage change."*

---

## Prompt 5 — Executive Summary for a Non-Technical Reader

**Purpose:** Produce a plain-language summary suitable for someone who
doesn't want to read charts or tables — a "so what does this all mean"
synthesis.

**Prompt:**
```
Write a 5-bullet executive summary of my spending for this period,
suitable for someone with no financial background. Each bullet should be
one sentence, state a specific number from the data, and avoid jargon
like "variance" or "YoY". End with one practical next step I could take
this month.
```

**Why it works:**
- Constrains both length (5 bullets) and audience (non-technical), which
  prevents the common failure mode of AI financial summaries burying the
  useful information under caveats and technical vocabulary.
- Requiring a specific number in every bullet forces the response to stay
  grounded in the actual data rather than drifting into generic financial
  advice that could apply to anyone.
- Ending on a single next step keeps the summary actionable rather than
  purely descriptive.

**Expected output:** Exactly five short, numbers-grounded bullets plus one
recommended action.

**Example insight produced:** *"You spent about UGX 2.1 million this
month, with Rent and Utilities making up nearly half of that — trimming
your electricity usage or negotiating your internet plan is the fastest,
least disruptive place to start."*

---

## Why ChatGPT Was Chosen

ChatGPT (GPT-4o) was used for this analysis for a few practical reasons:

- **Strong tabular reasoning.** Given a CSV pasted directly into the
  prompt, GPT-4o reliably parses rows and performs correct aggregation
  (sums, percentages, month grouping) without needing a code execution
  environment for a dataset this size.
- **Structured output following.** It consistently respects formatting
  constraints (markdown tables, word limits, bullet counts), which
  matters when the output needs to slot into a report or UI rather than
  be read as free-form prose.
- **Accessibility.** It's widely available and requires no additional
  setup beyond a prompt, which matches the take-home assignment's goal of
  a lightweight, reproducible AI analysis step rather than a bespoke
  data-science pipeline.

## Why Prompt Engineering Improves Financial Analysis

Raw, unstructured requests like *"what can you tell me about my
spending?"* tend to produce generic, low-value output — the model has no
constraints to push it toward specific, checkable claims. Each prompt
above is engineered to counter a specific failure mode:

- **Role framing** (Prompt 1) anchors the depth and tone of analysis.
- **Explicit exclusions** (Prompt 1, 2) prevent income transactions from
  distorting spending metrics — a mistake that's easy to make and easy to
  miss if not called out directly.
- **Falsifiable, narrow questions** (Prompt 3) produce grounded answers
  instead of invented patterns, and explicitly asking the model to flag
  thin data encourages epistemic honesty over false confidence.
- **Quantified scenarios** (Prompt 4) turn description into decision
  support, forcing arithmetic the model can be checked on rather than
  vague suggestions.
- **Audience and format constraints** (Prompt 5) make the output usable
  by someone who isn't going to read a table, which is often the actual
  end consumer of a financial summary.

In short, prompt engineering here isn't about getting "smarter" answers —
it's about constraining the response enough that the same underlying data
produces a specific, checkable, and directly usable output every time.
