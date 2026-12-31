export const pages = {
  index: ['Home', 'Ready Home Warranty | Plans & Coverage', 'Explore home warranty options for everyday appliances and essential home systems. Compare sample plans and try the Ready Home Warranty quote demo.'],
  'coverage-plans': ['Coverage Plans', 'Compare Home Warranty Coverage Plans | Ready Home Warranty', 'Compare three example home warranty plans and see which appliances and systems each includes. Learn what to check in the fine print.'],
  'how-it-works': ['How It Works', 'How a Home Warranty Works | Ready Home Warranty', 'Learn how to choose coverage, request help for a breakdown and understand service decisions, from diagnosis to repair.'],
  about: ['About Us', 'About Ready Home Warranty', 'Meet the idea behind Ready Home Warranty and see how plain language and side-by-side comparisons make home warranties easier to understand.'],
  faqs: ['FAQs', 'Home Warranty FAQs | Ready Home Warranty', 'Find answers about home warranty coverage, service calls, costs, exclusions and waiting periods.'],
  contact: ['Contact Us', 'Contact Us | Ready Home Warranty', 'Find answers to common home warranty questions and try the Ready Home Warranty contact form demo.']
};

export const plans = [
  { name: 'Essential', icon: 'house', focus: 'Home systems', description: 'Start with the systems that heat, cool and power your home.' },
  { name: 'Complete', icon: 'house-plug', focus: 'Systems & kitchen', description: 'Add the appliances you use to store food, cook and clean up.' },
  { name: 'Premier', icon: 'house-plus', focus: 'Systems, kitchen & laundry', description: 'Bring your laundry room into the picture with washer and dryer coverage.' }
];

// Each item appears in the plan at its level and all subsequent levels.
export const items = [
  { name: 'Air conditioning', icon: 'snowflake', level: 0, photo: 'hvac', example: 'A central air conditioner runs, but the air coming through the vents stays warm.', check: 'Look for the compressor and fan motor in the parts list. Check for separate limits on refrigerant and ductwork.' },
  { name: 'Heating', icon: 'flame', level: 0, photo: 'hvac', example: 'A furnace blower stops moving warm air through the house.', check: 'Match your equipment type to the contract. A furnace, heat pump and boiler may each have different terms.' },
  { name: 'Plumbing', icon: 'droplets', level: 0, photo: 'plumbing', example: 'An interior drain line starts to leak beneath a bathroom sink.', check: 'Review the difference between repairing the pipe, opening a wall to reach it and fixing any water damage.' },
  { name: 'Electrical', icon: 'zap', level: 0, photo: 'electrical', example: 'A circuit breaker fails and a group of outlets loses power.', check: 'Check the parts list for breakers, outlets and interior wiring. Look for separate terms for panel upgrades.' },
  { name: 'Water heaters', icon: 'heater', level: 0, photo: 'plumbing', example: 'The heating element in an electric water heater stops working.', check: 'Check the tank size, fuel source and model type. Tankless equipment may have separate conditions.' },
  { name: 'Refrigerators', icon: 'refrigerator', level: 1, photo: 'kitchen', example: 'The refrigerator light comes on, but the food compartment no longer stays cold.', check: 'Check whether the contract lists the compressor, controls, ice maker and water dispenser separately.' },
  { name: 'Ovens & ranges', icon: 'cooking-pot', level: 1, photo: 'kitchen', example: 'An oven will turn on but no longer holds its temperature.', check: 'Look for heating elements, igniters and thermostats. Cosmetic damage to the cooktop may be excluded.' },
  { name: 'Dishwashers', icon: 'utensils', level: 1, photo: 'kitchen', example: 'The dishwasher finishes a cycle with water still standing in the bottom.', check: 'Check how the agreement treats a failed drain pump compared with a clogged filter or a blocked drain.' },
  { name: 'Built-in microwaves', icon: 'microwave', level: 1, photo: 'kitchen', example: 'The turntable spins but the microwave no longer heats food.', check: 'Confirm whether only built-in units qualify. Countertop models may fall outside the agreement.' },
  { name: 'Clothes washers', icon: 'washing-machine', level: 2, photo: 'laundry', example: 'The washer fills and drains but the drum no longer spins.', check: 'Look for the drive motor, belt and control board. Review any conditions for stacked sets.' },
  { name: 'Clothes dryers', icon: 'wind', level: 2, photo: 'laundry', example: 'The dryer drum turns but the clothes stay damp after a full cycle.', check: 'Check for heating elements or igniters and review the maintenance requirements for vent cleaning.' }
];

