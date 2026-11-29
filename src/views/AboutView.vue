<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <article class="page page--prose about" aria-labelledby="about-title">
    <router-link :to="{ name: 'home' }" class="back-link">
      <AppIcon name="arrow-left" :size="16" />
      back to your tasks
    </router-link>

    <header class="page-header about__header">
      <p class="eyebrow">about</p>
      <h1 id="about-title" class="about__title">About Fail Well</h1>
      <p class="about__lede">
        A small tool for measuring the gap between the plan and the work, and
        learning from it.
      </p>
    </header>

    <section class="about__section" aria-labelledby="what">
      <h2 id="what">What is Fail Well?</h2>
      <p>
        Fail Well helps developers and knowledge workers understand the gap
        between their expectations and reality. When you plan a task, you
        estimate how long each step will take. When you execute it, you discover
        how long it actually takes. The difference between the two is where
        learning happens.
      </p>
      <p>
        This is not about being perfect. It's about being honest with yourself,
        understanding your work better, and continuously improving your ability
        to plan and execute.
      </p>
    </section>

    <section class="about__section" aria-labelledby="origins">
      <h2 id="origins">Origins: the Toyota Production System</h2>
      <p>
        Fail Well draws inspiration from
        <strong
          ><a
            href="https://www.lean.org/lexicon-terms/standardized-work/"
            target="_blank"
            rel="noopener noreferrer"
            >Standardized Work</a
          ></strong
        >, a core principle of the Toyota Production System (<a
          href="https://thinking-people-system.house/"
          target="_blank"
          rel="noopener noreferrer"
          >TPS</a
        >). In manufacturing, standardized work means documenting the best-known
        way to perform a task, including the expected time for each step.
      </p>
      <p>
        When reality differs from the standard, it reveals an opportunity:
        either the process can be improved, or the standard needs updating. This
        continuous feedback loop is at the heart of
        <strong
          ><a
            href="https://www.lean.org/lexicon-terms/kaizen/"
            target="_blank"
            rel="noopener noreferrer"
            >Kaizen</a
          ></strong
        >.
      </p>
      <p>
        Fail Well brings this philosophy to knowledge work. By tracking your
        planned steps and estimated times against actual execution, you create
        your own feedback loop for improvement.
      </p>
    </section>

    <section class="about__section" aria-labelledby="gap">
      <h2 id="gap">Understanding the gap</h2>
      <p>
        We often misjudge how long tasks will take. Sometimes we underestimate,
        sometimes we overestimate. The reasons vary:
      </p>
      <ul class="about__list">
        <li>Unexpected complexity or dependencies</li>
        <li>Interruptions and context switching</li>
        <li>Overconfidence or unfamiliarity with the problem</li>
        <li>Missing prerequisites or unclear requirements</li>
      </ul>
      <p>
        By recording these gaps systematically, patterns emerge. You start to
        recognize which kinds of tasks you consistently misjudge, and why. This
        self-awareness is the foundation of better planning and execution.
      </p>
    </section>

    <section class="about__section" aria-labelledby="thinking">
      <h2 id="thinking">A tool for critical thinking</h2>
      <p>
        Fail Well encourages you to reflect on your own work. After completing a
        task, review its history and ask yourself:
      </p>
      <ul class="about__list">
        <li>Why did this step take longer than expected?</li>
        <li>What assumption was wrong?</li>
        <li>What would I do differently next time?</li>
        <li>Should I break this step into smaller parts?</li>
      </ul>
      <p>
        This reflective practice turns routine work into a learning opportunity.
        Over time, you develop a better intuition for estimating and a clearer
        understanding of your own working patterns.
      </p>
    </section>

    <section class="about__section" aria-labelledby="between">
      <h2 id="between">Between Team Leader and Team Member</h2>
      <p>
        Fail Well is also a meeting point between a Team Member and their Team
        Leader. At the Closing Ceremony, the Team Member writes a Learning: what
        was missing from the Plan, what they learned, and what they will do
        differently next time. When they choose to share it, that Learning
        becomes the start of a conversation with their Team Leader.
      </p>
      <p>
        That conversation is about the work, not the person. Together they ask
        what got in the way, what the team can learn from it, and how to do
        better next time. In the Toyota tradition, the leader&rsquo;s job is to
        support the work and remove obstacles, not to grade it. Only the
        Learning is shared, as text: the Plan, the Execution and their times
        stay with the Team Member.
      </p>
      <p>
        This follows another idea from the Toyota Production System: the
        leader's job is to support the people doing the work and remove the
        obstacles in their way. A gap between Plan and Execution is something to
        solve together, never a score.
      </p>
    </section>

    <section class="about__section" aria-labelledby="not-micromanagement">
      <h2 id="not-micromanagement">This is not micromanagement</h2>
      <p>Let's be clear about what Fail Well is <strong>not</strong>.</p>
      <p>
        <strong>Micromanagement</strong> is when someone else tracks your time,
        judges your performance, and uses that data against you. It creates
        pressure, reduces autonomy, and often leads to gaming the system rather
        than genuine improvement.
      </p>
      <p>
        <strong>Fail Well is the opposite.</strong> It's a personal tool for
        self-reflection. You own the data. You decide what to track, what to
        learn from it, and what to share. Nothing reaches anyone else unless you
        choose to share it, and no one looks over your shoulder.
      </p>
      <p>
        The goal is to understand your work better, make more realistic plans,
        and reduce the frustration that comes from consistently missing
        estimates.
      </p>
      <p>
        When you track your own work for your own benefit, you're practicing
        <strong>self-management</strong>, not submitting to micromanagement. And
        when you choose to share a Learning with your Team Leader, it opens a
        conversation where they help you, not one where they judge you.
      </p>
      <p>
        That's why Fail Well is local only: your data never goes to the cloud,
        and you decide which Learnings to share.
      </p>
    </section>

    <section class="about__section" aria-labelledby="getting-started">
      <h2 id="getting-started">Getting started</h2>
      <p>Using Fail Well is simple:</p>
      <ol class="steps" role="list">
        <li>
          <span>
            <strong>Create a task</strong> with a list of steps and time
            estimates (in minutes).
          </span>
        </li>
        <li>
          <span>
            <strong>Record your execution</strong> by starting the timer and
            marking steps as you complete them.
          </span>
        </li>
        <li>
          <span>
            <strong>Review the results</strong> to see where your estimates were
            accurate and where they diverged.
          </span>
        </li>
        <li>
          <span>
            <strong>Duplicate and iterate</strong> on similar tasks to track
            your improvement over time.
          </span>
        </li>
      </ol>
      <p>
        Start with small, well-defined tasks. As you get comfortable with the
        process, apply it to larger projects by breaking them into smaller
        pieces.
      </p>
    </section>

    <footer class="about__section about__author" aria-labelledby="author">
      <h2 id="author">Author</h2>
      <p>
        Fail Well was created by
        <a
          href="https://juliencalixte.eu"
          target="_blank"
          rel="noopener noreferrer"
          >Julien Calixte</a
        >.
      </p>
    </footer>
  </article>
