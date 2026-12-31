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
  }
];
