/* Rehave product page content (product.html?p=<slug>). One entry per product id in shop.js.
   TODO client: every text here is placeholder copy written from the labels. Replace with the real claims,
   directions and reviews. gallery: put the real photos here (any number); empty = built from what we have. */
window.REHAVE_PDP = (function () {
  const HOW_LEAVE = [['Apply', 'On damp, towel-dried hair, a hazelnut amount from mid-lengths to ends.'], ['Work it in', 'Rake through with your fingers or a wide-tooth comb.'], ['Style', 'Leave in. Air dry or diffuse. No rinse needed.']];
  const HOW_MASK = [['Wash', 'Shampoo as usual and squeeze out the water.'], ['Apply', 'A generous layer from mid-lengths to ends. Comb through.'], ['Wait & rinse', 'Leave on 10 to 15 minutes, then rinse with cool water.']];
  const HOW_WASH = [['Wet', 'Soak hair and scalp with warm water.'], ['Lather', 'Massage a coin-size amount into the scalp for one minute.'], ['Rinse', 'Rinse well. Follow with conditioner.']];
  const HOW_COND = [['Squeeze', 'After shampoo, squeeze out the extra water.'], ['Apply', 'Mid-lengths to ends only, then detangle with a comb.'], ['Rinse', 'Leave 2 minutes and rinse with cool water.']];
  const HOW_LOTION = [['Part', 'Part dry or damp hair into sections.'], ['Drop', 'A few drops straight onto the scalp along each part.'], ['Massage', 'Massage 2 minutes with your fingertips. Do not rinse.']];
  const D = {
    cream: {
      hook: 'Soft, defined curls that stay frizz-free all day.',
      problem: ['Frizz, dryness and curls that lose their shape by noon?', 'Dry hair drinks in humidity and puffs up. This whipped cream seals moisture in with avocado oil and shea butter, so curls stay soft and defined without a heavy, greasy feel.'],
      how: HOW_LEAVE, results: [['Day 1', 'Softer, smoother hair from the first use'], ['Week 2', 'Less frizz and more defined curls'], ['Week 4', 'Hair feels stronger, with visible shine']],
      best: 'Curly, wavy and frizzy hair',
      faq: [['Will it weigh my hair down?', 'No. It is whipped and light. Start with a small amount on fine hair.'], ['Can I use it every day?', 'Yes. Refresh with a little cream on dry days.'], ['Is it safe on colored hair?', 'Yes. It has no sulfates, silicones or parabens.']],
    },
    leavein: {
      hook: 'Light detangling and shine, no rinse.',
      problem: ['Knots, breakage and dull ends after every wash?', 'A light leave-in with keratin, sweet almond oil and wheat protein. It slips through knots, smooths the cuticle and protects ends until your next wash.'],
      how: HOW_LEAVE, results: [['Day 1', 'Comb glides through, fewer knots'], ['Week 2', 'Less breakage on the brush'], ['Week 4', 'Smoother ends with a soft shine']],
      best: 'All hair types, especially fine or tangly hair',
      faq: [['Can I layer it under the cream?', 'Yes. Leave-in first, then the Hair Cream for extra softness.'], ['Does it protect from heat?', 'It helps smooth the hair, but use a heat protector for hot tools.'], ['Is it greasy?', 'No. It is a light lotion that absorbs fast.']],
    },
    mask: {
      hook: 'A weekly reset for dry, tired ends.',
      problem: ['Brittle ends that snap and feel like straw?', 'A rich keratin mask with shea butter and argan oil. It fills weak spots along the strand, so hair feels stronger, softer and shinier after one treatment.'],
      how: HOW_MASK, results: [['Day 1', 'Instant softness and slip'], ['Week 2', 'Ends feel stronger, less snapping'], ['Week 4', 'Healthier-looking hair with real shine']],
      best: 'Dry, damaged, colored or heat-styled hair',
      faq: [['How often should I use it?', 'Once or twice a week, in place of your conditioner.'], ['Can I leave it on longer?', 'Yes. Up to 30 minutes under a warm towel for a deeper treatment.'], ['Is it OK for curly hair?', 'Yes. Curly hair loves it.']],
    },
    lotion: {
      hook: 'Wake up the roots and calm hair fall.',
      problem: ['More hair on the brush than you would like?', 'A light scalp lotion with caffeine and saw palmetto. It massages in, wakes up the roots and helps calm shedding, with zero alcohol so the scalp never stings or dries out.'],
      how: HOW_LOTION, results: [['Week 1', 'A fresh, cared-for scalp'], ['Week 4', 'Less hair on the brush'], ['Week 12', 'Fuller-looking roots']],
      best: 'Thinning, shedding or weak hair',
      faq: [['Do I rinse it out?', 'No. It is a leave-on scalp lotion.'], ['How long until I see results?', 'Use it 3 times a week. Most people notice less shedding after about a month.'], ['Will it make my hair greasy?', 'No. It is water-light and absorbs into the scalp.']],
    },
    dandruff: {
      hook: 'Fights flakes and leaves the scalp cool and fresh.',
      problem: ['Flakes on your shoulders and an itchy scalp?', 'A sulfate-free shampoo with tea tree oil to fight dandruff and peppermint oil for a fresh, cool scalp. Gentle enough to use often.'],
      how: HOW_WASH, results: [['Day 1', 'Instantly fresh, cool scalp'], ['Week 2', 'Fewer flakes, less itching'], ['Week 4', 'A calm, clear scalp']],
      best: 'Flaky, itchy or oily scalps',
      faq: [['Can I use it every day?', 'Yes. It is sulfate free and gentle.'], ['Does the tingle mean it is working?', 'The cool feeling is the peppermint oil. It is normal and fades after rinsing.'], ['Is it safe for colored hair?', 'Yes.']],
    },
    shampoo: {
      hook: 'A gentle, sulfate-free clean for fuller-looking hair.',
      problem: ['Shampoo that strips your hair and leaves it flat?', 'A sulfate and silicone free shampoo with keratin and biotin. It cleans the scalp gently and leaves hair full, soft and never squeaky.'],
      how: HOW_WASH, results: [['Day 1', 'Clean, soft hair with body'], ['Week 2', 'A calmer scalp, less oil'], ['Week 4', 'Fuller-looking, healthier hair']],
      best: 'All hair types',
      faq: [['Does it lather?', 'Yes, a soft lather. No sulfates does not mean no foam.'], ['Is it OK for daily use?', 'Yes.'], ['Can kids use it?', 'For kids we recommend the gentler Candy Hair Shampoo.']],
    },
    conditioner: {
      hook: 'Detangles and seals in moisture.',
      problem: ['Tangles and dry ends after washing?', 'A silicone-free conditioner with keratin and argan oil. It detangles in seconds and seals moisture into the ends.'],
      how: HOW_COND, results: [['Day 1', 'Easy detangling, soft ends'], ['Week 2', 'Less breakage when combing'], ['Week 4', 'Smoother, shinier lengths']],
      best: 'All hair types',
      faq: [['Should I put it on my scalp?', 'No. Mid-lengths to ends only.'], ['Can I use it as a leave-in?', 'Use the Leave-in Conditioner for that. This one is made to rinse.']],
    },
    'candy-shampoo': {
      hook: 'Gentle, low-protein clean for curly and kids\' hair.',
      problem: ['Wash day tears and dry, tangled curls?', 'A mild, sulfate-free shampoo with argan oil and honey. It cleans without stripping, so curls stay soft and bouncy.'],
      how: HOW_WASH, results: [['Day 1', 'Soft, clean curls, no tangles'], ['Week 2', 'Curls hold their shape better'], ['Week 4', 'Happy, bouncy, healthy curls']],
      best: 'Curly hair and kids from 3 years',
      faq: [['Is it tear free?', 'It is gentle, but keep it away from the eyes and rinse with water if needed.'], ['Can adults use it?', 'Yes. It works on any curly hair.']],
    },
    'candy-conditioner': {
      hook: 'Melts tangles away in seconds.',
      problem: ['Brushing curls is a fight every morning?', 'A creamy conditioner with argan oil and shea butter that melts knots away and keeps curls soft.'],
      how: HOW_COND, results: [['Day 1', 'Easy, painless detangling'], ['Week 2', 'Less frizz between washes'], ['Week 4', 'Soft, defined curls']],
      best: 'Curly hair and kids from 3 years',
      faq: [['How much should I use?', 'A walnut-size amount for shoulder-length hair.'], ['Can I leave a little in?', 'Yes, on very dry curls you can leave a small amount in.']],
    },
    'candy-cream': {
      hook: 'Everyday moisture for soft, defined curls.',
      problem: ['Curls that dry out and frizz by midday?', 'A light daily cream with shea butter and argan oil. It defines curls and keeps them soft all day, without crunch.'],
      how: HOW_LEAVE, results: [['Day 1', 'Soft, defined curls'], ['Week 2', 'Less frizz, more bounce'], ['Week 4', 'Curls feel healthy and hydrated']],
      best: 'Curly and kids\' hair',
      faq: [['Can I use it on dry hair?', 'Yes. A small amount refreshes curls on day two.'], ['Will it make curls crunchy?', 'No. It has no hold, just soft definition.']],
    },
    'candy-mask': {
      hook: 'A weekly deep treat for thirsty curls.',
      problem: ['Curls that feel rough and look dull?', 'A rich weekly mask with shea butter, argan oil and honey. It brings back moisture, softness and shine.'],
      how: HOW_MASK, results: [['Day 1', 'Super soft curls'], ['Week 2', 'More shine and bounce'], ['Week 4', 'Stronger, healthier curls']],
      best: 'Dry curly hair and kids\' hair',
      faq: [['How often?', 'Once a week, after the Candy Shampoo.'], ['Can I use it instead of conditioner?', 'Yes, on mask day.']],
    },
  };
  const SET = (items, hook, best) => ({
    hook, best,
    problem: ['Not sure which products work together?', 'This set puts a full routine in one box, so every step is matched and you save compared with buying each one.'],
    how: null, // sets: the steps are the items (built in pdp.js)
    results: [['Day 1', 'Soft, clean, cared-for hair'], ['Week 2', 'Every step working together'], ['Week 4', 'The full results of the routine']],
    faq: [['Can I choose the sizes?', 'Sets come in the regular sizes. Buy extra sizes separately.'], ['Is the gift included?', 'Yes, a free gift is added to every set while stock lasts.'], ['Can I return one item?', 'Sets are returned as a whole within 14 days, unopened.']],
  });
  D.duo = SET(['cream', 'mask'], 'Softness and strength, together for less.', 'Dry, frizzy or damaged hair');
  D.wash = SET(['shampoo', 'lotion', 'conditioner'], 'Your full wash day in one box.', 'Anyone who wants a complete wash routine');
  D.set = SET([], 'All five pieces. The complete Rehave ritual.', 'The full routine, or a gift');
  D.candy = SET([], 'Wash, moisturize, deep treat. Made for curls.', 'Curly hair and kids from 3 years');

  /* sample reviews (TODO client: replace with real ones). Picked per product in pdp.js */
  const REVIEWS = [
    ['Mariam A.', 5, 'My hair has never felt this soft', 'I was skeptical, but after the first week my hair is softer and much easier to style. The smell is lovely too.'],
    ['Nour H.', 5, 'Worth every pound', 'I have tried many products for my curls and this is the first one I bought again. Light, not greasy, lasts all day.'],
    ['Salma K.', 4, 'Really good, small jar', 'Great results and less frizz. I just wish it came in a bigger size because I use a lot.'],
    ['Yasmin E.', 5, 'Fast delivery and great quality', 'Arrived in two days, well packed. My daughter loves it and asks for it after every bath.'],
    ['Habiba M.', 5, 'Less hair fall', 'I use it three times a week and I see much less hair in the shower. Very happy.'],
    ['Reem S.', 4, 'Lovely, needs time', 'You need to be consistent. After a month I can see the difference.'],
    ['Farida T.', 5, 'Smells amazing', 'The scent stays on my hair all day and my friends keep asking what I use.'],
    ['Dina F.', 3, 'Good but not for me', 'It works, but my fine hair needs a very small amount or it feels heavy.'],
    ['Lina R.', 5, 'Part of my routine now', 'I use the whole routine and my hair is shinier than ever. Highly recommend the set.'],
    ['Aya G.', 5, 'Gentle on my scalp', 'No itching, no dryness. Finally a product that suits my sensitive scalp.'],
  ];
  return { D, REVIEWS };
})();
