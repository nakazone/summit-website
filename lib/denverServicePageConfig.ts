/**
 * Static SEO service landings under /services/*-denver (Section 3).
 * Used by page.tsx files and sitemap / internal links.
 */

export type DenverServiceSlug =
  | 'hardwood-floor-installation-denver'
  | 'hardwood-floor-refinishing-denver'
  | 'luxury-vinyl-plank-installation-denver'
  | 'laminate-floor-installation-denver'
  | 'water-damage-floor-repair-denver'
  | 'custom-stair-installation-denver'

export type LeadServiceValue =
  | 'hardwood-installation'
  | 'hardwood-refinishing'
  | 'lvp-installation'
  | 'laminate'
  | 'water-damage'
  | 'custom-stairs'
  | 'not-sure'

export type BenefitIconKey = 'hammer' | 'shield' | 'sparkles' | 'home' | 'droplets' | 'stairs'

export type DenverServicePageConfig = {
  slug: DenverServiceSlug
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  benefits: { icon: BenefitIconKey; title: string; body: string }[]
  process: { title: string; body: string }[]
  faqs: { question: string; answer: string }[]
  heroImage: string
  defaultLeadService: LeadServiceValue
  beforeAfter: {
    beforeSrc: string
    afterSrc: string
    beforeAlt: string
    afterAlt: string
    projectLabel: string
  }
}

