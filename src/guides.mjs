// Editorial examples only. See docs/guide-sources.md for technical references.
// The page builder and local editor share this plain block format.
const heading = text => ({type:'heading', text})
const paragraph = text => ({type:'paragraph', text})
const list = (...lines) => ({type:'list', text:lines.join('\n')})
const callout = text => ({type:'callout', text})
const faq = (title, text) => ({type:'faq', title, text})

export const guides = [
  {
    slug: 'air-conditioning', title: 'Air conditioning', category: 'Systems', photo: 'ac',
    description: 'Compare AC coverage for compressors, fans and refrigerant. Learn what to record when your air conditioner runs but the house stays warm.',
    intro: 'An air conditioner moves heat outdoors and removes moisture from the air. If air still comes through the vents, the blower may be doing its job even when the cooling system needs attention.',
    related: ['ductwork', 'heating'],
    blocks: [
      heading('When the thermostat never reaches its setting'),
      paragraph('A central system relies on an indoor coil, an outdoor unit and a circuit of refrigerant between them. Restricted airflow, a fan that stops turning or a refrigerant leak can all leave rooms warm. A technician can check airflow and the refrigerant circuit before recommending parts.'),
      heading('Look past the AC listing'),
      list(
        'Match your equipment to the agreement. A fixed mini-split may qualify under terms that exclude a portable or window unit.',
        'Look for the compressor, fan motors and coils among the eligible parts. Check for a separate allowance for refrigerant and exclusions for the lines that carry it.',
        'If only one unit fails, ask who pays for changes needed to make the indoor and outdoor equipment work together.'
      ),
      heading('Preparing for a cooling visit'),
      paragraph('Record the thermostat setting, actual room temperature and which rooms feel warm. Tell the provider how many units you have and which one serves that area. Ask about the service fee and authorization before booking a contractor.'),
      callout('Keep a record of filter changes and seasonal HVAC visits. Follow the filter instructions for your system and leave refrigerant testing to a qualified technician.'),
      heading('Common questions'),
      faq('Does a warm upstairs mean the AC needs replacing?', 'One uncomfortable floor may point to air distribution or a separate zone. Tell the technician if other floors are cooling normally.'),
      faq('Can I request a seasonal tune-up?', 'Look for a maintenance benefit in writing. A breakdown agreement may exclude routine cleaning and filter changes.')
    ]
  },
  {
    slug: 'heating', title: 'Heating systems', category: 'Systems', photo: 'hvac',
    description: 'Find the heating equipment named in a home warranty, from a furnace to a heat pump or boiler. Know what to mention when the heat cuts out.',
    intro: 'Furnaces send warm air through ducts. Boilers deliver heat through water or steam, while a heat pump can move heat into the house and reverse direction for cooling. Start with the type you have.',
    related: ['air-conditioning', 'ductwork'],
    blocks: [
      heading('What happens when the heat starts?'),
      paragraph('A furnace might run its blower without producing heat, or it might shut down soon after starting. A technician can check the ignition system, controls and airflow. With a boiler, a cold room may lead the technician to check how hot water circulates to that part of the house.'),
      callout('If you smell gas, leave without operating switches or using a phone indoors. If a carbon monoxide alarm sounds, get everyone outside immediately. In either emergency, call 911 from a safe location and wait for clearance to return.'),
      heading('Find the right equipment entry'),
      list(
        'For forced air, check whether the agreement includes the blower motor, igniter and controls.',
        'For a boiler, ask about the circulating pump and any separate limit for hot water or steam heat.',
        'Read the exclusions for chimneys, vent pipes and fuel storage tanks. These can fall outside a heating repair.'
      ),
      heading('Service and seasonal care'),
      paragraph('Give the provider your fuel type, the affected rooms and any visible thermostat message. Ask who can authorize a visit. Have heating equipment professionally inspected before the heating season and follow the manufacturer’s filter schedule where applicable.'),
      heading('Common questions'),
      faq('My heat pump still cools. Which section applies?', 'Report which mode failed. Ask how the contract handles shared components and parts used only for one mode.'),
      faq('Does a working furnace qualify for an efficiency upgrade?', 'An agreement for mechanical failures may leave efficiency upgrades to the homeowner. Ask about any equipment changes required for an approved repair.')
    ]
  },
  {
    slug: 'plumbing', title: 'Plumbing', category: 'Systems', photo: 'plumbing',
    description: 'See how a home warranty may treat pipe leaks, drain stoppages and wall access. Prepare helpful details for a plumbing service request.',
    intro: 'Supply lines carry fresh water to your fixtures. Drain lines carry used water away. Knowing when a puddle appears helps a plumber distinguish a supply leak from a problem on the drain side.',
    related: ['water-heaters', 'garbage-disposals'],
    blocks: [
      heading('Where and when did you see water?'),
      paragraph('A damp cabinet after the sink drains tells a different story from a steady drip while the faucet is off. A slow bathroom sink may involve a single drain, while several fixtures backing up together can point to a shared line. Avoid running more water to recreate a leak.'),
      heading('Separate the repair into three questions'),
      list(
        'What failed? Look for interior water lines, drainpipes and valves. A sink basin or worn caulk may be excluded even when a leaking pipe qualifies.',
        'Can the plumber reach it? Check the terms for opening a wall, working through a slab and restoring finished surfaces.',
        'What caused the blockage? Some agreements require an accessible cleanout and exclude root intrusion or foreign objects.'
      ),
      heading('Give the plumber a useful starting point'),
      paragraph('Describe the affected fixtures and any visible damage. Tell the provider if water is still escaping and ask about urgent service procedures. Keep photos if safe to take and check which work needs approval before repairs begin.'),
      callout('Periodically check under sinks and around toilets for new moisture. A running toilet or persistent drip is worth investigating before it becomes a larger water bill.'),
      heading('Common questions'),
      faq('Will a pipe repair include a damaged vanity?', 'Cabinet damage is a separate expense. Review the provisions for resulting damage and ask for an itemized estimate.'),
      faq('Does coverage extend to the sidewalk?', 'Look for the boundary in the plumbing section. Exterior water and sewer lines may require a separate option.')
    ]
  },
  {
    slug: 'electrical', title: 'Electrical systems', category: 'Systems', photo: 'electrical',
    description: 'Learn what to ask about wiring, outlets, breakers and panel repairs. Recognize the difference between a component failure and a capacity upgrade.',
    intro: 'The electrical panel distributes power to individual circuits. A breaker can interrupt power to protect a circuit, so a trip alone does not establish that the breaker failed.',
    related: ['ceiling-fans', 'garage-door-openers'],
    blocks: [
      heading('A room loses power'),
      paragraph('A group of dead outlets, a flickering fixture and a single appliance that will not turn on give an electrician different clues. Note which lights and outlets were affected and whether a high-demand appliance was running when the problem began.'),
      callout('Stop using a hot, discolored or buzzing outlet. Leave repeated trips and panel work to a qualified electrician. Never remove the panel cover to take a photo for a service request.'),
      heading('Repair, overload or upgrade?'),
      list(
        'An agreement may include a failed breaker, an outlet, a wall switch or permanent wiring inside the home.',
        'An overloaded circuit can trip while every component is working. Check how the agreement handles overloads and capacity changes.',
        'Look for separate provisions on generator wiring, solar equipment, permits and work required to meet electrical codes.'
      ),
      heading('Getting the right service'),
      paragraph('Tell your provider if the issue affects a single appliance, several rooms or an outside structure. Ask which trade to request and whether a second service fee applies if the first technician refers you elsewhere.'),
      paragraph('During ordinary use, watch for plugs that fit loosely and outlet covers that show heat damage. Ask an electrician to evaluate recurring warning signs promptly.'),
      heading('Common questions'),
      faq('Would a new EV charger count as a panel repair?', 'Adding charging capacity is an installation project. Ask for its cost separately if an electrician also identifies a failed panel component.'),
      faq('What if the wiring runs through concrete?', 'Look for access and restoration limits. Ask how much of the wall opening and finish work the provider would authorize.')
    ]
  },
  {
    slug: 'water-heaters', title: 'Water heaters', category: 'Systems', photo: 'water-heater',
    description: 'Understand water heater repair questions for tank and tankless units, including heating elements, leaks, equipment size and replacement costs.',
    intro: 'A storage water heater keeps a supply of hot water ready. A tankless unit heats water as it flows. The difference matters when you are describing a cold shower or comparing contract language.',
    related: ['plumbing', 'heating'],
    blocks: [
      heading('Running out of hot water'),
      paragraph('A tank that used to handle morning showers may now run cold halfway through the first one. An electric heating element or thermostat could be involved. If demand recently increased, the unit’s capacity may also explain the change. Water on the floor calls for a separate check of the tank and its connections.'),
      heading('Read the equipment description closely'),
      list(
        'Confirm the type, fuel source and capacity. Some agreements set a maximum tank size or specify which tankless models qualify.',
        'Check for the tank, heating elements, controls and circulating pump. Ask whether an expansion tank appears in the same section.',
        'Look for exclusions for venting, flues and secondary storage tanks. Ask about permits and installation changes if replacement becomes necessary.'
      ),
      heading('Requesting a diagnosis'),
      paragraph('Tell your provider whether every tap is affected, when hot water runs out and whether there is a visible leak. Share any displayed error code. Ask how to handle an active leak promptly and who must approve work.'),
      callout('Use the maintenance schedule for your exact heater. Ask a professional about sediment control for a storage tank or scale removal for a tankless unit. Keep the service record.'),
      heading('Common questions'),
      faq('Only the shower is cold. Is the heater failing?', 'Hot water elsewhere is a useful clue. Ask whether the plumber should inspect the shower valve before evaluating the heater.'),
      faq('What if my heater also warms the house?', 'Check the space-heating section as well. A combined system can have a different limit from a unit supplying only household hot water.')
    ]
  },
  {
    slug: 'refrigerators', title: 'Refrigerators', category: 'Kitchen', photo: 'fridge',
    description: 'Check home warranty terms for refrigerator cooling parts, ice makers and extra units. Learn what to record when food is no longer staying cold.',
    intro: 'Your refrigerator removes heat from the food compartments and releases it into the room. The light and display can still work while a cooling or airflow problem allows the temperature to rise.',
    related: ['dishwashers', 'electrical'],
    blocks: [
      heading('Which compartment is warming up?'),
      paragraph('If the freezer stays cold while the refrigerator warms up, airflow between compartments may be restricted. If both compartments are warming, a technician may check the compressor and controls. An appliance thermometer gives you a more useful reading than the dial setting alone.'),
      callout('The FDA recommends keeping the refrigerator at 40°F or below and the freezer at 0°F. Protect perishable food promptly. If you cannot tell how long perishables have been above 40°F, discard them.'),
      heading('Check the appliance and its extras'),
      list(
        'Look for cooling components such as the compressor, fan motors and temperature controls.',
        'Confirm how the agreement treats an integrated ice maker and water dispenser. Replacement water filters may count as maintenance.',
        'A garage refrigerator, standalone freezer or wine cooler may need its own listing or optional coverage.'
      ),
      heading('While arranging service'),
      paragraph('Report both compartment temperatures, when they changed and any error message. Mention whether the appliance is built into cabinetry. Ask the provider to confirm service authorization before arranging a visit.'),
      paragraph('Keep interior vents clear when putting away groceries. Check door seals for debris and follow the model’s instructions for cleaning accessible coils.'),
      heading('Common questions'),
      faq('Does a cooling repair include spoiled groceries?', 'Look for food loss in the provisions for secondary expenses. Some agreements exclude spoiled food even when the cooling repair qualifies.'),
      faq('What if only the ice maker stopped?', 'Describe whether the dispenser still supplies water. Ask where the agreement draws the line between the appliance and the household supply line.')
    ]
  },
  {
    slug: 'ovens-ranges', title: 'Ovens & ranges', category: 'Kitchen', photo: 'kitchen',
    description: 'Review oven and range coverage for heating elements, igniters and sensors. Learn what to ask about a cooktop, wall oven or separate warming drawer.',
    intro: 'A range combines a cooktop and an oven. In a kitchen with a wall oven and a separate cooktop, those same cooking functions may belong to two different appliances on your agreement.',
    related: ['microwaves', 'electrical'],
    blocks: [
      heading('Which cooking function failed?'),
      paragraph('A working broiler and a cold bake cycle give a technician a useful starting point. In an electric oven, the bake element may need testing. In a gas oven, ignition can be a concern. An oven that heats but cooks unevenly may need its temperature sensor or controls checked.'),
      callout('If you smell gas, leave immediately. Avoid switches, flames and phone use inside. Call 911 from a safe location and follow emergency instructions before arranging appliance service.'),
      heading('Review the appliance list'),
      list(
        'Look for the installed oven, range and cooktop. Check the entries for elements, ignition parts and temperature controls.',
        'Check whether a separate warming drawer has its own listing. Some contracts exclude drawers installed outside the oven or range.',
        'Ask how the provider distinguishes a functional failure from a cosmetic scratch or accidental damage to the cooking surface.'
      ),
      heading('Preparing for a repair visit'),
      paragraph('Share the fuel type, model and the mode that failed. For double ovens, identify the upper or lower chamber. Ask about approval for removing a built-in appliance and any cabinet changes needed for replacement.'),
      paragraph('After surfaces cool, follow the manual’s instructions for spill cleanup. Check which products are appropriate for the cooktop finish and oven lining.'),
      heading('Common questions'),
      faq('The oven clock works. Why is the oven cold?', 'The display and heating parts have different jobs. Tell the technician whether the oven starts preheating or shows a fault code.'),
      faq('Do I need two requests for a separate cooktop and oven?', 'Identify each model and symptom to your provider. Confirm the number of requests and service fees before scheduling.')
    ]
  },
  {
    slug: 'dishwashers', title: 'Dishwashers', category: 'Kitchen', photo: 'kitchen',
    description: 'Understand dishwasher coverage for drain pumps, controls and wash components. See why a slow kitchen sink matters when a dishwasher stops draining.',
    intro: 'A dishwasher circulates water through spray arms to wash dishes, then pumps the used water out. A problem at the sink connection can leave water in the tub even if the dishwasher itself still works.',
    related: ['garbage-disposals', 'plumbing'],
    blocks: [
      heading('Water left after a cycle'),
      paragraph('A small amount of water in the filter area can be normal on some models. Water across the tub floor after a completed cycle deserves attention. Possible causes include a blocked filter, a restricted drain hose, a jammed drain pump or an obstruction where the hose meets the disposal.'),
      heading('Where the repair may fall'),
      list(
        'For an installed dishwasher, check the appliance terms for the drain pump, wash motor and electronic controls.',
        'A blocked household drain may fall under plumbing terms. Find out whether a separate service request would be needed.',
        'Routine filter cleaning or clearing debris may be excluded. If the machine is portable, confirm that it meets the installation requirements.'
      ),
      heading('What to tell the provider'),
      paragraph('Describe how much water remains, whether the cycle completed and whether the sink also drains slowly. Mention any recent disposal replacement. Ask which technician to arrange before authorizing work.'),
      callout('Check your manual for the filter type. Clean a user-removable filter as directed and load dishes so the spray arms can turn freely.'),
      heading('Common questions'),
      faq('Should I run another cycle if water leaked onto the floor?', 'Stop using the dishwasher and report the leak. Describe when water escaped during the previous cycle without trying to reproduce it.'),
      faq('My dishwasher drains, but the dishes still come out dirty. What should I report?', 'Mention the cycle used, whether both racks are affected and any change in spray sounds. These details help separate loading or cleaning issues from a circulation problem.')
    ]
  },
  {
    slug: 'microwaves', title: 'Built-in microwaves', category: 'Kitchen', photo: 'kitchen',
    description: 'See how microwave installation type affects home warranty questions. Check heating parts, door safety, service access and combination oven terms.',
    intro: 'A microwave uses a component called a magnetron to produce the energy that heats food. The light, fan and turntable can appear to work normally even when a meal comes out cold.',
    related: ['ovens-ranges', 'electrical'],
    blocks: [
      heading('When a microwave runs without heating'),
      paragraph('The selected power level and operating mode affect how the oven heats. A technician can review the controls, door safety switches and heating components. A recent installation or a display message may also offer clues.'),
      callout('Stop using a microwave with a damaged latch, hinge, door or seal. Contact the manufacturer or a qualified technician. Never remove the outer cover. High-voltage parts can be dangerous even after the oven is unplugged.'),
      heading('What counts as built-in?'),
      list(
        'Give the provider the model and installation type. An over-the-range microwave, a drawer model and a countertop unit placed on a shelf can have different eligibility.',
        'Look for the magnetron, turntable motor and controls in the component terms. Check exclusions for accidental damage.',
        'If the microwave includes a range hood, ask whether exhaust functions fall under a separate fan provision.'
      ),
      heading('Service access and care'),
      paragraph('Report which functions stopped working and any code you saw. Mention trim around the unit and ask if removal and reinstallation need advance approval. For routine care, wipe food residue from the interior and door edges as the manual directs.'),
      heading('Common questions'),
      faq('Will a countertop microwave qualify with a trim kit?', 'Show the provider the installation guide and model number. A trim kit alone may not meet the agreement’s definition of a built-in appliance.'),
      faq('What if the microwave shares controls with a wall oven?', 'Identify the combination model and the affected cooking mode. Ask which appliance limit applies to shared controls and whether both sections need inspection.')
    ]
  },
  {
    slug: 'clothes-washers', title: 'Clothes washers', category: 'Laundry', photo: 'laundry',
    description: 'Compare washer terms for motors, drain pumps and accessories. Learn what a wet load, standing water or a stalled spin cycle can tell a technician.',
    intro: 'A washer fills, moves the load through water, drains and spins moisture out of the fabric. Two loads of soaking wet towels can point to different problems depending on how much water remains in the tub.',
    related: ['clothes-dryers', 'plumbing'],
    blocks: [
      heading('Did the tub empty?'),
      paragraph('A drum full of water may point to a restricted drain hose, a clogged pump filter or a pump problem. An empty drum with heavy, wet laundry could reflect a low spin setting or an unbalanced load. A technician can check the drive system if the drum repeatedly fails to spin.'),
      heading('Check the machine and the connections'),
      list(
        'Look for the drive motor, drain pump and electronic controls in the washer terms.',
        'Ask where the appliance coverage ends and household plumbing begins. A backed-up laundry drain can require a plumber.',
        'Check for exclusions for maintenance, accessory storage pedestals and drawers. Ask who handles access to a stacked unit.'
      ),
      heading('Before a technician arrives'),
      paragraph('Tell the provider whether the washer is front-loading or top-loading, the stage where it stopped and any error code. Mention a locked door or water in the drum. Ask how to prepare for access and leave any heavy lifting to the service team.'),
      callout('Follow load-size guidance and use the detergent type your machine requires. Check the manual before cleaning a drain filter, since access varies by model.'),
      heading('Common questions'),
      faq('The problem only happens with a bulky blanket. What should I check?', 'Compare the item with the washer’s capacity and cycle guidance. A bulky item may prevent the load from balancing during spin.'),
      faq('Would a washer repair cover damaged flooring?', 'Ask about resulting damage separately. Keep a record of the leak and ask which costs the appliance repair authorization includes.')
    ]
  },
  {
    slug: 'clothes-dryers', title: 'Clothes dryers', category: 'Laundry', photo: 'laundry-room',
    description: 'Review clothes dryer coverage for heating and tumbling problems. Understand why vent cleaning and machine repairs can fall under different terms.',
    intro: 'A vented dryer tumbles laundry through warm air and sends damp air outdoors. A ventless model collects or drains condensed moisture. The drying method helps narrow down why a load stayed damp.',
    related: ['clothes-washers', 'electrical'],
    blocks: [
      heading('A full cycle leaves clothes damp'),
      paragraph('If the drum turns without heat, a technician may inspect an electric heating element, a gas ignition component or a temperature control. If clothes feel warm and wet, restricted airflow may be a concern. Laundry that was unusually wet coming out of the washer can also take longer to dry.'),
      callout('A blocked lint path is a fire hazard. Clean the lint filter before and after each load. Stop using a dryer that overheats or smells scorched and arrange a professional assessment.'),
      heading('Compare the dryer with its vent'),
      list(
        'Confirm the dryer type and look for the drum motor, belt and heating components in the appliance section.',
        'Read the provisions for exhaust ducts and vent cleaning. An agreement can exclude the vent even if it includes the dryer.',
        'Look for separate exclusions for accessory stands and storage drawers.'
      ),
      heading('Requesting service'),
      paragraph('Give the provider the fuel source, drying method and cycle setting. Note when drying times changed and when the vent was last professionally cleaned. Ask if a vent inspection and an appliance diagnosis require different appointments.'),
      heading('Common questions'),
      faq('Should I describe a heat-pump dryer differently?', 'Yes. Mention that it uses a heat pump and report any filter or water-container messages. Confirm that your specific dryer type qualifies.'),
      faq('Will a replacement match my washer?', 'Ask how the agreement defines comparable features. Confirm the finish, dimensions, stacking compatibility and installation costs before accepting a replacement.')
    ]
  },
  {
    slug: 'garage-door-openers', title: 'Garage door openers', category: 'Extras', photo: 'garage',
    description: 'Compare garage door opener coverage with terms for springs, tracks and door panels. Learn what to report when a door reverses or stops moving.',
    intro: 'The electric opener moves the door while springs counterbalance its weight. The motor, the door itself and the hardware that guides it may each have different treatment in a service contract.',
    related: ['electrical', 'ceiling-fans'],
    blocks: [
      heading('When the door stops or reverses'),
      paragraph('A door that starts down and immediately reverses may have an obstruction in the path of its safety sensors. If the motor runs but the door stays still, the technician may need to inspect the drive and door hardware. A problem limited to one remote is another useful clue.'),
      callout('Keep people clear of a malfunctioning door. Never bypass the safety sensors or adjust springs or cables yourself. Leave tensioned hardware to a trained garage door technician.'),
      heading('Read the opener provision'),
      list(
        'Look for the electric motor, drive mechanism and opener controls. Ask about safety sensors and wireless accessories.',
        'Check the wording for extension and torsion springs. Some agreements specifically include them.',
        'The door panels, rollers, guides and tracks can be excluded even when the opener qualifies.'
      ),
      heading('Preparing for service'),
      paragraph('Tell the provider whether the problem appeared with the wall control, a remote or both. Mention any blinking lights, a crooked door or an inaccessible vehicle. Ask about authorization and the cost of inspecting hardware outside the opener.'),
      paragraph('Follow the manufacturer’s schedule for testing the reversing mechanism on a working door. Stop using the opener and arrange service if a safety test fails.'),
      heading('Common questions'),
      faq('Does an opener listing include a detached garage?', 'Check the agreement’s property definition and the number of eligible garages. Identify the garage location when you request help.'),
      faq('We have two garage doors. Which details matter?', 'Identify the affected bay and opener model. If multiple doors failed together, mention that to the provider before scheduling separate visits.')
    ]
  },
  {
    slug: 'ceiling-fans', title: 'Ceiling fans', category: 'Extras', photo: 'electrical',
    description: 'Check the terms for a ceiling fan motor, controls and light kit. Learn what symptoms to describe when the blades stop or the fan starts wobbling.',
    intro: 'A ceiling fan circulates air around a room. Its motor, speed controls and light kit do different jobs, so a working light can leave you with a fan that still will not spin.',
    related: ['electrical', 'air-conditioning'],
    blocks: [
      heading('What changed in the room?'),
      paragraph('A hum without movement can point to a control or motor problem. A new wobble can involve blade balance, loose hardware or the mounting point. If the fan and other lights in the room lose power together, an electrician may need to check the circuit.'),
      heading('Check where the fan appears'),
      list(
        'Look under ceiling fans or electrical equipment for a fixed fan motor and speed controls. Ask whether a receiver or handheld remote is included.',
        'Check the treatment of an integrated light kit and replaceable bulbs. Burned-out bulbs may count as routine upkeep.',
        'Check location requirements for outdoor fans and whether the agreement covers the mounting support or installation corrections.'
      ),
      heading('Reporting a problem safely'),
      paragraph('Turn off a fan that shakes or feels insecure and stay clear of it. Tell the provider the room, approximate ceiling height and whether you use a remote, pull chain or wall control. Ask about access equipment for a high ceiling before the appointment.'),
      callout('For ordinary care, switch the fan off, wait for the blades to stop and follow the manufacturer’s dusting instructions. Get help with hard-to-reach fans.'),
      heading('Common questions'),
      faq('My fan works from the wall but the remote has stopped. Is the motor broken?', 'A working wall control suggests the motor can still operate. Report which functions fail and check the remote battery guidance in your manual.'),
      faq('Does the same entry include a bathroom exhaust fan?', 'A bathroom fan moves air out of the room through a vent. Look for an exhaust fan entry and check the terms for the connected vent separately.')
    ]
  },
  {
    slug: 'garbage-disposals', title: 'Garbage disposals', category: 'Kitchen', photo: 'plumbing',
    description: 'Learn how disposal motor failures, jams and sink backups differ. Check the plumbing and appliance terms before requesting service for a disposal.',
    intro: 'A disposal uses a motor and grinding assembly to break down food scraps before water carries them into the drain. A slow sink can involve the disposal, the drain line or both.',
    related: ['plumbing', 'dishwashers'],
    blocks: [
      heading('A hum, a leak or a slow drain?'),
      paragraph('A motor that hums without grinding may be jammed. Water inside the cabinet can come from a connection, the sink mounting point or the disposal body. If the dishwasher drains through the disposal, a blockage at that connection can also affect the wash cycle.'),
      callout('Switch off a stalled disposal and never put your hands inside. If water is near electrical parts, stay clear of the equipment and seek qualified help.'),
      heading('Check the cause and location'),
      list(
        'Look for the installed disposal under plumbing or kitchen equipment. The motor and grinding mechanism may be eligible for a wear-related failure.',
        'An object lodged in the unit may fall under a misuse or physical damage exclusion. Ask how the provider handles clearing a jam.',
        'A blockage farther along the pipe may fall under drain stoppage terms, with separate access requirements.'
      ),
      heading('A useful description for the service call'),
      paragraph('Tell your provider whether the unit was silent, hummed or made a grinding noise. Mention any sink backup, recent installation or dishwasher drainage trouble. Ask whether a plumber can assess both the appliance and drain under one request.'),
      paragraph('For a working unit, follow its food restrictions, use cold water as the manufacturer directs and keep grease and cooking fat out of the drain.'),
      heading('Common questions'),
      faq('Does an odor mean the motor is failing?', 'Food residue can build up around the splash guard and grinding chamber. Follow the cleaning instructions for your model and report any continuing performance problem.'),
      faq('Is water under the sink enough to identify the repair?', 'Several connections share the same cabinet. Record where you first saw water and leave the diagnosis to the technician.')
    ]
  },
  {
    slug: 'ductwork', title: 'Ductwork', category: 'Systems', photo: 'ducts',
    description: 'Learn which duct leaks, breaks and connections to look for in a home warranty. Ask about access, insulation, cleaning and airflow concerns.',
    intro: 'Supply ducts carry conditioned air to rooms. Return ducts carry air back to the equipment. A loose connection along either path can affect comfort even when heating and cooling equipment starts normally.',
    related: ['air-conditioning', 'heating'],
    blocks: [
      heading('When one room feels different'),
      paragraph('A room that stays warmer in summer and colder in winter may have a disconnected branch, a kink in flexible ductwork or a blocked register. Longstanding uneven temperatures can also reflect duct design. An HVAC technician can inspect connections and measure airflow to narrow down the cause.'),
      heading('Follow the duct from the unit to the room'),
      list(
        'Check for leaks or breaks in connected supply and return ducts. Look for the plenum, the large chamber where air enters or leaves the equipment.',
        'Some agreements stop at the point where a duct meets a register. Check for separate terms on grilles, airflow dampers and their motors.',
        'Review exclusions for collapsed or clogged ducts, insulation and routine cleaning. Ask about opening and restoring finished ceilings.'
      ),
      heading('Map the problem before calling'),
      paragraph('Make a short room-by-room list and note when airflow changed. Tell the provider if ducts run through an attic, crawl space or finished wall. Ask which inspection and access costs need authorization.'),
      callout('Keep furniture clear of air returns and registers. At your next seasonal HVAC visit, ask the technician to check accessible duct connections. Leave difficult attic and crawl-space inspections to a professional.'),
      heading('Common questions'),
      faq('Will a plan pay to seal my entire duct system?', 'A contractor may recommend sealing several joints to improve efficiency. Ask for the cost of repairing any specific break separately from broader energy improvements.'),
      faq('Is a dryer exhaust duct part of the HVAC system?', 'A dryer vent carries moist exhaust outdoors. Check the dryer and venting provisions, since an HVAC duct listing may apply only to heating and cooling air distribution.')
    ]
  },
  {
    slug: 'pool-spa', title: 'Pool & spa equipment', category: 'Extras', photo: 'pool',
    description: 'Compare optional pool and spa equipment coverage for pumps, heaters and filtration. Find out why shared equipment and access can affect eligibility.',
    intro: 'A circulation pump moves water through the filter and back to the pool or spa. A heater may share the same water path. If you are considering an optional equipment plan, first find out which parts serve each body of water.',
    related: ['plumbing', 'electrical'],
    blocks: [
      heading('Reduced flow or a heater that stops'),
      paragraph('Weak return flow can involve a restricted filter or a pump problem. If the spa heats but the pool stays cool, the technician will need to know whether they share a heater and circulation equipment. Note any visible alerts without opening the equipment.'),
      heading('Read the optional equipment schedule'),
      list(
        'Confirm that the option appears on the agreement. Look for the circulation pump motor, filter assembly and eligible heater types.',
        'Check whether both the pool and built-in spa qualify if they use separate pumps. An additional selection may be required.',
        'Look for restrictions on buried plumbing and exclusions for covers, cleaning equipment and chlorinators. Ask about any separate terms for a portable spa.'
      ),
      heading('What the service provider needs'),
      paragraph('Report which feature stopped, which equipment serves it and where technicians can access the equipment pad. Ask who can authorize a pool specialist and how the equipment limit applies if more than one part has failed.'),
      callout('Keep up with water testing and scheduled filter care. A pool filter can contain dangerous pressure. Leave disassembly and repairs to a qualified pool professional.'),
      heading('Common questions'),
      faq('Will an equipment option cover a cracked pool shell?', 'Look for specific structural coverage before assuming it does. A list of pumping and heating equipment alone gives no assurance about the shell, liner or deck.'),
      faq('Can I request routine pool cleaning?', 'Check for an explicit maintenance benefit. Water treatment and regular cleaning are ongoing care expenses that a breakdown agreement may exclude.')
    ]
  }
]
