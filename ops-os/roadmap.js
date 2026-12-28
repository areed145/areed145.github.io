// Written each day from the GitHub issues by scripts/roadmap.py. To change it, change an issue.
const ROADMAP = {
 "as_of": "2026-12-28",
 "shipped": [
  {
   "id": "lattice#153",
   "title": "Say which things words written elsewhere could mean",
   "kind": "feature"
  },
  {
   "id": "relay#595",
   "title": "A satellite photo under the synthetic sites' map",
   "kind": "feature"
  },
  {
   "id": "conn#251",
   "title": "A map with the live trouble and work on it",
   "kind": "feature"
  },
  {
   "id": "relay#585",
   "title": "Real coordinates for the synthetic sites, with example GeoJSON and shapefiles",
   "kind": "feature"
  },
  {
   "id": "lattice#152",
   "title": "Places as latitudes and longitudes, with GeoJSON shapes",
   "kind": "feature"
  },
  {
   "id": "relay#583",
   "title": "Places for the synthetic oilfield and airport, so they can be drawn on a map",
   "kind": "feature"
  },
  {
   "id": "lattice#150",
   "title": "Let things have a place on a map",
   "kind": "feature"
  }
 ],
 "shipped_count": 129,
 "now": [
  {
   "id": "relay#596",
   "title": "Copy the key facts that documents say about a thing into Lattice",
   "kind": "feature"
  },
  {
   "id": "relay#35",
   "title": "Shared sign-in across the pieces",
   "kind": "feature"
  },
  {
   "id": "relay#508",
   "title": "Load records from other systems on a schedule, and hold a bad load",
   "kind": "feature"
  },
  {
   "id": "relay#562",
   "title": "Install the project picker at home",
   "kind": "feature"
  },
  {
   "id": "relay#586",
   "title": "Load GeoJSON and shapefiles through Dossier",
   "kind": "feature"
  },
  {
   "id": "relay#587",
   "title": "Read drawings, procedures and other systems' tables into facts: Dossier's first version",
   "kind": "feature"
  },
  {
   "id": "relay#589",
   "title": "Show what the documents say about a case's things",
   "kind": "feature"
  }
 ],
 "next": [
  {
   "id": "relay#463",
   "title": "Each week's upset ends in an improvement that isn't about its domain",
   "kind": "feature"
  },
  {
   "id": "relay#519",
   "title": "One plan of the work ahead, on the cases themselves",
   "kind": "feature"
  },
  {
   "id": "relay#523",
   "title": "Do a field job on a phone with no signal",
   "kind": "feature"
  },
  {
   "id": "relay#591",
   "title": "Compare the limits in a document with Sigint's",
   "kind": "feature"
  },
  {
   "id": "relay#8",
   "title": "Run Relay at both houses",
   "kind": "feature"
  },
  {
   "id": "relay#14",
   "title": "Version rules between pieces",
   "kind": "feature"
  },
  {
   "id": "relay#19",
   "title": "Home Assistant adapter at home",
   "kind": "feature"
  }
 ],
 "next_count": 39,
 "later_count": 110,
 "bugs": 68,
 "phases": [
  {
   "name": "Lattice and Sigint on Relay",
   "done_when": "A Sigint alert and a Lattice merge show in Relay's console with the right entity ids, and one alert runs end to end in the stack test.",
   "closed": 18,
   "total": 21,
   "open": [
    {
     "id": "relay#14",
     "title": "Version rules between pieces",
     "kind": "feature"
    },
    {
     "id": "relay#247",
     "title": "A mode delivered again from a clock that is ahead can win over a newer one",
     "kind": "bug"
    },
    {
     "id": "relay#378",
     "title": "A mode read from a control system's tag lands on the tag, not the well",
     "kind": "gap"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/2"
  },
  {
   "name": "Drill fixes",
   "done_when": "Every drill in relay/drill/ passes, with each finding they raised turned into a check.",
   "closed": 24,
   "total": 29,
   "open": [
    {
     "id": "relay#106",
     "title": "Generalize past the home: findings from the gas lift cascade drill",
     "kind": "gap"
    },
    {
     "id": "relay#376",
     "title": "Gas lift field: one failed well is said to take down the whole field",
     "kind": "bug"
    },
    {
     "id": "relay#425",
     "title": "A drill that fails to start leaves NATS and Lattice running, and the next run reads their state",
     "kind": "bug"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/10"
  },
  {
   "name": "Three projects, one Ops OS",
   "done_when": "A house, an oilfield and an airport run on one set of components for four weeks, a synthetic upset at each work site every week, with none of it reaching a house, its phones or its measures, and each upset's findings filed.",
   "closed": 29,
   "total": 41,
   "open": [
    {
     "id": "relay#562",
     "title": "Install the project picker at home",
     "kind": "feature"
    },
    {
     "id": "relay#463",
     "title": "Each week's upset ends in an improvement that isn't about its domain",
     "kind": "feature"
    },
    {
     "id": "relay#461",
     "title": "The synthetic oilfield",
     "kind": "feature"
    },
    {
     "id": "relay#462",
     "title": "The synthetic airport",
     "kind": "feature"
    },
    {
     "id": "relay#464",
     "title": "Put the synthetic oilfield and airport beside the homes at home",
     "kind": "feature"
    },
    {
     "id": "relay#470",
     "title": "Carry records that start and end, such as a work order or a flight",
     "kind": "feature"
    },
    {
     "id": "relay#597",
     "title": "Fake ADS-B and radar feeds at the synthetic airport",
     "kind": "feature"
    },
    {
     "id": "relay#454",
     "title": "Two projects can't use the same name for a role, a rule or a process",
     "kind": "gap"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/11"
  },
  {
   "name": "Conn",
   "done_when": "The person on shift handles an alert, its case and a command from Conn at home.",
   "closed": 9,
   "total": 13,
   "open": [
    {
     "id": "relay#32",
     "title": "Entities in Conn",
     "kind": "feature"
    },
    {
     "id": "relay#60",
     "title": "Screens for the abnormal (ISA-101)",
     "kind": "feature"
    },
    {
     "id": "relay#360",
     "title": "Say when a list of cases is cut short",
     "kind": "gap"
    },
    {
     "id": "relay#581",
     "title": "What is coming in the next 12 hours",
     "kind": "gap"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/7"
  },
  {
   "name": "Home on Ops OS",
   "done_when": "A simulated day on a copy of the home's setup, then three real days in a row at home, with every alarm reaching a page and a closed case.",
   "closed": 11,
   "total": 21,
   "open": [],
   "url": null
  },
  {
   "name": "Helm",
   "done_when": "A light and a lock at home change through Helm, the lock only after an approval.",
   "closed": 9,
   "total": 18,
   "open": [
    {
     "id": "relay#19",
     "title": "Home Assistant adapter at home",
     "kind": "feature"
    },
    {
     "id": "relay#265",
     "title": "Before Helm can be reached from outside the house",
     "kind": "feature"
    },
    {
     "id": "relay#21",
     "title": "State interlock from Relay",
     "kind": "feature"
    },
    {
     "id": "relay#22",
     "title": "Command requests over Relay",
     "kind": "feature"
    },
    {
     "id": "relay#23",
     "title": "Approvals as Dispatch tasks and in Conn",
     "kind": "feature"
    },
    {
     "id": "relay#25",
     "title": "OPC UA write adapter at work",
     "kind": "feature"
    },
    {
     "id": "relay#57",
     "title": "Respect manual and local control",
     "kind": "feature"
    },
    {
     "id": "relay#249",
     "title": "Change a site's operating mode from Conn, through Helm",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/5"
  },
  {
   "name": "Dispatch",
   "done_when": "A Sigint alert opens a triage case at home, and the case closes when the alert clears.",
   "closed": 13,
   "total": 27,
   "open": [
    {
     "id": "relay#53",
     "title": "Playbooks: decisions made ahead of time",
     "kind": "feature"
    },
    {
     "id": "relay#85",
     "title": "Case lifecycle: statuses, timestamps and the post-incident flow",
     "kind": "feature"
    },
    {
     "id": "relay#577",
     "title": "Know who is out there, and notice when they go quiet",
     "kind": "gap"
    },
    {
     "id": "relay#578",
     "title": "A case isn't over until what it took down is back",
     "kind": "gap"
    },
    {
     "id": "relay#16",
     "title": "BPMN process type",
     "kind": "feature"
    },
    {
     "id": "relay#55",
     "title": "Incident roles and severity",
     "kind": "feature"
    },
    {
     "id": "relay#73",
     "title": "Decision tables (DMN) for playbooks",
     "kind": "feature"
    },
    {
     "id": "relay#86",
     "title": "Status updates to the people affected",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/3"
  },
  {
   "name": "Shared foundations",
   "done_when": "Sign-in, paging, watching Ops OS, the home historian, systems of record, a simulation site and an alarm philosophy.",
   "closed": 19,
   "total": 45,
   "open": [
    {
     "id": "relay#35",
     "title": "Shared sign-in across the pieces",
     "kind": "feature"
    },
    {
     "id": "relay#403",
     "title": "Drop the old names once every site has the new ones",
     "kind": "feature"
    },
    {
     "id": "relay#131",
     "title": "make lint fails on main in all seven repos: ruff format --check",
     "kind": "bug"
    },
    {
     "id": "relay#210",
     "title": "Pager: a service that takes the connection and then goes silent",
     "kind": "bug"
    },
    {
     "id": "relay#414",
     "title": "A signed-in person's token crosses the broker when Dispatch passes a step to a site",
     "kind": "bug"
    },
    {
     "id": "relay#448",
     "title": "A plain build of Sigint, Helm, Dispatch or Seer takes whatever Relay client is on main that day",
     "kind": "bug"
    },
    {
     "id": "relay#537",
     "title": "The automatic review finds nothing, may not say so, and fails",
     "kind": "bug"
    },
    {
     "id": "relay#39",
     "title": "Connectors to systems of record",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/8"
  },
  {
   "name": "Relay core",
   "done_when": "Home Assistant events from both houses reach the hub and survive a link drop.",
   "closed": 5,
   "total": 15,
   "open": [
    {
     "id": "relay#8",
     "title": "Run Relay at both houses",
     "kind": "feature"
    },
    {
     "id": "relay#88",
     "title": "Relay as a mesh: no single hub",
     "kind": "feature"
    },
    {
     "id": "relay#233",
     "title": "A house going quiet is forgotten after 7 days, and its case is not",
     "kind": "gap"
    },
    {
     "id": "relay#322",
     "title": "A house doesn't catch up after a link drop on nats-server 2.15",
     "kind": "bug"
    },
    {
     "id": "relay#180",
     "title": "Removing every route and adding some back can page what an older Relay left behind",
     "kind": "bug"
    },
    {
     "id": "relay#366",
     "title": "A console test fails on a slow machine: test_messages_follow_hold_the_selection_and_filter",
     "kind": "bug"
    },
    {
     "id": "relay#377",
     "title": "Read a field that publishes Sparkplug B",
     "kind": "gap"
    },
    {
     "id": "relay#397",
     "title": "deploy/nats/leaf.conf doesn't start on NATS 2.10.0",
     "kind": "bug"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/1"
  },
  {
   "name": "Seer",
   "done_when": "Seer works a diagnose step on a real alert case at home, citing lessons.",
   "closed": 3,
   "total": 16,
   "open": [
    {
     "id": "relay#82",
     "title": "Documents linked to entities",
     "kind": "feature"
    },
    {
     "id": "relay#31",
     "title": "Run Seer at home",
     "kind": "feature"
    },
    {
     "id": "relay#26",
     "title": "Lattice MCP server",
     "kind": "feature"
    },
    {
     "id": "relay#27",
     "title": "Run Seer's tool loop against the real pieces",
     "kind": "feature"
    },
    {
     "id": "relay#28",
     "title": "Propose lessons from closed cases",
     "kind": "feature"
    },
    {
     "id": "relay#29",
     "title": "Embeddings retrieval and document readers",
     "kind": "feature"
    },
    {
     "id": "relay#30",
     "title": "Seer evals",
     "kind": "feature"
    },
    {
     "id": "relay#58",
     "title": "Answers that show evidence, confidence and the rule used",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/6"
  },
  {
   "name": "Ops OS replaces Fuzer",
   "done_when": "Every kind of work Fuzer closes on its three made-up facilities closes on Ops OS, every row of the Replacing Fuzer page is done or dropped by a decision, and Fuzer's repository is archived.",
   "closed": 0,
   "total": 39,
   "open": [
    {
     "id": "relay#596",
     "title": "Copy the key facts that documents say about a thing into Lattice",
     "kind": "feature"
    },
    {
     "id": "relay#508",
     "title": "Load records from other systems on a schedule, and hold a bad load",
     "kind": "feature"
    },
    {
     "id": "relay#586",
     "title": "Load GeoJSON and shapefiles through Dossier",
     "kind": "feature"
    },
    {
     "id": "relay#587",
     "title": "Read drawings, procedures and other systems' tables into facts: Dossier's first version",
     "kind": "feature"
    },
    {
     "id": "relay#589",
     "title": "Show what the documents say about a case's things",
     "kind": "feature"
    },
    {
     "id": "relay#507",
     "title": "Decide the homes for planning, engineering and skills",
     "kind": "gap"
    },
    {
     "id": "relay#519",
     "title": "One plan of the work ahead, on the cases themselves",
     "kind": "feature"
    },
    {
     "id": "relay#523",
     "title": "Do a field job on a phone with no signal",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/4"
  }
 ]
};
