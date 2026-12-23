// Copy for each product page. Ratings are typical options for specification,
// not a fixed catalogue, until the workshop issues a confirmed datasheet.

const SPEC_NOTE =
  'Typical options for specification. Final size, material and rating follow the drawing and bill of materials you approve.';

const panelShots = [
  {
    src: '/assets/panel-builder.jpg',
    alt: 'Electrical panel under build',
    caption: 'Panel assembly in the workshop',
  },
  {
    src: '/assets/panel-components.jpg',
    alt: 'Panel components fitted inside an enclosure',
    caption: 'Switchgear fitted before wiring',
  },
  {
    src: '/assets/panel-wiring.jpg',
    alt: 'Control panel wiring',
    caption: 'Wiring dressed and ready for inspection',
  },
];

const poleShots = [
  {
    src: '/assets/utility-pole.jpg',
    alt: 'Utility pole installation',
    caption: 'Poles prepared for outdoor service',
  },
  {
    src: '/assets/power-lines.jpg',
    alt: 'Power distribution lines',
    caption: 'Infrastructure these poles are built to serve',
  },
];

const solarShots = [
  {
    src: '/assets/solar-field.jpg',
    alt: 'Solar mounting structures',
    caption: 'Structures laid out for module mounting',
  },
  {
    src: '/assets/workshop.jpg',
    alt: 'Fabrication workshop',
    caption: 'Members fabricated before site erection',
  },
];

const workshopShots = [
  {
    src: '/assets/workshop.jpg',
    alt: 'Fabrication workshop',
    caption: 'Fabrication in the Hyderabad workshop',
  },
  {
    src: '/assets/panel-builder.jpg',
    alt: 'Electrical panel under build',
    caption: 'Assembly and inspection before dispatch',
  },
];

const poleBoxShots = [
  {
    src: '/assets/panel-components.jpg',
    alt: 'Enclosure prepared for outdoor electrical gear',
    caption: 'Enclosures built for equipment that lives outdoors',
  },
  {
    src: '/assets/workshop.jpg',
    alt: 'Fabrication workshop',
    caption: 'Sheet-metal work before powder coating',
  },
];

const panelDocs = [
  ['Standards', 'IEC 61439 / IS 8623'],
  ['Supplied with', 'GA drawing, wiring diagram and routine test record'],
];

const galleries = {
  panels: panelShots,
  poles: poleShots,
  structures: solarShots,
  custom: workshopShots,
};

const assurances = {
  panels: [
    { icon: 'clipboard', title: 'IEC 61439 / IS 8623' },
    { icon: 'award', title: 'ISO 9001:2015' },
    { icon: 'shield', title: 'Routine test record' },
    { icon: 'truck', title: 'Pan-India delivery' },
  ],
  poles: [
    { icon: 'shield', title: 'Outdoor finish' },
    { icon: 'ruler', title: 'Made to your schedule' },
    { icon: 'award', title: 'ISO 9001:2015' },
    { icon: 'truck', title: 'Pan-India delivery' },
  ],
  structures: [
    { icon: 'sun', title: 'Designed to site data' },
    { icon: 'ruler', title: 'Pre-drilled members' },
    { icon: 'shield', title: 'Galvanised steel' },
    { icon: 'truck', title: 'Pan-India delivery' },
  ],
  custom: [
    { icon: 'ruler', title: 'Built to your drawings' },
    { icon: 'award', title: 'ISO 9001:2015' },
    { icon: 'clipboard', title: 'Inspection record' },
    { icon: 'truck', title: 'Pan-India delivery' },
  ],
};

const galleryOverrides = {
  'pole-boxes': poleBoxShots,
  'custom-poles': poleShots,
};

const assuranceOverrides = {
  'pole-boxes': [
    { icon: 'droplets', title: 'IP54 / IP65' },
    { icon: 'shield', title: 'Lockable door' },
    { icon: 'factory', title: 'CRCA or GI body' },
    { icon: 'truck', title: 'Pan-India delivery' },
  ],
};

