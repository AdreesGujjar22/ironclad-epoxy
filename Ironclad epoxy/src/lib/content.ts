// SEO copy for service pages, area pages and neighbourhood pages.
// Placeholders: {c} = city, {n1}/{n2} = first two neighbourhoods of that city.

export type Faq = { q: string; a: string };

export type ServiceCopy = {
  /** Meta description base (Surrey). */
  meta: string;
  lead: string;
  detail: string;
  faqs: [Faq, Faq, Faq];
};

export const serviceCopy: Record<string, ServiceCopy> = {
  "epoxy-floor-coatings": {
    meta: "Epoxy floor coatings in {c}, BC that stop dust and stains on concrete. Free estimates from Ironclad Epoxy, open 24 hours.",
    lead: "Bare concrete in {c} dusts, stains and soaks up spills. Our epoxy floor coatings bond to the slab and turn it into a hard, easy-to-clean surface.",
    detail: "We grind the concrete with dust extraction, repair cracks and pits, then roll on primer, coloured epoxy and a protective topcoat. The result resists oil, tire marks and everyday wear.",
    faqs: [
      { q: "How is an epoxy coating different from floor paint?", a: "Epoxy is a two-part resin that cures into a thick, hard film bonded to the slab. Paint is a thin layer that tends to peel under tires and wear." },
      { q: "Does old sealer need to come off?", a: "Yes. Epoxy needs clean, open concrete to bond, so we grind away old sealers, paint and residue first." },
      { q: "Will a coating change the floor height?", a: "Only slightly. We check door thresholds and garage-door seals before we start." },
    ],
  },
  "epoxy-flooring": {
    meta: "Seamless epoxy flooring in {c}, BC for homes and businesses. One crew from slab inspection to finish. Call Ironclad Epoxy any hour.",
    lead: "Seamless epoxy flooring gives {c} homes and businesses one continuous surface with no grout lines to scrub.",
    detail: "We inspect moisture, levelness and old finishes, then propose a layered system that fits your budget and routine. One crew handles the job from prep to the final walkthrough.",
    faqs: [
      { q: "How is epoxy flooring priced?", a: "Area, slab condition and finish all shape the quote, which we put in writing after a free on-site visit." },
      { q: "Can a damp slab be coated?", a: "We test moisture first. If readings are high, we add a vapour-blocking primer or advise against coating." },
      { q: "Do you remove old tile?", a: "Tell us what covers the slab and we will include removal in the quote if it is needed." },
    ],
  },
  "commercial-epoxy-flooring": {
    meta: "Commercial epoxy flooring in {c}, BC for shops, clinics and offices. Phased installs around your hours. Free estimates, Ironclad Epoxy.",
    lead: "Commercial epoxy flooring helps {c} shops, clinics and offices make a clean first impression while standing up to carts and foot traffic.",
    detail: "We phase the work by zone and book evening or weekend shifts where possible, so your doors stay open. Sheen and traction are matched to each part of the building.",
    faqs: [
      { q: "Can we stay open during installation?", a: "Usually yes. We phase the work by zone and can schedule after-hours shifts." },
      { q: "Can you match our brand colours?", a: "We offer close shade options and show samples for your approval before work starts." },
      { q: "How should staff clean the floor?", a: "A pH-neutral cleaner and a microfibre mop keep the finish clear and bright." },
    ],
  },
  "residential-epoxy-flooring": {
    meta: "Residential epoxy flooring in {c}, BC for basements, laundry rooms and gyms. Tidy, low-dust installs. Free estimates, Ironclad Epoxy.",
    lead: "Residential epoxy flooring gives {c} families a basement, laundry room or home gym that wipes clean in minutes.",
    detail: "We mask doorways, vacuum dust at the source and plan ventilation around kids and pets. Low-odour options are available for finished living spaces.",
    faqs: [
      { q: "Can we stay home while you work?", a: "Often yes. We explain which rooms to avoid and for how long." },
      { q: "Is epoxy cold underfoot?", a: "It feels much like sealed concrete, so area rugs or slippers help in winter." },
      { q: "Are pets a concern?", a: "Keep pets off the floor until it has fully hardened. We tell you when that is." },
    ],
  },
  "garage-epoxy-flooring": {
    meta: "Garage epoxy flooring in {c}, BC. We grind, patch and coat slabs against slush and oil. Open 24 hours. Book a free estimate.",
    lead: "Looking for garage epoxy flooring near {n1}? We rescue pitted, dusty slabs across {c} and turn them into wipe-clean floors.",
    detail: "We repair cracks and pockmarks first, then apply primer, a coloured base and a protective topcoat matched to how you park and work. Winter slush and oil spots wipe away.",
    faqs: [
      { q: "Do I need to empty the garage?", a: "Please clear vehicles and belongings so every edge gets prepared." },
      { q: "Can salt-damaged concrete be coated?", a: "Usually, once weak surface material is ground off and repaired." },
      { q: "Will the floor be slippery when wet?", a: "We can add fine anti-slip grit to improve footing." },
    ],
  },
  "industrial-epoxy-flooring": {
    meta: "Industrial epoxy flooring in {c}, BC for fabrication shops and plants. High-build systems, phased installs. Call Ironclad Epoxy.",
    lead: "Industrial epoxy flooring in {c} is built for machinery, pallet jacks and solvent splashes.",
    detail: "We map load points and chemical exposure, then specify a high-build system with the right thickness and traction. Aisle striping and safety zones can be added.",
    faqs: [
      { q: "Which chemicals can the floor take?", a: "Share your list and we will check it against product data sheets before recommending a system." },
      { q: "Can safety lines be painted?", a: "Yes. Walkways, forklift lanes and hazard zones can be marked in the same visit." },
      { q: "Does production have to stop?", a: "Only in the zone being treated. We phase the work around your shifts." },
    ],
  },
  "metallic-epoxy-flooring": {
    meta: "Metallic epoxy flooring in {c}, BC with swirling pearl pigments and a glossy finish for basements and showrooms. Ironclad Epoxy quotes.",
    lead: "Metallic epoxy flooring turns a plain {c} basement, salon or showroom into a glossy, liquid-looking centrepiece.",
    detail: "Pearlescent pigments are mixed into clear resin and worked by hand to create ripples and depth. A protective topcoat locks in the shine.",
    faqs: [
      { q: "Will my floor match the photos?", a: "Every pour is unique, so expect a similar mood rather than an exact copy." },
      { q: "Does a glossy finish show scratches?", a: "It can. Felt pads under furniture and a satin topcoat reduce marks." },
      { q: "Can metallic epoxy go outdoors?", a: "No. It is designed for interior spaces." },
    ],
  },
  "flake-epoxy-flooring": {
    meta: "Flake epoxy flooring in {c}, BC: speckled, textured and easy to mop. Custom chip blends for garages and shops. Ironclad Epoxy quotes.",
    lead: "A flake epoxy floor gives {c} workshops, mudrooms and hobby spaces a lively, speckled look that hides everyday grit.",
    detail: "Vinyl chips are broadcast into wet resin until the density you want is reached. After the loose flakes are scraped away, a clear topcoat locks in a light texture.",
    faqs: [
      { q: "Should I choose full or partial flake broadcast?", a: "Full coverage hides the most and feels more textured. Partial shows your base colour and costs less." },
      { q: "Is the texture hard to sweep?", a: "No. The clear topcoat leaves a light profile that a dust mop glides over." },
      { q: "Do the flakes fade?", a: "The chips are pigmented all the way through, and a stable topcoat helps protect their tone." },
    ],
  },
  "quartz-epoxy-flooring": {
    meta: "Quartz epoxy flooring in {c}, BC for washrooms, change rooms and labs. Slip-resistant, mineral-tough surfaces. Free Ironclad Epoxy quote.",
    lead: "Quartz epoxy flooring gives {c} washrooms, change rooms and labs a durable, grippy surface.",
    detail: "Coloured quartz sand is broadcast into wet resin, then sealed in for a dense wear layer. The grain size and topcoat decide how rough the finished floor feels.",
    faqs: [
      { q: "Is quartz rougher than flake?", a: "Usually, and the topcoat sets how much grip you feel." },
      { q: "Can it be used in showers?", a: "Wet areas need compatible drainage and waterproofing, which we assess before quoting." },
      { q: "How do I clean it?", a: "Use a deck brush or soft scrub pad with a mild detergent." },
    ],
  },
  "stone-epoxy-flooring": {
    meta: "Stone epoxy flooring in {c}, BC: natural pebble finishes for patios, steps and porches. Free estimates from Ironclad Epoxy.",
    lead: "Stone epoxy flooring dresses up tired {c} patios, walkways and entry steps with natural pebbles.",
    detail: "Washed stones are mixed with a clear binder and trowelled over a sound base. The mix and slope decide how well water drains through.",
    faqs: [
      { q: "Can pebbles cover a cracked patio?", a: "Cracks have to be repaired and stabilised first, or they can show through the new surface." },
      { q: "Does water drain through the surface?", a: "That depends on the binder mix and the slope of the slab, which we plan with you." },
      { q: "Is it comfortable barefoot?", a: "Rounded pebbles feel smoother than angular grit." },
    ],
  },
  "polyaspartic-floor-coatings": {
    meta: "Polyaspartic floor coatings in {c}, BC: fast-curing, UV-stable flake garage floors in many colours. Rated 5.0 on Google. Ironclad Epoxy.",
    lead: "Want your garage back sooner? Our polyaspartic floor coatings in {c} cure quickly and resist yellowing where sunlight pours in.",
    detail: "We grind the concrete, broadcast decorative flakes, then lock them under a clear polyaspartic topcoat. The finish shrugs off road salt, oil and warm tires.",
    faqs: [
      { q: "Is polyaspartic better than epoxy?", a: "It cures faster and stays clearer in sunlight, while epoxy builds thicker at a lower cost. We often combine the two." },
      { q: "When can I use the garage again?", a: "Timing depends on temperature and the system. We confirm your return date before we leave." },
      { q: "Can I choose my own flake colours?", a: "Yes. We bring physical chip samples to the estimate." },
    ],
  },
  "polyurethane-floor-coatings": {
    meta: "Polyurethane floor coatings in {c}, BC for scratch and UV resistance over epoxy or concrete. Matte to gloss. Ironclad Epoxy estimates.",
    lead: "Polyurethane floor coatings add a tough, clear wear layer that helps {c} floors resist scuffs and sun-driven yellowing.",
    detail: "It is usually rolled over an epoxy base to add flexibility and your chosen sheen, from matte to gloss.",
    faqs: [
      { q: "Can it go straight onto bare concrete?", a: "A primer or epoxy base is normally required for a proper bond." },
      { q: "Does it replace epoxy?", a: "No. It complements epoxy as the topmost protective layer." },
      { q: "Can an old coating be refreshed?", a: "Often yes, after sanding and an adhesion check." },
    ],
  },
  "commercial-floor-coatings": {
    meta: "Commercial floor coatings in {c}, BC for offices, depots and service bays. Zoned plans, itemised quotes. Call Ironclad Epoxy any hour.",
    lead: "Commercial floor coatings keep {c} offices, depots and service bays presentable and easy to maintain.",
    detail: "We match each zone to its wear, from quiet corridors to loading doors, and itemise the quote so property managers can compare scopes.",
    faqs: [
      { q: "Can one site use different coating systems?", a: "Yes. Each area can be specified separately for its traffic and chemicals." },
      { q: "Do you quote for tenants?", a: "Yes, though landlord approval may be needed." },
      { q: "Can the work be staged?", a: "We can split it into phases around your operations." },
    ],
  },
  "restaurant-floor-coatings": {
    meta: "Restaurant epoxy flooring in {c}, BC for cafés, pubs and bistros. Spill-friendly, mood-matched colours. Free Ironclad Epoxy estimate.",
    lead: "Restaurant epoxy flooring helps {c} cafés, pubs and bistros handle chair drag, spills and constant foot traffic.",
    detail: "Decor, lighting and traffic lanes guide the colour and texture we suggest. Bar zones and entrances can get extra traction.",
    faqs: [
      { q: "Will chairs scratch the floor?", a: "Felt or plastic glides under chair legs greatly reduce wear." },
      { q: "Can you work on our closed day?", a: "We can plan around it, subject to cure times." },
      { q: "Are dark colours practical?", a: "Mid-tones tend to hide crumbs and footprints better." },
    ],
  },
  "commercial-kitchen-floor-coatings": {
    meta: "Commercial kitchen flooring in {c}, BC: grease-resistant, coved and textured for hot, wet prep areas. Free Ironclad Epoxy estimates.",
    lead: "Commercial kitchen flooring in {c} has to cope with heat, grease and constant washdowns.",
    detail: "Drains, thermal shock and cleaning habits decide whether a heat-tolerant system such as urethane cement is needed. Coved edges remove hard-to-clean corners.",
    faqs: [
      { q: "Will boiling water damage it?", a: "Standard epoxy can fail under thermal shock, so we specify a heat-tolerant system for hot-wash areas." },
      { q: "Is there a seam where the floor meets the wall?", a: "Coving creates a rounded, sealed transition." },
      { q: "When can equipment go back?", a: "We confirm after checking cure conditions on site." },
    ],
  },
  "food-safe-floor-coatings": {
    meta: "Food-safe floor coatings in {c}, BC for bakeries, breweries and packing rooms. Seamless, sanitizer-resistant. Call Ironclad Epoxy.",
    lead: "Food-safe floor coatings give {c} bakeries, breweries and packers fewer joints where residue can hide.",
    detail: "We review product data against your sanitation chemicals and inspector requirements before recommending a system.",
    faqs: [
      { q: "Is the coating certified food safe?", a: "Approval depends on the product and the site, so ask us for data sheets and we will share them." },
      { q: "Can it resist acids?", a: "Selected systems can, though concentration and contact time matter." },
      { q: "Can you fix ponding water?", a: "We assess the slope and discuss patching or sloping options." },
    ],
  },
  "warehouse-floor-coatings": {
    meta: "Warehouse floor coatings in {c}, BC for forklift aisles and loading areas. Dust control, joint repair, striping. Ironclad Epoxy.",
    lead: "Warehouse floor coatings cut concrete dust around racking and stock in {c} and stand up to forklift traffic.",
    detail: "Joint edges get special attention because hard wheels punish them first. Aisle lines and bay numbers can be added.",
    faqs: [
      { q: "Can forklifts drive on the coated floor?", a: "Yes, once the system has fully cured and was specified for that load." },
      { q: "Does racking have to move?", a: "We can coat open aisles around fixed racks." },
      { q: "Does a glossy floor cause glare?", a: "A satin finish softens reflections." },
    ],
  },
  "parkade-floor-coatings": {
    meta: "Parkade floor coatings in {c}, BC for strata and commercial parking decks. Salt protection, ramp traction, phased closures. Ironclad Epoxy.",
    lead: "Parkade floor coatings shield {c} underground and covered stalls from road salt and chloride-laden meltwater.",
    detail: "Suspended slabs need a condition review and sometimes an engineer's specification before any coating goes down.",
    faqs: [
      { q: "Is an engineer required?", a: "Structural concerns or leaking decks may need an engineer's review before coating." },
      { q: "Where do residents park during the work?", a: "We phase closures and share a written schedule." },
      { q: "Can stall numbers be repainted?", a: "Yes. Stalls, arrows and numbers can be included." },
    ],
  },
  "marble-floor-installation": {
    meta: "Marble floor installation in {c}, BC for foyers, ensuites and living rooms. Flat substrates and fine grout lines. Ironclad Epoxy.",
    lead: "Marble floor installation brings {c} entrances, ensuites and living areas timeless veining and a refined glow.",
    detail: "Substrate flatness, layout lines and vein direction are settled before any mortar is spread. Dry layouts let you approve the pattern.",
    faqs: [
      { q: "Does marble stain?", a: "It is porous, so it should be sealed and spills blotted quickly." },
      { q: "Can lemon juice or vinegar damage it?", a: "Yes. Acids dull polished marble." },
      { q: "Who supplies the tile?", a: "We discuss sourcing and selection during your visit." },
    ],
  },
  "floor-installation": {
    meta: "Flooring installation in {c}, BC for renovations and additions. Subfloor checks, clean transitions, tidy finishing. Free Ironclad Epoxy quote.",
    lead: "Flooring installation in {c} starts with a level, dry base under whatever material you choose.",
    detail: "Room use, moisture and doorway transitions shape the material we recommend. We clear debris at the end of each day.",
    faqs: [
      { q: "Which materials do you install?", a: "Tell us your preference and we will confirm availability and suitability." },
      { q: "Is old flooring removed?", a: "Yes, removal can be included in your quote." },
      { q: "Should we move furniture first?", a: "Clear rooms speed up the work and protect your belongings." },
    ],
  },
  "flooring-repair": {
    meta: "Concrete floor repair in {c}, BC: crack filling, spall rebuilding and trip-edge grinding before coating. Free Ironclad Epoxy estimates.",
    lead: "Concrete floor repair in {c} stops small cracks and crumbling edges from becoming bigger headaches.",
    detail: "We trace the cause, remove loose material, inject or trowel suitable filler and grind the patch level.",
    faqs: [
      { q: "Will cracks come back?", a: "Moving cracks can reappear, and we explain that risk honestly before we start." },
      { q: "Can you repair without coating?", a: "Yes. Patching can be booked on its own." },
      { q: "Do patches blend in?", a: "Bare repairs stay visible until a finish covers them." },
    ],
  },
  "flooring-maintenance": {
    meta: "Epoxy floor maintenance in {c}, BC: deep cleaning, inspections, touch-ups and recoat advice. Ironclad Epoxy is open 24 hours for calls.",
    lead: "Epoxy floor maintenance keeps {c} coatings looking fresh between major projects.",
    detail: "We look for dull lanes, chips and lifting before damage reaches the concrete, then clean, touch up and advise on recoat timing.",
    faqs: [
      { q: "How often should a floor be recoated?", a: "Wear decides, so inspect it yearly and recoat when dull lanes appear." },
      { q: "Can you maintain another contractor's coating?", a: "Yes, once we identify the finish." },
      { q: "What cleaners should I avoid?", a: "Skip citrus cleaners and abrasive powders." },
    ],
  },
  "flooring-replacement": {
    meta: "Floor replacement in {c}, BC: careful removal, base correction and a new finish. Haul-away available. Free Ironclad Epoxy estimates.",
    lead: "Floor replacement in {c} gives rooms a clean restart when old coverings have worn out or failed.",
    detail: "We strip the old material, deal with hidden moisture or adhesive, correct the base and install an updated finish.",
    faqs: [
      { q: "Is replacement always necessary?", a: "No. Repair or recoating is sometimes enough, and we will say so." },
      { q: "What about asbestos in old floors?", a: "Suspect older materials must be tested before they are disturbed." },
      { q: "How long does replacement take?", a: "Size and base condition set the schedule, which we confirm in your quote." },
    ],
  },
  "epoxy-floor-installation": {
    meta: "Epoxy floor installation in {c}, BC explained step by step: grind, patch, prime, coat and seal. Free estimates, Ironclad Epoxy.",
    lead: "Wondering how epoxy floor installation works? In {c} our process runs grind, patch, prime, build and seal.",
    detail: "Temperature and dew point are monitored because both affect bonding and curing. You receive updates after each stage.",
    faqs: [
      { q: "What happens on day one?", a: "Usually diamond grinding and crack patching." },
      { q: "Can humidity cause problems?", a: "Yes. High humidity can cloud or delay the cure, so we check conditions throughout." },
      { q: "Do you explain aftercare?", a: "Yes, at handover." },
    ],
  },
  "epoxy-coating-contractor": {
    meta: "Epoxy coating contractor in {c}, BC. Ironclad Epoxy is rated 5.0 on Google (1 review) and open 24 hours. Call +1 778-685-1032.",
    lead: "Choosing an epoxy coating contractor in {c}? Ironclad Epoxy answers the phone around the clock and gives clear, competitive quotes.",
    detail: "Our Google reviewer praised the price and colour selection on a polyaspartic flake garage. Call any time to discuss your project.",
    faqs: [
      { q: "What should I compare between quotes?", a: "Check the preparation method, number of layers and repair allowances." },
      { q: "How do I book a visit?", a: "Call or WhatsApp +1 778-685-1032, or send the quote form." },
      { q: "Which areas do you cover?", a: "Langley and surrounding Lower Mainland and Fraser Valley communities." },
    ],
  },
};

