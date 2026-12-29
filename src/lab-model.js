export const labSpecs = [
  {
    "slug": "traffic",
    "title": "Investigate a SYN flood",
    "tool": "Traffic monitor",
    "time": "5 min",
    "d": "Threat analysis",
    "brief": "Students say registration is timing out. Identify which service and minute deserve escalation. Collect two independent pieces of evidence and send a defensible finding to the incident queue.",
    "learn": "A busy service can receive many connection requests and still finish most handshakes. A surge of unfinished connections and a full pending queue together support a suspected SYN flood.",
    "guide": [
      "Compare the services. Select a service, then inspect its busiest minute.",
      "Check how many connection requests completed. Pin the handshake summary and the queue record for the affected minute.",
      "Choose the incident type and send it to the appropriate response team."
    ],
    "start": {
      "service": 0,
      "minute": 0,
      "hand": -1,
      "queue": -1,
      "diagnosis": -1,
      "team": -1
    }
  },
  {
    "slug": "tls",
    "title": "Repair the TLS policy",
    "tool": "Certificate console",
    "time": "6 min",
    "d": "Secure communications",
    "brief": "Three campus services are due for a transport security review. Retire obsolete protocols, preserve the supported client versions and correct certificate issues. Recheck the services before closing.",
    "learn": "A secure listener needs a supported protocol and a valid certificate for the requested hostname. A valid date alone does not prove the name matches. Changing settings also calls for a fresh verification.",
    "guide": [
      "Run the baseline check and inspect each service report. The ticket lists the exact protocol requirements.",
      "Select a service. Change the enabled protocols and assign a valid certificate for that service. Keep the library compatible with its older managed devices.",
      "Recheck all services and inspect both protocol and certificate results."
    ],
    "start": {
      "server": 0,
      "p0": 15,
      "p1": 12,
      "p2": 10,
      "c0": 0,
      "c1": 3,
      "c2": 4,
      "report": 0
    }
  },
  {
    "slug": "zones",
    "title": "Build a screened subnet",
    "tool": "Network designer",
    "time": "8 min",
    "d": "Security architecture",
    "brief": "Publish a campus portal without exposing the student database. Place each host in its designated zone and allow only the three approved traffic paths. Test the design before handoff.",
    "learn": "A screened subnet isolates the public entry point. Explicit rules constrain traffic between tiers, and a default deny policy protects other paths. Always test both allowed and denied flows.",
    "guide": [
      "Select the gateway, portal and records server in turn. Use the network map to move each one into its required zone.",
      "Remove the broad legacy permission and set the default action to deny. Build one narrow allow rule for each approved path.",
      "Use Test paths to check permitted and forbidden traffic. Remove any extra allows even if the sample tests pass."
    ],
    "start": {
      "host": 0,
      "z0": 2,
      "z1": 1,
      "z2": 1,
      "allowAll": 1,
      "rules": [
        15
      ],
      "from": 0,
      "to": 1,
      "port": 0,
      "tested": 0
    }
  },
  {
    "slug": "accounts",
    "title": "Restrict local accounts",
    "tool": "Local users and groups",
    "time": "6 min",
    "d": "Identity and access",
    "brief": "Prepare workstation LIB-04 for the next shift. Disable unused identities, remove unneeded rights, and keep a working administrative account. Preserve the history of former users.",
    "learn": "Disabling a user prevents a new sign-in while keeping the record. Group memberships grant separate privileges and must be reviewed as well. Check an authorized administrator still has access.",
    "guide": [
      "Open each account from the directory. Review its role, status and group memberships against the access ticket.",
      "Apply changes in Properties. A regular user should not have administrator or remote access. Preserve the approved support account.",
      "Test sign-ins and compare effective access with the ticket."
    ],
    "start": {
      "user": 0,
      "u0": 1,
      "u1": 7,
      "u2": 5,
      "u3": 0,
      "tested": 0
    }
  },
  {
    "slug": "cloud",
    "title": "Review cloud storage",
    "tool": "Cloud permissions",
    "time": "7 min",
    "d": "Cloud architecture",
    "brief": "The scholarship archive has an overly broad policy. Restore application access without granting public access, and preserve recovery and audit records. Validate effective permissions.",
    "learn": "Blocking public access is one layer of defense. Overbroad grants still need removal. Separating read, write and recovery duties reduces exposure and makes access reviews easier.",
    "guide": [
      "Under Resource controls, block public access, enable object versioning and record access events.",
      "Edit the grant matrix so each principal has only the operations it needs. Remove dormant public grants too.",
      "Run the access simulation and check that permitted work succeeds and forbidden actions fail."
    ],
    "start": {
      "publicBlock": 0,
      "versioning": 0,
      "audit": 0,
      "r0": 1,
      "r1": 7,
      "r2": 0,
      "r3": 7,
      "tested": 0
    }
  },
  {
    "slug": "mobile",
    "title": "Harden the mobile fleet",
    "tool": "Device management",
    "time": "7 min",
    "d": "Endpoint security",
    "brief": "Roll out the field team’s new mobile baseline. Only institution-owned field tablets are in scope. Protect a missing tablet and preserve the employee-owned device’s existing settings.",
    "learn": "A policy draft does not protect a device until it is assigned and synchronized. A lost device can be denied service access even if its remote lock command is still waiting for contact.",
    "guide": [
      "Edit the draft. Require storage encryption, a passcode, the specified lock interval and a block on compromised devices.",
      "Assign the policy to Field tablets and publish it. Sync the two connected field devices. Do not replace a personal profile.",
      "Select the missing device in the fleet. Revoke its campus session and queue a lock without erasing personal data."
    ],
    "start": {
      "encrypt": 0,
      "pin": 0,
      "integrity": 0,
      "delay": 3,
      "target": 0,
      "published": -1,
      "device": 0,
      "sync0": -1,
      "sync1": -1,
      "sync2": -1,
      "revoked": 0,
      "locked": 0
    }
  },
  {
    "slug": "records",
    "title": "Protect student records",
    "tool": "Data governance",
    "time": "7 min",
    "d": "Risk and compliance",
    "brief": "An analyst needs a limited report about support tickets. Apply the campus data handling rules, preserve a record under review, and stage a minimal report for the approved audience.",
    "learn": "A retention rule needs a documented exception for records under hold. A report can still support its intended purpose after direct identifiers and unnecessary free text are removed.",
    "guide": [
      "Use the retention schedule to decide which records to retain, preserve under hold or queue for disposal. No actual deletion occurs.",
      "Build a report using only the fields needed for the trend study. Inspect the preview for identifying details.",
      "Choose the approved audience and expiry. Stage a protected export and inspect its summary."
    ],
    "start": {
      "a0": 0,
      "a1": 0,
      "a2": 0,
      "a3": 0,
      "columns": 31,
      "recipient": 0,
      "expiry": 2,
      "protect": 0,
      "staged": 0
    }
  }
];

