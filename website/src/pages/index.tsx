import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';

import {MarkDefs} from '../components/Mark';
import Hero from '../components/Home/Hero';
import ProductShot from '../components/Home/ProductShot';
import Features from '../components/Home/Features';
import Figures from '../components/Home/Figures';
import InstallPaths from '../components/Home/InstallPaths';
import InTheBox from '../components/Home/InTheBox';
import Close from '../components/Home/Close';

export default function Home(): ReactNode {
  return (
    <Layout
      title="The CSS framework built for coding agents"
      description="minstyle.io is an agent-native CSS framework: a finite class grammar, a validator, and zero runtime JavaScript.">
      <Head>
        {/* What this site describes is software, and nothing in the HTML says
            so. `SoftwareApplication` carries the category, the license and the
            price — three verifiable facts, not keywords. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: 'minstyle.io',
            description:
              'An agent-native CSS framework: a finite class grammar of 350 names, a validator, and zero runtime JavaScript.',
            url: 'https://minstyle.io',
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any',
            softwareVersion: '3.0.0-alpha.0',
            license: 'https://opensource.org/licenses/MIT',
            programmingLanguage: 'CSS',
            offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
            author: {'@type': 'Person', name: 'Remi Marion'},
            codeRepository: 'https://github.com/Airmime/minstyle.io',
            downloadUrl: 'https://www.npmjs.com/package/minstyle.io',
          })}
        </script>
      </Head>

      <main>
        <MarkDefs />

        {/* .stage carries the wash: a single ambient light in the brand hue,
            masked at the bottom so it fades out before the sections. */}
        <div className="stage">
          <Hero />
          <ProductShot />
        </div>

        <section className="sec shell center">
          <h2 className="t-sec" style={{maxWidth: '22ch', marginInline: 'auto'}}>
            The most reliable way to let an agent write your interface
          </h2>
          <p className="sub">
            An invented class name is a silent failure: valid HTML, no matching
            CSS, no error, wrong render. minstyle.io is built so that failure can
            be caught.
          </p>
        </section>

        <Features />
        <Figures />
        <InstallPaths />
        <InTheBox />
        <Close />
      </main>
    </Layout>
  );
}
