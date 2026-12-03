/**
 * Seed script — populates MongoDB with Verdant Market product catalog.
 * Run: npm run seed  (from the backend/ directory)
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Product = require('../models/Product');

const HERO_MONTAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBA_zD-7x279J3ulx5b2MfGqzaeUKbi4z1sKIFixOWZNwoESacQMDKbhWNqOylMvhH-XLLQY6YRkIHqjmO48bVO6FNxnOxdDQf92lKPs9ARd2vlylskx00v3SSuUFWMdz7fQRx-8RydK5Drvtt0ihZDzG2iDtvzMEFP0VvTyXi4rKXdabYvVStNrekDX8Pb8voNLzhqJjRia6dXRh39rCCB94VpVA4HCB0jPWzZ25aP';

const AISLE_IMGS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuChUcRlmpTxZAwOT8AtFxu6nSLiwHtpJReACbkDNK_IyPpzwTFJlwEM4MFvBZ9WT4jdol6lsMn-BYQXWkUMFXYW6jc862Jbg4wMaB3W_IOAGV59u1zpeuOAuZt79r8aWkujuZk87r-hLXcQcHZZsRJtAAoTlXjfr8894axPbs0F_aRWSKUsGnd0TaZjD9zcF20pM6zHN5etsqWkodN2O0zvLRBS4wcpq6DqnuHpspZX',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDbM--kHG0FvIZX4YGSL1VLFN_6J6i9ENSZ5mwK3uuRj2PiOVFL07vOwCMDFmtkpB466PMA-XrOeJ-PpXo8ypV0TLj0dkb4EoCEJPxNKdCGMmvtF6H8el7tSqbeDZArOtyft_7WwIktA_jXoZOi7-J_7UUcYjScmKxZyKacrNzQdMPxxfMG1ohntxkJGTlUzt-rSEAAuh67mpQ-1r6ZU5dEmClURTx6RfTLYxfLiwCZ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCBo7diwTI7LPfsUGW5Wp0ZmhuELCxlYR5gmycgTr74zXjRuCocUUVwSw0bYSXiHb5bs2g6iXr6T61NVeknNXRgQysgKDs4AGyQtlITlK79-SUhmyEM5bNqV3EDh2vXT5K62LWwn5QUNpNSHkHJfIZRKu_ufcd2_3Nrx-VnhZKn9X71evrLb5j6-T0yeubDxY5bBxJpbN7E4RDYdMZbUJkwxD0ivIdS5kx7dcXni50E',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDU0JaL9nxRJGKc4-cGWx34oy_VcjHwMjQrv3FdahDBn6Je3bEaza7qFYV85mGApWbSNNoTg4ELPNtZOjayqf9M_HXmtTPKm7_fkA7ZjI0F04SWPlsmGU50gYROF_veq2i2cx0K6nxYALPDfYY8yG0Aon3wsYk-LHa_zeianNHo8Vo4jvZmyrTLiHlv3Ccwue_fcC3K64soqlAaoiTnHNdSixpXQYDP89p0jfRa76xC',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuClcGhqva6dXSu78uRAXnVMPoS5niM2uXTRBX0-iY8Y0jYhA6NMey30i5n0G1wdpvkQDqzJkW7SmMF5Co1-D5QcTOrmrDJCoI1XnnuyDAROF07HVsTu0Tfiw-B9tgdZI3iRFDdxahrfynCL8ORcPYCPEYE0hLVKmuE_QCuoLu1W6yXO6ZBLO7Jxw1Hc2YvFhPTIK6_lXgJVfAYcpctwCuVtfHSYXX4OuJgcOrPWalhv',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDBIHvSReGbYE1d5xotieHzReOPmGf8flCfKL2fnSj_deuYRtxEwGiYONyYf8YNjhXIjXRDM6KE5KO7CcjhlOVg0IhEtBvMa33WsvC2bHmmUYp1Wj2AY54JSbEuBKeSxozLYtX6JFmy1TXyfTrjoXMi3a3eGpmYmlbk8ukwLfEFnYcLe2prkqdWObmXOcQ4u4AVAFEieGEP1PwJHFhCgXvBDj2Pm-xefbPx-cQdX-E6',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAwKFz4W72dSfpHrD3TISOjLHhrJ3GYKpxey6xDbPErWgt6zS75fEXwRGeo4Ep7Bc-L-F01fssy8Fei5I7hDb-Wz0UuijPpoy6FnXAigQ_tyItFM47x2bypkliZ7ZuYsCMF_TVgWxlD4uszW02ApgGe67yS0m7CqgM0mVPaED55RqGPWaC67ZWBBxgfz63m0KI88yxJwKxKXHzeVkdqtLTs81UHDshqok9IbH9CaISi',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCk9sLJ7aP6lhRfUQfQ3czH6E7kruZDShQTm6ffnpVsEDqO5JJh7mVGvEy7mN0hcfLR6Jxx40NgMfFpT-U_CHMWT6bsGyQSjMNvFnu5vdFTdOCdk_o5m4zAL0ZkM_4RvQkuaEZuf_jB5JVojwNtODMsB60yxM7GDyf-qblf_1nWs4FjEgVDXl78ar_iUX1uTZFpFRNML1fUOHEw1xiz-T124L0ynBNayvKgR7QlKEqH',
];

const MEAL_KIT_BANNER =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCnua0D7EcEBNBbqszMBmr2dNuRziyFsOF-DBEioRp5KLBGx7LCs2kKdJPmI-rwzfcWRrowCUMEaj8pDjiledSLnl9NFhUFXOLpbBS2RVJXXQ1fXbHLJtsXMDVZQQAUUGYPbCD124s6Dumch1OUcXqfwuBdRigGXJOHPnsJNC8e_KUDnrJs8YWwAHzepcsvGNa1rPSzyWgY4j8hE3p1SM_q91_d6UqX5a7L750ZDYFt';

const products = [
  // ── Flash Deals ──────────────────────────────────────────────────────────────
  {
    _id: 'deal-1',
    title: "Organic Driscoll's Strawberries",
    subtitle: 'Watsonville Organic Lot • 1 lb',
    unit: '1 lb',
    price: 3.99,
    originalPrice: 6.99,
    discountBadge: '-42% OFF',
    stockBadge: '12 left in stock',
    badges: [{ label: 'Organic', tone: 'primary' }],
    rating: 4.9,
    reviewCount: 328,
    department: 'produce',
    stapleCat: 'produce',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxXrNt7700kDLNDfMSsn12LcyDaBd1tyVjuAXZhU-FDdyJRbH30Xj3TgFvTNkDrwzdxvIfe5urqlQoVcatPTloVDxeZhOcLeYCzDanPHbXC4pr2VzpSPt_EwnhIZHvLUb8S9Ya1NU7DnUptxNGxxU-niNLSuQk6EMCIWOQ7OHYXij7tbwVZetRZm3Reki8_TQ9J-pZiisKGf-aYYRVqlfUVImfgWp2YHM7X1H3HrOF',
    alt: 'Plump organic ruby Driscoll strawberries in biodegradable kraft punnet',
  },
  {
    _id: 'deal-2',
    title: 'Farmhouse Sourdough Boule',
    subtitle: 'Stoneground heritage rye • 24oz loaf',
    unit: '24oz loaf',
    price: 4.99,
    originalPrice: 7.5,
    discountBadge: '-33% OFF',
    stockBadge: 'Baked 2h ago',
    badges: [{ label: 'Artisan', tone: 'tertiary' }],
    rating: 5.0,
    reviewCount: 412,
    department: 'dairy-bakery',
    stapleCat: 'dairy',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAHctdBDenJRh7ozSAAmFUBZHx2eUnys0BvTo4smn43Pf9VFti_LJ0J5SOlqZ3Z3lwTGz403WHBPKFvk7NMLee7eKVsdwuWUcdOI1OES03Xoiudfy6IYZ29Va6U8u7cOYFVbMFKf_dYU7eIHxnC0V6GFZHP7xLbVbPXarh0jmhrsHAsH34AbSJkY9bJg5oc_ocU1yIuvZBl3OKs9E5gKospQ88kqbTj28BNsY_8EdFk',
    alt: 'Crusty open crumb artisan farmhouse sourdough bread boule',
  },
  {
    _id: 'deal-3',
    title: 'Estate Extra Virgin Olive Oil',
    subtitle: 'Early harvest Koroneiki • 500ml',
    unit: '500ml',
    price: 12.99,
    originalPrice: 18.0,
    discountBadge: '-28% OFF',
    stockBadge: 'Single Estate',
    badges: [{ label: 'Cold-Pressed', tone: 'primary' }],
    rating: 4.8,
    reviewCount: 194,
    department: 'pantry',
    stapleCat: 'pantry',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDbUfpE86rJM8o9zk4F9D9WofZ9IVRwnL2ut0snMG5q7jw7q0rG0WYDJmzKclJ34ID46A5quBSGnhHmYp_DDAMkgr5lEY_Nt-VtcssndwKBeNJJHnQMEsT7BOV3sYNOh1EHWih37XBRHSuxkcMvK-IUBwhkgazIqdl34JN-NLkbfcbwDqyB-n5LOp_Zii-iynI0OZ9en6-Po5BsPWIqWF7gMpl35Ye4OtYzUZM8WyqG',
    alt: 'Dark green glass bottle of cold pressed unfiltered extra virgin olive oil',
  },
  {
    _id: 'deal-4',
    title: 'Grass-Fed Whole Milk Cream-Top',
    subtitle: 'Hudson Valley Pastures • 1 Gallon',
    unit: '1 Gallon',
    price: 4.19,
    originalPrice: 5.89,
    discountBadge: '-29% OFF',
    stockBadge: 'A2 / Pasture',
    badges: [{ label: 'Grass-Fed', tone: 'secondary' }],
    rating: 4.9,
    reviewCount: 512,
    department: 'dairy-bakery',
    stapleCat: 'dairy',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPgrVPOLRbCAS_D_6V_qTYB_sjSie5yhAEDmppKsquBGP7UYQYAXewWz3wB4jOORpjsdKxlMK2eS8lEIWtpVX4yCuThNbDudK6YKw_oj8qu6lj9arZVaemC1IvCtrwWVOXW9h3MfCW0fm9C9P83fcFB7D995qOmbUysTi0Bh4LAiEp42oYRQQ-1G1dM7x6vqFhSGPNOsNgVRMeboAI5yxb0-h6lkjrM317w-3_3g_q',
    alt: 'Traditional glass dairy milk bottle full of rich cream-top whole organic milk',
  },
  // ── Staple Products ──────────────────────────────────────────────────────────
  {
    _id: 'staple-1',
    producer: 'Sun Valley Groves',
    title: 'Organic Hass Avocados',
    subtitle: 'Bag of 4 ripe fruit',
    unit: 'Bag of 4',
    price: 4.49,
    department: 'produce',
    stapleCat: 'produce',
    badges: [{ label: 'Non-GMO', tone: 'primary' }, { label: 'Fair Trade', tone: 'secondary' }],
    rating: 4.7,
    reviewCount: 203,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBXy1Yc4AOO4xRSLnuV-Ae7AzZwpo5fR-s8uSSjNqGqOEw5phF6dqKTPinVw_Xid8Bi8zuBVqlM50UG4skkV_YOjGicWnmQoX1zF59jw283FXxFgbfIB5mhAJaOBXLSjKlUwu3qg16xY7LSLjaR21RnRXk4bIrTvqpknpKz43uSE5mldRbq9vtffvfLs-yE5qF2LXWFyMuQ0SMZrjPoSfK9ScFt6-hgX6tx0H5r-nW',
    alt: 'Cluster of ripe dark green Hass avocados',
  },
  {
    _id: 'staple-2',
    producer: 'Pasture Roam Acres',
    title: 'Pasture-Raised Heirloom Eggs',
    subtitle: '1 Dozen Large • Deep Orange Yolk',
    unit: '1 Dozen',
    price: 6.25,
    department: 'dairy-bakery',
    stapleCat: 'dairy',
    badges: [{ label: '108 sq.ft / bird', tone: 'tertiary' }],
    rating: 4.8,
    reviewCount: 167,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5NcfxHu5zVqOIB7qzkwC0hbJ3cZmLs04s4lqYC39O8Oe-5Rmv4R5D8qk-JlgfQV8n0MJzWbIgK-hwtmhGCOSE7VMCO61svJJlENppJ1frcnZ6qCKRZbuyNr0SWRyIPP039okiMqoUkAajpEoq3Ir7OSRzW2Rn5mDs-Do4RY2IRHJ1R9CX2z9sTBOrsbExjx2DkQ0LvGzQjGCu8oNczHXiA2ZAPaH29yRZcxth1bcl',
    alt: 'Brown kraft carton of pasture raised organic brown eggs with straw and feathers',
  },
  {
    _id: 'staple-3',
    producer: 'Bee Sanctuary Reserve',
    title: 'Wildflower Raw Honey',
    subtitle: '16 oz Glass Jar • Single Apiary',
    unit: '16 oz',
    price: 11.8,
    department: 'pantry',
    stapleCat: 'pantry',
    badges: [{ label: 'Raw & Unheated', tone: 'primary' }],
    rating: 4.9,
    reviewCount: 89,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCVYkkQMU9rRgsTKsQLFjsEay7in4muKWUVOfPS5wBgwSpD4QLjmvHxyi3WWtq_FVniye_lQesQ05R74wf5kp3L_4bouXMON2c5akAiE6iZC8ZU4cysovq_mGwScLTQISiDD4LXaK397llkEmkLZRxMfFrH_0NmV6DycrM0CMKr6YISVAP9ZLStp3KYqdtxF-Piv8KUPn8wLbxq_dxVoEZsfgCCs9mIrrobG4C4OOlP',
    alt: 'Glass jar of raw unfiltered wildflower honey with honey dipper and honeycomb chunks',
  },
  {
    _id: 'staple-4',
    producer: 'Botanica Provisions',
    title: 'Rosemary Sprouted Almonds',
    subtitle: '8 oz Pouch • Sea Salt & Herbs',
    unit: '8 oz',
    price: 7.99,
    department: 'snacks-beverages',
    stapleCat: 'snacks',
    badges: [{ label: 'Keto Friendly', tone: 'secondary' }],
    rating: 4.6,
    reviewCount: 145,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDjFwGk8xymUlQyl4VddjyX65FiUqrzzNI_iSr3LY8EJZRhL_qL7TOzkDheHW3LJ3HXXFl6Gq0zAJ_T_cXMg25ms4LTgXUG8M93iq5L-zHaW_pmRLR9x8fM2GqqejmRXq4Wi1byzTryJgq4dt0MjLCApUe47Mz4CThPqvlA_U2wcjJKI3ImqXkc0rc-UtrX0jz62CI5iSmLsVk4n05kLYmfT6Dor_6WTtPrm4OFa9eU',
    alt: 'Craft paper pouch of slow roasted organic almonds with rosemary and sea salt',
  },
  {
    _id: 'staple-5',
    producer: 'Echo Creek Farm',
    title: 'Tuscan Dino Kale Bunch',
    subtitle: 'Hydro-cooled crisp bunch',
    unit: '1 bunch',
    price: 2.49,
    department: 'produce',
    stapleCat: 'produce',
    badges: [{ label: 'Harvested 6h ago', tone: 'primary' }],
    rating: 4.5,
    reviewCount: 72,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCf26fKokBoEIWN3Sh6yG_lDeM7Iit9zGGuh6vyjAhQSp5dkiRj1SaBOWvi0SBc0yaXcUS8N0aXY_sZFod81W9rTUk83fPYeoSTydVKW7D-3vsCIPXD5OqM9hfjFY_Zh2L2gHV8DUEHku_VDbVnN7NLi7gPDhZkmcSf-NbS_dPyA4fv2tByAbcu3RPHjoXrQel9lelata2ooGlWMqxnFliehOiFpLwMLfopzDuecpVh9',
    alt: 'Freshly harvested baby Lacinato kale bunch with dark textured leaves',
  },
  {
    _id: 'staple-6',
    producer: 'Verdant Creamery',
    title: 'Cultured Fleur De Sel Butter',
    subtitle: '8 oz Block • Normandy Cultures',
    unit: '8 oz block',
    price: 5.5,
    department: 'dairy-bakery',
    stapleCat: 'dairy',
    badges: [{ label: '85% Butterfat', tone: 'secondary' }],
    rating: 4.8,
    reviewCount: 98,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCLzMdTwgU4OyijbXs95iu8ViCiOzwkQioK_asDg-6GSzKKVWvP-GL_yXMfLDHzQD7PezCXzJ9HmIgtqO5hcPM46A5-fFCAD8aqeS2FiB99MGrOEV0G-TqVamUT1Nkavbg2j12LeGmN8YiAY2qhl6TLjSTRN_dx8B_LHiiu0neFob1eM7-kJwhGg69YeIU178oEn2Q3iSHuPMsnrwbQ-Q183uBG5RNaMVtxxllEu_N',
    alt: 'Traditional terracotta crock with creamy organic cultured French-style butter topped with flake salt crystals',
  },
  {
    _id: 'staple-7',
    producer: 'Acetaia Antica',
    title: 'Aged Modena Balsamic IGP',
    subtitle: '250 ml • Dense & Velvet',
    unit: '250ml',
    price: 14.2,
    department: 'pantry',
    stapleCat: 'pantry',
    badges: [{ label: '12-Year Oak Aged', tone: 'tertiary' }],
    rating: 4.7,
    reviewCount: 56,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDCC-mGR2pGHsXmOsSYlYTm0C1sL7jf0bo726BzpJv8PaGKrOpl3d7Sa-Z4vg7ELc1aAq8US2Q2_AtZr7dotcSmUwWoT4qpFwmUemngoVlFcYrdIck7KA16Bc8XfBht6uQMKR9oy-nIcsehTutyMYwbFY72GECwCbpBBg5Dda5MCpOfKWHQZm6yAA48hAGhvrfMqWP6ZkdZEt_P-Vv5Nx1wDFQo9bQ_OwfwzutYn_0_',
    alt: 'Traditional glass bottle of organic barrel aged modena balsamic vinegar',
  },
  {
    _id: 'staple-8',
    producer: 'Sol Cacao Guild',
    title: 'Wild Chuncho Dark Chocolate',
    subtitle: '70g Bar • Direct Trade Peru',
    unit: '70g bar',
    price: 4.95,
    department: 'snacks-beverages',
    stapleCat: 'snacks',
    badges: [{ label: '82% Single Origin', tone: 'primary' }],
    rating: 4.9,
    reviewCount: 211,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDQiHd6a0L7-JX_f3yJKGEygH3K6haM8NVqvyRj1WfZtuFUABWNemurJX_X9I1t3R2F-H3beWtSMvm4L52Q2egd3mtRLJv3FC976CUxT3labPiFWw5JeDu-n2W6UNfIavU4rpt5d5a-dAdk26vkCqBVyxfJCB3tomWCrvfOYL3AO4fYkJvgAtfJxGYEdrb2mpGq3-9Lwpw4r8Usz35d4PmsjB6ETSUfmRCQ7U6a-eq',
    alt: 'Artisanal dark chocolate bar wrapped in foil breaking apart with sea salt flakes',
  },
  // ── Department Extras ────────────────────────────────────────────────────────
  {
    _id: 'extra-produce-1',
    producer: 'Black Willow Micro-Farm',
    title: 'Heirloom Vine Tomatoes',
    subtitle: 'Columbia County, NY • 1.5 lb',
    unit: '1.5 lb',
    price: 5.4,
    department: 'produce',
    stapleCat: 'produce',
    badges: [{ label: 'Harvested 4h ago', tone: 'primary' }],
    rating: 4.6,
    reviewCount: 44,
    image: HERO_MONTAGE,
    alt: 'Vibrant red heirloom tomatoes on the vine in gentle morning sunlight',
  },
  {
    _id: 'extra-produce-2',
    producer: 'Hudson Orchard Collective',
    title: 'Crisp Gala Apples & Greens Box',
    subtitle: 'Zero synthetic wax • 3 lb box',
    unit: '3 lb box',
    price: 8.9,
    department: 'produce',
    stapleCat: 'produce',
    badges: [{ label: '100% Organic', tone: 'secondary' }],
    rating: 4.5,
    reviewCount: 61,
    image: AISLE_IMGS[0],
    alt: 'Crisp green gala apples, romaine lettuce, and organic bell peppers',
  },
  {
    _id: 'extra-dairy-1',
    producer: 'Red Hook Viennoiserie',
    title: 'Cultured Butter Croissants (4-Pack)',
    subtitle: 'Normandy AOP butter • Baked 5:30 AM',
    unit: '4 pack',
    price: 9.5,
    department: 'dairy-bakery',
    stapleCat: 'dairy',
    badges: [{ label: 'Artisan Bake', tone: 'tertiary' }],
    rating: 4.8,
    reviewCount: 133,
    image: AISLE_IMGS[1],
    alt: 'Golden crisp artisanal croissants and sourdough boules on ceramic plates',
  },
  {
    _id: 'extra-snacks-1',
    producer: 'Catskill Fermentary',
    title: 'Amber Ginger Oak Kombucha',
    subtitle: 'Unpasteurized probiotic • 16 oz',
    unit: '16 oz',
    price: 4.5,
    department: 'snacks-beverages',
    stapleCat: 'snacks',
    badges: [{ label: 'Cold-Pressed', tone: 'secondary' }],
    rating: 4.4,
    reviewCount: 88,
    image: AISLE_IMGS[2],
    alt: 'Artisanal glass bottles of amber kombucha and cold pressed ginger juices',
  },
  {
    _id: 'extra-pantry-1',
    producer: 'Finger Lakes Millers',
    title: 'Heritage Wild Rice & Quinoa Trio',
    subtitle: 'Stoneground & glass-jarred • 24 oz',
    unit: '24 oz',
    price: 9.2,
    department: 'pantry',
    stapleCat: 'pantry',
    badges: [{ label: 'Heirloom Grain', tone: 'primary' }],
    rating: 4.6,
    reviewCount: 39,
    image: AISLE_IMGS[3],
    alt: 'Jars of organic wild black rice, quinoa grains, and heritage wheat flour',
  },
  {
    _id: 'extra-pantry-2',
    producer: 'Saffron & Root Co.',
    title: 'Single-Origin Turmeric & Spice Tin',
    subtitle: 'Freshly ground micro-lot • 4 oz',
    unit: '4 oz',
    price: 7.4,
    department: 'pantry',
    stapleCat: 'pantry',
    badges: [{ label: 'Direct Trade', tone: 'tertiary' }],
    rating: 4.7,
    reviewCount: 52,
    image: AISLE_IMGS[4],
    alt: 'Cold pressed olive oil and terracotta jars of freshly ground turmeric and cinnamon',
  },
  {
    _id: 'extra-meat-1',
    producer: 'Montauk Dayboat Guild',
    title: 'Wild King Salmon & Grass-Fed Cuts',
    subtitle: 'Line-caught & 100% pasture-finished • 1 lb',
    unit: '1 lb',
    price: 18.9,
    department: 'meat-seafood',
    stapleCat: 'meat',
    badges: [{ label: 'Cold-Chain 34°F', tone: 'primary' }],
    rating: 4.8,
    reviewCount: 76,
    image: AISLE_IMGS[5],
    alt: 'Fresh cut salmon fillet on crushed ice with lemon slices and grass-fed strip loin',
  },
  {
    _id: 'extra-care-1',
    producer: 'Apothecary Verdant',
    title: 'Cold-Process Botanical Soap & Serum Set',
    subtitle: 'Wild chamomile & cold-pressed rosehip',
    unit: '2-piece set',
    price: 16.5,
    department: 'personal-care',
    stapleCat: 'care',
    badges: [{ label: 'Zero Synthetic', tone: 'secondary' }],
    rating: 4.6,
    reviewCount: 58,
    image: AISLE_IMGS[6],
    alt: 'Organic botanical cold-process soaps, glass dropper serum bottle, and bamboo toothbrush',
  },
  {
    _id: 'extra-care-2',
    producer: 'Zero-Waste Homestead',
    title: 'Refillable Dish & Beeswax Wrap Kit',
    subtitle: 'Plastic-free kitchen essentials',
    unit: 'Starter Kit',
    price: 14.0,
    department: 'personal-care',
    stapleCat: 'care',
    badges: [{ label: 'Zero-Plastic', tone: 'primary' }],
    rating: 4.5,
    reviewCount: 34,
    image: AISLE_IMGS[7],
    alt: 'Plant based refillable dish soap, natural coconut brushes, and beeswax food wraps',
  },
  {
    _id: 'meal-kit-1',
    producer: 'Michelin Alum Kitchen',
    title: 'Heirloom Chanterelle Risotto Kit',
    subtitle: 'Peeled, trimmed & pre-portioned • 2 Servings',
    unit: '2 Servings',
    price: 23.0,
    originalPrice: 28.0,
    discountBadge: '-18% OFF',
    department: 'pantry',
    stapleCat: 'pantry',
    badges: [{ label: '20-Min Meal Kit', tone: 'tertiary' }],
    rating: 4.8,
    reviewCount: 102,
    image: MEAL_KIT_BANNER,
    alt: 'Chef-curated gourmet meal kit prep ingredients neatly organized in compostable containers',
  },
];

async function seed() {
  try {
    console.log('🌱  Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅  Connected.');

    console.log('🗑   Clearing existing products...');
    await Product.deleteMany({});

    console.log('📦  Inserting products...');
    const inserted = await Product.insertMany(products);
    console.log(`✅  Seeded ${inserted.length} products successfully!\n`);

    // Print summary
    const counts = {};
    inserted.forEach((p) => {
      counts[p.department] = (counts[p.department] || 0) + 1;
    });
    console.log('Department breakdown:');
    Object.entries(counts).forEach(([dept, count]) =>
      console.log(`   ${dept.padEnd(20)} ${count} products`)
    );
  } catch (err) {
    console.error('❌  Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌  Disconnected. Done.');
  }
}

seed();