export const labData = {
  "services": [
    "Library",
    "Registration",
    "Student mail"
  ],
  "minutes": [
    "09:10",
    "09:11",
    "09:12",
    "09:13",
    "09:14",
    "09:15"
  ],
  "traffic": [
    [
      [
        96,
        95,
        4
      ],
      [
        142,
        139,
        6
      ],
      [
        485,
        471,
        14
      ],
      [
        920,
        905,
        22
      ],
      [
        690,
        681,
        12
      ],
      [
        251,
        247,
        7
      ]
    ],
    [
      [
        122,
        118,
        5
      ],
      [
        151,
        148,
        9
      ],
      [
        640,
        162,
        49
      ],
      [
        1830,
        94,
        99
      ],
      [
        900,
        127,
        71
      ],
      [
        150,
        146,
        10
      ]
    ],
    [
      [
        82,
        81,
        3
      ],
      [
        74,
        72,
        5
      ],
      [
        168,
        162,
        12
      ],
      [
        123,
        122,
        4
      ],
      [
        112,
        110,
        5
      ],
      [
        86,
        85,
        4
      ]
    ]
  ],
  "diag": [
    "Normal enrollment peak",
    "Suspected SYN flood",
    "Certificate expiry"
  ],
  "teams": [
    "Campus network response",
    "Certificate desk",
    "Student accounts"
  ],
  "names": [
    "enroll",
    "library",
    "staff"
  ],
  "protocols": [
    "TLS 1.0",
    "TLS 1.1",
    "TLS 1.2",
    "TLS 1.3"
  ],
  "certs": [
    [
      "enroll",
      "Expired"
    ],
    [
      "enroll",
      "Valid"
    ],
    [
      "library",
      "Valid"
    ],
    [
      "archive",
      "Valid"
    ],
    [
      "staff",
      "Valid"
    ]
  ],
  "hosts": [
    "Gateway",
    "Portal",
    "Records"
  ],
  "zones": [
    "Internet",
    "Screened subnet",
    "Application",
    "Data"
  ],
  "ports": [
    "HTTPS · 443",
    "App TLS · 8443",
    "SQL · 5432",
    "Any service"
  ],
  "users": [
    [
      "Guest",
      "Built-in guest access"
    ],
    [
      "Lena",
      "Circulation clerk"
    ],
    [
      "Evan",
      "Former contractor"
    ],
    [
      "Mina",
      "On-site support administrator"
    ]
  ],
  "roles": [
    "Local sign-in",
    "Administrator",
    "Remote desktop"
  ],
  "principals": [
    "Everyone",
    "Intake app",
    "Reviewer",
    "Backup worker"
  ],
  "rights": [
    "Read",
    "Write",
    "Delete"
  ],
  "phones": [
    [
      "FIELD-01",
      "Field tablet",
      "Online"
    ],
    [
      "FIELD-02",
      "Field tablet",
      "Online"
    ],
    [
      "BYOD-09",
      "Personal",
      "Online"
    ],
    [
      "FIELD-03",
      "Field tablet",
      "Missing"
    ]
  ],
  "delays": [
    1,
    3,
    5,
    15
  ],
  "targets": [
    "Unassigned",
    "Field tablets",
    "All devices"
  ],
  "records": [
    [
      "P-140",
      "6 months",
      "No"
    ],
    [
      "P-211",
      "29 months",
      "No"
    ],
    [
      "P-242",
      "35 months",
      "Yes"
    ],
    [
      "P-279",
      "23 months",
      "No"
    ]
  ],
  "disposition": [
    "Unassigned",
    "Retain",
    "Hold",
    "Queue disposal"
  ],
  "fields": [
    "Month",
    "Category",
    "Campus ID",
    "Contact",
    "Free text"
  ],
  "sample": [
    [
      "Oct",
      "Printing",
      "ST-108",
      "lee@example.invalid",
      "Library desk"
    ],
    [
      "Nov",
      "Wireless",
      "ST-210",
      "ava@example.invalid",
      "Science hall"
    ]
  ],
  "audience": [
    "Public link",
    "Analytics team",
    "All employees"
  ],
  "expiry": [
    "24 hours",
    "7 days",
    "30 days"
  ]
};