export type AreaCopy = {
  intro: string;
  local: string;
  secondary: string;
  faqs: [Faq, Faq, Faq];
};

export const areaCopy: Record<string, AreaCopy> = {
  "langley": {
    intro: "Ironclad Epoxy is based right here in Langley, BC, and our phone line never closes. From garage floors in Willoughby to shop slabs in Aldergrove, we grind, repair and coat concrete so it resists oil, salt and daily wear.",
    local: "Willoughby townhomes, Brookswood acreages and Aldergrove farm shops each need different slab preparation",
    secondary: "Langley garage floor coatings, Langley flooring contractor",
    faqs: [
      { q: "Where in Langley do you work?", a: "We cover all of Langley, including Willoughby, Walnut Grove, Brookswood, Murrayville, Fort Langley, Aldergrove and Langley City." },
      { q: "How quickly can you visit a Langley property?", a: "Call or message any hour. We book a free on-site estimate and confirm a visit time that suits you." },
      { q: "What affects the quote for a Langley floor?", a: "Floor area, slab condition, the system you choose and any repairs. You receive the quote in writing after we inspect the concrete." },
    ],
  },
  "surrey": {
    intro: "Surrey is big, and its floors are just as varied. Ironclad Epoxy travels from Langley to coat garages in Fraser Heights, basements in Guildford and business units in Campbell Heights.",
    local: "Townhouse garages and Campbell Heights business units wear in very different ways",
    secondary: "Surrey garage floor coatings, Surrey flooring contractor",
    faqs: [
      { q: "Do you travel to Surrey?", a: "Yes. Send your Surrey address and we will confirm a visit time for a free estimate." },
      { q: "Which Surrey neighbourhoods do you cover?", a: "Newton, Guildford, Fleetwood, Cloverdale, South Surrey, Whalley, Panorama Ridge, Campbell Heights, Port Kells and Fraser Heights." },
      { q: "Do townhouse garages need a special system?", a: "Often a fast-curing polyaspartic or flake system works well, since shared strata rules and tight timelines are common." },
    ],
  },
  "vancouver": {
    intro: "Older Vancouver homes and compact commercial spaces ask for careful flooring work. Ironclad Epoxy coats basements, laneway garages, studios and shop floors across the city, with extra attention to moisture.",
    local: "Character homes often hide damp or patched foundations",
    secondary: "Vancouver garage floor coatings, Vancouver flooring contractor",
    faqs: [
      { q: "Do you work in Vancouver basements?", a: "Yes. We test moisture first and recommend a vapour-blocking primer or another approach if the slab is damp." },
      { q: "Can you work in condos and strata buildings?", a: "Often yes. Share your building's rules and loading access and we will plan around them." },
      { q: "Which Vancouver areas do you cover?", a: "Downtown, Kitsilano, Mount Pleasant, Kerrisdale, East and South Vancouver, Marpole and Hastings-Sunrise." },
    ],
  },
  "burnaby": {
    intro: "Burnaby mixes steep residential streets with busy business parks. Ironclad Epoxy coats garages on Capitol Hill, basements near Deer Lake and warehouse floors in Big Bend.",
    local: "Sloped driveways can push runoff toward the garage threshold",
    secondary: "Burnaby garage floor coatings, Burnaby flooring contractor",
    faqs: [
      { q: "Do you serve Burnaby hillside homes?", a: "Yes. We plan traction and drainage for sloped driveways and garages." },
      { q: "Can you coat a strata parkade in Burnaby?", a: "We phase closures and share a written schedule. Structural concerns may need an engineer's review first." },
      { q: "Which Burnaby neighbourhoods do you cover?", a: "Brentwood, Metrotown, Edmonds, Burnaby Heights, Big Bend, Lougheed, Capitol Hill and Deer Lake." },
    ],
  },
  "richmond": {
    intro: "Richmond sits low and damp, so slab moisture matters more here than almost anywhere. Ironclad Epoxy tests concrete before coating garages in Hamilton, shops in Steveston and warehouses in Bridgeport.",
    local: "A high water table makes moisture testing worthwhile before any coating",
    secondary: "Richmond garage floor coatings, Richmond flooring contractor",
    faqs: [
      { q: "Is moisture a problem for Richmond floors?", a: "It can be. We test every slab and add a vapour-blocking primer when readings call for it." },
      { q: "Do you coat warehouses in Richmond?", a: "Yes. Aisle coatings, joint repair and striping can be phased around shipping." },
      { q: "Which Richmond neighbourhoods do you cover?", a: "Steveston, Brighouse, Bridgeport, Hamilton, Terra Nova, Ironwood, East Cambie and Riverport." },
    ],
  },
  "coquitlam": {
    intro: "Coquitlam homes on Burke Mountain and Westwood Plateau deal with steep driveways, wet weather and lots of tracked-in grit. Ironclad Epoxy coats garages and basements so they clean up fast.",
    local: "Wet hillside driveways bring grit and water indoors",
    secondary: "Coquitlam garage floor coatings, Coquitlam flooring contractor",
    faqs: [
      { q: "Do you coat garages on steep Coquitlam driveways?", a: "Yes. We can add anti-slip grit for better footing when floors get wet." },
      { q: "Do you work in Port Coquitlam and Port Moody?", a: "Yes. Both are on our Coquitlam coverage list. Send your address to confirm." },
      { q: "Can older Maillardville slabs be coated?", a: "Usually, once cracks and weak areas are repaired and the slab is tested." },
    ],
  },
  "delta": {
    intro: "Delta covers farmland, coastal homes and busy industrial yards. Ironclad Epoxy coats garages in Tsawwassen, farm shops near Ladner and warehouse floors in Tilbury.",
    local: "Farm and port traffic tracks in abrasive debris",
    secondary: "Delta garage floor coatings, Delta flooring contractor",
    faqs: [
      { q: "Do you coat farm and shop floors in Delta?", a: "Yes. We prepare heavily worn slabs and specify systems for equipment, washdowns and muddy boots." },
      { q: "Which Delta areas do you serve?", a: "North Delta, Ladner, Tsawwassen, Tilbury, Sunshine Hills and Annieville." },
      { q: "Can industrial units stay in use?", a: "We phase the work so only the zone being treated is closed." },
    ],
  },
  "white-rock": {
    intro: "Salt air, beach sand and damp winters are hard on bare concrete. Ironclad Epoxy coats garages in Ocean Park, basements on the hillside and shop floors along Marine Drive.",
    local: "Sea air and beach sand are tough on bare concrete",
    secondary: "White Rock garage floor coatings, White Rock flooring contractor",
    faqs: [
      { q: "Does salt air affect epoxy floors?", a: "Sealed epoxy and polyaspartic finishes resist moisture and salt tracking far better than bare concrete." },
      { q: "Can you coat a White Rock condo garage?", a: "Often yes. Share your building's rules and we will plan the work and timing." },
      { q: "Which White Rock areas do you serve?", a: "East Beach, West Beach, Hillside, Marine Drive, Ocean Park and Crescent Beach." },
    ],
  },
  "new-westminster": {
    intro: "New Westminster has some of the region's oldest buildings and newest towers. Ironclad Epoxy coats basements in the West End, parkades downtown and warehouse floors in Queensborough.",
    local: "Century-old buildings call for careful slab assessment",
    secondary: "New Westminster garage floor coatings, New Westminster flooring contractor",
    faqs: [
      { q: "Can heritage-home basements be coated?", a: "Often yes, after we test moisture and repair weak concrete." },
      { q: "Do you work in Queensborough industrial units?", a: "Yes. We specify warehouse and industrial systems and phase the work around operations." },
      { q: "Which areas do you cover?", a: "Queensborough, Sapperton, Uptown, Downtown, West End and Connaught Heights." },
    ],
  },
  "maple-ridge": {
    intro: "Maple Ridge blends rural acreages with fast-growing subdivisions. Ironclad Epoxy coats garages in Albion and Silver Valley and tough shop floors out in Websters Corners and Whonnock.",
    local: "Gravel lanes and mud test the entry zones of garages and shops",
    secondary: "Maple Ridge garage floor coatings, Maple Ridge flooring contractor",
    faqs: [
      { q: "Do you coat shop and barn floors in Maple Ridge?", a: "Yes. We grind, repair and specify a high-build system for equipment, mud and washdowns." },
      { q: "Can a new-build garage be coated soon after construction?", a: "Concrete must be cured and dry enough. We test the slab and advise on timing." },
      { q: "Which Maple Ridge areas do you cover?", a: "Albion, Silver Valley, Hammond, Websters Corners, Pitt Meadows and Whonnock." },
    ],
  },
  "abbotsford": {
    intro: "Abbotsford's floors work hard: farm sheds, packing rooms, machine shops and busy family garages. Ironclad Epoxy travels from Langley with the grinders, materials and know-how to coat them.",
    local: "Produce, feed and frequent washdowns shape the right specification",
    secondary: "Abbotsford garage floor coatings, Abbotsford flooring contractor",
    faqs: [
      { q: "Do you coat packing sheds and farm shops in Abbotsford?", a: "Yes. We review your washdown and cleaning chemicals before recommending a system." },
      { q: "How far do you travel from Langley?", a: "Abbotsford is within our regular coverage. Send your address and we will confirm a visit time." },
      { q: "Which Abbotsford areas do you serve?", a: "Clearbrook, Sumas Prairie, Matsqui, West Abbotsford, Auguston and Sandy Hill." },
    ],
  },
};