export const questions = [
  ['Basics', 'What is a home warranty?', 'A home warranty is a service contract that may help pay to repair or replace listed home systems and appliances when they break down from normal wear and tear. The agreement spells out the parts, limits and exclusions.'],
  ['Coverage', 'What does a home warranty cover?', 'A systems plan might include heating, cooling, plumbing and electrical equipment. Broader plans may add a refrigerator, oven or washer. Check the covered parts for each item. A listed refrigerator, for example, might exclude the ice maker.'],
  ['Costs', 'How much does a home warranty cost?', 'Compare the monthly or annual plan price, any optional add-ons and the fee for each service call. Ask for a written quote for your property. The sample plans here have no live pricing.'],
  ['Basics', 'How is a warranty different from homeowners insurance?', 'Homeowners insurance typically covers damage from events such as a fire. A home warranty addresses specific mechanical breakdowns from ordinary use. A warranty does not replace homeowners insurance.'],
  ['Service', 'How do I request service?', 'Follow the contact instructions in your agreement before hiring a repair company. Have the model number, a description of the issue and the date it started handy. Ask about authorization and any service fee. This demo cannot accept service requests.'],
  ['Coverage', 'Are pre-existing problems covered?', 'A provider may exclude problems that began before coverage took effect. Look for the definition of a pre-existing condition and any requirement that equipment be in working order on the start date.'],
  ['Coverage', 'Is there a waiting period?', 'Some agreements include a delay between enrollment and the first day you can request service. Check your effective date and whether a separate waiting period applies.'],
  ['Costs', 'What is a service fee?', 'This is an amount you may pay for a service visit or trade, in addition to your plan price. Ask when it is due and whether you owe it if the repair is excluded.'],
  ['Costs', 'How do coverage limits work?', 'A contract can limit the amount paid toward a part, an entire appliance or all requests in a year. Check which costs count toward those limits and what you would owe above them.'],
  ['Service', 'What if my appliance cannot be repaired?', 'The provider reviews the diagnosis and contract. Depending on the agreement, a covered failure could lead to a replacement or a payment toward one. Check the limit and whether delivery, installation and removal are included.'],
  ['Basics', 'Can I cancel or change a plan?', 'Read the cancellation and renewal sections of your agreement for notice requirements, deadlines, possible fees and refund calculations. Contact the provider directly to make changes.'],
  ['Coverage', 'Can I add a pool or a second refrigerator?', 'Some providers offer optional coverage for additional equipment. Confirm the exact model, cost, excluded parts and payment limit in writing before adding anything to a plan.'],
  ['Basics', 'How do I check availability in my state?', 'Ask the provider for the agreement and disclosures that apply to your property address. The ZIP code in this demo only checks the five-digit format. It cannot verify eligibility or availability.'],
  ['Costs','Will monthly billing change my total cost?', 'Request both payment schedules for the same term. Add any installment charges and optional items to the monthly payments, then compare that total with the annual quote. A service fee can still apply with either schedule.'],
  ['Costs','What if a repair costs more than the limit?', 'Ask for the itemized diagnosis and the benefit calculation before agreeing to the work. Look for separate limits on parts, labor and access. You may have to pay the difference.'],
  ['Service','Can I use my own technician?', 'Read the authorization clause first. A provider may assign a contractor or require advance approval of the estimate. Keep a copy of the authorization and ask who will pay the technician.'],
  ['Service','What if the same problem comes back?', 'Refer to the original request number and describe which symptoms returned. Ask about the workmanship period, who should return and whether a second visit carries a new fee.'],
  ['Service','Can I ask for a second review?', 'Ask for the diagnosis, the written decision and the contract language used. Check the procedure and deadline for requesting reconsideration, and include any supporting records.'],
  ['Coverage','Does a plan cover damage caused by a leak?', 'Repair of the failed part, access to it and restoration of surrounding finishes are different expenses. Check each provision separately. Ask your insurer about any resulting property damage.'],
  ['Basics','What happens if I sell the home?', 'Check transfer eligibility, any fee, notice deadlines and remaining benefits. Arrange written confirmation for both parties before assuming a buyer can use the agreement.'],
  ['Basics','Should I check the manufacturer’s warranty first?', 'Yes. Keep the original receipt and check the remaining parts and labor terms. Ask how the service contract handles equipment that still has manufacturer protection.']
];

export const steps = [
  ['list-checks', 'Choose your coverage', 'List the systems and appliances you rely on. Compare covered parts, limits and fees before picking a plan.'],
  ['phone-call', 'Request service', 'If something breaks, contact your provider using the instructions in your agreement before arranging a repair.'],
  ['wrench', 'Review the diagnosis', 'A technician identifies the problem. Your provider reviews the findings and explains any covered repair or replacement.']
];

export const photos = {
  ac:'An outdoor air conditioning condenser beside a sunlit home',
  ducts:'A white supply register on an exposed metal air duct above a den',
  garage:'A ceiling-mounted garage door opener and drive rail in a finished garage',
  pool:'A backyard swimming pool with a raised spa beside a shaded patio',
  'water-heater':'An electric storage water heater in a sunlit utility room',
  fridge:'A stainless steel French-door refrigerator surrounded by oak kitchen cabinets',
  living: 'A family shares a smile on a sunlit sofa as their golden retriever rests nearby',
  'laundry-room': 'A washer and dryer beneath an oak counter in a sunlit laundry room',
  dusk: 'Porch lights glow on a blue Craftsman home at dusk',
  home: 'Sunlit Craftsman home with a covered porch and a curved walk through the front lawn',
  laundry: 'A front-loading washer and dryer in a sunlit laundry room',
  kitchen: 'A bright kitchen with stainless steel appliances and a natural oak island',
  arrival: 'A repair technician with a tool bag greeting a homeowner at the front door',
  hvac: 'A technician checks the filter on an indoor furnace',
  plumbing: 'A plumber inspects the drain under a bathroom sink',
  electrical: 'An electrician uses a flashlight to inspect a circuit breaker panel',
  homeowners: 'A couple smiling at each other on a sofa in a sunlit living room',
  support: 'A customer support specialist wearing a headset at her desk'
};
