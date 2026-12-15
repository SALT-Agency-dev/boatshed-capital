import { config, fields, collection, singleton } from '@keystatic/core'

export default config({
  storage: {
    kind: 'github',
    repo: {
      owner: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_OWNER ?? 'SALT-Agency-dev',
      name: process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO_NAME ?? 'boatshed-capital',
    },
  },
  ui: {
    brand: { name: 'Boatshed Capital' },
    navigation: {
      Pages: ['hero', 'what', 'whyStats', 'whyCapital', 'venturesIntro', 'investors', 'contact', 'footer'],
      Collections: ['team', 'ventures'],
      Settings: ['settings'],
    },
  },

  singletons: {
    settings: singleton({
      label: 'Site settings — Go live',
      path: 'content/settings',
      schema: {
        siteLive: fields.checkbox({
          label: 'Site is live',
          description:
            'Leave unticked while content is in progress: the public sees the coming-soon page, while anyone signed in to Keystatic sees the full site. Tick and save to launch (live in about a minute).',
          defaultValue: false,
        }),
        comingSoonHeadline: fields.text({ label: 'Coming-soon headline', defaultValue: 'Coming soon.' }),
        comingSoonMessage: fields.text({ label: 'Coming-soon message', multiline: true }),
        comingSoonEmail: fields.text({ label: 'Contact email shown on coming-soon page (optional)' }),
      },
    }),


    hero: singleton({
      label: 'Hero — Who we are',
      path: 'content/hero',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Who we are' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Specialist blue economy investors' }),
        headline: fields.text({ label: 'Headline', defaultValue: 'Seaworthy investments.' }),
        lead: fields.text({ label: 'Lead text', multiline: true }),
        body: fields.text({ label: 'Body text', multiline: true }),
        cta1Text: fields.text({ label: 'Primary CTA label', defaultValue: 'What we do' }),
        cta1Href: fields.text({ label: 'Primary CTA link', defaultValue: '#what' }),
        cta2Text: fields.text({ label: 'Secondary CTA label', defaultValue: 'For investors' }),
        cta2Href: fields.text({ label: 'Secondary CTA link', defaultValue: '#investors' }),
      },
    }),

    what: singleton({
      label: 'What we do',
      path: 'content/what',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'What we do' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Lifting baselines' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        body1: fields.text({ label: 'Body paragraph 1', multiline: true }),
        body2: fields.text({ label: 'Body paragraph 2', multiline: true }),
        pillarsHeading: fields.text({ label: 'Pillars heading', defaultValue: 'Four strategic pillars' }),
        pillarsTag: fields.text({ label: 'Pillars tag', defaultValue: 'Pre-seed to Series A' }),
        pillars: fields.array(
          fields.object({
            number: fields.text({ label: 'Number label (e.g. Pillar 01)' }),
            title: fields.text({ label: 'Title' }),
            description: fields.text({ label: 'Description' }),
          }),
          { label: 'Pillars', itemLabel: (props) => props.fields.title.value || 'Pillar' }
        ),
      },
    }),

    whyStats: singleton({
      label: 'Why — Blue economy stats',
      path: 'content/why-stats',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Why we do it' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Immense and underserved' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        backgroundImage: fields.image({
          label: 'Background photo',
          directory: 'public/images',
          publicPath: '/images',
        }),
        stats: fields.array(
          fields.object({
            figure: fields.text({ label: 'Figure (e.g. 7th, 90%, <2%)' }),
            caption: fields.text({ label: 'Caption', multiline: true }),
            highlight: fields.checkbox({ label: 'Highlight colour (lime)', defaultValue: false }),
          }),
          { label: 'Stats', itemLabel: (props) => props.fields.figure.value || 'Stat' }
        ),
        pullQuote: fields.text({ label: 'Pull quote', multiline: true }),
        footnotes: fields.text({ label: 'Footnotes', multiline: true }),
      },
    }),

    whyCapital: singleton({
      label: 'Why — Specialist capital',
      path: 'content/why-capital',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Why we do it' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Why specialist capital' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        body1: fields.text({ label: 'Body paragraph 1', multiline: true }),
        body2: fields.text({ label: 'Body paragraph 2', multiline: true }),
        mismatches: fields.array(
          fields.object({
            number: fields.text({ label: 'Number label (e.g. 01)' }),
            title: fields.text({ label: 'Mismatch title (e.g. Timeline)' }),
            body: fields.text({ label: 'Mismatch description', multiline: true }),
          }),
          { label: 'Mismatches', itemLabel: (props) => props.fields.title.value || 'Mismatch' }
        ),
        closingStatement: fields.text({ label: 'Closing statement (bold line)', multiline: true }),
        closingSummary: fields.text({ label: 'Closing summary', multiline: true }),
      },
    }),

    venturesIntro: singleton({
      label: 'Ventures — Section intro',
      path: 'content/ventures-intro',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Ventures' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Who we invest in' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        body: fields.text({ label: 'Body text', multiline: true }),
        tableRows: fields.array(
          fields.object({
            heading: fields.text({ label: 'Row heading (e.g. Stage)' }),
            value: fields.text({ label: 'Row value' }),
          }),
          { label: 'Investment criteria table', itemLabel: (props) => props.fields.heading.value || 'Row' }
        ),
        alsoLabel: fields.text({ label: '"Also in the boatshed" label', defaultValue: 'Also in the boatshed' }),
        alsoTags: fields.array(
          fields.text({ label: 'Tag' }),
          { label: 'Other portfolio tags (comma-separated names)' }
        ),
      },
    }),

    investors: singleton({
      label: 'Investors',
      path: 'content/investors',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Investors' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Boatshed Capital Fund 1' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        body: fields.text({ label: 'Body text', multiline: true }),
        backgroundImage: fields.image({
          label: 'Background photo',
          directory: 'public/images',
          publicPath: '/images',
        }),
        cards: fields.array(
          fields.object({
            tag: fields.text({ label: 'Card tag (e.g. Wholesale only)' }),
            tagHighlight: fields.checkbox({ label: 'Highlight tag (lime background)', defaultValue: false }),
            title: fields.text({ label: 'Card title' }),
            description: fields.text({ label: 'Card description', multiline: true }),
          }),
          { label: 'Investor cards', itemLabel: (props) => props.fields.title.value || 'Card' }
        ),
        ctaLabel: fields.text({ label: 'Bottom CTA label', defaultValue: 'Interested in investing?' }),
        ctaBody: fields.text({ label: 'Bottom CTA body', multiline: true }),
        ctaButtonText: fields.text({ label: 'CTA button text', defaultValue: 'Get in touch' }),
        ctaButtonHref: fields.text({ label: 'CTA button link', defaultValue: '#contact' }),
      },
    }),

    contact: singleton({
      label: 'Contact',
      path: 'content/contact',
      schema: {
        eyebrowSection: fields.text({ label: 'Eyebrow: section label', defaultValue: 'Contact' }),
        eyebrowPage: fields.text({ label: 'Eyebrow: page label', defaultValue: 'Get in touch' }),
        headline: fields.text({ label: 'Headline', multiline: true }),
        body: fields.text({ label: 'Body text', multiline: true }),
        contacts: fields.array(
          fields.object({
            name: fields.text({ label: 'Name' }),
            role: fields.text({ label: 'Role' }),
            phone: fields.text({ label: 'Phone number (with country code)' }),
            email: fields.text({ label: 'Email address (optional)' }),
          }),
          { label: 'Contact people', itemLabel: (props) => props.fields.name.value || 'Contact' }
        ),
        emailAddress: fields.text({ label: 'General email address' }),
        emailDomain: fields.text({ label: 'Email domain label (e.g. boatshedcapital.com)' }),
        contactPhoto: fields.image({
          label: 'Contact section photo',
          directory: 'public/images',
          publicPath: '/images',
        }),
        formHeading: fields.text({ label: 'Form heading', defaultValue: 'Send us a message' }),
        formButtonText: fields.text({ label: 'Form submit button text', defaultValue: 'Send message' }),
        formSuccessMessage: fields.text({ label: 'Form success message', defaultValue: 'Thanks! We\'ll be in touch soon.' }),
      },
    }),

    footer: singleton({
      label: 'Footer',
      path: 'content/footer',
      schema: {
        logoDark: fields.image({
          label: 'Logo (dark, for light footer background)',
          directory: 'public/images',
          publicPath: '/images',
        }),
        tagline: fields.text({ label: 'Tagline', multiline: true }),
        companyName: fields.text({ label: 'Legal company name' }),
        disclaimer: fields.text({ label: 'Footer disclaimer text', multiline: true }),
        copyrightYear: fields.text({ label: 'Copyright year', defaultValue: '2026' }),
        emailAddress: fields.text({ label: 'Email address' }),
        websiteUrl: fields.text({ label: 'Website URL' }),
        legalSections: fields.array(
          fields.object({
            heading: fields.text({ label: 'Section heading' }),
            body: fields.text({ label: 'Section body', multiline: true }),
          }),
          { label: 'Important information sections', itemLabel: (props) => props.fields.heading.value || 'Section' }
        ),
      },
    }),
  },

  collections: {
    team: collection({
      label: 'Team',
      slugField: 'name',
      path: 'content/team/*',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        role: fields.text({ label: 'Role', defaultValue: 'Partner' }),
        roleColor: fields.select({
          label: 'Role badge colour',
          defaultValue: 'lime',
          options: [
            { label: 'Lime (hi-vis)', value: 'lime' },
            { label: 'Muted', value: 'muted' },
          ],
        }),
        bio: fields.text({ label: 'Biography', multiline: true }),
        photo: fields.image({
          label: 'Photo',
          directory: 'public/images/team',
          publicPath: '/images/team',
        }),
        photoPosition: fields.text({ label: 'Photo object-position (e.g. center 25%)', defaultValue: 'center 25%' }),
        isSpecialCard: fields.checkbox({ label: 'Special card style (title instead of name/role)', defaultValue: false }),
        cardTitle: fields.text({ label: 'Card title (if special card style)' }),
        order: fields.number({ label: 'Display order', defaultValue: 0 }),
      },
    }),

    ventures: collection({
      label: 'Portfolio Ventures',
      slugField: 'name',
      path: 'content/ventures/*',
      schema: {
        name: fields.slug({ name: { label: 'Company name' } }),
        label: fields.text({ label: 'Investment label (e.g. Who we\'ve invested in · First investment)' }),
        logo: fields.image({
          label: 'Company logo',
          directory: 'public/images/ventures',
          publicPath: '/images/ventures',
        }),
        description: fields.text({ label: 'Description', multiline: true }),
        tableRows: fields.array(
          fields.object({
            heading: fields.text({ label: 'Row heading' }),
            value: fields.text({ label: 'Row value' }),
          }),
          { label: 'Details table', itemLabel: (props) => props.fields.heading.value || 'Row' }
        ),
        founders: fields.array(
          fields.object({
            name: fields.text({ label: 'Founder name' }),
            photo: fields.image({
              label: 'Founder photo',
              directory: 'public/images/ventures',
              publicPath: '/images/ventures',
            }),
          }),
          { label: 'Founders', itemLabel: (props) => props.fields.name.value || 'Founder' }
        ),
        order: fields.number({ label: 'Display order', defaultValue: 0 }),
      },
    }),
  },
})
