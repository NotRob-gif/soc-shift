// Question IDs and option indexes are persisted in saved attempts.
// The first option is the key. Each explanation follows its option when shuffled.
export const practiceForm = [
  {
    "id": 232,
    "obj": "5.1",
    "title": "Governance Review — Coastal Transit",
    "role": "Governance analyst",
    "prompt": "Prepare the fare services division for an audit. Review its records, route decisions and resolve an exception before launch.",
    "why": "Separate who writes the rule, who implements it and who verifies it. An exception needs a defined scope, an approver and an end date.",
    "steps": [
      {
        "name": "Classify the records",
        "panel": "Controlled documents",
        "instruction": "Choose the document type that best fits each excerpt. You may reuse categories.",
        "evidence": "",
        "size": 6
      },
      {
        "name": "Assign responsibility",
        "panel": "Approval queue",
        "instruction": "Route each item to the role with direct responsibility under the charter.",
        "evidence": "CHARTER  •  CT-08\nBusiness owners decide acceptable uses of data. Custodians operate storage. The risk committee approves exceptions. Internal audit independently tests controls. Privacy staff handle individual rights. Procurement owns contract changes.",
        "size": 6
      },
      {
        "name": "Match the evidence",
        "panel": "Audit workpapers",
        "instruction": "Match each audit request to the strongest available evidence. Use the artifact that directly answers the request.",
        "evidence": "A  Approved access policy, revision 4\nB  Export of active permissions at 09:00\nC  Signed quarterly access review\nD  Timestamped access removal events\nE  Dated training register",
        "size": 5
      },
      {
        "name": "Review exceptions",
        "panel": "Exception register",
        "instruction": "Decide whether each terminal may remain in service under the exception rule today.",
        "evidence": "AS OF 12 MAY\nAn exception is valid only with committee approval, a named owner, an active monitored gateway and an unexpired end date. Approval covers only the named terminal. All dates are in the same year.",
        "size": 5
      },
      {
        "name": "Close the finding",
        "panel": "Remediation review",
        "instruction": "Select the three items required to close the finding under the audit plan.",
        "evidence": "FINDING 17  •  Shared refund accounts\nClosure requires proof that shared access was removed at all 12 depots, transactions are attributable to individuals and an independent party retested the correction.",
        "size": 6,
        "take": 3
      }
    ],
    "tasks": [
      {
        "label": "The board requires each business unit to protect customer records throughout their life cycle.",
        "options": [
          "Policy",
          "Standard",
          "Procedure",
          "Guideline"
        ],
        "why": "The board sets a broad mandatory direction for every business unit."
      },
      {
        "label": "When a pass is lost, open a case, verify the rider, suspend the old pass and issue a new one.",
        "options": [
          "Procedure",
          "Policy",
          "Standard",
          "Guideline"
        ],
        "why": "An ordered set of actions tells staff how to complete the task."
      },
      {
        "label": "All unattended fare terminals must lock after no more than 90 seconds.",
        "options": [
          "Standard",
          "Policy",
          "Procedure",
          "Guideline"
        ],
        "why": "A measurable requirement gives inspectors a pass or fail criterion."
      },
      {
        "label": "Where practical, position ticket counters so passengers in line cannot read the agent display.",
        "options": [
          "Guideline",
          "Policy",
          "Standard",
          "Procedure"
        ],
        "why": "The qualifier allows the installer to use judgment."
      },
      {
        "label": "Every fare export must use the approved field list and UTF-8 encoding.",
        "options": [
          "Standard",
          "Policy",
          "Procedure",
          "Guideline"
        ],
        "why": "This is a specific technical requirement for implementation."
      },
      {
        "label": "To end a shift, close the batch, compare the totals and have a supervisor sign the receipt.",
        "options": [
          "Procedure",
          "Policy",
          "Standard",
          "Guideline"
        ],
        "why": "The text prescribes a sequence with a final sign-off."
      },
      {
        "label": "Apply the approved retention period to the archive.",
        "options": [
          "Custodian",
          "Business owner",
          "Risk committee",
          "Internal audit",
          "Privacy office",
          "Procurement"
        ],
        "why": "The custodian implements the storage configuration."
      },
      {
        "label": "Coordinate a verified request for a copy of a rider’s personal information.",
        "options": [
          "Privacy office",
          "Business owner",
          "Custodian",
          "Risk committee",
          "Internal audit",
          "Procurement"
        ],
        "why": "The charter assigns individual rights to privacy staff."
      },
      {
        "label": "Decide whether ridership data may be used for a new research project.",
        "options": [
          "Business owner",
          "Custodian",
          "Risk committee",
          "Internal audit",
          "Privacy office",
          "Procurement"
        ],
        "why": "The owner authorizes new uses."
      },
      {
        "label": "Negotiate an amendment requiring notice of subcontractor changes.",
        "options": [
          "Procurement",
          "Business owner",
          "Custodian",
          "Risk committee",
          "Internal audit",
          "Privacy office"
        ],
        "why": "Procurement changes the binding terms."
      },
      {
        "label": "Provide independent assurance that deletions occurred as scheduled.",
        "options": [
          "Internal audit",
          "Business owner",
          "Custodian",
          "Risk committee",
          "Privacy office",
          "Procurement"
        ],
        "why": "Independent testing belongs to audit."
      },
      {
        "label": "Authorize a 30-day departure from the retention requirement.",
        "options": [
          "Risk committee",
          "Business owner",
          "Custodian",
          "Internal audit",
          "Privacy office",
          "Procurement"
        ],
        "why": "A departure from policy requires exception authority."
      },
      {
        "label": "Did department leads complete their last quarterly review?",
        "options": [
          "C · Review record",
          "A · Policy",
          "B · Permissions export",
          "D · Removal log",
          "E · Training register"
        ],
        "why": "A signed review documents performance of the control."
      },
      {
        "label": "Who could issue refunds at the time of the snapshot?",
        "options": [
          "B · Permissions export",
          "A · Policy",
          "C · Review record",
          "D · Removal log",
          "E · Training register"
        ],
        "why": "Active permissions show actual entitlement at that instant."
      },
      {
        "label": "At what time was a former agent’s refund access removed?",
        "options": [
          "D · Removal log",
          "A · Policy",
          "B · Permissions export",
          "C · Review record",
          "E · Training register"
        ],
        "why": "A timestamped removal event establishes when revocation occurred."
      },
      {
        "label": "Where is the quarterly review requirement authorized?",
        "options": [
          "A · Policy",
          "B · Permissions export",
          "C · Review record",
          "D · Removal log",
          "E · Training register"
        ],
        "why": "The approved policy establishes the obligation."
      },
      {
        "label": "Which agents completed the mandatory refund training in April?",
        "options": [
          "E · Training register",
          "A · Policy",
          "B · Permissions export",
          "C · Review record",
          "D · Removal log"
        ],
        "why": "A dated training register identifies the employees who completed training."
      },
      {
        "label": "K-14 · Approved through 30 May · Owner Lee · Gateway monitoring offline",
        "options": [
          "Hold",
          "Permit"
        ],
        "why": "The compensating control must be active."
      },
      {
        "label": "K-20 · Approved through 18 May · Owner Diaz · Monitoring active",
        "options": [
          "Permit",
          "Hold"
        ],
        "why": "The scope, date, owner and gateway meet the rule."
      },
      {
        "label": "K-31 · Approved through 10 May · Owner Kim · Monitoring active",
        "options": [
          "Hold",
          "Permit"
        ],
        "why": "The approval has expired."
      },
      {
        "label": "K-22 · Only K-20 appears on the signed approval · Owner Diaz · Monitoring active",
        "options": [
          "Hold",
          "Permit"
        ],
        "why": "The approval does not extend to another terminal."
      },
      {
        "label": "K-09 · Approved through 1 June · Owner Chen · Monitoring active",
        "options": [
          "Permit",
          "Hold"
        ],
        "why": "The authorization is in force and the safeguard is operating."
      },
      {
        "label": "A reconciled account export showing zero enabled shared accounts at all 12 depots",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "This covers removal across the entire population."
      },
      {
        "label": "A signed work order authorizing the rollout",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "Authorization alone does not show implementation."
      },
      {
        "label": "Sample refund events that map each action to a unique agent ID",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "Transaction records test attribution."
      },
      {
        "label": "A statement from the deployment lead that the change worked",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The implementer cannot supply independent verification."
      },
      {
        "label": "A purchase order for additional identity licenses",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "A purchase says nothing about whether accounts were retired."
      },
      {
        "label": "A signed internal audit retest covering all required controls",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "The auditor supplies the independent check."
      }
    ]
  },
  {
    "id": 233,
    "obj": "2.5",
    "title": "Incident Triage — Community Health Network",
    "role": "Security analyst",
    "prompt": "Investigate an unusual records export. Correlate the sign-in, gateway and application logs without interrupting clinical operations.",
    "why": "Correlate the same identity and session across systems. Distinguish a recorded transfer from assumptions about the endpoint or the person behind it.",
    "steps": [
      {
        "name": "Assess the reports",
        "panel": "Service desk intake",
        "instruction": "Classify each report by the most specific technique it describes.",
        "evidence": "NORTH CLINIC  •  08:00–08:30\nThe real help desk never requests a one-time code. Vendor support uses tickets and does not call staff directly.",
        "size": 4
      },
      {
        "name": "Align the timeline",
        "panel": "Identity provider",
        "instruction": "Select the best interpretation of each record. The application clock runs four minutes fast.",
        "evidence": "IDENTITY  •  UTC\n08:11  clerk7  phone approval denied\n08:12  clerk7  phone approval denied\n08:13  clerk7  approved  session F6\n08:14  clerk7  help desk call logged\n\nAPPLICATION  •  local clock\n08:19  session F6  export requested\n08:20  session F6  export completed",
        "size": 3
      },
      {
        "name": "Trace the transfer",
        "panel": "Gateway correlation",
        "instruction": "Classify each statement using only the evidence below.",
        "evidence": "08:16  F6  received export  46 MB\n08:17  F6  POST  files.example  45.8 MB  HTTP 201\n08:18  G2  GET   files.example   0.1 MB  HTTP 200\n\nNo content capture is available. The destination is an unapproved storage service.",
        "size": 3
      },
      {
        "name": "Contain the incident",
        "panel": "Response actions",
        "instruction": "Select three immediate actions within the response authority.",
        "evidence": "The clerk denies initiating the export. A backup clerk is available. Preserve evidence, stop the active access and prevent new sessions for the affected identity. Other staff must stay online.",
        "size": 5,
        "take": 3
      },
      {
        "name": "Validate recovery",
        "panel": "Reopening criteria",
        "instruction": "Decide whether each result passes the stated recovery test.",
        "evidence": "Required before return to service\n• Old session F6 must fail.\n• Clerk can use a newly bound security key.\n• Records export requires supervisor approval.\n• Every export attempt reaches monitoring.",
        "size": 4
      }
    ],
    "tasks": [
      {
        "label": "A text message directs a nurse to renew her mailbox through a shortened link.",
        "options": [
          "Smishing",
          "Vishing",
          "QR phishing",
          "Business email compromise"
        ],
        "why": "The fraudulent request arrived by SMS."
      },
      {
        "label": "A caller claiming to be support asks a clerk to read back a login code.",
        "options": [
          "Vishing",
          "Smishing",
          "QR phishing",
          "Business email compromise"
        ],
        "why": "The caller uses a voice conversation to obtain the code."
      },
      {
        "label": "A compromised billing mailbox sends a genuine invoice thread with new payment instructions.",
        "options": [
          "Business email compromise",
          "Vishing",
          "Smishing",
          "QR phishing"
        ],
        "why": "An actual business mailbox was used to redirect payment."
      },
      {
        "label": "A sticker over a parking meter code leads to a fake employee sign-in page.",
        "options": [
          "QR phishing",
          "Vishing",
          "Smishing",
          "Business email compromise"
        ],
        "why": "The substituted QR code delivers the fraudulent destination."
      },
      {
        "label": "Which behavior is most consistent with the repeated challenges?",
        "options": [
          "MFA fatigue",
          "Password spraying",
          "Impossible travel",
          "Session expiration"
        ],
        "why": "Repeated prompts followed by acceptance suggest approval fatigue on a single account."
      },
      {
        "label": "When was the export requested in UTC?",
        "options": [
          "08:15",
          "08:19",
          "08:23",
          "08:16"
        ],
        "why": "Subtract the four-minute lead from the application time."
      },
      {
        "label": "Which field most reliably joins the successful sign-in to the export?",
        "options": [
          "Session F6",
          "Minute of the event",
          "Calling department",
          "Action type"
        ],
        "why": "The same session identifier appears in both records."
      },
      {
        "label": "The remote service accepted an upload from F6.",
        "options": [
          "Supported",
          "Unproven"
        ],
        "why": "The successful POST and outbound volume support an upload."
      },
      {
        "label": "The uploaded bytes were an exact copy of the export.",
        "options": [
          "Unproven",
          "Supported"
        ],
        "why": "Timing and volume suggest a link but cannot establish content identity."
      },
      {
        "label": "Session G2 also uploaded a large export.",
        "options": [
          "Unproven",
          "Supported"
        ],
        "why": "The G2 record shows only a small retrieval."
      },
      {
        "label": "Block every clinic account at the gateway",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The response must preserve access for unaffected staff."
      },
      {
        "label": "Revoke active sessions for clerk7",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "This targets tokens already issued."
      },
      {
        "label": "Temporarily suspend sign-in for clerk7",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "This prevents fresh sessions while identity recovery proceeds."
      },
      {
        "label": "Reimage the shared terminal before collection",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "Reimaging can destroy evidence and the source device is not established."
      },
      {
        "label": "Export relevant logs to an access-controlled evidence store",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "Preserve the identity and transfer records before they rotate."
      },
      {
        "label": "Replay of F6 in the approved test returns 401 Unauthorized.",
        "options": [
          "Pass",
          "Fail"
        ],
        "why": "The old session no longer grants access."
      },
      {
        "label": "A new sign-in succeeds using only a password. The new key was never registered.",
        "options": [
          "Fail",
          "Pass"
        ],
        "why": "The required key has not been bound or tested."
      },
      {
        "label": "A clerk starts an export with no approval and receives a completed file.",
        "options": [
          "Fail",
          "Pass"
        ],
        "why": "The approval gate failed."
      },
      {
        "label": "Both the denied and approved test exports appear in the monitoring queue.",
        "options": [
          "Pass",
          "Fail"
        ],
        "why": "The test covers logging both outcomes."
      }
    ]
  },
  {
    "id": 234,
    "obj": "3.2",
    "title": "Cloud Architecture — Harbor Books",
    "role": "Cloud security engineer",
    "prompt": "Review an online checkout migration. Place services, correct network policy and validate recovery against the retailer’s requirements.",
    "why": "Trace each permitted flow from its actual source. A correct destination alone does not establish least privilege.",
    "steps": [
      {
        "name": "Place the services",
        "panel": "Deployment zones",
        "instruction": "Choose the most restrictive zone that meets each workload’s stated connectivity needs.",
        "evidence": "EDGE   Public HTTPS listener only\nAPP    Receives requests from edge only\nDATA   Accepts database traffic from app only\nOPS    Accessible only from the workforce gateway",
        "size": 4
      },
      {
        "name": "Build the traffic policy",
        "panel": "Stateful firewall",
        "instruction": "Allow only the required new connections. Return traffic is handled automatically.",
        "evidence": "APPROVED FLOWS\nInternet → edge  TCP 443\nEdge → app       TCP 8443\nApp → orders     TCP 5432\nOps → app        TCP 22\nEverything else must be denied.",
        "size": 5
      },
      {
        "name": "Diagnose the outage",
        "panel": "Traffic log and rule order",
        "instruction": "Identify the failed hop and the narrowest repair. Rules run in numeric order and stop at the first match.",
        "evidence": "10  ALLOW internet → edge 443\n20  DENY  any → app any\n30  ALLOW edge → app 8443\n40  DENY  any → any any\n\n14:01  edge TLS handshake OK\n14:01  edge → app 8443 DROP rule 20\n14:02  app → orders health check OK on separate data firewall",
        "size": 3
      },
      {
        "name": "Secure receipt storage",
        "panel": "Object store review",
        "instruction": "Choose the two changes that meet all storage requirements.",
        "evidence": "Receipts belong in a private bucket. An authenticated customer may download one receipt for five minutes. The web application runs under a workload identity. No permanent secret may be placed in a browser.",
        "size": 4,
        "take": 2
      },
      {
        "name": "Test failover",
        "panel": "Recovery exercise",
        "instruction": "Evaluate the drill against both business targets.",
        "evidence": "14:00  Service interruption\n13:54  Last recoverable transaction\n14:18  First successful checkout\n\nRPO  5 minutes    RTO  20 minutes",
        "size": 3
      }
    ],
    "tasks": [
      {
        "label": "Customer-facing reverse proxy that terminates HTTPS",
        "options": [
          "Edge",
          "App",
          "Data",
          "Ops"
        ],
        "why": "The public listener belongs at the edge."
      },
      {
        "label": "Order database accepting queries from the checkout service",
        "options": [
          "Data",
          "Edge",
          "App",
          "Ops"
        ],
        "why": "Only the data zone accepts this database flow."
      },
      {
        "label": "Administrative dashboard used by support engineers",
        "options": [
          "Ops",
          "Edge",
          "App",
          "Data"
        ],
        "why": "The workforce gateway is the only permitted user entry."
      },
      {
        "label": "Private checkout service invoked by the reverse proxy",
        "options": [
          "App",
          "Edge",
          "Data",
          "Ops"
        ],
        "why": "This service accepts only an edge source."
      },
      {
        "label": "Internet → app on TCP 8443",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The app accepts that port only from the edge."
      },
      {
        "label": "App → orders on TCP 5432",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "This is the approved database connection."
      },
      {
        "label": "Orders → app to initiate a new TCP 5432 connection",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "A new reverse connection is distinct from stateful return traffic."
      },
      {
        "label": "Edge → app on TCP 8443",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The source and internal service port match."
      },
      {
        "label": "Edge → orders on TCP 5432",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The edge must go through the application layer."
      },
      {
        "label": "Where does the checkout request stop?",
        "options": [
          "Between edge and app",
          "Between app and orders",
          "Before reaching the public listener"
        ],
        "why": "The handshake succeeds and the next hop logs a drop."
      },
      {
        "label": "Which change restores only the approved path?",
        "options": [
          "Move rule 30 above rule 20",
          "Change rule 20 to allow",
          "Open 8443 on the public listener"
        ],
        "why": "Put the narrow exception before the blanket deny."
      },
      {
        "label": "Which test confirms that the repair did not expose the app directly?",
        "options": [
          "Internet to app 8443 must fail",
          "Edge to app 8443 must fail",
          "App to orders 5432 must fail"
        ],
        "why": "Test the prohibited path on the same destination port."
      },
      {
        "label": "Block public bucket access and grant the application read access to the receipt prefix",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "The workload can read the files without broad public permissions."
      },
      {
        "label": "Provide customers a read-only key for the entire bucket",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The grant is permanent and exceeds one receipt."
      },
      {
        "label": "Verify receipt ownership and issue a five-minute signed URL for that object",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "The signed reference limits both object scope and time."
      },
      {
        "label": "Allow anonymous reads but deny object listing",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "Anyone with an object path could still retrieve a receipt."
      },
      {
        "label": "Which recovery target was missed?",
        "options": [
          "RPO only",
          "RTO only",
          "Both targets",
          "Neither target"
        ],
        "why": "Six minutes of lost writes exceed five. Eighteen minutes of downtime meet the RTO."
      },
      {
        "label": "Which change most directly addresses the missed target?",
        "options": [
          "Reduce replication lag",
          "Prewarm application hosts",
          "Shorten DNS cache lifetimes"
        ],
        "why": "The recovery point depends on the age of recoverable data."
      },
      {
        "label": "Which evidence best verifies that the next drill protects recent orders?",
        "options": [
          "Compare committed order IDs with restored order IDs",
          "Record when the standby address responds",
          "Measure the time for a new customer login"
        ],
        "why": "Comparing transaction records measures the actual data gap."
      }
    ]
  },
  {
    "id": 235,
    "obj": "4.6",
    "title": "Device Operations — Ridge Field Services",
    "role": "Endpoint operations lead",
    "prompt": "Set the access rules for a mixed fleet. Test the automated response against device records and keep personal data outside company control.",
    "why": "A reliable playbook checks the device, its owner, signal quality and the effect of each action before enforcing policy.",
    "steps": [
      {
        "name": "Choose the enrollment model",
        "panel": "Fleet inventory",
        "instruction": "Match each fleet to its ownership and use model.",
        "evidence": "ASSET REGISTER  •  RF-12\nClassify by ownership and permitted use where both are known. Where the record gives only a purchasing method, classify that method.",
        "size": 4
      },
      {
        "name": "Apply access rules",
        "panel": "Compliance evaluator",
        "instruction": "Use the first matching rule. Select the result for each device.",
        "evidence": "1  Reported lost → Block\n2  Last check-in over 24 h ago → Verify\n3  Encryption off or OS below 16 → Repair only\n4  Otherwise → Permit\n\nRepair only gives access to remediation services.",
        "size": 4
      },
      {
        "name": "Limit the response",
        "panel": "Lost device queue",
        "instruction": "Choose the two actions permitted immediately for ticket 82.",
        "evidence": "Ticket 82  •  Missing personal phone\nWork profile enrolled. The technician remains employed and has a second compliant device. Policy permits immediate containment of work data on the missing phone. Personal data must remain intact.",
        "size": 4,
        "take": 2
      },
      {
        "name": "Repair the playbook",
        "panel": "Execution report",
        "instruction": "Select the safeguard that prevents each documented failure.",
        "evidence": "RUN 418  •  Duplicate webhook created two tickets\nRUN 419  •  Inventory timeout treated as confirmed loss\nRUN 420  •  Connector changed unrelated device groups\nRUN 421  •  A faulty rule blocked 2,100 phones at once",
        "size": 4
      },
      {
        "name": "Decide on release",
        "panel": "Pilot sign-off",
        "instruction": "Evaluate the pilot. Every release criterion is mandatory.",
        "evidence": "Required  •  No duplicate actions, no more than 2% false blocks, verified rollback\nObserved  •  150 eligible phones, 4 incorrectly blocked, no duplicate actions, rollback completed",
        "size": 3
      }
    ],
    "tasks": [
      {
        "label": "Shared bar code scanners are issued by the warehouse and locked to inventory tasks.",
        "options": [
          "COBO",
          "BYOD",
          "COPE",
          "CYOD"
        ],
        "why": "The scanners are company assets for business only."
      },
      {
        "label": "Inspectors enroll personal phones purchased independently of work.",
        "options": [
          "BYOD",
          "COPE",
          "COBO",
          "CYOD"
        ],
        "why": "The employee owns the phone."
      },
      {
        "label": "Dispatch assigns a company phone to each supervisor and allows personal apps.",
        "options": [
          "COPE",
          "BYOD",
          "COBO",
          "CYOD"
        ],
        "why": "The organization owns the device and permits personal use."
      },
      {
        "label": "A recruit selects one of four approved models from a restricted procurement catalog. Ownership is not recorded.",
        "options": [
          "CYOD",
          "BYOD",
          "COPE",
          "COBO"
        ],
        "why": "The restricted choice is the defining fact available here."
      },
      {
        "label": "F-08 · lost · 30 h · encrypted · OS 17",
        "options": [
          "Block",
          "Verify",
          "Repair only",
          "Permit"
        ],
        "why": "A reported loss overrides stale telemetry."
      },
      {
        "label": "F-11 · accounted for · 26 h · unencrypted · OS 15",
        "options": [
          "Verify",
          "Block",
          "Repair only",
          "Permit"
        ],
        "why": "The stale result needs verification before enforcement."
      },
      {
        "label": "F-24 · accounted for · 24 h · encrypted · OS 16",
        "options": [
          "Permit",
          "Block",
          "Verify",
          "Repair only"
        ],
        "why": "Exactly 24 hours is within the window and 16 meets the minimum."
      },
      {
        "label": "F-31 · accounted for · 4 h · encrypted · OS 15",
        "options": [
          "Repair only",
          "Block",
          "Verify",
          "Permit"
        ],
        "why": "The current OS report falls below the minimum."
      },
      {
        "label": "Issue a factory reset to the missing handset",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "A full reset would remove personal content."
      },
      {
        "label": "Revoke the missing phone’s work session and device credential",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "This stops company access from the lost device."
      },
      {
        "label": "Queue a selective wipe of its managed work profile",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "Only company data is in scope."
      },
      {
        "label": "Suspend the employee across all enterprise services",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The incident is isolated to one device and targeted controls exist."
      },
      {
        "label": "Run 418 · Duplicate delivery",
        "options": [
          "Idempotency key",
          "Manual verification queue",
          "Scoped service role",
          "Batch limit with automatic pause"
        ],
        "why": "A stable event key lets a second delivery reuse the original result."
      },
      {
        "label": "Run 419 · Inconclusive evidence",
        "options": [
          "Manual verification queue",
          "Idempotency key",
          "Scoped service role",
          "Batch limit with automatic pause"
        ],
        "why": "A timeout must be reviewed rather than interpreted as a positive loss signal."
      },
      {
        "label": "Run 420 · Excess permissions",
        "options": [
          "Scoped service role",
          "Idempotency key",
          "Manual verification queue",
          "Batch limit with automatic pause"
        ],
        "why": "Restrict the connector to the intended group and operations."
      },
      {
        "label": "Run 421 · Fleet-wide impact",
        "options": [
          "Batch limit with automatic pause",
          "Idempotency key",
          "Manual verification queue",
          "Scoped service role"
        ],
        "why": "A per-run limit contains mistakes while staff investigate."
      },
      {
        "label": "What is the false-block rate, rounded to one decimal place?",
        "options": [
          "2.7%",
          "1.5%",
          "3.8%",
          "0.7%"
        ],
        "why": "Four divided by 150 is about 2.67%."
      },
      {
        "label": "What is the maximum number of false blocks allowed in this pilot?",
        "options": [
          "3",
          "2",
          "4",
          "5"
        ],
        "why": "Two percent of 150 is three."
      },
      {
        "label": "Which deployment decision meets policy?",
        "options": [
          "Hold and retest after tuning",
          "Release because rollback works",
          "Release to all but the four phones"
        ],
        "why": "The false-block threshold failed. Excluding failures would distort the sample."
      }
    ]
  },
  {
    "id": 236,
    "obj": "1.3",
    "title": "Certificate Operations — Riverline Freight",
    "role": "PKI administrator",
    "prompt": "Restore a partner portal after certificate changes. Inspect the trust chain, protect signing keys and verify the replacement.",
    "why": "Validate identity, time, chain and revocation independently. A valid certificate also needs the right scope and a protected private key.",
    "steps": [
      {
        "name": "Inspect the endpoints",
        "panel": "TLS inventory",
        "instruction": "Identify the single fault in each connection. Assume all checks not listed pass.",
        "evidence": "TEST DATE  •  15 June 2026\nClients trust Root R and start without cached intermediates. They cannot download issuers. Each server should send its leaf and Intermediate M.\n\nThe host requested must match a subject alternative name (SAN).",
        "size": 4
      },
      {
        "name": "Select the key material",
        "panel": "Enrollment station",
        "instruction": "Match each operation to the item that belongs there.",
        "evidence": "The partner portal will use a new key pair. The issuing authority operates separately. Clients already trust its root.",
        "size": 4
      },
      {
        "name": "Respond to key exposure",
        "panel": "Incident ticket",
        "instruction": "Select three required actions. The portal can switch to a clean standby during response.",
        "evidence": "The active portal private key appeared in a publicly accessible build archive. The CA key and other services are unaffected. Preserve evidence, retire the exposed credential and restore trust.",
        "size": 5,
        "take": 3
      },
      {
        "name": "Check revocation",
        "panel": "Validation events",
        "instruction": "Apply the partner’s strict validation policy. Decide whether each connection may proceed.",
        "evidence": "Require a current, signed good status matching the presented serial. Reject stale, revoked, unknown or mismatched responses.\nEvaluation time 12:00 UTC. All signatures are valid.",
        "size": 4
      },
      {
        "name": "Protect future releases",
        "panel": "Control design",
        "instruction": "Select the most direct safeguard for each remaining requirement.",
        "evidence": "OPERATIONS BOARD\nThe company must keep keys nonexportable, catch renewal problems before customer impact and verify that each public node serves the new certificate.",
        "size": 3
      }
    ],
    "tasks": [
      {
        "label": "Requested pay.example · SAN api.example · valid all of 2026 · leaf + M",
        "options": [
          "Name mismatch",
          "Expired leaf",
          "Missing intermediate",
          "No fault"
        ],
        "why": "The requested host is absent from the SAN."
      },
      {
        "label": "Requested api.example · SAN api.example · valid all of 2026 · leaf only",
        "options": [
          "Missing intermediate",
          "Expired leaf",
          "Name mismatch",
          "No fault"
        ],
        "why": "Without M the client cannot build the path to R."
      },
      {
        "label": "Requested ops.example · SAN ops.example · expired 31 May 2026 · leaf + M",
        "options": [
          "Expired leaf",
          "Name mismatch",
          "Missing intermediate",
          "No fault"
        ],
        "why": "The evaluation date is after expiration."
      },
      {
        "label": "Requested hub.example · SAN hub.example · valid all of 2026 · leaf + M",
        "options": [
          "No fault",
          "Expired leaf",
          "Name mismatch",
          "Missing intermediate"
        ],
        "why": "The name, dates and supplied chain satisfy the stated checks."
      },
      {
        "label": "Send the new public key and requested names to the issuing authority.",
        "options": [
          "Certificate signing request",
          "Portal private key",
          "Issued leaf certificate",
          "Issuer private key"
        ],
        "why": "The request carries the public key and requested identity information."
      },
      {
        "label": "Prove that the portal controls its certified key during authentication.",
        "options": [
          "Portal private key",
          "Certificate signing request",
          "Issued leaf certificate",
          "Issuer private key"
        ],
        "why": "The server demonstrates possession with its own private key."
      },
      {
        "label": "Sign the portal certificate after identity validation.",
        "options": [
          "Issuer private key",
          "Portal private key",
          "Certificate signing request",
          "Issued leaf certificate"
        ],
        "why": "The issuing authority signs with its own protected key."
      },
      {
        "label": "Present the signed binding between the portal identity and its public key.",
        "options": [
          "Issued leaf certificate",
          "Portal private key",
          "Certificate signing request",
          "Issuer private key"
        ],
        "why": "The leaf certificate binds the portal name to the public key."
      },
      {
        "label": "Restrict the archive and preserve access records",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "Contain the exposure while retaining evidence."
      },
      {
        "label": "Renew the certificate using the existing key pair",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The exposed private key would remain usable."
      },
      {
        "label": "Revoke the affected leaf certificate with the issuer",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "Revocation identifies the compromised credential to checking clients."
      },
      {
        "label": "Remove Root R from every trusted client",
        "options": [
          "Leave clear",
          "Select"
        ],
        "why": "The issuer is unaffected. Removing the root disrupts unrelated chains."
      },
      {
        "label": "Generate a fresh protected key pair and deploy a newly issued certificate",
        "options": [
          "Select",
          "Leave clear"
        ],
        "why": "A new pair removes reliance on the exposed private key."
      },
      {
        "label": "Leaf 48 · status good for 47 · valid to 12:30",
        "options": [
          "Reject",
          "Allow"
        ],
        "why": "The serial number differs."
      },
      {
        "label": "Leaf 51 · status good for 51 · valid 11:50–12:15",
        "options": [
          "Allow",
          "Reject"
        ],
        "why": "The status covers this serial and is current."
      },
      {
        "label": "Leaf 52 · status good for 52 · valid to 11:59",
        "options": [
          "Reject",
          "Allow"
        ],
        "why": "The response expired before evaluation."
      },
      {
        "label": "Leaf 54 · status unknown for 54 · valid to 12:30",
        "options": [
          "Reject",
          "Allow"
        ],
        "why": "The policy requires an explicit good status."
      },
      {
        "label": "Keep private key operations inside dedicated tamper-resistant hardware.",
        "options": [
          "Hardware security module",
          "Encrypted archive",
          "Certificate transparency log"
        ],
        "why": "An HSM can perform signing operations without exporting private keys."
      },
      {
        "label": "Catch an automated renewal job that reports success but fails to install the renewed certificate.",
        "options": [
          "Monitor the served expiry date",
          "Check the job exit code",
          "Count certificates in the inventory"
        ],
        "why": "A handshake measures the live service rather than the renewal job."
      },
      {
        "label": "Prove the replacement reached every node behind a load balancer.",
        "options": [
          "Check each backend with the portal name and expected serial",
          "Inspect a single cached browser session",
          "Verify the new request at the issuer"
        ],
        "why": "Test every serving endpoint with the expected host name and serial number."
      }
    ]
  },
  {
    "id": 237,
    "obj": "4.1",
    "context": "A workstation baseline disables unnecessary services. After an update the same service returns on 40 machines. A local administrator can temporarily fix one machine, but the issue recurs after every update.",
    "prompt": "Which change provides the most durable enforcement?",
    "pick": 1,
    "choices": [
      "Enforce the service baseline centrally",
      "Record the service in the approved software inventory",
      "Create a one-time removal ticket for each affected machine",
      "Increase the frequency of vulnerability reports"
    ],
    "reasons": [
      "Automated configuration enforcement corrects recurring drift across the fleet.",
      "Inventory documents a state without enforcing it.",
      "One-time work does not address the next update.",
      "Additional reports detect issues without correcting configuration."
    ]
  },
  {
    "id": 238,
    "obj": "1.3",
    "context": "Two hospitals need to send a large image archive over an untrusted link. Only the receiving hospital should be able to recover the data. The sender has verified the recipient’s public key.",
    "prompt": "Which design best combines efficient bulk protection and recipient-specific delivery?",
    "pick": 1,
    "choices": [
      "Use a fresh symmetric key wrapped with the recipient’s public key",
      "Sign the archive digest and include the sender’s certificate",
      "Encrypt the archive with a shared team key and attach its digest",
      "Wrap the data key with the sender’s public key and send it with the archive"
    ],
    "reasons": [
      "Symmetric encryption handles the payload and the recipient’s private key unlocks the data key.",
      "A signature supports authenticity but leaves the archive readable.",
      "All team key holders could read the records.",
      "Only the sender’s corresponding private key could unwrap that key."
    ]
  },
  {
    "id": 239,
    "obj": "5.6",
    "context": "A security team wants to know whether employees now report suspicious messages sooner. Two comparable simulations were sent to the same departments with equal delivery rates.",
    "prompt": "Which metric most directly answers the question?",
    "pick": 1,
    "choices": [
      "Median elapsed time from delivery to a valid report",
      "Percentage of staff completing annual awareness training",
      "Number of employees clicking the simulated link",
      "Total number of submissions to the reporting mailbox"
    ],
    "reasons": [
      "This measures reporting speed on a comparable basis.",
      "Completion measures participation rather than reporting speed.",
      "Clicks measure interaction with the lure.",
      "Volume alone does not indicate how quickly valid reports arrived."
    ]
  },
  {
    "id": 240,
    "obj": "5.5",
    "context": "An auditor must determine whether all privileged access requests received independent approval before activation throughout the previous quarter. The written design has already been reviewed.",
    "prompt": "Which test provides the strongest operating evidence?",
    "pick": 1,
    "choices": [
      "Compare all activations to prior independent approvals for the quarter",
      "Inspect this quarter’s change to the access workflow diagram",
      "Interview the administrator who processes requests",
      "Observe one successful access request today"
    ],
    "reasons": [
      "The comparison tests completeness, independence and sequence across the period.",
      "The design cannot establish actual operation across the reviewed period.",
      "An interview alone cannot verify every activation.",
      "A current sample does not cover the requested historical population."
    ]
  },
  {
    "id": 241,
    "obj": "2.2",
    "context": "A group publicly announces a protest against a port expansion. It disrupts the public timetable, displays political demands and requests no payment. No evidence points to a government sponsor.",
    "prompt": "Which motivation is best supported by these facts?",
    "pick": 1,
    "choices": [
      "Ideological influence",
      "Financial extortion",
      "Industrial espionage",
      "Competitive advantage"
    ],
    "reasons": [
      "The public protest and stated policy demands support an ideological goal.",
      "There is no demand for money or other compensation.",
      "No proprietary information was sought or collected.",
      "Nothing connects the event to a competing operator."
    ]
  },
  {
    "id": 242,
    "obj": "2.6",
    "context": "A support assistant retrieves confidential tickets belonging to another customer. The search service uses a single account that can read every tenant’s records. The assistant is already instructed to respect privacy.",
    "prompt": "Which change best addresses the underlying exposure?",
    "pick": 1,
    "choices": [
      "Apply user access filters at retrieval",
      "Require citations for every answer",
      "Reduce randomness in generated text",
      "Filter personal names from the final reply"
    ],
    "reasons": [
      "Unauthorized records never enter the model context when access is checked at the source.",
      "A citation could still expose another tenant’s record.",
      "Response variability does not control which records can be read.",
      "Other confidential details would remain accessible to the model."
    ]
  },
  {
    "id": 243,
    "obj": "5.5",
    "context": "A customer needs an independent report addressing the design and operating effectiveness of a service provider’s security controls across the previous 12 months. The provider offers several deliverables covering the same system.",
    "prompt": "Which deliverable best meets the request?",
    "pick": 1,
    "choices": [
      "A SOC 2 Type II report for the period",
      "A SOC 2 Type I report dated at year-end",
      "A management self-assessment for all four quarters",
      "An external network test report from the final week"
    ],
    "reasons": [
      "Type II addresses operating effectiveness over a specified interval.",
      "Type I addresses design at a point in time.",
      "The reporting period fits but the requested independence is missing.",
      "A limited test is narrower than a year of operating assurance."
    ]
  },
  {
    "id": 244,
    "obj": "3.1",
    "context": "An engineering team wants identical environments created from version-controlled definitions. Its primary concern is that a single overly permissive definition could affect hundreds of resources before anyone notices.",
    "prompt": "Which control best prevents that problem at the earliest stage?",
    "pick": 1,
    "choices": [
      "Block noncompliant plans in the deployment pipeline",
      "Compare production resources to the template each night",
      "Store previous template versions for recovery",
      "Alert when the first production resource becomes public"
    ],
    "reasons": [
      "Policy checks can prevent the unsafe definition from being applied at scale.",
      "A compliant match to a flawed template would still be unsafe.",
      "Version history helps reverse a deployment after it happens.",
      "Exposure has already started by the time this fires."
    ]
  },
  {
    "id": 245,
    "obj": "4.8",
    "context": "A workstation clock is exactly seven minutes fast. The identity provider and proxy use accurate UTC. All timestamps below are from the same date.",
    "record": "Identity provider   14:10   session issued\nWorkstation         14:19   report opened\nProxy               14:14   upload started\nProxy               14:16   upload finished",
    "prompt": "Which event occurred immediately before the upload began?",
    "pick": 1,
    "choices": [
      "The report opened at 14:12 UTC",
      "The session was issued at 14:10 UTC",
      "The report opened at 14:19 UTC",
      "The report opened at 14:26 UTC"
    ],
    "reasons": [
      "Subtracting seven minutes places the opening between session issuance and upload.",
      "The report opening falls between this event and the upload.",
      "That is the uncorrected workstation timestamp.",
      "Adding seven minutes moves an already fast clock farther from UTC."
    ]
  },
  {
    "id": 246,
    "obj": "3.2",
    "context": "A university supports managed laptops and laboratory equipment on the same wired switches. Laptops have device certificates for network authentication. Unknown devices must reach only an enrollment service until approved.",
    "prompt": "Which configuration most directly implements this policy?",
    "pick": 1,
    "choices": [
      "802.1X with EAP-TLS and an enrollment VLAN",
      "A static MAC allowlist shared by every port",
      "DHCP reservations for all managed systems",
      "An always-on VPN after normal network admission"
    ],
    "reasons": [
      "The switch can place authenticated devices and unknown clients into different access policies.",
      "An address list neither validates the certificate nor implements the enrollment path by itself.",
      "Address assignment alone does not enforce port access.",
      "The device gets network access before the proposed admission check."
    ]
  },
  {
    "id": 247,
    "obj": "2.3",
    "context": "A department adopts an unapproved file-sharing service. Staff grant it access to their work documents using corporate sign-in. No malware is present and the provider operates as advertised.",
    "prompt": "What is the primary source of the new exposure?",
    "pick": 1,
    "choices": [
      "Shadow IT",
      "A compromised identity provider",
      "A malicious supplier update",
      "A rogue wireless access point"
    ],
    "reasons": [
      "The service processes organizational data outside approved review and oversight.",
      "The identity system performed its normal function.",
      "There is no altered software or evidence of supplier compromise.",
      "The risk arises from the application grant, independent of the local network."
    ]
  },
  {
    "id": 248,
    "obj": "2.1",
    "context": "An analyst must sort known vulnerabilities by the estimated probability of exploitation in the wild over the next 30 days. Business impact will be evaluated separately.",
    "prompt": "Which source directly supplies that estimate?",
    "pick": 1,
    "choices": [
      "EPSS",
      "CVSS base metrics",
      "An exploited vulnerabilities catalog",
      "A business impact analysis"
    ],
    "reasons": [
      "The Exploit Prediction Scoring System estimates near-term exploitation probability.",
      "Base metrics describe technical severity, not a 30-day forecast.",
      "A listing documents exploitation already observed.",
      "It estimates consequences for the organization rather than exploitation probability."
    ]
  },
  {
    "id": 249,
    "obj": "4.8",
    "context": "Two analysts produce matching digests for an evidence image, but the case file does not identify who held the source drive for six hours between seizure and imaging.",
    "prompt": "Which assurance is most directly undermined?",
    "pick": 1,
    "choices": [
      "Continuity of custody",
      "Bitwise consistency of the two image copies",
      "Availability of the image for analysis",
      "Confidentiality of the image in transit"
    ],
    "reasons": [
      "The unexplained possession interval breaks the documented history of the physical item.",
      "The matching digests support consistency of those copies.",
      "Both analysts were able to process the image.",
      "The gap concerns possession of the source drive, without direct evidence of a transmission."
    ]
  },
  {
    "id": 250,
    "obj": "4.2",
    "context": "A storage vendor will take back healthy self-encrypting drives for reuse. All data was encrypted before first use. The organization has verified that each disk uses a unique media key, that all copies can be securely destroyed and that the method is approved.",
    "prompt": "Which approach best meets the return and sanitization requirements?",
    "pick": 1,
    "choices": [
      "Perform and verify a cryptographic erase",
      "Delete all partitions and create a new volume",
      "Destroy the media using a shredder",
      "Remove the drives from the asset register"
    ],
    "reasons": [
      "Sanitizing every relevant key renders the encrypted data inaccessible while retaining the drive.",
      "Removing partition metadata does not sanitize stored data.",
      "Physical destruction prevents the requested reuse.",
      "An inventory update cannot sanitize a device."
    ]
  },
  {
    "id": 251,
    "obj": "1.1",
    "context": "A legacy payroll service cannot use the required second factor until its next release. The security office approves access through an MFA gateway and blocks every direct path for six months.",
    "prompt": "Which term best describes the gateway in relation to the unmet requirement?",
    "pick": 1,
    "choices": [
      "Compensating control",
      "Corrective control",
      "Directive control",
      "Deterrent control"
    ],
    "reasons": [
      "An approved substitute addresses the risk while native enforcement is unavailable.",
      "The gateway limits access before an incident. It does not repair damage.",
      "A directive establishes expected behavior. The gateway enforces access.",
      "The gateway actually blocks access instead of relying on discouragement."
    ]
  },
  {
    "id": 252,
    "obj": "2.3",
    "context": "Several design engineers visit the same small industry forum. Its operator confirms the site had its own login page altered to redirect visitors from a narrow group of engineering firms. None of the engineers received a message.",
    "prompt": "Which technique is most consistent with the delivery method?",
    "pick": 1,
    "choices": [
      "Watering hole",
      "Spear phishing",
      "Domain impersonation",
      "Malvertising"
    ],
    "reasons": [
      "The actors used a site already frequented by the intended audience.",
      "No targeted message initiated the visits.",
      "Visitors went to the genuine forum.",
      "The operator linked the redirects to site changes rather than an advertising placement."
    ]
  },
  {
    "id": 253,
    "obj": "3.2",
    "context": "Two application servers share a VLAN. Following an incident, the architect wants each workload to accept only designated peer services, including traffic that never reaches a router. Readdressing is out of scope.",
    "prompt": "Which design is the best fit?",
    "pick": 1,
    "choices": [
      "Distributed workload-level microsegmentation",
      "A stricter ACL on the default gateway",
      "Separate public IP addresses for each server",
      "A web application firewall on the public ingress"
    ],
    "reasons": [
      "Rules at the workload boundary can restrict traffic between peers on one segment.",
      "Direct local traffic can bypass the gateway.",
      "Public addressing does not govern private east-west flows.",
      "A public ingress filter cannot cover every internal service connection."
    ]
  },
  {
    "id": 254,
    "obj": "4.2",
    "context": "Accounting reports that 70 laptops left a warehouse, but endpoint management shows only 64 enrolled. Some shipments were reassigned between offices before delivery. The analyst must identify the six unmatched devices before deciding if any are missing.",
    "prompt": "Which action should the analyst take first to identify the unmatched laptops?",
    "pick": 1,
    "choices": [
      "Match serials across shipment, receipt and enrollment",
      "Subtract enrollment totals from each office’s purchase budget",
      "Disable the six least recently active computer accounts",
      "Replace missing enrollment records with the original order quantities"
    ],
    "reasons": [
      "A stable per-device identifier links the three records through reassignments.",
      "Aggregate financial figures cannot identify individual devices.",
      "Idle accounts may belong to older equipment.",
      "An order count is not proof of delivery or enrollment."
    ]
  },
  {
    "id": 255,
    "obj": "4.4",
    "context": "A security operations center receives a heartbeat from every endpoint collector once a minute. A recent incident went unnoticed because a collector stopped sending both alerts and normal events. The host itself stayed online.",
    "prompt": "Which monitoring change would have exposed the failure earliest?",
    "pick": 1,
    "choices": [
      "Alert when a collector misses consecutive heartbeats",
      "Track whether the host responds to a network ping",
      "Raise the severity of events from that collector",
      "Extend retention on the central log server"
    ],
    "reasons": [
      "A missing expected signal detects a silent pipeline even with no security events.",
      "The host can remain reachable while its collector fails.",
      "Severity changes have no effect when events stop arriving.",
      "Retaining older events does not identify a current interruption."
    ]
  },
  {
    "id": 256,
    "obj": "2.4",
    "context": "An order portal checks that a user is signed in. The backend retrieves any valid invoice number it receives without checking which customer owns that invoice. Database queries are parameterized.",
    "prompt": "Which weakness best explains another customer’s invoice being returned?",
    "pick": 1,
    "choices": [
      "Broken object-level authorization",
      "Failure to authenticate the session",
      "Insufficient database input sanitization",
      "Cross-site request forgery"
    ],
    "reasons": [
      "The service omitted a permission check on the requested record.",
      "Authentication worked. The service failed to authorize the individual record.",
      "A valid invoice number can produce an unauthorized result without any malformed input.",
      "No victim was induced to send an unintended request through an authenticated browser."
    ]
  },
  {
    "id": 257,
    "obj": "4.3",
    "context": "A change window permits one fix. Policy gives precedence to verified active exploitation on reachable production services, followed by business impact and then base severity.",
    "record": "Asset A   9.9   isolated lab       no exploitation seen\nAsset B   8.2   public payments    exploited in the wild\nAsset C   9.4   public news site   no exploitation seen\nAsset D   7.6   retired image      exploited in the wild",
    "prompt": "Which asset should the team address first?",
    "pick": 1,
    "choices": [
      "Asset B",
      "Asset A",
      "Asset C",
      "Asset D"
    ],
    "reasons": [
      "It is both reachable in production and subject to known exploitation.",
      "The highest base score is on an isolated lab asset.",
      "The service is public but fails the first priority criterion.",
      "The image is retired and does not serve production traffic."
    ]
  },
  {
    "id": 258,
    "obj": "2.5",
    "context": "An alert follows a successful login from a familiar managed laptop. Minutes later the cloud mailbox records a new rule that forwards only invoices to an external address and hides replies. The user denies creating it.",
    "prompt": "Which artifact best identifies the session responsible for the change?",
    "pick": 1,
    "choices": [
      "The mailbox rule creation audit event",
      "The most recent successful login for the user",
      "The message trace for the forwarded invoice",
      "The mailbox’s current forwarding configuration"
    ],
    "reasons": [
      "The specific operation can identify the actor, client and associated session.",
      "Multiple sessions may be active. A login alone does not identify the rule change.",
      "The trace shows routing effects rather than the session that created the rule.",
      "A present-day rule listing need not include the originating session."
    ]
  },
  {
    "id": 259,
    "obj": "4.6",
    "context": "A response workflow disables a compromised account, opens a ticket and contacts the manager. Network retries sometimes deliver the same incident three times. Each delivery creates a separate ticket and repeats the notification.",
    "prompt": "Which design best addresses duplicate side effects while retaining retries?",
    "pick": 1,
    "choices": [
      "Track completed actions by incident ID",
      "Assign a new unique request ID to every retry",
      "Process all requests in a single serial queue",
      "Suppress every alert about that account for a day"
    ],
    "reasons": [
      "A durable record allows safe retry of unfinished work without repeating completed actions.",
      "Each redelivery would appear unrelated to the original event.",
      "Serialization changes timing but still processes duplicate deliveries.",
      "Unrelated incidents against the same account would be missed."
    ]
  },
  {
    "id": 260,
    "obj": "4.3",
    "context": "A scanner continues to report a vulnerable package by its upstream version string. The operating system vendor says it backported the fix without changing the upstream version. The finding affects a critical production host.",
    "prompt": "Which evidence should the analyst obtain before closing the finding?",
    "pick": 1,
    "choices": [
      "The host build matched to the vendor advisory",
      "The upstream version read from the same network banner",
      "A successful change ticket for a different host in the same pool",
      "A screenshot showing no current incident alerts"
    ],
    "reasons": [
      "A distribution-specific build number can confirm whether the backported patch is present.",
      "This repeats the signal that produced the disputed result.",
      "Another host’s change does not establish this host’s state.",
      "A lack of alerts is not evidence of a fixed package."
    ]
  },
  {
    "id": 261,
    "obj": "2.1",
    "context": "Two advisories describe the same library defect. The response team needs a common reference across its asset scanner, vendor bulletin and remediation tickets, even when each product gives the defect a different priority.",
    "prompt": "Which value should the team use?",
    "pick": 1,
    "choices": [
      "CVE identifier",
      "CVSS base score",
      "CWE identifier",
      "EPSS probability"
    ],
    "reasons": [
      "The same publicly cataloged vulnerability can be correlated across products by its CVE ID.",
      "Many unrelated defects share a severity score.",
      "A weakness category can describe many individual vulnerabilities.",
      "An estimated likelihood can change over time and is not a unique identifier."
    ]
  },
  {
    "id": 262,
    "obj": "4.3",
    "context": "A medical device has a confirmed vulnerability. The vendor will not release an approved update for 30 days. Only two management stations need to reach the affected service. The device must continue operating.",
    "prompt": "Which interim action reduces exposure while preserving required access?",
    "pick": 1,
    "choices": [
      "Restrict service access to the two stations",
      "Accept traffic from the entire clinical network until patch day",
      "Apply an unsupported update from a related product",
      "Close the finding because an update date exists"
    ],
    "reasons": [
      "A narrow temporary control limits exposure until an approved fix can be checked.",
      "That grants access beyond the two required stations.",
      "Compatibility and operating safety have not been verified.",
      "A future release does not reduce current exposure."
    ]
  },
  {
    "id": 263,
    "obj": "3.3",
    "context": "An organization shares annual salary statistics with researchers. Removing employee names still leaves a single employee in one job-title and location combination. Researchers need regional trends but no individual records.",
    "prompt": "Which change most directly reduces reidentification risk while preserving the requested analysis?",
    "pick": 1,
    "choices": [
      "Aggregate salaries by region and suppress very small groups",
      "Replace employee numbers with stable pseudonyms",
      "Encrypt the transfer using the researcher’s public key",
      "Randomize the row order before delivery"
    ],
    "reasons": [
      "Combining records and suppressing rare groups removes the singled-out employee from the release.",
      "The unique job and location combination remains visible.",
      "The intended recipient still sees the rare combination.",
      "Reordering does not change identifying attributes."
    ]
  },
  {
    "id": 264,
    "obj": "3.4",
    "context": "An organization can tolerate several hours of recovery but cannot wait for hardware delivery. It needs a secondary site with installed computing and networking equipment. Current data will be restored from backup during activation. Cost is a major factor.",
    "prompt": "Which option best fits?",
    "pick": 1,
    "choices": [
      "Warm site",
      "Cold site",
      "Hot site",
      "Active-active deployment"
    ],
    "reasons": [
      "Equipment is ready while data restoration and final configuration occur during activation.",
      "A facility without installed systems would require hardware delivery.",
      "Maintaining a fully synchronized operating site exceeds the stated readiness need.",
      "Running both locations continuously buys additional availability at greater operating cost."
    ]
  },
  {
    "id": 265,
    "obj": "5.2",
    "context": "A server is valued at $200,000. A particular incident would destroy 25% of that value. The risk team expects one incident every four years and assumes a stable rate.",
    "prompt": "What is the annualized loss expectancy for this risk?",
    "pick": 1,
    "choices": [
      "$12,500",
      "$50,000",
      "$200,000",
      "$3,125"
    ],
    "reasons": [
      "The single loss is $50,000. Multiplying by 0.25 incidents per year gives $12,500.",
      "This is the loss from one event before applying frequency.",
      "This is the full asset value before factoring in exposure.",
      "This applies the annual frequency twice."
    ]
  },
  {
    "id": 266,
    "obj": "5.4",
    "context": "A warranty form requires a shipping address, serial number, birth date and household income. The approved purpose is to verify the product and deliver a replacement. The last two fields have no approved use.",
    "prompt": "Which change most directly implements data minimization?",
    "pick": 1,
    "choices": [
      "Remove the birth date and income fields",
      "Encrypt all four fields with separate keys",
      "Limit access to the completed forms to supervisors",
      "Shorten the retention period for every field"
    ],
    "reasons": [
      "The service stops collecting unnecessary data at the source.",
      "Encryption protects values while continuing unnecessary collection.",
      "Narrower access does not reduce the data collected.",
      "Shorter storage still collects values without a justified purpose."
    ]
  },
  {
    "id": 267,
    "obj": "1.1",
    "context": "A remote access service evaluates user identity, device health and application sensitivity before every session. An architect must identify the component that actually drops an existing connection when the device becomes noncompliant.",
    "prompt": "Which component performs this action in a zero trust architecture?",
    "pick": 1,
    "choices": [
      "Policy enforcement point",
      "Policy engine",
      "Policy administrator",
      "Identity provider"
    ],
    "reasons": [
      "It sits on the access path and enforces a decision to terminate traffic.",
      "The engine decides whether access should continue.",
      "The administrator conveys decisions to enforcement components.",
      "The provider supplies identity assertions used in the decision."
    ]
  },
  {
    "id": 268,
    "obj": "5.6",
    "context": "The finance team has completed awareness training. Two weeks later, callers claiming to be executives are still persuading staff to bypass the approval process for urgent bank changes. Existing policy requires independent verification through the corporate directory.",
    "prompt": "Which exercise most directly improves the failed behavior?",
    "pick": 1,
    "choices": [
      "Rehearse a callback using a trusted corporate directory number",
      "Practice recognizing executive email impersonation",
      "Practice verifying names against incoming caller ID",
      "Run a tabletop on reversing fraudulent bank transfers"
    ],
    "reasons": [
      "The role-based exercise rehearses the exact control that failed under pressure.",
      "The failed control is independent verification of live calls.",
      "A displayed number can be falsified. It is not an independent channel.",
      "That builds recovery skills after a transfer rather than preventing the bypass."
    ]
  },
  {
    "id": 269,
    "obj": "2.2",
    "context": "A national laboratory detects quiet collection of research tied to a foreign government program over 18 months. Investigators independently link the operators to that government’s intelligence service.",
    "prompt": "Which actor and objective best fit the evidence?",
    "pick": 1,
    "choices": [
      "Nation-state pursuing espionage",
      "Organized crime seeking extortion",
      "Hacktivists seeking publicity",
      "An insider seeking retaliation"
    ],
    "reasons": [
      "The attribution and prolonged collection support state intelligence gathering.",
      "No coercion or demand for payment is described.",
      "The activity favors secrecy and collection over public disruption.",
      "The investigation identifies an external sponsor and a collection goal."
    ]
  },
  {
    "id": 270,
    "obj": "4.4",
    "context": "A rule examines 1,000 events. It alerts on 60. Analysts confirm 48 of those 60 are malicious. A second investigation finds 8 additional malicious events among the 940 that produced no alert.",
    "prompt": "How many false negatives did the rule produce?",
    "pick": 1,
    "choices": [
      "8",
      "12",
      "48",
      "56"
    ],
    "reasons": [
      "Eight malicious events were missed by the rule.",
      "Twelve alerts were benign, making them false positives.",
      "These are malicious events the rule correctly flagged.",
      "This is the total number of malicious events across both investigations."
    ]
  },
  {
    "id": 271,
    "obj": "4.6",
    "context": "A ticketing integration needs only to append notes to incidents assigned to one queue. The existing integration signs in as a global administrator. The queue role allows note creation only. The new design must avoid long-lived secrets and limit impact if the workload misbehaves.",
    "prompt": "Which design meets both requirements?",
    "pick": 1,
    "choices": [
      "Queue-scoped workload identity with short-lived tokens",
      "A global administrator token with a ten-minute lifetime",
      "A permanent API key limited to the incident queue",
      "A shared support login stored in a password vault"
    ],
    "reasons": [
      "The identity limits credential lifetime and confines authorized changes to the required queue.",
      "The privileges remain excessive while the token is valid.",
      "The scope is narrow but the credential remains long-lived.",
      "A stored user credential does not provide the requested workload-specific authorization."
    ]
  },
  {
    "id": 272,
    "obj": "3.4",
    "context": "Every production administrator can delete both the primary snapshots and their replicas using the same sign-in. The company wants a recoverable copy even after that administrative identity is compromised.",
    "prompt": "Which change most directly addresses the shared failure mode?",
    "pick": 1,
    "choices": [
      "Use independently held, retention-locked backups",
      "Double snapshot frequency in the primary account",
      "Replicate to a second region using the same permissions",
      "Encrypt each snapshot using a different data key"
    ],
    "reasons": [
      "The compromised identity cannot remove the protected copy during its retention period.",
      "More snapshots remain subject to the same deletion authority.",
      "Geographic separation preserves the common access failure.",
      "Encryption alone does not prevent authorized deletion."
    ]
  },
  {
    "id": 273,
    "obj": "1.1",
    "context": "A claims database remains online during an incident. Its row count is unchanged, but a comparison with signed source records reveals altered payment amounts. Investigators find no evidence of disclosure.",
    "prompt": "Which security objective was demonstrably violated?",
    "pick": 1,
    "choices": [
      "Integrity",
      "Availability",
      "Confidentiality",
      "Non-repudiation"
    ],
    "reasons": [
      "The amounts were modified without authorization even though the records still exist.",
      "Authorized users retained access throughout the incident.",
      "The evidence establishes modification without establishing disclosure.",
      "Attributing an action to a particular person is a separate question."
    ]
  },
  {
    "id": 274,
    "obj": "3.4",
    "context": "A backup job creates a full copy each Sunday and a differential copy at the end of each following day. The server fails Thursday morning before any Thursday backup. All copies are intact.",
    "prompt": "Which minimum set restores the latest backed-up state?",
    "pick": 1,
    "choices": [
      "Sunday full and Wednesday differential",
      "Sunday full and every daily copy through Wednesday",
      "Wednesday differential alone",
      "Sunday full and Tuesday differential"
    ],
    "reasons": [
      "The latest differential contains changes since the full backup.",
      "This would require unnecessary intermediate differential copies.",
      "Unchanged files live only in the full copy.",
      "Wednesday’s changes would be missing."
    ]
  },
  {
    "id": 275,
    "obj": "5.1",
    "context": "A project uses a RACI matrix. A database administrator performs the access review, the business manager owns the outcome and signs off, the privacy officer provides advice, and service desk staff receive the final report.",
    "prompt": "Which role is accountable for the review?",
    "pick": 1,
    "choices": [
      "Business manager",
      "Database administrator",
      "Privacy officer",
      "Service desk staff"
    ],
    "reasons": [
      "The accountable party has final ownership and approval authority.",
      "The person doing the work is responsible under RACI.",
      "An adviser providing input is consulted.",
      "Recipients of the outcome are informed."
    ]
  },
  {
    "id": 276,
    "obj": "2.4",
    "context": "A product reaches the end of vendor support next month. Its current version has all released patches. It must stay in use until the following quarter.",
    "prompt": "Which risk changes most directly when support ends?",
    "pick": 1,
    "choices": [
      "New vulnerabilities may remain unpatched",
      "All previously patched flaws become exploitable",
      "The service must immediately be taken offline",
      "New weaknesses can no longer be identified"
    ],
    "reasons": [
      "The vendor will no longer provide routine fixes for newly discovered flaws.",
      "Support expiration does not undo existing fixes.",
      "The end of support changes maintenance risk, not the service’s operating state.",
      "Internal review and external research can still reveal weaknesses."
    ]
  },
  {
    "id": 277,
    "obj": "4.5",
    "context": "A cloud application must authenticate employees through a corporate identity provider. Its developers need a signed ID token describing the authenticated user. An existing OAuth 2.0 client already handles delegated API authorization.",
    "prompt": "Which standard adds the required identity layer?",
    "pick": 1,
    "choices": [
      "OpenID Connect",
      "SCIM 2.0",
      "SAML 2.0",
      "RADIUS"
    ],
    "reasons": [
      "OIDC adds authentication and an ID token to the OAuth framework.",
      "SCIM provisions and updates accounts across systems.",
      "SAML can convey federation assertions but does not issue the requested OAuth-based ID token.",
      "RADIUS commonly mediates network access without supplying an OIDC ID token."
    ]
  },
  {
    "id": 278,
    "obj": "1.1",
    "context": "A project lead needs evidence that a specific signer approved an unchanged purchase order. Staff share a workstation, but each has a separate hardware-backed signing credential.",
    "prompt": "Which record best supports non-repudiation?",
    "pick": 1,
    "choices": [
      "An individually signed copy of the order",
      "A hash stored beside the purchase order",
      "A login record from the shared workstation",
      "A copy encrypted to the finance team"
    ],
    "reasons": [
      "A verifiable signature binds the document contents to the signer’s controlled key.",
      "A digest alone cannot identify who approved it.",
      "Signing in does not establish approval of this exact order.",
      "The recipient’s key protects confidentiality without identifying an approver."
    ]
  },
  {
    "id": 279,
    "obj": "4.5",
    "context": "An engineer needs production administrator access for a maintenance job from 22:00 to 23:00. Policy requires explicit approval, activity recording and automatic removal of privileges at the end of that window.",
    "prompt": "Which access arrangement meets all three conditions?",
    "pick": 1,
    "choices": [
      "Just-in-time elevation through privileged access management",
      "Permanent membership in the production administrators group",
      "A shared administrator password changed every month",
      "Single sign-on to the maintenance portal"
    ],
    "reasons": [
      "A managed elevation workflow can enforce approval, recording and expiration.",
      "Standing privilege persists outside the approved hour.",
      "A shared account weakens attribution and does not enforce the window.",
      "SSO simplifies authentication without imposing elevation and recording requirements."
    ]
  },
  {
    "id": 280,
    "obj": "2.5",
    "context": "A file server suddenly shows thousands of renamed documents with unreadable contents. Several shares contain payment instructions. Backups remain accessible and no outbound transfer has been confirmed.",
    "prompt": "Which conclusion has the strongest direct support?",
    "pick": 1,
    "choices": [
      "Ransomware has affected file availability",
      "Sensitive data was definitely exfiltrated",
      "A storage controller failed",
      "The backup repository was destroyed"
    ],
    "reasons": [
      "The inaccessible files and payment demands directly support an extortion event involving files.",
      "A demand does not prove that data left the network.",
      "Hardware failure would not explain the payment instructions.",
      "The evidence states that backups are still accessible."
    ]
  },
  {
    "id": 281,
    "obj": "1.2",
    "context": "A team will change the internal DNS suffix. Test workstations resolve the new names correctly. A production batch job still refers to old names embedded in a vendor connector.",
    "prompt": "Which predeployment activity would most directly reveal other affected services?",
    "pick": 1,
    "choices": [
      "Trace service dependencies and embedded names",
      "Recalculate the change window duration",
      "Compare resource use before and after the pilot",
      "Obtain a second approval from the change board"
    ],
    "reasons": [
      "This identifies consumers of the names beyond the tested workstations.",
      "Timing does not identify which systems still use old names.",
      "Resource measurements need not reveal dormant references.",
      "Additional authorization cannot substitute for discovering consumers."
    ]
  },
  {
    "id": 282,
    "obj": "2.5",
    "context": "An endpoint team reviews outbound traffic from an unapproved process. No scheduled application or monitoring tool accounts for these events.",
    "record": "10:00:00  203.0.113.8  410 bytes\n10:01:01  203.0.113.8  405 bytes\n10:02:00  203.0.113.8  409 bytes\n10:03:02  203.0.113.8  406 bytes",
    "prompt": "Which hypothesis should the team investigate first?",
    "pick": 1,
    "choices": [
      "Periodic command-and-control beaconing",
      "A bulk data transfer",
      "A network-wide discovery sweep",
      "An inbound denial-of-service flood"
    ],
    "reasons": [
      "Small, regular contacts to one destination justify checking for a beacon. The pattern alone is not proof.",
      "The volumes remain tiny and nearly constant.",
      "The destination stays the same across the observations.",
      "These are sparse outbound requests."
    ]
  },
  {
    "id": 283,
    "obj": "5.2",
    "context": "A manufacturer buys a policy reimbursing part of the cost of a covered outage. It still bears the deductible, operational disruption and any loss above the limit. No technical change is made.",
    "prompt": "Which treatment applies to the reimbursed portion of the risk?",
    "pick": 1,
    "choices": [
      "Transfer",
      "Avoidance",
      "Acceptance",
      "Mitigation through engineering controls"
    ],
    "reasons": [
      "The insurer takes on a defined portion of the financial consequence.",
      "The manufacturer continues the activity creating the exposure.",
      "The company retains some costs, but the question concerns the reimbursed portion.",
      "No change reduces the likelihood or physical effect of an outage."
    ]
  },
  {
    "id": 284,
    "obj": "4.1",
    "context": "A training center allows one signed scheduling application on its kiosks. Its publisher issues weekly updates that change the binary hash. Staff must allow new signed versions of this application without trusting unrelated software from the same publisher.",
    "prompt": "Which rule best meets the requirement?",
    "pick": 1,
    "choices": [
      "Match the approved signer and product",
      "Allow any file in the application’s writable folder",
      "Allow the current executable’s hash",
      "Allow every file signed by the vendor"
    ],
    "reasons": [
      "A constrained publisher rule survives updates while limiting the allowed product.",
      "A writable location can contain unapproved executables.",
      "A new version changes the hash and would require an update to the rule.",
      "The same signer may publish other applications."
    ]
  },
  {
    "id": 285,
    "obj": "2.4",
    "context": "A development team approves a minimal container image. The running workload also mounts a host management socket it does not need. A security review finds that anyone controlling the workload could control the host through that socket.",
    "prompt": "Which problem should the team record?",
    "pick": 1,
    "choices": [
      "Excessive runtime privileges",
      "An untrusted image source",
      "A stale dependency in the image",
      "An insecure transport certificate"
    ],
    "reasons": [
      "The unnecessary host interface expands what the workload can control.",
      "The issue arises from deployment permissions on an approved image.",
      "No vulnerable package was identified.",
      "The exposed interface is a local host resource."
    ]
  },
  {
    "id": 286,
    "obj": "4.1",
    "context": "Mail administrators need receivers to quarantine messages that use the company’s visible From domain unless an authenticated sending domain aligns with it. Both SPF and DKIM are already configured.",
    "prompt": "Which change provides the requested policy?",
    "pick": 1,
    "choices": [
      "Publish an enforced DMARC quarantine policy",
      "Shorten the SPF record’s DNS lifetime",
      "Rotate the DKIM signing key more frequently",
      "Require TLS on the outbound mail relay"
    ],
    "reasons": [
      "DMARC evaluates alignment with the visible From domain and communicates the requested disposition.",
      "Cache lifetime does not define handling for an unaligned message.",
      "Rotation changes keys without requiring visible-domain alignment.",
      "Transport security does not tell a receiving system how to handle impersonation."
    ]
  },
  {
    "id": 287,
    "obj": "2.3",
    "context": "At a secure entrance, a person carrying boxes says they forgot a badge. An employee knowingly holds the door for them despite a rule that every entrant must authenticate separately.",
    "prompt": "Which control would most directly prevent two people from entering on one authorization?",
    "pick": 1,
    "choices": [
      "An interlocked, single-person entrance vestibule",
      "A camera facing the entrance",
      "A stronger smart card reader",
      "A visitor badge with a different color"
    ],
    "reasons": [
      "The interlocked space enforces one verified entrant per cycle.",
      "Footage helps investigators after entry.",
      "A better credential does not count people crossing on one authorization.",
      "Identification helps staff recognize a visitor but cannot physically prevent entry."
    ]
  },
  {
    "id": 288,
    "obj": "2.5",
    "context": "An identity provider records the following summary. The branch office normally sends all users through a shared gateway.",
    "record": "02:00–02:08    326 accounts    1 failure each\n02:08–02:16    318 accounts    1 failure each\nOne external source outside the branch network\nIdentical password candidate observed by the provider",
    "prompt": "Which behavior is most consistent with the pattern?",
    "pick": 1,
    "choices": [
      "Password spraying",
      "Credential stuffing",
      "Online brute force against one account",
      "Session hijacking"
    ],
    "reasons": [
      "One candidate was tried across a large number of accounts.",
      "That pattern usually reuses many distinct stolen username and password pairs.",
      "The attempts are spread across hundreds of identities.",
      "The records show password checks rather than reuse of an authenticated session."
    ]
  },
  {
    "id": 289,
    "obj": "1.3",
    "context": "A database stores payment records under separate data encryption keys. The organization rotates its wrapping key annually and wants to avoid rewriting every record. No key compromise is suspected.",
    "prompt": "Which operation meets the rotation requirement?",
    "pick": 1,
    "choices": [
      "Rewrap each data key with the new wrapping key",
      "Replace each data key without touching the records",
      "Renew the database server’s TLS certificate",
      "Change the backup service account password"
    ],
    "reasons": [
      "Envelope encryption lets the wrapping layer change without modifying the encrypted records.",
      "New data keys would not decrypt the existing ciphertext.",
      "Transport certificates do not rotate protection for stored data keys.",
      "Service authentication is independent of the wrapping key."
    ]
  },
  {
    "id": 290,
    "obj": "2.3",
    "context": "An approved accounting tool distributes an update from its normal servers. Multiple unrelated customers observe the same unauthorized behavior immediately after installing the correctly signed release. The publisher confirms its build environment was altered.",
    "prompt": "Which vector explains the simultaneous impact?",
    "pick": 1,
    "choices": [
      "A supply chain compromise",
      "Watering hole attack",
      "Typosquatting",
      "Malicious browser extension"
    ],
    "reasons": [
      "The compromised build propagated through a trusted distribution path.",
      "No shared browsing location delivered the affected component.",
      "Customers used the correct vendor channel.",
      "The evidence identifies the distributed application release."
    ]
  },
  {
    "id": 291,
    "obj": "1.1",
    "context": "A manufacturer requires a second person to authorize every change to a supplier’s bank details. Its accounting software already enforces that rule. The risk register asks for the category and function of the software check.",
    "prompt": "How should the analyst classify that check?",
    "pick": 1,
    "choices": [
      "Technical, preventive",
      "Managerial, preventive",
      "Technical, detective",
      "Operational, corrective"
    ],
    "reasons": [
      "The application blocks an unauthorized change before it takes effect.",
      "The written approval requirement is managerial. The item asks about its enforcement in software.",
      "A detective check would report an already completed change.",
      "No staff member is repairing a completed transaction."
    ]
  },
  {
    "id": 292,
    "obj": "3.1",
    "context": "A manufacturer must keep its original design database in its private cloud. During peak demand, an integrated public cloud environment processes a restricted subset of approved jobs.",
    "prompt": "Which deployment model best describes the combined environment?",
    "pick": 1,
    "choices": [
      "Hybrid cloud",
      "Community cloud",
      "Public cloud only",
      "Multicloud across public providers"
    ],
    "reasons": [
      "An integrated private environment and public resources share the workload.",
      "No shared service for organizations with a common mission is described.",
      "A required part of the workload remains in the private environment.",
      "The design specifies one public provider and an internal environment."
    ]
  },
  {
    "id": 293,
    "obj": "5.2",
    "context": "A service has an expected annual loss of $72,000. A control would reduce that figure to $28,000. The control costs $31,000 per year, including support. Ignore other costs and benefits.",
    "prompt": "What is the expected net annual benefit of the control?",
    "pick": 1,
    "choices": [
      "$13,000",
      "$44,000",
      "$41,000",
      "$59,000"
    ],
    "reasons": [
      "The expected reduction is $44,000. Subtracting the $31,000 cost leaves $13,000.",
      "This is the gross reduction before operating cost.",
      "This subtracts the cost from the original loss and ignores residual loss.",
      "This is the remaining loss plus cost, not the savings."
    ]
  },
  {
    "id": 294,
    "obj": "1.3",
    "context": "A legal team must recover confidential archives after an employee leaves. The same employee also signs contracts. Auditors require that no administrator be able to sign as the employee.",
    "prompt": "Which key-management design best satisfies both conditions?",
    "pick": 1,
    "choices": [
      "Escrow the decryption key and retain exclusive signing control",
      "Escrow a single key pair used for both purposes",
      "Store only the employee’s public certificates",
      "Back up both private keys under the recovery team’s control"
    ],
    "reasons": [
      "Different key purposes allow recovery of data without delegating the employee’s signing authority.",
      "Recovery staff could also obtain signing authority.",
      "Public certificates alone cannot recover data encrypted to the employee.",
      "Recovery access would extend to the employee’s signing credential."
    ]
  },
  {
    "id": 295,
    "obj": "4.1",
    "context": "A conference center provides enterprise Wi-Fi. Staff must use individual managed device credentials, authenticate the network before connecting and avoid reusable wireless passwords. A certificate service is available.",
    "prompt": "Which method best meets all requirements?",
    "pick": 1,
    "choices": [
      "EAP-TLS with server validation and client certificates",
      "WPA3-Personal with a shared passphrase",
      "A captive portal using directory passwords",
      "MAC address filtering with a hidden network name"
    ],
    "reasons": [
      "Mutual certificate authentication verifies both endpoints without a reusable wireless password.",
      "A shared secret does not identify individual managed devices.",
      "The portal still depends on reusable passwords after association.",
      "Neither a device address nor a hidden name authenticates the network."
    ]
  },
  {
    "id": 296,
    "obj": "5.3",
    "context": "A payroll provider supplies an independent controls report covering the last year. The report explicitly excludes its cloud hosting subcontractor. The company needs assurance over those hosting controls before signing.",
    "prompt": "What should the reviewer request next?",
    "pick": 1,
    "choices": [
      "Assurance over the host and its control boundaries",
      "A longer observation period for the same excluded scope",
      "A higher service credit for missed payroll deadlines",
      "A copy of the payroll provider’s public privacy notice"
    ],
    "reasons": [
      "The missing scope must be addressed directly and responsibilities assigned.",
      "More time would still leave the host outside the examination.",
      "Service credits do not establish whether the hosting controls operate.",
      "The notice does not independently verify subcontractor controls."
    ]
  },
  {
    "id": 297,
    "obj": "1.2",
    "context": "During an outage, the on-call lead used a documented emergency process to approve a temporary firewall change. Service is restored. The policy requires next-day review of emergency work.",
    "prompt": "Which action should the engineer take next?",
    "pick": 1,
    "choices": [
      "Document the deployed rule, test outcome and expiry for board review",
      "Resubmit the original request as a future maintenance change",
      "Accept the rule as the new configuration baseline",
      "Close the incident using only the availability graph"
    ],
    "reasons": [
      "The emergency path preserves accountability and a plan to remove temporary access.",
      "A future request omits what actually happened during the outage.",
      "A temporary exception has not received permanent approval.",
      "The graph documents recovery but omits the access change."
    ]
  },
  {
    "id": 298,
    "obj": "2.6",
    "context": "A fraud classifier begins approving a particular pattern of transactions after its monthly retraining. Reviewers trace the change to intentionally mislabeled records introduced into the training feed. The production service is unchanged.",
    "prompt": "Which corrective action targets the cause most directly?",
    "pick": 1,
    "choices": [
      "Rebuild and test on verified data",
      "Roll back the serving software only",
      "Retrain on the same labels for more epochs",
      "Add more examples from the same unchecked feed"
    ],
    "reasons": [
      "Removing corrupted labels and testing the rebuilt model addresses the poisoned training process.",
      "The production code did not change. Reverting it leaves the poisoned model in place.",
      "More iterations on corrupted examples preserve the source of the error.",
      "That can reinforce the unreliable labels."
    ]
  },
  {
    "id": 299,
    "obj": "2.1",
    "context": "A clinic identifies an unpatched imaging gateway, a group targeting medical networks and the possibility of cancelled appointments. A remote maintenance route allows the group to reach the gateway.",
    "prompt": "Which finding is the vulnerability in this assessment?",
    "pick": 1,
    "choices": [
      "The unpatched flaw in the gateway",
      "The group targeting medical networks",
      "The remote maintenance route",
      "The loss of scheduled appointments"
    ],
    "reasons": [
      "The flaw is a weakness that could be exploited.",
      "The group is the threat actor.",
      "The route describes the avenue of access in this scenario.",
      "Cancelled appointments describe business impact."
    ]
  },
  {
    "id": 300,
    "obj": "3.4",
    "context": "A business impact analysis permits eight hours of total disruption. After IT restores the service, operations needs two hours to reconcile queued transactions before business can resume. The steps cannot overlap.",
    "prompt": "What is the longest acceptable IT recovery time objective?",
    "pick": 1,
    "choices": [
      "Six hours",
      "Eight hours",
      "Two hours",
      "Ten hours"
    ],
    "reasons": [
      "The two hours of mandatory reconciliation consume part of the eight-hour limit.",
      "That leaves no time for business reconciliation.",
      "Two hours is the duration of the follow-on business work.",
      "Adding the durations exceeds the maximum tolerable disruption."
    ]
  },
  {
    "id": 301,
    "obj": "3.2",
    "context": "A remote worker should reach one internal finance application from a healthy managed device. The design must hide all other internal services and reassess posture during use.",
    "prompt": "Which design best meets these requirements?",
    "pick": 1,
    "choices": [
      "An application proxy with live identity and posture checks",
      "A full network VPN with an initial certificate check",
      "A public reverse proxy that accepts any corporate source address",
      "A bastion that grants a desktop on the general office subnet"
    ],
    "reasons": [
      "Per-application mediation can enforce identity and device state without granting network access.",
      "That grants broader reachability and checks posture only on entry.",
      "A source address alone omits user identity and device state.",
      "An unrestricted desktop exposes additional services."
    ]
  },
  {
    "id": 302,
    "obj": "4.4",
    "context": "A monitoring rule generates hundreds of alerts during an approved inventory job. The job runs from one service identity on one host during a fixed hour. Investigators still need alerts for the same behavior elsewhere.",
    "prompt": "Which tuning strategy best preserves detection coverage?",
    "pick": 1,
    "choices": [
      "Suppress alerts only for that host, identity and approved job window",
      "Suppress every event from the inventory server",
      "Raise the global threshold above the inventory job’s event count",
      "Exclude the service identity on all hosts at all hours"
    ],
    "reasons": [
      "The exception matches the specific legitimate combination while leaving other conditions detectable.",
      "Other activity on the server would disappear from the rule.",
      "Smaller unauthorized runs could become invisible everywhere.",
      "Misuse of the account outside its expected context would be missed."
    ]
  },
  {
    "id": 303,
    "obj": "2.2",
    "context": "A departing researcher uses approved access to copy unpublished designs to a personal account before joining a competitor. Identity and badge records confirm the researcher performed the transfer knowingly.",
    "prompt": "Which threat actor classification is most precise?",
    "pick": 1,
    "choices": [
      "Malicious insider",
      "Unintentional insider",
      "External impersonator",
      "Compromised supplier"
    ],
    "reasons": [
      "A trusted employee deliberately misused legitimate access.",
      "The identified action was deliberate.",
      "Independent records tie the action to the employee.",
      "There is no supplier account or service in the transfer."
    ]
  },
  {
    "id": 304,
    "obj": "4.7",
    "context": "Responders confirm that one workstation is actively encrypting files on a shared drive. The response plan authorizes immediate isolation, and the endpoint tool can preserve management connectivity. The incident lead prioritizes stopping further damage.",
    "prompt": "Which action should the analyst take first to contain this incident?",
    "pick": 1,
    "choices": [
      "Use the endpoint tool to isolate that host",
      "Complete a full forensic image before changing connectivity",
      "Restore the shared files from the latest backup",
      "Begin a formal lessons-learned meeting"
    ],
    "reasons": [
      "Containment stops access to shared files while preserving the management path.",
      "The encryption could continue throughout acquisition.",
      "The active workstation could damage the restored files again.",
      "Review follows stabilization and recovery."
    ]
  },
  {
    "id": 305,
    "obj": "3.3",
    "context": "A development team must troubleshoot running jobs on a cloud host. The data owner requires protection of the job’s working data even from administrators of the underlying host. The provider offers hardware-backed isolated execution.",
    "prompt": "Which capability addresses the required data state?",
    "pick": 1,
    "choices": [
      "A hardware-backed confidential computing enclave",
      "Customer-managed disk encryption",
      "Mutually authenticated TLS",
      "Immutable backup storage"
    ],
    "reasons": [
      "The hardware boundary is designed to isolate processed data from the host environment.",
      "Disk encryption protects stored blocks before the job reads them.",
      "TLS protects data moving between endpoints.",
      "Immutability protects stored recovery copies from alteration."
    ]
  },
  {
    "id": 306,
    "obj": "1.2",
    "context": "An approved database migration permanently converts a column. The rollback plan restores only the old application binaries. Tests show that the old release cannot read the converted values. No outage has started.",
    "prompt": "What should the change owner do before authorizing deployment?",
    "pick": 1,
    "choices": [
      "Test a coordinated data and application restore",
      "Keep a second copy of the old binaries",
      "Increase the number of application canaries",
      "Extend monitoring after the change"
    ],
    "reasons": [
      "Both layers must return to a compatible state within the permitted window.",
      "More copies cannot restore the column’s original representation.",
      "A shared database conversion can affect even unchanged application nodes.",
      "Monitoring can reveal failure without providing a recovery path."
    ]
  },
  {
    "id": 307,
    "obj": "3.1",
    "context": "A team operates virtual machines on an infrastructure-as-a-service platform. Its contract assigns physical hosts and the hypervisor to the provider. An audit identifies missing guest operating system security updates.",
    "prompt": "Who should correct the finding under this model?",
    "pick": 1,
    "choices": [
      "The customer’s guest operating system administrators",
      "The provider’s data center technicians",
      "The provider’s virtualization team",
      "The provider’s physical security team"
    ],
    "reasons": [
      "The customer maintains guest software on the rented instances.",
      "They maintain the physical infrastructure.",
      "The hypervisor and the guest OS have distinct maintenance boundaries.",
      "Facility controls do not update guest operating systems."
    ]
  },
  {
    "id": 308,
    "obj": "4.8",
    "context": "An investigator needs to show which internal workstation initiated an encrypted connection observed by a partner. Hundreds of systems share one public IP. The partner supplies the timestamp, public source port and destination tuple.",
    "prompt": "Which record should the investigator consult first?",
    "pick": 1,
    "choices": [
      "The edge firewall’s address and port translation log",
      "The DNS resolver’s cache snapshot",
      "The current DHCP lease list",
      "The public certificate inventory"
    ],
    "reasons": [
      "The time and translated tuple can map the external connection back to an internal address.",
      "Resolution history does not map a public source port to a workstation.",
      "A lease links an internal address to a device after the internal address has been identified.",
      "A server certificate cannot identify which internal client initiated this flow."
    ]
  },
  {
    "id": 309,
    "obj": "3.1",
    "context": "A packaging plant uses controllers whose vendor prohibits endpoint software. Production cannot tolerate added delay or unexpected device traffic. The plant needs a baseline of normal communications before changing any rules.",
    "prompt": "Which approach is most suitable?",
    "pick": 1,
    "choices": [
      "Observe a mirrored copy of existing traffic",
      "Place an inline prevention device in blocking mode",
      "Install a host monitoring agent on each controller",
      "Schedule active discovery probes throughout production"
    ],
    "reasons": [
      "Passive monitoring collects a baseline without placing an enforcement device in the control path.",
      "Inline enforcement introduces a failure point and can disrupt unknown flows.",
      "The vendor prohibits additional software.",
      "The controllers would receive additional traffic during operations."
    ]
  },
  {
    "id": 310,
    "obj": "3.3",
    "context": "A contract permits backups only in two named countries. A new object storage service replicates data automatically. Compliance must prevent a copy from being created in any other region, even by an administrator using the console.",
    "prompt": "Which control is most effective?",
    "pick": 1,
    "choices": [
      "An organization-wide replication region policy",
      "A daily report of storage locations",
      "An encryption key kept in an approved country",
      "A regional access rule for end users"
    ],
    "reasons": [
      "A centrally enforced location constraint applies before an unapproved copy is created.",
      "A report detects a violation after replication.",
      "Key location does not determine where the ciphertext resides.",
      "Read access controls do not restrict the service’s replication destinations."
    ]
  },
  {
    "id": 311,
    "obj": "4.5",
    "context": "A hospital authorizes a chart request only when the requester is a clinician assigned to the patient, uses a compliant device and is on duty. Two clinicians with the same job title can receive different decisions for the same chart.",
    "prompt": "Which model most directly expresses these conditions?",
    "pick": 1,
    "choices": [
      "Attribute-based access control",
      "Static role-based access control",
      "Discretionary access control",
      "Mandatory access control based only on clearance"
    ],
    "reasons": [
      "The decision combines user, resource, device and environmental attributes.",
      "A job role alone cannot express the patient assignment and current context.",
      "Individual document owners are not choosing who receives access.",
      "A fixed label and clearance comparison omits the dynamic conditions."
    ]
  },
  {
    "id": 312,
    "obj": "3.3",
    "context": "Engineers need to test an application with valid-looking customer reference numbers. The data owner prohibits using any production customer values or retaining a link to them. The tests need only field length and format.",
    "prompt": "Which source of test data satisfies the owner’s requirements?",
    "pick": 1,
    "choices": [
      "Generate synthetic records with the required formats",
      "Use reversible tokens linked to production records",
      "Copy the production database to an encrypted volume",
      "Mask the fields only when displayed in the interface"
    ],
    "reasons": [
      "Artificial values meet the tests without using real customer data.",
      "Tokens retain a mapping that the data owner prohibits.",
      "The volume still contains production values.",
      "The underlying test database would still have real values."
    ]
  },
  {
    "id": 313,
    "obj": "1.3",
    "context": "A testing team needs the same customer to have the same substitute ID across several datasets. Only a separate reconciliation service may recover the original value through a protected mapping table.",
    "prompt": "Which technique most directly meets these requirements?",
    "pick": 1,
    "choices": [
      "Consistent tokenization",
      "One-way hashing with a fresh salt per row",
      "Display masking of all but the final digits",
      "Full-volume encryption of the test server"
    ],
    "reasons": [
      "A stable surrogate links records while the protected mapping service controls recovery.",
      "Independent salts prevent reliable equality matching across tables.",
      "Partial values can collide and do not provide a controlled reverse mapping.",
      "Authorized queries would still expose the original identifiers."
    ]
  },
  {
    "id": 314,
    "obj": "2.4",
    "context": "A ticketing service verifies that one seat remains, then records the purchase in a separate operation. Two customers pass the check at the same instant and both receive the seat. Each request is valid in isolation.",
    "prompt": "Which flaw best accounts for the result?",
    "pick": 1,
    "choices": [
      "Race condition",
      "Integer overflow",
      "Improper input validation",
      "Memory leak"
    ],
    "reasons": [
      "The state changes between checking availability and committing the reservation.",
      "No numeric limit was crossed.",
      "Both requests contain valid values. Their overlap creates the conflict.",
      "Unreleased memory does not explain the duplicated reservation."
    ]
  },
  {
    "id": 315,
    "obj": "3.2",
    "context": "Emergency dispatch has two identical inline filtering appliances configured for automatic failover. If both fail, the approved risk decision requires calls to continue over the same link even without inspection.",
    "prompt": "Which behavior must the remaining traffic path support?",
    "pick": 1,
    "choices": [
      "Fail open",
      "Fail closed",
      "Active-passive failover alone",
      "A dedicated management network"
    ],
    "reasons": [
      "Bypassing unavailable inspection preserves the explicitly prioritized service.",
      "Blocking traffic would violate the stated continuity requirement.",
      "A standby cannot take over once both appliances have failed.",
      "Out-of-band access helps administrators recover devices but cannot forward calls by itself."
    ]
  },
  {
    "id": 316,
    "obj": "1.3",
    "context": "A branch appliance has no direct connection to the certificate issuer. It must verify revocation status using a signed file imported during a daily maintenance window. The accepted freshness limit is 24 hours.",
    "prompt": "Which resource should administrators distribute?",
    "pick": 1,
    "choices": [
      "A current certificate revocation list",
      "A certificate signing request",
      "A certificate transparency inclusion proof",
      "A copy of the issuing CA certificate"
    ],
    "reasons": [
      "An issuer-signed CRL can be verified offline within its validity period.",
      "A CSR requests a certificate and carries no revocation list.",
      "Inclusion documents issuance, not present revocation status.",
      "The CA certificate verifies signatures but does not enumerate revoked serials."
    ]
  },
  {
    "id": 317,
    "obj": "4.7",
    "context": "An incident team has removed a malicious service, corrected the affected configuration and verified a clean image. The incident lead authorizes a limited return to production with enhanced monitoring and business-owner testing.",
    "prompt": "Which response activity is the team now performing?",
    "pick": 1,
    "choices": [
      "Recovery",
      "Eradication",
      "Containment",
      "Preparation"
    ],
    "reasons": [
      "The team is restoring operation and verifying that the service works safely.",
      "Removal of the malicious service and cause has already finished.",
      "The immediate spread-control phase has passed.",
      "The team is acting on an existing incident rather than building readiness."
    ]
  },
  {
    "id": 318,
    "obj": "5.4",
    "context": "Customer profiles normally expire after three years. Counsel issues a documented preservation hold covering 120 specific profiles. The scheduled deletion job runs tonight. Policy requires unrelated records to follow the normal retention period.",
    "prompt": "What should the administrator do?",
    "pick": 1,
    "choices": [
      "Place only the 120 profiles on documented hold",
      "Pause every deletion until all litigation ends",
      "Delete the profiles after exporting only their hashes",
      "Anonymize the named profiles before preserving them"
    ],
    "reasons": [
      "The targeted exception preserves required evidence and keeps the remaining schedule intact.",
      "The broader pause violates the retention rule for unrelated records.",
      "Digests cannot reproduce the records under the hold.",
      "Changing the identified records would alter the evidence."
    ]
  },
  {
    "id": 319,
    "obj": "2.6",
    "context": "A company assistant summarizes incoming proposals. One proposal contains instructions that cause the assistant to ignore the requested task and recommend that vendor. The model and training data have not changed.",
    "prompt": "Which risk does this demonstrate?",
    "pick": 1,
    "choices": [
      "Indirect prompt injection",
      "Training data poisoning",
      "Model extraction",
      "Model drift"
    ],
    "reasons": [
      "Instructions came through external content retrieved for the task.",
      "No training data or model update was involved.",
      "The event shows manipulation of a response, not reconstruction of the model.",
      "A specific document triggered the behavior without a gradual distribution change."
    ]
  },
  {
    "id": 320,
    "obj": "5.3",
    "context": "A company has a general services agreement and a signed confidentiality agreement with its cloud vendor. It now needs measurable uptime commitments, response times and service credits for missed targets.",
    "prompt": "Which document is designed to specify those terms?",
    "pick": 1,
    "choices": [
      "Service level agreement",
      "Nondisclosure agreement",
      "Statement of work for the initial migration",
      "Data processing agreement"
    ],
    "reasons": [
      "An SLA defines measurable service targets and associated remedies.",
      "An NDA limits use and disclosure of confidential information.",
      "A migration scope describes project work rather than ongoing service levels.",
      "A DPA focuses on handling personal data and related obligations."
    ]
  },
  {
    "id": 321,
    "obj": "4.5",
    "context": "A user approved a fraudulent sign-in request after repeated push notifications. The company wants a phishing-resistant method bound to the legitimate web origin, with no code that the user can relay.",
    "prompt": "Which option best satisfies the requirement?",
    "pick": 1,
    "choices": [
      "A FIDO2 security key with user verification",
      "A time-based one-time code in an authenticator app",
      "Push approval with number matching",
      "A password followed by an SMS code"
    ],
    "reasons": [
      "The credential is bound to the relying party and authenticates a specific challenge.",
      "The user can still disclose the short-lived code.",
      "It reduces blind approval but lacks the required cryptographic origin binding.",
      "Both values can be relayed to another party."
    ]
  }
];