export const nbIntroPool = [
  "Give your {n} garage a cleaner, brighter base.",
  "Dusty basement in {n}? A coated floor can change how the room feels.",
  "{n} hobbyists deserve a workbench area that wipes down fast.",
  "Revive tired concrete at your {n} address with a planned coating.",
  "Running a business in {n}? Present a sharper floor to visitors.",
];

export const nbDetailPool = [
  "We note cracks, stains and dampness before naming a system.",
  "Chip, metallic and solid looks can be compared side by side.",
  "Preparation is scheduled first, followed by colour and protective layers.",
  "Your written quote lists repairs separately from finishing.",
  "Traction and sheen are selected around daily habits.",
];

export const nbFaqPool: Faq[] = [
  { q: "How do I request a visit in {n}?", a: "Call or WhatsApp +1 778-685-1032 with a few photos." },
  { q: "What should {n} residents clear beforehand?", a: "Remove vehicles, shelving and loose items from the work zone." },
  { q: "Can you colour-match a {n} interior?", a: "We show samples so you can choose the closest shade." },
  { q: "Does weather matter in {n}?", a: "Yes, temperature and humidity influence curing." },
  { q: "Do {n} estimates cost anything?", a: "No, estimates are free." },
  { q: "Who handles stubborn oil spots in {n}?", a: "Our crew treats and grinds contaminated patches before priming." },
];

