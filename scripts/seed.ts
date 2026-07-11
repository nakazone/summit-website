import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { cityCoordinates } from '../data/cityCoordinates'
import { serviceAreaMapPins } from '../data/serviceAreaMapPins'
import { seoBlogPostSeeds } from '../data/seoBlogPostSeeds'

/** Representative ZIPs for canonical service-area cities (Colorado) */
const SERVICE_AREA_ZIPS: Record<string, string> = {
  denver: '80202',
  glendale: '80246',
  edgewater: '80214',
  sheridan: '80110',
  lakewood: '80226',
  'wheat-ridge': '80033',
  arvada: '80002',
  golden: '80401',
  morrison: '80465',
  evergreen: '80439',
  conifer: '80433',
  'idaho-springs': '80452',
  westminster: '80030',
  thornton: '80229',
  northglenn: '80233',
  broomfield: '80020',
  brighton: '80601',
  erie: '80516',
  lafayette: '80026',
  louisville: '80027',
  boulder: '80301',
  longmont: '80501',
  firestone: '80520',
  frederick: '80530',
  dacono: '80514',
  aurora: '80012',
  'commerce-city': '80022',
  henderson: '80640',
  watkins: '80137',
  bennett: '80102',
  strasburg: '80136',
  byers: '80103',
  englewood: '80110',
  littleton: '80120',
  centennial: '80112',
  'greenwood-village': '80111',
  'cherry-hills-village': '80121',
  'highlands-ranch': '80126',
  'lone-tree': '80124',
  parker: '80134',
  'castle-pines': '80108',
  'castle-rock': '80104',
  franktown: '80116',
  elizabeth: '80107',
  sedalia: '80135',
}

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  })

  console.log('Created admin user:', admin.email)

  // Seed services – all pages linked from the Services menu
  const services = [
    {
      slug: 'hardwood-refinishing',
      name: 'Hardwood Refinishing',
      shortDescription:
        'Professional hardwood refinishing across the Colorado Front Range — restore beauty and durability without replacing your floors.',
      description: `At Summit Flooring, we specialize in professional hardwood floor refinishing designed to restore the beauty, strength, and elegance of your floors.

Over time, hardwood floors naturally lose their shine. Scratches, dullness, and wear from daily use can make your space feel outdated. Our refinishing process removes years of damage and brings your floors back to a smooth, like-new finish — without the cost of full replacement.

We proudly serve homeowners across the Colorado Front Range with reliable craftsmanship and high-end results on every project.

---

Why refinish instead of replace? Refinishing is one of the smartest investments you can make in your home. Instead of tearing everything out, we restore what you already have — saving time, money, and avoiding unnecessary mess.

✔ Restore the original beauty of your hardwood  
✔ Update outdated colors (goodbye orange tones)  
✔ Customize stain and finish to match your style  
✔ Extend the life of your floors for years  

With years of hands-on experience in Colorado, our team delivers efficient service, transparent communication, and results that truly transform your space.

Tired of scratched or orange-tone floors? If your floors feel worn, scratched, or stuck in that old “pumpkin” color — refinishing can completely change the look of your home.

We sand your floors down to raw wood, removing imperfections and outdated finishes. From there, you can choose a completely new look: light and modern, natural and clean, or rich and dark tones.

We guide you through the best options based on your wood type, lighting, and overall home design.`,
      benefits: JSON.stringify([
        'Cost-effective: get the look of brand-new floors without the cost of full replacement.',
        'Aesthetic upgrade: remove scratches and refresh your home’s style with a custom finish.',
        'Increase home value: refinished hardwood is a strong selling point in the Colorado market.',
        'Safer surface: reduce splinters and damage for your family and pets.',
        'Easy maintenance: a properly sealed floor resists dust and is simple to clean.',
      ]),
      process: JSON.stringify([
        {
          step: 1,
          title: 'Preparation & protection',
          description:
            'We protect your space by sealing off areas and covering cabinets to minimize dust.',
        },
        {
          step: 2,
          title: 'Dust-controlled sanding',
          description:
            'Using advanced equipment, we remove up to 90% of airborne dust while sanding down to bare wood.',
        },
        {
          step: 3,
          title: 'Repairs & smoothing',
          description:
            'We fill gaps, fix imperfections, and perform fine sanding for a flawless surface.',
        },
        {
          step: 4,
          title: 'Stain & finish application',
          description:
            'Choose your ideal color — we apply stain (if desired) followed by durable protective coats.',
        },
        {
          step: 5,
          title: 'Final finish',
          description:
            'We apply multiple coats, with buffing in between, ensuring a smooth, long-lasting result.',
        },
      ]),
      faqs: JSON.stringify([
        {
          question: 'How long does hardwood floor refinishing take?',
          answer:
            'Most projects take between 2 to 5 days, depending on the size of the area, floor condition, and drying time between coats. We’ll give you a clear timeline before starting so you know exactly what to expect.',
        },
        {
          question: 'Do I need to leave my house during the process?',
          answer:
            'In most cases, yes — especially during sanding and finishing. This ensures better results and avoids exposure to dust or odors. We’ll guide you on exactly how long you should stay off the floors.',
        },
        {
          question: 'Can all hardwood floors be refinished?',
          answer:
            'Most solid hardwood floors can be refinished multiple times. However, floors that are severely damaged or too thin may require replacement. We’ll inspect your floors and recommend the best option.',
        },
        {
          question: 'Will refinishing remove scratches and stains?',
          answer:
            'Yes — refinishing removes surface scratches, wear, and most stains by sanding the wood down to its natural layer. Deep damage may require additional repairs, but in most cases, your floors will look like new.',
        },
        {
          question: 'Can I change the color of my floors?',
          answer:
            'Absolutely. One of the biggest advantages of refinishing is the ability to completely change the stain color — from light and modern to dark and rich tones. We’ll help you choose the best option for your space.',
        },
      ]),
      metaTitle: 'Hardwood Refinishing Denver & Colorado Front Range | Summit Flooring',
      metaDescription:
        'Professional hardwood floor refinishing in Colorado. Dust-controlled sanding, custom stain and finish, and lasting results — restore your floors without full replacement. Free estimate.',
      published: true,
      featured: true,
    },
    {
      slug: 'hardwood-installation',
      name: 'Hardwood Installation',
      shortDescription:
        'New hardwood installed with precision — solid or engineered — for lasting beauty and value across the Colorado Front Range.',
      description: `Hardwood flooring is one of the most durable and elegant upgrades you can make to your home.

At Summit Flooring, we deliver high-quality hardwood installation designed to elevate your space with natural beauty, long-term performance, and a flawless finish.

With a wide range of colors, textures, and installation styles, hardwood easily adapts to any interior — from modern to classic — while adding real value to your property.`,
      benefits: JSON.stringify([
        'Timeless, high-end appearance that elevates any interior style.',
        'Extremely durable and long-lasting — decades of performance when installed and finished properly.',
        'Increases property value; hardwood remains a top buyer priority.',
        'Customizable species, colors, finishes, and layout patterns.',
        'Adapts to modern, classic, rustic, hand-scraped, and distressed looks.',
      ]),
      process: JSON.stringify([
        {
          step: 1,
          title: 'Floor removal and preparation',
          description:
            'We remove existing materials when needed and prep the space for a clean, stable base for your new hardwood.',
        },
        {
          step: 2,
          title: 'Subfloor inspection and leveling',
          description:
            'We inspect and correct subfloor issues so your installation stays flat, quiet, and warranty-ready.',
        },
        {
          step: 3,
          title: 'Precision installation',
          description:
            'Expert layout and fastening (or approved floating/glue-down methods) with proper expansion and transitions.',
        },
        {
          step: 4,
          title: 'Sanding, staining, and finishing',
          description:
            'For site-finished projects, we sand, stain to your chosen tone, and build durable protective coats.',
        },
        {
          step: 5,
          title: 'Final detailing and cleanup',
          description:
            'We finish trim work, detail edges, protect adjacent surfaces, and leave your home ready to enjoy.',
        },
      ]),
      faqs: JSON.stringify([
        {
          question: 'How long does hardwood installation take?',
          answer:
            'Most installations take 3 to 7 days, depending on the size of the project, material, and whether sanding and finishing are required.',
        },
        {
          question: 'Should I choose solid or engineered hardwood?',
          answer:
            'It depends on your space. Solid hardwood is ideal for long-term durability and refinishing, while engineered hardwood performs better in areas with moisture or temperature changes. We help you choose the right option.',
        },
        {
          question: 'Can hardwood be installed over existing flooring?',
          answer:
            'In some cases, yes. However, for the best results, we usually recommend removing the old flooring and properly preparing the subfloor.',
        },
        {
          question: 'Will there be a lot of dust during installation?',
          answer:
            'We use professional equipment and clean processes to minimize dust and keep your home as clean as possible.',
        },
        {
          question: 'Does hardwood flooring increase home value?',
          answer:
            "Yes — hardwood floors are one of the top features buyers look for and can significantly increase your home's resale value.",
        },
      ]),
      metaTitle: 'Hardwood Floor Installation Denver & Colorado Front Range | Summit Flooring',
      metaDescription:
        'Professional hardwood installation in Colorado. Solid and engineered wood, expert prep and finishing, and lasting results. Free estimate — new floors built to last.',
      published: true,
      featured: true,
    },
    {
      slug: 'water-damage-services',
      name: 'Water Damage Services',
      shortDescription: 'Repair and restore floors affected by water or moisture.',
      description: 'Water and moisture can warp, cup, or stain hardwood and other floors. We assess damage, dry properly when needed, and repair or replace affected areas so your floors are safe and beautiful again.',
      benefits: JSON.stringify([
        'Quick assessment and mitigation',
        'Repair when possible to save cost',
        'Matching repairs for a seamless look',
        'Prevention advice to avoid future damage',
      ]),
      process: JSON.stringify([
        { step: 1, title: 'Assessment', description: 'We inspect the extent of water damage and subfloor condition.' },
        { step: 2, title: 'Drying (if needed)', description: 'Proper drying before repair to prevent mold and further damage.' },
        { step: 3, title: 'Repair or Replace', description: 'We repair salvageable boards or replace and blend with existing flooring.' },
        { step: 4, title: 'Finish', description: 'Sanding and refinishing to match the rest of the floor.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Can water-damaged hardwood always be repaired?', answer: 'It depends on severity. Minor cupping can often be sanded; severe damage may require replacement of affected boards.' },
        { question: 'How soon can you start?', answer: 'We prioritize water-damage calls and can often assess within 24–48 hours.' },
      ]),
      published: true,
      featured: false,
    },
    {
      slug: 'extend-existing-hardwood',
      name: 'Extend Existing Hardwood',
      shortDescription: 'Seamlessly extend your current hardwood into new areas.',
      description: 'Adding a room or opening up space? We extend your existing hardwood so the new area matches species, color, and finish. We source or mill to match and blend the transition so it looks like one continuous floor.',
      benefits: JSON.stringify([
        'Seamless match to existing floors',
        'No need to refinish the whole house',
        'Adds value and continuity',
        'Expert color and species matching',
      ]),
      process: JSON.stringify([
        { step: 1, title: 'Match', description: 'We identify your current species, width, and finish to source or mill matching material.' },
        { step: 2, title: 'Preparation', description: 'Subfloor is prepared and transitions are planned.' },
        { step: 3, title: 'Installation', description: 'New flooring is installed to align with existing direction and height.' },
        { step: 4, title: 'Blend', description: 'Sanding and finishing so the new section matches the existing floor.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Will the new wood match exactly?', answer: 'We do our best to match species, width, and finish. Some variation is natural in wood.' },
        { question: 'Do you need to refinish the whole floor?', answer: 'Often we can sand and finish only the new area and blend at the transition.' },
      ]),
      published: true,
      featured: false,
    },
    {
      slug: 'screen-and-coat',
      name: 'Screen and Coat',
      shortDescription: 'Light refresh with screening and a new top coat for lasting shine.',
      description: 'When your hardwood is in good shape but the finish is worn in high-traffic areas, a screen and coat can refresh the look without a full refinish. We lightly abrade the surface and apply a new coat of finish for renewed protection and shine.',
      benefits: JSON.stringify([
        'Faster and more affordable than full refinish',
        'Renews shine and protection',
        'Minimal dust and disruption',
        'Ideal for regularly maintained floors',
      ]),
      process: JSON.stringify([
        { step: 1, title: 'Inspection', description: 'We confirm the finish is intact enough for screen and coat (no bare wood).' },
        { step: 2, title: 'Screen', description: 'Light buffing/screening to dull the surface for new coat adhesion.' },
        { step: 3, title: 'Clean', description: 'Thorough cleaning to remove dust before applying finish.' },
        { step: 4, title: 'Coat', description: 'Application of one or two coats of quality finish.' },
      ]),
      faqs: JSON.stringify([
        { question: 'How often can I do a screen and coat?', answer: 'Typically every 5–10 years if the floor is well maintained; full refinish is needed when the finish is worn through.' },
        { question: 'Does it work on all finishes?', answer: 'Best results when we use a compatible finish (e.g., same type as existing). We can advise.' },
      ]),
      published: true,
      featured: false,
    },
    {
      slug: 'self-leveling',
      name: 'Self Leveling',
      shortDescription: 'Level subfloors for a perfect base before your new flooring.',
      description: 'Uneven subfloors cause problems for hardwood, tile, and vinyl. We apply self-leveling underlayment to create a flat, smooth surface so your new flooring installs correctly and lasts. Common before LVP, tile, and hardwood installations.',
      benefits: JSON.stringify([
        'Flat surface for a professional install',
        'Prevents telegraphing and premature wear',
        'Suitable for many flooring types',
        'Fast cure time in many cases',
      ]),
      process: JSON.stringify([
        { step: 1, title: 'Assessment', description: 'We check subfloor condition and identify low spots and peaks.' },
        { step: 2, title: 'Preparation', description: 'Cleaning, priming, and containment as needed.' },
        { step: 3, title: 'Pour', description: 'Self-leveling compound is mixed and poured; it flows to level.' },
        { step: 4, title: 'Cure', description: 'We allow proper cure time before installing your new flooring.' },
      ]),
      faqs: JSON.stringify([
        { question: 'How long before flooring can be installed?', answer: 'Usually 24–72 hours depending on product and thickness; we’ll specify for your job.' },
        { question: 'Can it be used over wood subfloors?', answer: 'Yes, with proper priming and sometimes reinforcement. We assess each case.' },
      ]),
      published: true,
      featured: false,
    },
    {
      slug: 'stairs',
      name: 'Stairs',
      shortDescription: 'Stair refinishing, installation, and custom stair work.',
      description: 'Stairs get heavy use and need to look great and stand up to traffic. We refinish existing stair treads and risers, install new hardwood treads and risers, and handle custom work like newel posts and railings so your staircase matches your floors.',
      benefits: JSON.stringify([
        'Matching treads and risers to your floors',
        'Refinishing or new construction',
        'Custom caps, nosings, and railings',
        'Safe, code-compliant results',
      ]),
      process: JSON.stringify([
        { step: 1, title: 'Measure & Quote', description: 'We measure treads, risers, and any rail components and provide a detailed quote.' },
        { step: 2, title: 'Preparation', description: 'Carpet or old finish is removed; treads and risers are prepped.' },
        { step: 3, title: 'Install or Refinish', description: 'New treads/risers are installed or existing ones are refinished.' },
        { step: 4, title: 'Finish & Details', description: 'Stain and finish are applied; railings and trim are completed as needed.' },
      ]),
      faqs: JSON.stringify([
        { question: 'Can you match my existing stair finish?', answer: 'Yes. We match species and finish to your current stairs or main floor.' },
        { question: 'Do you do railings too?', answer: 'We can refinish or replace railings and newel posts; complex custom rail work can be coordinated with specialists.' },
      ]),
      published: true,
      featured: false,
    },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    })
  }

  console.log('Seeded services')

  // Canonical published service-area cities (matches /service-areas map)
  const canonicalSlugs = serviceAreaMapPins.map((p) => p.slug)

  const legacyCherry = await prisma.city.findUnique({ where: { slug: 'cherry-hills' } })
  const newCherry = await prisma.city.findUnique({ where: { slug: 'cherry-hills-village' } })
  if (legacyCherry && !newCherry) {
    await prisma.city.update({
      where: { slug: 'cherry-hills' },
      data: {
        slug: 'cherry-hills-village',
        name: 'Cherry Hills Village',
        zipCode: '80121',
        latitude: 39.6419,
        longitude: -104.9597,
      },
    })
  }

  for (const pin of serviceAreaMapPins) {
    const zipCode = SERVICE_AREA_ZIPS[pin.slug] ?? null
    const neighborhoods =
      pin.slug === 'aurora'
        ? JSON.stringify(['Aurora Hills', 'Buckley'])
        : pin.slug === 'denver'
          ? JSON.stringify(['Downtown Denver', 'Highlands', 'Cherry Creek'])
          : JSON.stringify([])

    await prisma.city.upsert({
      where: { slug: pin.slug },
      update: {
        name: pin.name,
        state: 'CO',
        zipCode,
        neighborhoods,
        published: true,
        latitude: pin.latitude,
        longitude: pin.longitude,
      },
      create: {
        slug: pin.slug,
        name: pin.name,
        state: 'CO',
        zipCode,
        neighborhoods,
        published: true,
        latitude: pin.latitude,
        longitude: pin.longitude,
      },
    })
  }

  await prisma.city.updateMany({
    where: { slug: { notIn: canonicalSlugs } },
    data: { published: false },
  })

  // Extra locations for portfolio / legacy coords only (not shown on service-area index)
  const extraCities = [
    { slug: 'larkspur', name: 'Larkspur', state: 'CO', zipCode: '80118', neighborhoods: JSON.stringify([]) },
    { slug: 'columbine', name: 'Columbine', state: 'CO', zipCode: '80123', neighborhoods: JSON.stringify([]) },
    { slug: 'ponderosa-park', name: 'Ponderosa Park', state: 'CO', zipCode: '80129', neighborhoods: JSON.stringify([]) },
    { slug: 'perry-park', name: 'Perry Park', state: 'CO', zipCode: '80118', neighborhoods: JSON.stringify([]) },
    { slug: 'louviers', name: 'Louviers', state: 'CO', zipCode: '80131', neighborhoods: JSON.stringify([]) },
    { slug: 'elbert', name: 'Elbert', state: 'CO', zipCode: '80106', neighborhoods: JSON.stringify([]) },
    { slug: 'fountain', name: 'Fountain', state: 'CO', zipCode: '80817', neighborhoods: JSON.stringify([]) },
    { slug: 'grendale', name: 'Grendale', state: 'CO', zipCode: null, neighborhoods: JSON.stringify([]) },
    { slug: 'niwot', name: 'Niwot', state: 'CO', zipCode: '80544', neighborhoods: JSON.stringify([]) },
    { slug: 'monument', name: 'Monument', state: 'CO', zipCode: '80132', neighborhoods: JSON.stringify([]) },
    { slug: 'meridian', name: 'Meridian', state: 'CO', zipCode: null, neighborhoods: JSON.stringify([]) },
    { slug: 'valmont', name: 'Valmont', state: 'CO', zipCode: '80544', neighborhoods: JSON.stringify([]) },
    { slug: 'the-pinery', name: 'The Pinery', state: 'CO', zipCode: '80134', neighborhoods: JSON.stringify([]) },
    { slug: 'superior', name: 'Superior', state: 'CO', zipCode: '80027', neighborhoods: JSON.stringify([]) },
    { slug: 'roxborough-park', name: 'Roxborough Park', state: 'CO', zipCode: '80125', neighborhoods: JSON.stringify([]) },
  ] as const

  for (const city of extraCities) {
    const coords = cityCoordinates[city.slug]
    const latitude = coords ? coords[0] : null
    const longitude = coords ? coords[1] : null
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {
        name: city.name,
        state: city.state,
        zipCode: city.zipCode,
        neighborhoods: city.neighborhoods,
        published: false,
        latitude,
        longitude,
      },
      create: {
        slug: city.slug,
        name: city.name,
        state: city.state,
        zipCode: city.zipCode,
        neighborhoods: city.neighborhoods,
        published: false,
        latitude,
        longitude,
      },
    })
  }

  console.log('Seeded service-area cities (published):', canonicalSlugs.length)

  const denverCity = await prisma.city.findUnique({ where: { slug: 'denver' } })
  for (const post of seoBlogPostSeeds) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        excerpt: post.excerpt,
        content: post.content,
        keywords: post.keywords,
        category: post.category,
        tags: post.tags,
        published: true,
        publishedAt: new Date(),
        cityId: denverCity?.id ?? null,
      },
      create: {
        slug: post.slug,
        title: post.title,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        excerpt: post.excerpt,
        content: post.content,
        keywords: post.keywords,
        category: post.category,
        tags: post.tags,
        authorId: admin.id,
        published: true,
        publishedAt: new Date(),
        cityId: denverCity?.id ?? null,
      },
    })
  }
  console.log('Seeded or updated SEO blog posts:', seoBlogPostSeeds.length)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
