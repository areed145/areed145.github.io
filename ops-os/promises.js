// The North Star: what Ops OS promises, and how true each promise is today.
// state: true, partly or planned. issue: the work that would make it truer.
const PROMISES = [
  {"state": "true", "promise": "One failure is one case and one page.", "proof": "The gas field drill trips a compressor, sets off every well it feeds, and checks for one case and one page."},
  {"state": "true", "promise": "No software agent can approve a command.", "proof": "Agents may look and ask. Only people approve, and the policy says which people."},
  {"state": "true", "promise": "If Ops OS stops, you lose help, not safety.", "proof": "Reflexes and safety stay in the control layer below it. It never sits in a fast loop."},
  {"state": "partly", "promise": "A site keeps working when its link is cut.", "proof": "A well pad does it in a drill: it finds, opens and pages alone. Commands still need the hub.", "issue": "relay#89"},
  {"state": "partly", "promise": "A command isn’t done until the equipment shows it.", "proof": "Built, but it can’t see the result yet where readings are things of their own, as at the airport.", "issue": "helm#87"},
  {"state": "partly", "promise": "Every case gets a second pair of eyes.", "proof": "Seer looks for causes as a case opens. It hasn’t been tried with a real AI model or installed at the homes.", "issue": "relay#31"},
  {"state": "partly", "promise": "Every big case leaves a lesson.", "proof": "It asks for one after the case closes. Nothing holds the case open until the review is done.", "issue": "relay#85"},
  {"state": "partly", "promise": "Every fact shows where it came from.", "proof": "Dossier links each one to its page, line or row. The thing itself, in Lattice, doesn’t show the key ones yet.", "issue": "relay#596"},
  {"state": "partly", "promise": "When two sources disagree, you see both.", "proof": "Each keeps its own number. Nothing sets a drawing’s limit beside the live alarm for you yet.", "issue": "relay#591"},
  {"state": "partly", "promise": "One system runs a house, an oilfield and an airport.", "proof": "All three run side by side. The test is four weeks with an upset at each site every week.", "issue": "relay#463"},
  {"state": "planned", "promise": "Nobody out alone goes quiet without someone noticing.", "proof": "A person says where they are going and when they will check in. A missed check-in opens a case and pages someone.", "issue": "relay#577"},
  {"state": "planned", "promise": "A case isn’t over until things are really back.", "proof": "Today a case can close when its alarm clears, with wells still shut or flights still late.", "issue": "relay#578"},
  {"state": "planned", "promise": "You see what each choice costs before you make it.", "proof": "Today a case shows what the trouble is losing and what the playbook says. It doesn’t compare the choices.", "issue": "relay#525"},
  {"state": "planned", "promise": "The math is tested code, never a model’s guess.", "proof": "Decline curves, pump curves and remaining life are being built into Seer. A model may pick one and explain it.", "issue": "relay#514"},
  {"state": "planned", "promise": "You see the work ahead, not only the trouble.", "proof": "One plan of who does what and when, with crews and clashes.", "issue": "relay#519"},
  {"state": "planned", "promise": "A field job works with no signal.", "proof": "Steps and photos kept on the phone until it is back in range.", "issue": "relay#523"},
  {"state": "planned", "promise": "The work reaches the systems you already keep.", "proof": "Notifications and shift logs written by a step in the case.", "issue": "relay#39"},
];