const nbHeads = ["Garage Epoxy Flooring", "Basement Epoxy Flooring", "Workshop Floor Coatings", "Concrete Floor Repair", "Flake Epoxy Floors", "Polyaspartic Garage Floors", "Epoxy Flooring"];

export function nbHead(name: string, city: string) {
  const i = [...name].reduce((t, ch) => t + ch.charCodeAt(0), 0) % nbHeads.length;
  return `${nbHeads[i]} in ${name}, ${city}`;
}

export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
}

export function servicePageCopy(slug: string, city: { name: string; neighbourhoods: string[] }) {
  const sc = serviceCopy[slug];
  if (!sc) return null;
  const vars = { c: city.name, n1: city.neighbourhoods[0] ?? city.name, n2: city.neighbourhoods[1] ?? city.name };
  const ac = areaCopy[city.name.toLowerCase().replace(/\s+/g, "-")];
  return {
    meta: fill(sc.meta, vars),
    lead: fill(sc.lead, vars),
    detail: fill(sc.detail, vars),
    local: ac ? `${ac.local}.` : "",
    secondary: secondarySentence(slug, city.name),
    faqs: sc.faqs.map((f) => ({ q: fill(f.q, vars), a: fill(f.a, vars) })),
  };
}

export function neighbourhoodCopy(name: string, city: string, index: number, siblings: string[]) {
  const n = name;
  const vars = { n, c: city };
  const near = siblings.filter((s) => s !== name).slice(0, 3);
  return {
    intro: fill(nbIntroPool[index % nbIntroPool.length], vars),
    detail: fill(nbDetailPool[(index * 3 + 1) % nbDetailPool.length], vars),
    nearby: near.length
      ? `Close by, we also visit ${near.join(", ")}.`
      : `Other parts of ${city} are welcome too.`,
    secondary: `Ask about ${nbHead(n, city).toLowerCase()} options.`,
    faqs: [
      nbFaqPool[index % nbFaqPool.length],
      nbFaqPool[(index + 2) % nbFaqPool.length],
      nbFaqPool[(index + 4) % nbFaqPool.length],
    ].map((f) => ({ q: fill(f.q, vars), a: fill(f.a, vars) })),
  };
}