const pages = {
  'lt-distribution-panels': {
    overview:
      'The panel takes an incoming low-tension supply and splits it across the outgoing circuits a building or plant uses. Busbar material, enclosure and feeder arrangement follow the single-line diagram approved before fabrication.',
    facts: [
      { label: 'Standard', value: 'IEC 61439 / IS 8623' },
      { label: 'Busbar', value: 'Copper or aluminium' },
      { label: 'Enclosure', value: 'Indoor and outdoor' },
      { label: 'Basis', value: 'Your single-line diagram' },
    ],
    features: [
      {
        title: 'Assembly standard',
        text: 'Designed and inspected as IEC 61439 / IS 8623 assemblies. Drawings and the bill of materials are agreed before metal is cut.',
      },
      {
        title: 'Busbar choice',
        text: 'Copper or aluminium busbars, sized to the current and arrangement on the approved diagram.',
      },
      {
        title: 'Indoor or outdoor',
        text: 'Enclosure construction for a plant room or an exposed site, including outdoor-rated builds where the location needs them.',
      },
      {
        title: 'Clear feeder layout',
        text: 'Incomer, bus section and outgoing ways arranged for safe isolation and straightforward cable entry.',
      },
    ],
    applications: ['Commercial buildings', 'Industrial plants', 'Hospitals and campuses', 'Utilities', 'Infrastructure projects'],
    specs: [
      ['Supply', 'Low-tension distribution, to the approved diagram'],
      ['Busbar', 'Copper or aluminium'],
      ['Enclosure', 'CRCA or GI, powder coated'],
      ['Installation', 'Indoor or outdoor'],
      ['Form of separation', 'As specified on the drawing'],
      ...panelDocs,
    ],
    quoteNeeds: ['Single-line diagram', 'Incomer and feeder ratings', 'Indoor or outdoor', 'Quantity and site'],
    faqs: [
      {
        q: 'Can you build this to our consultant drawing?',
        a: 'Yes. Send the single-line diagram or GA. We review it, return drawings and a bill of materials, and fabricate only after you approve them.',
      },
      {
        q: 'Do you make outdoor distribution panels?',
        a: 'Yes. Tell us the location and the enclosure duty. Outdoor builds are fabricated for exposed installation rather than adapted from an indoor panel.',
      },
      {
        q: 'What do we receive with the panel?',
        a: 'A general arrangement, the wiring diagram and a routine test record. Witness testing at the factory can be arranged before dispatch.',
      },
    ],
  },
  'street-lighting-poles': {
    overview:
      'Shafts are fabricated as swaged or tubular sections and finished for weather. Brackets and foundation bolts ship with the pole, so the civil work and the erection crew are working to the same hardware.',
    facts: [
      { label: 'Shaft', value: 'Swaged or tubular' },
      { label: 'Finish', value: 'Hot-dip galvanised' },
      { label: 'Brackets', value: 'Single and double arm' },
      { label: 'Hardware', value: 'Foundation bolts included' },
    ],
    features: [
      {
        title: 'Outdoor finish',
        text: 'Hot-dip galvanised shafts for long service in the weather. A painted finish can be specified where the project calls for it.',
      },
      {
        title: 'Bracket options',
        text: 'Single-arm and double-arm brackets, matched to the luminaire layout on the lighting design.',
      },
      {
        title: 'Ready to erect',
        text: 'Base plate and foundation bolts are supplied with the pole.',
      },
      {
        title: 'Project heights',
        text: 'Shaft length, section and outreach follow the lighting schedule, rather than one stock size.',
      },
    ],
    applications: ['City roads', 'Highways', 'Campuses', 'Industrial estates', 'Public spaces'],
    specs: [
      ['Construction', 'Swaged or tubular mild-steel shaft'],
      ['Finish', 'Hot-dip galvanised; painted finish on request'],
      ['Brackets', 'Single arm and double arm'],
      ['Base', 'Base plate with foundation bolts'],
      ['Design basis', 'Height, outreach and loading from your schedule'],
      ['Supplied with', 'Foundation hardware; GA drawing on request'],
    ],
    quoteNeeds: ['Pole height', 'Single or double arm', 'Quantity', 'Finish and site'],
    faqs: [
      {
        q: 'Are the poles galvanised?',
        a: 'Yes. The standard finish is hot-dip galvanising. Painted finishes are available when the specification asks for them.',
      },
      {
        q: 'Do foundation bolts come with the pole?',
        a: 'Yes. Foundation bolts and the base plate are part of the supply, so the civil work can proceed against known hardware.',
      },
      {
        q: 'Can you match an existing bracket?',
        a: 'Send the outreach, the luminaire fixing and the pole height. We fabricate the bracket to that schedule.',
      },
    ],
  },
  'solar-mounting-structures': {
    overview:
      'Member sizes, tilt and the fixing pattern are set from the module, the wind data and the way the site will be erected. Ground-mounted plants and rooftops are laid out as separate jobs, because the structure is not the same.',
    facts: [
      { label: 'Layouts', value: 'Ground and rooftop' },
      { label: 'Design', value: 'To your wind data' },
      { label: 'Erection', value: 'Pre-drilled members' },
      { label: 'Material', value: 'Galvanised steel' },
    ],
    features: [
      {
        title: 'Ground and rooftop',
        text: 'Separate arrangements for open plots and for roofs, rather than one frame used for both.',
      },
      {
        title: 'Designed to the site',
        text: 'Member sizes follow the wind load, module size and tilt you provide.',
      },
      {
        title: 'Faster erection',
        text: 'Members are pre-drilled so the site crew follows a known sequence instead of drilling on the roof or in the field.',
      },
      {
        title: 'Finish for exposure',
        text: 'Galvanised steel, specified for structures that stay outdoors for the life of the plant.',
      },
    ],
    applications: ['Ground-mounted plants', 'Rooftop solar', 'Industrial sheds', 'Captive power plants'],
    specs: [
      ['Type', 'Ground-mounted or rooftop'],
      ['Material', 'Galvanised steel sections'],
      ['Design inputs', 'Module size, tilt, wind data and soil or roof details'],
      ['Erection', 'Pre-drilled members and a fixing schedule'],
      ['Finish', 'Hot-dip galvanised'],
      ['Supplied with', 'Layout and member drawings on request'],
    ],
    quoteNeeds: ['Ground or rooftop', 'Module make and size', 'Wind data', 'Plant capacity or area'],
    faqs: [
      {
        q: 'Do you design for our wind speed?',
        a: 'Yes. Share the site wind data, module details and tilt. The structure is sized from that information, not from a generic frame.',
      },
      {
        q: 'Are the members drilled before dispatch?',
        a: 'Yes. Pre-drilling is part of fabrication so the erection crew is not drilling on site.',
      },
      {
        q: 'Can you do both rooftop and ground mount?',
        a: 'Yes. Tell us which one, or both, and we prepare the layout for that condition.',
      },
    ],
  },
  'mcc-panels': {
    overview:
      'Motor feeders sit in one lineup so starting, protection and isolation are maintainable in a single place. Each compartment is built from the motor list: DOL, star-delta or VFD, fixed or draw-out.',
    facts: [
      { label: 'Feeders', value: 'DOL, star-delta, VFD' },
      { label: 'Modules', value: 'Fixed or draw-out' },
      { label: 'Protection', value: 'Relays included' },
      { label: 'Basis', value: 'Your motor list' },
    ],
    features: [
      {
        title: 'Starter types in one lineup',
        text: 'Direct-on-line, star-delta and VFD feeders can share the same centre when the motor list needs them.',
      },
      {
        title: 'Fixed or draw-out',
        text: 'Module style is chosen for how often the plant needs to withdraw a feeder for maintenance.',
      },
      {
        title: 'Protection in the feeder',
        text: 'Overload and protection relays are integrated, rather than left as loose devices to fit later.',
      },
      {
        title: 'Built from the motor list',
        text: 'Ratings, cable sizes and compartment layout follow the schedule you approve.',
      },
    ],
    applications: ['Process plants', 'Pump houses', 'HVAC plants', 'Material handling', 'Water treatment'],
    specs: [
      ['Assembly', 'Motor control centre'],
      ['Starters', 'DOL, star-delta and VFD'],
      ['Construction', 'Fixed or draw-out modules'],
      ['Protection', 'Overload and protection relays'],
      ['Enclosure', 'Indoor powder-coated CRCA; outdoor on request'],
      ...panelDocs,
    ],
    quoteNeeds: ['Motor list with kW', 'Starter type per feeder', 'Fixed or draw-out', 'Supply details'],
    faqs: [
      {
        q: 'Can one MCC mix DOL, star-delta and VFD feeders?',
        a: 'Yes. Each feeder is built to that motor. Send the motor list with kilowatts and the starter type.',
      },
      {
        q: 'What is the difference between fixed and draw-out?',
        a: 'Fixed modules stay in place for isolation. Draw-out modules can be withdrawn for maintenance. We build either, and we will say which one the duty suits.',
      },
      {
        q: 'Are protection relays part of the panel?',
        a: 'Yes. Relays are integrated into the feeder. Name the relay make if the consultant has already specified one.',
      },
    ],
  },
  'pcc-panels': {
    overview:
      'The power control centre is the main assembly: incomer, bus coupler where the diagram needs one, and the outgoing feeders that supply the rest of the installation. Metering is built into the same board.',
    facts: [
      { label: 'Incomers', value: 'ACB or MCCB' },
      { label: 'Bus', value: 'Coupler arrangements' },
      { label: 'Metering', value: 'Built in' },
      { label: 'Basis', value: 'Your single-line diagram' },
    ],
    features: [
      {
        title: 'Incomer choice',
        text: 'Air circuit breakers or moulded-case breakers, as the fault level and the diagram require.',
      },
      {
        title: 'Bus coupler',
        text: 'Coupler and bus-section arrangements where the supply must be split or paralleled.',
      },
      {
        title: 'Metering',
        text: 'Instruments positioned for the operator, included when the specification calls for them.',
      },
      {
        title: 'Feeder lineup',
        text: 'Outgoing ways sized and ordered to the approved single-line diagram.',
      },
    ],
    applications: ['Industrial substations', 'Commercial main boards', 'Utilities', 'Large campuses', 'Process plants'],
    specs: [
      ['Role', 'Incomer, bus coupler and outgoing feeders'],
      ['Incomer', 'ACB or MCCB'],
      ['Bus', 'Coupler and bus-section options'],
      ['Metering', 'As specified'],
      ['Enclosure', 'Powder-coated CRCA; outdoor on request'],
      ...panelDocs,
    ],
    quoteNeeds: ['Single-line diagram', 'Incomer rating and fault level', 'Outgoing feeders', 'Metering requirements'],
    faqs: [
      {
        q: 'Can the PCC include a bus coupler?',
        a: 'Yes. Coupler and bus-section layouts are part of the range. Mark them on the single-line diagram.',
      },
      {
        q: 'Which incomer do you fit?',
        a: 'ACB or MCCB, chosen from the rating and fault level on your diagram. If a make is already approved, include it in the enquiry.',
      },
      {
        q: 'Is metering included?',
        a: 'Yes, when it is on the specification. Tell us which parameters you need, and whether the meters sit on the incomer, the feeders, or both.',
      },
    ],
  },
  'apfc-panels': {
    overview:
      'Capacitor stages switch automatically so the plant holds the power factor the utility expects. Stage sizes, the relay and any detuned reactors follow the load, not a single standard bank.',
    facts: [
      { label: 'Control', value: 'Microprocessor relay' },
      { label: 'Banks', value: 'Staged capacitors' },
      { label: 'Reactors', value: 'Detuned options' },
      { label: 'Basis', value: 'Your load data' },
    ],
    features: [
      {
        title: 'Automatic control',
        text: 'A microprocessor relay switches stages as the load changes, instead of a fixed capacitor left on the line.',
      },
      {
        title: 'Staged banks',
        text: 'Capacitor steps sized so correction follows the load rather than overshooting it.',
      },
      {
        title: 'Detuned reactors',
        text: 'Reactor options where harmonics would otherwise stress the capacitors.',
      },
      {
        title: 'Built to the study',
        text: 'Stage sizes and the target power factor follow the load data you share.',
      },
    ],
    applications: ['Industrial plants', 'Commercial complexes', 'Pumping stations', 'Manufacturing lines', 'Sites on penalty tariffs'],
    specs: [
      ['Function', 'Automatic power factor correction'],
      ['Relay', 'Microprocessor-based'],
      ['Capacitors', 'Staged banks, sized to the load'],
      ['Reactors', 'Detuned reactors where specified'],
      ['Enclosure', 'Indoor, powder-coated CRCA'],
      ...panelDocs,
    ],
    quoteNeeds: ['Target power factor', 'Connected load or a study', 'Harmonic notes, if any', 'Indoor location'],
    faqs: [
      {
        q: 'Do you need a load study before quoting?',
        a: 'A study, a recent electricity bill, or the consultant stage schedule is enough to size the bank. Without one of those, we will ask for the connected load and the target power factor.',
      },
      {
        q: 'When are detuned reactors used?',
        a: 'When the site has harmonics that would overload plain capacitors. If a harmonic study exists, send it. If it does not, say so and we will flag the choice before fabrication.',
      },
      {
        q: 'Is the relay automatic?',
        a: 'Yes. A microprocessor relay switches the stages. If the specification asks for a manual bank instead, say so in the enquiry.',
      },
    ],
  },
  'starter-panels': {
    overview:
      'A starter panel is the right assembly when you have one motor, or a small group, and a full motor control centre would be more board than the job needs. Starting, protection and control sit in one enclosure.',
    facts: [
      { label: 'Starters', value: 'DOL and star-delta' },
      { label: 'Protection', value: 'Overload and phase' },
      { label: 'Control', value: 'Local or remote' },
      { label: 'Duty', value: 'One motor or a small group' },
    ],
    features: [
      {
        title: 'Starting method',
        text: 'Direct-on-line or star-delta, matched to the motor and the supply.',
      },
      {
        title: 'Protection',
        text: 'Overload and phase-failure protection in the same panel as the starter.',
      },
      {
        title: 'Local or remote',
        text: 'Push buttons on the door, terminals for a remote station, or both.',
      },
      {
        title: 'Right-sized enclosure',
        text: 'A dedicated panel, rather than a spare compartment in a larger board.',
      },
    ],
    applications: ['Pumps', 'Fans and blowers', 'Compressors', 'Small process machines', 'Utility motors'],
    specs: [
      ['Starters', 'DOL and star-delta'],
      ['Protection', 'Overload and phase loss'],
      ['Control', 'Local, remote, or both'],
      ['Enclosure', 'Powder-coated CRCA'],
      ['Indication', 'Status lamps as specified'],
      ...panelDocs,
    ],
    quoteNeeds: ['Motor kW and supply', 'DOL or star-delta', 'Local or remote control', 'Quantity'],
    faqs: [
      {
        q: 'When should we choose a starter panel instead of an MCC?',
        a: 'When you have one motor, or a few, and you do not need a draw-out lineup. If the motor list has grown into a centre, we will say so.',
      },
      {
        q: 'Can the panel be operated from another room?',
        a: 'Yes. We provide terminals for a remote station, and we can keep local buttons on the door as well.',
      },
      {
        q: 'What protection is included?',
        a: 'Overload and phase protection are part of the panel. Name any extra relay the specification requires.',
      },
    ],
  },
  'ats-changeover-panels': {
    overview:
      'On loss of the normal supply, the panel transfers the load to the standby source and can return it when the normal supply is healthy again. Mechanical and electrical interlocks stop the two incomers from closing together.',
    facts: [
      { label: 'Duty', value: 'Automatic transfer' },
      { label: 'Interlock', value: 'Mechanical and electrical' },
      { label: 'Timing', value: 'Adjustable delays' },
      { label: 'Indication', value: 'Source status on the door' },
    ],
    features: [
      {
        title: 'Automatic transfer',
        text: 'The panel changes over on supply failure and can return to the normal source when that source is healthy.',
      },
      {
        title: 'Both interlocks',
        text: 'Mechanical and electrical interlocking so the two incomers cannot close together.',
      },
      {
        title: 'Adjustable delays',
        text: 'Transfer and restoration delays set for the site, so a brief dip does not throw the load across.',
      },
      {
        title: 'Status on the door',
        text: 'Indication for which source is available and which one is feeding the load.',
      },
    ],
    applications: ['Commercial buildings', 'Hospitals', 'IT and server rooms', 'Industrial plants', 'Complexes with standby power'],
    specs: [
      ['Function', 'Automatic transfer between two sources'],
      ['Interlocking', 'Mechanical and electrical'],
      ['Timing', 'Adjustable transfer and restoration delays'],
      ['Indication', 'Source and status indication'],
      ['Enclosure', 'Powder-coated CRCA'],
      ...panelDocs,
    ],
    quoteNeeds: ['Rating of both sources', 'Load to be transferred', 'Preferred delays', 'Indoor or outdoor'],
    faqs: [
      {
        q: 'Will the two supplies be interlocked?',
        a: 'Yes. Mechanical and electrical interlocks are part of the panel so both incomers cannot be closed at once.',
      },
      {
        q: 'Can the delay be changed on site?',
        a: 'Yes. Transfer delays are adjustable. Tell us the delays the consultant wants, or we will leave them ready to set during commissioning.',
      },
      {
        q: 'Is this the same as an AMF panel?',
        a: 'No. An ATS panel transfers between two sources that are already available. An AMF panel also starts and stops the generator. If the set must start on mains failure, use the AMF panel.',
      },
    ],
  },
  'amf-changeover-panels': {
    overview:
      'When mains fails, the panel starts the generator, transfers the load, and stops the set after mains returns and the restoration delay has passed. Mains and generator are both monitored before the load moves.',
    facts: [
      { label: 'Duty', value: 'Mains failure and genset' },
      { label: 'Control', value: 'Auto start and stop' },
      { label: 'Monitoring', value: 'Mains and generator' },
      { label: 'Options', value: 'Battery charger' },
    ],
    features: [
      {
        title: 'Generator control',
        text: 'The panel starts the set on mains failure and stops it after mains returns and the delay has passed.',
      },
      {
        title: 'Both sources watched',
        text: 'Mains and generator voltage are monitored before the load is transferred.',
      },
      {
        title: 'Interlocked changeover',
        text: 'The two supplies cannot be paralleled by closing both incomers.',
      },
      {
        title: 'Charger option',
        text: 'A battery-charger circuit can be included so the generator start battery stays ready.',
      },
    ],
    applications: ['Buildings with diesel generators', 'Hospitals', 'Industrial standby', 'Telecom and utility sites', 'Residential generator backup'],
    specs: [
      ['Function', 'Automatic mains failure with generator start and stop'],
      ['Monitoring', 'Mains and generator'],
      ['Changeover', 'Interlocked transfer'],
      ['Timing', 'Adjustable start, transfer and stop delays'],
      ['Options', 'Battery charger'],
      ...panelDocs,
    ],
    quoteNeeds: ['Generator rating', 'Mains incomer rating', 'Load to transfer', 'Battery charger, if required'],
    faqs: [
      {
        q: 'Does the panel start the generator itself?',
        a: 'Yes. It starts the set, transfers the load, and stops the set when mains is stable again.',
      },
      {
        q: 'Can you include a battery charger?',
        a: 'Yes. Ask for it in the enquiry so the generator start battery is on the same drawing.',
      },
      {
        q: 'What should we send for a quotation?',
        a: 'Generator kVA, the mains incomer rating, the load to be transferred, and whether the panel is indoor or outdoor.',
      },
    ],
  },
  'pole-boxes': {
    overview:
      'These are outdoor enclosures for pole-mounted distribution, with the seal, the door and the fixing specified for rain, dust and roadside access. They are not indoor boxes adapted with a canopy.',
    facts: [
      { label: 'Rating', value: 'IP54 or IP65' },
      { label: 'Body', value: 'Powder-coated CRCA or GI' },
      { label: 'Door', value: 'Lockable and hinged' },
      { label: 'Mounting', value: 'On the pole' },
    ],
    features: [
      {
        title: 'Weather sealing',
        text: 'IP54 or IP65, chosen for how exposed the pole is.',
      },
      {
        title: 'A body made for outdoors',
        text: 'Powder-coated CRCA or GI, specified for the installation rather than painted as an indoor box.',
      },
      {
        title: 'Lockable access',
        text: 'Hinged door with a lock, so the box can be opened for maintenance and closed against tampering.',
      },
      {
        title: 'Pole mounting',
        text: 'Fixing arranged for the pole section you are using, and a gland plate for the cables.',
      },
    ],
    applications: ['Street-lighting feeders', 'Pole-top distribution', 'Campus lighting', 'Utility outdoor points', 'Roadside feeder pillars'],
    specs: [
      ['Mounting', 'Pole mounted'],
      ['Ingress', 'IP54 or IP65'],
      ['Material', 'Powder-coated CRCA or GI'],
      ['Door', 'Hinged and lockable'],
      ['Hardware', 'Gland plate and pole fixing as specified'],
      ['Supplied with', 'General arrangement on request'],
    ],
    quoteNeeds: ['IP rating', 'Pole size', 'Equipment to house', 'Quantity'],
    faqs: [
      {
        q: 'Which IP rating should we ask for?',
        a: 'IP54 suits many outdoor boxes. IP65 is the tighter seal for more exposed sites. If the specification already names one, we build to it.',
      },
      {
        q: 'Can the box be locked?',
        a: 'Yes. The door is hinged and lockable.',
      },
      {
        q: 'Will it fit our pole?',
        a: 'Send the pole section or diameter, and what has to go inside. The fixing and the internal layout follow that.',
      },
    ],
  },
  'ms-poles': {
    overview:
      'Mild-steel poles in the heights we fabricate as standard: 7 m, 9 m, 10 m, 11 m and 12 m. Finish, base plate and brackets are chosen for the duty, from lighting to general outdoor support.',
    facts: [
      { label: 'Heights', value: '7 m to 12 m' },
      { label: 'Steps', value: '7, 9, 10, 11, 12 m' },
      { label: 'Finish', value: 'Galvanised or painted' },
      { label: 'Base', value: 'Plate and brackets' },
    ],
    features: [
      {
        title: 'Stated heights',
        text: '7 m, 9 m, 10 m, 11 m and 12 m, so a schedule can pick a length directly.',
      },
      {
        title: 'Finish for the site',
        text: 'Hot-dip galvanised or painted, named on the order.',
      },
      {
        title: 'Base and brackets',
        text: 'Base plates and bracket options supplied to the drawing.',
      },
      {
        title: 'Made as one set',
        text: 'Shaft, base and fittings fabricated together so they match at site.',
      },
    ],
    applications: ['Street and area lighting', 'Campuses', 'Industrial yards', 'Utility lines', 'Compound lighting'],
    specs: [
      ['Material', 'Mild steel'],
      ['Heights', '7 m, 9 m, 10 m, 11 m, 12 m'],
      ['Finish', 'Hot-dip galvanised or painted'],
      ['Base', 'Base plate'],
      ['Brackets', 'As specified'],
      ['Hardware', 'Foundation bolts on request'],
      ['Supplied with', 'GA drawing on request'],
    ],
    quoteNeeds: ['Height', 'Galvanised or painted', 'Bracket requirement', 'Quantity'],
    faqs: [
      {
        q: 'Which heights are available?',
        a: '7 m, 9 m, 10 m, 11 m and 12 m. A different length is a custom pole, quoted from your height and load.',
      },
      {
        q: 'Can the poles be painted instead of galvanised?',
        a: 'Yes. State the finish on the enquiry. Galvanising is the usual choice where the pole stays outdoors.',
      },
      {
        q: 'Are brackets included?',
        a: 'When you specify them. Send the outreach and the fitting, or ask for the shaft and base only.',
      },
    ],
  },
  'tubular-octagonal-hexagonal-poles': {
    overview:
      'The section is part of the design. Tubular, octagonal and hexagonal profiles cover streets, campuses, highways and industrial roads, with the height, outreach and finish taken from the project schedule.',
    facts: [
      { label: 'Profiles', value: 'Tubular, octagonal, hexagonal' },
      { label: 'Duty', value: 'Streets to highways' },
      { label: 'Finish', value: 'Including decorative' },
      { label: 'Basis', value: 'Your loading and height' },
    ],
    features: [
      {
        title: 'Three sections',
        text: 'Tubular, octagonal or hexagonal, matched to the load and to the streetscape.',
      },
      {
        title: 'Highway and campus',
        text: 'Sections and bases specified for open highways as well as campuses and industrial roads.',
      },
      {
        title: 'Decorative options',
        text: 'Finishes and brackets where the pole is also a street element, not only a support.',
      },
      {
        title: 'From the schedule',
        text: 'Height, outreach and loading come from your drawing rather than a single stock pole.',
      },
    ],
    applications: ['Highways', 'City streets', 'Campuses', 'Industrial roads', 'Civic lighting'],
    specs: [
      ['Profiles', 'Tubular, octagonal, hexagonal'],
      ['Material', 'Steel, to the approved section'],
      ['Finish', 'Galvanised or painted, including decorative finishes'],
      ['Duty', 'Street, campus, highway and industrial'],
      ['Design basis', 'Height, outreach and loading from your schedule'],
      ['Supplied with', 'Foundation details and GA drawing on request'],
    ],
    quoteNeeds: ['Profile', 'Height', 'Bracket and outreach', 'Finish'],
    faqs: [
      {
        q: 'How do we choose the profile?',
        a: 'Send the height, the outreach and whether the pole is on a highway, a street or a campus. We follow the profile on the drawing, or recommend one from that data.',
      },
      {
        q: 'Are decorative finishes available?',
        a: 'Yes. Describe the finish or share a reference. Galvanising can sit under a decorative coat when the specification asks for both.',
      },
      {
        q: 'Can these poles take highway brackets?',
        a: 'Yes, when the outreach and the loading are on the schedule. A campus pole is not assumed to carry a highway bracket without that data.',
      },
    ],
  },
  'custom-electrical-enclosures': {
    overview:
      'When a standard box does not fit the equipment or the opening, we fabricate the enclosure to your dimensions. Kiosks, cabinets and feeder pillars follow the same route: a drawing, your approval, then metal.',
    facts: [
      { label: 'Forms', value: 'Kiosks, cabinets, pillars' },
      { label: 'Sizing', value: 'To your drawings' },
      { label: 'Duty', value: 'Indoor and outdoor' },
      { label: 'Finish', value: 'To the specification' },
    ],
    features: [
      {
        title: 'Built to the drawing',
        text: 'Width, depth, door swing and gland positions follow your dimensions.',
      },
      {
        title: 'More than a cabinet',
        text: 'Kiosks, cabinets and feeder pillars are made in the same fabrication route.',
      },
      {
        title: 'Indoor or outdoor',
        text: 'Sealing, material and finish chosen for the room or the weather.',
      },
      {
        title: 'Equipment in mind',
        text: 'Internal plates, rails and openings arranged for the gear you are housing.',
      },
    ],
    applications: ['Feeder pillars', 'Outdoor kiosks', 'Control cabinets', 'Metering enclosures', 'Site-specific housings'],
    specs: [
      ['Types', 'Kiosks, cabinets, feeder pillars and other enclosures'],
      ['Basis', 'Your drawing or a dimensioned sketch'],
      ['Material', 'CRCA, GI, or as specified'],
      ['Finish', 'Powder coated, or the finish named on the drawing'],
      ['Duty', 'Indoor or outdoor'],
      ['Openings', 'Doors, glands and cut-outs as drawn'],
      ['Supplied with', 'GA drawing for approval before fabrication'],
    ],
    quoteNeeds: ['Drawing or dimensions', 'Indoor or outdoor', 'Material and finish', 'What the box must house'],
    faqs: [
      {
        q: 'Do you need a finished drawing before you start?',
        a: 'A drawing is best. A dimensioned sketch with the door, the gland plate and the equipment layout is enough for us to prepare a GA for your approval.',
      },
      {
        q: 'Can you make feeder pillars and kiosks?',
        a: 'Yes. Name the type. The route covers kiosks, cabinets and feeder pillars.',
      },
      {
        q: 'Will you match an IP rating?',
        a: 'State the rating the site needs. Outdoor enclosures are built for that duty, not sealed afterwards.',
      },
    ],
  },
  'custom-poles': {
    overview:
      'Use this when the height, the load or the bracket sits outside the standard mild-steel range. We design from your data, confirm it on a drawing, and can make a prototype before the project quantity.',
    facts: [
      { label: 'Design', value: 'From your load data' },
      { label: 'Brackets', value: 'Custom' },
      { label: 'Finish', value: 'As specified' },
      { label: 'Quantity', value: 'Prototype to volume' },
    ],
    features: [
      {
        title: 'Load-led design',
        text: 'Shaft and base follow the height, the outreach and the load you provide.',
      },
      {
        title: 'Brackets for the fitting',
        text: 'Outreach and fixing detailed to the luminaire, not adapted from a stock arm.',
      },
      {
        title: 'Finish you specify',
        text: 'Galvanised, painted, or a combination named on the order.',
      },
      {
        title: 'From one to many',
        text: 'A prototype to confirm the design, then the project quantity on the same drawing.',
      },
    ],
    applications: ['Non-standard heights', 'Special brackets', 'Architectural poles', 'Repeat project quantities', 'High outreach lighting'],
    specs: [
      ['Basis', 'Height, load, bracket and finish from your data'],
      ['Material', 'Steel, section to the design'],
      ['Brackets', 'Custom outreach and fixing'],
      ['Finish', 'Galvanised, painted, or as specified'],
      ['Quantity', 'Prototype through project volume'],
      ['Supplied with', 'GA drawing for approval; foundation details on request'],
    ],
    quoteNeeds: ['Height and outreach', 'Load or luminaire weight', 'Finish', 'Prototype or full quantity'],
    faqs: [
      {
        q: 'What if our height is not 7 m to 12 m?',
        a: 'That is what custom poles are for. Send the height, the outreach and the load, and we design to that.',
      },
      {
        q: 'Can you make one pole before the full quantity?',
        a: 'Yes. A prototype lets you check the bracket and the finish. The rest then follow the approved drawing.',
      },
      {
        q: 'What load data do you need?',
        a: 'Luminaire weight, outreach, the number of arms, and the wind or loading note if the consultant has issued one.',
      },
    ],
  },
  'custom-solutions': {
    overview:
      'Some requirements do not sit in a single product line: a mixed set of panels and poles, a drawing that needs a review before anyone can price it, or a duty we have not listed. We read the brief first, then fabricate what the approved drawing describes.',
    facts: [
      { label: 'Start', value: 'A drawing or a brief' },
      { label: 'Scope', value: 'Review, then fabrication' },
      { label: 'Output', value: 'Panels, poles, enclosures' },
      { label: 'Supply', value: 'Made in Hyderabad' },
    ],
    features: [
      {
        title: 'The requirement is read first',
        text: 'An engineer reviews the drawings or the brief before a price is treated as final.',
      },
      {
        title: 'Design, not only metal',
        text: 'Missing ratings, clashes and open choices are raised before fabrication starts.',
      },
      {
        title: 'One workshop',
        text: 'Panels, poles and enclosures can be made together when the project needs more than one of them.',
      },
      {
        title: 'Documentation on request',
        text: 'Drawings and inspection records are provided on request.',
      },
    ],
    applicationsHeading: 'Who it is for',
    applicationsLabel: 'Who it is for',
    applications: ['Consultants with a specification', 'EPC contractors', 'Utilities', 'Owners with a mixed requirement'],
    specsHeading: 'How a custom job runs',
    specsLabel: 'Scope',
    specs: [
      ['You send', 'Drawings, a specification, or a written brief'],
      ['We review', 'Ratings, materials and missing information'],
      ['We fabricate', 'Panels, poles, enclosures, or a combination'],
      ['You approve', 'GA drawings and the bill of materials before production'],
      ['You receive', 'The equipment, with drawings and inspection records on request'],
      ['Where', 'Fabricated in Hyderabad and delivered across India'],
    ],
    quoteNeeds: ['Drawings or a short brief', 'What must be fabricated', 'Quantity', 'Site and delivery location'],
    faqs: [
      {
        q: 'We are not sure which product this is. Can we still enquire?',
        a: 'Yes. Send the drawing or describe the duty. We will tell you whether it is a listed product or a custom build.',
      },
      {
        q: 'Do you only fabricate, or do you also review the design?',
        a: 'Both. The review happens first, so fabrication starts on a drawing you have approved.',
      },
      {
        q: 'Can one order include panels and poles?',
        a: 'Yes. Say so in the enquiry and we will quote them as one job, made in the same workshop.',
      },
    ],
  },
};

export function enrichProduct(product) {
  const page = pages[product.slug] || {};
  const gallery = galleryOverrides[product.slug] || galleries[product.category] || [];
  return {
    ...product,
    ...page,
    gallery,
    image: gallery[0]?.src || '',
    assurances: assuranceOverrides[product.slug] || assurances[product.category] || [],
    specNote: page.specs?.length ? SPEC_NOTE : undefined,
  };
}