</template>

<style scoped>
.about {
  gap: var(--space-8);
}

.about__header {
  gap: var(--space-3);
}

.about__title {
  font-size: var(--text-3xl);
}

.about__lede {
  max-width: 60ch;
  font-size: var(--text-lg);
  color: var(--color-ink-muted);
}

.about__section {
  display: grid;
  gap: var(--space-4);
  max-width: 68ch;
}

.about__section h2 {
  font-size: var(--text-lg);
  padding-top: var(--space-5);
  border-top: 1px solid var(--color-rule);
}

.about__section p,
.about__section li {
  line-height: 1.7;
}

.about__list {
  display: grid;
  gap: var(--space-2);
  padding-left: var(--space-5);
}

.about__list li::marker {
  color: var(--color-ink-muted);
}

.steps {
  list-style: none;
  counter-reset: step;
  display: grid;
  gap: var(--space-4);
}

.steps li {
  counter-increment: step;
  display: grid;
  grid-template-columns: var(--space-7) minmax(0, 1fr);
  column-gap: var(--space-3);
  align-items: baseline;
}

.steps li::before {
  content: counter(step, decimal-leading-zero);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-ink-muted);
  font-variant-numeric: tabular-nums;
}

.about__author p {
  color: var(--color-ink-muted);
}
</style>
