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
        Fail Well helps developers and other knowledge workers see the gap
        between what they expected and what happened. You plan a task as a list
        of steps, each with an estimate in minutes. Then you do the work with a
        timer running and see how long each step really took. Most of what you
        learn comes from the steps where the two numbers disagree.
      </p>
      <p>
        Missing an estimate is normal here. The point is to look at the miss
        honestly and plan the next task a little better.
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
        When reality differs from the standard, either the process can be
        improved or the standard needs updating. Toyota calls this habit of
        small, repeated improvements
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
        Fail Well applies the same idea to knowledge work. Your Plan plays the
        part of the standard, and each Execution tells you whether to change how
        you work or change the Plan.
      </p>
    </section>

    <section class="about__section" aria-labelledby="gap">
      <h2 id="gap">Understanding the gap</h2>
      <p>Estimates miss in both directions, for reasons like these:</p>
      <ul class="about__list">
        <li>Unexpected complexity or dependencies</li>
        <li>Interruptions and context switching</li>
        <li>Overconfidence or unfamiliarity with the problem</li>
        <li>Missing prerequisites or unclear requirements</li>
      </ul>
      <p>
        Record enough of these gaps and patterns show up. Maybe anything that
        touches the database takes twice as long as you planned, or your review
        steps always run over because that's when people interrupt you. Once you
        know which kinds of tasks you misjudge, and why, you can plan for them.
      </p>
    </section>

    <section class="about__section" aria-labelledby="thinking">
      <h2 id="thinking">Looking back on a task</h2>
      <p>
        After a task, open its history and go through the steps that ran over or
        finished early. Some questions that help:
      </p>
      <ul class="about__list">
        <li>Why did this step take longer than expected?</li>
        <li>What assumption was wrong?</li>
        <li>What would I do differently next time?</li>
        <li>Should I break this step into smaller parts?</li>
      </ul>
      <p>
        Ask them after every task and your estimates get better. You also find
        out how you actually work, which is often not how you think you work.
      </p>
    </section>

    <section class="about__section" aria-labelledby="between">
      <h2 id="between">Between Team Leader and Team Member</h2>
      <p>
        Fail Well can also connect a Team Member with their Team Leader. At the
        Closing Ceremony, the Team Member writes a Learning: what was missing
        from the Plan, what they learned, and what they will do differently next
        time. If they choose to share it, the Learning gives the two of them
        something concrete to talk about.
      </p>
      <p>
        That conversation is about the work. They look at what got in the way
        and what the team could change so it doesn't happen again. Only the
        Learning is shared, as text. The Plan, the Execution and their times
        stay with the Team Member.
      </p>
      <p>
        This comes from the Toyota Production System too: a leader's job is to
        support the people doing the work and clear obstacles out of their way.
        A gap between Plan and Execution is a problem for both of them to solve,
        and nobody gets graded on it.
      </p>
    </section>

    <section class="about__section" aria-labelledby="not-micromanagement">
      <h2 id="not-micromanagement">This is not micromanagement</h2>
      <p>
        Micromanagement means someone else tracks your time, judges you on it
        and uses the numbers against you. People under that kind of pressure
        learn to game the numbers, and nobody improves.
      </p>
      <p>
        Fail Well works the other way round. You track your own work for your
        own use, and you decide what to record and which Learnings, if any, to
        share. Everything stays on your device: nothing goes to the cloud, and
        nobody else sees your times.
      </p>
      <p>
        What you get out of it is more realistic plans, and less of the
        frustration of missing estimates without knowing why.
      </p>
    </section>

    <section class="about__section" aria-labelledby="getting-started">
      <h2 id="getting-started">Getting started</h2>
      <ol class="steps" role="list">
        <li>
          <span>
            Create a task: a list of steps, each with an estimate in minutes.
          </span>
        </li>
        <li>
          <span>
            Start recording, and mark each step done as you finish it.
          </span>
        </li>
        <li>
          <span>
            Review the results to see which estimates held and which didn't.
          </span>
        </li>
        <li>
          <span>
            Next time you do similar work, duplicate the task and compare.
          </span>
        </li>
      </ol>
      <p>
        Start with small, well-defined tasks. Once the habit sticks, take on
        bigger projects by splitting them into tasks of that size.
      </p>
    </section>

    <section class="about__section" aria-labelledby="references">
      <h2 id="references">References</h2>
      <ul class="about__list">
        <li>
          <a
            href="https://www.hbs.edu/faculty/Pages/item.aspx?num=64186"
            target="_blank"
            rel="noopener noreferrer"
            >Harvard Business School faculty publication</a
          >
        </li>
      </ul>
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
