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
      title="Simple, lightweight CSS framework for coding agents"
      description="Simple, lightweight and open source CSS framework: 41 components, dark mode and no JavaScript in one 15 kB file, and a CLI that catches invented classes.">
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
              'A simple, lightweight and open source CSS framework: 41 components, dark mode, no JavaScript, and a CLI that checks every class.',
            url: 'https://minstyle.io',
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any',
            license: 'https://opensource.org/licenses/MIT',
            offers: {'@type': 'Offer', price: '0', priceCurrency: 'USD'},
            author: {'@type': 'Person', name: 'Remi Marion'},
            downloadUrl: 'https://www.npmjs.com/package/minstyle.io',
          })}
        </script>
        {/* The name search engines show above the address. */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'minstyle.io',
            url: 'https://minstyle.io/',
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
