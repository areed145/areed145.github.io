// Written each day from the GitHub issues by scripts/roadmap.py. To change it, change an issue.
const ROADMAP = {
 "as_of": "2027-01-02",
 "shipped": [
  {
   "id": "conn#365",
   "title": "Long lists of records push a thing's readings far down on a phone",
   "kind": "feature"
  },
  {
   "id": "relay#860",
   "title": "Ocant's scanned drawings come with their text, so that the home can read them",
   "kind": "feature"
  },
  {
   "id": "conn#347",
   "title": "Show where a thing is on its page",
   "kind": "feature"
  },
  {
   "id": "relay#845",
   "title": "The synthetic sites don't say what their records are to a person",
   "kind": "feature"
  },
  {
   "id": "conn#351",
   "title": "A thing's page has Conn's own copies beside the cards",
   "kind": "feature"
  },
  {
   "id": "relay#88",
   "title": "Relay as a mesh: no single hub",
   "kind": "feature"
  },
  {
   "id": "sigint#225",
   "title": "Offer a thing's readings and alarms as cards",
   "kind": "feature"
  }
 ],
 "shipped_count": 207,
 "now": [
  {
   "id": "relay#514",
   "title": "A register of calculations, each with its standard and its limits",
   "kind": "feature"
  },
  {
   "id": "relay#28",
   "title": "Propose lessons from closed cases",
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
   "id": "relay#589",
   "title": "Show what the documents say about a case's things",
   "kind": "feature"
  },
  {
   "id": "relay#599",
   "title": "Keep what is known about a thing, drafted by Seer and approved by a person",
   "kind": "feature"
  },
  {
   "id": "relay#637",
   "title": "Methods for a home: freezing pipes, heating against the weather, watering",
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
  },
  {
   "id": "relay#53",
   "title": "Playbooks: decisions made ahead of time",
   "kind": "feature"
  }
 ],
 "next_count": 64,
 "later_count": 139,
 "bugs": 83,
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
   "closed": 43,
   "total": 66,
   "open": [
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
     "id": "relay#632",
     "title": "A synthetic offshore field: Ocant",
     "kind": "feature"
    },
    {
     "id": "relay#695",
     "title": "Run the offshore field beside the homes",
     "kind": "feature"
    },
    {
     "id": "relay#696",
     "title": "The offshore field's drawing, procedures and lists for Dossier",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/11"
  },
  {
   "name": "Conn",
   "done_when": "The person on shift handles an alert, its case and a command from Conn at home.",
   "closed": 14,
   "total": 23,
   "open": [
    {
     "id": "relay#729",
     "title": "Conn starts a Grafana of its own",
     "kind": "feature"
    },
    {
     "id": "relay#746",
     "title": "A still from the nearest camera on a case",
     "kind": "gap"
    },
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
     "id": "relay#730",
     "title": "Charts on cases and places, cases on the dashboards, and views for the synthetic sites",
     "kind": "feature"
    },
    {
     "id": "relay#760",
     "title": "Move the homes' Trends views to Conn's Grafana",
     "kind": "feature"
    },
    {
     "id": "relay#360",
     "title": "Say when a list of cases is cut short",
     "kind": "gap"
    },
    {
     "id": "relay#705",
     "title": "What Sigint expects belongs in the next 12 hours too",
     "kind": "gap"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/7"
  },
  {
   "name": "Dispatch",
   "done_when": "A Sigint alert opens a triage case at home, and the case closes when the alert clears.",
   "closed": 17,
   "total": 29,
   "open": [
    {
     "id": "relay#53",
     "title": "Playbooks: decisions made ahead of time",
     "kind": "feature"
    },
    {
     "id": "relay#657",
     "title": "Shelve or put off an alarm that no alarm record covers",
     "kind": "gap"
    },
    {
     "id": "relay#85",
     "title": "Case lifecycle: statuses, timestamps and the post-incident flow",
     "kind": "feature"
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
    },
    {
     "id": "relay#90",
     "title": "One task status vocabulary and capability catalogs",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/3"
  },
  {
   "name": "Helm",
   "done_when": "A light and a lock at home change through Helm, the lock only after an approval.",
   "closed": 10,
   "total": 18,
   "open": [
    {
     "id": "relay#19",
     "title": "Home Assistant adapter at home",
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
    },
    {
     "id": "relay#102",
     "title": "Helm at a work site: an industrial adapter, live permissives, grouped commands",
     "kind": "gap"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/5"
  },
  {
   "name": "Shared foundations",
   "done_when": "Sign-in, paging, watching Ops OS, the home historian, systems of record, a simulation site and an alarm philosophy.",
   "closed": 34,
   "total": 71,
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
     "id": "relay#723",
     "title": "Badge: one piece for who is acting, with Pocket ID for passkeys",
     "kind": "feature"
    },
    {
     "id": "relay#737",
     "title": "A standard gateway: one Caddy setup that gives each piece a name",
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
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/8"
  },
  {
   "name": "Relay core",
   "done_when": "Home Assistant events from both houses reach the hub and survive a link drop.",
   "closed": 9,
   "total": 22,
   "open": [
    {
     "id": "relay#8",
     "title": "Run Relay at both houses",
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
     "id": "relay#775",
     "title": "test_a_key_is_made_kept_and_never_shown fails about one run in ten",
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
   "name": "Home on Ops OS",
   "done_when": "A simulated day on a copy of the home's setup, then three real days in a row at home, with every alarm reaching a page and a closed case.",
   "closed": 11,
   "total": 32,
   "open": [],
   "url": null
  },
  {
   "name": "Ops OS replaces Fuzer",
   "done_when": "Every kind of work Fuzer closes at Ocant, its made-up offshore field, closes on Ops OS, every row of the Replacing Fuzer page but 3D and contracts is done or dropped by a decision, and Fuzer's repository is archived.",
   "closed": 22,
   "total": 70,
   "open": [
    {
     "id": "relay#514",
     "title": "A register of calculations, each with its standard and its limits",
     "kind": "feature"
    },
    {
     "id": "relay#508",
     "title": "Load records from other systems on a schedule, and hold a bad load",
     "kind": "feature"
    },
    {
     "id": "relay#589",
     "title": "Show what the documents say about a case's things",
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
     "id": "relay#512",
     "title": "An oil and gas pack, outside the pieces",
     "kind": "feature"
    },
    {
     "id": "relay#513",
     "title": "Give the synthetic oilfield the records Fuzer's made-up facilities have",
     "kind": "feature"
    },
    {
     "id": "relay#531",
     "title": "Maps, networks and drawings with live work on them",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/4"
  },
  {
   "name": "Seer",
   "done_when": "Seer works a diagnose step on a real alert case at home, citing lessons.",
   "closed": 4,
   "total": 23,
   "open": [
    {
     "id": "relay#28",
     "title": "Propose lessons from closed cases",
     "kind": "feature"
    },
    {
     "id": "relay#599",
     "title": "Keep what is known about a thing, drafted by Seer and approved by a person",
     "kind": "feature"
    },
    {
     "id": "relay#637",
     "title": "Methods for a home: freezing pipes, heating against the weather, watering",
     "kind": "feature"
    },
    {
     "id": "relay#82",
     "title": "Documents linked to entities",
     "kind": "feature"
    },
    {
     "id": "relay#600",
     "title": "Raise an alarm on what a method works out",
     "kind": "feature"
    },
    {
     "id": "relay#601",
     "title": "Let a method find its curve, limits and failures by itself",
     "kind": "feature"
    },
    {
     "id": "relay#639",
     "title": "More methods for homes and airports",
     "kind": "feature"
    },
    {
     "id": "relay#31",
     "title": "Run Seer at home",
     "kind": "feature"
    }
   ],
   "url": "https://github.com/areed145/relay/milestone/6"
  }
 ]
};
