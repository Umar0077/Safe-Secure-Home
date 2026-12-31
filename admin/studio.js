(() => {
  // <define:PUBLIC_FILES>
  var define_PUBLIC_FILES_default = ["assets/favicon.svg", "assets/icon-license.txt", "assets/ready-home-warranty.png", "assets/site.css", "assets/site.js", "assets/fonts/dm-sans-license.txt", "assets/fonts/dm-sans.woff2", "assets/fonts/lora-license.txt", "assets/fonts/lora.woff2", "assets/fonts/manrope-license.txt", "assets/fonts/manrope.woff2", "assets/images/ac.webp", "assets/images/arrival-hero-small.webp", "assets/images/arrival-hero.webp", "assets/images/arrival-small.webp", "assets/images/arrival.webp", "assets/images/ducts.webp", "assets/images/dusk-small.webp", "assets/images/dusk.webp", "assets/images/electrical.webp", "assets/images/fridge.webp", "assets/images/garage.webp", "assets/images/home-hero-compact.webp", "assets/images/home-hero-small.webp", "assets/images/home-hero.webp", "assets/images/home-small.webp", "assets/images/home.webp", "assets/images/homeowners-small.webp", "assets/images/homeowners.webp", "assets/images/hvac.webp", "assets/images/kitchen-small.webp", "assets/images/kitchen.webp", "assets/images/laundry-room-small.webp", "assets/images/laundry-room.webp", "assets/images/laundry.webp", "assets/images/living-small.webp", "assets/images/living.webp", "assets/images/plumbing.webp", "assets/images/pool.webp", "assets/images/support-small.webp", "assets/images/support.webp", "assets/images/water-heater.webp"];

  // admin/session.mjs
  var hosted = false;
  var local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  var browserWorkspace = hosted && !local && location.protocol === "http:" && location.port === "8085";
  var serverAccess = hosted && (location.protocol === "https:" || location.protocol === "http:" && local && location.port === "8085");
  var allowedOrigin = window.top === window && (hosted ? serverAccess || browserWorkspace : local);
  var sessionKey = "ready-home-warranty.admin.demo";
  function hasDemoSession() {
    try {
      return sessionStorage.getItem(sessionKey) === "active";
    } catch {
      return false;
    }
  }
  function signOut() {
    if (!hosted) sessionStorage.removeItem(sessionKey);
    history.replaceState(null, "", location.pathname);
    location.reload();
  }

  // src/articles.mjs
  var articles = [
    {
      slug: "what-is-a-home-warranty",
      title: "What is a home warranty?",
      description: "Learn how a home warranty handles everyday breakdowns, where other warranties may overlap and what costs to check before you choose a plan.",
      intro: "Picture your oven on a busy Sunday. The light comes on, the display works, and the temperature never climbs. A home warranty is a paid service contract that can help with the cost of getting certain household systems and appliances working again.",
      category: "Basics",
      tags: "service contracts, homeowners, appliances, systems",
      photo: "home",
      related: ["what-warranties-cover", "warranty-vs-insurance"],
      blocks: [
        { type: "heading", text: "Start with the breakdown" },
        { type: "paragraph", text: "The agreement names the equipment, the parts and the circumstances that qualify for help. Many agreements focus on mechanical failures from ordinary use. Your oven might need a new heating element. Whether the provider pays depends on the technician\u2019s findings and the terms in force when the problem began." },
        { type: "paragraph", text: "A visit can lead to several different outcomes. The provider might authorize a repair, offer a replacement or propose a payment toward one. You could also learn that the cause falls outside the agreement. Ask who makes that decision and how to get a copy of the diagnosis." },
        { type: "heading", text: "Check what you already have" },
        { type: "paragraph", text: "Look through the paperwork that came with your home. A builder may have promised to correct certain construction defects. An appliance maker may still supply parts for a recently purchased oven. Each document has its own deadlines, contact details and rules about who can perform the work." },
        { type: "paragraph", text: "Make a short inventory for the equipment you would miss most. Write down the model, installation date if known and the expiration date of any existing protection. Find out whether each warranty transferred to you when you bought the house." },
        { type: "heading", text: "Compare the costs you could still face" },
        { type: "list", text: "Add the plan price and any optional equipment charges for the entire term.\nFind the fee for opening a service request and check when you owe it.\nLook up payment limits and costs such as delivery, installation or removal.\nConsider the money you could set aside for repairs on your own." },
        { type: "callout", text: "Try the oven example with an actual agreement. If you can find the covered part, the service fee, the spending limit and the number to call, you have a useful starting point for comparing plans." }
      ]
    },
    {
      slug: "warranty-vs-insurance",
      title: "Home warranty vs. homeowners insurance",
      description: "Use a leaking dishwasher to see how repair costs and property damage may involve separate agreements, expenses and calls.",
      intro: "Water spreads across your kitchen floor while the dishwasher runs. Once everyone is safe and the leak is under control, you have two questions. Who can fix the appliance? And who can help with the damaged flooring?",
      category: "Basics",
      tags: "insurance, water damage, service contracts, deductibles",
      photo: "kitchen",
      related: ["what-is-a-home-warranty", "plumbing-problems"],
      blocks: [
        { type: "heading", text: "Separate the cause from the damage" },
        { type: "paragraph", text: "A home warranty may address a mechanical breakdown caused by ordinary use. If a technician traces the leak to a failed pump, the service contract is where you would look for the pump, the conditions for repair and the limits on payment." },
        { type: "paragraph", text: "Homeowners insurance can help with damage to a home or belongings from events covered by the policy, such as a fire. Water damage depends on the cause and policy wording. An insurer might treat a sudden release of water differently from moisture that has been seeping under the floor for months." },
        { type: "heading", text: "Keep two sets of questions handy" },
        { type: "list", text: "Ask the warranty provider how to arrange a diagnosis and whether the appliance, part and labor qualify.\nAsk your insurer about notice deadlines, documentation, temporary measures and coverage for the damaged floor or cabinets.\nRequest an itemized estimate that separates appliance work, drying and repairs to surrounding materials." },
        { type: "paragraph", text: "A service call fee and an insurance deductible work differently. A fee may be due when you request a warranty visit. A deductible is the share of an insured loss you bear under your policy. Read both documents before estimating your expenses." },
        { type: "heading", text: "Record what happened while it is fresh" },
        { type: "paragraph", text: "From a safe place, write down when you noticed the water and which rooms it reached. Take pictures if safe and keep receipts for emergency help. Notify the relevant companies promptly. Waiting for an appliance diagnosis could delay time-sensitive steps with the insurer." },
        { type: "callout", text: "Save the service contact and insurance claims number in separate phone entries. Label each with the property address. A home warranty cannot take the place of homeowners insurance, and neither document guarantees payment for this example." }
      ]
    },
    {
      slug: "how-plans-work",
      title: "How home warranty plans work",
      description: "Follow a sample dryer breakdown from enrollment and service scheduling to a repair decision, follow-up visit or replacement offer.",
      intro: "You choose a plan, make the first payment and put the paperwork away. Months later the dryer tumbles through a full cycle, but the towels come out damp. Here\u2019s how a service agreement might work from that first payment to the next load of laundry.",
      category: "Basics",
      tags: "enrollment, repair, replacement, service process",
      photo: "laundry-room",
      related: ["waiting-periods", "request-warranty-service"],
      blocks: [
        { type: "heading", text: "Before anything breaks" },
        { type: "paragraph", text: "Check the plan summary for your property address, chosen options and the first date you can use the service. A laundry package might appear on a comparison chart even though your own selection includes only kitchen appliances. Save the confirmation and the full agreement together." },
        { type: "paragraph", text: "Find out how the provider handles maintenance. Keep records of work on the dryer and exhaust vent. They can help a technician understand what has changed and may matter if the contract requires evidence of upkeep." },
        { type: "heading", text: "When you need a visit" },
        { type: "paragraph", text: "Follow the reporting instructions in your agreement. Tell the provider what happened and when you first noticed it. Ask about fees and who schedules the technician. Some providers assign a contractor and require specific permission before you can use someone else." },
        { type: "paragraph", text: "The technician\u2019s job is to find the cause. The provider then evaluates the findings against the agreement. A failed heating component and a maintenance issue involving a blocked vent could produce a similar complaint and very different decisions." },
        { type: "heading", text: "When the provider responds" },
        { type: "list", text: "For a repair, confirm the authorized work, who orders parts and when to expect an update.\nFor a replacement, ask about the model, size, vent connection, delivery and removal of the old machine.\nFor a payment offer, ask how it was calculated and whether accepting it ends any further service on that appliance.\nFor a denial, ask for the diagnosis and the specific contract language behind the decision." },
        { type: "callout", text: "Keep the work order after the visit. If the same symptom comes back, give the provider the original reference number and ask whether a return visit qualifies under its workmanship terms before paying another fee." }
      ]
    },
    {
      slug: "what-warranties-cover",
      title: "What does a home warranty typically cover?",
      description: "Compare home systems, appliances and optional equipment. Learn why a category name alone can leave important parts of a repair unresolved.",
      intro: "A plan might list plumbing, cooling and kitchen appliances in three tidy rows. Your home has two air conditioners, an outdoor kitchen and a pool. Walk through the property with the agreement in hand to see how much of that equipment qualifies.",
      category: "Basics",
      tags: "systems, appliances, pool equipment, optional coverage",
      photo: "pool",
      related: ["refrigerator-problems", "common-exclusions"],
      blocks: [
        { type: "heading", text: "List the systems that serve the house" },
        { type: "paragraph", text: "Start with heating and cooling, electrical equipment, plumbing and hot water. Record the type and number of units for each. A heat pump serving the entire house, a small ductless unit in an addition and a window air conditioner can have different definitions in a contract." },
        { type: "paragraph", text: "Look for boundaries. For plumbing, find where eligible lines begin and end. For cooling, check the treatment of ducts, refrigerant and controls. In a condominium, identify the equipment shared with other owners and ask the association who is responsible for each part." },
        { type: "heading", text: "Check appliances one room at a time" },
        { type: "paragraph", text: "A kitchen package may name a refrigerator, dishwasher, range and built-in microwave. Laundry appliances may appear in another tier. Look for restrictions on how the equipment is installed, where it sits and whether the agreement distinguishes residential and commercial models." },
        { type: "paragraph", text: "A refrigerator is a useful test. Search the equipment section for the cooling components, then look separately for the ice maker and dispenser. Read the exclusions and any limits that apply across all appliances." },
        { type: "heading", text: "Look beyond the standard list" },
        { type: "list", text: "For a pool and spa, ask whether the pump, heater and controls qualify and whether the systems share equipment.\nFor a second refrigerator, confirm the permitted location and number of units.\nFor a detached guest space, check the property definition before adding individual appliances." },
        { type: "paragraph", text: "Optional equipment may require an extra purchase by a particular date. Make sure the exact option appears on the written confirmation." },
        { type: "callout", text: "Mark each item as included, excluded or still unclear. For anything unclear, send the provider the model and location and ask which paragraph applies. Keep the answer with your inventory." }
      ]
    },
    {
      slug: "service-call-fees",
      title: "Understanding home warranty service call fees",
      description: "Find out when a service fee may apply, how providers count visits and what to ask about repeat calls or problems involving two trades.",
      intro: "Your kitchen sink drains slowly and your dishwasher leaves water in the tub. You describe both problems in one phone call. How many service fees will you owe? It depends on how the contract counts requests and who needs to investigate.",
      category: "Costs",
      tags: "trade call, service fees, visits, repeat repairs",
      photo: "arrival",
      related: ["coverage-limits", "compare-home-warranties"],
      blocks: [
        { type: "heading", text: "Find the event that triggers a fee" },
        { type: "paragraph", text: "A service call fee is a separate charge you may owe when you use your plan. Look for the words service request, dispatch, visit and trade in the definitions. A trade is a field of work, such as plumbing or appliance repair." },
        { type: "paragraph", text: "A plan that charges by trade could treat the kitchen problems as separate requests if both a plumber and an appliance technician need to visit. Another agreement might use a different rule. Tell the provider about both symptoms together and ask whether a single technician can investigate both." },
        { type: "heading", text: "Check the payment and cancellation rules" },
        { type: "list", text: "Is the fee collected when I open the request, when someone is assigned or at the appointment?\nWhat happens if the technician finds an excluded problem or cannot reproduce the fault?\nIf I need to reschedule, when is the last opportunity to change the appointment without a charge?\nDoes a second opinion require another payment?" },
        { type: "heading", text: "Distinguish a return visit from a new issue" },
        { type: "paragraph", text: "Suppose a contractor orders a part after the first visit. Ask whether installation will continue under the same work order. If the dishwasher stops draining again after that repair, find the workmanship provision and check when the follow-up window starts." },
        { type: "paragraph", text: "A new symptom can change the answer. A door latch that breaks later may require a separate request even though the same appliance was recently serviced." },
        { type: "callout", text: "Compare plans using one quiet year and another with two unrelated service requests. For each, add the plan price, selected options and all fees that would apply. Keep a separate line for work the contract leaves to you." }
      ]
    },
    {
      slug: "coverage-limits",
      title: "Home warranty coverage limits explained",
      description: "Learn to spot per-item limits, smaller limits on individual services and shared caps. Follow a sample repair through an itemized estimate.",
      intro: "An air conditioner needs a major repair. The estimate includes a part, labor, refrigerant and work to reach the unit. Even when the provider approves the main repair, the agreement may place different limits on those lines.",
      category: "Costs",
      tags: "payment caps, sublimits, estimates, replacement",
      photo: "hvac",
      related: ["service-call-fees", "water-heater-repairs"],
      blocks: [
        { type: "heading", text: "Identify what each limit belongs to" },
        { type: "paragraph", text: "A coverage limit is the most a provider agrees to contribute under a particular rule. One limit might apply to each item, another to a whole group of equipment and another to the entire contract term. An aggregate limit means several eligible expenses share the same allowance." },
        { type: "paragraph", text: "Look for a smaller limit within a category, sometimes called a sublimit. A cooling section might include a separate restriction on ductwork. Find out whether amounts paid under the smaller limit also reduce the larger allowance." },
        { type: "heading", text: "Follow a repair through the estimate" },
        { type: "paragraph", text: "Imagine the same air conditioner needed service earlier in the year. Before comparing the new estimate with a figure in the brochure, request the amount already applied to that unit and the balance available under each relevant limit." },
        { type: "list", text: "Mark each charge as authorized, excluded or pending a decision.\nConfirm which limit applies to parts, diagnosis and labor.\nCheck for separate charges for access, permits, disposal and code-related changes.\nAsk whether the service fee affects the calculation or appears separately on your bill." },
        { type: "heading", text: "Make sense of a replacement offer" },
        { type: "paragraph", text: "The headline cap tells you little about which appliance or system a provider may offer. Find the definition of comparable equipment. Capacity, dimensions and installation requirements can matter more than a brand name when fitting a replacement into an existing space." },
        { type: "paragraph", text: "For a payment in place of service, ask about the provider\u2019s cost basis. The amount it calculates may differ from your local retail estimate. Ask who would be responsible for sourcing and installing the replacement." },
        { type: "callout", text: "Before authorizing work, get the provider\u2019s contribution, your expected balance and any unresolved charges in writing. Check when each limit resets and keep the figures with the completed invoice." }
      ]
    },
    {
      slug: "common-exclusions",
      title: "Common home warranty exclusions to look for",
      description: "Learn how the cause of a failure, equipment location, maintenance and work outside the repair can affect what a service contract pays.",
      intro: "Two washing machines stop spinning on the same day. One has a worn drive component. The other was damaged while being moved. Both owners see the same symptom, yet a contract written for ordinary wear may treat the two cases differently.",
      category: "Basics",
      tags: "exclusions, maintenance, installation, pre-existing conditions",
      photo: "laundry",
      related: ["how-plans-work", "read-a-contract"],
      blocks: [
        { type: "heading", text: "Read the reasons a failure can be excluded" },
        { type: "paragraph", text: "Start with the definition of normal wear and the condition required at enrollment. Some agreements exclude faults that existed before coverage began. Others make distinctions based on whether someone knew about the problem or could have detected it. Keep inspection reports and repair records that establish a timeline." },
        { type: "paragraph", text: "Read how the contract addresses accidental damage, incorrect installation, power events and missed maintenance. Providers can treat these causes differently. If an installer recently worked on the machine, keep the installer\u2019s own workmanship terms available too." },
        { type: "heading", text: "Check the equipment and its location" },
        { type: "paragraph", text: "Look at the appliance list and then read the general restrictions. A machine designed for commercial use may have different treatment even if it sits in a private laundry room. A second machine in a detached guesthouse may raise questions about both the covered address and the number of appliances." },
        { type: "paragraph", text: "Separate issues that change performance from appearance alone. A scratched front panel and a latch that prevents the washer from starting warrant different descriptions." },
        { type: "heading", text: "Consider what else the repair involves" },
        { type: "list", text: "Would someone need to remove a countertop to reach a stacked pair?\nDoes a replacement require changes to surrounding cabinets or connections?\nIf water escaped, who will assess the flooring and nearby walls?\nDoes the provider require authorization before a contractor begins?" },
        { type: "paragraph", text: "Some of these costs may fall outside the appliance benefit even if the part itself qualifies. Ask for a breakdown before agreeing to extra work." },
        { type: "callout", text: "When a provider cites an exclusion, ask for the precise provision and the technician\u2019s findings. If the facts look incomplete, gather the relevant records and ask how to submit them for review within the required time." }
      ]
    },
    {
      slug: "ac-stops-working",
      title: "What to do when your AC stops working",
      description: "Prioritize safety during a cooling outage, collect useful details for an HVAC technician and check your service agreement before arranging a repair.",
      intro: "If the house keeps getting hotter while the thermostat calls for cooling, take care of the people in it first. You can organize a service visit from a cooler place. You do not need to stay in an unsafe home to meet a contractor.",
      category: "Repairs",
      tags: "AC, HVAC, cooling, heat, service",
      photo: "hvac",
      related: ["request-warranty-service", "seasonal-maintenance"],
      blocks: [
        { type: "heading", text: "Find a cool place early" },
        { type: "paragraph", text: "In extreme heat, move to an air-conditioned building such as a library, a local cooling center or a friend\u2019s home. Check on anyone who may need help relocating, especially older adults and young children. Confirm local opening hours and make arrangements for pets." },
        { type: "callout", text: "Confusion, slurred speech or loss of consciousness in the heat can signal heat stroke. Call 911 immediately. Stay with the person, move them to a cooler spot if safe and start cooling with cold wet cloths while help is on the way." },
        { type: "heading", text: "Describe what you noticed" },
        { type: "paragraph", text: "If conditions are safe, note the thermostat mode, requested temperature and actual room temperature. Record the time and whether the number is climbing. Check for a posted power outage through your utility. Leave electrical panels, refrigerant lines and internal equipment to a qualified professional." },
        { type: "list", text: "Is the problem throughout the house or in one area?\nIs air moving through the vents? Does it feel warm or unusually weak?\nWhen was the last filter change or professional service?\nIs an error message visible on the thermostat?" },
        { type: "paragraph", text: "Avoid guessing about the cause. Weak airflow and warm air can have different explanations, and a service professional will need to examine the equipment." },
        { type: "heading", text: "Plan for the wait" },
        { type: "paragraph", text: "Tell the provider about current indoor conditions and any urgent circumstances. Ask how it prioritizes calls and what to do if an assigned technician cannot arrive promptly. Check authorization rules before arranging outside work when circumstances allow." },
        { type: "paragraph", text: "Ask for the next update time and a contact if that time passes. Keep your alternative cooling arrangements available until the system is operating safely again. If parts are needed, confirm who will track the order and schedule the return visit." }
      ]
    },
    {
      slug: "refrigerator-problems",
      title: "Common refrigerator problems and what to check",
      description: "Learn when to protect food, which refrigerator symptoms to record and what to ask about the ice maker, cooling parts and service.",
      intro: "A refrigerator light can work even when the food compartment is getting warmer. A low hum may be ordinary, while a steady climb on an appliance thermometer is a reason to act. Protect the food first, then work through the symptoms.",
      category: "Repairs",
      tags: "refrigerator, freezer, food safety, cooling, ice maker",
      photo: "fridge",
      related: ["what-warranties-cover", "request-warranty-service"],
      blocks: [
        { type: "heading", text: "Keep track of time and temperature" },
        { type: "paragraph", text: "Keep the doors closed as much as possible. Check an appliance thermometer when available and move still-safe perishables to reliable cold storage below 40\xB0F. Write down the last time you knew the refrigerator was cold." },
        { type: "callout", text: "FoodSafety.gov recommends discarding foods such as milk, eggs, meat and cooked leftovers after more than two hours at 40\xB0F or above. During a power outage, discard refrigerated perishables after four hours without power unless kept safely cold elsewhere. Never taste questionable food to decide if it is safe. When in doubt, discard it." },
        { type: "heading", text: "Narrow down the symptom" },
        { type: "paragraph", text: "Once the food is safe, look for clues you can see without moving the refrigerator or opening equipment panels. Consult the manual for the location of air vents and the meaning of any display messages." },
        { type: "list", text: "If the freezer is cold and the refrigerator is warm, note whether containers block interior air vents.\nIf frost collects near the door, check whether a drawer or package keeps the seal from closing.\nIf only the dispenser or ice maker has stopped, note when the filter was last changed and whether cooling still works." },
        { type: "paragraph", text: "A sound recording can help with an intermittent noise. Note when it happens, how long it lasts and whether opening the door changes it." },
        { type: "heading", text: "Ask about the exact component" },
        { type: "paragraph", text: "Check the manufacturer\u2019s paperwork for any remaining parts coverage. Then look at your service contract for separate treatment of cooling, water dispensing and ice production. Ask if a garage unit qualifies under the same terms as the main kitchen refrigerator." },
        { type: "paragraph", text: "Record the model, current readings and first signs of trouble before calling. Ask about food loss separately and keep grocery receipts without assuming reimbursement." }
      ]
    },
    {
      slug: "water-heater-repairs",
      title: "Understanding water heater repairs and replacement",
      description: "Know which hot water symptoms to report, when to leave the area and how to compare the parts, installation and disposal in a repair proposal.",
      intro: "A shower that turns cold halfway through and a house with no hot water at any faucet give a plumber different leads. The most helpful thing you can bring to a service call is a clear account of what has changed.",
      category: "Repairs",
      tags: "water heater, hot water, tankless, leaks, replacement",
      photo: "water-heater",
      related: ["plumbing-problems", "coverage-limits"],
      blocks: [
        { type: "heading", text: "When to get immediate help" },
        { type: "callout", text: "If you suspect a gas leak, get everyone out immediately. Avoid phones, switches, flames and electrical devices in the area. Call 911 from a safe location well away from the suspected leak. Stay away until responders say it is safe." },
        { type: "paragraph", text: "Keep clear of escaping hot water, steam and standing water near electrical equipment. Get urgent professional help for an active leak. Never delay emergency action to obtain warranty approval. Leave burners, wiring, pressure relief devices and internal parts to a qualified professional." },
        { type: "heading", text: "Describe the pattern and equipment" },
        { type: "paragraph", text: "A storage water heater keeps a supply of heated water ready. A tankless unit heats water as it flows. A plumber will want to know which type you have, the fuel source and whether household demand has recently changed." },
        { type: "list", text: "Does the problem affect a single shower or several fixtures?\nWas someone also running the dishwasher or washing clothes when the hot water ran out?\nDid an error message appear? Is there a new sound or a visible drip?\nCan you find the model number, tank capacity and installation date in your records?" },
        { type: "paragraph", text: "A failed heating element in an electric unit can reduce available hot water. A leaking connection and a leaking tank can both leave water nearby. An inspection helps distinguish repairable components from problems that may require replacing the unit." },
        { type: "heading", text: "Read the proposed scope of work" },
        { type: "paragraph", text: "Ask for the diagnosis and an estimate that separates the unit or part, labor, connections, venting, permits and removal. Compare each line with the contract and the manufacturer\u2019s warranty. If replacement comes up, ask how the proposed model will handle your household\u2019s busiest hour." },
        { type: "paragraph", text: "Before the visit ends, request the recommended upkeep schedule for your model and save it with the final service record." }
      ]
    },
    {
      slug: "first-time-buyers",
      title: "A first-time buyer\u2019s guide to home warranties",
      description: "Use your inspection report, appliance records and final walk-through to evaluate a home warranty offered during a home purchase.",
      intro: "Your offer has been accepted and the seller has offered a home warranty. Before choosing a plan, find out which systems come with the house, which need attention now and which already have protection that can transfer to you.",
      category: "Buying & selling",
      tags: "first home, buyers, inspection, closing, budget",
      photo: "homeowners",
      related: ["waiting-periods", "home-sellers"],
      blocks: [
        { type: "heading", text: "Use the inspection as a working document" },
        { type: "paragraph", text: "Arrange an independent home inspection early enough to ask follow-up questions within your purchase deadlines. If possible, attend and ask the inspector to identify the equipment, explain significant findings and point out anything that could not be tested." },
        { type: "paragraph", text: "Sort the report into working equipment, known problems and open questions. If the air conditioner could not be tested because of cold weather, ask your inspector and agent how to resolve that uncertainty. A future service contract may exclude a condition that began before coverage." },
        { type: "heading", text: "Collect the papers that matter" },
        { type: "list", text: "Ask for installation receipts, manuals and service records for major equipment.\nCheck whether appliance and builder warranties transfer and whether you need to register.\nRequest the proposed service contract for your address and the exact plan the seller offered.\nConfirm who pays the purchase price, which options are included and who pays service fees after closing." },
        { type: "paragraph", text: "If you are buying a condo, ask the association who handles the plumbing, comfort systems and other equipment that serves multiple homes. This helps you spot gaps or duplicate expenses." },
        { type: "heading", text: "Plan for the first months" },
        { type: "paragraph", text: "List the costs you may still face after moving in. Think about scheduled maintenance, items outside the plan, service fees and the amount above any payment limit. Leave room in the budget for an urgent repair while you wait for a coverage decision." },
        { type: "paragraph", text: "At the final walk-through, check that promised repairs are complete and agreed appliances remain in place. Bring any mismatch to your agent or seller promptly." },
        { type: "callout", text: "Put the effective date, reporting instructions and first renewal reminder on your calendar. Save a copy of the agreement somewhere you can reach on moving day, even before the home internet is connected." }
      ]
    },
    {
      slug: "home-sellers",
      title: "Home warranties for sellers, from listing to closing",
      description: "Learn how seller coverage, a buyer\u2019s plan and a transfer of an existing contract can differ. Prepare useful documents for the handoff.",
      intro: "A buyer asks whether a home warranty comes with your house. You already have a service agreement, and your agent has mentioned coverage during the listing period. Before you answer, check which of three arrangements the buyer could receive.",
      category: "Buying & selling",
      tags: "sellers, listing, closing, transfers, buyer plans",
      photo: "dusk",
      related: ["first-time-buyers", "read-a-contract"],
      blocks: [
        { type: "heading", text: "Decide which arrangement you mean" },
        { type: "list", text: "Listing coverage may give the seller access to certain services while the property is on the market. Ask when it ends and whether it depends on ordering a buyer\u2019s plan.\nA new buyer\u2019s plan can begin around closing under its own terms. Confirm who selects it, places the order and pays.\nA transfer may give the next owner the remaining term of an existing agreement. Check notice requirements, deadlines and any fee." },
        { type: "paragraph", text: "Compare the equipment lists for each stage. For instance, heating and cooling may be optional for the seller even when the buyer\u2019s selection includes them. Find out how a delayed closing, a change of buyer or an expired listing would affect the dates." },
        { type: "heading", text: "Keep outstanding repairs visible" },
        { type: "paragraph", text: "Imagine a dishwasher begins leaking before an open house. Arrange prompt help, tell your real estate professional and keep the diagnosis, invoices and any provider decision. Ask your agent or qualified local adviser how the issue affects your obligations in the sale." },
        { type: "paragraph", text: "Address known problems directly in the transaction. A service agreement can exclude faults that predate coverage. If the parties agree to specific repairs, document the work and make the records available for the final walk-through." },
        { type: "heading", text: "Prepare a useful handoff" },
        { type: "paragraph", text: "Ask the provider for a confirmation showing the new owner, property address, dates and chosen options. If a repair is still in progress, ask who may approve further work, who pays outstanding charges and how the next appointment will be arranged." },
        { type: "callout", text: "Give the buyer the current agreement, service instructions and relevant maintenance receipts with private billing information removed. Keep your own copy of transfer or cancellation confirmation and verify when any recurring payments will end." }
      ]
    },
    {
      slug: "compare-home-warranties",
      title: "How to compare home warranty plans side by side",
      description: "Build a practical comparison using the equipment you own, the full cost over a common period and a repair scenario you can test against each contract.",
      intro: "Suppose one plan lists more appliances and another has a lower service fee. Which fits your home better? A short comparison built around your own kitchen, laundry room and mechanical equipment can answer more than a count of the listed items.",
      category: "Costs",
      tags: "comparison, plan price, service fees, limits, add-ons",
      photo: "kitchen",
      related: ["what-is-a-home-warranty", "questions-before-buying"],
      blocks: [
        { type: "heading", text: "Use the same property and time period" },
        { type: "paragraph", text: "Request written terms for the same address, start date and property type. Check the length of each contract. If one price is monthly and another is annual, total the actual payments due over a common period. Flag any difference in how many months you can request service." },
        { type: "paragraph", text: "Give each plan a column on a sheet of paper. Across the top, write the date and version of the agreement so that a later revision does not get mixed into the comparison." },
        { type: "heading", text: "Give each priority its own row" },
        { type: "list", text: "Put your most important equipment first. Name the type, location and number of units.\nRecord which parts qualify, any extra option needed and the maximum contribution.\nAdd the service fee, rules for repeat visits and any charges for work outside regular hours.\nInclude the provider\u2019s contractor selection process and what happens if nobody is available nearby.\nRecord cancellation terms, renewal timing and any notice deadline." },
        { type: "paragraph", text: "Use a question mark for missing information. Entering a zero for an unknown charge can make an incomplete quote look cheaper." },
        { type: "heading", text: "Test a real inconvenience" },
        { type: "paragraph", text: "Imagine your built-in oven fails just before a holiday. Use each contract to trace how you would report it, who diagnoses it and what happens if the part is unavailable. Check whether a replacement would include fitting it into your cabinetry." },
        { type: "paragraph", text: "Now consider a year with no service visits. Compare what you would pay in that case with what you could put aside for future repairs. The comparison should reflect how comfortable you are arranging service yourself." },
        { type: "callout", text: "Circle the two unanswered questions most likely to change your decision. Request written answers with the relevant sections before selecting a plan." }
      ]
    },
    {
      slug: "waiting-periods",
      title: "How home warranty waiting periods work",
      description: "Distinguish enrollment, payment, effective dates and service eligibility. See why the date a problem first appears can matter.",
      intro: "You enroll on a Monday, the first payment clears Tuesday and the confirmation arrives Wednesday. Which date tells you when you can request service? Some agreements have a waiting period, so you need the dates and definitions in the contract.",
      category: "Basics",
      tags: "start date, waiting period, enrollment, eligibility",
      photo: "home",
      related: ["common-exclusions", "first-time-buyers"],
      blocks: [
        { type: "heading", text: "Put four dates on one calendar" },
        { type: "paragraph", text: "A waiting period is an interval before certain benefits become available. The event that starts it can vary. Write down the order date, the date the provider received payment, the first eligible date for service and the end of the term." },
        { type: "paragraph", text: "Ask the provider to confirm the exact calendar dates in writing. Check whether the waiting period falls within the stated term and whether any optional coverage starts later. If you purchased through a home sale, find out whether the closing date controls the start." },
        { type: "heading", text: "Consider a problem that starts early" },
        { type: "paragraph", text: "Imagine your refrigerator begins losing temperature while you are waiting. You manage to move your food to safe storage and a technician becomes available the following week, after the first service date. The timing of the visit alone may tell you very little about eligibility." },
        { type: "paragraph", text: "The agreement may look at when a malfunction began, when it was detectable and what you knew about it. Preserve the first symptoms and dates, report them accurately and seek prompt help. Delaying a call until the waiting period ends could leave the original problem excluded and allow more damage." },
        { type: "heading", text: "Check changes and renewals" },
        { type: "list", text: "If closing moves, who updates the provider and issues a corrected confirmation?\nIf you add another appliance later, when do its benefits begin?\nDoes uninterrupted renewal have different rules from starting again after a gap?\nWhat is the reporting deadline for a problem discovered just before expiration?" },
        { type: "callout", text: "Make a short plan for the gap. Keep repair contacts, manufacturer warranty information and emergency funds accessible. When the final confirmation arrives, compare it with your calendar and resolve any conflicting dates promptly." }
      ]
    },
    {
      slug: "request-warranty-service",
      title: "How to request home warranty service",
      description: "Prepare a useful breakdown report, ask about authorization and fees and keep clear records from the first call through the repair.",
      intro: "The washing machine stopped partway through a load. You have a model number, an error message and a phone full of pictures. A concise report will help the service team decide who to send and what information the technician needs.",
      category: "Repairs",
      tags: "service request, diagnosis, authorization, follow-up",
      photo: "support",
      related: ["service-call-fees", "electrical-problems"],
      blocks: [
        { type: "heading", text: "Start with safety and the correct contact" },
        { type: "paragraph", text: "For a fire, suspected gas leak or immediate danger, get to safety and call 911. Never wait for a warranty response to handle an emergency. Once the situation is safe, use the service instructions in your active agreement to reach the company responsible for your plan." },
        { type: "paragraph", text: "Check the reporting deadline and whether there is a separate procedure for urgent problems. If you need an outside contractor, ask what permission and documentation you need before work starts whenever circumstances allow." },
        { type: "heading", text: "Give the provider a clear report" },
        { type: "list", text: "Confirm the property address, contract number and best way to reach you.\nName the equipment, its location and any model information you can safely obtain.\nDescribe what happened, the date it began and any message displayed.\nNote recent work, prior requests for the same problem and any access restrictions." },
        { type: "paragraph", text: "For example, tell the provider that the washer filled and stopped before the spin cycle on Saturday morning. Include the exact error code if available. Leave the cause open for the technician to investigate." },
        { type: "heading", text: "Confirm the arrangement before you hang up" },
        { type: "paragraph", text: "Ask for a reference number, the applicable fee, the name of the assigned company and the expected next contact. Check who to call if the appointment is missed or the problem gets worse." },
        { type: "paragraph", text: "At the visit, request an itemized explanation of the diagnosis and any work requiring separate approval. Confirm which costs remain yours before agreeing to nonurgent extras. If a part is on order, ask who will schedule installation." },
        { type: "callout", text: "Save the invoice with the completion date, parts installed and follow-up instructions. If the problem returns, refer to the first request and ask about the deadline for reporting a recurring issue." }
      ]
    },
    {
      slug: "read-a-contract",
      title: "How to read a home warranty contract",
      description: "Review the agreement page by page with a sample dishwasher repair. Find definitions, limits, service rules, renewal dates and cancellation terms.",
      intro: "A long service agreement is easier to read with one question in mind. If the dishwasher stops draining next month, what would you actually do? Trace the answer through the document and mark the sections you would need on a busy evening.",
      category: "Basics",
      tags: "contract language, terms, exclusions, cancellation, renewal",
      photo: "homeowners",
      related: ["questions-before-buying", "coverage-limits"],
      blocks: [
        { type: "heading", text: "Check that you have the right version" },
        { type: "paragraph", text: "Start with the schedule or confirmation page. Match the property address, plan name, selected options, fees and dates to your written quote. Look for state-specific pages and amendments that change the main text. Ask for any referenced documents that are missing." },
        { type: "paragraph", text: "Make sure you know which company is responsible for performing the agreement and which handles service calls. The company selling a plan may give you a different contact for repairs." },
        { type: "heading", text: "Read the definitions with the equipment list" },
        { type: "paragraph", text: "Find dishwasher in the contents or use the document search. Note whether the contract lists eligible components individually or describes a broad category followed by exceptions. Look up defined terms such as breakdown, normal wear and pre-existing condition." },
        { type: "paragraph", text: "Return to the example. A failed drain pump, a filter that needs cleaning and a blockage in a household drain could all leave standing water in the tub. Follow the appliance, maintenance and plumbing sections to see how each cause might be handled." },
        { type: "heading", text: "Mark what happens after diagnosis" },
        { type: "list", text: "Find who selects the contractor and gives approval for the repair.\nCheck how service fees, payment limits and extra labor are calculated.\nRead the rules for a replacement or payment when repair is impractical.\nLocate the review process and deadlines if you disagree with a decision." },
        { type: "heading", text: "Read the last pages now" },
        { type: "paragraph", text: "Look for automatic renewal, notice requirements, cancellation methods, possible fees and how a refund would be calculated. Copy important deadlines into your calendar and set reminders early enough to respond." },
        { type: "callout", text: "Write the relevant page numbers next to your dishwasher example. If two sections appear to conflict, ask the provider to explain in writing which provision applies to your address and plan." }
      ]
    },
    {
      slug: "plumbing-problems",
      title: "Common plumbing problems in American homes",
      description: "Identify clues to a running toilet, slow drain or hidden leak. Learn when to seek urgent help and what to record for a service request.",
      intro: "A higher water bill, a toilet that refills late at night and a damp spot under a sink are easy to notice at different times. Keeping a short record can help a plumber decide whether the clues belong together.",
      category: "Repairs",
      tags: "plumbing, leaks, drains, toilets, water use",
      photo: "plumbing",
      related: ["water-heater-repairs", "warranty-vs-insurance"],
      blocks: [
        { type: "heading", text: "Act quickly on water or sewage" },
        { type: "paragraph", text: "If water is spreading, get urgent plumbing help. Stay out of standing water near electrical equipment. If sewage comes up through a drain, stop using water and flushing toilets, keep people and pets away and contact your local wastewater utility or an appropriate emergency professional." },
        { type: "paragraph", text: "Protecting people comes first. Once it is safe, notify the relevant service provider and insurer promptly. Record when you noticed the problem and photograph damage only from a safe location." },
        { type: "heading", text: "Look for leaks you might miss" },
        { type: "paragraph", text: "A worn toilet flapper can let water escape from the tank into the bowl. For a standard tank toilet, EPA WaterSense suggests adding a few drops of food coloring to the tank. Wait ten minutes without flushing. Color appearing in the bowl indicates a leak. Flush immediately after checking to prevent stains." },
        { type: "paragraph", text: "For unexplained increases in usage, compare two readings from a safely accessible meter two hours apart while no one uses water. Remember automatic irrigation and ice makers. If the meter changes with all water use paused, ask your utility or plumber to investigate." },
        { type: "heading", text: "Describe the location and timing" },
        { type: "list", text: "Does the sink drain slowly every time or only while another fixture is running?\nIs the moisture visible at a connection, underneath the cabinet or on a ceiling below?\nIs a single drain affected, or have several fixtures changed at once?" },
        { type: "paragraph", text: "Report what you already observed without recreating a leak. Include any earlier repair dates and the location of nearby shared lines if known." },
        { type: "callout", text: "Ask the provider to separate the plumbing repair from the cost of reaching the pipe and restoring the area afterward. Check any restrictions on exterior lines, drain clearing and damage to cabinets or flooring." }
      ]
    },
    {
      slug: "electrical-problems",
      title: "Common electrical problems and warning signs at home",
      description: "Recognize warning signs such as flickering lights and repeated breaker trips, know when to get help and prepare a useful report for an electrician.",
      intro: "Lights dim when the microwave runs. An outlet has a dark mark around it. A breaker trips again. Each of these observations can help an electrician, and none requires you to open the panel or reproduce the problem.",
      category: "Repairs",
      tags: "electrical, breakers, wiring, outlets, home safety",
      photo: "electrical",
      related: ["request-warranty-service", "seasonal-maintenance"],
      blocks: [
        { type: "heading", text: "Recognize when to get out" },
        { type: "callout", text: "If you see smoke or flames, suspect an electrical fire or face immediate danger, leave the home, stay outside and call 911 from a safe location. Keep away from standing water near electrical devices and never touch exposed wiring." },
        { type: "paragraph", text: "A buzzing receptacle, a discolored wall plate, recurring flicker or a breaker that trips repeatedly deserves prompt attention. Stop using the affected equipment and contact a qualified electrician. Avoid touching a suspect outlet to see if it feels warm. Leave any damaged cord or device alone." },
        { type: "heading", text: "Give the electrician a timeline" },
        { type: "paragraph", text: "Think about what was happening when you first noticed the problem. A brief list can help distinguish a pattern involving one appliance from a wider issue. Use what you remember without turning equipment back on to investigate." },
        { type: "list", text: "Which rooms, outlets or lights seemed affected?\nDid several devices lose power at the same time?\nHad any new appliance, renovation or electrical work preceded the change?\nDid your utility report a wider outage at the time?" },
        { type: "paragraph", text: "Never bypass a protective device or repeatedly reset a breaker. Avoid using an extension cord to run a major appliance from another room. A professional can determine whether the issue involves the appliance, wiring, circuit capacity or another cause." },
        { type: "heading", text: "Separate the repair from an upgrade" },
        { type: "paragraph", text: "Once urgent safety needs are handled, contact the warranty provider using the agreement\u2019s instructions. Tell the provider about any emergency work and keep the electrician\u2019s report. Ask how authorization and review apply under those circumstances." },
        { type: "paragraph", text: "A failed outlet, a problem inside the microwave and a proposed new circuit can fall under different terms. Request an itemized explanation of what restores function and what changes the electrical capacity of the house. Keep the completed work record with your home documents." }
      ]
    },
    {
      slug: "seasonal-maintenance",
      title: "Seasonal home maintenance tips for homeowners",
      description: "Plan HVAC service, check for water waste and keep laundry and safety routines on track with a practical four-season calendar.",
      intro: "Use the first warm afternoon or the first cool night as a cue to look after the systems you will rely on next. Shift this calendar to match your local weather, the equipment you own and its manufacturer\u2019s instructions.",
      category: "Maintenance",
      tags: "seasonal checklist, HVAC, filters, leaks, dryer safety",
      photo: "laundry-room",
      related: ["ac-stops-working", "plumbing-problems"],
      blocks: [
        { type: "heading", text: "Spring brings cooling back into use" },
        { type: "paragraph", text: "Book a professional cooling check before the first sustained heat. Ask the technician to review airflow, controls and drainage. Have them show you which filter fits and how to inspect it safely. Set a monthly reminder to check it and follow your equipment instructions for cleaning or replacement." },
        { type: "paragraph", text: "As outdoor watering resumes, look for drips at hose connections and water pooling around irrigation heads. Record the location of anything unusual so it is easy to find again." },
        { type: "heading", text: "Summer makes water use easier to see" },
        { type: "paragraph", text: "Compare recent water bills with the same season last year. Allow for extra visitors and irrigation. Check toilet tanks for silent leaks and look under sinks for dampness when the area is safe. Ask your utility whether it can alert you to unusual water use." },
        { type: "heading", text: "Fall is a good time to prepare for colder nights" },
        { type: "paragraph", text: "Arrange heating service before cold weather arrives. Ask a qualified professional about any changes in noise, airflow or room temperatures since last season. In areas that freeze, plan to have outdoor irrigation equipment prepared for winter before the first hard freeze." },
        { type: "heading", text: "Winter is a chance to review indoor routines" },
        { type: "list", text: "Test smoke alarms monthly throughout the year, following the manufacturer\u2019s instructions.\nClean the dryer lint filter before and after each load. Arrange professional attention if drying takes longer or the vent needs cleaning.\nReview water heater maintenance instructions and schedule professional service for your model as needed." },
        { type: "heading", text: "Keep a record you can use" },
        { type: "paragraph", text: "Take a photo of each service receipt and name it with the date and equipment. Record who performed the work, what changed and when the next check is due. Routine care can be a separate expense even if you have a home warranty." }
      ]
    },
    {
      slug: "questions-before-buying",
      title: "Questions to ask before buying a home warranty",
      description: "Take these questions to a provider to confirm eligibility, repair rules, costs, exclusions and renewal terms before deciding whether to buy.",
      intro: "A good conversation with a provider should leave you able to explain the agreement to someone else in your household. Bring your equipment list, one example of a repair you worry about and a place to write down page numbers.",
      category: "Buying & selling",
      tags: "shopping, quotes, plan questions, eligibility, renewal",
      photo: "living",
      related: ["compare-home-warranties", "read-a-contract"],
      blocks: [
        { type: "heading", text: "Does the plan fit my home?" },
        { type: "list", text: "Which agreement applies to my address and property type? Can I review it before paying?\nWho is responsible for providing service, and how can I verify that company with the appropriate state agency?\nWhich units qualify if I have a detached garage, a second refrigerator or shared heating equipment?\nWhen can I first request service? How do inspection findings and earlier repairs affect eligibility?" },
        { type: "heading", text: "What would I pay in a difficult year?" },
        { type: "paragraph", text: "Ask for the total price over the term, including options and any charges associated with a payment schedule. Ask what you would owe if the first visit reveals an excluded problem. Check how the provider counts repeat visits, unrelated problems and multiple trades." },
        { type: "paragraph", text: "Try a specific example. Suppose the refrigerator\u2019s cooling system fails and a replacement is proposed. Ask how the payment limit works, which features the replacement must have and who pays to deliver it and remove the old unit." },
        { type: "heading", text: "What happens when I need help?" },
        { type: "list", text: "How do I report an urgent problem outside normal office hours?\nWho finds a contractor, and what if no one nearby can come promptly?\nWhat permission do I need to arrange my own repair?\nHow can I get the diagnosis and request a review of a decision?" },
        { type: "heading", text: "How will the agreement end?" },
        { type: "paragraph", text: "Find out whether renewal is automatic, how you will learn about price changes and what notice is required to cancel. If you might move, ask whether the remaining term can transfer to a buyer." },
        { type: "callout", text: "Ask for written confirmation of any answer that affects your decision. Compare the full agreement with your existing manufacturer warranties and the option of setting aside your own repair fund. Leave unresolved questions visible until you have the details." }
      ]
    }
  ];

  // src/guides.mjs
  var heading = (text) => ({ type: "heading", text });
  var paragraph = (text) => ({ type: "paragraph", text });
  var list = (...lines) => ({ type: "list", text: lines.join("\n") });
  var callout = (text) => ({ type: "callout", text });
  var faq = (title, text) => ({ type: "faq", title, text });
  var guides = [
    {
      slug: "air-conditioning",
      title: "Air conditioning",
      category: "Systems",
      photo: "ac",
      description: "Compare AC coverage for compressors, fans and refrigerant. Learn what to record when your air conditioner runs but the house stays warm.",
      intro: "An air conditioner moves heat outdoors and removes moisture from the air. If air still comes through the vents, the blower may be doing its job even when the cooling system needs attention.",
      related: ["ductwork", "heating"],
      blocks: [
        heading("When the thermostat never reaches its setting"),
        paragraph("A central system relies on an indoor coil, an outdoor unit and a circuit of refrigerant between them. Restricted airflow, a fan that stops turning or a refrigerant leak can all leave rooms warm. A technician can check airflow and the refrigerant circuit before recommending parts."),
        heading("Look past the AC listing"),
        list(
          "Match your equipment to the agreement. A fixed mini-split may qualify under terms that exclude a portable or window unit.",
          "Look for the compressor, fan motors and coils among the eligible parts. Check for a separate allowance for refrigerant and exclusions for the lines that carry it.",
          "If only one unit fails, ask who pays for changes needed to make the indoor and outdoor equipment work together."
        ),
        heading("Preparing for a cooling visit"),
        paragraph("Record the thermostat setting, actual room temperature and which rooms feel warm. Tell the provider how many units you have and which one serves that area. Ask about the service fee and authorization before booking a contractor."),
        callout("Keep a record of filter changes and seasonal HVAC visits. Follow the filter instructions for your system and leave refrigerant testing to a qualified technician."),
        heading("Common questions"),
        faq("Does a warm upstairs mean the AC needs replacing?", "One uncomfortable floor may point to air distribution or a separate zone. Tell the technician if other floors are cooling normally."),
        faq("Can I request a seasonal tune-up?", "Look for a maintenance benefit in writing. A breakdown agreement may exclude routine cleaning and filter changes.")
      ]
    },
    {
      slug: "heating",
      title: "Heating systems",
      category: "Systems",
      photo: "hvac",
      description: "Find the heating equipment named in a home warranty, from a furnace to a heat pump or boiler. Know what to mention when the heat cuts out.",
      intro: "Furnaces send warm air through ducts. Boilers deliver heat through water or steam, while a heat pump can move heat into the house and reverse direction for cooling. Start with the type you have.",
      related: ["air-conditioning", "ductwork"],
      blocks: [
        heading("What happens when the heat starts?"),
        paragraph("A furnace might run its blower without producing heat, or it might shut down soon after starting. A technician can check the ignition system, controls and airflow. With a boiler, a cold room may lead the technician to check how hot water circulates to that part of the house."),
        callout("If you smell gas, leave without operating switches or using a phone indoors. If a carbon monoxide alarm sounds, get everyone outside immediately. In either emergency, call 911 from a safe location and wait for clearance to return."),
        heading("Find the right equipment entry"),
        list(
          "For forced air, check whether the agreement includes the blower motor, igniter and controls.",
          "For a boiler, ask about the circulating pump and any separate limit for hot water or steam heat.",
          "Read the exclusions for chimneys, vent pipes and fuel storage tanks. These can fall outside a heating repair."
        ),
        heading("Service and seasonal care"),
        paragraph("Give the provider your fuel type, the affected rooms and any visible thermostat message. Ask who can authorize a visit. Have heating equipment professionally inspected before the heating season and follow the manufacturer\u2019s filter schedule where applicable."),
        heading("Common questions"),
        faq("My heat pump still cools. Which section applies?", "Report which mode failed. Ask how the contract handles shared components and parts used only for one mode."),
        faq("Does a working furnace qualify for an efficiency upgrade?", "An agreement for mechanical failures may leave efficiency upgrades to the homeowner. Ask about any equipment changes required for an approved repair.")
      ]
    },
    {
      slug: "plumbing",
      title: "Plumbing",
      category: "Systems",
      photo: "plumbing",
      description: "See how a home warranty may treat pipe leaks, drain stoppages and wall access. Prepare helpful details for a plumbing service request.",
      intro: "Supply lines carry fresh water to your fixtures. Drain lines carry used water away. Knowing when a puddle appears helps a plumber distinguish a supply leak from a problem on the drain side.",
      related: ["water-heaters", "garbage-disposals"],
      blocks: [
        heading("Where and when did you see water?"),
        paragraph("A damp cabinet after the sink drains tells a different story from a steady drip while the faucet is off. A slow bathroom sink may involve a single drain, while several fixtures backing up together can point to a shared line. Avoid running more water to recreate a leak."),
        heading("Separate the repair into three questions"),
        list(
          "What failed? Look for interior water lines, drainpipes and valves. A sink basin or worn caulk may be excluded even when a leaking pipe qualifies.",
          "Can the plumber reach it? Check the terms for opening a wall, working through a slab and restoring finished surfaces.",
          "What caused the blockage? Some agreements require an accessible cleanout and exclude root intrusion or foreign objects."
        ),
        heading("Give the plumber a useful starting point"),
        paragraph("Describe the affected fixtures and any visible damage. Tell the provider if water is still escaping and ask about urgent service procedures. Keep photos if safe to take and check which work needs approval before repairs begin."),
        callout("Periodically check under sinks and around toilets for new moisture. A running toilet or persistent drip is worth investigating before it becomes a larger water bill."),
        heading("Common questions"),
        faq("Will a pipe repair include a damaged vanity?", "Cabinet damage is a separate expense. Review the provisions for resulting damage and ask for an itemized estimate."),
        faq("Does coverage extend to the sidewalk?", "Look for the boundary in the plumbing section. Exterior water and sewer lines may require a separate option.")
      ]
    },
    {
      slug: "electrical",
      title: "Electrical systems",
      category: "Systems",
      photo: "electrical",
      description: "Learn what to ask about wiring, outlets, breakers and panel repairs. Recognize the difference between a component failure and a capacity upgrade.",
      intro: "The electrical panel distributes power to individual circuits. A breaker can interrupt power to protect a circuit, so a trip alone does not establish that the breaker failed.",
      related: ["ceiling-fans", "garage-door-openers"],
      blocks: [
        heading("A room loses power"),
        paragraph("A group of dead outlets, a flickering fixture and a single appliance that will not turn on give an electrician different clues. Note which lights and outlets were affected and whether a high-demand appliance was running when the problem began."),
        callout("Stop using a hot, discolored or buzzing outlet. Leave repeated trips and panel work to a qualified electrician. Never remove the panel cover to take a photo for a service request."),
        heading("Repair, overload or upgrade?"),
        list(
          "An agreement may include a failed breaker, an outlet, a wall switch or permanent wiring inside the home.",
          "An overloaded circuit can trip while every component is working. Check how the agreement handles overloads and capacity changes.",
          "Look for separate provisions on generator wiring, solar equipment, permits and work required to meet electrical codes."
        ),
        heading("Getting the right service"),
        paragraph("Tell your provider if the issue affects a single appliance, several rooms or an outside structure. Ask which trade to request and whether a second service fee applies if the first technician refers you elsewhere."),
        paragraph("During ordinary use, watch for plugs that fit loosely and outlet covers that show heat damage. Ask an electrician to evaluate recurring warning signs promptly."),
        heading("Common questions"),
        faq("Would a new EV charger count as a panel repair?", "Adding charging capacity is an installation project. Ask for its cost separately if an electrician also identifies a failed panel component."),
        faq("What if the wiring runs through concrete?", "Look for access and restoration limits. Ask how much of the wall opening and finish work the provider would authorize.")
      ]
    },
    {
      slug: "water-heaters",
      title: "Water heaters",
      category: "Systems",
      photo: "water-heater",
      description: "Understand water heater repair questions for tank and tankless units, including heating elements, leaks, equipment size and replacement costs.",
      intro: "A storage water heater keeps a supply of hot water ready. A tankless unit heats water as it flows. The difference matters when you are describing a cold shower or comparing contract language.",
      related: ["plumbing", "heating"],
      blocks: [
        heading("Running out of hot water"),
        paragraph("A tank that used to handle morning showers may now run cold halfway through the first one. An electric heating element or thermostat could be involved. If demand recently increased, the unit\u2019s capacity may also explain the change. Water on the floor calls for a separate check of the tank and its connections."),
        heading("Read the equipment description closely"),
        list(
          "Confirm the type, fuel source and capacity. Some agreements set a maximum tank size or specify which tankless models qualify.",
          "Check for the tank, heating elements, controls and circulating pump. Ask whether an expansion tank appears in the same section.",
          "Look for exclusions for venting, flues and secondary storage tanks. Ask about permits and installation changes if replacement becomes necessary."
        ),
        heading("Requesting a diagnosis"),
        paragraph("Tell your provider whether every tap is affected, when hot water runs out and whether there is a visible leak. Share any displayed error code. Ask how to handle an active leak promptly and who must approve work."),
        callout("Use the maintenance schedule for your exact heater. Ask a professional about sediment control for a storage tank or scale removal for a tankless unit. Keep the service record."),
        heading("Common questions"),
        faq("Only the shower is cold. Is the heater failing?", "Hot water elsewhere is a useful clue. Ask whether the plumber should inspect the shower valve before evaluating the heater."),
        faq("What if my heater also warms the house?", "Check the space-heating section as well. A combined system can have a different limit from a unit supplying only household hot water.")
      ]
    },
    {
      slug: "refrigerators",
      title: "Refrigerators",
      category: "Kitchen",
      photo: "fridge",
      description: "Check home warranty terms for refrigerator cooling parts, ice makers and extra units. Learn what to record when food is no longer staying cold.",
      intro: "Your refrigerator removes heat from the food compartments and releases it into the room. The light and display can still work while a cooling or airflow problem allows the temperature to rise.",
      related: ["dishwashers", "electrical"],
      blocks: [
        heading("Which compartment is warming up?"),
        paragraph("If the freezer stays cold while the refrigerator warms up, airflow between compartments may be restricted. If both compartments are warming, a technician may check the compressor and controls. An appliance thermometer gives you a more useful reading than the dial setting alone."),
        callout("The FDA recommends keeping the refrigerator at 40\xB0F or below and the freezer at 0\xB0F. Protect perishable food promptly. If you cannot tell how long perishables have been above 40\xB0F, discard them."),
        heading("Check the appliance and its extras"),
        list(
          "Look for cooling components such as the compressor, fan motors and temperature controls.",
          "Confirm how the agreement treats an integrated ice maker and water dispenser. Replacement water filters may count as maintenance.",
          "A garage refrigerator, standalone freezer or wine cooler may need its own listing or optional coverage."
        ),
        heading("While arranging service"),
        paragraph("Report both compartment temperatures, when they changed and any error message. Mention whether the appliance is built into cabinetry. Ask the provider to confirm service authorization before arranging a visit."),
        paragraph("Keep interior vents clear when putting away groceries. Check door seals for debris and follow the model\u2019s instructions for cleaning accessible coils."),
        heading("Common questions"),
        faq("Does a cooling repair include spoiled groceries?", "Look for food loss in the provisions for secondary expenses. Some agreements exclude spoiled food even when the cooling repair qualifies."),
        faq("What if only the ice maker stopped?", "Describe whether the dispenser still supplies water. Ask where the agreement draws the line between the appliance and the household supply line.")
      ]
    },
    {
      slug: "ovens-ranges",
      title: "Ovens & ranges",
      category: "Kitchen",
      photo: "kitchen",
      description: "Review oven and range coverage for heating elements, igniters and sensors. Learn what to ask about a cooktop, wall oven or separate warming drawer.",
      intro: "A range combines a cooktop and an oven. In a kitchen with a wall oven and a separate cooktop, those same cooking functions may belong to two different appliances on your agreement.",
      related: ["microwaves", "electrical"],
      blocks: [
        heading("Which cooking function failed?"),
        paragraph("A working broiler and a cold bake cycle give a technician a useful starting point. In an electric oven, the bake element may need testing. In a gas oven, ignition can be a concern. An oven that heats but cooks unevenly may need its temperature sensor or controls checked."),
        callout("If you smell gas, leave immediately. Avoid switches, flames and phone use inside. Call 911 from a safe location and follow emergency instructions before arranging appliance service."),
        heading("Review the appliance list"),
        list(
          "Look for the installed oven, range and cooktop. Check the entries for elements, ignition parts and temperature controls.",
          "Check whether a separate warming drawer has its own listing. Some contracts exclude drawers installed outside the oven or range.",
          "Ask how the provider distinguishes a functional failure from a cosmetic scratch or accidental damage to the cooking surface."
        ),
        heading("Preparing for a repair visit"),
        paragraph("Share the fuel type, model and the mode that failed. For double ovens, identify the upper or lower chamber. Ask about approval for removing a built-in appliance and any cabinet changes needed for replacement."),
        paragraph("After surfaces cool, follow the manual\u2019s instructions for spill cleanup. Check which products are appropriate for the cooktop finish and oven lining."),
        heading("Common questions"),
        faq("The oven clock works. Why is the oven cold?", "The display and heating parts have different jobs. Tell the technician whether the oven starts preheating or shows a fault code."),
        faq("Do I need two requests for a separate cooktop and oven?", "Identify each model and symptom to your provider. Confirm the number of requests and service fees before scheduling.")
      ]
    },
    {
      slug: "dishwashers",
      title: "Dishwashers",
      category: "Kitchen",
      photo: "kitchen",
      description: "Understand dishwasher coverage for drain pumps, controls and wash components. See why a slow kitchen sink matters when a dishwasher stops draining.",
      intro: "A dishwasher circulates water through spray arms to wash dishes, then pumps the used water out. A problem at the sink connection can leave water in the tub even if the dishwasher itself still works.",
      related: ["garbage-disposals", "plumbing"],
      blocks: [
        heading("Water left after a cycle"),
        paragraph("A small amount of water in the filter area can be normal on some models. Water across the tub floor after a completed cycle deserves attention. Possible causes include a blocked filter, a restricted drain hose, a jammed drain pump or an obstruction where the hose meets the disposal."),
        heading("Where the repair may fall"),
        list(
          "For an installed dishwasher, check the appliance terms for the drain pump, wash motor and electronic controls.",
          "A blocked household drain may fall under plumbing terms. Find out whether a separate service request would be needed.",
          "Routine filter cleaning or clearing debris may be excluded. If the machine is portable, confirm that it meets the installation requirements."
        ),
        heading("What to tell the provider"),
        paragraph("Describe how much water remains, whether the cycle completed and whether the sink also drains slowly. Mention any recent disposal replacement. Ask which technician to arrange before authorizing work."),
        callout("Check your manual for the filter type. Clean a user-removable filter as directed and load dishes so the spray arms can turn freely."),
        heading("Common questions"),
        faq("Should I run another cycle if water leaked onto the floor?", "Stop using the dishwasher and report the leak. Describe when water escaped during the previous cycle without trying to reproduce it."),
        faq("My dishwasher drains, but the dishes still come out dirty. What should I report?", "Mention the cycle used, whether both racks are affected and any change in spray sounds. These details help separate loading or cleaning issues from a circulation problem.")
      ]
    },
    {
      slug: "microwaves",
      title: "Built-in microwaves",
      category: "Kitchen",
      photo: "kitchen",
      description: "See how microwave installation type affects home warranty questions. Check heating parts, door safety, service access and combination oven terms.",
      intro: "A microwave uses a component called a magnetron to produce the energy that heats food. The light, fan and turntable can appear to work normally even when a meal comes out cold.",
      related: ["ovens-ranges", "electrical"],
      blocks: [
        heading("When a microwave runs without heating"),
        paragraph("The selected power level and operating mode affect how the oven heats. A technician can review the controls, door safety switches and heating components. A recent installation or a display message may also offer clues."),
        callout("Stop using a microwave with a damaged latch, hinge, door or seal. Contact the manufacturer or a qualified technician. Never remove the outer cover. High-voltage parts can be dangerous even after the oven is unplugged."),
        heading("What counts as built-in?"),
        list(
          "Give the provider the model and installation type. An over-the-range microwave, a drawer model and a countertop unit placed on a shelf can have different eligibility.",
          "Look for the magnetron, turntable motor and controls in the component terms. Check exclusions for accidental damage.",
          "If the microwave includes a range hood, ask whether exhaust functions fall under a separate fan provision."
        ),
        heading("Service access and care"),
        paragraph("Report which functions stopped working and any code you saw. Mention trim around the unit and ask if removal and reinstallation need advance approval. For routine care, wipe food residue from the interior and door edges as the manual directs."),
        heading("Common questions"),
        faq("Will a countertop microwave qualify with a trim kit?", "Show the provider the installation guide and model number. A trim kit alone may not meet the agreement\u2019s definition of a built-in appliance."),
        faq("What if the microwave shares controls with a wall oven?", "Identify the combination model and the affected cooking mode. Ask which appliance limit applies to shared controls and whether both sections need inspection.")
      ]
    },
    {
      slug: "clothes-washers",
      title: "Clothes washers",
      category: "Laundry",
      photo: "laundry",
      description: "Compare washer terms for motors, drain pumps and accessories. Learn what a wet load, standing water or a stalled spin cycle can tell a technician.",
      intro: "A washer fills, moves the load through water, drains and spins moisture out of the fabric. Two loads of soaking wet towels can point to different problems depending on how much water remains in the tub.",
      related: ["clothes-dryers", "plumbing"],
      blocks: [
        heading("Did the tub empty?"),
        paragraph("A drum full of water may point to a restricted drain hose, a clogged pump filter or a pump problem. An empty drum with heavy, wet laundry could reflect a low spin setting or an unbalanced load. A technician can check the drive system if the drum repeatedly fails to spin."),
        heading("Check the machine and the connections"),
        list(
          "Look for the drive motor, drain pump and electronic controls in the washer terms.",
          "Ask where the appliance coverage ends and household plumbing begins. A backed-up laundry drain can require a plumber.",
          "Check for exclusions for maintenance, accessory storage pedestals and drawers. Ask who handles access to a stacked unit."
        ),
        heading("Before a technician arrives"),
        paragraph("Tell the provider whether the washer is front-loading or top-loading, the stage where it stopped and any error code. Mention a locked door or water in the drum. Ask how to prepare for access and leave any heavy lifting to the service team."),
        callout("Follow load-size guidance and use the detergent type your machine requires. Check the manual before cleaning a drain filter, since access varies by model."),
        heading("Common questions"),
        faq("The problem only happens with a bulky blanket. What should I check?", "Compare the item with the washer\u2019s capacity and cycle guidance. A bulky item may prevent the load from balancing during spin."),
        faq("Would a washer repair cover damaged flooring?", "Ask about resulting damage separately. Keep a record of the leak and ask which costs the appliance repair authorization includes.")
      ]
    },
    {
      slug: "clothes-dryers",
      title: "Clothes dryers",
      category: "Laundry",
      photo: "laundry-room",
      description: "Review clothes dryer coverage for heating and tumbling problems. Understand why vent cleaning and machine repairs can fall under different terms.",
      intro: "A vented dryer tumbles laundry through warm air and sends damp air outdoors. A ventless model collects or drains condensed moisture. The drying method helps narrow down why a load stayed damp.",
      related: ["clothes-washers", "electrical"],
      blocks: [
        heading("A full cycle leaves clothes damp"),
        paragraph("If the drum turns without heat, a technician may inspect an electric heating element, a gas ignition component or a temperature control. If clothes feel warm and wet, restricted airflow may be a concern. Laundry that was unusually wet coming out of the washer can also take longer to dry."),
        callout("A blocked lint path is a fire hazard. Clean the lint filter before and after each load. Stop using a dryer that overheats or smells scorched and arrange a professional assessment."),
        heading("Compare the dryer with its vent"),
        list(
          "Confirm the dryer type and look for the drum motor, belt and heating components in the appliance section.",
          "Read the provisions for exhaust ducts and vent cleaning. An agreement can exclude the vent even if it includes the dryer.",
          "Look for separate exclusions for accessory stands and storage drawers."
        ),
        heading("Requesting service"),
        paragraph("Give the provider the fuel source, drying method and cycle setting. Note when drying times changed and when the vent was last professionally cleaned. Ask if a vent inspection and an appliance diagnosis require different appointments."),
        heading("Common questions"),
        faq("Should I describe a heat-pump dryer differently?", "Yes. Mention that it uses a heat pump and report any filter or water-container messages. Confirm that your specific dryer type qualifies."),
        faq("Will a replacement match my washer?", "Ask how the agreement defines comparable features. Confirm the finish, dimensions, stacking compatibility and installation costs before accepting a replacement.")
      ]
    },
    {
      slug: "garage-door-openers",
      title: "Garage door openers",
      category: "Extras",
      photo: "garage",
      description: "Compare garage door opener coverage with terms for springs, tracks and door panels. Learn what to report when a door reverses or stops moving.",
      intro: "The electric opener moves the door while springs counterbalance its weight. The motor, the door itself and the hardware that guides it may each have different treatment in a service contract.",
      related: ["electrical", "ceiling-fans"],
      blocks: [
        heading("When the door stops or reverses"),
        paragraph("A door that starts down and immediately reverses may have an obstruction in the path of its safety sensors. If the motor runs but the door stays still, the technician may need to inspect the drive and door hardware. A problem limited to one remote is another useful clue."),
        callout("Keep people clear of a malfunctioning door. Never bypass the safety sensors or adjust springs or cables yourself. Leave tensioned hardware to a trained garage door technician."),
        heading("Read the opener provision"),
        list(
          "Look for the electric motor, drive mechanism and opener controls. Ask about safety sensors and wireless accessories.",
          "Check the wording for extension and torsion springs. Some agreements specifically include them.",
          "The door panels, rollers, guides and tracks can be excluded even when the opener qualifies."
        ),
        heading("Preparing for service"),
        paragraph("Tell the provider whether the problem appeared with the wall control, a remote or both. Mention any blinking lights, a crooked door or an inaccessible vehicle. Ask about authorization and the cost of inspecting hardware outside the opener."),
        paragraph("Follow the manufacturer\u2019s schedule for testing the reversing mechanism on a working door. Stop using the opener and arrange service if a safety test fails."),
        heading("Common questions"),
        faq("Does an opener listing include a detached garage?", "Check the agreement\u2019s property definition and the number of eligible garages. Identify the garage location when you request help."),
        faq("We have two garage doors. Which details matter?", "Identify the affected bay and opener model. If multiple doors failed together, mention that to the provider before scheduling separate visits.")
      ]
    },
    {
      slug: "ceiling-fans",
      title: "Ceiling fans",
      category: "Extras",
      photo: "electrical",
      description: "Check the terms for a ceiling fan motor, controls and light kit. Learn what symptoms to describe when the blades stop or the fan starts wobbling.",
      intro: "A ceiling fan circulates air around a room. Its motor, speed controls and light kit do different jobs, so a working light can leave you with a fan that still will not spin.",
      related: ["electrical", "air-conditioning"],
      blocks: [
        heading("What changed in the room?"),
        paragraph("A hum without movement can point to a control or motor problem. A new wobble can involve blade balance, loose hardware or the mounting point. If the fan and other lights in the room lose power together, an electrician may need to check the circuit."),
        heading("Check where the fan appears"),
        list(
          "Look under ceiling fans or electrical equipment for a fixed fan motor and speed controls. Ask whether a receiver or handheld remote is included.",
          "Check the treatment of an integrated light kit and replaceable bulbs. Burned-out bulbs may count as routine upkeep.",
          "Check location requirements for outdoor fans and whether the agreement covers the mounting support or installation corrections."
        ),
        heading("Reporting a problem safely"),
        paragraph("Turn off a fan that shakes or feels insecure and stay clear of it. Tell the provider the room, approximate ceiling height and whether you use a remote, pull chain or wall control. Ask about access equipment for a high ceiling before the appointment."),
        callout("For ordinary care, switch the fan off, wait for the blades to stop and follow the manufacturer\u2019s dusting instructions. Get help with hard-to-reach fans."),
        heading("Common questions"),
        faq("My fan works from the wall but the remote has stopped. Is the motor broken?", "A working wall control suggests the motor can still operate. Report which functions fail and check the remote battery guidance in your manual."),
        faq("Does the same entry include a bathroom exhaust fan?", "A bathroom fan moves air out of the room through a vent. Look for an exhaust fan entry and check the terms for the connected vent separately.")
      ]
    },
    {
      slug: "garbage-disposals",
      title: "Garbage disposals",
      category: "Kitchen",
      photo: "plumbing",
      description: "Learn how disposal motor failures, jams and sink backups differ. Check the plumbing and appliance terms before requesting service for a disposal.",
      intro: "A disposal uses a motor and grinding assembly to break down food scraps before water carries them into the drain. A slow sink can involve the disposal, the drain line or both.",
      related: ["plumbing", "dishwashers"],
      blocks: [
        heading("A hum, a leak or a slow drain?"),
        paragraph("A motor that hums without grinding may be jammed. Water inside the cabinet can come from a connection, the sink mounting point or the disposal body. If the dishwasher drains through the disposal, a blockage at that connection can also affect the wash cycle."),
        callout("Switch off a stalled disposal and never put your hands inside. If water is near electrical parts, stay clear of the equipment and seek qualified help."),
        heading("Check the cause and location"),
        list(
          "Look for the installed disposal under plumbing or kitchen equipment. The motor and grinding mechanism may be eligible for a wear-related failure.",
          "An object lodged in the unit may fall under a misuse or physical damage exclusion. Ask how the provider handles clearing a jam.",
          "A blockage farther along the pipe may fall under drain stoppage terms, with separate access requirements."
        ),
        heading("A useful description for the service call"),
        paragraph("Tell your provider whether the unit was silent, hummed or made a grinding noise. Mention any sink backup, recent installation or dishwasher drainage trouble. Ask whether a plumber can assess both the appliance and drain under one request."),
        paragraph("For a working unit, follow its food restrictions, use cold water as the manufacturer directs and keep grease and cooking fat out of the drain."),
        heading("Common questions"),
        faq("Does an odor mean the motor is failing?", "Food residue can build up around the splash guard and grinding chamber. Follow the cleaning instructions for your model and report any continuing performance problem."),
        faq("Is water under the sink enough to identify the repair?", "Several connections share the same cabinet. Record where you first saw water and leave the diagnosis to the technician.")
      ]
    },
    {
      slug: "ductwork",
      title: "Ductwork",
      category: "Systems",
      photo: "ducts",
      description: "Learn which duct leaks, breaks and connections to look for in a home warranty. Ask about access, insulation, cleaning and airflow concerns.",
      intro: "Supply ducts carry conditioned air to rooms. Return ducts carry air back to the equipment. A loose connection along either path can affect comfort even when heating and cooling equipment starts normally.",
      related: ["air-conditioning", "heating"],
      blocks: [
        heading("When one room feels different"),
        paragraph("A room that stays warmer in summer and colder in winter may have a disconnected branch, a kink in flexible ductwork or a blocked register. Longstanding uneven temperatures can also reflect duct design. An HVAC technician can inspect connections and measure airflow to narrow down the cause."),
        heading("Follow the duct from the unit to the room"),
        list(
          "Check for leaks or breaks in connected supply and return ducts. Look for the plenum, the large chamber where air enters or leaves the equipment.",
          "Some agreements stop at the point where a duct meets a register. Check for separate terms on grilles, airflow dampers and their motors.",
          "Review exclusions for collapsed or clogged ducts, insulation and routine cleaning. Ask about opening and restoring finished ceilings."
        ),
        heading("Map the problem before calling"),
        paragraph("Make a short room-by-room list and note when airflow changed. Tell the provider if ducts run through an attic, crawl space or finished wall. Ask which inspection and access costs need authorization."),
        callout("Keep furniture clear of air returns and registers. At your next seasonal HVAC visit, ask the technician to check accessible duct connections. Leave difficult attic and crawl-space inspections to a professional."),
        heading("Common questions"),
        faq("Will a plan pay to seal my entire duct system?", "A contractor may recommend sealing several joints to improve efficiency. Ask for the cost of repairing any specific break separately from broader energy improvements."),
        faq("Is a dryer exhaust duct part of the HVAC system?", "A dryer vent carries moist exhaust outdoors. Check the dryer and venting provisions, since an HVAC duct listing may apply only to heating and cooling air distribution.")
      ]
    },
    {
      slug: "pool-spa",
      title: "Pool & spa equipment",
      category: "Extras",
      photo: "pool",
      description: "Compare optional pool and spa equipment coverage for pumps, heaters and filtration. Find out why shared equipment and access can affect eligibility.",
      intro: "A circulation pump moves water through the filter and back to the pool or spa. A heater may share the same water path. If you are considering an optional equipment plan, first find out which parts serve each body of water.",
      related: ["plumbing", "electrical"],
      blocks: [
        heading("Reduced flow or a heater that stops"),
        paragraph("Weak return flow can involve a restricted filter or a pump problem. If the spa heats but the pool stays cool, the technician will need to know whether they share a heater and circulation equipment. Note any visible alerts without opening the equipment."),
        heading("Read the optional equipment schedule"),
        list(
          "Confirm that the option appears on the agreement. Look for the circulation pump motor, filter assembly and eligible heater types.",
          "Check whether both the pool and built-in spa qualify if they use separate pumps. An additional selection may be required.",
          "Look for restrictions on buried plumbing and exclusions for covers, cleaning equipment and chlorinators. Ask about any separate terms for a portable spa."
        ),
        heading("What the service provider needs"),
        paragraph("Report which feature stopped, which equipment serves it and where technicians can access the equipment pad. Ask who can authorize a pool specialist and how the equipment limit applies if more than one part has failed."),
        callout("Keep up with water testing and scheduled filter care. A pool filter can contain dangerous pressure. Leave disassembly and repairs to a qualified pool professional."),
        heading("Common questions"),
        faq("Will an equipment option cover a cracked pool shell?", "Look for specific structural coverage before assuming it does. A list of pumping and heating equipment alone gives no assurance about the shell, liner or deck."),
        faq("Can I request routine pool cleaning?", "Check for an explicit maintenance benefit. Water treatment and regular cleaning are ongoing care expenses that a breakdown agreement may exclude.")
      ]
    }
  ];

  // src/catalog.mjs
  var pages = {
    index: ["Home", "Ready Home Warranty | Plans & Coverage", "Explore home warranty options for everyday appliances and essential home systems. Compare sample plans and try the Ready Home Warranty quote demo."],
    "coverage-plans": ["Coverage Plans", "Compare Home Warranty Coverage Plans | Ready Home Warranty", "Compare three example home warranty plans and see which appliances and systems each includes. Learn what to check in the fine print."],
    "how-it-works": ["How It Works", "How a Home Warranty Works | Ready Home Warranty", "Learn how to choose coverage, request help for a breakdown and understand service decisions, from diagnosis to repair."],
    about: ["About Us", "About Ready Home Warranty", "Meet the idea behind Ready Home Warranty and see how plain language and side-by-side comparisons make home warranties easier to understand."],
    faqs: ["FAQs", "Home Warranty FAQs | Ready Home Warranty", "Find answers about home warranty coverage, service calls, costs, exclusions and waiting periods."],
    contact: ["Contact Us", "Contact Us | Ready Home Warranty", "Find answers to common home warranty questions and try the Ready Home Warranty contact form demo."]
  };
  var plans = [
    { name: "Essential", icon: "house", focus: "Home systems", description: "Start with the systems that heat, cool and power your home." },
    { name: "Complete", icon: "house-plug", focus: "Systems & kitchen", description: "Add the appliances you use to store food, cook and clean up." },
    { name: "Premier", icon: "house-plus", focus: "Systems, kitchen & laundry", description: "Bring your laundry room into the picture with washer and dryer coverage." }
  ];
  var items = [
    { name: "Air conditioning", icon: "snowflake", level: 0, photo: "hvac", example: "A central air conditioner runs, but the air coming through the vents stays warm.", check: "Look for the compressor and fan motor in the parts list. Check for separate limits on refrigerant and ductwork." },
    { name: "Heating", icon: "flame", level: 0, photo: "hvac", example: "A furnace blower stops moving warm air through the house.", check: "Match your equipment type to the contract. A furnace, heat pump and boiler may each have different terms." },
    { name: "Plumbing", icon: "droplets", level: 0, photo: "plumbing", example: "An interior drain line starts to leak beneath a bathroom sink.", check: "Review the difference between repairing the pipe, opening a wall to reach it and fixing any water damage." },
    { name: "Electrical", icon: "zap", level: 0, photo: "electrical", example: "A circuit breaker fails and a group of outlets loses power.", check: "Check the parts list for breakers, outlets and interior wiring. Look for separate terms for panel upgrades." },
    { name: "Water heaters", icon: "heater", level: 0, photo: "plumbing", example: "The heating element in an electric water heater stops working.", check: "Check the tank size, fuel source and model type. Tankless equipment may have separate conditions." },
    { name: "Refrigerators", icon: "refrigerator", level: 1, photo: "kitchen", example: "The refrigerator light comes on, but the food compartment no longer stays cold.", check: "Check whether the contract lists the compressor, controls, ice maker and water dispenser separately." },
    { name: "Ovens & ranges", icon: "cooking-pot", level: 1, photo: "kitchen", example: "An oven will turn on but no longer holds its temperature.", check: "Look for heating elements, igniters and thermostats. Cosmetic damage to the cooktop may be excluded." },
    { name: "Dishwashers", icon: "utensils", level: 1, photo: "kitchen", example: "The dishwasher finishes a cycle with water still standing in the bottom.", check: "Check how the agreement treats a failed drain pump compared with a clogged filter or a blocked drain." },
    { name: "Built-in microwaves", icon: "microwave", level: 1, photo: "kitchen", example: "The turntable spins but the microwave no longer heats food.", check: "Confirm whether only built-in units qualify. Countertop models may fall outside the agreement." },
    { name: "Clothes washers", icon: "washing-machine", level: 2, photo: "laundry", example: "The washer fills and drains but the drum no longer spins.", check: "Look for the drive motor, belt and control board. Review any conditions for stacked sets." },
    { name: "Clothes dryers", icon: "wind", level: 2, photo: "laundry", example: "The dryer drum turns but the clothes stay damp after a full cycle.", check: "Check for heating elements or igniters and review the maintenance requirements for vent cleaning." }
  ];
  var questions = [
    ["Basics", "What is a home warranty?", "A home warranty is a service contract that may help pay to repair or replace listed home systems and appliances when they break down from normal wear and tear. The agreement spells out the parts, limits and exclusions."],
    ["Coverage", "What does a home warranty cover?", "A systems plan might include heating, cooling, plumbing and electrical equipment. Broader plans may add a refrigerator, oven or washer. Check the covered parts for each item. A listed refrigerator, for example, might exclude the ice maker."],
    ["Costs", "How much does a home warranty cost?", "Compare the monthly or annual plan price, any optional add-ons and the fee for each service call. Ask for a written quote for your property. The sample plans here have no live pricing."],
    ["Basics", "How is a warranty different from homeowners insurance?", "Homeowners insurance typically covers damage from events such as a fire. A home warranty addresses specific mechanical breakdowns from ordinary use. A warranty does not replace homeowners insurance."],
    ["Service", "How do I request service?", "Follow the contact instructions in your agreement before hiring a repair company. Have the model number, a description of the issue and the date it started handy. Ask about authorization and any service fee. This demo cannot accept service requests."],
    ["Coverage", "Are pre-existing problems covered?", "A provider may exclude problems that began before coverage took effect. Look for the definition of a pre-existing condition and any requirement that equipment be in working order on the start date."],
    ["Coverage", "Is there a waiting period?", "Some agreements include a delay between enrollment and the first day you can request service. Check your effective date and whether a separate waiting period applies."],
    ["Costs", "What is a service fee?", "This is an amount you may pay for a service visit or trade, in addition to your plan price. Ask when it is due and whether you owe it if the repair is excluded."],
    ["Costs", "How do coverage limits work?", "A contract can limit the amount paid toward a part, an entire appliance or all requests in a year. Check which costs count toward those limits and what you would owe above them."],
    ["Service", "What if my appliance cannot be repaired?", "The provider reviews the diagnosis and contract. Depending on the agreement, a covered failure could lead to a replacement or a payment toward one. Check the limit and whether delivery, installation and removal are included."],
    ["Basics", "Can I cancel or change a plan?", "Read the cancellation and renewal sections of your agreement for notice requirements, deadlines, possible fees and refund calculations. Contact the provider directly to make changes."],
    ["Coverage", "Can I add a pool or a second refrigerator?", "Some providers offer optional coverage for additional equipment. Confirm the exact model, cost, excluded parts and payment limit in writing before adding anything to a plan."],
    ["Basics", "How do I check availability in my state?", "Ask the provider for the agreement and disclosures that apply to your property address. The ZIP code in this demo only checks the five-digit format. It cannot verify eligibility or availability."],
    ["Costs", "Will monthly billing change my total cost?", "Request both payment schedules for the same term. Add any installment charges and optional items to the monthly payments, then compare that total with the annual quote. A service fee can still apply with either schedule."],
    ["Costs", "What if a repair costs more than the limit?", "Ask for the itemized diagnosis and the benefit calculation before agreeing to the work. Look for separate limits on parts, labor and access. You may have to pay the difference."],
    ["Service", "Can I use my own technician?", "Read the authorization clause first. A provider may assign a contractor or require advance approval of the estimate. Keep a copy of the authorization and ask who will pay the technician."],
    ["Service", "What if the same problem comes back?", "Refer to the original request number and describe which symptoms returned. Ask about the workmanship period, who should return and whether a second visit carries a new fee."],
    ["Service", "Can I ask for a second review?", "Ask for the diagnosis, the written decision and the contract language used. Check the procedure and deadline for requesting reconsideration, and include any supporting records."],
    ["Coverage", "Does a plan cover damage caused by a leak?", "Repair of the failed part, access to it and restoration of surrounding finishes are different expenses. Check each provision separately. Ask your insurer about any resulting property damage."],
    ["Basics", "What happens if I sell the home?", "Check transfer eligibility, any fee, notice deadlines and remaining benefits. Arrange written confirmation for both parties before assuming a buyer can use the agreement."],
    ["Basics", "Should I check the manufacturer\u2019s warranty first?", "Yes. Keep the original receipt and check the remaining parts and labor terms. Ask how the service contract handles equipment that still has manufacturer protection."]
  ];
  var steps = [
    ["list-checks", "Choose your coverage", "List the systems and appliances you rely on. Compare covered parts, limits and fees before picking a plan."],
    ["phone-call", "Request service", "If something breaks, contact your provider using the instructions in your agreement before arranging a repair."],
    ["wrench", "Review the diagnosis", "A technician identifies the problem. Your provider reviews the findings and explains any covered repair or replacement."]
  ];

  // src/sections/policies.mjs
  var policies = [
    {
      id: "dnc-policy",
      title: "DNC Policy",
      description: "Learn how Ready Home Warranty handles phone numbers in its quote demo and what to do if you receive an unexpected sales call."
    },
    {
      id: "ccpa",
      title: "CCPA",
      description: "Read about California consumer privacy rights, how the demonstration handles personal information and what you can control in your browser."
    },
    {
      id: "opt-out",
      title: "Opt Out",
      description: "Manage optional analytics for this browser and learn how to clear sample details from a Ready Home Warranty preview."
    },
    {
      id: "terms",
      title: "Terms and Conditions",
      description: "Understand the limits of the Ready Home Warranty demonstration, including sample plans, quote previews and educational coverage guides."
    },
    {
      id: "privacy",
      title: "Privacy Policy",
      description: "Find out how Ready Home Warranty uses sample form entries, when optional analytics may run and how to change your browser preferences."
    },
    {
      id: "partners",
      title: "Marketing Partners",
      description: "See who receives information from Ready Home Warranty demo forms and how optional site analytics differ from marketing referrals."
    }
  ];
  var copy = {
    "dnc-policy": {
      intro: "Our Do Not Call policy starts with the quote form. Entering a phone number in the demo never triggers a call or text.",
      topics: [
        [
          "Why the form asks for a number",
          "The full quote demo checks the format of a sample phone number and displays it in your preview. Choose <strong>Use sample details</strong> to try it without entering your own number."
        ],
        [
          "What happens after a preview",
          'Ready Home Warranty does not create a calling list or send your number to a sales team. Previewing a request gives no permission to contact you. See how we handle <a href="partners.html">marketing referrals</a>.'
        ],
        [
          "If you receive an unexpected call",
          "A caller claiming to follow up on this demo did not receive your number through the form. Hang up if you are unsure who is calling. Avoid sharing personal or payment details."
        ],
        [
          "Other sales calls",
          "You can ask a company you recognize to stop calling you. The federal National Do Not Call Registry is separate from this site. It can reduce unwanted sales calls, but it cannot block every call. This demo cannot register your number."
        ]
      ]
    },
    ccpa: {
      intro: "The California Consumer Privacy Act gives California residents rights over personal information held by businesses covered by the law.",
      topics: [
        [
          "Understanding your rights",
          "Depending on the circumstances, you may ask a covered business to explain what it collects and how it uses or shares that information. You may also request access, corrections or deletion. Exceptions can apply."
        ],
        [
          "Sale, sharing and sensitive information",
          "You can opt out of the sale of personal information or its sharing for advertising across different services. You may also limit certain uses of sensitive information. Covered businesses cannot discriminate against you for exercising these rights."
        ],
        [
          "Your choices on this site",
          'The demo keeps form entries in your browser. We do not sell them or share them for advertising. When your browser signals Global Privacy Control, this site skips optional analytics. You can also <a href="opt-out.html">review your analytics choices</a>.'
        ],
        [
          "Making a privacy request",
          "Use the request method published by the business that holds your information. The contact form here only previews a message. It cannot deliver a privacy request or verify your identity."
        ]
      ]
    },
    "opt-out": {
      intro: "You can explore every sample plan and guide without allowing analytics or signing up for marketing.",
      topics: [
        [
          "Analytics in this browser",
          `<div class="policy-choice">
          <button type="button" data-analytics-preferences hidden class="button">Analytics preferences</button>
          <p class="policy-choice-off">Optional analytics are off on this page. There is no tracking setting to change here.</p>
          <p class="policy-choice-on">Open <strong>Analytics preferences</strong> and choose <strong>Decline</strong> to stop future analytics events in this browser. This will not erase activity already sent.</p>
        </div>`
        ],
        [
          "Managing your choice",
          "When available, the preference applies to the browser you use. Review it separately on other devices. You can clear existing cookies in your browser settings. This site also skips optional analytics when it detects Global Privacy Control."
        ],
        [
          "Calls, emails and advertising",
          'The demo does not subscribe you to marketing, create a sales lead or sell your form entries. There is no mailing list to leave. Learn more in our <a href="dnc-policy.html">Do Not Call policy</a>.'
        ],
        [
          "Clearing a preview",
          "Choose <strong>Start over</strong> on the full quote or contact preview to clear the form. Your browser may manage saved autofill details separately."
        ]
      ]
    },
    terms: {
      intro: "Ready Home Warranty is a demonstration site for exploring home warranty concepts, comparing sample plans and practicing a quote request.",
      topics: [
        [
          "Using the website",
          'Use sample information in the forms. Keep payment details, identification numbers and other sensitive information out of the demo. The <a href="privacy.html">Privacy Policy</a> explains what stays in your browser.'
        ],
        [
          "Quotes and plan comparisons",
          'The examples on the <a href="coverage-plans.html">Coverage Plans</a> page illustrate how coverage can differ. Selecting a plan or entering a ZIP code does not confirm a price, eligibility or availability. You cannot buy coverage or enter into a service contract here.'
        ],
        [
          "Coverage information",
          "The guides describe common repair situations. For an actual home warranty, review the written agreement for covered parts, fees, exclusions, limits and waiting periods. A home warranty does not replace homeowners insurance."
        ],
        [
          "Requests for service",
          "This site cannot schedule repairs, accept claims or change an existing contract. For help with an active plan, use the service instructions in your agreement."
        ]
      ]
    },
    privacy: {
      intro: "Ready Home Warranty lets you try a quote or contact form without sending your entries to a sales team or service provider.",
      topics: [
        [
          "Information you enter",
          "The forms use sample contact details, property information, plan choices and message text to check entries and show a preview. The site does not submit those values to a server, save them in browser storage or sell them. Your browser may offer its own autofill features."
        ],
        [
          "Optional analytics",
          "If enabled on the site, Google Analytics loads only after you allow it. It can use cookies to measure page visits and actions such as opening a guide or previewing a form. Our events exclude the details you type into the forms."
        ],
        [
          "How long a choice lasts",
          "When analytics preferences are available, the site can remember your choice in this browser for up to 90 days or just the current tab session. If browser storage is unavailable, your choice lasts for the current page."
        ],
        [
          "Changing your preferences",
          'Visit <a href="opt-out.html">Opt Out</a> to review the controls available in this browser. You can also read about <a href="ccpa.html">California privacy rights</a> and how the site handles browser privacy signals.'
        ]
      ]
    },
    partners: {
      intro: "No marketing partners receive your quote or contact form entries from this Ready Home Warranty demonstration.",
      topics: [
        [
          "Who receives your preview",
          "The preview appears in your browser. The site does not forward your details to warranty sellers, call centers, contractors or lead buyers. It does not sell the information you type."
        ],
        [
          "What selecting a plan means",
          'Choosing a sample plan only changes the comparison or preview you see. It does not refer you to another company, enroll you in a plan or authorize a sales call. Read our <a href="dnc-policy.html">Do Not Call policy</a>.'
        ],
        [
          "How analytics differs",
          "Where available, optional Google Analytics measures site activity after you give permission. It can count a quote preview without receiving your name, phone number or other form entries. The site keeps advertising consent off."
        ],
        [
          "Your controls",
          'You can <a href="opt-out.html">manage optional analytics</a> without providing contact details. For more information about browser storage, read the <a href="privacy.html">Privacy Policy</a>.'
        ]
      ]
    }
  };
  var house = `<svg class="policy-illustration" viewBox="0 0 360 200" aria-hidden="true" fill="none">
  <circle cx="198" cy="100" r="92" fill="currentColor" opacity=".06"/>
  <g stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
    <path d="M8 173h344M74 173V99l69-60 68 60v74M59 102l84-74 84 74m-84-74h81l69 74h-66m-16 5h68v66M247 53V31h14v36"/>
    <path d="M100 173v-48h32v48m-25-23h2m47-25h31v31h-31zm15-0v31m-15-16h31m45-15h26v31h-26zm13 0v31m-13-16h26"/>
    <circle cx="143" cy="82" r="14"/><path d="M129 82h28m-14-14v28"/>
    <path d="M36 173v-28m0 11c-11 0-16-7-16-17 0-15 9-36 16-36s16 21 16 36c0 10-5 17-16 17zm280 17v-46m0 24c-14 0-21-8-21-21 0-19 12-49 21-49s21 30 21 49c0 13-7 21-21 21z"/>
  </g>
</svg>`;
  function policyPage(id) {
    const page2 = policies.find((policy) => policy.id === id);
    if (!page2) throw new Error("Unknown site policy.");
    const { intro, topics } = copy[id];
    const heading2 = page2.title.replace(/ (\S+)$/, " <em>$1</em>");
    return `<section class="site-policy" aria-labelledby="policy-heading">
    <div class="policy-mast"><div class="wrap">
      <div><p class="eyebrow">Ready Home Warranty</p>
        <h1 id="policy-heading">${heading2}</h1><p class="lead">${intro}</p>
      </div>${house}
    </div></div>
    <div class="wrap policy-layout">
      <div class="policy-copy">
        ${topics.map(([title, body2]) => `<div><h2>${title}</h2>${body2.startsWith("<div") ? body2 : "<p>" + body2 + "</p>"}</div>`).join("")}
      </div>
      <nav class="policy-index" aria-label="Website policies">
        <h2>Website policies</h2>
        ${policies.map((item) => `<a href="${item.id}.html"${item.id === id ? ' aria-current="page"' : ""}>${item.title}</a>`).join("")}
      </nav>
    </div>
  </section>`;
  }

  // src/context.mjs
  var esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  var json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
  var keys = ["air-conditioning", "heating", "plumbing", "electrical", "water-heaters", "refrigerators", "ovens-ranges", "dishwashers", "microwaves", "clothes-washers", "clothes-dryers"];
  var policyIds = policies.map((p) => p.id);
  var core = {
    ...pages,
    guides: ["Coverage Guides", "Home System & Appliance Coverage Guides | Ready Home Warranty", "Explore equipment by room and compare repair concerns, possible exclusions and questions about service."],
    resources: ["Resources", "Homeowner Learning Center | Ready Home Warranty", "Find practical articles about comparing home warranties, requesting service, maintaining equipment and planning for repairs."],
    ...Object.fromEntries(policies.map(({ id, title, description }) => [id, [title, title + " | Ready Home Warranty", description]]))
  };
  var context = {};
  function configure(state2) {
    const list3 = state2.pages.filter((p) => p.status === "published");
    Object.assign(context, { state: state2, list: list3, find: (id) => list3.find((p) => p.id === id), media: (id) => state2.media.find((m) => m.id === id) });
    context.plans = state2.plans.map((plan) => ({ ...plan, name: esc(plan.name), focus: esc(plan.focus), description: esc(plan.description) }));
    context.items = items.map((c, i2) => ({ ...c, key: keys[i2], photo: context.find(keys[i2])?.photo || c.photo }));
  }
  var planSeed = plans.map((plan, i2) => ({ ...plan, id: plan.name.toLowerCase(), includes: keys.filter((k, j) => items[j].level <= i2), optional: "", monthly: "", annual: "", fee: "", approved: false, disclaimer: "Illustrative plan. Subject to the applicable service contract." }));

  // src/integrations.mjs
  var eventLabels = Object.freeze({
    page_view: "Page views",
    quote_click: "Quote button clicks",
    quote_start: "Quote demo starts",
    quote_complete: "Quote previews",
    coverage_interaction: "Coverage exploration",
    plan_select: "Plan selection",
    contact_start: "Contact form starts",
    contact_preview: "Message previews",
    article_engagement: "Article midpoint reached"
  });
  var providers = Object.freeze({
    contactProvider: ["Formspree", "Netlify Forms", "Custom service"],
    marketingProvider: ["Mailchimp", "Brevo", "Custom service"]
  });
  var defaults = Object.freeze({
    measurement: "",
    enabled: false,
    verification: "",
    remember: true,
    gtm: "",
    ads: "",
    contactProvider: "",
    marketingProvider: "",
    ...Object.fromEntries(Object.keys(eventLabels).map((key2) => [key2, true]))
  });
  var formats = {
    measurement: [/^G-[A-Z0-9]{6,20}$/, "Use the GA4 web stream ID beginning with G-."],
    verification: [/^[A-Za-z0-9_-]{10,128}$/, "Paste only the public verification content value from Google, without the HTML tag."],
    gtm: [/^GTM-[A-Z0-9]{4,16}$/, "Use a public container ID beginning with GTM-."],
    ads: [/^AW-\d{5,16}$/, "Use a public conversion ID beginning with AW- followed by digits."]
  };
  function validate(config) {
    if (!config || typeof config !== "object" || Array.isArray(config)) throw Error("Invalid integration settings.");
    for (const [key2, value] of Object.entries(config)) {
      if (!Object.hasOwn(defaults, key2) || typeof value !== typeof defaults[key2]) {
        throw Error("Integration settings contain an unknown field or an invalid type.");
      }
      if (value && formats[key2] && !formats[key2][0].test(value)) throw Error(formats[key2][1]);
      if (key2 === "verification" && /^(?:sk[-_]|rk_(?:test|live)_|AIza|gh[pousr]_|github_pat_|xox[baprs]-|AKIA|ASIA)/.test(value)) {
        throw Error("This resembles a private credential. Use only the public Search Console meta tag value.");
      }
      if (value && providers[key2] && !providers[key2].includes(value)) throw Error("Choose a listed provider.");
    }
    if (config.enabled && !config.measurement) throw Error("Enter a GA4 measurement ID before enabling analytics.");
    if (config.enabled && Object.keys(eventLabels).every((key2) => config[key2] === false)) {
      throw Error("Select at least one event or turn analytics off.");
    }
  }
  function tracking(config = defaults) {
    validate(config);
    const settings = { ...defaults, ...config };
    const output = [];
    if (settings.verification) {
      output.push(`<meta name="google-site-verification" content="${settings.verification}">`);
    }
    if (settings.enabled) {
      const { measurement, remember } = settings;
      const events = Object.keys(eventLabels).filter((key2) => settings[key2]);
      const json2 = JSON.stringify({ measurement, remember, events }).replaceAll("<", "\\u003c");
      output.push(`<script id="hw-analytics" type="application/json">${json2}<\/script>`);
    }
    return output.join("\n  ");
  }

  // src/generated.mjs
  var symbols = { "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />\n</svg>', "arrow-left": '<path d="m12 19-7-7 7-7" />\n  <path d="M19 12H5" />\n</svg>', "arrow-right": '<path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>', "arrow-up-right": '<path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />\n</svg>', "book-open": '<path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />\n</svg>', "cable": '<path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />\n  <path d="M17 21v-2" />\n  <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />\n  <path d="M21 21v-2" />\n  <path d="M3 5V3" />\n  <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />\n  <path d="M7 5V3" />\n</svg>', "chart-no-axes-combined": '<path d="M12 16v5" />\n  <path d="M16 14.639V21" />\n  <path d="M20 10.656V21" />\n  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />\n  <path d="M4 18.463V21" />\n  <path d="M8 14.656V21" />\n</svg>', "check": '<path d="M20 6 9 17l-5-5" />\n</svg>', "chevron-down": '<path d="m6 9 6 6 6-6" />\n</svg>', "chevron-right": '<path d="m9 18 6-6-6-6" />\n</svg>', "circle-alert": '<circle cx="12" cy="12" r="10" />\n  <line x1="12" x2="12" y1="8" y2="12" />\n  <line x1="12" x2="12.01" y1="16" y2="16" />\n</svg>', "circle-check": '<circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n</svg>', "clock-3": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 6v6h4" />\n</svg>', "columns-3": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M9 3v18" />\n  <path d="M15 3v18" />\n</svg>', "contact": '<path d="M16 2v2" />\n  <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />\n  <path d="M8 2v2" />\n  <circle cx="12" cy="10" r="3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n</svg>', "cooking-pot": '<path d="M2 12h20" />\n  <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />\n  <path d="m4 8 16-4" />\n  <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />\n</svg>', "copy": '<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />\n  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />\n</svg>', "database-backup": '<ellipse cx="12" cy="5" rx="9" ry="3" />\n  <path d="M3 12a9 3 0 0 0 5 2.69" />\n  <path d="M21 9.3V5" />\n  <path d="M3 5v14a9 3 0 0 0 6.47 2.88" />\n  <path d="M12 12v4h4" />\n  <path d="M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" />\n</svg>', "download": '<path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n</svg>', "droplets": '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" />\n  <path d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />\n</svg>', "ellipsis": '<circle cx="12" cy="12" r="1" />\n  <circle cx="19" cy="12" r="1" />\n  <circle cx="5" cy="12" r="1" />\n</svg>', "external-link": '<path d="M15 3h6v6" />\n  <path d="M10 14 21 3" />\n  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />\n</svg>', "eye": '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />\n  <circle cx="12" cy="12" r="3" />\n</svg>', "eye-off": '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />\n  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />\n  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />\n  <path d="m2 2 20 20" />\n</svg>', "file-check-2": '<path d="M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="m14 20 2 2 4-4" />\n</svg>', "file-pen-line": '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z" />\n  <path d="M14.487 7.858A1 1 0 0 1 14 7V2" />\n  <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516" />\n  <path d="M8 18h1" />\n</svg>', "file-text": '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />\n  <path d="M14 2v5a1 1 0 0 0 1 1h5" />\n  <path d="M10 9H8" />\n  <path d="M16 13H8" />\n  <path d="M16 17H8" />\n</svg>', "files": '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />\n  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />\n  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />\n</svg>', "filter": '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />\n</svg>', "flame": '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />\n</svg>', "folder-open": '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />\n</svg>', "globe": '<circle cx="12" cy="12" r="10" />\n  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />\n  <path d="M2 12h20" />\n</svg>', "grip-vertical": '<circle cx="9" cy="12" r="1" />\n  <circle cx="9" cy="5" r="1" />\n  <circle cx="9" cy="19" r="1" />\n  <circle cx="15" cy="12" r="1" />\n  <circle cx="15" cy="5" r="1" />\n  <circle cx="15" cy="19" r="1" />\n</svg>', "group": '<path d="M3 7V5c0-1.1.9-2 2-2h2" />\n  <path d="M17 3h2c1.1 0 2 .9 2 2v2" />\n  <path d="M21 17v2c0 1.1-.9 2-2 2h-2" />\n  <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />\n  <rect width="7" height="5" x="7" y="7" rx="1" />\n  <rect width="7" height="5" x="10" y="12" rx="1" />\n</svg>', "heading": '<path d="M18 20V4" />\n  <path d="M6 12h12" />\n  <path d="M6 20V4" />\n</svg>', "heart-pulse": '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />\n  <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />\n</svg>', "heater": '<path d="M11 8c2-3-2-3 0-6" />\n  <path d="M15.5 8c2-3-2-3 0-6" />\n  <path d="M6 10h.01" />\n  <path d="M6 14h.01" />\n  <path d="M10 16v-4" />\n  <path d="M14 16v-4" />\n  <path d="M18 16v-4" />\n  <path d="M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3" />\n  <path d="M5 20v2" />\n  <path d="M19 20v2" />\n</svg>', "home": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n</svg>', "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n</svg>', "house-plug": '<path d="M10 12V8.964" />\n  <path d="M14 12V8.964" />\n  <path d="M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" />\n  <path d="M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" />\n</svg>', "house-plus": '<path d="M12.35 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v2.35" />\n  <path d="M14.8 12.4a1 1 0 0 0-.8-.4h-4a1 1 0 0 0-1 1v8" />\n  <path d="M15 18h6" />\n  <path d="M18 15v6" />\n</svg>', "image": '<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />\n  <circle cx="9" cy="9" r="2" />\n  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />\n</svg>', "images": '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />\n  <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />\n  <circle cx="13" cy="7" r="1" fill="currentColor" />\n  <rect x="8" y="2" width="14" height="14" rx="2" />\n</svg>', "inbox": '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />\n  <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11" />\n</svg>', "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />\n  <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />\n  <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />\n</svg>', "layout-dashboard": '<rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n</svg>', "library": '<path d="m16 6 4 14" />\n  <path d="M12 6v14" />\n  <path d="M8 8v12" />\n  <path d="M4 4v16" />\n</svg>', "link": '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" />\n  <path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" />\n  <path d="m9 15 6-6" />\n</svg>', "list": '<path d="M3 5h.01" />\n  <path d="M3 12h.01" />\n  <path d="M3 19h.01" />\n  <path d="M8 5h13" />\n  <path d="M8 12h13" />\n  <path d="M8 19h13" />\n</svg>', "list-checks": '<path d="M13 5h8" />\n  <path d="M13 12h8" />\n  <path d="M13 19h8" />\n  <path d="m3 17 2 2 4-4" />\n  <path d="m3 7 2 2 4-4" />\n</svg>', "list-filter": '<path d="M2 5h20" />\n  <path d="M6 12h12" />\n  <path d="M9 19h6" />\n</svg>', "lock-keyhole": '<circle cx="12" cy="16" r="1" />\n  <rect x="3" y="10" width="18" height="12" rx="2" />\n  <path d="M7 10V7a5 5 0 0 1 10 0v3" />\n</svg>', "log-out": '<path d="m16 17 5-5-5-5" />\n  <path d="M21 12H9" />\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n</svg>', "mail": '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />\n  <rect x="2" y="4" width="20" height="16" rx="2" />\n</svg>', "menu": '<path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n</svg>', "microwave": '<rect width="20" height="15" x="2" y="4" rx="2" />\n  <rect width="8" height="7" x="6" y="8" rx="1" />\n  <path d="M18 8v7" />\n  <path d="M6 19v2" />\n  <path d="M18 19v2" />\n</svg>', "minus": '<path d="M5 12h14" />\n</svg>', "monitor": '<rect width="20" height="14" x="2" y="3" rx="2" />\n  <line x1="8" x2="16" y1="21" y2="21" />\n  <line x1="12" x2="12" y1="17" y2="21" />\n</svg>', "move-down": '<path d="m8 18 4 4 4-4" />\n  <path d="M12 2v20" />\n</svg>', "move-up": '<path d="m8 6 4-4 4 4" />\n  <path d="M12 2v20" />\n</svg>', "newspaper": '<path d="M15 18h-5" />\n  <path d="M18 14h-8" />\n  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />\n  <rect width="8" height="4" x="10" y="6" rx="1" />\n</svg>', "option": '<path d="M14 3h7" />\n  <path d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />\n</svg>', "palette": '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />\n  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />\n  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />\n  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />\n  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />\n</svg>', "panel-left": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M9 3v18" />\n</svg>', "panel-top": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n</svg>', "panels-top-left": '<rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M9 21V9" />\n</svg>', "pencil": '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />\n  <path d="m15 5 4 4" />\n</svg>', "phone": '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />\n</svg>', "phone-call": '<path d="M13 2a9 9 0 0 1 9 9" />\n  <path d="M13 6a5 5 0 0 1 5 5" />\n  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />\n</svg>', "plus": '<path d="M5 12h14" />\n  <path d="M12 5v14" />\n</svg>', "printer": '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />\n  <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />\n  <rect x="6" y="14" width="12" height="8" rx="1" />\n</svg>', "quote": '<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />\n  <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />\n</svg>', "radio": '<path d="M16.247 7.761a6 6 0 0 1 0 8.478" />\n  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />\n  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />\n  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />\n  <circle cx="12" cy="12" r="2" />\n</svg>', "refresh-cw": '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />\n</svg>', "refrigerator": '<path d="M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />\n  <path d="M5 10h14" />\n  <path d="M15 7v6" />\n</svg>', "rotate-ccw": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n</svg>', "save": '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />\n  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />\n  <path d="M7 3v4a1 1 0 0 0 1 1h7" />\n</svg>', "scan-search": '<path d="M3 7V5a2 2 0 0 1 2-2h2" />\n  <path d="M17 3h2a2 2 0 0 1 2 2v2" />\n  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />\n  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />\n  <circle cx="12" cy="12" r="3" />\n  <path d="m16 16-1.9-1.9" />\n</svg>', "scroll-text": '<path d="M15 12h-5" />\n  <path d="M15 8h-5" />\n  <path d="M19 17V5a2 2 0 0 0-2-2H4" />\n  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />\n</svg>', "search": '<path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>', "section": '<path d="M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" />\n  <path d="M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" />\n</svg>', "send": '<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />\n  <path d="M20.7 3.3 9.34 14.66" />\n</svg>', "settings": '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />\n  <circle cx="12" cy="12" r="3" />\n</svg>', "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n  <path d="m9 12 2 2 4-4" />\n</svg>', "smartphone": '<rect x="6" y="2" width="12" height="20" rx="2" ry="2" />\n  <path d="M12 18h.01" />\n</svg>', "snowflake": '<path d="m10 20-1.25-2.5L6 18" />\n  <path d="M10 4 8.75 6.5 6 6" />\n  <path d="m14 20 1.25-2.5L18 18" />\n  <path d="m14 4 1.25 2.5L18 6" />\n  <path d="m17 21-3-6h-4" />\n  <path d="m17 3-3 6 1.5 3" />\n  <path d="M2 12h6.5L10 9" />\n  <path d="m20 10-1.5 2 1.5 2" />\n  <path d="M22 12h-6.5L14 15" />\n  <path d="m4 10 1.5 2L4 14" />\n  <path d="m7 21 3-6-1.5-3" />\n  <path d="m7 3 3 6h4" />\n</svg>', "summary": '<path d="M15 4H7" />\n  <path d="m18 16 3 3-3 3" />\n  <path d="M3 4v13a2 2 0 0 0 2 2h16" />\n  <path d="M7 14h7" />\n  <path d="M7 9h12" />\n</svg>', "table": '<path d="M12 3v18" />\n  <rect width="18" height="18" x="3" y="3" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M3 15h18" />\n</svg>', "text": '<path d="M21 5H3" />\n  <path d="M15 12H3" />\n  <path d="M17 19H3" />\n</svg>', "thermometer-sun": '<path d="M12 2v2" />\n  <path d="M12 8a4 4 0 0 0-1.645 7.647" />\n  <path d="M2 12h2" />\n  <path d="M20 14.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="m6.34 17.66-1.41 1.41" />\n</svg>', "timeline": '<path d="M4 12h.01" />\n  <path d="M4 16h.01" />\n  <path d="M4 20h.01" />\n  <path d="M4 4h.01" />\n  <path d="M4 8h.01" />\n  <path d="M9.414 13.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 12z" />\n  <path d="M9.414 21.414a2 2 0 0 0 1.414.586H19a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 20z" />\n  <path d="M9.414 5.414A2 2 0 0 0 10.828 6H19a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-8.172a2 2 0 0 0-1.414.586L8 4z" />\n</svg>', "trash-2": '<path d="M10 11v6" />\n  <path d="M14 11v6" />\n  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />\n  <path d="M3 6h18" />\n  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />\n</svg>', "type": '<path d="M12 4v16" />\n  <path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />\n  <path d="M9 20h6" />\n</svg>', "undo-2": '<path d="M9 14 4 9l5-5" />\n  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />\n</svg>', "upload": '<path d="M12 3v12" />\n  <path d="m17 8-5-5-5 5" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n</svg>', "utensils": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />\n  <path d="M7 2v20" />\n  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />\n</svg>', "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />\n  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />\n</svg>', "washing-machine": '<path d="M3 6h3" />\n  <path d="M17 6h.01" />\n  <rect width="18" height="20" x="3" y="2" rx="2" />\n  <circle cx="12" cy="13" r="5" />\n  <path d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" />\n</svg>', "waves": '<path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />\n</svg>', "wind": '<path d="M12.8 19.6A2 2 0 1 0 14 16H2" />\n  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />\n  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />\n</svg>', "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />\n</svg>', "x": '<path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n</svg>', "zap": '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />\n</svg>' };
  var library = [{ "id": "ac", "alt": "An outdoor air conditioning condenser beside a sunlit home", "src": "assets/images/ac.webp", "bytes": 109266, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "ducts", "alt": "A white supply register on an exposed metal air duct above a den", "src": "assets/images/ducts.webp", "bytes": 57814, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "garage", "alt": "A ceiling-mounted garage door opener and drive rail in a finished garage", "src": "assets/images/garage.webp", "bytes": 28484, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "pool", "alt": "A backyard swimming pool with a raised spa beside a shaded patio", "src": "assets/images/pool.webp", "bytes": 160868, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "water-heater", "alt": "An electric storage water heater in a sunlit utility room", "src": "assets/images/water-heater.webp", "bytes": 35798, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "fridge", "alt": "A stainless steel French-door refrigerator surrounded by oak kitchen cabinets", "src": "assets/images/fridge.webp", "bytes": 49350, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "living", "alt": "A family shares a smile on a sunlit sofa as their golden retriever rests nearby", "src": "assets/images/living.webp", "bytes": 215250, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/living-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "laundry-room", "alt": "A washer and dryer beneath an oak counter in a sunlit laundry room", "src": "assets/images/laundry-room.webp", "bytes": 133820, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/laundry-room-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "dusk", "alt": "Porch lights glow on a blue Craftsman home at dusk", "src": "assets/images/dusk.webp", "bytes": 286612, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/dusk-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "home", "alt": "Sunlit Craftsman home with a covered porch and a curved walk through the front lawn", "src": "assets/images/home.webp", "bytes": 274184, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/home-small.webp", "hero": "assets/images/home-hero.webp", "heroSmall": "assets/images/home-hero-small.webp", "heroSize": [1774, 887], "smallWidth": 1080 }, { "id": "laundry", "alt": "A front-loading washer and dryer in a sunlit laundry room", "src": "assets/images/laundry.webp", "bytes": 77670, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "kitchen", "alt": "A bright kitchen with stainless steel appliances and a natural oak island", "src": "assets/images/kitchen.webp", "bytes": 159184, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/kitchen-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 1080 }, { "id": "arrival", "alt": "A repair technician with a tool bag greeting a homeowner at the front door", "src": "assets/images/arrival.webp", "bytes": 105518, "width": 1942, "height": 809, "category": "Panoramas", "data": "", "small": "assets/images/arrival-small.webp", "hero": "assets/images/arrival-hero.webp", "heroSmall": "assets/images/arrival-hero-small.webp", "heroSize": [1729, 910], "smallWidth": 1080 }, { "id": "hvac", "alt": "A technician checks the filter on an indoor furnace", "src": "assets/images/hvac.webp", "bytes": 67236, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "plumbing", "alt": "A plumber inspects the drain under a bathroom sink", "src": "assets/images/plumbing.webp", "bytes": 46260, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "electrical", "alt": "An electrician uses a flashlight to inspect a circuit breaker panel", "src": "assets/images/electrical.webp", "bytes": 41366, "width": 900, "height": 600, "category": "Equipment", "data": "", "small": "", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "homeowners", "alt": "A couple smiling at each other on a sofa in a sunlit living room", "src": "assets/images/homeowners.webp", "bytes": 165632, "width": 1200, "height": 800, "category": "People", "data": "", "small": "assets/images/homeowners-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }, { "id": "support", "alt": "A customer support specialist wearing a headset at her desk", "src": "assets/images/support.webp", "bytes": 105260, "width": 1200, "height": 800, "category": "People", "data": "", "small": "assets/images/support-small.webp", "hero": "", "heroSmall": "", "heroSize": [], "smallWidth": 640 }];

  // src/model.mjs
  var design = { ink: "#102a43", teal: "#007d73", mint: "#a6f5df", font: "Manrope", radius: 22, buttonRadius: 50, seconds: 3, motion: "full", logo: "", favicon: "" };
  var blockTypes = ["heading", "paragraph", "list", "image", "link", "table", "callout", "faq", "button"];
  var pageDefaults = { id: "", slug: "", type: "page", title: "", label: "", description: "", intro: "", photo: "home", category: "", tags: "", status: "draft", related: [], blocks: [], sections: [], inFooter: false, keyword: "", seoTitle: "", seoDescription: "", canonical: "", ogTitle: "", ogDescription: "", social: "", indexable: true, schema: "WebPage" };
  var sectionNames = {
    index: ["Hero & quote form", "Benefits", "Warranty basics", "Coverage explorer", "Service steps", "Sample plans", "Warranty vs. insurance", "Homeowner resources", "FAQs", "Five-step quote form"],
    "coverage-plans": ["Plan cards", "Comparison table", "Coverage explorer", "Contract checklist", "Pricing FAQs", "Quote invitation"],
    "how-it-works": ["Introduction", "Service timeline", "Furnace example", "Request example", "Next steps"],
    about: ["Introduction", "Our approach", "Kitchen example", "Reading list", "Next steps"],
    faqs: ["FAQ search", "Questions", "Reading list", "Contact invitation"],
    contact: ["Contact & message demo", "Service help"],
    guides: ["Guide search", "Equipment directory", "Next steps"],
    resources: ["Article search", "Article directory", "Next steps"],
    ...Object.fromEntries(policyIds.map((id) => [id, ["Policy content"]]))
  };
  var fixed = (id, key2) => key2 === 0 || key2 === 1 && ["faqs", "guides", "resources"].includes(id) || id === "coverage-plans" && [1, 2].includes(key2);
  function blank(data = {}) {
    return structuredClone({ ...pageDefaults, ...data });
  }
  function corePage(id) {
    const [label, seoTitle, description] = core[id];
    return blank({
      id,
      slug: id,
      label,
      title: label,
      seoTitle,
      description,
      seoDescription: description,
      type: "core",
      status: "published",
      photo: { about: "homeowners", contact: "support", "how-it-works": "arrival", guides: "hvac", resources: "living" }[id] || "home",
      sections: sectionNames[id].map((label2, key2) => ({ label: label2, key: key2, visible: true, edits: [] }))
    });
  }
  function seed() {
    const docs = (rows, type) => rows.map((p) => blank({
      ...p,
      id: p.slug,
      type,
      status: "published",
      schema: type === "article" ? "Article" : "WebPage",
      label: p.title,
      seoTitle: p.title + (type === "guide" ? " coverage guide" : "") + " | Ready Home Warranty",
      seoDescription: p.description
    }));
    const pages2 = Object.keys(core).map(corePage);
    return structuredClone({
      version: 1,
      base: "",
      pages: [...pages2, ...docs(guides, "guide"), ...docs(articles, "article")],
      plans: planSeed,
      media: library,
      nav: ["index", "coverage-plans", "how-it-works", "resources", "about", "faqs", "contact"],
      footer: "Explore home warranties in plain English.",
      design,
      integrations: defaults,
      history: []
    });
  }
  var idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  var check = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  var isText = (s) => typeof s === "string" && s.length <= 3e4;
  var list2 = (a) => Array.isArray(a) && a.length <= 2e3;
  function rebrandFields(record, fields) {
    const copy2 = { ...record };
    for (const key2 of fields) {
      if (typeof copy2[key2] === "string") copy2[key2] = copy2[key2].replace(/\bSafe\s+Secure\s+Home\b/gi, "Ready Home Warranty");
    }
    return copy2;
  }
  function rebrandPage(page2) {
    const next = rebrandFields(page2, ["title", "label", "description", "intro", "category", "tags", "keyword", "seoTitle", "seoDescription", "ogTitle", "ogDescription"]);
    next.blocks = page2.blocks.map((b) => rebrandFields(b, ["title", "text"]));
    next.sections = page2.sections.map((s) => ({
      ...rebrandFields(s, ["label"]),
      // The editor uses the original text as the lookup key for each saved change.
      edits: s.edits.map((e) => rebrandFields(e, ["from", "to"]))
    }));
    return next;
  }
  function readWorkspace(data) {
    if (data?.version !== 1 || !list2(data.pages)) return validate2(data);
    const pages2 = data.pages.map((p) => {
      if (p?.id !== "index" || !Array.isArray(p.sections)) return p;
      return { ...p, sections: p.sections.map((s) => s?.key === 0 && s.label === "Hero & ZIP form" ? { ...s, label: sectionNames.index[0] } : s) };
    });
    if (!pages2.some((p) => p?.type === "core" && policyIds.includes(p.id))) {
      const taken = new Set(pages2.flatMap((p) => [p?.id, p?.slug]));
      const moves = /* @__PURE__ */ new Map();
      for (const id of policyIds) {
        if (!pages2.some((p) => p?.slug === id)) continue;
        let slug = id + "-custom", i2 = 2;
        while (taken.has(slug)) slug = id + "-custom-" + i2++;
        moves.set(id, slug);
        taken.add(slug);
      }
      if (moves.size) for (const [i2, page2] of pages2.entries()) {
        if (!list2(page2?.blocks)) continue;
        const blocks = page2.blocks.map((b) => isText(b?.href) ? { ...b, href: b.href.replace(/^([a-z0-9-]+)\.html(?=#|$)/, (_, id) => (moves.get(id) || id) + ".html") } : b);
        pages2[i2] = { ...page2, slug: moves.get(page2.slug) || page2.slug, blocks };
      }
      pages2.push(...policyIds.map(corePage));
    }
    const state2 = validate2({ ...data, pages: pages2 });
    return validate2({
      ...rebrandFields(state2, ["footer"]),
      pages: state2.pages.map(rebrandPage),
      plans: state2.plans.map((p) => rebrandFields(p, ["name", "focus", "description", "optional", "disclaimer"])),
      media: state2.media.map((m) => rebrandFields(m, ["alt", "category"])),
      history: state2.history.map((h) => rebrandFields(h, ["action"]))
    });
  }
  function shape(value, template, label, partial = false) {
    check(value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).every((k) => Object.hasOwn(template, k)), label + " contains unsupported fields.");
    for (const [key2, example] of Object.entries(template)) {
      const x2 = value[key2];
      if (partial && x2 === void 0) continue;
      check(Array.isArray(example) ? list2(x2) : typeof example === "string" ? isText(x2) : typeof example === typeof x2, "Invalid " + label + " field " + key2);
    }
  }
  function unique(values) {
    return new Set(values).size === values.length;
  }
  function validate2(state2) {
    check(state2?.version === 1 && list2(state2.pages) && list2(state2.plans) && list2(state2.media) && list2(state2.history) && list2(state2.nav), "Choose a Ready Home Warranty v1 backup.");
    check(Object.keys(state2).every((k) => ["version", "pages", "plans", "media", "history", "nav", "base", "design", "integrations", "footer"].includes(k)), "Unsupported backup fields.");
    check(isText(state2.base) && (!state2.base || /^https:\/\/[a-z0-9.-]+(?::\d+)?(?:\/[\w./~-]*)?$/i.test(state2.base) && new URL(state2.base).hostname.includes(".")), "Enter a valid HTTPS site address without query parameters or leave it empty.");
    check(isText(state2.footer), "Check the footer copy.");
    state2.history.forEach((h) => shape(h, { at: "", action: "" }, "history"));
    shape(state2.design, design, "design");
    const d = state2.design;
    check(["ink", "teal", "mint"].every((k) => /^#[a-f0-9]{6}$/i.test(d[k])) && ["Manrope", "DM Sans", "Georgia"].includes(d.font) && ["full", "quiet"].includes(d.motion) && d.seconds >= 2 && d.seconds <= 15 && d.radius >= 0 && d.radius <= 48 && d.buttonRadius >= 0 && d.buttonRadius <= 50, "Invalid design settings.");
    validate(state2.integrations);
    check(Object.keys(state2.integrations).length === Object.keys(defaults).length, "Missing integration choices.");
    const media = state2.media.map((m) => m.id);
    const image = (id) => media.includes(id);
    check(unique(media) && library.every((m) => image(m.id)) && (!d.logo || image(d.logo)) && (!d.favicon || image(d.favicon)), "Check media references.");
    state2.media.forEach((m) => {
      const original = library.find((v) => v.id === m.id);
      const { data, ...meta } = m;
      shape(meta, { id: "", bytes: 0, width: 0, height: 0, category: "", alt: "", src: "", small: "", hero: "", heroSmall: "", heroSize: [], smallWidth: 0 }, "image");
      check((original || /^upload-[a-f0-9-]{36}$/.test(m.id)) && m.src === "assets/images/" + m.id + ".webp" && m.width > 0 && m.height > 0 && m.bytes > 0, "Invalid image path or dimensions.");
      for (const key2 of ["small", "hero", "heroSmall", "smallWidth", "heroSize"]) check(JSON.stringify(m[key2]) === JSON.stringify(original?.[key2] ?? (key2 === "smallWidth" ? 0 : key2 === "heroSize" ? [] : "")), "Unexpected image variant.");
      check(original && data === "" || typeof data === "string" && data.length < 5e6 && /^data:image\/webp;base64,UklGR[A-Za-z0-9+/]+={0,2}$/.test(data), "Only optimized WebP images are accepted.");
    });
    const ids = state2.pages.map((p) => p.id);
    check(unique(ids) && unique(state2.pages.map((p) => p.slug)) && Object.keys(core).every((id) => ids.includes(id)), "Check duplicate URLs or missing system pages.");
    check(state2.nav.length >= 1 && state2.nav.length <= 7 && unique(state2.nav) && state2.nav.every((id) => ids.includes(id)), "Check navigation links.");
    state2.pages.forEach((p) => {
      shape(p, pageDefaults, "page");
      const isCore = Object.hasOwn(core, p.id);
      check(idPattern.test(p.id) && idPattern.test(p.slug) && !["studio", "admin", "con", "prn", "aux", "nul", "com1", "lpt1"].includes(p.slug) && p.slug.length < 110 && (!ids.includes(p.slug) || p.slug === p.id), "Choose a unique URL slug using lowercase words and hyphens.");
      check(p.title.trim() && ["draft", "published"].includes(p.status) && ["Article", "WebPage", "None"].includes(p.schema) && ["article", "page", "guide", "core"].includes(p.type), "Check title, type, status and schema on " + p.slug);
      check(isCore === (p.type === "core") && (!isCore || p.status === "published") && (p.id !== "index" || p.slug === "index"), "A required site page was changed.");
      check(!p.canonical || /^https:\/\/[a-z0-9.-]+(?:\/[\w./%~-]*)?$/i.test(p.canonical) && new URL(p.canonical).hostname.includes("."), "Use an absolute HTTPS canonical URL.");
      check(image(p.photo) && (!p.social || image(p.social)) && p.related.every((id) => id !== p.id && ids.includes(id)), "Check media or related links on " + p.slug);
      check(p.sections.length === (sectionNames[p.id]?.length || 0) && unique(p.sections.map((s) => s.key)), "Invalid layout.");
      p.sections.forEach((s, i2) => {
        shape(s, { key: 0, label: "", visible: true, edits: [] }, "section");
        check(Number.isInteger(s.key) && sectionNames[p.id]?.[s.key] && (!fixed(p.id, s.key) || s.visible && i2 === s.key), "Missing required section.");
        s.edits.forEach((e) => shape(e, { from: "", to: "" }, "section edit"));
      });
      p.blocks.forEach((b) => {
        shape(b, { type: "", text: "", title: "", photo: "", href: "", hidden: false }, "content block", true);
        check(blockTypes.includes(b.type) && isText(b.text) && (!b.photo || image(b.photo)), "Check content blocks on " + p.slug);
        if (["link", "button"].includes(b.type)) check(isText(b.href) && /^(?:https:\/\/[^\s<>"@]+|(?:[a-z0-9-]+\.html)?(?:#[\w-]+)?)$/i.test(b.href) && b.href, "Use an HTTPS link or a local page such as about.html");
        if (b.type === "image") check(image(b.photo), "Select an image.");
      });
    });
    check(state2.plans.length === 3 && unique(state2.plans.map((p) => p.id)) && unique(state2.plans.map((p) => p.name.trim().toLowerCase())), "Keep three distinct sample plan names.");
    state2.plans.forEach((p) => {
      shape(p, planSeed[0], "plan");
      check(planSeed.some((o) => o.id === p.id && o.icon === p.icon) && p.name.trim() && p.disclaimer.trim() && unique(p.includes) && p.includes.every((k) => keys.includes(k)), "Check plan features and disclaimers.");
      for (const k of ["monthly", "annual", "fee"]) check(!p[k] || /^\d{1,6}(?:\.\d{1,2})?$/.test(p[k]), "Enter dollar amounts without currency symbols.");
    });
    return state2;
  }

  // src/ui.mjs
  function icon(name2, size2 = 20) {
    if (!symbols[name2]) throw new Error("Unknown icon " + name2);
    return `<svg aria-hidden="true" width="${size2}" height="${size2}" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${symbols[name2]}`;
  }
  function photo(name2, { priority = false, className = "", sizes, decorative = false, hero: hero2 = false } = {}) {
    const img = context.media(name2);
    if (!img) return "";
    const wide = hero2 && img.hero && !img.data;
    const src = wide ? img.hero : img.src;
    const small = wide ? img.heroSmall : img.small;
    const [width, height] = wide ? img.heroSize : [img.width, img.height];
    return `<img class="${className}" src="${src}" alt="${decorative ? "" : esc(img.alt)}"
    width="${width}" height="${height}"
    ${small && !img.data ? `srcset="${wide && name2 === "home" ? "assets/images/home-hero-compact.webp 840w, " : ""}${small} ${img.smallWidth}w, ${src} ${width}w" sizes="${sizes || "(max-width: 760px) 100vw, 50vw"}"` : ""}
    ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async" fetchpriority="low"'}>`;
  }
  var brand = () => `<a class="brand" aria-label="Ready Home Warranty" href="index.html">${context.state.design.logo ? photo(context.state.design.logo, { className: "mark", priority: true }) : '<img class="wordmark" width="600" height="203" src="assets/ready-home-warranty.png" alt="Ready Home Warranty">'}</a>`;
  function quoteButton(text = "Get a Quote", classes = "", plan = "") {
    return `<button class="button ${classes}" type="button" data-quote="${plan}" aria-haspopup="dialog">${text} ${icon("arrow-right", 19)}</button>`;
  }
  var link = (href, text, classes = "text-link") => `<a class="${classes}" href="${href}">${text} ${icon("arrow-right", 19)}</a>`;
  var eyebrow = (text) => `<p class="eyebrow">${text}</p>`;
  var closeButton = `<button class="round close" type="button" aria-label="Close dialog" data-close>${icon("x")}</button>`;
  var pageLink = (slug, current2, extra = "") => !context.find(slug) ? "" : `<a href="${slug}.html" ${current2 === slug ? 'aria-current="page"' : ""}>${esc(context.find(slug).label || context.find(slug).title)}${extra}</a>`;
  var fullLink = (label) => context.find("index").sections.find((s) => s.key === 9)?.visible ? `<a class="full-link" data-full-quote href="index.html#quote-form">${label} ${icon("arrow-right", 15)}</a>` : "";
  function header(current2) {
    const nav2 = context.state.nav.filter((id) => context.find(id));
    const links = nav2.map((slug) => {
      if (slug !== "coverage-plans") return pageLink(slug, current2);
      return `<div class="plan-nav">
      ${pageLink(slug, current2)}
      <button class="disclose" aria-expanded="false" aria-controls="plan-menu" aria-label="Coverage menu">${icon("chevron-down", 15)}</button>
      <div class="plan-menu" id="plan-menu" hidden>
        ${[["layers", "Plans at a glance", "plans"], ["columns-3", "Compare plans", "compare"], ["house-plug", "Covered items", "coverage"], ["scroll-text", "Contract checklist", "terms"]].map(([symbol, label, section]) => `<a href="coverage-plans.html#${section}">${icon(symbol)} ${label}</a>`).join("")}
        ${pageLink("guides", current2, icon("book-open", 19))}
      </div>
    </div>`;
    }).join("");
    return `<a href="#main" class="skip">Skip to content</a>
  <header class="header">
    <div class="wrap nav-wrap">
      ${brand()}
      <nav class="desktop-links" aria-label="Main">${links}</nav>
      <div class="nav-actions">${quoteButton()}
        <button class="menu-toggle" aria-haspopup="dialog" aria-label="Open navigation" aria-controls="mobile-menu">${icon("menu", 27)}</button>
      </div>
    </div>
  </header>
  <dialog class="drawer" id="mobile-menu" aria-label="Site navigation">
    <div class="drawer-top">${brand()}${closeButton}</div>
    <nav aria-label="Mobile">${[.../* @__PURE__ */ new Set([...nav2, "guides"])].map((slug) => pageLink(slug, current2, icon("chevron-right", 19))).join("")}</nav>
    ${quoteButton("Get a Free Quote")}
  </dialog>`;
  }
  function footer(current2) {
    return `<footer class="footer"><div class="wrap">
    <div class="footer-main">
      <div>${brand()}<p>${esc(context.state.footer)}</p></div>
      <nav aria-label="Coverage"><h3>Coverage</h3>
        ${pageLink("coverage-plans", current2)}
        <a href="coverage-plans.html#compare">Compare Plans</a>
        <a href="coverage-plans.html#coverage">Covered Items</a>
        <a href="coverage-plans.html#terms">Contract Checklist</a>
      </nav>
      <nav aria-label="Company"><h3>Ready Home Warranty</h3>
        ${pageLink("about", current2)}${pageLink("how-it-works", current2)}${pageLink("faqs", current2)}${pageLink("contact", current2)}
      </nav>
      <nav aria-label="Learn"><h3>Learn</h3>
        ${pageLink("guides", current2)}${pageLink("resources", current2)}
        ${pageLink("service-call-fees", current2)}${pageLink("request-warranty-service", current2)}
        ${context.list.filter((p) => p.type === "page" && p.inFooter).map((p) => pageLink(p.id, current2)).join("")}
      </nav>
      <div class="footer-actions"><h3>Find your fit</h3>${fullLink("Free quote form") || quoteButton("Try the Quote Demo", "outline")}</div>
    </div>
    <div class="fine-print">
      <p>This site demonstrates sample home warranty plans. Coverage, pricing and availability are unconfirmed. Actual benefits depend on the service contract, including limits, exclusions, fees and waiting periods. A home warranty is a service contract and does not replace homeowners insurance.</p>
      <nav class="footer-policies" aria-label="Policies and privacy">
        ${policies.map(({ id }) => pageLink(id, current2)).join("")}
      </nav>
      <div><span>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Ready Home Warranty</span>
      <button data-info="access">Accessibility</button></div>
    </div>
  </div></footer>
  <dialog class="modal info-dialog" aria-labelledby="info-heading">${closeButton}<h2 id="info-heading">Accessibility</h2><p>Use the skip link to reach the main content, Tab to move between controls and Escape to close a dialog. The homepage slideshow pauses while you use the quote form. Turn on reduced motion in your device settings to keep the first photo still.</p></dialog>`;
  }
  function quoteDialog() {
    return `<dialog class="modal quote-dialog" aria-labelledby="quote-heading">${closeButton}
    <div class="eyebrow">Quote demo</div>
    <div class="progress" aria-hidden="true"><span></span></div>
    <form id="quote" method="dialog" novalidate>
      <h2 tabindex="-1" id="quote-heading">Where is your home?</h2>
      <p class="intro">Try the steps with sample information. Nothing is sent or saved. This demo can\u2019t check eligibility or provide prices.</p>
      <div class="stage">
        <label for="quote-zip">Property ZIP code</label>
        <input class="control" id="quote-zip" inputmode="numeric" maxlength="5" placeholder="Enter ZIP code" required pattern="[0-9]{5}" autocomplete="off" aria-describedby="quote-error">
        <span class="field-error" id="quote-error" role="alert"></span>
      </div>
      <div class="stage" hidden>
        <label for="property">Property type</label>
        <select class="control" id="property">
          <option>Single-family home</option><option>Townhouse</option><option>Condo</option><option>Multi-family home</option><option>Other</option>
        </select>
        <fieldset><legend>Choose a sample plan</legend>
        ${context.plans.map(({ id, name: name2, focus, icon: symbol }, i2) => `<label class="option">${icon(symbol, 24)}<span><b>${name2}</b><small>${focus}</small></span>
          <input type="radio" name="plan" data-key="${id}" value="${name2}" ${i2 === 0 ? "checked" : ""}></label>`).join("")}
        </fieldset>
      </div>
      <div class="stage" hidden>
        <dl class="summary">
          <dt>ZIP code</dt><dd></dd>
          <dt>Property</dt><dd></dd>
          <dt>Sample plan</dt><dd></dd>
        </dl>
        <p class="quote-focus"></p>
      </div>
      <div class="dialog-actions">
        <button class="text-link back" type="button" hidden>${icon("arrow-left", 17)} Back</button>
        <button class="button next" type="submit"><span>Continue</span>${icon("arrow-right", 18)}</button>
        <a class="button finish" href="coverage-plans.html#compare" hidden>Compare Plans ${icon("arrow-right", 18)}</a>
      </div>
    </form>
    ${fullLink("Open the full five-step form")}
  </dialog>`;
  }
  function answers(subset = questions) {
    return subset.map(
      ([topic, q, a]) => `<details class="answer" data-topic="${topic}"><summary>${q}${icon("plus", 22)}</summary><p>${a}</p></details>`
    ).join("");
  }
  function callout2(heading2 = "Find a plan for your home.", description = "See how the options compare, from heating and cooling to kitchen appliances.", action = link("coverage-plans.html#compare", "Compare Plans", "button light")) {
    return `<section class="callout"><div class="wrap">
    <div><h2>${heading2}</h2><p>${description}</p></div>${action}
  </div></section>`;
  }

  // node_modules/fflate/esm/browser.js
  var u8 = Uint8Array;
  var u16 = Uint16Array;
  var i32 = Int32Array;
  var fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]);
  var fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]);
  var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
  var freb = function(eb, start2) {
    var b = new u16(31);
    for (var i2 = 0; i2 < 31; ++i2) {
      b[i2] = start2 += 1 << eb[i2 - 1];
    }
    var r = new i32(b[30]);
    for (var i2 = 1; i2 < 30; ++i2) {
      for (var j = b[i2]; j < b[i2 + 1]; ++j) {
        r[j] = j - b[i2] << 5 | i2;
      }
    }
    return { b, r };
  };
  var _a = freb(fleb, 2);
  var fl = _a.b;
  var revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0);
  var fd = _b.b;
  var revfd = _b.r;
  var rev = new u16(32768);
  for (i = 0; i < 32768; ++i) {
    x = (i & 43690) >> 1 | (i & 21845) << 1;
    x = (x & 52428) >> 2 | (x & 13107) << 2;
    x = (x & 61680) >> 4 | (x & 3855) << 4;
    rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  }
  var x;
  var i;
  var hMap = (function(cd, mb, r) {
    var s = cd.length;
    var i2 = 0;
    var l = new u16(mb);
    for (; i2 < s; ++i2) {
      if (cd[i2])
        ++l[cd[i2] - 1];
    }
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2) {
      le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    }
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          var sv = i2 << 4 | cd[i2];
          var r_1 = mb - cd[i2];
          var v = le[cd[i2] - 1]++ << r_1;
          for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
            co[rev[v] >> rvb] = sv;
          }
        }
      }
    } else {
      co = new u16(s);
      for (i2 = 0; i2 < s; ++i2) {
        if (cd[i2]) {
          co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
        }
      }
    }
    return co;
  });
  var flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i;
  var fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flm = /* @__PURE__ */ hMap(flt, 9, 0);
  var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
  var shft = function(p) {
    return (p + 7) / 8 | 0;
  };
  var slc = function(v, s, e) {
    if (s == null || s < 0)
      s = 0;
    if (e == null || e > v.length)
      e = v.length;
    return new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "invalid extra field",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
    // determined by unknown compression method
    "comment too long"
  ];
  var err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    e.code = ind;
    if (Error.captureStackTrace)
      Error.captureStackTrace(e, err);
    if (!nt)
      throw e;
    return e;
  };
  var wbits = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
  };
  var wbits16 = function(d, p, v) {
    v <<= p & 7;
    var o = p / 8 | 0;
    d[o] |= v;
    d[o + 1] |= v >> 8;
    d[o + 2] |= v >> 16;
  };
  var hTree = function(d, mb) {
    var t = [];
    for (var i2 = 0; i2 < d.length; ++i2) {
      if (d[i2])
        t.push({ s: i2, f: d[i2] });
    }
    var s = t.length;
    var t2 = t.slice();
    if (s <= 1) {
      var c = s && t[0].s;
      var v = new u8(c + 1);
      v[c] = 1;
      return { t: v, l: 1 };
    }
    t.sort(function(a, b) {
      return a.f - b.f;
    });
    t.push({ s: -1, f: 25001 });
    var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
    t[0] = { s: -1, f: l.f + r.f, l, r };
    while (i1 != s - 1) {
      l = t[t[i0].f < t[i22].f ? i0++ : i22++];
      r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
      t[i1++] = { s: -1, f: l.f + r.f, l, r };
    }
    var maxSym = t2[0].s;
    for (var i2 = 1; i2 < s; ++i2) {
      if (t2[i2].s > maxSym)
        maxSym = t2[i2].s;
    }
    var tr = new u16(maxSym + 1);
    var mbt = ln(t[i1 - 1], tr, 0);
    if (mbt > mb) {
      var i2 = 0, dt = 0;
      var lft = mbt - mb, cst = 1 << lft;
      t2.sort(function(a, b) {
        return tr[b.s] - tr[a.s] || a.f - b.f;
      });
      for (; i2 < s; ++i2) {
        var i2_1 = t2[i2].s;
        if (tr[i2_1] > mb) {
          dt += cst - (1 << mbt - tr[i2_1]);
          tr[i2_1] = mb;
        } else
          break;
      }
      dt >>= lft;
      while (dt > 0) {
        var i2_2 = t2[i2].s;
        if (tr[i2_2] < mb)
          dt -= 1 << mb - tr[i2_2]++ - 1;
        else
          ++i2;
      }
      for (; i2 >= 0 && dt; --i2) {
        var i2_3 = t2[i2].s;
        if (tr[i2_3] == mb) {
          --tr[i2_3];
          ++dt;
        }
      }
      mbt = mb;
    }
    return { t: new u8(tr), l: mbt };
  };
  var ln = function(n, l, d) {
    return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
  };
  var lc = function(c) {
    var s = c.length;
    while (s && !c[--s])
      ;
    var cl = new u16(++s);
    var cli = 0, cln = c[0], cls = 1;
    var w = function(v) {
      cl[cli++] = v;
    };
    for (var i2 = 1; i2 <= s; ++i2) {
      if (c[i2] == cln && i2 != s)
        ++cls;
      else {
        if (!cln && cls > 2) {
          for (; cls > 138; cls -= 138)
            w(32754);
          if (cls > 2) {
            w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
            cls = 0;
          }
        } else if (cls > 3) {
          w(cln), --cls;
          for (; cls > 6; cls -= 6)
            w(8304);
          if (cls > 2)
            w(cls - 3 << 5 | 8208), cls = 0;
        }
        while (cls--)
          w(cln);
        cls = 1;
        cln = c[i2];
      }
    }
    return { c: cl.subarray(0, cli), n: s };
  };
  var clen = function(cf, cl) {
    var l = 0;
    for (var i2 = 0; i2 < cl.length; ++i2)
      l += cf[i2] * cl[i2];
    return l;
  };
  var wfblk = function(out, pos, dat) {
    var s = dat.length;
    var o = shft(pos + 2);
    out[o] = s;
    out[o + 1] = s >> 8;
    out[o + 2] = out[o] ^ 255;
    out[o + 3] = out[o + 1] ^ 255;
    for (var i2 = 0; i2 < s; ++i2)
      out[o + i2 + 4] = dat[i2];
    return (o + 4 + s) * 8;
  };
  var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
    wbits(out, p++, final);
    ++lf[256];
    var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
    var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
    var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
    var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
    var lcfreq = new u16(19);
    for (var i2 = 0; i2 < lclt.length; ++i2)
      ++lcfreq[lclt[i2] & 31];
    for (var i2 = 0; i2 < lcdt.length; ++i2)
      ++lcfreq[lcdt[i2] & 31];
    var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
    var nlcc = 19;
    for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
      ;
    var flen = bl + 5 << 3;
    var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
    var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
    if (bs >= 0 && flen <= ftlen && flen <= dtlen)
      return wfblk(out, p, dat.subarray(bs, bs + bl));
    var lm, ll, dm, dl;
    wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
    if (dtlen < ftlen) {
      lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
      var llm = hMap(lct, mlcb, 0);
      wbits(out, p, nlc - 257);
      wbits(out, p + 5, ndc - 1);
      wbits(out, p + 10, nlcc - 4);
      p += 14;
      for (var i2 = 0; i2 < nlcc; ++i2)
        wbits(out, p + 3 * i2, lct[clim[i2]]);
      p += 3 * nlcc;
      var lcts = [lclt, lcdt];
      for (var it = 0; it < 2; ++it) {
        var clct = lcts[it];
        for (var i2 = 0; i2 < clct.length; ++i2) {
          var len = clct[i2] & 31;
          wbits(out, p, llm[len]), p += lct[len];
          if (len > 15)
            wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
        }
      }
    } else {
      lm = flm, ll = flt, dm = fdm, dl = fdt;
    }
    for (var i2 = 0; i2 < li; ++i2) {
      var sym = syms[i2];
      if (sym > 255) {
        var len = sym >> 18 & 31;
        wbits16(out, p, lm[len + 257]), p += ll[len + 257];
        if (len > 7)
          wbits(out, p, sym >> 23 & 31), p += fleb[len];
        var dst = sym & 31;
        wbits16(out, p, dm[dst]), p += dl[dst];
        if (dst > 3)
          wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
      } else {
        wbits16(out, p, lm[sym]), p += ll[sym];
      }
    }
    wbits16(out, p, lm[256]);
    return p + ll[256];
  };
  var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
  var et = /* @__PURE__ */ new u8(0);
  var dflt = function(dat, lvl, plvl, pre, post, st) {
    var s = st.z == null ? dat.length : st.z;
    var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
    var w = o.subarray(pre, o.length - post);
    var lst = st.l;
    var pos = (st.r || 0) & 7, wi = st.w || 0;
    if (lvl) {
      if (pos)
        w[0] = st.r >> 3;
      var opt = deo[lvl - 1];
      var n = opt >> 13, c = opt & 8191;
      var msk_1 = (1 << plvl) - 1;
      var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
      var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
      var hsh = function(i3) {
        return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
      };
      var syms = new i32(25e3);
      var lf = new u16(288), df = new u16(32);
      var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
      for (; i2 + 2 < s; ++i2) {
        var hv = hsh(i2);
        var imod = i2 & 32767, pimod = head[hv];
        prev[imod] = pimod;
        head[hv] = imod;
        if (wi <= i2) {
          var rem = s - i2;
          if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
            pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
            li = lc_1 = eb = 0, bs = i2;
            for (var j = 0; j < 286; ++j)
              lf[j] = 0;
            for (var j = 0; j < 30; ++j)
              df[j] = 0;
          }
          var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
          if (rem > 2 && hv == hsh(i2 - dif)) {
            var maxn = Math.min(n, rem) - 1;
            var maxd = Math.min(32767, i2);
            var ml = Math.min(258, rem);
            while (dif <= maxd && --ch_1 && imod != pimod) {
              if (dat[i2 + l] == dat[i2 + l - dif]) {
                var nl = 0;
                for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                  ;
                if (nl > l) {
                  l = nl, d = dif;
                  if (nl > maxn)
                    break;
                  var mmd = Math.min(dif, nl - 2);
                  var md = 0;
                  for (var j = 0; j < mmd; ++j) {
                    var ti = i2 - dif + j & 32767;
                    var pti = prev[ti];
                    var cd = ti - pti & 32767;
                    if (cd > md)
                      md = cd, pimod = ti;
                  }
                }
              }
              imod = pimod, pimod = prev[imod];
              dif += imod - pimod & 32767;
            }
          }
          if (d) {
            syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
            var lin = revfl[l] & 31, din = revfd[d] & 31;
            eb += fleb[lin] + fdeb[din];
            ++lf[257 + lin];
            ++df[din];
            wi = i2 + l;
            ++lc_1;
          } else {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
        }
      }
      for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
        syms[li++] = dat[i2];
        ++lf[dat[i2]];
      }
      pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
      if (!lst) {
        st.r = pos & 7 | w[pos / 8 | 0] << 3;
        pos -= 7;
        st.h = head, st.p = prev, st.i = i2;
      }
    } else {
      var z = Math.max(s, wi + lst);
      for (var i2 = wi; i2 < z; i2 += 65535) {
        var e = i2 + 65535;
        if (e >= s) {
          w[pos / 8 | 0] = lst;
          e = s;
        }
        pos = wfblk(w, pos + 1, dat.subarray(i2, e));
      }
      st.i = s;
    }
    return slc(o, 0, pre + shft(pos) + post);
  };
  var crct = /* @__PURE__ */ (function() {
    var t = new Int32Array(256);
    for (var i2 = 0; i2 < 256; ++i2) {
      var c = i2, k = 9;
      while (--k)
        c = (c & 1 && -306674912) ^ c >>> 1;
      t[i2] = c;
    }
    return t;
  })();
  var crc = function() {
    var c = -1;
    return {
      p: function(d) {
        var cr = c;
        for (var i2 = 0; i2 < d.length; ++i2)
          cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
        c = cr;
      },
      d: function() {
        return ~c;
      }
    };
  };
  var dopt = function(dat, opt, pre, post, st) {
    if (!st) {
      st = { l: 1 };
      if (opt.dictionary) {
        var dict = opt.dictionary.subarray(-32768);
        var newDat = new u8(dict.length + dat.length);
        newDat.set(dict);
        newDat.set(dat, dict.length);
        dat = newDat;
        st.w = dict.length;
      }
    }
    return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
  };
  var mrg = function(a, b) {
    var o = {};
    for (var k in a)
      o[k] = a[k];
    for (var k in b)
      o[k] = b[k];
    return o;
  };
  var wbytes = function(d, b, v) {
    for (; v; ++b)
      d[b] = v, v >>>= 8;
  };
  var wbytes8 = function(d, b, v) {
    for (; v; ++b)
      v -= d[b] = v % 256, v /= 256;
  };
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  var fltn = function(d, p, t, o) {
    for (var k in d) {
      var val = d[k], n = p + k, op = o;
      if (Array.isArray(val))
        op = mrg(o, val[1]), val = val[0];
      if (ArrayBuffer.isView(val))
        t[n] = [val, op];
      else {
        t[n += "/"] = [new u8(0), op];
        fltn(val, n, t, o);
      }
    }
  };
  var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
  var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
  var tds = 0;
  try {
    td.decode(et, { stream: true });
    tds = 1;
  } catch (e) {
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2)
        ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te)
      return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1)
        w(c);
      else if (c < 2048)
        w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344)
        c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else
        w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  var exfl = function(ex) {
    var le = 0;
    if (ex) {
      for (var k in ex) {
        var l = ex[k].length;
        le += l + 4;
      }
    }
    if (le > 65535)
      err(9);
    return le;
  };
  var z64es = function(su, sc, lh) {
    return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
  };
  var wzh = function(d, b, f, fn, u, c, ce, co) {
    var fl2 = fn.length, col = co && co.length;
    var ex = f.extra, su = f.size;
    if (ex && ex[1])
      err(9);
    wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
    if (ce >= 0)
      d[b++] = 20, d[b++] = f.os;
    d[b] = 20, b += 2;
    d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
    d[b++] = f.compression, d[b++] = f.compression >> 8;
    var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
    if (y < 0 || y > 119)
      err(10);
    wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
    if (c >= 0) {
      var z64s = z64es(su, c, ce);
      if (z64s) {
        var z64e = new u8(z64s - 4);
        ex = mrg(ex || {}, { 1: z64e });
        wbytes8(z64e, 0, su);
        wbytes8(z64e, 8, c);
        if (ce >= 0) {
          wbytes8(z64e, 16, ce);
          ce = 4294967295;
        }
        su = c = 4294967295;
      }
      wbytes(d, b, f.crc);
      wbytes(d, b + 4, c);
      wbytes(d, b + 8, su);
    }
    wbytes(d, b + 12, fl2);
    wbytes(d, b + 14, exfl(ex)), b += 16;
    if (ce >= 0) {
      wbytes(d, b, col);
      wbytes(d, b + 6, f.attrs);
      wbytes(d, b + 10, ce), b += 14;
    }
    d.set(fn, b);
    b += fl2;
    for (var k in ex) {
      var exf = ex[k], l = exf.length;
      wbytes(d, b, +k);
      wbytes(d, b + 2, l);
      d.set(exf, b + 4), b += 4 + l;
    }
    if (col)
      d.set(co, b), b += col;
    return b;
  };
  var zfl = function(c, e) {
    return c > 65535 || e > 4294967295 ? 98 : 22;
  };
  var wzf = function(o, b, p, c, d, e) {
    if (c > 65535 || e > 4294967295) {
      wbytes(o, b, 101075792);
      o[b + 4] = 44;
      o[b + 12] = o[b + 14] = 45;
      wbytes8(o, b + 24, c);
      wbytes8(o, b + 32, c);
      wbytes8(o, b + 40, d);
      wbytes8(o, b + 48, e);
      wbytes(o, b + 56, 117853008);
      wbytes8(o, b + 64, b + p);
      o[b + 72] = 1;
      c = 65535, d = e = 4294967295, b += 76;
    }
    wbytes(o, b, 101010256);
    wbytes(o, b + 8, c);
    wbytes(o, b + 10, c);
    wbytes(o, b + 12, d);
    wbytes(o, b + 16, e);
  };
  function zipSync(data, opts) {
    if (!opts)
      opts = {};
    var r = /* @__PURE__ */ Object.create(null);
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
      var exl = exfl(p.extra);
      if (s > 65535)
        err(11);
      if (ms > 65535)
        err(15);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
      tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
      o += linc;
    }
    var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
      o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
    }
    wzf(out, o, 0, files.length, cdl, oe);
    return out;
  }

  // src/sections/coverage.mjs
  function coverage() {
    const { items: items2, plans: plans3 } = context;
    const groups = [
      ["Home systems", "hvac"],
      ["Kitchen appliances", "kitchen"],
      ["Laundry appliances", "laundry"]
    ];
    return `<section class="section coverage" id="coverage"><div class="wrap">
    <div class="section-head">
      <div>${eyebrow("Explore coverage")}<h2>What can be covered?</h2></div>
      ${link("coverage-plans.html#compare", "Compare Plans")}
    </div>
    <p class="lead">Explore possible failures in the systems that heat, cool and power your home, or choose appliances by room.</p>
    <div class="equipment" data-reveal>
      <div class="equipment-photo">
        ${groups.map(([, img], i2) => photo(img, { className: `scene scene-${i2} ${i2 === 0 ? "active" : ""}`, decorative: true })).join("")}
      </div>
      <div class="equipment-list">
        <div class="filters" role="group" aria-label="View coverage by room">
          ${groups.map(([name2], i2) => `<button data-group="${i2}" aria-pressed="${i2 === 0}">${name2.split(" ")[0]} ${i2 === 0 ? "systems" : ""}</button>`).join("")}
        </div>
        ${groups.map(([name2], i2) => `<div class="item-group" role="group" aria-label="${name2}" ${i2 > 0 ? "hidden" : ""}>
          ${items2.filter((item) => item.level === i2).map((item) => `<button type="button" data-item="${items2.indexOf(item)}" aria-haspopup="dialog">
            ${icon(item.icon, 24)}${item.name}${icon("arrow-up-right", 20)}</button>`).join("")}
          <p>Select an item to see a repair concern and compare its place in the sample plans.</p>
        </div>`).join("")}
      </div>
    </div>
    <div class="extra-links"><div><h3>Beyond the basics</h3><p>Check separate terms for extras like a second appliance or ${link("pool-spa.html", "pool and spa equipment")}. Ask about added fees and limits.</p></div>${link("guides.html", "All coverage guides", "button outline")}</div>
  </div></section>
  <dialog class="modal item-dialog" aria-labelledby="item-name">
    ${closeButton}
    <div class="item-image"></div>
    <div class="item-copy">
      ${eyebrow("Example breakdown")}<h2 id="item-name"></h2><p class="example"></p>
      <h3>What to check in a contract</h3><p class="check"></p><p class="inclusion"></p><a class="text-link" href="guides.html" data-guide>Read the guide ${icon("arrow-right", 18)}</a><br>
      ${link("coverage-plans.html#compare", "Compare Sample Plans")}
    </div>
  </dialog>
  <script id="catalog" type="application/json">${json(items2.map((item) => ({ ...item, url: context.find(item.key)?.slug, image: context.media(item.photo)?.src, names: plans3.filter((p) => p.includes.includes(item.key)).map((p) => context.state.plans.find((a) => a.id === p.id).name) })))}<\/script>`;
  }
  function planCards(home = false) {
    const { plans: plans3, items: items2 } = context;
    return `${home ? "" : `<div class="period" role="group" aria-label="Billing view"><button type="button" aria-pressed="true" data-period="monthly">Monthly</button><button type="button" aria-pressed="false" data-period="annual">Annual</button></div>`}
  <div class="plan-cards" data-reveal>
    ${plans3.map(({ id, name: name2, icon: symbol, description, focus, includes, monthly, annual, fee, approved, optional, disclaimer }) => `<article class="plan-card">
      <div class="plan-symbol">${icon(symbol, 30)}</div>
      <h3>${name2}</h3><strong>${focus}</strong>
      <p>${description}</p>
      <div class="plan-data">${["Systems", "Kitchen", "Laundry"].map((label, i2) => `<span>${icon(items2.some((c) => c.level === i2 && includes.includes(c.key)) ? "check" : "minus", 17)} ${label}</span>`).join("")}</div>
      ${home ? link("coverage-plans.html#compare-" + id, "View " + name2) : `<div class="amount"><span data-rate="monthly">${approved && monthly ? "$" + esc(monthly) + " per month" : "Monthly price unavailable"}</span><span data-rate="annual" hidden>${approved && annual ? "$" + esc(annual) + " per year" : "Annual price unavailable"}</span>
        ${approved && fee ? `<br>Service fee $${esc(fee)}` : ""}</div>
        <details class="feature-list"><summary>View ${includes.length} example items</summary><ul>${items2.filter((c) => includes.includes(c.key)).map((c) => `<li>${icon("check", 16)}${c.name}</li>`).join("")}</ul>${optional ? "Optional items \xB7 " + esc(optional) : ""}</details>
        <small>${esc(disclaimer)}</small>
        ${quoteButton("Try " + name2, "outline", name2)}`}
    </article>`).join("")}
  </div>
  ${home ? "" : `<p class="caption" aria-live="polite"><span data-rate="monthly">Compare all monthly installments and billing charges over the same term.</span><span data-rate="annual" hidden>Ask what the upfront amount includes and how any cancellation refund is calculated.</span> Budget separately for service fees. No plans are sold here.</p>`}`;
  }
  function compare() {
    const { plans: plans3, items: items2 } = context;
    return `<section class="section" id="compare"><div class="wrap narrow">
    ${plans3.map(({ id }) => `<span class="plan-anchor" id="compare-${id}"></span>`).join("")}
    <div class="section-head"><div>${eyebrow("Side by side")}<h2>Compare plans</h2></div></div>
    <p class="lead">Select a plan to highlight its column or an item to explore a typical breakdown. Check marks show sample inclusions only.</p>
    <table class="comparison">
      <caption class="sr">Example home warranty coverage by plan</caption>
      <thead><tr><th scope="col">Covered item</th>${plans3.map((p) => `<th scope="col"><button type="button" class="plan-highlight" data-plan="${p.id}" aria-pressed="false">${p.name}</button></th>`).join("")}</tr></thead>
      <tbody>${items2.map(({ name: name2, icon: symbol, key: key2 }, i2) => `<tr>
        <th scope="row"><button data-item="${i2}" aria-haspopup="dialog">${icon(symbol, 20)}<span>${name2}</span>${icon("arrow-up-right", 15)}</button></th>
        ${plans3.map((plan) => `<td>${plan.includes.includes(key2) ? icon("circle-check", 22) : icon("minus", 17)}<span class="sr">${plan.includes.includes(key2) ? "Included" : "Excluded"}</span></td>`).join("")}
      </tr>`).join("")}</tbody>
    </table>
    <p class="caption">Coverage depends on the listed parts, cause of failure, exclusions and benefit limits in the contract.</p>
  </div></section>`;
  }
  function plansPage() {
    return `<section class="page-intro plan-intro" id="plans"><div class="wrap">
    ${eyebrow("Coverage plans")}<h1>Compare your <em>options.</em></h1>
    <p class="lead">Start with essential systems or add kitchen and laundry appliances. These are sample plans. Pricing and availability haven\u2019t been confirmed.</p>
    ${link("#compare", "Compare covered items")}
    ${planCards()}
  </div></section>
  ${compare()}${coverage()}
  <section class="section" id="terms"><div class="wrap split">
    <div>${eyebrow("Contract checklist")}<h2>Before you choose</h2><p class="lead">Ask for the agreement that applies in your state. Here\u2019s what to look for beyond the plan name.</p>
    ${link("faqs.html", "Visit FAQs")}</div>
    <div class="checklist">
      ${[
      ["Plan price and service fees", "Check the full-year price, the fee for each visit or trade and when that fee applies."],
      ["Limits, exclusions and add-ons", "Check the parts list, payout limits and any extra costs for items such as a pool pump or second refrigerator."],
      ["Eligibility and start date", "Confirm that your address and property type qualify. Review waiting periods and terms for existing problems."],
      ["Renewals and cancellations", "Find the renewal date, notice requirements, fees and how any refund is calculated."]
    ].map(([label, body2]) => `<div>${icon("circle-check", 23)}<h3>${label}</h3><p>${body2}</p></div>`).join("")}
    </div>
  </div></section>
  <section class="section home-faq"><div class="wrap split"><div>${eyebrow("Understanding the price")}<h2>What else could I pay?</h2>
    <p class="lead">A low plan price can still leave you with a fee for the visit, work above the benefit limit or a repair outside the agreement.</p>
    ${link("compare-home-warranties.html", "Build your comparison")}</div><div>${answers(questions.filter((q) => q[0] === "Costs" || q[1].includes("waiting period")))}</div>
  </div></section>
  ${callout2("Explore a sample plan.", "Try the quote form with a ZIP code and a few details about your home.", quoteButton("Try the Quote Demo", "light"))}`;
  }

  // src/sections/library.mjs
  var minutes = (p) => Math.max(1, Math.ceil(p.blocks.map((b) => b.text).join(" ").split(/\s+/).length / 205));
  var typeName = (p) => p.type === "guide" ? "Coverage guide" : p.type === "article" ? minutes(p) + " min read" : "Ready Home Warranty";
  var crumbs = (p) => [context.find("index"), context.find(p.type === "article" ? "resources" : p.type === "guide" ? "guides" : ""), p].filter(Boolean);
  function breadcrumbs(p) {
    return `<nav aria-label="Breadcrumb" class="crumbs">${crumbs(p).map((a, i2, l) => i2 === l.length - 1 ? `<span aria-current="page">${esc(a.title)}</span>` : `<a href="${a.id}.html">${esc(a.label || a.title)}</a>${icon("chevron-right", 14)}`).join("")}</nav>`;
  }
  function card(p) {
    return `<a class="read-card" href="${p.id}.html" data-category="${esc(p.category)}" data-tags="${esc(p.tags)}" ${p.type === "guide" ? "data-guide" : ""}>
    <div class="card-image">${photo(p.photo, { sizes: "(max-width:760px) 100vw, 33vw" })}</div>
    <div class="card-copy"><span>${esc(p.category)} <i></i> ${typeName(p)}</span>
    <h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><b>Read ${p.type === "guide" ? "guide" : "article"} ${icon("arrow-right", 18)}</b></div>
  </a>`;
  }
  function suggestions(ids, label = "Keep exploring", title = "Related reading", guide = false) {
    const cards = ids.map(context.find).filter(Boolean);
    if (!cards.length) return "<section hidden></section>";
    return `<section class="section recommendations"><div class="wrap"><div class="section-head">
    <div>${eyebrow(label)}<h2>${title}</h2></div>
    ${guide ? link("guides.html", "All coverage guides") : link("resources.html", "All articles")}</div>
    <div class="card-grid" data-reveal>${cards.map(card).join("")}</div></div></section>`;
  }
  function directory(guide = false) {
    const group = context.list.filter((p) => p.type === (guide ? "guide" : "article"));
    const categories2 = ["All", ...new Set(group.map((p) => p.category))];
    return `<section class="page-intro library-top"><div class="wrap">
    ${eyebrow(guide ? "Equipment library" : "Homeowner resources")}
    <h1>${guide ? "Coverage <em>guides.</em>" : "The learning <em>center.</em>"}</h1>
    <p class="lead">${guide ? "Look up an appliance or system to see what can go wrong and which details to check in a contract. These guides are educational." : "Practical answers for buying a home, comparing contracts and handling repairs."}</p>
    <label class="search">${icon("search", 22)}<span class="sr">Search ${guide ? "guides" : "articles"}</span>
    <input type="search" placeholder="${guide ? "Try \u201Cwater heater\u201D" : "Try \u201Cservice fees\u201D"}" aria-controls="library"></label>
  </div></section>
  <section class="section library" id="library"><div class="wrap">
    <div class="shelf"><div class="filters" role="group" aria-label="Topics">${categories2.map((c, i2) => `<button data-topic-choice="${esc(c)}" aria-pressed="${!i2}">${esc(c)}</button>`).join("")}</div>
    <h2 role="status">${group.length} ${guide ? "guides" : "articles"}</h2></div>
    <div class="card-grid">${group.map(card).join("")}</div>
    <div class="no-results" ${group.length ? "hidden" : ""}><h2>No results</h2><p>Try another term or choose a different topic.</p><button class="text-link">Clear search ${icon("x", 15)}</button></div>
  </div></section>
  ${callout2()}`;
  }
  function renderBlocks(blocks) {
    return blocks.map((b, i2) => {
      if (b.hidden) return "";
      const t = esc(b.text), title = esc(b.title);
      const lines = t.split("\n").filter(Boolean);
      switch (b.type) {
        case "heading":
          return `<h2 id="part-${i2}">${t}</h2>`;
        case "list":
          return `<ul>${lines.map((l) => `<li>${l}</li>`).join("")}</ul>`;
        case "table":
          return `<div class="scroll-table" tabindex="0" role="region" aria-label="${title || "Data table"}"><table><caption>${title}</caption>${lines.map((l, n) => `<tr>${l.split("|").map((cell) => n ? `<td>${cell}</td>` : `<th scope="col">${cell}</th>`).join("")}</tr>`).join("")}</table></div>`;
        case "callout":
          return `<aside class="sample-note">${title ? `<h3>${title}</h3>` : ""}<p>${t}</p></aside>`;
        case "faq":
          return answers([["Guide", title, t]]);
        case "image":
          return `<figure>${photo(b.photo)}<figcaption>${t}</figcaption></figure>`;
        case "button":
        case "link":
          return link(esc(b.href), t, b.type === "link" ? "text-link" : "button");
        default:
          return `<p>${t.replaceAll("\n", "<br>")}</p>`;
      }
    }).join("");
  }
  function reading(p) {
    const guide = p.type === "guide";
    const headings = p.blocks.map((b, i2) => b.type === "heading" && !b.hidden ? `<a href="#part-${i2}">${esc(b.text)}</a>` : "").join("");
    return `<article class="article-page" data-type="${p.type}">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="read-hero"><div class="wrap">
      ${breadcrumbs(p)}
      <div class="read-intro"><div>${eyebrow(esc(p.category || "Homeowner resources") + " \xB7 " + typeName(p))}<h1>${esc(p.title)}</h1>
      <p class="lead">${esc(p.intro)}</p>
      <button class="text-link" data-print>${icon("printer", 18)} Print this page</button></div>
      ${photo(p.photo, { priority: true })}</div>
    </div></div>
    <div class="wrap read-layout">
      <aside>${headings ? `<nav aria-label="On this page"><h2>On this page</h2>${headings}</nav>` : ""}
        <p>General education only. Your service contract determines eligible parts, exclusions, fees and limits. The examples here do not promise Ready Home Warranty coverage.</p>
      </aside>
      <div class="reading-body">${renderBlocks(p.blocks)}
      <div class="reading-end">${link("coverage-plans.html#terms", "Review the contract checklist")}</div></div>
    </div></article>
    ${suggestions(p.related, "Explore more", guide ? "Related equipment" : "Related articles", guide)}
    ${callout2()}`;
  }

  // src/sections/quote.mjs
  var states = "Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|District of Columbia|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming".split("|");
  var options = (rows) => rows.map((name2) => `<option>${name2}</option>`).join("");
  var steps2 = ["Location", "Property", "Coverage", "Plan", "Contact"];
  function quoteForm(hero2 = false) {
    const prefix = hero2 ? "hq" : "rq";
    const input2 = (id, label, placeholder, attrs = "required") => `<label for="${prefix}-${id}">${label}
    <input class="control" id="${prefix}-${id}" placeholder="${placeholder}" maxlength="${id === "zip" ? 5 : 100}" ${attrs}></label>`;
    const select = (id, label, rows) => `<label for="${prefix}-${id}">${label}
    <select class="control" id="${prefix}-${id}" required><option value="">Select ${label.toLowerCase()}</option>${options(rows)}</select></label>`;
    return `<form id="${hero2 ? "hero-quote" : "quote-form"}" class="quote-request${hero2 ? " hero-form" : ""}" data-prefix="${prefix}" aria-label="${hero2 ? "Get a free quote demo" : "Full home warranty quote demo"}" aria-describedby="${prefix}-notice" novalidate autocomplete="off">
      ${hero2 ? `<div class="hq-title"><span>${icon("shield-check", 26)}</span><h2>Get a free quote</h2></div>` : ""}
      <div class="rq-header"><strong aria-live="polite">Step 1 of 5</strong><button type="button" data-sample>Use sample details</button></div>
      <ol class="rq-track" aria-label="Quote steps">${steps2.map((s, i2) => `<li ${i2 === 0 ? 'aria-current="step"' : ""}><span>${i2 + 1}</span>${s}</li>`).join("")}</ol>
      <div class="rq-step">
        <h3 tabindex="-1"${hero2 ? ' class="sr"' : ""}>Where is your home?</h3>
        ${hero2 ? "" : "<p>Start with a sample location. This demo cannot check availability or prices.</p>"}
        <div class="rq-grid rq-location">${input2("zip", "ZIP code", "02108", 'inputmode="numeric" pattern="[0-9]{5}" required')}${select("state", "State", states)}</div>
        ${input2("address", "Street address (optional)", "123 Example Lane", "")}
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Tell us about the property.</h3>
        <p>Choose the closest description for this example.</p>
        ${select("type", "Property type", ["Single-family home", "Townhouse", "Condo", "Multi-family home", "Other"])}
        ${select("role", "Your situation", ["I own this home", "I\u2019m buying a home", "I\u2019m selling a home", "I\u2019m researching options"])}
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">What matters most to you?</h3>
        <p>Choose one or more areas to check against the sample plans.</p>
        <fieldset class="rq-picks"><legend class="sr">Coverage priorities</legend>
        ${[["snowflake", "Heating and cooling"], ["droplets", "Plumbing and water heaters"], ["zap", "Electrical systems"], ["refrigerator", "Kitchen appliances"], ["washing-machine", "Laundry appliances"], ["waves", "Pool or spa equipment"]].map(([symbol, label]) => `<label>${icon(symbol, 20)}${label}<input type="checkbox" value="${label}"></label>`).join("")}
        </fieldset>
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Choose a sample plan.</h3>
        <p>These examples are for comparison. Extra equipment may require separate terms.</p>
        <fieldset class="rq-plans"><legend class="sr">Choose one sample plan</legend>
        ${context.plans.map((p) => `<label>${icon(p.icon, 22)}<span>${p.name}<small>${p.focus}</small></span><input type="radio" name="${prefix}-sample" value="${p.id}" required></label>`).join("")}
        </fieldset>
      </div>
      <div class="rq-step" hidden>
        <h3 tabindex="-1">Who is the quote for?</h3>
        <p>Use sample details. No calls, emails or texts will be sent.</p>
        <div class="rq-grid rq-contact">${input2("first", "First name", "Alex")}${input2("last", "Last name", "Taylor")}
        ${input2("email", "Email", "alex@example.com", 'type="email" required')}${input2("phone", "Phone", "(202) 555-0143", 'type="tel" required')}</div>
      </div>
      <p class="rq-error" role="alert" id="${prefix}-error"></p>
      <div class="rq-actions"><button type="button" class="text-link" data-return hidden>${icon("arrow-left", 18)} Back</button>
        <button type="submit" class="button"><span>Continue</span> ${icon("arrow-right", 19)}</button>
      </div>
      <div class="rq-review" hidden>
        <h3 tabindex="-1">Your request preview</h3>
        <p>Demo complete. Nothing was sent. This summary gives you a starting point for comparing coverage. It does not include a price or confirm eligibility.</p>
        <dl>${["Location", "Property", "Priorities", "Sample plan", "Contact"].map((k) => `<dt>${k}</dt><dd></dd>`).join("")}</dl>
        <div class="rq-review-tools"><button class="text-link" type="button" data-correct>Edit details</button>
        <button class="text-link" type="button" data-clear>Start over</button></div>
        ${link("coverage-plans.html#compare", "Compare plans", "button")}
      </div>
      <p class="rq-foot" id="${prefix}-notice">${icon("lock-keyhole", 15)} Demo only. Nothing is sent or saved.</p>
    </form>`;
  }
  function fullQuote() {
    return `<section class="quote-area section" aria-labelledby="full-heading"><div class="wrap">
    <div class="quote-art">${photo("dusk", { decorative: true })}</div>
    <div class="quote-intro">${eyebrow("Free quote demo")}<h2 id="full-heading">Start with <em>your home.</em></h2>
      <p>Tell us which repairs concern you most. Compare your priorities with a sample plan and preview a quote request.</p>
      <p class="quote-safe">${icon("lock-keyhole", 19)} Use sample details only. Nothing is sent or saved, and no one will contact you.</p>
    </div>
    ${quoteForm()}
  </div></section>`;
  }

  // src/slides.mjs
  var slides = [
    ["home", "shield-check", "Home warranty coverage", "Home protection,", "made simple.", "Help cover the cost of unexpected repairs to the home systems and appliances you rely on every day."],
    ["kitchen", "house-plug", "Appliance coverage", "Your appliances,", "covered with care.", "Explore protection for the appliances that keep your household running, from the fridge to the dishwasher."],
    ["living", "thermometer-sun", "Heating & cooling", "A little more", "room to relax.", "See how a home warranty can help when your furnace or air conditioner breaks down."],
    ["laundry-room", "washing-machine", "Laundry coverage", "Laundry day,", "back on track.", "Explore washer and dryer coverage, from a drum that won\u2019t spin to a dryer that won\u2019t heat."],
    ["arrival", "wrench", "How it works", "When things break,", "know what\u2019s next.", "Learn what to expect from a service call, from reporting a breakdown to reviewing the repair options."],
    ["dusk", "house", "Coverage plans", "Your home,", "your choice.", "Compare sample plans for your home systems, kitchen appliances and laundry room."]
  ];

  // src/sections/home.mjs
  var benefits = [
    ["shield-check", "Flexible coverage", "Choose what fits your home and routine."],
    ["wallet", "Budget protection", "Prepare for surprise repair costs."],
    ["wrench", "Repair or replacement", "Help with eligible system and appliance failures."],
    ["file-check-2", "Clear plan details", "See what each plan includes at a glance."]
  ];
  function hero() {
    return `<section class="hero" data-delay="${context.state.design.seconds * 1e3}" aria-label="Home warranty highlights" aria-roledescription="carousel">
    <div class="hero-photos">
      ${slides.map(([name2], i2) => photo(name2, { hero: true, priority: i2 === 0, className: `hero-${name2} ${i2 === 0 ? "active" : ""}`, sizes: "100vw", decorative: true })).join("")}
    </div>
    <div class="wrap hero-inner">
      <div class="hero-content">
        <div class="hero-story" aria-live="off" aria-atomic="true">
          ${slides.map(([, symbol, category, heading2, emphasis, body2], i2) => `<div class="story${i2 === 0 ? " active" : ""}" aria-hidden="${i2 !== 0}">
            <p class="hero-label">${icon(symbol, 20)}${category}</p>
            <h1>${heading2} <em>${emphasis}</em></h1>
            <p class="hero-description">${body2}</p>
          </div>`).join("")}
        </div>
        <div class="hero-links">
          ${link("coverage-plans.html#compare", "Compare plans", "button outline hero-plans")}
          <a href="how-it-works.html">How it works ${icon("chevron-right", 17)}</a>
        </div>
      </div>
      ${quoteForm(true)}
    </div>
  </section>
  <section class="benefits" aria-label="Benefits">
    <div class="wrap">${benefits.map(([symbol, label, body2]) => `<div class="benefit">
      <span>${icon(symbol, 28)}</span><div><h2>${label}</h2><p>${body2}</p></div>
    </div>`).join("")}</div>
  </section>`;
  }
  function homepage() {
    return `${hero()}
    <section class="section welcome"><div class="wrap split">
      <div>${eyebrow("Ready Home Warranty")}<h2>What happens when something <em>breaks?</em></h2></div>
      <div><p class="lead">A home warranty is a service contract. It can help with an eligible repair when a listed appliance or home system wears out. The agreement sets the limits and what you pay.</p>
      <p>At Ready Home Warranty, you can explore a breakdown, see where costs can arise and compare sample plans before sharing any information.</p>
      ${link("what-is-a-home-warranty.html", "Understand the basics")}</div>
    </div></section>
    ${coverage()}
    <section class="section steps-section">
      <div class="wrap">
        <div class="section-head"><div>${eyebrow("How it works")}<h2>From breakdown to decision</h2></div>
        ${link("how-it-works.html", "See How It Works")}</div>
        <div class="steps" data-reveal>
          ${steps.map(([symbol, title, body2], i2) => `<div><span>${icon(symbol, 28)}</span><b>Step 0${i2 + 1}</b><h3>${title}</h3><p>${body2}</p></div>`).join("")}
        </div>
        <p class="caption">Service depends on contract terms, fees, limits, exclusions and applicable waiting periods.</p>
      </div>
    </section>
    <section class="section plan-overview"><div class="wrap">
      <div class="section-head"><div>${eyebrow("Sample plans")}<h2>Protection that fits your home</h2></div>
        ${link("coverage-plans.html#compare", "Compare All Plans")}</div>
      ${planCards(true)}
    </div></section>
    <section class="section editorial"><div class="wrap">
      ${photo("kitchen")}
      <div>${eyebrow("Warranty vs. insurance")}<h2>One leak, two questions.</h2>
        <p class="lead">Your dishwasher leaks and the floor buckles. Which agreement should you read first?</p>
        <h3>What failed inside the machine?</h3><p>A service contract may help with a listed pump that wore out. A clogged filter may be treated differently.</p>
        <h3>What about the damaged floor?</h3><p>Ask your homeowners insurer whether the event and resulting damage qualify under your policy.</p>
        ${link("warranty-vs-insurance.html", "Compare the two")}
      </div>
    </div></section>
    ${suggestions(["questions-before-buying", "service-call-fees", "ac-stops-working"], "Homeowner resources", "Before you choose")}
    <section class="section home-faq"><div class="wrap split">
      <div>${eyebrow("FAQs")}<h2>Questions about home warranties?</h2>
      ${link("faqs.html", "View All FAQs")}</div>
      <div>${answers(questions.slice(0, 5))}</div>
    </div></section>
    ${fullQuote()}
  `;
  }

  // src/sections/pages.mjs
  function spread(category, title, body2, action, image) {
    return `<section class="spread"><div class="wrap">
    <div>${eyebrow(category)}<h1>${title}</h1>
    <p class="lead">${body2}</p>${action}</div>
    ${photo(image, { priority: true })}
  </div></section>`;
  }
  function about() {
    return `${spread(
      "About Ready Home Warranty",
      "Home comes <em>first.</em>",
      "A broken furnace or a leaking water heater can upend an ordinary week. We want to make it easier to understand how a home warranty could help with those moments.",
      link("coverage-plans.html", "Explore Coverage", "button"),
      "homeowners"
    )}
  <section class="section"><div class="wrap split">
    <div>${eyebrow("Our approach")}<h2>A clearer way to talk about coverage</h2></div>
    <div class="about-copy">
      <p>\u201CIs my refrigerator covered?\u201D sounds like a simple question. But the answer can change depending on whether the compressor failed or the ice maker stopped working.</p>
      <p>At Ready Home Warranty, we start with the things you use every day. Each example walks through a specific problem and points to the details that matter in a contract.</p>
      <p>Whether you\u2019re looking after your first home, selling a property or helping a buyer compare options, you can explore every sample plan here without sharing your contact details.</p>
      ${link("coverage-plans.html#coverage", "Explore Covered Items")}
    </div>
  </div></section>
  <section class="editorial section"><div class="wrap">
    ${photo("kitchen")}
    <div>${eyebrow("A closer look")}<h2>Start with one room.</h2>
      <p class="lead">Think of your kitchen. Which appliances would be hardest to go without? Check for each one in the plan, then look for limits on parts, labor and installation.</p>
      ${link("coverage-plans.html#compare", "Compare Sample Plans")}
    </div>
  </div></section>
  ${suggestions(["first-time-buyers", "home-sellers", "read-a-contract"], "Guidance by situation", "Where are you in your home journey?")}
  ${callout2("Get to know the basics.", "See the steps from choosing a plan to reviewing a repair.", link("how-it-works.html", "How It Works", "button light"))}`;
  }
  function howItWorks() {
    const tips = [
      ["Before you sign", "Compare the cost of a plan plus service fees with your repair budget. Check your property\u2019s eligibility, the start date and any waiting period."],
      ["Have the details ready", "Write down the make and model, when the problem started and what you noticed. Ask if you need authorization before scheduling a technician."],
      ["Before work begins", "Ask which costs the provider will pay and which are yours. Keep the diagnosis, the written decision and all receipts together."]
    ];
    return `${spread(
      "How it works",
      "From plan to <em>repair.</em>",
      "A home warranty can help pay for eligible breakdowns from everyday wear. Follow the steps below to see how a typical service contract works.",
      link("#process", "Explore the Steps", "button"),
      "arrival"
    )}
  <section class="section" id="process"><div class="wrap narrow">
    <div class="timeline">
      ${steps.map(([, name2, body2], i2) => `<article>
        <span>0${i2 + 1}</span>
        <div><h2>${name2}</h2><p>${body2}</p></div>
        <aside><h3>${tips[i2][0]}</h3><p>${tips[i2][1]}</p></aside>
      </article>`).join("")}
    </div>
    <p class="caption">This is a general guide. Check your contract for service procedures, fees, exclusions, limits and waiting periods.</p>
  </div></section>
  <section class="editorial section"><div class="wrap">
    ${photo("hvac")}<div>${eyebrow("A common example")}<h2>When the heat goes out</h2>
      <p class="lead">Imagine a technician finds a failed furnace blower motor. If your agreement lists the motor and the failure qualifies, the provider may authorize repair up to the plan limit. A service fee may still apply.</p>
      ${link("faqs.html", "More Service Questions")}</div>
  </div></section>
  <section class="section"><div class="wrap split">
    <div>${eyebrow("Service requests")}<h2>What to say when you call</h2><p class="lead">Use the service number in your agreement. Ask for a reference number and written instructions before authorizing repairs.</p>${link("request-warranty-service.html", "Read the service guide")}</div>
    <div class="sample-note"><h3>Example request</h3><p>\u201COur furnace started blowing cool air yesterday evening. The thermostat shows the room below the set temperature. I have the model number and our maintenance record. Who schedules the visit, and when is the service fee due?\u201D</p>
    <p>Describe what you observed. Leave the diagnosis to a professional. For a repeat problem, include the previous work order.</p></div>
  </div></section>
  ${callout2()}`;
  }
  function faqs() {
    const topics = ["All", ...new Set(questions.map(([topic]) => topic))];
    return `<section class="page-intro faq-intro"><div class="wrap">
    ${eyebrow("FAQs")}<h1>How can we <em>help?</em></h1>
    <label class="search">${icon("search", 23)}
      <span class="sr">Search frequently asked questions</span>
      <input type="search" placeholder="Search questions and answers" aria-controls="faq-list">
    </label>
  </div></section>
  <section class="section" aria-label="Answers"><div class="wrap faq-layout">
    <div class="topics"><h2>Browse by topic</h2>
      <div role="group" aria-label="Filter FAQs">${topics.map((name2, i2) => `<button type="button" aria-pressed="${i2 === 0}" data-topic-filter="${name2}">${name2}${icon("chevron-right", 18)}</button>`).join("")}</div>
    </div>
    <div id="faq-list"><p role="status" class="sr"></p>
      ${answers()}
      <div class="no-results" hidden><h2>No matching questions</h2><p>Try a different word or choose another topic.</p><button class="text-link">Clear filters ${icon("x", 16)}</button></div>
    </div>
  </div></section>
  ${suggestions(["common-exclusions", "waiting-periods", "coverage-limits"], "More answers", "Inside the agreement")}
  ${callout2("Still have a question?", "See how to ask about coverage or a sample plan.", link("contact.html", "Contact Us", "button light"))}`;
  }
  function contact() {
    return `<section class="contact section"><div class="wrap">
    <div class="contact-intro">${eyebrow("Contact us")}<h1>Let\u2019s <em>talk.</em></h1>
      <p class="lead">Have a question about a plan or how service works? Try the contact form or browse answers to common questions.</p>
      ${photo("support", { priority: true })}
      <div class="quick-help">${link("faqs.html", "Browse FAQs")}${link("how-it-works.html", "How Service Works")}</div>
    </div>
    <div class="message-card">
      <form id="contact-form" autocomplete="off">
        <h2>Write a message</h2>
        <p class="form-note"><b>Demo only.</b> Use sample details to preview your message. Nothing is sent or saved.</p>
        <label for="name">Full name</label>
        <input class="control" required maxlength="80" placeholder="Alex Morgan" id="name" pattern=".*\\S.*">
        <label for="email">Email address</label>
        <input class="control" type="email" required placeholder="alex@example.com" maxlength="150" id="email">
        <label for="topic">Topic</label>
        <select required id="topic" class="control">
          <option value="">Select a topic</option><option>Coverage and plans</option><option>How service works</option><option>General question</option><option>Website feedback</option>
        </select>
        <label for="message">Message</label>
        <textarea class="control" required rows="4" id="message" maxlength="1500" placeholder="What would you like to know?"></textarea>
        <button class="button" type="submit">Preview Message ${icon("arrow-right", 19)}</button>
      </form>
      <div id="preview" hidden>
        ${eyebrow("Contact demo")}<h2 tabindex="-1">Message preview</h2>
        <p class="form-note">Your message hasn\u2019t been sent. This preview is visible only on this page.</p>
        <dl><dt>From</dt><dd></dd><dt>Email</dt><dd></dd><dt>Topic</dt><dd></dd><dt>Message</dt><dd></dd></dl>
        <div><button class="button" data-edit>Edit Message</button><button class="text-link" data-reset>Start Over ${icon("rotate-ccw", 17)}</button></div>
      </div>
    </div>
  </div></section>
  <section class="section"><div class="wrap split"><div>${eyebrow("Before you write")}<h2>Looking for service?</h2><p class="lead">Use the phone number or website on your current agreement. This demo cannot schedule a repair.</p>${link("request-warranty-service.html", "Prepare a request")}</div>
  <div>${answers([["Help", "What should I include in a plan question?", "Name the item, model type and feature you want to check. Ask for the parts list, exclusions and limits in writing. Use sample data only on this page."], ["Help", "How can I follow up on an existing repair?", "Use your provider\u2019s service channel and have the original request number ready. Ask for the diagnosis, the current decision and the next step."]])}</div></div></section>`;
  }

  // src/render.mjs
  var templates = { index: homepage, "coverage-plans": plansPage, "how-it-works": howItWorks, about, faqs, contact, resources: () => directory(), guides: () => directory(true) };
  var sections = (id) => policyIds.includes(id) ? [policyPage(id)] : templates[id]().trim().split(/(?=<section\b)/);
  var textPattern = (id) => policyIds.includes(id) ? /(<(?:p|h[1-3]|em)(?:\s[^>]*)?>|<\/(?:a|strong)>)([^<>]+)(?=<)/g : /(<(?:p|h[1-3]|em|summary|b)(?:\s[^>]*)?>)([^<>]+)(?=<)/g;
  function sectionTexts(state2, p, key2) {
    configure(state2);
    return [...new Set([...(sections(p.id)[key2] || "").matchAll(textPattern(p.id))].map((r) => r[2].trim()).filter((s) => s.length > 1))];
  }
  function body(p) {
    if (p.type !== "core") return reading(p);
    const parts = sections(p.id);
    const extra = p.blocks.length ? `<section class="wrap custom-blocks reading-body">${renderBlocks(p.blocks)}</section>` : "";
    return p.sections.map((s) => {
      const part = parts[s.key] || "";
      if (!s.visible) return "";
      return part.replace(textPattern(p.id), (match, tag, text) => {
        const edit = s.edits.find((e) => e.from === text.trim());
        return edit ? tag + text.replace(text.trim(), () => esc(edit.to)) : match;
      });
    }).join("") + extra;
  }
  function theme(d) {
    return `:root{--ink:${d.ink};--teal:${d.teal};--mint:${d.mint};--rounded:${d.radius}px;--headline:"${d.font}",Arial,sans-serif}
    .button{border-radius:${d.buttonRadius}px}
    .button:not(.light,.outline,.nav-actions .button){background:linear-gradient(110deg,var(--teal),color-mix(in srgb,var(--teal),black 9%))}
    .header .nav-actions .button{background:linear-gradient(115deg,color-mix(in srgb,var(--mint),white 35%),var(--mint))}`;
  }
  var baseURL = (state2) => state2.base ? new URL(state2.base.replace(/\/?$/, "/")).href : "";
  function url(p, base) {
    return p.canonical || (base ? new URL(p.id === "index" ? "" : p.slug + ".html", base).href : "");
  }
  function documentHTML(p, base) {
    const { state: state2 } = context;
    const canonical = url(p, base);
    const title = p.seoTitle || p.title, description = p.seoDescription || p.description;
    const image = context.media(p.social || p.photo).src;
    const ogImage = base ? new URL(image, base).href : image;
    const schema = { "@context": "https://schema.org", "@type": p.schema, name: p.title, description };
    if (canonical) schema.url = canonical;
    if (p.schema === "Article") {
      schema.headline = p.title;
      if (base) schema.image = ogImage;
    }
    const trail = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs(p).map((a, i2) => ({ "@type": "ListItem", position: i2 + 1, name: a.title, item: url(a, base) }))
    };
    const schemaTag = (data) => `<script type="application/ld+json">${json(data)}<\/script>`;
    const html = `<!doctype html>
<html lang="en-US">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${base && p.indexable ? "index,follow" : "noindex"}">
  <meta name="theme-color" content="${state2.design.ink}">
  <meta property="og:site_name" content="Ready Home Warranty">
  <meta property="og:type" content="${p.type === "article" ? "article" : "website"}">
  <meta property="og:title" content="${esc(p.ogTitle || title)}">
  <meta property="og:description" content="${esc(p.ogDescription || description)}">
  <meta property="og:image" content="${esc(ogImage)}">
  ${canonical ? `<link rel="canonical" href="${esc(canonical)}"><meta property="og:url" content="${esc(canonical)}">` : ""}
  ${p.schema === "None" ? "" : schemaTag(schema) + (base && ["article", "guide", "page"].includes(p.type) ? schemaTag(trail) : "")}
  <link rel="icon" href="${context.media(state2.design.favicon)?.src || "assets/favicon.svg"}">
  ${p.id === "index" && !context.media("home").data ? '<link rel="preload" as="image" fetchpriority="high" imagesrcset="assets/images/home-hero-compact.webp 840w, assets/images/home-hero-small.webp 1080w, assets/images/home-hero.webp 1774w" imagesizes="100vw">' : ""}
  <link rel="stylesheet" href="assets/site.css">
  <style>${theme(state2.design)}</style>
  ${tracking(state2.integrations)}
  <script defer src="assets/site.js"><\/script>
</head>
<body data-motion="${state2.design.motion}">
  ${header(p.id)}
  <main id="main">${body(p)}</main>
  ${footer(p.id)}
  ${quoteDialog()}
</body>
</html>`;
    return html.replace(/^[ \t]+$/gm, "").replace(/href="([a-z0-9-]+)\.html(#[\w-]+)?"/g, (match, id, hash = "") => {
      const dest = context.find(id);
      if (!dest) {
        if (["pool-spa", "what-is-a-home-warranty", "warranty-vs-insurance", "request-warranty-service", "compare-home-warranties"].includes(id)) {
          const fallback = context.find(id === "pool-spa" ? "guides" : "resources");
          return 'href="' + fallback.slug + '.html"';
        }
        return match;
      }
      return `href="${dest.slug}.html${hash}"`;
    });
  }
  function generate(state2, onlyId = "") {
    validate2(state2);
    const base = baseURL(state2);
    const files = {}, urls = [];
    configure({ ...state2, pages: state2.pages.map((p) => p.id === onlyId ? { ...p, status: "published" } : p) });
    for (const p of context.list) {
      if (onlyId && onlyId !== p.id) continue;
      files[p.slug + ".html"] = documentHTML(p, base);
      if (base && p.indexable) urls.push(url(p, base));
    }
    if (!onlyId) for (const [file, html] of Object.entries(files)) {
      files[file] = html.replace(/href="([a-z0-9-]+\.html)?#(terms|coverage|process)"/g, (full, target = "", anchor) => files[target || file]?.includes('id="' + anchor + '"') ? full : 'href="' + (target || file) + '"');
    }
    files["robots.txt"] = base ? `User-agent: *
Allow: /
Sitemap: ${base}sitemap.xml
` : "User-agent: *\nDisallow: /\n";
    if (base) files["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${[...new Set(urls)].map((href) => `<url><loc>${esc(href)}</loc></url>`).join("\n  ")}
</urlset>`;
    return files;
  }

  // admin/reports.mjs
  var normalize = (value) => String(value || "").replace(/\s+/g, " ").trim().toLowerCase();
  var blank2 = (value) => typeof value !== "string" || !value.trim();
  var absolute = (value) => {
    try {
      const url2 = new URL(value);
      return /^https?:$/.test(url2.protocol) && !url2.username && !url2.password;
    } catch {
      return false;
    }
  };
  var words = (text) => new Set(normalize(text).match(/[a-z0-9]{4,}/g) || []);
  function inspectSchema(doc) {
    const warnings = /* @__PURE__ */ new Set();
    const inspect = (node, context2) => {
      if (!node || typeof node !== "object") return warnings.add("Expected a JSON-LD object.");
      if (Array.isArray(node)) {
        if (node.length === 0) warnings.add("Empty JSON-LD array.");
        return node.forEach((entry) => inspect(entry, context2));
      }
      const vocabulary = node["@context"] || context2;
      if (!/^https?:\/\/schema\.org\/?$/.test(vocabulary)) warnings.add("Check the Schema.org context.");
      if (node["@graph"]) return inspect(node["@graph"], vocabulary);
      const types = [node["@type"]].flat();
      if (types.some(blank2) || !types.length) warnings.add("Missing structured data type.");
      if (node.url && !absolute(node.url)) warnings.add("Use an absolute web URL in structured data.");
      if (types.includes("BreadcrumbList")) {
        const list3 = node.itemListElement;
        if (!Array.isArray(list3) || list3.length < 2 || list3.some((item, i2) => {
          const target = item?.item;
          const href = typeof target === "object" ? target?.["@id"] : target;
          return item?.["@type"] !== "ListItem" || item.position !== i2 + 1 || blank2(item.name || target?.name) || (!blank2(href) || i2 < list3.length - 1) && !absolute(href);
        })) warnings.add("Check breadcrumb names, positions and URLs. Include at least two ordered ListItems.");
      }
      if (types.some((type) => ["Article", "BlogPosting", "NewsArticle"].includes(type))) {
        if (blank2(node.headline)) warnings.add("Add a descriptive article headline.");
        for (const date of [node.datePublished, node.dateModified]) {
          if (date && (!/^\d{4}-\d{2}-\d{2}/.test(date) || Number.isNaN(Date.parse(date)))) warnings.add("Check article dates.");
        }
        if (node.image && [node.image].flat().some((img) => !absolute(img?.url || img))) {
          warnings.add("Supply an absolute article image URL.");
        }
      }
      if (types.includes("FAQPage") && (!Array.isArray(node.mainEntity) || !node.mainEntity.length || node.mainEntity.some((item) => item?.["@type"] !== "Question" || blank2(item.name) || item.acceptedAnswer?.["@type"] !== "Answer" || blank2(item.acceptedAnswer?.text)))) {
        warnings.add("Check the FAQ question and answer pairs.");
      }
    };
    const blocks = doc.querySelectorAll('script[type="application/ld+json"]');
    for (const block of blocks) {
      try {
        inspect(JSON.parse(block.textContent));
      } catch {
        warnings.add("Unreadable JSON-LD. Check the syntax.");
      }
    }
    return { count: blocks.length, warnings: [...warnings] };
  }
  function robotRules(content) {
    let wildcard = false;
    const rules = [];
    for (const line of content.split(/\r?\n/)) {
      const directive = line.split("#")[0].trim().match(/^([\w-]+)\s*:\s*(.*)$/);
      if (!directive) continue;
      const key2 = directive[1].toLowerCase();
      const value = directive[2].trim();
      if (key2 === "user-agent") wildcard = value === "*";
      if (wildcard && value && ["allow", "disallow"].includes(key2)) rules.push({ key: key2, value });
    }
    return rules.sort((a, b) => b.value.length - a.value.length || a.key.localeCompare(b.key));
  }
  function sitemapCheck(xml, expected, parser) {
    if (!xml?.trim()) return { status: "Missing", count: 0, problems: expected.length ? ["Create a sitemap for indexable pages."] : [] };
    const doc = parser.parseFromString(xml, "application/xml");
    if (doc.querySelector("parsererror") || doc.documentElement.localName !== "urlset" || doc.documentElement.namespaceURI !== "http://www.sitemaps.org/schemas/sitemap/0.9") {
      return { status: "Check XML", count: 0, problems: ["Invalid sitemap XML or namespace."] };
    }
    const entries = [...doc.querySelectorAll("url")].map((node) => node.querySelector("loc")?.textContent.trim());
    const unique2 = new Set(entries);
    const problems = [];
    if (unique2.size !== entries.length) problems.push("Duplicate sitemap URLs.");
    for (const location2 of unique2) {
      if (!absolute(location2)) problems.push("Invalid or missing URL.");
      else if (!expected.includes(location2)) problems.push("Unexpected URL \xB7 " + location2);
    }
    for (const location2 of expected) {
      if (!unique2.has(location2)) problems.push("Missing URL \xB7 " + location2);
    }
    return { status: problems.length ? "Check URLs" : "Parsed", count: entries.length, problems };
  }
  function repeatedCopy(main) {
    const seen = /* @__PURE__ */ new Set();
    for (const node of main.querySelectorAll("p, li")) {
      const paragraph2 = normalize(node.textContent);
      if (paragraph2.length < 60) continue;
      if (seen.has(paragraph2)) return paragraph2.slice(0, 76);
      seen.add(paragraph2);
    }
    return "";
  }
  function audit(files, base = "", media = []) {
    const parser = new DOMParser();
    const site = new URL(absolute(base) ? base.replace(/\/?$/, "/") : "https://preview.invalid/");
    const robots = files["robots.txt"] || "";
    const rules = robotRules(robots);
    const rows = [];
    const defects = [];
    const flag = (type, page2, detail) => defects.push({ type, page: page2, detail });
    const paths = Object.keys(files).filter((file) => file.endsWith(".html") && typeof files[file] === "string");
    const assetNames = new Set(media.map((m) => m.src));
    let blocks = 0;
    for (const file of paths) {
      const doc = parser.parseFromString(files[file], "text/html");
      const main = doc.querySelector("main") || doc.body;
      const get = (selector, attr) => doc.querySelector(selector)?.getAttribute(attr)?.trim() || "";
      const title = doc.title.trim();
      const description = get('meta[name="description" i]', "content");
      const canonical = get('link[rel~="canonical" i]', "href");
      const url2 = new URL(file === "index.html" ? "" : file, site);
      const blocked = rules.find((rule) => url2.pathname.startsWith(rule.value))?.key === "disallow";
      const noindex = [...doc.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')].some((meta) => /\b(noindex|none)\b/i.test(meta.content));
      if (!title) flag("title", file, "Add a page title.");
      if (!description) flag("description", file, "Add a meta description.");
      if (!canonical || !absolute(canonical) || canonical.includes("#") || doc.querySelectorAll('link[rel~="canonical" i]').length > 1) {
        flag("canonical", file, canonical ? "Review the canonical URL." : "Missing canonical URL.");
      }
      const reading2 = main.querySelector(".reading-body");
      const h1 = main.querySelector("h1")?.textContent.trim() || "";
      const subhead = (reading2 || main).querySelector("h2")?.textContent.trim() || "";
      if (!h1 || !subhead) flag("headings", file, !h1 ? "Add a primary heading." : "Add a section heading.");
      for (const img of doc.images) {
        const alt = img.getAttribute("alt");
        if (alt === null || alt !== "" && !alt.trim()) flag("alt", file, img.getAttribute("src") || "Image without alt text");
      }
      const schema = inspectSchema(doc);
      blocks += schema.count;
      if (schema.warnings.length) flag("schema", file, schema.warnings.join(" "));
      const body2 = reading2 ? [h1, main.querySelector(".read-intro .lead")?.textContent, reading2.textContent].join(" ") : [...main.querySelectorAll("h1, h2, h3, p, li, summary")].map((el) => el.textContent).join(" ");
      rows.push({
        file,
        title,
        description,
        canonical,
        h1,
        subhead,
        body: normalize(body2),
        indexable: !blocked && !noindex,
        blocked,
        noindex,
        url: url2.href,
        repeated: repeatedCopy(reading2 || main),
        article: !!doc.querySelector(".article-page"),
        ids: new Set([...doc.querySelectorAll("[id]")].map((node) => node.id)),
        links: [...doc.querySelectorAll("a[href]")].map((a) => ({
          href: a.getAttribute("href").trim(),
          inBody: main.contains(a) && !a.closest("nav, dialog")
        })),
        outgoing: /* @__PURE__ */ new Set(),
        incoming: /* @__PURE__ */ new Set()
      });
    }
    const targets = new Map(rows.map((row) => [row.file, row]));
    for (const row of rows) {
      for (const { href, inBody } of row.links) {
        if (/^(tel:|mailto:)/i.test(href)) continue;
        try {
          const url2 = new URL(href, row.url);
          if (!href || !["http:", "https:"].includes(url2.protocol)) throw Error();
          if (url2.origin !== site.origin) continue;
          if (!url2.pathname.startsWith(site.pathname)) throw Error();
          const file = decodeURIComponent(url2.pathname.slice(site.pathname.length)) || "index.html";
          const dest = targets.get(file);
          if (!dest) {
            if (Object.hasOwn(files, file) || assetNames.has(file)) continue;
            throw Error();
          }
          if (url2.hash && !dest.ids.has(decodeURIComponent(url2.hash.slice(1)))) throw Error();
          if (dest !== row) {
            dest.incoming.add(row.file);
            if (inBody) row.outgoing.add(file);
          }
        } catch {
          flag("broken", row.file, href || "Empty link");
        }
      }
      delete row.links;
    }
    for (const row of rows) {
      if (!row.incoming.size && row.file !== "index.html") flag("orphaned", row.file, "No links from other published pages.");
    }
    for (const field2 of ["title", "description"]) {
      const groups = /* @__PURE__ */ new Map();
      for (const row of rows) {
        const text = normalize(row[field2]);
        if (!text) continue;
        if (!groups.has(text)) groups.set(text, []);
        groups.get(text).push(row.file);
      }
      for (const group of groups.values()) {
        if (group.length > 1) for (const file of group) {
          flag(
            field2 === "title" ? "duplicateTitle" : "duplicateDescription",
            file,
            "Matches " + group.filter((name2) => name2 !== file).join(", ")
          );
        }
      }
    }
    for (const m of media) {
      if (m.bytes > 500 * 1024) flag("oversized", m.src, Math.ceil(m.bytes / 1024) + " KiB. Compress or resize this image.");
      if (blank2(m.alt)) flag("alt", m.src, "Add descriptive alt text in the media library.");
    }
    const eligible = rows.filter((row) => row.indexable);
    const expected = [...new Set(eligible.map((row) => absolute(row.canonical) ? row.canonical : row.url))];
    const sitemap = sitemapCheck(files["sitemap.xml"], expected, parser);
    for (const problem of sitemap.problems) flag("sitemap", "sitemap.xml", problem);
    if (!/^\s*user-agent:\s*\*/im.test(robots)) flag("robots", "robots.txt", "Missing default crawler rules.");
    if (eligible.length && !robots.includes(new URL("sitemap.xml", site).href)) {
      flag("robots", "robots.txt", "Check the sitemap reference.");
    }
    const count = (type) => defects.filter((issue) => issue.type === type).length;
    return {
      published: rows.length,
      indexable: eligible.length,
      issues: defects.length,
      missing: count("title") + count("description"),
      titles: count("title"),
      descriptions: count("description"),
      duplicates: count("duplicateTitle") + count("duplicateDescription"),
      duplicateTitles: count("duplicateTitle"),
      duplicateDescriptions: count("duplicateDescription"),
      broken: count("broken"),
      oversized: count("oversized"),
      orphaned: count("orphaned"),
      alt: count("alt"),
      canonical: count("canonical"),
      headings: count("headings"),
      schema: count("schema"),
      rows,
      defects,
      robots,
      sitemap,
      blocks
    };
  }
  var publicLinks = {
    analytics: ["https://analytics.google.com/", "Open Google Analytics"],
    consent: ["https://developers.google.com/tag-platform/security/guides/consent", "Consent setup"],
    enhanced: ["https://support.google.com/analytics/answer/9216061?hl=en", "Enhanced measurement"],
    console: ["https://search.google.com/search-console/", "Open Search Console"],
    verification: ["https://support.google.com/webmasters/answer/9008080?hl=en", "Ownership verification"],
    validate: ["https://search.google.com/test/rich-results", "Rich Results Test"],
    schema: ["https://validator.schema.org/", "Schema.org validator"],
    container: ["https://tagmanager.google.com/", "Google Tag Manager"],
    ads: ["https://ads.google.com/", "Google Ads"]
  };
  var external = (...keys2) => `<div class="report-links">${keys2.map((key2) => {
    const [url2, label] = publicLinks[key2];
    return `<a href="${url2}" target="_blank" rel="noopener noreferrer">${label} \u2197</a>`;
  }).join("")}</div>`;
  var panel = (title, content) => `<section class="panel report-panel"><h2>${title}</h2>${content}</section>`;
  var metrics = (entries) => `<dl class="report-metrics">${entries.map(([key2, value]) => `<div><dt>${esc(key2)}</dt><dd>${esc(value)}</dd></div>`).join("")}</dl>`;
  var table = (columns, rows) => `<div class="table-wrap report-table"><table>
  <thead><tr>${columns.map((col) => `<th scope="col">${esc(col)}</th>`).join("")}</tr></thead>
  <tbody>${rows.map((row) => `<tr>${row.map((text) => `<td>${esc(text)}</td>`).join("")}</tr>`).join("")}</tbody>
</table></div>`;
  var save = (label) => `<button type="button" data-save-config class="btn primary">${label}</button>
  <p class="muted">Changes stay in this browser until you export and deploy a new build.</p>`;
  var input = (settings, key2, label) => `<label>${label}
  <input data-config="${key2}" spellcheck="false" autocomplete="off" value="${esc(settings[key2])}"></label>`;
  var checkbox = (settings, key2, label) => `<label class="report-check">
  <input data-config="${key2}" type="checkbox" ${settings[key2] ? "checked" : ""}>${label}</label>`;
  var provider = (settings, key2, label) => `<label>${label}<select data-config="${key2}">
  <option value="">No provider selected</option>
  ${providers[key2].map((name2) => `<option ${settings[key2] === name2 ? "selected" : ""}>${name2}</option>`).join("")}
</select></label>`;
  var issueNames = {
    title: "Missing title",
    description: "Missing description",
    duplicateTitle: "Duplicate title",
    duplicateDescription: "Duplicate description",
    headings: "Headings",
    alt: "Image alt text",
    broken: "Broken link",
    oversized: "Large image",
    orphaned: "Orphaned page",
    canonical: "Canonical URL",
    schema: "Structured data",
    sitemap: "Sitemap",
    robots: "Crawler rules"
  };
  function diagnostics(result) {
    const grouped = Object.entries(issueNames).map(([key2, label]) => {
      const entries = result.defects.filter((item) => item.type === key2);
      if (!entries.length) return "";
      return `<details><summary>${label} <span class="badge">${entries.length}</span></summary>
      ${table(["File", "Finding"], entries.map((item) => [item.page, item.detail]))}</details>`;
    }).join("");
    return panel("Local audit", `<p>Review the generated HTML and media for ${result.published} published pages. These checks cannot measure rankings or confirm Google indexing.</p>
    ${metrics([
      ["Indexable pages", result.indexable],
      ["Missing titles", result.titles],
      ["Missing descriptions", result.descriptions],
      ["Duplicate titles", result.duplicateTitles],
      ["Duplicate descriptions", result.duplicateDescriptions],
      ["Alt text issues", result.alt],
      ["Canonical issues", result.canonical],
      ["Broken links", result.broken],
      ["Orphaned pages", result.orphaned],
      ["Missing headings", result.headings],
      ["Images over 500 KiB", result.oversized],
      ["Schema warnings", result.schema]
    ])}
    <h3>Findings by type</h3>${grouped || "<p>No issues found in the local checks.</p>"}
    <p class="muted">Duplicates count affected pages. An empty alt attribute is allowed for decorative images. Size warnings use the media library.</p>`);
  }
  function crawlReport(result, base) {
    const map = absolute(base) ? new URL("sitemap.xml", base.replace(/\/?$/, "/")).href : "";
    return panel("Crawling and structured data", `
    ${metrics([
      ["Sitemap", result.sitemap.status],
      ["URLs listed", result.sitemap.count],
      ["Indexable", result.indexable],
      ["Canonical issues", result.canonical],
      ["JSON-LD blocks", result.blocks],
      ["Pages to check", result.schema]
    ])}
    <p>${map ? "Sitemap URL \xB7 <code>" + esc(map) + "</code>" : "Set the public site URL before publishing to generate canonical addresses and a public sitemap."}</p>
    <details><summary>Robots configuration</summary><pre>${esc(result.robots || "Missing robots.txt")}</pre></details>
    <details><summary>Page indexability and canonical URLs</summary>
    ${table(["Page", "Local rules", "Canonical URL"], result.rows.map((row) => [
      row.file,
      row.indexable ? "Allowed" : row.noindex ? "Noindex" : "Blocked by robots.txt",
      row.canonical || "Missing"
    ]))}</details>
    <p class="muted">The local audit reads the site\u2019s robots rules, page directives and JSON-LD. It checks JSON syntax, context, types, breadcrumb order and selected article and FAQ fields. Test the published URLs separately.</p>
    ${external("validate", "schema")}`);
  }
  function assistant(result, state2) {
    const pages2 = new Map(state2.pages.map((page2) => [page2.slug.replace(/\.html$/, "") + ".html", page2]));
    const terms = (row) => {
      const ignore = /* @__PURE__ */ new Set(["home", "homeowners", "homeowner", "safe", "secure", "warranty", "warranties", "your", "what", "when", "from", "with", "that", "this", "about", "does", "should", "have", "there"]);
      const page2 = pages2.get(row.file);
      return [...words([row.h1, row.title, page2?.keyword, page2?.category, page2?.tags].join(" "))].filter((word) => !ignore.has(word));
    };
    const articles2 = result.rows.filter((row) => {
      const type = pages2.get(row.file)?.type;
      return type ? type === "article" : row.article;
    }).map((row) => ({ row, terms: terms(row) }));
    const advice = result.rows.map((row) => {
      const page2 = pages2.get(row.file);
      const keyword = normalize(page2?.keyword);
      const actions = [];
      if (!row.title || row.title.length > 65 || row.title.length < 20 || result.defects.some((issue) => issue.type === "duplicateTitle" && issue.page === row.file)) {
        const raw = (row.h1 || page2?.title || row.title).replace(/\s*[|–—]\s*Ready Home Warranty.*$/i, "").trim();
        const candidate = raw.length > 58 ? raw.slice(0, 59).replace(/\s+\S*$/, "") : raw;
        actions.push(candidate ? "Try \u201C" + candidate + (candidate.length < 48 ? " | Ready Home Warranty" : "") + "\u201D." : "Write a unique title that explains the page.");
      }
      if (!row.description) actions.push("Summarize the main benefit in a meta description.");
      else if (row.description.length > 165) actions.push("Lead the description with the key point.");
      if (!keyword) actions.push("Choose a focus phrase for this page.");
      else {
        if (!row.body.includes(keyword)) actions.push("Check whether \u201C" + keyword + "\u201D fits the page copy.");
        if (!normalize(row.title).includes(keyword)) actions.push("Consider the focus phrase in the title.");
        if (row.body.split(keyword).length > 6) actions.push("Review repeated uses of the focus phrase.");
      }
      if (!row.h1 || !row.subhead) actions.push("Add a descriptive " + (!row.h1 ? "main heading." : "subheading."));
      if (row.repeated) actions.push("Review the repeated passage \u201C" + row.repeated + "\u2026\u201D.");
      if (row.outgoing.size < 2) actions.push("Link to useful next steps within the page copy.");
      const tokens = terms(row);
      const suggestions2 = articles2.filter((entry) => entry.row !== row && !row.outgoing.has(entry.row.file)).map((entry) => ({ page: entry.row, score: entry.terms.filter((w) => tokens.includes(w)).length })).filter((entry) => entry.score).sort((a, b) => b.score - a.score).slice(0, 2).map((entry) => entry.page.h1 || entry.page.title);
      return [row.file, actions.join(" ") || "No writing flags.", suggestions2.join(" \xB7 ") || "No matching articles"];
    });
    return panel("SEO writing assistant", `<p>Local rules review your headings, focus phrase, metadata, repeated passages and links. Suggested articles share words with the topic and have no existing link in the main copy.</p>
    <details><summary>Review suggestions for ${advice.length} pages</summary>${table(["Page", "Writing suggestions", "Related reading"], advice)}</details>
    <p class="muted">Treat 20\u201365 title characters and around 165 description characters as editing cues. Search engines choose how much to show. Use natural language and skip suggestions that do not fit.</p>`);
  }
  function analytics(settings) {
    return panel("Google Analytics 4", `<span class="badge">${settings.enabled ? "Configured \xB7 consent required" : "Tracking disabled"}</span>
    <p>Live reporting requires a connected Google Analytics property. This studio does not retrieve visitor data.</p>
    <div class="fields">${input(settings, "measurement", "Web stream measurement ID (G-)")}
      ${checkbox(settings, "enabled", "Enable analytics after opt-in")}
      ${checkbox(settings, "remember", "Remember choices for up to 90 days")}</div>
    <p class="muted">Visitors must explicitly allow analytics. Clear the remember option to keep their choice in this tab only. Advertising consent stays off.</p>
    <h3>Events after consent</h3><div class="fields">
      ${Object.entries(eventLabels).map(([key2, label]) => checkbox(settings, key2, label)).join("")}</div>
    <p class="muted">Quote and contact previews are demonstrations. Events exclude form values.</p>
    ${save("Save analytics settings")}`) + panel("Connect and test", `<ol>
      <li>In Analytics Admin, open Data streams and select the web stream. Copy its public measurement ID.</li>
      <li>Turn off enhanced measurement and automatic user-provided data collection. Remove other tags that could duplicate visits or collect form information.</li>
      <li>Review the consent notice, choose events, save, then deploy the updated site over HTTPS.</li>
      <li>Use a fresh browser session. Check that declining loads no Google tag. Allow analytics and confirm a single page view in Realtime. Test the selected demo events.</li>
    </ol>${external("analytics", "enhanced", "consent")}`);
  }
  function searchConsole(settings, result, base) {
    return panel("Google Search Console", `<span class="badge">${settings.verification ? "Token configured \xB7 verification pending" : "Connection required"}</span>
    <p>Google confirms ownership. This studio has no access to private reports or indexing decisions.</p>
    <ol>
      <li>Add your public URL-prefix property in Search Console. Choose HTML tag verification.</li>
      <li>Paste the public content value from the tag. Save, export and deploy the site, then confirm the tag in the homepage source.</li>
      <li>Select Verify in Search Console. Keep the tag after verification. Submit the sitemap and use URL Inspection for important pages.</li>
    </ol>
    <div class="fields">${input(settings, "verification", "Public verification token")}</div>
    ${save("Save verification settings")}${external("console", "verification")}`) + crawlReport(result, base);
  }
  function integrations(settings) {
    return panel("Public site identifiers", `<p>Use Analytics to enable opt-in tracking and Search Console to verify ownership. These are public settings. Never paste a password, private token or API key.</p>
    <div class="fields">
      ${input(settings, "measurement", "GA4 measurement ID (G-)")}
      ${input(settings, "verification", "Search Console verification content")}
      ${input(settings, "gtm", "Tag Manager container ID (GTM-)")}
      ${input(settings, "ads", "Google Ads conversion ID (AW-)")}
    </div>
    <h3>Delivery preferences</h3><div class="fields">
      ${provider(settings, "contactProvider", "Contact delivery")}
      ${provider(settings, "marketingProvider", "Email marketing")}
    </div>
    <p>Tag Manager and Ads IDs are planning settings only. The site loads neither a container nor conversion tags. Review the container, consent rules and conversion definitions before implementing either service.</p>
    <p>Provider choices do not connect a service. Sending mail or subscribing a visitor requires a secure server integration and appropriate consent.</p>
    ${save("Save integrations")}${external("container", "ads")}`);
  }
  function forms(settings) {
    return panel("Form delivery", `<span class="badge">Demonstration only</span>
    <p>All forms validate in the visitor\u2019s browser. Entries are never delivered to this studio, stored as leads or sent to a provider.</p>
    ${table(["Form", "Visitor experience", "Delivery"], [
      ["Quick quote", "Checks ZIP format and previews the sample selection.", "Off"],
      ["Full quote form", "The hero and lower homepage forms preview location, property, coverage, a plan and sample contact details.", "Off"],
      ["Contact", "Validates contact details and previews the message.", "Off"]
    ])}
    <div class="fields">${provider(settings, "contactProvider", "Preferred contact provider")}
      ${provider(settings, "marketingProvider", "Preferred email marketing provider")}</div>
    <p>These choices are for planning. Before enabling delivery, connect a secure server, review spam protection and retention, and add separate marketing consent.</p>
    ${save("Save delivery preferences")}`);
  }
  function reportView(tab2, result, state2) {
    const settings = { ...defaults, ...state2.integrations };
    switch (tab2) {
      case "health":
        return diagnostics(result) + crawlReport(result, state2.base);
      case "seo":
        return diagnostics(result) + assistant(result, state2) + crawlReport(result, state2.base);
      case "analytics":
        return analytics(settings);
      case "console":
        return searchConsole(settings, result, state2.base);
      case "integrations":
        return integrations(settings);
      case "forms":
        return forms(settings);
      default:
        return "";
    }
  }

  // admin/workspace.mjs
  var key = "safe-secure-home.studio.v1";
  var bufferKey = key + ".editing";
  var cache;
  var timer;
  function notice(message) {
    const status = document.querySelector("#notice");
    status.textContent = message;
    status.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => {
      status.hidden = true;
    }, 5200);
  }
  var storageError = "Browser storage is full or unavailable. Export a backup and free space before saving again.";
  var previous;
  function load() {
    try {
      previous = localStorage.getItem(key);
      if (previous) return readWorkspace(JSON.parse(previous));
    } catch {
      notice("Could not open the local file. Save a backup before restoring a valid copy.");
    }
    const site = seed();
    if (location.origin === "https://readyhomewarranty.com") site.base = location.origin + "/";
    return site;
  }
  var state = load();
  function save2(action, next = state) {
    validate2(next);
    if (previous !== localStorage.getItem(key)) throw Error("This workspace changed in another tab. Reload to sync before editing.");
    const history2 = [{ action, at: (/* @__PURE__ */ new Date()).toISOString() }, ...next.history].slice(0, 45);
    const raw = JSON.stringify({ ...next, history: history2 });
    try {
      localStorage.setItem(key, raw);
    } catch {
      throw Error(storageError);
    }
    previous = raw;
    Object.assign(state, next, { history: history2 });
    cache = null;
  }
  function snapshot() {
    if (!cache) {
      const files = generate(state);
      cache = { files, report: audit(files, state.base, state.media) };
    }
    return cache;
  }
  function used() {
    const pages2 = Object.values(snapshot().files).join("\n");
    return new Set(state.media.filter((m) => pages2.includes(m.src) || pages2.includes(m.hero || "!absent!") || state.pages.some((p) => p.photo === m.id || p.social === m.id || p.blocks.some((b) => b.photo === m.id))).map((m) => m.id));
  }
  function preview(frame, data, id = "index") {
    const page2 = data.pages.find((p) => p.id === id);
    const settings = { ...data, integrations: { ...data.integrations, enabled: false } };
    let html = generate(settings, id)[page2.slug + ".html"];
    for (const m of data.media) if (m.data) html = html.replaceAll(m.src, m.data);
    frame.setAttribute("sandbox", "allow-same-origin");
    frame.setAttribute("title", "Static preview of " + page2.title);
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "").replace("<head>", '<head><base href="' + new URL("../", location.href).href + '">');
    frame.srcdoc = html.replace("<body ", "<body inert ").replace("</head>", "<style>*{animation:none!important;transition:none!important}</style></head>");
  }
  function download(name2, body2, type) {
    const url2 = URL.createObjectURL(new Blob([body2], { type }));
    const a = document.createElement("a");
    a.href = url2;
    a.download = name2;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url2), 15e3);
  }
  function backup() {
    download("Ready-Home-Warranty-backup-" + (/* @__PURE__ */ new Date()).toISOString().replace(/\D/g, "").slice(0, 14) + ".json", JSON.stringify(state, null, 2), "application/json");
  }
  async function restore(file) {
    if (!file || file.size > 8e6) throw Error("Choose a JSON backup under 8 MB.");
    let next;
    try {
      next = JSON.parse(await file.text());
    } catch {
      throw Error("The selected file is not valid JSON.");
    }
    next = readWorkspace(next);
    for (const m of next.media) if (m.data) {
      const img = new Image();
      img.src = m.data;
      await img.decode();
      if (img.naturalWidth !== m.width || img.naturalHeight !== m.height || atob(m.data.split(",")[1]).length !== m.bytes) throw Error("Image metadata mismatch.");
    }
    if (!confirm("Restore " + next.pages.length + " pages from this backup? The current workspace will be downloaded first. Tracking and price approvals will be turned off for review.")) return false;
    backup();
    next.integrations.enabled = false;
    next.plans.forEach((p) => {
      p.approved = false;
    });
    save2("Restored a validated backup", next);
    localStorage.removeItem(bufferKey);
    return true;
  }
  async function publish() {
    const { report, files } = snapshot();
    if (report.broken || report.schema) throw Error("Resolve broken links or structured data errors in Site Health before exporting.");
    const data = structuredClone(state);
    const inputs = Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)]));
    const html = Object.values(files).join("\n");
    const include = define_PUBLIC_FILES_default.filter((f) => !f.startsWith("assets/images/") || html.includes(f));
    await Promise.all(include.map(async (path) => {
      if (data.media.some((m) => m.src === path && m.data)) return;
      const res = await fetch("../" + path, { cache: "no-store" });
      if (!res.ok) throw Error("Missing asset " + path);
      inputs[path] = new Uint8Array(await res.arrayBuffer());
    }));
    for (const m of data.media) if (m.data && html.includes(m.src)) inputs[m.src] = Uint8Array.from(atob(m.data.split(",")[1]), (c) => c.charCodeAt(0));
    download("Ready-Home-Warranty-public.zip", zipSync(inputs, { level: 4 }), "application/zip");
  }

  // admin/record-id.mjs
  function recordId() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
  }

  // admin/visuals.mjs
  var size = (bytes) => bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KiB`;
  var details = (m) => `${m.width} \xD7 ${m.height} \xB7 ${size(m.bytes)}`;
  var imageSrc = (m) => m.data || "../" + m.src;
  var categories = (media) => [...new Set(media.map((m) => m.category).filter(Boolean))].sort();
  var option = (value, label, selected) => `<option value="${esc(value)}"${value === selected ? " selected" : ""}>${esc(label)}</option>`;
  var imageName = (m) => m.id.startsWith("upload-") ? m.alt || m.id : m.id.replaceAll("-", " ");
  var large = (m) => m.bytes > 500 * 1024;
  function requireText(input2, message) {
    const validate3 = () => input2.setCustomValidity(input2.value.trim() ? "" : message);
    input2.addEventListener("input", validate3);
    validate3();
  }
  async function compress(file) {
    if (!/^image\/(png|webp|jpeg|avif)$/.test(file.type))
      throw new Error("Choose a JPEG, PNG, AVIF or WebP image.");
    const bitmap = await createImageBitmap(file).catch(() => {
      throw new Error("This image could not be decoded. Try exporting it as a JPEG or PNG.");
    });
    const canvas = document.createElement("canvas");
    try {
      const scale = Math.min(1, 1920 / bitmap.width, 1440 / bitmap.height);
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    } finally {
      bitmap.close();
    }
    const { width, height } = canvas;
    let encoded;
    for (const quality of [0.85, 0.77, 0.69]) {
      const data = canvas.toDataURL("image/webp", quality);
      const prefix = "data:image/webp;base64,";
      if (!data.startsWith(prefix)) throw new Error("Use a browser that can export WebP images.");
      const bytes = Math.floor((data.replace(/=+$/, "").length - prefix.length) * 3 / 4);
      encoded = { data, bytes, width, height };
      if (!large(encoded)) break;
    }
    return encoded;
  }
  function mediaLibrary(root2, state2, api2) {
    root2.innerHTML = `<section class="panel v-library">
    <div class="v-row"><div><h2>Image library</h2>
      <p class="muted">Images stay in this browser. Export a backup to keep a copy of your uploads.</p>
    </div><button type="button" class="btn primary" data-upload>Upload image</button></div>
    <div class="v-filters">
      <label>Search images<input type="search" placeholder="Filename or alt text"></label>
      <label>Category<select data-category></select></label>
      <label>Filter<select data-filter><option value="">All images</option>
        <option value="used">In use</option><option value="unused">Unused</option>
        <option value="local">Local changes</option><option value="large">Over 500 KiB</option>
        <option value="alt">Missing alt text</option></select></label>
    </div>
    <p data-count class="muted" role="status"></p>
    <div class="v-gallery"></div>
    <dialog class="v-editor" aria-labelledby="v-editor-title"></dialog>
  </section>`;
    const view = root2.querySelector(".v-library");
    const gallery = view.querySelector(".v-gallery");
    const category = view.querySelector("[data-category]");
    const filter = view.querySelector("[data-filter]");
    const search2 = view.querySelector("[type=search]");
    const dialog = view.querySelector("dialog");
    const upload = view.querySelector("[data-upload]");
    function display() {
      const used2 = api2.used();
      const query = search2.value.trim().toLowerCase();
      const rows = state2.media.filter((m) => {
        if (category.value && m.category !== category.value) return false;
        if (!`${m.alt} ${m.src} ${m.category}`.toLowerCase().includes(query)) return false;
        switch (filter.value) {
          case "used":
            return used2.has(m.id);
          case "unused":
            return !used2.has(m.id);
          case "local":
            return !!m.data;
          case "large":
            return large(m);
          case "alt":
            return !m.alt.trim();
          default:
            return true;
        }
      });
      view.querySelector("[data-count]").textContent = `${rows.length} of ${state2.media.length} images \xB7 ${state2.media.filter((m) => !used2.has(m.id)).length} unused in the library`;
      gallery.innerHTML = rows.map((m) => `<article class="v-asset">
      <img alt="${esc(m.alt)}" loading="lazy" decoding="async" width="${m.width}" height="${m.height}">
      <div class="v-asset-info">
        <div class="v-row"><span class="badge">${esc(m.category)}</span>
          <span class="muted">${used2.has(m.id) ? "In use" : "Unused"}</span></div>
        <strong title="${esc(m.src)}">${esc(m.src.split("/").pop())}</strong>
        <span class="muted">${details(m)}${m.data ? " \xB7 Local file" : ""}</span>
        <p class="v-alt">${esc(m.alt) || '<span class="v-warning">Add alt text</span>'}</p>
        ${large(m) ? '<span class="v-warning">Over 500 KiB. Consider a smaller file.</span>' : ""}
        <button class="btn" type="button" aria-label="Edit image ${esc(imageName(m))}">Edit image</button>
      </div></article>`).join("") || "<p>No images match these filters.</p>";
      gallery.querySelectorAll(".v-asset").forEach((card2, i2) => {
        card2.querySelector("img").src = imageSrc(rows[i2]);
        card2.querySelector("button").onclick = () => edit(rows[i2]);
      });
    }
    function refresh() {
      category.innerHTML = '<option value="">All categories</option>' + categories(state2.media).map((c) => option(c, c, category.value)).join("");
      display();
    }
    function edit(current2) {
      dialog.innerHTML = `<form>
      <div class="v-row"><h2 id="v-editor-title">${current2 ? "Edit image" : "Upload image"}</h2>
        <button class="btn" type="button" data-close aria-label="Close image editor">Close</button>
      </div>
      ${current2 ? `<p class="muted">${esc(current2.src)} \xB7 Changes apply everywhere this image appears.</p>` : ""}
      <img class="v-photo" alt="" ${current2 ? "" : "hidden"}>
      <p data-size class="muted" role="status"></p>
      <label>${current2 ? "Replace image (optional)" : "Choose image"}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" ${current2 ? "" : "required"}></label>
      <p class="muted">JPEG, PNG, WebP or AVIF. The browser saves a WebP up to 1920 \xD7 1440 pixels.</p>
      <label>Alt text<textarea name="alt" required rows="2" maxlength="300" placeholder="Describe the subject and setting">${esc(current2?.alt)}</textarea></label>
      <label>Category<input name="category" list="v-categories" maxlength="48" required value="${esc(current2?.category ?? "Uploads")}"></label>
      <datalist id="v-categories">${categories(state2.media).map((c) => option(c, c)).join("")}</datalist>
      <p class="v-warning" role="alert"></p>
      <button type="submit" class="btn primary">Save image</button>
    </form>`;
      const form = dialog.querySelector("form");
      const fileInput = form.querySelector("[type=file]");
      const submit = form.querySelector("[type=submit]");
      const error = form.querySelector("[role=alert]");
      const preview2 = form.querySelector("img");
      const stats = form.querySelector("[data-size]");
      const { alt, category: group } = form.elements;
      requireText(alt, "Describe this image.");
      requireText(group, "Choose or type a category.");
      let replacement;
      function show(image, file) {
        preview2.src = imageSrc(image);
        preview2.hidden = false;
        stats.textContent = (file ? `Original ${size(file.size)} \u2192 WebP ` : "") + details(image) + (large(image) ? " \xB7 Over 500 KiB. Consider a smaller file." : "");
      }
      if (current2) show(current2);
      form.querySelector("[data-close]").onclick = () => dialog.close();
      fileInput.onchange = async () => {
        const [file] = fileInput.files;
        if (!file) return;
        error.textContent = "";
        stats.textContent = "Preparing preview\u2026";
        submit.disabled = fileInput.disabled = true;
        try {
          replacement = await compress(file);
          show(replacement, file);
        } catch (err2) {
          replacement = void 0;
          fileInput.value = "";
          error.textContent = err2.message;
          if (current2) show(current2);
          else {
            preview2.hidden = true;
            stats.textContent = "";
          }
        } finally {
          fileInput.disabled = submit.disabled = false;
        }
      };
      form.onsubmit = (event) => {
        event.preventDefault();
        if (submit.disabled || !current2 && !replacement) return;
        const id = current2?.id || "upload-" + recordId();
        const original = current2 || {
          id,
          src: "assets/images/" + id + ".webp",
          small: "",
          hero: "",
          heroSmall: "",
          heroSize: [],
          smallWidth: 0
        };
        const next = { ...original, ...replacement, alt: alt.value.trim(), category: group.value.trim() };
        const before = state2.media;
        state2.media = current2 ? before.map((m) => m.id === id ? next : m) : [next, ...before];
        try {
          api2.save(`${current2 ? "Updated" : "Added"} image ${id}`);
        } catch (err2) {
          state2.media = before;
          error.textContent = "Unable to save. " + err2.message + " If storage is full, try a smaller image.";
          return;
        }
        dialog.close();
        category.value = filter.value = search2.value = "";
        refresh();
        const index = state2.media.indexOf(next);
        gallery.querySelectorAll("button")[index]?.focus({ preventScroll: true });
        api2.notice("Image saved in this browser.");
      };
      dialog.showModal();
    }
    upload.onclick = () => edit();
    category.onchange = filter.onchange = search2.oninput = display;
    refresh();
  }
  function designPanel(root2, state2, api2) {
    const home = state2.pages.find((p) => p.id === "index");
    const initial = state2.design;
    const colors = { ink: "Navy", teal: "Teal", mint: "Mint" };
    const select = (name2, label, choices) => `<label>${label}<select name="${name2}" required>
    ${choices.map(([value, text]) => option(value, text, initial[name2])).join("")}</select></label>`;
    const imagePicker = (name2, label) => `<label>${label}<select name="${name2}">
    <option value="">Ready Home Warranty default</option>
    ${state2.media.map((m) => option(m.id, imageName(m), initial[name2])).join("")}</select></label>`;
    const number = (name2, label, min, max) => `<label>${label}
    <input type="number" name="${name2}" required min="${min}" max="${max}" value="${initial[name2]}"></label>`;
    root2.innerHTML = `<section class="v-studio">
    <form class="v-layout">
      <div class="v-tools">
        <section class="panel">
          <h2>Brand colors</h2>
          <div class="v-palette">${Object.entries(colors).map(([name2, label]) => `
            <div><label for="v-${name2}">${label}</label><div class="v-paint">
              <input type="color" aria-label="Pick ${label.toLowerCase()} color" data-color="${name2}" value="${initial[name2]}">
              <input id="v-${name2}" name="${name2}" required pattern="#[A-Fa-f0-9]{6}" maxlength="7"
                spellcheck="false" title="Use # and six hexadecimal digits." value="${initial[name2]}">
            </div></div>`).join("")}</div>
          <p class="muted">Check text and button contrast in the preview before publishing.</p>
          <div class="fields">
            ${select("font", "Heading font", [["Manrope", "Manrope"], ["DM Sans", "DM Sans"], ["Georgia", "Georgia"]])}
            ${select("motion", "Animation", [["full", "Full motion"], ["quiet", "Reduced motion"]])}
            ${number("radius", "Corners (px)", 0, 48)}
            ${number("buttonRadius", "Button radius (px)", 0, 50)}
            ${number("seconds", "Seconds per slide", 2, 15)}
          </div>
          <p class="muted">Choose 2\u201315 seconds for each slide in the home carousel.</p>
        </section>
        <section class="panel">
          <h2>Brand images</h2>
          <div class="fields">${imagePicker("logo", "Logo mark")}${imagePicker("favicon", "Favicon")}</div>
          <p class="muted">Add a square image in the media library first. Choose the Ready Home Warranty default to restore the supplied logo.</p>
          <label>Footer description<textarea name="footer" required maxlength="300" rows="3">${esc(state2.footer)}</textarea></label>
        </section>
        <section class="panel">
          <h2>Home page sections</h2>
          <p class="muted">Uncheck a section to hide it. Its content stays in the editor.</p>
          <div class="v-sections">${home.sections.map((s) => `
            <label><input name="section-${s.key}" type="checkbox" ${s.visible ? "checked" : ""} ${s.key === 0 ? "disabled" : ""}>
              <span>${esc(s.label)}</span>${s.key === 0 ? '<small class="muted">Required</small>' : ""}</label>`).join("")}</div>
        </section>
      </div>
      <div class="panel v-preview">
        <div class="v-row"><h2>Live preview</h2><div class="v-sizes" role="group" aria-label="Preview width">
          <button class="btn" type="button" data-size="1280" aria-pressed="true">Desktop</button>
          <button class="btn" type="button" data-size="390" aria-pressed="false">Mobile</button>
        </div></div>
        <div class="v-frame"><iframe title="Home page design preview" sandbox="" referrerpolicy="no-referrer"></iframe></div>
        <div class="v-row">
          <span class="muted" data-status role="status">Saved design</span>
          <div class="v-actions"><button type="button" class="btn" data-revert>Discard edits</button>
            <button class="btn primary" type="submit">Save design</button></div>
        </div>
        <div class="v-warning" role="alert"></div>
      </div>
    </form>
  </section>`;
    const form = root2.querySelector(".v-layout");
    const fields = form.elements;
    const status = form.querySelector("[data-status]");
    const warning = form.querySelector("[role=alert]");
    const frame = form.querySelector("iframe");
    const viewport = frame.parentElement;
    requireText(fields.footer, "Add a short footer description.");
    function resize() {
      const width = Number(form.querySelector("[aria-pressed=true]").dataset.size);
      const scale = Math.min(1, viewport.clientWidth / width);
      if (!scale) return;
      frame.style.width = width + "px";
      frame.style.height = Math.ceil(viewport.clientHeight / scale) + "px";
      frame.style.transform = `scale(${scale})`;
    }
    const observer = new ResizeObserver(() => {
      if (form.isConnected) resize();
      else observer.disconnect();
    });
    observer.observe(viewport);
    const widths = form.querySelectorAll("[data-size]");
    widths.forEach((button2) => {
      button2.onclick = () => {
        widths.forEach((b) => b.setAttribute("aria-pressed", String(b === button2)));
        resize();
      };
    });
    function draft() {
      const design2 = Object.fromEntries(Object.keys(initial).map((name2) => [
        name2,
        fields[name2].type === "number" ? fields[name2].valueAsNumber : fields[name2].value
      ]));
      const sections2 = home.sections.map((s) => ({ ...s, visible: s.key === 0 || fields["section-" + s.key].checked }));
      return { design: design2, footer: fields.footer.value.trim(), sections: sections2 };
    }
    function preview2() {
      if (!form.checkValidity() || !form.isConnected) return;
      const { design: design2, footer: footer2, sections: sections2 } = draft();
      const pages2 = state2.pages.map((p) => p === home ? { ...p, sections: sections2 } : p);
      try {
        api2.preview(frame, { ...state2, pages: pages2, design: design2, footer: footer2 }, "index");
        warning.textContent = "";
        return true;
      } catch (err2) {
        warning.textContent = "Preview unavailable. " + err2.message;
        return false;
      }
    }
    let delay;
    form.oninput = ({ target }) => {
      if (target.dataset.color) fields[target.dataset.color].value = target.value;
      if (Object.hasOwn(colors, target.name) && target.validity.valid)
        form.querySelector(`[data-color="${target.name}"]`).value = target.value;
      status.textContent = form.checkValidity() ? "Unsaved changes" : "Check the highlighted fields";
      clearTimeout(delay);
      delay = setTimeout(preview2, 220);
    };
    form.querySelector("[data-revert]").onclick = () => {
      clearTimeout(delay);
      observer.disconnect();
      designPanel(root2, state2, api2);
      root2.querySelector("[data-revert]").focus({ preventScroll: true });
    };
    form.onsubmit = (event) => {
      event.preventDefault();
      clearTimeout(delay);
      if (!preview2()) return;
      const before = { design: state2.design, footer: state2.footer, sections: home.sections };
      const { design: design2, footer: footer2, sections: sections2 } = draft();
      state2.design = design2;
      state2.footer = footer2;
      home.sections = sections2;
      try {
        api2.save("Updated design and homepage sections");
        status.textContent = "Saved in this browser";
        api2.notice("Design saved. Export to publish these changes.");
      } catch (err2) {
        state2.design = before.design;
        state2.footer = before.footer;
        home.sections = before.sections;
        warning.textContent = "Unable to save. " + err2.message;
      }
    };
    resize();
    preview2();
  }
  function visuals(tab2, root2, state2, api2) {
    if (tab2 === "media") mediaLibrary(root2, state2, api2);
    if (tab2 === "design") designPanel(root2, state2, api2);
  }

  // admin/editor.mjs
  var options2 = (rows, selected) => rows.map((row) => {
    const [id, label] = Array.isArray(row) ? row : [row, row];
    return `<option value="${esc(id)}" ${selected === id ? "selected" : ""}>${esc(label)}</option>`;
  }).join("");
  function field(obj, k, label, kind = "text", full = false, attr = "") {
    const value = obj[k] ?? "";
    const attrs = `data-field="${k}" ${attr}`;
    const control = Array.isArray(kind) ? `<select ${attrs}>${options2(kind, value)}</select>` : kind === "area" ? `<textarea rows="3" ${attrs}>${esc(value)}</textarea>` : kind === "check" ? `<input type="checkbox" ${attrs} ${value ? "checked" : ""}>` : `<input type="${kind}" value="${esc(value)}" ${attrs}>`;
    return `<label class="${full ? "full " : ""}${kind === "check" ? "checked" : ""}">${kind === "check" ? control + " " + label : label + control}</label>`;
  }
  var mediaList = () => state.media.map((m) => [m.id, m.id.startsWith("upload-") ? m.alt : m.id]);
  function tools(i2, n, group, remove = true, lock = false, previous2 = false, next = false) {
    const action = (dir, symbol, label, disabled) => `<button type="button" class="icon-btn" aria-label="${label}" title="${label}" data-move="${dir}" data-group="${group}" data-index="${i2}" ${disabled ? "disabled" : ""}>${icon(symbol, 16)}</button>`;
    return `<span class="tools">${action(-1, "move-up", "Move up", !i2 || lock || previous2)}${action(1, "move-down", "Move down", i2 === n - 1 || lock || next)}${remove ? action(0, "trash-2", "Remove", false) : ""}</span>`;
  }
  function move(arr, i2, dir) {
    const [row] = arr.splice(i2, 1);
    if (dir) arr.splice(i2 + dir, 0, row);
  }
  var slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 92);
  function fresh(type, source) {
    const id = "entry-" + recordId();
    const p = source ? structuredClone(source) : blank({ type, status: "draft", schema: type === "article" ? "Article" : "WebPage", category: type === "guide" ? "Systems" : type === "article" ? "Basics" : "", inFooter: type === "page" });
    if (source) {
      if (p.type === "core") {
        p.blocks = p.sections.flatMap((s) => [...sectionTexts(state, p, s.key)].map((text, i2) => ({ type: i2 ? "paragraph" : "heading", text: s.edits.find((e) => e.from === text)?.to || text })));
        p.type = "page";
        p.sections = [];
        p.inFooter = true;
      }
      p.title += " copy";
      p.slug = source.slug + "-copy-" + id.slice(6, 10);
      p.canonical = "";
      p.label = "";
      p.seoTitle = "";
      p.ogTitle = "";
    }
    return { ...p, id, status: "draft" };
  }
  function blockView(b, i2, blocks) {
    const type = b.type;
    const label = { table: "Rows on separate lines. Separate columns with | and put headings first.", list: "One item per line", button: "Button label", image: "Caption", faq: "Answer", link: "Link text" }[type] || "Text";
    return `<div class="block" data-block="${i2}">
    <div class="row"><strong>${i2 + 1} \xB7 ${type === "faq" ? "FAQ" : type[0].toUpperCase() + type.slice(1)}</strong>
    ${tools(i2, blocks.length, "blocks")}</div>
    <div class="fields">
    ${["faq", "callout", "table"].includes(type) ? field(b, "title", type === "faq" ? "Question" : "Short heading", "text", true) : ""}
    ${type === "image" ? field(b, "photo", "Image", mediaList(), true) : ""}
    ${field(b, "text", label, ["link", "button", "heading", "image"].includes(type) ? "text" : "area", true)}
    ${["link", "button"].includes(type) ? field(b, "href", "Destination \xB7 https:// or page.html", "text", true) : ""}
    ${field(b, "hidden", "Hide this block", "check")}
    </div></div>`;
  }
  function sectionView(page2, s, i2) {
    const lock = (j) => page2.sections[j] && fixed(page2.id, page2.sections[j].key);
    const texts = sectionTexts(state, page2, s.key);
    return `<div class="block" data-section="${i2}">
    <div class="row"><b>${esc(s.label)}</b>${tools(i2, page2.sections.length, "sections", false, lock(i2), lock(i2 - 1), lock(i2 + 1))}</div>
    ${lock(i2) ? "<small>Required for navigation or interaction</small>" : field(s, "visible", "Show section", "check")}
    <details><summary>Edit section text</summary>
      <div class="fields">${texts.map((text, j) => field({ copy: s.edits.find((x2) => x2.from === text)?.to ?? text }, "copy", "Text " + (j + 1), text.length > 68 ? "area" : "text", true, 'data-original="' + esc(text) + '"')).join("") || "<p>Manage these records in the library.</p>"}</div>
    </details>
  </div>`;
  }
  function editor(root2, initial, api2, seo = false) {
    const p = structuredClone(initial);
    const existing = state.pages.some((a) => a.id === p.id);
    const core2 = p.type === "core";
    let dirty = false, autoSlug = !existing && !p.slug;
    const candidate = () => ({ ...state, pages: existing ? state.pages.map((a) => a.id === p.id ? p : a) : [...state.pages, p] });
    function buffer() {
      dirty = true;
      try {
        localStorage.setItem(bufferKey, JSON.stringify(p));
        root2.querySelector(".save-state").textContent = "Draft autosaved in this browser";
      } catch {
        root2.querySelector(".save-state").textContent = "Autosave unavailable. Check local storage.";
      }
    }
    function snippet() {
      const title = p.seoTitle || p.title;
      const desc = p.seoDescription || p.description;
      root2.querySelector(".snippet").innerHTML = `<small>${esc(state.base || "Public domain pending")} / ${esc(p.slug)}.html</small><strong>${esc(title) || "Add a title"}</strong><p>${esc(desc) || "Add a description"}</p>
    <small>${title.length} title characters \xB7 ${desc.length} description characters. Aim for a concise title and a short, specific summary. Display lengths vary.</small>`;
    }
    function paint() {
      const related = state.pages.filter((a) => a.id !== p.id && a.type === p.type);
      root2.innerHTML = `<div class="edit-top"><div><h2>${esc(p.title || "New " + p.type)}</h2><small class="save-state">${dirty ? "Draft autosaved in this browser" : "Changes apply to the local build when saved."}</small></div>
      <div class="actions"><button class="btn" data-preview-edit>${icon("eye", 17)} Preview</button><button class="btn primary" data-commit>${icon("save", 17)} Save changes</button></div></div>
      <div class="edit-grid"><div>
      <section class="panel"><h2>${core2 ? "Page settings" : "Content details"}</h2>
        <div class="fields">
        ${field(p, "title", core2 ? "Page name" : "Title", "text", true)}
        ${field(p, "slug", "URL slug", "text", false, p.id === "index" ? "readonly" : "")}
        ${core2 ? field(p, "label", "Navigation label") : field(p, "status", "Build status", [["draft", "Draft"], ["published", "Published"]])}
        ${field(p, "description", "Page description", "area", true)}
        ${core2 ? '<p class="full muted">Edit visible headings and supporting text under Page sections. The navigation label is separate.</p>' : field(p, "intro", "Introduction", "area", true) + field(p, "photo", "Featured image", mediaList()) + field(p, "category", "Category") + field(p, "tags", "Tags separated by commas", "text", true)}
        ${p.type === "page" ? field(p, "inFooter", "Include in footer", "check", true) : ""}
        ${!core2 && related.length ? `<label class="full">Related reading \xB7 select several with Ctrl or Command<select size="4" multiple data-related>${related.map((a) => `<option value="${a.id}" ${p.related.includes(a.id) ? "selected" : ""}>${esc(a.title)}</option>`).join("")}</select></label>` : ""}
        </div></section>
      ${core2 ? `<section class="panel"><h2>Page sections</h2><p class="muted">Reorder optional sections and adjust the text. Shared features and pricing come from Plan Management.</p>
      <div id="sections">${p.sections.map((s, i2) => sectionView(p, s, i2)).join("")}</div></section>` : ""}
      <section class="panel"><h2>${core2 ? "Additional content" : "Content blocks"}</h2><p class="muted">Choose a block to add it below. Use the arrow buttons to change the reading order.</p>
        <div id="blocks">${p.blocks.map((b, i2) => blockView(b, i2, p.blocks)).join("")}</div>
        <div class="block-picker">${blockTypes.map((t) => `<button class="btn" data-add="${t}">+ ${t === "faq" ? "FAQ" : t}</button>`).join("")}</div>
      </section></div>
      <aside><section class="panel" id="seo-fields"><h2>Search & sharing</h2>
        <div class="snippet"></div><div class="fields">
        ${field(p, "keyword", "Focus keyword", "text", true)}
        ${field(p, "seoTitle", "SEO title", "text", true)}
        ${field(p, "seoDescription", "Meta description", "area", true)}
        ${field(p, "canonical", "Canonical URL \xB7 blank uses site URL", "text", true)}
        ${field(p, "indexable", "Allow indexing on a public domain", "check", true)}
        ${field(p, "schema", "Structured data", ["WebPage", "Article", "None"], true)}
        ${field(p, "ogTitle", "Open Graph title", "text", true)}
        ${field(p, "ogDescription", "Open Graph description", "area", true)}
        ${field(p, "social", "Social image", [["", "Use page image"], ...mediaList()], true)}
        </div></section>
        <section class="panel"><h2>Local editing</h2><p>Preview changes before saving. Draft pages stay out of the public ZIP. Saving updates this browser only.</p>
        <button class="btn" data-cancel>Discard edits</button></section></aside>
      </div>`;
      snippet();
    }
    paint();
    if (seo) root2.querySelector("[data-field=seoTitle]").focus();
    root2.oninput = (e) => {
      const el = e.target, k = el.dataset.field;
      if (el.matches("[data-related]")) p.related = [...el.selectedOptions].map((x2) => x2.value);
      else if (!k) return;
      else {
        const val = el.type === "checkbox" ? el.checked : el.value;
        const section = el.closest("[data-section]");
        const block = el.closest("[data-block]");
        if (section) {
          const s = p.sections[Number(section.dataset.section)];
          if (k === "visible") s.visible = val;
          else {
            const from = el.dataset.original;
            s.edits = s.edits.filter((x2) => x2.from !== from);
            if (from !== val) s.edits.push({ from, to: val });
          }
        } else if (block) p.blocks[Number(block.dataset.block)][k] = val;
        else {
          if (k === "description" && p.seoDescription === p.description) {
            p.seoDescription = val;
            root2.querySelector("[data-field=seoDescription]").value = val;
          }
          if (k === "title" && p.label === p.title && !core2) p.label = val;
          p[k] = val;
          if (k === "slug") autoSlug = false;
          if (k === "title" && autoSlug) {
            p.slug = slugify(val);
            root2.querySelector("[data-field=slug]").value = p.slug;
          }
        }
      }
      buffer();
      snippet();
    };
    root2.onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const d = btn.dataset;
      try {
        if ("previewEdit" in d) return api2.showPreview(candidate(), p.id);
        if ("commit" in d) {
          const data = validate2(candidate());
          save2((existing ? "Edited " : "Created ") + p.title, data);
          localStorage.removeItem(bufferKey);
          api2.go({ article: "blog", guide: "coverage" }[p.type] || "pages");
          notice("Saved to this browser.");
          return;
        }
        if ("cancel" in d) {
          localStorage.removeItem(bufferKey);
          api2.go("pages");
          return;
        }
        if (d.add) p.blocks.push({ type: d.add, text: "", ...d.add === "image" ? { photo: "home" } : {} });
        else if (d.move) move(p[d.group], Number(d.index), Number(d.move));
        else return;
        paint();
        buffer();
        if (d.add) root2.querySelector("#blocks .block:last-child [data-field]").focus();
        else root2.querySelector("#" + d.group + " .block:nth-child(" + Math.max(1, 1 + Number(d.index) + Number(d.move)) + ")")?.scrollIntoView({ block: "center" });
      } catch (error) {
        notice(error.message);
      }
    };
  }

  // admin/panels.mjs
  var button = (id, label, symbol, classes = "btn") => `<button class="${classes}" data-go="${id}">${icon(symbol, 17)}${label}</button>`;
  function log() {
    return state.history.length ? `<ol class="log">${state.history.slice(0, 10).map((h) => `<li>${icon("clock-3", 17)}<span>${esc(h.action)}</span><small>${esc(new Date(h.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</small></li>`).join("")}</ol>` : `<div class="empty">${icon("clock-3", 24)}<h3>No local changes yet</h3><p>Your saved edits and imports will appear here.</p></div>`;
  }
  function overview() {
    const { report: r } = snapshot();
    const count = (type) => state.pages.filter((p) => p.type === type).length;
    const metrics2 = [["Published pages", r.published, "files", "pages"], ["Draft pages", state.pages.length - r.published, "file-pen-line", "pages"], ["Articles", count("article"), "newspaper", "blog"], ["Coverage guides", count("guide"), "house-plug", "coverage"]];
    return `<section class="dash-hero"><div class="kicker"><span></span> Ready Home Warranty</div><h2>Your website at a glance</h2><p>Manage homeowner guides, review your pages and prepare a static release.</p>
    <div class="actions">${button("pages", "Manage pages", "panels-top-left", "btn mint")}<button class="btn ghost" data-preview="index">${icon("eye", 17)} Preview home</button></div></section>
    <div class="metric-grid">${metrics2.map(([label, value, symbol, id]) => `<button data-go="${id}"><span class="metric-icon">${icon(symbol, 22)}</span><span>${label}<strong>${value}</strong></span>${icon("arrow-up-right", 16)}</button>`).join("")}</div>
    <div class="dash-grid"><section class="panel"><div class="row"><h2>Site health</h2><button class="inline" data-go="health">View audit ${icon("arrow-right", 15)}</button></div>
    <div class="status-list">${[["SEO findings", r.issues], ["Missing metadata", r.missing], ["Broken internal links", r.broken], ["Image size warnings", r.oversized]].map(([k, v]) => `<div>${k}<span class="badge ${v ? "amber" : ""}">${v}</span></div>`).join("")}</div>
    <p class="muted">${state.base ? "Based on your current export." : "The " + r.canonical + " canonical URL checks need a public address. Set it before publishing."}</p></section>
    <section class="panel"><div class="row"><h2>Recent changes</h2>${icon("activity", 20)}</div>${log()}</section></div>
    <section class="panel"><h2>Connections</h2><div class="connections">${[["analytics", "Google Analytics 4", state.integrations.enabled ? "Configured \xB7 consent required" : "Tracking disabled"], ["console", "Search Console", state.integrations.verification ? "Verification pending" : "Connection required"], ["forms", "Form delivery", "Demo only"]].map(([id, k, v]) => `<button data-go="${id}"><b>${k}</b><span>${v}</span>${icon("chevron-right", 17)}</button>`).join("")}</div></section>`;
  }
  function listing(tab2, root2) {
    const type = { blog: "article", coverage: "guide", pages: "page" }[tab2];
    const pages2 = state.pages.filter((p) => !type || p.type === type || type === "page" && p.type === "core");
    const categories2 = [...new Set(pages2.map((p) => p.category).filter(Boolean))];
    const edit = tab2 === "editor";
    root2.innerHTML = `<section class="panel"><div class="row"><h2>${edit ? "Choose content to edit" : type === "guide" ? "Equipment guides" : type === "article" ? "Homeowner articles" : "Site pages"}</h2>
    ${edit ? "" : `<button class="btn primary" data-new="${type}">${icon("plus", 17)} New ${type}</button>`}</div>
    <p class="muted">${type === "guide" ? "These guides explain equipment. Plan terms and commercial approvals are managed separately." : type === "page" ? "Core templates keep navigation, policies and forms available. Their copies become editable text pages." : "Published items are included in the next export. Drafts stay in this browser."}</p>
    <div class="filters"><input type="search" aria-label="Search records" placeholder="Search title, tag or URL">
      <select aria-label="Filter status">${options2([["", "All statuses"], ["draft", "Draft"], ["published", "Published"]])}</select>
      ${categories2.length ? `<select aria-label="Filter category">${options2([["", "All categories"], ...categories2])}</select>` : ""}
    </div><div class="records"></div></section>`;
    const [search2, status, category] = root2.querySelectorAll(".filters input,.filters select");
    function draw() {
      const result = pages2.filter((p) => (!status.value || p.status === status.value) && (!category?.value || category.value === p.category) && [p.title, p.tags, p.slug, p.label].join(" ").toLowerCase().includes(search2.value.toLowerCase()));
      root2.querySelector(".records").innerHTML = result.length ? `<div class="table-wrap"><table><thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${result.map((p) => {
        const img = state.media.find((m) => m.id === p.photo);
        const action = (key2, label, symbol) => `<button class="icon-btn" title="${label}" aria-label="${label} ${esc(p.title)}" data-${key2}="${p.id}">${icon(symbol, 17)}</button>`;
        return `<tr><td><button class="record" data-edit="${p.id}"><img alt="" src="${img.data || "../" + img.src}"><span>${esc(p.title)}<small>/${p.slug}.html</small></span></button></td>
        <td>${esc(p.category || p.type)}</td><td><span class="badge ${p.status === "draft" ? "amber" : ""}">${p.status}</span></td>
        <td><div class="tools">${action("edit", "Edit", "pencil")}${action("preview", "Preview", "eye")}${action("copy", "Duplicate", "copy")}${p.type === "core" ? "" : action("remove", "Delete", "trash-2")}${type === "guide" ? tools(pages2.indexOf(p), pages2.length, "guides", false) : ""}</div></td></tr>`;
      }).join("")}</tbody></table></div>` : '<p class="empty">No matches. Clear a filter or try another title.</p>';
    }
    root2.oninput = draw;
    draw();
  }
  function plans2(root2) {
    const rows = structuredClone(state.plans);
    function draw() {
      root2.innerHTML = `<section class="panel"><h2>Plan comparison</h2><p>Each plan stays illustrative. Prices and fees are omitted from public files until explicitly approved. Editing a price resets approval.</p></section>
    <div class="plan-edit">${rows.map((p, i2) => `<section class="panel" data-row="${i2}"><div class="row"><h2>${esc(p.name)}</h2>${tools(i2, rows.length, "plans", false)}</div><div class="fields">
    ${field(p, "name", "Plan name", "text", true, 'maxlength="26"') + field(p, "focus", "Coverage focus", "text", true) + field(p, "description", "Description", "area", true)}
    <fieldset class="full"><legend>Comparison items</legend>${items.map((c, j) => `<label class="checked"><input type="checkbox" data-feature="${keys[j]}" ${p.includes.includes(keys[j]) ? "checked" : ""}>${c.name}</label>`).join("")}</fieldset>
    ${field(p, "optional", "Optional coverage", "area", true) + field(p, "disclaimer", "Plan disclaimer", "area", true)}
    ${field(p, "monthly", "Monthly ($)") + field(p, "annual", "Annual ($)") + field(p, "fee", "Service fee ($)", "text", true)}
    ${field(p, "approved", "I have written approval to display these figures", "check", true)}</div></section>`).join("")}</div>
    <div class="actions"><button class="btn primary" data-save-plans>Save plans</button><button class="btn" data-preview="coverage-plans">Preview saved comparison</button></div>`;
    }
    root2.oninput = (e) => {
      const el = e.target;
      const row = el.closest("[data-row]");
      if (!row) return;
      const p = rows[row.dataset.row];
      if (el.dataset.feature) p.includes = [...row.querySelectorAll("[data-feature]:checked")].map((f) => f.dataset.feature);
      else p[el.dataset.field] = el.type === "checkbox" ? el.checked : el.value;
      if (el.dataset.field !== "approved") {
        p.approved = false;
        row.querySelector("[data-field=approved]").checked = false;
      }
    };
    root2.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.move) {
        move(rows, +b.dataset.index, +b.dataset.move);
        draw();
      }
      if (b.hasAttribute("data-save-plans")) {
        if (rows.some((p) => p.approved) && !confirm("Confirm that you have approval for every selected price and service fee. Include these figures in the next build?")) return;
        try {
          save2("Updated sample plans", { ...state, plans: structuredClone(rows) });
          notice("Plan settings saved.");
          draw();
        } catch (err2) {
          notice(err2.message);
        }
      }
    };
    draw();
  }
  function navigation(root2) {
    const nav2 = [...state.nav];
    let footer2 = state.footer;
    function draw() {
      const available = state.pages.filter((p) => p.status === "published" && !nav2.includes(p.id));
      root2.innerHTML = `<section class="panel"><h2>Main navigation</h2><p>Use short labels on each page to keep the glass navigation readable. The mobile drawer also includes the equipment directory.</p>
      <div class="sort-list">${nav2.map((id, i2) => `<div class="row"><b>${esc(state.pages.find((p) => p.id === id).label || state.pages.find((p) => p.id === id).title)}</b>${tools(i2, nav2.length, "nav")}</div>`).join("")}</div>
      <div class="actions"><select aria-label="Page to add">${options2(available.map((p) => [p.id, p.title]))}</select><button class="btn" data-add-nav ${nav2.length >= 7 ? "disabled" : ""}>Add link</button></div></section>
      <section class="panel"><h2>Footer</h2><p>Pages marked \u201CInclude in footer\u201D also appear under Learn. Keep the contract disclosure visible.</p>
      ${field({ footer: footer2 }, "footer", "Brand description", "area", true)}<button class="btn primary" data-save-nav>Save navigation & footer</button></section>`;
    }
    root2.oninput = (e) => {
      if (e.target.dataset.field === "footer") footer2 = e.target.value;
    };
    root2.onclick = (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.dataset.move) {
        move(nav2, +btn.dataset.index, +btn.dataset.move);
        draw();
      }
      if (btn.hasAttribute("data-add-nav")) {
        nav2.push(root2.querySelector("select").value);
        draw();
      }
      if (btn.hasAttribute("data-save-nav")) {
        if (!nav2.length) return notice("Keep at least one navigation link.");
        try {
          save2("Updated menus and footer", { ...state, nav: [...nav2], footer: footer2 });
          notice("Navigation and footer saved.");
        } catch (err2) {
          notice(err2.message);
        }
      }
    };
    draw();
  }
  function release(tab2) {
    const size2 = (new TextEncoder().encode(JSON.stringify(state)).length / 1024).toFixed(0);
    return `${tab2 === "publishing" ? `<section class="panel"><h2>Build a public website</h2>
    <p>Exports ${snapshot().report.published} HTML pages, public images, local fonts, styles, scripts and crawler rules. Drafts, Studio and local change history are excluded.</p>
    ${localStorage.getItem(bufferKey) ? '<p class="warning">An editor draft is still pending. Save it to include the changes in this build.</p>' : ""}
    <p>${state.base ? "The sitemap will use " + esc(state.base) : "No public URL is configured. Indexing stays off and the build omits the sitemap."}</p>
    <div class="actions"><button class="btn primary" data-publish>${icon("download", 17)} Export static ZIP</button>${button("health", "Review site health", "heart-pulse")}</div>
    <ol><li>Preview and save your changes. Check every commercial term and disclosure.</li><li>Download the ZIP and extract it to a clean folder. Open index.html to review.</li><li>Upload only the extracted public files to your static host. Replace old pages and check the deployed links.</li></ol>
    <p class="muted">Export does not change the live website or the source files.</p></section>` : ""}
    <section class="panel"><h2>Public address</h2><p>Enter the final HTTPS site URL when ready to enable indexing and generate canonical tags and sitemap.xml. Leave this empty for private review.</p>
      ${field(state, "base", "Public site URL", "url", true, 'placeholder="https://\u2026"')}<button class="btn" data-save-base>Save site URL</button></section>
    <section class="panel"><h2>Backups & restore</h2><p>This single-browser workspace contains approximately ${size2} KB of JSON. Clearing site data removes your work. Keep a private backup elsewhere.</p>
      <div class="actions"><button class="btn primary" data-backup>${icon("download", 17)} Export JSON backup</button>
      <button class="btn" data-import>${icon("upload", 17)} Restore JSON</button><input type="file" accept=".json" hidden id="restore"></div>
      <p class="muted">Only import a trusted Ready Home Warranty backup. It includes saved drafts and media. Restoring requires fresh price approval and analytics activation.</p></section>
    <section class="panel"><h2>Workspace privacy</h2><p>${hosted ? "Edits stay in this browser even after you sign out. Export a backup before changing devices or moving to a new domain." : "Local sign-in is a demo. Keep this project on a private computer and never publish the project folder."} Never paste passwords, API secrets or customer records into the editor.</p></section>`;
  }

  // admin/app.mjs
  var nav = [
    ["overview", "Overview", "layout-dashboard", "Workspace"],
    ["pages", "Website Pages", "panels-top-left"],
    ["editor", "Content Editor", "file-pen-line"],
    ["blog", "Blog Management", "newspaper"],
    ["coverage", "Coverage Management", "house-plug"],
    ["plans", "Plan Management", "layers"],
    ["media", "Media Library", "images"],
    ["navigation", "Navigation & Footer", "panel-top"],
    ["seo", "SEO Manager", "search", "Discovery"],
    ["analytics", "Analytics", "chart-no-axes-combined"],
    ["console", "Search Console", "scan-search"],
    ["forms", "Forms", "inbox"],
    ["design", "Design Settings", "palette", "Configuration"],
    ["integrations", "Integrations", "cable"],
    ["publishing", "Publishing", "send"],
    ["health", "Site Health", "heart-pulse"],
    ["settings", "Settings", "settings"]
  ];
  var $ = (s) => document.querySelector(s);
  var page = (id) => state.pages.find((p) => p.id === id);
  var name = (id) => nav.find((n) => n[0] === id)?.[1];
  var current = () => name(location.hash.slice(1)) ? location.hash.slice(1) : "overview";
  var mobile = matchMedia("(max-width: 940px)");
  var api = { save: save2, notice, preview, used, go, showPreview };
  var tab;
  var root;
  var iconButton = (label, symbol, attr) => `<button class="icon-btn" title="${label}" aria-label="${label}" ${attr}>${icon(symbol, 19)}</button>`;
  function closeMenu() {
    document.body.classList.remove("open");
    $("#rail").inert = mobile.matches;
    $(".workspace").inert = false;
    $("#fold").setAttribute("aria-expanded", String(!mobile.matches && !document.body.classList.contains("folded")));
  }
  function shell() {
    $("#shell").innerHTML = `<button class="shade" tabindex="-1" aria-label="Close menu" data-hide></button>
    <aside id="rail"><div class="rail-brand"><img src="../assets/ready-home-warranty.png" alt="Ready Home Warranty" width="600" height="203">${iconButton("Close sidebar", "x", "data-hide")}</div>
    <nav aria-label="Studio">${nav.map(([id, label, symbol, group]) => `${group ? `<h2>${group}</h2>` : ""}<button data-go="${id}" title="${label}">${icon(symbol, 18)}<span>${label}</span></button>`).join("")}</nav>
    <button type="button" id="sign-out" class="local" title="Sign out">${icon("log-out", 19)}<span>Sign out<small>${hosted ? "Admin Studio" : "Local demo"}</small></span></button></aside>
    <div class="workspace"><header>
      ${iconButton("Toggle sidebar", "panel-left", 'id="fold" aria-controls="rail"')}
      <strong id="tab-name"></strong>
      <button id="find" aria-keyshortcuts="Control+k Meta+k">${icon("search", 17)}<span>Search content</span> <kbd>Ctrl K</kbd></button>
      <a class="btn" aria-label="View site" href="../index.html" target="_blank" rel="noopener">${icon("external-link", 16)}<span>View site</span></a>
      <button class="btn primary" data-go="publishing">${icon("send", 16)} Publish</button>
    </header><main id="work" tabindex="-1"></main></div>`;
    $("#fold").onclick = () => {
      if (mobile.matches) {
        document.body.classList.add("open");
        $("#rail").inert = false;
        $(".workspace").inert = true;
        $("#fold").setAttribute("aria-expanded", "true");
        $("#rail [aria-current]").focus();
      } else {
        document.body.classList.toggle("folded");
        closeMenu();
      }
    };
    mobile.addEventListener("change", closeMenu);
    $("#find").onclick = search;
    $("#sign-out").onclick = signOut;
    closeMenu();
  }
  function go(id, selected, seo = false) {
    if (!name(id)) return;
    if (tab && location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    closeMenu();
    tab = id;
    document.title = name(id) + " | Ready Home Warranty Studio";
    $("#tab-name").textContent = name(id);
    document.querySelectorAll("#rail [data-go]").forEach((b) => {
      if (b.dataset.go === id) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    const resume = localStorage.getItem(bufferKey);
    $("#work").innerHTML = `<div class="heading"><div class="kicker">Admin Studio ${icon("chevron-right", 13)} ${id === "overview" ? "Workspace" : name(id)}</div><h1>${id === "overview" ? "Overview" : name(id)}</h1></div>
    ${resume && !selected ? '<div class="resume"><span>One editing draft is waiting in this browser.</span><button class="inline" data-resume>Resume draft</button></div>' : ""}
    <div id="panel-root"></div>`;
    root = $("#panel-root");
    window.scrollTo(0, 0);
    $("#work").focus({ preventScroll: true });
    if (selected) return editor(root, rebrandPage(selected), api, seo);
    if (id === "overview") root.innerHTML = overview();
    else if (["pages", "editor", "blog", "coverage"].includes(id)) listing(id, root);
    else if (id === "plans") plans2(root);
    else if (id === "navigation") navigation(root);
    else if (["publishing", "settings"].includes(id)) root.innerHTML = release(id);
    else if (["media", "design"].includes(id)) visuals(id, root, state, api);
    else {
      root.innerHTML = (id === "seo" ? `<section class="panel"><h2>Edit page metadata</h2><p>Adjust search titles, descriptions, indexing, sharing images, URL slugs and structured data. Inspect the search snippet in the editor.</p>
      <div class="actions"><select id="seo-page" aria-label="SEO page">${state.pages.map((p) => `<option value="${p.id}">${esc(p.title)}</option>`).join("")}</select>
      <button class="btn primary" data-open-seo>Edit SEO</button><button class="btn" data-go="settings">Site URL</button></div></section>` : "") + reportView(id, snapshot().report, state);
    }
  }
  function showPreview(data, id) {
    const modal = $("#preview");
    modal.innerHTML = `<div class="row"><b>Static preview</b><div class="actions">
  ${iconButton("Desktop preview", "monitor", 'data-width="100%"')}${iconButton("Phone preview", "smartphone", 'data-width="390px"')}${iconButton("Close preview", "x", "data-close-preview")}</div></div><iframe title="Website preview"></iframe>`;
    preview(modal.querySelector("iframe"), data, id);
    modal.showModal();
  }
  function search() {
    const modal = $("#finder");
    modal.innerHTML = `<div class="row"><input type="search" aria-label="Find pages and tools" placeholder="Find pages, articles or tools" autofocus>${iconButton("Close search", "x", "data-close-search")}</div><div class="results"></div>`;
    const input2 = modal.querySelector("input");
    function update() {
      const value = input2.value.toLowerCase().trim();
      const match = (...parts) => parts.join(" ").toLowerCase().includes(value);
      const results = [
        ...nav.filter(([, n]) => match(n)).map(([id, label, symbol]) => `<button data-go="${id}">${icon(symbol, 16)}${label}</button>`),
        ...state.pages.filter((p) => match(p.title, p.slug, p.tags, p.description)).map((p) => `<button data-edit="${p.id}">${icon("file-text", 16)}${esc(p.title)}<small>${p.type}</small></button>`)
      ];
      modal.querySelector(".results").innerHTML = results.join("") || "<p>No matches. Try a different phrase.</p>";
    }
    input2.oninput = update;
    input2.onkeydown = (e) => {
      if (e.key === "Enter") modal.querySelector(".results button")?.click();
    };
    update();
    modal.showModal();
    input2.focus();
  }
  function openEditor(p, seo = false) {
    const pending = localStorage.getItem(bufferKey);
    if (pending && JSON.parse(pending).id !== p.id && !confirm("Starting another edit will replace the pending autosave as soon as you type. Continue?")) return;
    go("editor", pending && JSON.parse(pending).id === p.id ? JSON.parse(pending) : p, seo);
  }
  async function handle(e) {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    try {
      if (b.closest("#finder")) $("#finder").close();
      if ("hide" in d) {
        closeMenu();
        $("#fold").focus();
      }
      if (d.go) go(d.go);
      if ("openSeo" in d) openEditor(page($("#seo-page").value), true);
      if ("resume" in d) go("editor", JSON.parse(localStorage.getItem(bufferKey)));
      if (d.edit) openEditor(page(d.edit));
      if (d.new) openEditor(fresh(d.new));
      if (d.copy) openEditor(fresh("page", page(d.copy)));
      if (d.preview) showPreview(state, d.preview);
      if ("closePreview" in d) $("#preview").close();
      if (d.width) $("#preview iframe").style.width = d.width;
      if (d.remove) {
        const item = page(d.remove);
        if (!item || item.type === "core" || !confirm("Delete \u201C" + item.title + "\u201D from this local workspace? This change will affect the next export.")) return;
        const pages2 = state.pages.filter((p) => p !== item).map((p) => ({ ...p, related: p.related.filter((v) => v !== item.id) }));
        save2("Deleted " + item.title, { ...state, pages: pages2, nav: state.nav.filter((id) => id !== item.id) });
        if (JSON.parse(localStorage.getItem(bufferKey) || "null")?.id === item.id) localStorage.removeItem(bufferKey);
        go(tab);
      }
      if (d.group === "guides") {
        const pages2 = [...state.pages];
        const rows = pages2.filter((p) => p.type === "guide"), i2 = Number(d.index);
        const a = pages2.indexOf(rows[i2]), z = pages2.indexOf(rows[i2 + Number(d.move)]);
        [pages2[a], pages2[z]] = [pages2[z], pages2[a]];
        save2("Reordered coverage guides", { ...state, pages: pages2 });
        const y = window.scrollY;
        go(tab);
        window.scrollTo(0, y);
      }
      if ("saveConfig" in d) {
        const integrations2 = { ...state.integrations };
        root.querySelectorAll("[data-config]").forEach((el) => {
          integrations2[el.dataset.config] = el.type === "checkbox" ? el.checked : el.value.trim();
        });
        save2("Updated " + name(tab), { ...state, integrations: integrations2 });
        go(tab);
        notice("Configuration saved locally.");
      }
      if ("saveBase" in d) {
        save2("Updated public URL", { ...state, base: root.querySelector("[data-field=base]").value.trim() });
        go(tab);
        notice("Site address saved.");
      }
      if ("backup" in d) backup();
      if ("import" in d) $("#restore").click();
      if ("publish" in d) {
        b.disabled = true;
        b.textContent = "Preparing files\u2026";
        try {
          await publish();
          notice("Public ZIP created. Extract it before deploying.");
        } finally {
          b.disabled = false;
          b.textContent = "Export static ZIP";
        }
      }
    } catch (err2) {
      notice(err2.message);
    }
  }
  function start() {
    if (!allowedOrigin) {
      $("#shell").textContent = "Admin Studio is a local tool. Use the project\u2019s localhost preview on your private computer.";
      return;
    }
    if (!hosted && !hasDemoSession()) return;
    shell();
    window.addEventListener("pageshow", (event) => {
      if (event.persisted && (hosted || !hasDemoSession())) location.reload();
    });
    window.addEventListener("popstate", () => go(current()));
    document.addEventListener("click", handle);
    document.addEventListener("change", async (e) => {
      if (e.target.id !== "restore") return;
      try {
        if (await restore(e.target.files[0])) {
          go("overview");
          notice("Local backup restored.");
        }
      } catch (error) {
        notice(error.message);
      }
      e.target.value = "";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("open")) {
        closeMenu();
        $("#fold").focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !$("dialog[open]")) {
        e.preventDefault();
        search();
      }
    });
    go(current());
  }
  start();
})();