export const serviceSecondary: Record<string, [string, string]> = {
  "epoxy-floor-coatings": ["concrete floor sealing", "dust-proof concrete coating"],
  "epoxy-flooring": ["jointless resin floors", "custom floor finishes"],
  "commercial-epoxy-flooring": ["retail store flooring", "clinic and office floors"],
  "residential-epoxy-flooring": ["basement floor coating", "home gym flooring"],
  "garage-epoxy-flooring": ["garage floor coating", "garage floor sealing"],
  "industrial-epoxy-flooring": ["factory floor coating", "heavy-duty plant flooring"],
  "metallic-epoxy-flooring": ["pearl pigment floors", "decorative epoxy floors"],
  "flake-epoxy-flooring": ["chip epoxy floors", "speckled garage floors"],
  "quartz-epoxy-flooring": ["slip-resistant epoxy", "quartz broadcast floors"],
  "stone-epoxy-flooring": ["pebble stone flooring", "patio resurfacing"],
  "polyaspartic-floor-coatings": ["fast-cure garage coating", "UV-stable floor coating"],
  "polyurethane-floor-coatings": ["clear floor topcoat", "scratch-resistant floor finish"],
  "commercial-floor-coatings": ["office floor coating", "service bay floors"],
  "restaurant-floor-coatings": ["café floor finishes", "bar floor coating"],
  "commercial-kitchen-floor-coatings": ["grease-resistant kitchen floors", "washdown-ready flooring"],
  "food-safe-floor-coatings": ["hygienic floor coating", "bakery and brewery floors"],
  "warehouse-floor-coatings": ["forklift-ready floors", "distribution centre coating"],
  "parkade-floor-coatings": ["underground parking coating", "strata parkade membrane"],
  "marble-floor-installation": ["natural stone tile laying", "polished marble foyers"],
  "floor-installation": ["new floor fitting", "renovation flooring"],
  "flooring-repair": ["crack filling", "spalled concrete repair"],
  "flooring-maintenance": ["floor deep cleaning", "recoat inspection"],
  "flooring-replacement": ["old floor tear-out", "floor renewal"],
  "epoxy-floor-installation": ["how epoxy is applied", "epoxy curing time"],
  "epoxy-coating-contractor": ["local flooring contractor", "floor coating quotes"],
};

const secondaryTemplates = [
  "Whether you are searching for {k0} or {k1} in {c}, we will recommend the system that suits your slab.",
  "We also handle {k0} and {k1} across {c}, BC.",
  "Property owners in {c} often ask us about {k0} and {k1}, and both start with the same prep-first approach.",
  "Need {k0} or {k1} in {c}? Request a free on-site estimate.",
];

export function secondarySentence(slug: string, city: string): string {
  const kws = serviceSecondary[slug];
  if (!kws) return "";
  const idx = Object.keys(serviceSecondary).indexOf(slug);
  return fill(secondaryTemplates[idx % secondaryTemplates.length], { k0: kws[0], k1: kws[1], c: city });
}

export function areaSecondarySentence(slug: string): string {
  const ac = areaCopy[slug];
  if (!ac) return "";
  const list = ac.secondary.split(",").map((x) => x.trim());
  return `Related requests: ${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}.`;
}