export const requiredPaths = [
  4,
  25,
  46
];

export function flowsAllowed(s,from,to,service) {
  const route = from*16 + to*4;
  return Boolean(s.allowAll || s.rules.includes(route+3) || s.rules.includes(route+service));
}

export function serviceChecks(s,i) {
  const cert=labData.certs[s['c'+i]];
  return [s['p'+i]===[12,12,8][i], cert[0]===labData.names[i] && cert[1]==='Valid'];
}

export function profileId(s) {
  return 32*s.target+8*s.delay+4*s.integrity+2*s.pin+s.encrypt;
}

export function labTests(n,s) {
  const tests=[];
  const test=(ok,title,feedback)=>tests.push({ok:Boolean(ok),title,feedback});
  switch(n) {
    case 0: {
      test(s.hand===9,'Handshake evidence','Find the service and minute with the largest gap between requests and completed handshakes. Pin that summary.');
      test(s.queue===9,'Pending queue evidence','Pin the queue record from the same minute as the largest handshake gap. A full queue can explain the service disruption.');
      test(s.diagnosis===1,'Incident classification','An increase in traffic alone is not conclusive. Look at the fraction of handshakes that finish.');
      test(s.team===0,'Response team','Escalate suspected network availability events to the team that manages campus traffic.');
      break;
    }
    case 1: {
      for(const [i,host] of labData.names.entries()) {
        const [protocol,cert]=serviceChecks(s,i);
        test(protocol,host+' protocols',i===2?'The staff service permits only TLS 1.3.':'Keep both supported versions for this service and remove obsolete versions.');
        test(cert,host+' certificate','Check both the hostname and the validity of the assigned certificate.');
      }
      test(s.report===2,'Current verification','Run the baseline check again after your most recent edit.');
      break;
    }
    case 2: {
      for (const [i,name] of labData.hosts.entries()) test(s['z'+i]===i+1,name+' placement','Place '+name+' in the '+labData.zones[i+1]+' zone.');
      test(!s.allowAll,'Default deny','Use deny as the fallback so that only approved paths can pass.');
      test(requiredPaths.every(id=>s.rules.includes(id)),'Approved traffic','Each approved flow needs an exact source, destination and service. Check the path tests.');
      test(s.rules.every(id=>requiredPaths.includes(id)),'No excess access','Remove broad or unnecessary rules. Review all allows, including any legacy rule.');
      test(s.tested,'Verified paths','Test traffic paths after the latest change.');
      break;
    }
    case 3: {
      test(s.u0===0,'Guest restricted','Disable Guest and clear any extra groups.');
      test(s.u1===1,'Clerk rights','Lena needs a standard local sign-in. Remove elevated and remote groups.');
      test(s.u2===0,'Contractor offboarded','Disable Evan and remove all remaining group memberships.');
      test(s.u3===3,'Administrator retained','Mina needs local sign-in and administrator membership only.');
      test(s.tested,'Access tested','Run sign-in tests after applying the changes.');
      break;
    }
    case 4: {
      test(s.publicBlock && s.r0===0,'No public access','Enable the public access block and remove every Everyone grant.');
      test(s.r1===2,'Intake role','The intake service only writes new submissions.');
      test(s.r2===1,'Reviewer role','Reviewers need to read the applications without modifying them.');
      test(s.r3===1,'Backup role','The backup worker only reads from this source. Its destination is managed separately.');
      test(s.versioning && s.audit,'Recovery and auditing','Keep previous object versions and log access events.');
      test(s.tested,'Permissions tested','Run the access simulation with the new policy.');
      break;
    }
    case 5: {
      const good=s.encrypt && s.pin && s.integrity && s.delay===2 && s.target===1;
      test(s.encrypt && s.pin && s.integrity,'Security requirements','Look for all three mandatory controls in the ticket.');
      test(s.delay===2 && s.target===1,'Lock interval and scope','The change request specifies five minutes and Field tablets only.');
      test(good && s.published===profileId(s),'Policy published','Publish the corrected draft before synchronizing devices.');
      test(s.sync0===55 && s.sync1===55,'Managed tablets synchronized','Sync each online field tablet with the approved published profile.');
      test(s.sync2===-1,'Personal profile preserved','Restore the original personal profile on BYOD-09.');
      test(s.revoked && s.locked,'Lost device protected','Revoke the missing tablet’s campus session and queue a remote lock. It is offline, so the lock remains pending.');
      break;
    }
    case 6: {
      test(s.a0===1 && s.a3===1,'In-policy records retained','Keep records younger than 24 months.');
      test(s.a1===3,'Expired record queued','Queue the expired, unheld record for controlled disposal.');
      test(s.a2===2,'Hold respected','Place the held record on hold regardless of its age.');
      test(s.columns===3,'Minimum necessary fields','The analysts need only month and category. Remove identifiers, contact information and free text.');
      test(s.recipient===1 && s.expiry===1 && s.protect,'Controlled delivery','Restrict access to Analytics, set the required seven-day expiry and encrypt the report.');
      test(s.staged,'Report staged','Stage the current report again after any policy or field changes.');
      break;
    }
  }
  return tests;
}

export function validLab(n,s) {
  const base=labSpecs[n]?.start;
  if(!base || !s || typeof s!=='object' || Object.keys(s).length!==Object.keys(base).length) return false;
  const limits={service:2,minute:5,hand:17,queue:17,diagnosis:2,team:2,server:2,p0:15,p1:15,p2:15,c0:4,c1:4,c2:4,report:2,host:2,z0:3,z1:3,z2:3,from:3,to:3,port:3,user:3,u0:7,u1:7,u2:7,u3:7,r0:7,r1:7,r2:7,r3:7,delay:3,target:2,published:95,device:3,sync0:95,sync1:95,sync2:95,a0:3,a1:3,a2:3,a3:3,columns:31,recipient:2,expiry:2};
  return Object.keys(base).every(k=>{
    const v=s[k];
    if(k==='rules')return Array.isArray(v)&&v.length<=64&&new Set(v).size===v.length&&v.every(x=>Number.isInteger(x)&&x>=0&&x<64);
    return Number.isInteger(v)&&v>=Math.min(0,base[k])&&v<=(limits[k]??1);
  });
}
