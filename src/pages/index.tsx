import type {ReactNode} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout
      title="Your Alarm"
      description="User guide for Your Alarm, the customizable Android alarm app">
      <header className={`hero hero--primary ${styles.hero}`}>
        <div className="container">
          <p className={styles.eyebrow}>YOUR ALARM · ANDROID</p>
          <Heading as="h1" className="hero__title">
            <Translate id="home.title">Wake up on your terms.</Translate>
          </Heading>
          <p className="hero__subtitle">
            <Translate id="home.subtitle">
              A flexible alarm with custom schedules, holiday controls, and
              thoughtful ways to wake up.
            </Translate>
          </p>
          <Link className="button button--secondary button--lg" to="/docs/getting-started">
            <Translate id="home.button">Read the getting-started guide</Translate>
          </Link>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <section
          className={styles.grid}
          aria-label={translate({
            id: 'home.highlights',
            message: 'Guide highlights',
          })}>
          <article className={styles.card}>
            <Heading as="h2">
              <Translate id="home.scheduling">Schedules that fit real life</Translate>
            </Heading>
            <p>
              <Translate id="home.schedulingText">
                Plan one-time, weekly, or custom-cycle alarms, then adjust
                individual upcoming occurrences.
              </Translate>
            </p>
          </article>
          <article className={styles.card}>
            <Heading as="h2">
              <Translate id="home.wake">A more personal wake-up</Translate>
            </Heading>
            <p>
              <Translate id="home.wakeText">
                Choose sounds, vibration, challenges, and gesture controls for
                each alarm.
              </Translate>
            </p>
          </article>
          <article className={styles.card}>
            <Heading as="h2">
              <Translate id="home.control">More control over your days</Translate>
            </Heading>
            <p>
              <Translate id="home.controlText">
                Skip configured holidays, pause selected alarms, and see what
                is coming up.
              </Translate>
            </p>
          </article>
        </section>
      </main>
    </Layout>
  );
}