export const DENVER_SERVICE_PAGE_LIST: DenverServicePageConfig[] = [
  {
    slug: 'hardwood-floor-installation-denver',
    metaTitle: 'Hardwood Floor Installation in Denver, CO | Summit Flooring',
    metaDescription:
      'Expert hardwood floor installation in Denver, CO. Site-finished and pre-finished wood, subfloor prep, and dust-conscious work. Free estimates from Summit Flooring.',
    h1: 'Hardwood Floor Installation in Denver, CO',
    intro:
      'New hardwood transforms how your home feels and how it performs on resale in the Denver metro. At Summit Flooring, we install solid and engineered hardwood with attention to acclimation, flat subfloors, and clean seams so your floors look intentional—not rushed. Whether you are matching existing wood elsewhere in the house or starting fresh after carpet removal, we walk you through species, grade, plank width, and finish options that fit Colorado’s dry climate and your daily traffic. Our crews work in Denver neighborhoods from Capitol Hill to Stapleton and across the Front Range, with clear timelines and written scopes so you always know what is included. If you want a seamless, site-finished look or a faster pre-finished install, we help you compare honestly. Request a free estimate and we will measure, inspect moisture and subfloor conditions, and provide a detailed quote with no pressure.',
    benefits: [
      {
        icon: 'hammer',
        title: 'Precision install & layout',
        body: 'Straight lines, tight transitions, and thoughtful direction changes that make rooms feel larger and more cohesive.',
      },
      {
        icon: 'shield',
        title: 'Subfloor-aware prep',
        body: 'We address squeaks, level issues, and moisture basics before wood goes down—critical in older Denver homes.',
      },
      {
        icon: 'sparkles',
        title: 'Finish options explained',
        body: 'Site-finished vs pre-finished guidance so you pick durability and aesthetics that match pets, kids, and sun exposure.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We discuss goals, lifestyle, budget, and timeline, and review photos or plans for your Denver project.',
      },
      {
        title: 'Measurement & quote',
        body: 'On-site measurements, moisture checks, and a written quote with scope, product notes, and schedule window.',
      },
      {
        title: 'Installation',
        body: 'Acclimation as needed, professional install, trim details, and protection of adjacent surfaces during work.',
      },
      {
        title: 'Final walkthrough',
        body: 'We review the floor with you, share care instructions, and confirm punch-list items are complete.',
      },
    ],
    faqs: [
      {
        question: 'How long does hardwood installation take in Denver?',
        answer:
          'Most single-level projects take several days depending on square footage, demo, and whether the floor is site-finished or pre-finished. We provide a written timeline after measurement.',
      },
      {
        question: 'Do you move furniture?',
        answer:
          'We coordinate furniture expectations in the scope. Some clients prefer to empty rooms beforehand; we can discuss options during the consultation.',
      },
      {
        question: 'Is engineered hardwood better for basements?',
        answer:
          'Engineered wood is often a better fit for below-grade spaces when moisture risk is managed. We evaluate your specific basement conditions before recommending a product.',
      },
      {
        question: 'Do you offer warranties?',
        answer:
          'We stand behind our workmanship and document warranty terms in your proposal. Manufacturer warranties apply to the products you select.',
      },
    ],
    heroImage: '/assets/project2.jpg',
    defaultLeadService: 'hardwood-installation',
    beforeAfter: {
      beforeSrc: '/assets/project1.jpg',
      afterSrc: '/assets/project2.jpg',
      beforeAlt: 'Worn wood floors before refinishing',
      afterAlt: 'Refinished hardwood floors after professional work',
      projectLabel: 'Oak hardwood transformation — Denver, CO',
    },
  },
  {
    slug: 'hardwood-floor-refinishing-denver',
    metaTitle: 'Hardwood Floor Refinishing in Denver, CO | Summit Flooring',
    metaDescription:
      'Professional hardwood floor refinishing in Denver, CO. Sanding, staining, and durable finishes with dust-conscious processes. Free estimates from Summit Flooring.',
    h1: 'Hardwood Floor Refinishing in Denver, CO',
    intro:
      'Refinishing is one of the highest-return upgrades you can make if your existing wood is structurally sound. In Denver’s dry climate, finishes can dull faster in high-traffic lanes and near south-facing windows, but that does not always mean you need new floors. Summit Flooring refinishes solid and engineered wood where wear layer thickness allows, using professional sanding sequences, edge work, and compatible stains and seal systems. We help you choose sheen and color that complement cabinets, trim, and natural light—without trendy shortcuts that fail in real homes. Before we start, we inspect for movement, pet stains, deep gouges, and previous wax or incompatible coatings that can affect results. You get a clear scope: containment expectations, days off the floor, and what “done” looks like. Homeowners across Denver, Aurora, and Lakewood trust us for honest recommendations between refinish, repair, or replace.',
    benefits: [
      {
        icon: 'sparkles',
        title: 'Revives natural character',
        body: 'Bring back depth and color while preserving the grain and charm that made you love wood in the first place.',
      },
      {
        icon: 'home',
        title: 'Dust-conscious process',
        body: 'We prioritize containment and cleanup so refinishing is manageable for families living through the project.',
      },
      {
        icon: 'shield',
        title: 'Finish systems that fit use',
        body: 'We recommend durable topcoats for pets, kids, and rental properties when durability matters most.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We evaluate wood type, wear layer, damage, and prior finishes to confirm refinishing is the right path.',
      },
      {
        title: 'Measurement & quote',
        body: 'We calculate square footage, discuss stain and sheen, and provide a detailed quote and schedule.',
      },
      {
        title: 'Sanding & finishing',
        body: 'Professional sanding, optional stain, and multi-coat finishing with curing time explained upfront.',
      },
      {
        title: 'Final walkthrough',
        body: 'We inspect lighting angles with you, review furniture timing, and provide maintenance guidance.',
      },
    ],
    faqs: [
      {
        question: 'How much does refinishing cost in Denver?',
        answer:
          'Cost depends on square footage, repairs, stain complexity, and coat systems. We provide a written quote after an on-site evaluation.',
      },
      {
        question: 'How long before I can walk on the floors?',
        answer:
          'Light foot traffic timelines vary by product system. We provide a clear schedule for socks-only days and full cure times.',
      },
      {
        question: 'Can you fix pet stains?',
        answer:
          'Some stains lighten with sanding; deep stains may require board replacement. We explain realistic outcomes before work begins.',
      },
      {
        question: 'Do you refinish stairs?',
        answer:
          'Yes—stairs are often part of whole-home refinishing scopes. We assess tread condition and safety details during consultation.',
      },
    ],
    heroImage: '/assets/project1.jpg',
    defaultLeadService: 'hardwood-refinishing',
    beforeAfter: {
      beforeSrc: '/assets/project3.jpg',
      afterSrc: '/assets/project1.jpg',
      beforeAlt: 'Scratched hardwood before refinishing',
      afterAlt: 'Smooth refinished hardwood surface',
      projectLabel: 'Hardwood refinishing — metro Denver',
    },
  },
  {
    slug: 'luxury-vinyl-plank-installation-denver',
    metaTitle: 'Luxury Vinyl Plank (LVP) Installation in Denver, CO | Summit Flooring',
    metaDescription:
      'Water-resistant LVP installation in Denver, CO. Ideal for kitchens, basements, and busy homes. Summit Flooring provides expert prep and free estimates.',
    h1: 'Luxury Vinyl Plank (LVP) Installation in Denver, CO',
    intro:
      'Luxury vinyl plank is a practical choice for Colorado homes that need water resistance, easy cleaning, and stable performance through seasonal humidity swings—especially in kitchens, mudrooms, rentals, and finished basements where real wood is riskier. Summit Flooring installs quality LVP with the prep that actually matters: flat subfloors, correct underlayment decisions, expansion planning at large openings, and tight transitions that will not trip guests or snag vacuums. We help you compare wear layers, attached pad vs separate underlayment, and visuals that coordinate with cabinets and paint. Because we also install and refinish hardwood, we will not oversell vinyl when wood is the better long-term fit—but when LVP is the right tool, we make it look intentional, not “rental grade.” From Denver townhomes to single-family homes in Parker and Highlands Ranch, we deliver crisp layouts and clean details. Book a free estimate to review samples in your lighting and get a clear installed price.',
    benefits: [
      {
        icon: 'droplets',
        title: 'Moisture-friendly performance',
        body: 'Strong choice for kitchens, baths, and below-grade spaces when the right product and prep are used.',
      },
      {
        icon: 'hammer',
        title: 'Prep-first installation',
        body: 'Subfloor flattening and transition planning prevent hollow sounds, gaps, and premature wear.',
      },
      {
        icon: 'sparkles',
        title: 'Modern wood-look options',
        body: 'Wide planks and textured visuals that complement contemporary Denver interiors.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We review rooms, transitions, stairs, and performance needs to shortlist appropriate LVP options.',
      },
      {
        title: 'Measurement & quote',
        body: 'Laser measurements, seam planning, and a quote that includes prep assumptions and trim work.',
      },
      {
        title: 'Installation',
        body: 'Professional install with expansion gaps, door cuts, and clean finishing at cabinets and thresholds.',
      },
      {
        title: 'Final walkthrough',
        body: 'We verify transitions, cleanup, and care instructions so you know how to protect your new floor.',
      },
    ],
    faqs: [
      {
        question: 'Is LVP waterproof?',
        answer:
          'Many products are marketed as waterproof, but performance still depends on seams, walls, and slab moisture. We evaluate your space and recommend appropriate materials.',
      },
      {
        question: 'Can LVP be installed over existing tile?',
        answer:
          'Sometimes, if the floor is stable and within height limits. We confirm flatness and deflection before committing to a method.',
      },
      {
        question: 'How does LVP compare to hardwood for resale?',
        answer:
          'Hardwood often has strong buyer appeal, but high-quality LVP can present very well when chosen and installed correctly. We help you decide for your goals.',
      },
      {
        question: 'Do you remove existing flooring?',
        answer:
          'Removal and disposal can be included in scope. We clarify what is underneath and what prep is required for warranty compliance.',
      },
    ],
    heroImage: '/assets/project3.jpg',
    defaultLeadService: 'lvp-installation',
    beforeAfter: {
      beforeSrc: '/assets/project4.jpg',
      afterSrc: '/assets/project3.jpg',
      beforeAlt: 'Old flooring before LVP install',
      afterAlt: 'New luxury vinyl plank installed',
      projectLabel: 'LVP install — Denver area home',
    },
  },
  {
    slug: 'laminate-floor-installation-denver',
    metaTitle: 'Laminate Floor Installation in Denver, CO | Summit Flooring',
    metaDescription:
      'Durable laminate floor installation in Denver, CO. Budget-friendly wood looks with professional prep and finishing details. Free estimates from Summit Flooring.',
    h1: 'Laminate Floor Installation in Denver, CO',
    intro:
      'Laminate remains a smart option when you want a wood look with predictable durability and a friendlier installed price—especially in busy households, upstairs bedrooms, and investment properties across the Denver metro. Today’s higher-quality laminates can offer improved scratch resistance and more realistic textures, but the final result still depends on installation discipline: flat subfloors, correct underlayment, expansion at perimeter walls, and clean transitions into tile or carpet. Summit Flooring installs laminate with the same layout mindset we use on wood—balancing sightlines, minimizing narrow rip cuts at walls, and handling door jambs without sloppy gaps. We will tell you candidly where laminate is a great fit and where water risk makes LVP or tile the better choice. If you are remodeling before a sale or upgrading a rental near Aurora or Westminster, we can align product selection with durability and maintenance realities. Start with a free estimate and sample review in your space.',
    benefits: [
      {
        icon: 'sparkles',
        title: 'Value without looking cheap',
        body: 'Thoughtful product selection and tight install details keep laminate looking crisp over time.',
      },
      {
        icon: 'hammer',
        title: 'Solid prep & underlayment',
        body: 'We reduce hollow sounds and movement issues with correct prep and materials for your subfloor type.',
      },
      {
        icon: 'shield',
        title: 'Honest product guidance',
        body: 'We steer you away from the wrong room choices—especially moisture-prone areas where laminate fails.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We review traffic, pets, moisture exposure, and your style goals to pick appropriate laminate options.',
      },
      {
        title: 'Measurement & quote',
        body: 'Detailed measurements and a quote covering removal, prep, materials, and trim.',
      },
      {
        title: 'Installation',
        body: 'Professional install with expansion planning, secure locking, and clean cuts at details.',
      },
      {
        title: 'Final walkthrough',
        body: 'We confirm transitions, protection pads, and cleaning guidance for the specific product installed.',
      },
    ],
    faqs: [
      {
        question: 'Can laminate be installed on stairs?',
        answer:
          'Some laminate systems have stair solutions; others do not. We evaluate safety, code-minded details, and long-term durability before recommending.',
      },
      {
        question: 'Is laminate pet-friendly?',
        answer:
          'Scratch resistance varies by AC rating and product quality. We recommend options suited to dogs and chairs with casters when needed.',
      },
      {
        question: 'How long does installation take?',
        answer:
          'Many residential projects are completed quickly once materials are on-site, but prep and removals can add time. We provide a schedule in writing.',
      },
      {
        question: 'Do you offer removal of old carpet?',
        answer:
          'Yes—removal and disposal can be included. We also inspect what is underneath for prep needs.',
      },
    ],
    heroImage: '/assets/project4.jpg',
    defaultLeadService: 'laminate',
    beforeAfter: {
      beforeSrc: '/assets/project1.jpg',
      afterSrc: '/assets/project4.jpg',
      beforeAlt: 'Carpeted room before laminate',
      afterAlt: 'Laminate wood-look flooring installed',
      projectLabel: 'Laminate refresh — Denver metro',
    },
  },
  {
    slug: 'water-damage-floor-repair-denver',
    metaTitle: 'Water Damage Floor Repair in Denver, CO | Summit Flooring',
    metaDescription:
      'Water damage floor repair in Denver, CO. Fast assessment, drying guidance, board replacement, and refinishing options. Call Summit Flooring for help.',
    h1: 'Water Damage Floor Repair in Denver, CO',
    intro:
      'Water damage is stressful—whether it is a washer hose, ice dam leak, toilet supply, or an unknown spike on your water bill. Summit Flooring helps Denver homeowners respond with a clear plan: identify what can be saved, what must be removed, and what repairs will actually last once moisture is controlled. Hardwood can cup, crown, or delaminate depending on exposure time and whether the water is clean or category-3. We document affected areas, remove unsalvageable boards when needed, blend repairs with tasteful lacing, and discuss refinishing when the floor is stable. For non-wood flooring, we coordinate practical replacements that match your timeline—especially when insurance adjusters need scopes and photos. We are not a water mitigation company, but we coordinate well with drying vendors and can advise what “dry enough” means before wood work resumes. If you are in Denver, Lakewood, or nearby and need fast guidance, reach out for an assessment and a prioritized repair scope.',
    benefits: [
      {
        icon: 'droplets',
        title: 'Damage-aware assessment',
        body: 'We explain what moisture did to the floor system and what repairs are structural vs cosmetic.',
      },
      {
        icon: 'hammer',
        title: 'Tight repairs & blending',
        body: 'Board replacement and weave-ins designed to disappear after finish work when possible.',
      },
      {
        icon: 'shield',
        title: 'Documentation-friendly',
        body: 'Clear notes and photos to support insurance conversations when a claim is involved.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We review the leak source, timeline, current moisture conditions, and your goals for the space.',
      },
      {
        title: 'Measurement & quote',
        body: 'We scope removal, repair, materials, and finishing, including optional refinishing of adjacent areas for color match.',
      },
      {
        title: 'Repair / install',
        body: 'Controlled tear-out, subfloor attention as needed, install or repair, and prep for finish systems.',
      },
      {
        title: 'Final walkthrough',
        body: 'We verify transitions, cleanup, maintenance guidance, and any follow-up finishing steps.',
      },
    ],
    faqs: [
      {
        question: 'Can cupped hardwood flatten without replacement?',
        answer:
          'Sometimes, if moisture is eliminated early and the boards are not permanently deformed. We assess movement, fasteners, and finish adhesion before recommending a path.',
      },
      {
        question: 'Do you work with insurance?',
        answer:
          'We can provide scopes and documentation; claim approval is between you and your carrier. We help you understand what repairs typically include.',
      },
      {
        question: 'How fast should I call after a leak?',
        answer:
          'Sooner is better—moisture migration and secondary damage increase with time. Start mitigation if advised, then schedule a flooring assessment.',
      },
      {
        question: 'Will the stain match perfectly after repair?',
        answer:
          'We aim for the best practical blend. Age, species, and sun exposure affect color; we discuss expectations before staining.',
      },
    ],
    heroImage: '/assets/project1.jpg',
    defaultLeadService: 'water-damage',
    beforeAfter: {
      beforeSrc: '/assets/project2.jpg',
      afterSrc: '/assets/project1.jpg',
      beforeAlt: 'Water-damaged wood flooring',
      afterAlt: 'Repaired and refinished wood flooring',
      projectLabel: 'Water damage repair — Denver, CO',
    },
  },
  {
    slug: 'custom-stair-installation-denver',
    metaTitle: 'Custom Stair Installation in Denver, CO | Summit Flooring',
    metaDescription:
      'Custom stair installation and refinishing in Denver, CO. Treads, risers, runners, and code-savvy details. Summit Flooring — free estimates.',
    h1: 'Custom Stair Installation in Denver, CO',
    intro:
      'Stairs are the most visible carpentry in many homes—and the first place shortcuts show up as squeaks, inconsistent reveals, or worn nosings. Summit Flooring builds and refinishes stair systems for Denver homeowners who want clean proportions, durable nosings, and finishes that survive daily traffic. We work with solid treads, engineered solutions where appropriate, paint-grade risers, and runner-ready details when you want softness underfoot. Because stairs interact with base trim, handrails, and floor transitions, we plan the whole run so the last step does not look like an afterthought. Whether you are upgrading a 1970s ranch in Arvada or a newer build in Highlands Ranch, we discuss code-minded rise/run comfort, lighting reflections on sheen, and how stain color reads on vertical grain. If you are combining stairs with new hardwood elsewhere, we sequence sanding and finishing for consistent color. Request a free estimate and we will review photos, measurements, and the options that fit your style and budget.',
    benefits: [
      {
        icon: 'stairs',
        title: 'Stair-specialized detailing',
        body: 'Nosing profiles, returns, and trim integration that look intentional from every angle.',
      },
      {
        icon: 'shield',
        title: 'Built for daily traffic',
        body: 'Finish systems and edge details chosen for wear at the tread nose where failures usually start.',
      },
      {
        icon: 'sparkles',
        title: 'Matches whole-home wood',
        body: 'We coordinate species, stain, and sheen with adjacent flooring when you want a unified look.',
      },
    ],
    process: [
      {
        title: 'Consultation',
        body: 'We review existing structure, railing interfaces, runner plans, and your style goals for treads and risers.',
      },
      {
        title: 'Measurement & quote',
        body: 'Detailed counts, material notes, and a quote covering demo, build, finish, and protection.',
      },
      {
        title: 'Installation / refinish',
        body: 'Careful install or refinishing with staged sanding/finishing when tied to surrounding floors.',
      },
      {
        title: 'Final walkthrough',
        body: 'We check each tread feel underfoot, cleanup, and care instructions for long-term performance.',
      },
    ],
    faqs: [
      {
        question: 'Can you install a stair runner?',
        answer:
          'We can prepare stairs for runners and coordinate details; runner fabrication may involve a partner depending on material.',
      },
      {
        question: 'Do you replace squeaky stringers or treads?',
        answer:
          'We assess whether squeaks are fastener-related or structural movement. Scope may include re-fastening, adhesive strategies, or partial rebuilds.',
      },
      {
        question: 'How long are stairs out of service?',
        answer:
          'It depends on finish system and whether the staircase is the only path between levels. We outline daily access expectations before starting.',
      },
      {
        question: 'Can you match existing railings?',
        answer:
          'We coordinate stain tones and profiles where possible. Some railing systems require paint/stain samples for approval.',
      },
    ],
    heroImage: '/assets/project4.jpg',
    defaultLeadService: 'custom-stairs',
    beforeAfter: {
      beforeSrc: '/assets/project3.jpg',
      afterSrc: '/assets/project4.jpg',
      beforeAlt: 'Stairs before remodel',
      afterAlt: 'Custom finished stair treads',
      projectLabel: 'Stair refinishing — Denver area',
    },
  },
]

export const DENVER_SERVICE_PAGES_BY_SLUG: Record<DenverServiceSlug, DenverServicePageConfig> =
  DENVER_SERVICE_PAGE_LIST.reduce(
    (acc, cfg) => {
      acc[cfg.slug] = cfg
      return acc
    },
    {} as Record<DenverServiceSlug, DenverServicePageConfig>,
  )

export const DENVER_SERVICE_LINKS = DENVER_SERVICE_PAGE_LIST.map((c) => ({
  href: `/services/${c.slug}` as const,
  label: c.h1.replace(' in Denver, CO', ''),
}))
