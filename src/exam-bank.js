// Original SOC Shift scenarios. Keep IDs stable so saved attempts can resume.
// Choices are shuffled at runtime. The first `pick` choices, or the first
// option in each task, form the answer key. Null excludes a version.
export const versions = {
  "701": {
    "field": "v7",
    "quota": [
      11,
      20,
      16,
      25,
      18
    ],
    "topics": [
      [
        "Types of controls",
        "Security principles",
        "Change management",
        "Cryptographic solutions"
      ],
      [
        "Threat actors and motives",
        "Threat vectors",
        "Vulnerabilities",
        "Indicators of malicious activity",
        "Mitigation techniques"
      ],
      [
        "Architecture models",
        "Network protection",
        "Protecting data",
        "Resilience and recovery"
      ],
      [
        "Endpoint security",
        "Asset management",
        "Vulnerability management",
        "Alerting and monitoring",
        "Enterprise security controls",
        "Identity and access",
        "Automation and orchestration",
        "Incident response",
        "Investigation and evidence"
      ],
      [
        "Governance",
        "Risk management",
        "Third-party risk",
        "Compliance and privacy",
        "Audits and assessments",
        "Security awareness"
      ]
    ],
    "second": "Threats, vulnerabilities and mitigations"
  },
  "801": {
    "field": "obj",
    "quota": [
      14,
      22,
      17,
      24,
      13
    ],
    "topics": [
      [
        "Controls and security principles",
        "Change management",
        "Cryptographic solutions"
      ],
      [
        "Threats and vulnerability ratings",
        "Threat actors and motives",
        "Threat vectors",
        "Vulnerabilities and exposure",
        "Indicators of malicious activity",
        "AI risks"
      ],
      [
        "Architecture models",
        "Network protection",
        "Protecting data",
        "Resilience and recovery"
      ],
      [
        "Hardening and mitigation",
        "Asset management",
        "Vulnerability management",
        "Alerting and monitoring",
        "Identity and access",
        "Automation and orchestration",
        "Incident response",
        "Investigation and evidence"
      ],
      [
        "Governance",
        "Risk management",
        "Third-party risk",
        "Compliance and privacy",
        "Audits and assessments",
        "Security awareness"
      ]
    ],
    "second": "Threats, vulnerabilities and attacks"
  }
};

export const bank = [
  {
    "id": 0,
    "obj": "1.3",
    "prompt": "A campus software publisher is rotating its signing certificate. Assign the appropriate action to each ticket.",
    "exhibit": "MVU RELEASE DESK  /  08:10\nBuild 24.7 is ready for distribution.\nThe retired signing key may have been copied.\nEndpoints trust the campus certificate authority.",
    "tasks": [
      {
        "label": "Protect the new signing key",
        "options": [
          "Keep it in a hardware security module",
          "Include it in the installer",
          "Publish it on the update page"
        ]
      },
      {
        "label": "Let endpoints verify the build came from the publisher",
        "options": [
          "Sign the build with the new private key",
          "Encrypt the download using the public key",
          "Post an unsigned checksum beside the build"
        ]
      },
      {
        "label": "Warn clients about the retired certificate before it expires",
        "options": [
          "Request revocation from the issuing authority",
          "Remove one copy of the certificate",
          "Request a longer validity period"
        ]
      }
    ],
    "why": "A hardware security module limits private key exposure. Clients verify a signature with the public key. Revocation lets clients checking certificate status detect a compromised credential.",
    "v7": "1.4"
  },
  {
    "id": 1,
    "obj": "1.1",
    "prompt": "A registrar can view enrollment records but cannot approve a grade correction. Which part of AAA made the decision to deny approval?",
    "choices": [
      "Authorization",
      "Authentication",
      "Accounting",
      "Attestation"
    ],
    "pick": 1,
    "why": "Authorization evaluates permitted actions. Authentication establishes identity, and accounting records activity.",
    "v7": "1.2"
  },
  {
    "id": 2,
    "obj": "1.1",
    "prompt": "An intern unintentionally changes the payment destination in an approved invoice. The file stays available and no one else reads it. Which security property was lost?",
    "choices": [
      "Integrity",
      "Availability",
      "Confidentiality",
      "Resilience"
    ],
    "pick": 1,
    "why": "An unauthorized change undermines the accuracy and trustworthiness of the invoice, even when it is accidental.",
    "v7": "1.2"
  },
  {
    "id": 3,
    "obj": "1.1",
    "prompt": "A door sensor logs each opening and signals the security office. It cannot lock the door. What is its primary function?",
    "choices": [
      "Detective",
      "Preventive",
      "Corrective",
      "Directive"
    ],
    "pick": 1,
    "why": "The sensor identifies and reports events. A lock would prevent entry, while a corrective control would address damage.",
    "v7": "1.1"
  },
  {
    "id": 4,
    "obj": "1.1",
    "prompt": "A repair keeps a badge reader offline for one week. During that time, a guard checks IDs against an approved roster. Which term describes the guard’s role relative to the failed reader?",
    "choices": [
      "Compensating control",
      "Deterrent control",
      "Recovery objective",
      "Risk acceptance"
    ],
    "pick": 1,
    "why": "A compensating control supplies alternative protection when the normal safeguard cannot operate.",
    "v7": "1.1"
  },
  {
    "id": 5,
    "obj": "1.1",
    "prompt": "The library is adopting zero trust for staff access. Which two decisions best put that approach into practice?",
    "choices": [
      "Check device health before granting access",
      "Reevaluate sessions when risk signals change",
      "Trust every computer on the staff VLAN",
      "Grant an entire department permanent access",
      "Skip identity checks at the main campus"
    ],
    "pick": 2,
    "why": "Zero trust evaluates identity, device and context for a specific resource. A trusted location alone is insufficient.",
    "v7": "1.2"
  },
  {
    "id": 6,
    "obj": "1.2",
    "prompt": "A change board asks what will happen to payroll if the campus identity service restarts. What should the engineer prepare before approval?",
    "choices": [
      "An impact analysis of dependent services",
      "A quarterly access review",
      "A revised acceptable use policy",
      "An inventory of spare servers"
    ],
    "pick": 1,
    "why": "An impact analysis identifies dependencies, likely downtime and affected users before the change is authorized.",
    "v7": "1.3"
  },
  {
    "id": 7,
    "obj": "1.2",
    "prompt": "A pilot deployment fails the agreed login health check. Which document should specify exactly how to restore the previous configuration?",
    "choices": [
      "Backout plan",
      "Data retention schedule",
      "Service catalog",
      "Post-incident report"
    ],
    "pick": 1,
    "why": "A backout plan defines rollback triggers and the steps for returning to a known working version.",
    "v7": "1.3"
  },
  {
    "id": 8,
    "obj": "1.2",
    "prompt": "Two engineers disagree about which firewall rule changed during the maintenance window. Which record most directly shows the before and after values?",
    "choices": [
      "Version control diff",
      "Approved downtime notice",
      "Application availability graph",
      "Change board membership list"
    ],
    "pick": 1,
    "why": "A versioned configuration records the exact lines added and removed. Approval establishes permission, not the final contents.",
    "v7": "1.3"
  },
  {
    "id": 9,
    "obj": "1.2",
    "prompt": "A database migration cannot be safely reversed after new transactions arrive. The team tests a corrective update that preserves those transactions. Which strategy is this?",
    "choices": [
      "Fail forward",
      "Rollback",
      "Cold standby",
      "Change freeze"
    ],
    "pick": 1,
    "why": "Failing forward corrects the new state while retaining valid changes that would be lost by reverting.",
    "v7": null
  },
  {
    "id": 10,
    "obj": "1.3",
    "prompt": "A help desk laptop is stolen while powered off. Which safeguard most directly protects all locally stored files if someone removes its drive?",
    "choices": [
      "Full-disk encryption",
      "Transport encryption",
      "Database column masking",
      "A signed bootloader"
    ],
    "pick": 1,
    "why": "Full-disk encryption protects data at rest when the volume is locked and its keys are unavailable. A secure boot chain alone does not encrypt files.",
    "v7": "1.4"
  },
  {
    "id": 11,
    "obj": "1.3",
    "prompt": "A client needs a near-real-time status check for one certificate without downloading a full revocation list. Which service fits?",
    "choices": [
      "OCSP",
      "SAML",
      "RADIUS",
      "NTP"
    ],
    "pick": 1,
    "why": "The Online Certificate Status Protocol requests a status for an individual certificate from a responder.",
    "v7": "1.4"
  },
  {
    "id": 12,
    "obj": "1.3",
    "prompt": "A student portal uses a unique random salt for every password before applying a password hashing function. What effect should an auditor expect?",
    "choices": [
      "Identical passwords produce different stored values",
      "Users can recover the original password",
      "A shared password expires automatically",
      "The password travels in an encrypted tunnel"
    ],
    "pick": 1,
    "why": "A unique salt changes the input for each account. The hashing process is separate from password recovery and network transport.",
    "v7": "1.4"
  },
  {
    "id": 13,
    "obj": "1.3",
    "prompt": "A web administrator generates a key pair for a new service. What should be sent to the certificate authority to request a certificate?",
    "choices": [
      "A certificate signing request containing the public key",
      "A backup of the service private key",
      "The certificate authority’s root private key",
      "The encrypted contents of the server disk"
    ],
    "pick": 1,
    "why": "A certificate signing request carries identity information and the public key. The corresponding private key stays under the service owner’s control.",
    "v7": "1.4"
  },
  {
    "id": 14,
    "obj": "2.5",
    "prompt": "Triage three reports at the university security desk. Choose the strongest explanation for each report based on the available evidence.",
    "exhibit": "INCIDENT QUEUE  /  09:25\nA   A benefits notice on a hallway poster sends phone users to an imitation sign-in page via a QR code.\nB   The finance mailbox sent a real supplier a new bank address. Its owner denies sending the message. A new forwarding rule appeared overnight.\nC   A workstation renamed hundreds of documents and displayed a demand for payment.",
    "tasks": [
      {
        "label": "Report A",
        "options": [
          "QR phishing",
          "Voice phishing",
          "Tailgating"
        ]
      },
      {
        "label": "Report B",
        "options": [
          "Business email compromise",
          "A faulty spam filter",
          "A domain registration lapse"
        ]
      },
      {
        "label": "Report C",
        "options": [
          "Ransomware",
          "A denial of service against DNS",
          "An expired certificate"
        ]
      }
    ],
    "why": "The poster uses a QR lure. A payment diversion from a legitimate mailbox plus an unexpected rule suggests business email compromise. Large-scale file changes and a payment demand indicate ransomware.",
    "v7": "2.4"
  },
  {
    "id": 15,
    "obj": "2.1",
    "prompt": "An analyst needs one identifier to match a vendor advisory to a scanner finding for the same publicly documented software flaw. What should the analyst use?",
    "choices": [
      "CVE ID",
      "CVSS score",
      "Asset tag",
      "Risk tolerance"
    ],
    "pick": 1,
    "why": "A CVE identifies a particular published vulnerability. A CVSS score describes severity and can be shared by many flaws.",
    "v7": "4.3"
  },
  {
    "id": 16,
    "obj": "2.1",
    "prompt": "An advisory gives a flaw a severity of 9.8. What else matters most when estimating risk to the university?",
    "choices": [
      "Whether the affected component is exposed on a critical system",
      "The CVSS base score without the local configuration",
      "The age of the vendor advisory by itself",
      "How many other vulnerabilities the scanner reported"
    ],
    "pick": 1,
    "why": "Technical severity is only part of risk. Actual exposure, exploitation likelihood and business impact determine local priority.",
    "v7": "4.3"
  },
  {
    "id": 17,
    "obj": "2.1",
    "prompt": "A threat feed marks the university’s shared cloud address as suspicious. Which two checks best reduce the chance of blocking legitimate users?",
    "choices": [
      "Check when the indicator was last observed",
      "Corroborate it with local network activity",
      "Use a single report as proof of current ownership",
      "Assume the cloud tenant has a permanent address",
      "Treat the indicator confidence as a local risk rating"
    ],
    "pick": 2,
    "why": "Indicators age, and tenants may share addresses. Recent observations and independent local evidence improve confidence.",
    "v7": "4.3"
  },
  {
    "id": 18,
    "obj": "2.2",
    "prompt": "A group publicly claims responsibility for defacing a campus page to protest a proposed policy. There is no demand for payment. Which actor best fits the stated motive?",
    "choices": [
      "Hacktivist",
      "Organized crime group",
      "Accidental insider",
      "Commercial competitor"
    ],
    "pick": 1,
    "why": "The explicit political message points to ideological activism. A public claim alone still needs corroboration for attribution.",
    "v7": "2.1"
  },
  {
    "id": 19,
    "obj": "2.2",
    "prompt": "A research assistant mistakenly grants public access to a confidential dataset while trying to share it with a colleague. How should the actor initially be classified?",
    "choices": [
      "Unintentional insider",
      "External competitor",
      "Malicious insider",
      "State-sponsored operator"
    ],
    "pick": 1,
    "why": "The assistant has legitimate access and made an error. Intent distinguishes an accidental insider from one acting maliciously.",
    "v7": "2.1"
  },
  {
    "id": 20,
    "obj": "2.2",
    "prompt": "A long-running campaign quietly collects unpublished research for a foreign government and makes no ransom demand. What motive best matches these observations?",
    "choices": [
      "Espionage",
      "Extortion",
      "Notoriety",
      "Revenge"
    ],
    "pick": 1,
    "why": "Covert collection of valuable research for another government is consistent with intelligence gathering.",
    "v7": "2.1"
  },
  {
    "id": 21,
    "obj": "2.3",
    "prompt": "A caller claiming to be from payroll asks an employee to read out an approval code. Which social engineering channel is being used?",
    "choices": [
      "Vishing",
      "Smishing",
      "Watering hole",
      "Typosquatting"
    ],
    "pick": 1,
    "why": "Vishing uses a voice conversation. The employee should decline and contact payroll through a known number.",
    "v7": "2.2"
  },
  {
    "id": 22,
    "obj": "2.3",
    "prompt": "Several researchers received false sign-in prompts while visiting an industry publication that their entire department reads. The publication confirms its site was compromised. What is the likely vector?",
    "choices": [
      "Watering hole",
      "Shoulder surfing",
      "Removable media",
      "Physical impersonation"
    ],
    "pick": 1,
    "why": "A watering hole compromises a site already frequented by the target group. No direct message is necessary.",
    "v7": "2.2"
  },
  {
    "id": 23,
    "obj": "2.3",
    "prompt": "An alert appears after a legitimate vendor distributes a compromised update through its normal channel. Which trust relationship is most relevant?",
    "choices": [
      "Software supply chain",
      "Guest wireless network",
      "Building access control",
      "Employee social network"
    ],
    "pick": 1,
    "why": "Customers relied on the supplier’s normal distribution process. That upstream trust is the important part of this event.",
    "v7": "2.2"
  },
  {
    "id": 24,
    "obj": "2.3",
    "prompt": "A fake scholarship site uses a domain with two adjacent letters reversed in the college name. What technique does the domain illustrate?",
    "choices": [
      "Typosquatting",
      "DNS outage",
      "Credential expiration",
      "Brand licensing"
    ],
    "pick": 1,
    "why": "Typosquatting relies on small spelling differences that users may overlook when reading an address.",
    "v7": "2.2"
  },
  {
    "id": 25,
    "obj": "2.4",
    "prompt": "A department buys a file-sharing subscription without IT approval. Research records are stored there outside the inventory. What is the primary governance problem?",
    "choices": [
      "Shadow IT",
      "Service redundancy",
      "Vendor lock-in",
      "Capacity planning"
    ],
    "pick": 1,
    "why": "Shadow IT operates outside normal approval and oversight, so the security team may miss access reviews and retention requirements.",
    "v7": "2.2"
  },
  {
    "id": 26,
    "obj": "2.4",
    "prompt": "A legacy instrument runs software that the vendor no longer maintains. Why does the exposure persist even after IT installs every available patch?",
    "choices": [
      "Future vulnerabilities may never receive fixes",
      "Patches always disable monitoring",
      "Encryption cannot work on older hardware",
      "Unsupported products are always connected to the internet"
    ],
    "pick": 1,
    "why": "End-of-support software may stop receiving fixes. Isolation and a planned replacement can reduce this ongoing risk.",
    "v7": "2.3"
  },
  {
    "id": 27,
    "obj": "2.4",
    "prompt": "A student project stores a live application secret directly in a source file shared with the class. What should the owner do first to invalidate exposed access?",
    "choices": [
      "Revoke the exposed secret and issue a replacement",
      "Rename the project folder",
      "Remove the line in the next scheduled release",
      "Change the project owner’s screen name"
    ],
    "pick": 1,
    "why": "Removing a visible copy cannot invalidate other copies. Revocation stops further use of that secret, and its replacement belongs in managed secret storage.",
    "v7": "2.3"
  },
  {
    "id": 28,
    "obj": "2.5",
    "prompt": "At noon the storage service records thousands of successful reads from one account followed by a large outbound transfer to an unfamiliar external destination. Which event warrants investigation first?",
    "choices": [
      "Possible data exfiltration",
      "A failed backup restore",
      "A password expiration",
      "Certificate revocation"
    ],
    "pick": 1,
    "why": "The sequence links bulk access with unusual egress. Check authorization and destination ownership before declaring a breach.",
    "v7": "2.4"
  },
  {
    "id": 29,
    "obj": "2.5",
    "prompt": "A public registration site receives an abrupt surge of traffic from many unrelated networks. Bandwidth saturates and legitimate visitors time out. Which event is most consistent with these symptoms?",
    "choices": [
      "Distributed denial of service",
      "Privilege escalation",
      "Data corruption",
      "Certificate misissuance"
    ],
    "pick": 1,
    "why": "The service loses availability during a distributed traffic surge. Compare it with expected enrollment activity to rule out a legitimate spike.",
    "v7": "2.4"
  },
  {
    "id": 30,
    "obj": "2.5",
    "prompt": "A campus phone keeps asking for sign-in approval when its owner is not signing in. Which two immediate actions best protect the account?",
    "choices": [
      "Reject unexpected approvals",
      "Report the prompts through a trusted support channel",
      "Approve a prompt and change the password afterward",
      "Turn off notifications without reporting the event",
      "Wait until the next mandatory password reset"
    ],
    "pick": 2,
    "why": "Repeated unsolicited prompts can indicate MFA fatigue. Declining prevents authorization, and prompt reporting allows the security team to investigate.",
    "v7": "2.4"
  },
  {
    "id": 31,
    "obj": "2.5",
    "prompt": "A device initiates short outbound connections at exactly five-minute intervals overnight. No known maintenance job runs then. Which pattern should the analyst investigate?",
    "choices": [
      "Periodic beaconing",
      "An expired password",
      "A manual file restore",
      "A disconnected network cable"
    ],
    "pick": 1,
    "why": "Repeated callbacks at regular intervals merit investigation. Approved monitoring agents can behave similarly, so validate the initiating process.",
    "v7": "2.4"
  },
  {
    "id": 32,
    "obj": "2.6",
    "prompt": "A support assistant reads a ticket attachment and starts following instructions embedded in it instead of summarizing the ticket. What risk does this illustrate?",
    "choices": [
      "Indirect prompt injection",
      "Training data poisoning",
      "Model bias",
      "Storage exhaustion"
    ],
    "pick": 1,
    "why": "Instructions arrived through untrusted content supplied to the model at runtime. Training data poisoning occurs during model development.",
    "v7": null
  },
  {
    "id": 33,
    "obj": "2.6",
    "prompt": "An AI tutor confidently cites a campus policy that the policy office confirms never existed. Which failure best describes the response?",
    "choices": [
      "Hallucination",
      "Privilege escalation",
      "Data poisoning",
      "Session hijacking"
    ],
    "pick": 1,
    "why": "A hallucination is a plausible but unsupported output. Decisions should be checked against authoritative records.",
    "v7": null
  },
  {
    "id": 34,
    "obj": "2.6",
    "prompt": "A model trained on deliberately mislabeled help desk tickets persistently sends genuine incidents to the wrong queue. What most directly explains this behavior?",
    "choices": [
      "Training data poisoning",
      "A single misleading user prompt",
      "An expired API certificate",
      "Inadequate network bandwidth"
    ],
    "pick": 1,
    "why": "Corrupted examples influence how a model learns. A misleading prompt affects a particular interaction without necessarily altering training.",
    "v7": null
  },
  {
    "id": 35,
    "obj": "2.6",
    "prompt": "An assistant drafts tickets from records containing student IDs. Which two safeguards best limit unintended disclosure to the model provider?",
    "choices": [
      "Remove unnecessary identifiers before submission",
      "Use a service approved for that data classification",
      "Redact student identifiers from model responses only",
      "Allow the service to retain all records for retraining",
      "Keep student IDs but remove the ticket timestamps"
    ],
    "pick": 2,
    "why": "Data minimization limits what leaves the organization, and an approved service can enforce the required handling rules.",
    "v7": null
  },
  {
    "id": 36,
    "obj": "3.2",
    "prompt": "Place each system in the right network zone. The ticketing portal must accept web requests, while student records and administrative access stay private.",
    "exhibit": "NETWORK DESIGN  /  VISITOR TICKETS\nPublic zone      Screened subnet for internet-facing services\nData zone        Internal services restricted to approved applications\nManagement zone  Privileged staff on managed devices only",
    "tasks": [
      {
        "label": "Visitor-facing reverse proxy",
        "options": [
          "Public zone",
          "Data zone",
          "Management zone"
        ]
      },
      {
        "label": "Student eligibility database",
        "options": [
          "Data zone",
          "Management zone",
          "Public zone"
        ]
      },
      {
        "label": "Administrator jump host",
        "options": [
          "Management zone",
          "Public zone",
          "Data zone"
        ]
      }
    ],
    "why": "A screened subnet separates public services from internal records. A restricted data zone limits application access, and an isolated management zone keeps privileged sessions off the public path.",
    "v7": "3.2"
  },
  {
    "id": 37,
    "obj": "3.1",
    "prompt": "A college keeps regulated data on its own private cloud but sends seasonal compute jobs to a public cloud through an integrated connection. Which architecture is this?",
    "choices": [
      "Hybrid cloud",
      "Community cloud",
      "Public cloud only",
      "Single private cloud"
    ],
    "pick": 1,
    "why": "Hybrid architecture integrates distinct private and public environments. The jobs can use external capacity while the regulated records stay in the private environment.",
    "v7": "3.1"
  },
  {
    "id": 38,
    "obj": "3.1",
    "prompt": "A service runs a short function each time a transcript arrives. The provider manages runtime hosts and bills per invocation. Which model is being used?",
    "choices": [
      "Serverless computing",
      "Dedicated colocation",
      "Desktop virtualization",
      "A private physical cluster"
    ],
    "pick": 1,
    "why": "Functions triggered by events and billed by execution are a common serverless model. The customer still manages code and permissions.",
    "v7": "3.1"
  },
  {
    "id": 39,
    "obj": "3.1",
    "prompt": "A team wants identical network configurations in three regions and a reviewable history of every proposed change. What best meets both goals?",
    "choices": [
      "Version-controlled infrastructure as code",
      "Manual configuration on each console",
      "Automatic scale-out based on CPU load",
      "A daily export of traffic logs"
    ],
    "pick": 1,
    "why": "Infrastructure as code describes a desired state that can be reviewed, versioned and deployed repeatedly. Logs describe what happened after deployment.",
    "v7": "3.1"
  },
  {
    "id": 40,
    "obj": "3.1",
    "prompt": "The campus water plant uses controllers that cannot reboot during operation. Which consideration most distinguishes this environment from an office network?",
    "choices": [
      "Physical safety and process availability",
      "Support for frequent desktop upgrades",
      "Ability to host public web content",
      "The number of personal phones nearby"
    ],
    "pick": 1,
    "why": "Operational technology affects physical processes. Changes must account for safety and continuity before applying routine IT maintenance patterns.",
    "v7": "3.1"
  },
  {
    "id": 41,
    "obj": "3.2",
    "prompt": "A faculty portal needs application-layer filtering of web requests before they reach the application. Which control best fits?",
    "choices": [
      "Web application firewall",
      "Network access control",
      "Secure email gateway",
      "Disk encryption"
    ],
    "pick": 1,
    "why": "A web application firewall inspects HTTP requests against application policies. Network admission controls decide which devices can join a network.",
    "v7": "3.2"
  },
  {
    "id": 42,
    "obj": "3.2",
    "prompt": "A security sensor must observe traffic without interrupting registration if the sensor loses power. Which deployment best meets the requirement?",
    "choices": [
      "A passive IDS receiving mirrored traffic",
      "An inline IPS configured to fail closed",
      "A mandatory forward proxy",
      "An inline TLS gateway without redundancy"
    ],
    "pick": 1,
    "why": "An out-of-band sensor receives copies. Its failure removes visibility while the production path continues forwarding traffic.",
    "v7": "3.2"
  },
  {
    "id": 43,
    "obj": "3.2",
    "prompt": "Students can use only the internet from guest Wi-Fi. Which two changes provide an enforceable boundary between guests and payroll systems?",
    "choices": [
      "Place guest clients on a separate VLAN",
      "Deny guest routes to internal destinations at the firewall",
      "Assign guests a separate SSID on the staff subnet",
      "Hide the payroll server name from internal DNS",
      "Apply a lower bandwidth limit to the guest network"
    ],
    "pick": 2,
    "why": "Segmentation separates clients and firewall policy controls communication across the boundary. A different network name alone offers no such enforcement.",
    "v7": "3.2"
  },
  {
    "id": 44,
    "obj": "3.2",
    "prompt": "Researchers require a network with no physical or wireless link to any other network. Which design meets that precise requirement?",
    "choices": [
      "Air-gapped network",
      "Private VLAN on a shared switch",
      "Encrypted overlay network",
      "Site-to-site VPN"
    ],
    "pick": 1,
    "why": "An air gap removes communication links to other networks. A virtual segment or encrypted tunnel still uses connected infrastructure.",
    "v7": "3.2"
  },
  {
    "id": 45,
    "obj": "3.3",
    "prompt": "A cashier needs to recognize a returning card without storing its number. A secure vault maps a substitute value back to the real number. What is this technique?",
    "choices": [
      "Tokenization",
      "Data masking",
      "Hash verification",
      "Storage replication"
    ],
    "pick": 1,
    "why": "Tokenization exchanges sensitive values for substitutes. The vault maintains the association, while masking changes what someone sees.",
    "v7": "3.3"
  },
  {
    "id": 46,
    "obj": "3.3",
    "prompt": "A support dashboard displays only the last four characters of each student ID. Authorized staff can open a separate protected view of the original. What does the dashboard use?",
    "choices": [
      "Data masking",
      "Data destruction",
      "Database replication",
      "Full-disk encryption"
    ],
    "pick": 1,
    "why": "Masking hides selected characters in a view while preserving the underlying value for authorized workflows.",
    "v7": "3.3"
  },
  {
    "id": 47,
    "obj": "3.3",
    "prompt": "A sponsor requires all copies of a research dataset to stay inside a specified country. Which two locations need to be checked first?",
    "choices": [
      "The primary storage region",
      "The disaster recovery replica region",
      "The vendor’s location of incorporation",
      "The campus office that approved the agreement",
      "The country in which the encryption software was written"
    ],
    "pick": 2,
    "why": "Residency requirements apply to places where copies reside. Replicas, archives and backups need the same location checks as primary storage.",
    "v7": "3.3"
  },
  {
    "id": 48,
    "obj": "3.3",
    "prompt": "A team wants to stop messages containing restricted student records before they leave the email gateway. Which control is purpose-built for this task?",
    "choices": [
      "Data loss prevention",
      "Certificate pinning",
      "Geographic load balancing",
      "Storage deduplication"
    ],
    "pick": 1,
    "why": "Data loss prevention can classify outbound content and block or quarantine messages based on handling rules.",
    "v7": "3.3"
  },
  {
    "id": 49,
    "obj": "3.4",
    "prompt": "Admissions can tolerate losing at most 15 minutes of transactions. Which target describes that requirement?",
    "choices": [
      "A 15-minute RPO",
      "A 15-minute RTO",
      "A 15-minute MTTR",
      "A 15-minute MTBF"
    ],
    "pick": 1,
    "why": "Recovery point objective measures acceptable data loss in time. Recovery time objective measures acceptable downtime.",
    "v7": "5.2"
  },
  {
    "id": 50,
    "obj": "3.4",
    "prompt": "A recovery site already has power, servers and baseline software but needs current data restored before it can take traffic. Which type is it?",
    "choices": [
      "Warm site",
      "Cold site",
      "Hot site",
      "Active-active site"
    ],
    "pick": 1,
    "why": "A warm site has equipment and some configuration ready. A hot site is kept much closer to immediate operation.",
    "v7": "3.4"
  },
  {
    "id": 51,
    "obj": "3.4",
    "prompt": "A nightly backup job reports success. Which activity provides the strongest evidence that the student portal can actually be recovered?",
    "choices": [
      "Restore into an isolated environment and verify representative transactions",
      "Compare the sizes of two backup files",
      "Review the storage vendor invoice",
      "Read the backup job’s exit code again"
    ],
    "pick": 1,
    "why": "A restore exercise tests media, dependencies and application behavior together. Job success alone cannot show that a restored service works.",
    "v7": "3.4"
  },
  {
    "id": 52,
    "obj": "3.4",
    "prompt": "Both network connections from a data center enter through the same underground conduit. One excavation cuts both. What design change addresses the root cause?",
    "choices": [
      "Route redundant links through physically diverse paths",
      "Double the bandwidth of both links",
      "Add a third fiber to the same conduit",
      "Use different IP address ranges on each link"
    ],
    "pick": 1,
    "why": "Redundancy helps only if independent paths do not share the same point of failure. Physical route diversity addresses the excavation risk.",
    "v7": "3.4"
  },
  {
    "id": 53,
    "obj": "4.8",
    "prompt": "Review the sign-in and mail records. Reconstruct what happened without assuming that a blocked event succeeded.",
    "exhibit": "ALL EVENTS IN UTC  /  CASE 184\n07:41   rlee     New browser   Sign-in blocked by MFA\n07:45   mkim     Managed PC    Sign-in allowed on campus\n07:49   rlee     New browser   MFA approved, session R17\n07:51   rlee     Session R17   Forward all mail to external address\n07:58   rlee     Help desk     User denies creating any rule",
    "tasks": [
      {
        "label": "Account to investigate first",
        "options": [
          "rlee",
          "mkim",
          "Both accounts equally"
        ]
      },
      {
        "label": "First evidence of a successful suspicious sign-in",
        "options": [
          "07:49 UTC",
          "07:41 UTC",
          "07:51 UTC"
        ]
      },
      {
        "label": "Records to inspect for messages sent by the new rule",
        "options": [
          "Mail trace and mailbox audit records",
          "Building entry logs",
          "Wireless signal strength reports"
        ]
      }
    ],
    "why": "The first attempt was blocked. The allowed session R17 created the disputed forwarding rule two minutes later. Message traces and mailbox audit records help establish what actually left the organization.",
    "v7": "4.9"
  },
  {
    "id": 54,
    "obj": "4.5",
    "prompt": "Assign the least access needed for each approved request. Accounts must remain individually attributable.",
    "exhibit": "ACCESS CATALOG  /  LIBRARY SYSTEMS\nReader     View inventory only\nClerk      View inventory and process loans\nMaintainer Install service updates\nAuditor    View change history only",
    "tasks": [
      {
        "label": "Volunteer checking shelf counts",
        "options": [
          "Reader",
          "Clerk",
          "Maintainer",
          "Auditor"
        ]
      },
      {
        "label": "Cashier processing loans",
        "options": [
          "Clerk",
          "Reader",
          "Auditor",
          "Maintainer"
        ]
      },
      {
        "label": "Vendor installing one approved patch tonight",
        "options": [
          "Time-limited named Maintainer access",
          "Permanent shared Maintainer login",
          "Permanent named Reader access",
          "A copy of the librarian’s account"
        ]
      }
    ],
    "why": "The Reader role covers shelf counts. Clerks can process loans. A short-lived named maintenance grant supports the approved work while preserving attribution and limiting exposure.",
    "v7": "4.6"
  },
  {
    "id": 55,
    "obj": "4.1",
    "prompt": "Student kiosks should run only three signed applications. Which endpoint control most directly enforces this policy?",
    "choices": [
      "Application allowlisting",
      "Full-disk encryption",
      "Remote wipe",
      "An inactivity lock"
    ],
    "pick": 1,
    "why": "An allowlist permits specifically approved software and denies unlisted applications. Encryption and screen locks cover other risks.",
    "v7": "4.1"
  },
  {
    "id": 56,
    "obj": "4.1",
    "prompt": "A campus-owned tablet containing offline student files is missing. It still checks in with the device management service. Policy requires removing its data immediately. Which action best fits?",
    "choices": [
      "Issue a managed remote wipe",
      "Request updated inventory details",
      "Disable screen rotation",
      "Change the Wi-Fi name"
    ],
    "pick": 1,
    "why": "A managed remote wipe removes local data when the device receives the command. The team should verify completion and continue the incident process.",
    "v7": "4.1"
  },
  {
    "id": 57,
    "obj": "4.1",
    "prompt": "A new server image includes unnecessary services and sample user accounts. Which two steps reduce its attack surface before deployment?",
    "choices": [
      "Disable unused services",
      "Remove unnecessary sample accounts",
      "Enable additional roles for future requests",
      "Use an unchanged vendor configuration in all departments",
      "Allow direct administrative access from every VLAN"
    ],
    "pick": 2,
    "why": "Reducing exposed services and unused identities removes unnecessary ways to access the system. This is part of baseline hardening.",
    "v7": "4.1"
  },
  {
    "id": 58,
    "obj": "4.2",
    "prompt": "A department reports a missing laptop. Which record best connects the physical asset to the employee responsible for it?",
    "choices": [
      "Serial number and signed assignment history",
      "IP address from a guest network",
      "Manufacturer model name",
      "A list of purchased software licenses"
    ],
    "pick": 1,
    "why": "A serial number identifies the device and assignment history shows custody. A model can describe many devices.",
    "v7": "4.2"
  },
  {
    "id": 59,
    "obj": "4.2",
    "prompt": "Encrypted drives are being retired under a policy that requires proof of sanitization. Which evidence best supports closing the disposal tickets?",
    "choices": [
      "Verified sanitization records tied to drive serial numbers",
      "A screenshot showing an empty desktop",
      "A purchase order for replacements",
      "A photograph of the shipping boxes"
    ],
    "pick": 1,
    "why": "Verification linked to each asset demonstrates that the approved method was completed. A missing file listing alone is weak evidence.",
    "v7": "4.2"
  },
  {
    "id": 60,
    "obj": "4.3",
    "prompt": "An actively exploited flaw affects a public payment portal. An even higher severity flaw affects a powered-down training image. With one maintenance window available, what is the best priority?",
    "choices": [
      "Address the exposed payment portal first",
      "Always start with the highest base score",
      "Update the training image first because it is easier",
      "Wait until both can be patched together"
    ],
    "pick": 1,
    "why": "Active exploitation, reachability and business impact make the payment portal the immediate risk. The training image still needs remediation before reuse.",
    "v7": "4.3"
  },
  {
    "id": 61,
    "obj": "4.3",
    "prompt": "A vulnerability ticket says the upgrade is complete. Which step provides the strongest independent evidence for closure?",
    "choices": [
      "Reassess the affected asset and verify the corrected version",
      "Check that the ticket has an assignee",
      "Record the planned upgrade date",
      "Close all tickets for the same vendor"
    ],
    "pick": 1,
    "why": "Validation checks the resulting state on the affected system. Scheduling and self-reporting alone do not confirm remediation.",
    "v7": "4.3"
  },
  {
    "id": 62,
    "obj": "4.3",
    "prompt": "An analyst confirms that a scanner flagged a package because its version label was unchanged after the vendor backported a fix. Which classification fits the finding?",
    "choices": [
      "False positive",
      "True positive",
      "False negative",
      "True negative"
    ],
    "pick": 1,
    "why": "The tool reported a vulnerability that the validated patch had already addressed. Document the evidence so future reviews can distinguish the exception.",
    "v7": "4.3"
  },
  {
    "id": 63,
    "obj": "4.4",
    "prompt": "An analyst wants one timeline that correlates sign-ins, endpoint detections and firewall events across hundreds of devices. Which platform best meets the need?",
    "choices": [
      "SIEM",
      "Mobile device management",
      "Public key infrastructure",
      "Network load balancer"
    ],
    "pick": 1,
    "why": "Security information and event management brings together and correlates log events from different sources.",
    "v7": "4.4"
  },
  {
    "id": 64,
    "obj": "4.4",
    "prompt": "Hundreds of expected backup notifications bury urgent alerts every night. What is the best tuning change?",
    "choices": [
      "Scope a suppression to the known job, identity and approved time window",
      "Disable all nighttime monitoring",
      "Delete the backup log source",
      "Raise every alert to critical priority"
    ],
    "pick": 1,
    "why": "A narrow rule limits repetitive noise while keeping unusual times, accounts and failures visible. Retain the underlying records.",
    "v7": "4.4"
  },
  {
    "id": 65,
    "obj": "4.4",
    "prompt": "An intruder edits a configuration file on a monitored server. Which control can report a difference from the last approved copy?",
    "choices": [
      "File integrity monitoring",
      "Network time synchronization",
      "Federated sign-in",
      "Disk capacity monitoring"
    ],
    "pick": 1,
    "why": "File integrity monitoring compares protected files with a trusted baseline and can alert when their contents change.",
    "v7": "4.4"
  },
  {
    "id": 66,
    "obj": "4.5",
    "prompt": "A registrar moves to athletics and keeps permissions from both departments for six months. Which problem should an access review identify?",
    "choices": [
      "Privilege creep",
      "Identity federation",
      "Single sign-on",
      "Mandatory access control"
    ],
    "pick": 1,
    "why": "Privilege creep is the accumulation of unneeded rights. A role change should include removing access that no longer supports the job.",
    "v7": "4.6"
  },
  {
    "id": 67,
    "obj": "4.5",
    "prompt": "Access to a research file depends on the employee’s clearance, project membership and device compliance at the time of the request. Which model fits?",
    "choices": [
      "Attribute-based access control",
      "Discretionary access control by the owner",
      "Role-based access using job title alone",
      "A shared local account"
    ],
    "pick": 1,
    "why": "Attribute-based decisions evaluate multiple subject, object and environment properties. Here the result changes with device posture as well as membership.",
    "v7": "4.6"
  },
  {
    "id": 68,
    "obj": "4.5",
    "prompt": "A campus wants students to use their existing university sign-in at an external journal service without sharing campus passwords with that service. What is the best design?",
    "choices": [
      "Federation with the university identity provider",
      "Manual password synchronization by email",
      "A shared journal account for all students",
      "One local journal password stored on a public kiosk"
    ],
    "pick": 1,
    "why": "Federation lets the service trust a signed identity assertion or token from the university, keeping password handling with the identity provider.",
    "v7": "4.6"
  },
  {
    "id": 69,
    "obj": "4.6",
    "prompt": "A security team wants phishing reports to trigger message enrichment, ticket creation and a human approval step before quarantine. What best coordinates these tools?",
    "choices": [
      "A SOAR playbook",
      "A static asset list",
      "A certificate revocation list",
      "A quarterly risk report"
    ],
    "pick": 1,
    "why": "Security orchestration, automation and response connects multiple tools into a workflow and can include a human decision before disruptive actions.",
    "v7": "4.7"
  },
  {
    "id": 70,
    "obj": "4.6",
    "prompt": "An automation could isolate hundreds of workstations if a detection is misclassified. Which two protections most directly limit accidental disruption?",
    "choices": [
      "Require approval for bulk actions",
      "Stop execution above a defined device threshold",
      "Automatically retry every failure without a limit",
      "Evaluate the detection’s severity after isolation",
      "Authorize every isolation using a shared administrator account"
    ],
    "pick": 2,
    "why": "Approval gates and limits on the number of affected systems bound the impact of a faulty automation rule.",
    "v7": "4.7"
  },
  {
    "id": 71,
    "obj": "4.7",
    "prompt": "A confirmed compromised workstation is actively spreading harmful files to shared storage. The response plan authorizes endpoint isolation. What should the responder prioritize?",
    "choices": [
      "Isolate the workstation to contain spread",
      "Complete the final after-action report",
      "Return the workstation to the user",
      "Wait for the next scheduled patch cycle"
    ],
    "pick": 1,
    "why": "Containment limits ongoing damage. Preserve relevant evidence while following the response plan before eradication and controlled recovery.",
    "v7": "4.8"
  },
  {
    "id": 72,
    "obj": "4.7",
    "prompt": "After isolating an infected endpoint, the team removes the malicious software and corrects the condition that allowed it to persist. Which phase is this?",
    "choices": [
      "Eradication",
      "Preparation",
      "Detection",
      "Lessons learned"
    ],
    "pick": 1,
    "why": "Eradication removes the cause and remaining harmful components. Recovery then returns a verified system to service.",
    "v7": "4.8"
  },
  {
    "id": 73,
    "obj": "4.7",
    "prompt": "A response team restores service but discovers that outdated contact information delayed escalation by an hour. Where should it assign an owner to correct that process?",
    "choices": [
      "A lessons-learned review",
      "An evidence transfer log",
      "The initial alert message",
      "A malware quarantine rule"
    ],
    "pick": 1,
    "why": "Post-incident review turns observed problems into tracked improvements for future preparation and response.",
    "v7": "4.8"
  },
  {
    "id": 74,
    "obj": "4.8",
    "prompt": "A workstation clock is seven minutes fast. Its log records a download at 14:12. The server uses accurate time in the same zone. Which server time should be correlated first?",
    "choices": [
      "14:05",
      "14:19",
      "14:12",
      "13:58"
    ],
    "pick": 1,
    "why": "Subtract the seven-minute offset from the fast clock. Document normalization separately so the original evidence remains intact.",
    "v7": "4.9"
  },
  {
    "id": 75,
    "obj": "4.8",
    "prompt": "A responder needs to determine which domain a workstation looked up and how much traffic it later sent to the resolved address. Which two records best answer these questions?",
    "choices": [
      "DNS resolver logs",
      "Network flow records",
      "Endpoint application inventory",
      "Network address assignment history alone",
      "Wireless controller association records alone"
    ],
    "pick": 2,
    "why": "DNS records associate a name with an address. Flow records show endpoints, timing and byte counts. A lookup alone does not prove data transfer.",
    "v7": "4.9"
  },
  {
    "id": 76,
    "obj": "4.8",
    "prompt": "A forensic drive changes hands twice during an investigation. Which record should document each handler, time and reason for transfer?",
    "choices": [
      "Chain of custody",
      "Risk register",
      "Software bill of materials",
      "Firewall rule history"
    ],
    "pick": 1,
    "why": "Chain of custody tracks possession and handling of evidence from collection through storage, analysis and disposition.",
    "v7": "4.9"
  },
  {
    "id": 77,
    "obj": "5.2",
    "prompt": "Complete a risk register entry for a failed media storage array. Use the provided estimates and choose the correct treatment decision.",
    "exhibit": "MEDIA LAB  /  RISK R-12\nReplacement value     $60,000\nLoss per event        40% of value\nExpected frequency    Once every 4 years\nProposed control      Redundant storage to reduce loss",
    "tasks": [
      {
        "label": "Loss from one event (SLE)",
        "options": [
          "$24,000",
          "$15,000",
          "$6,000",
          "$60,000"
        ]
      },
      {
        "label": "Expected loss per year (ALE)",
        "options": [
          "$6,000",
          "$24,000",
          "$96,000",
          "$15,000"
        ]
      },
      {
        "label": "Treatment if the control is installed",
        "options": [
          "Mitigation",
          "Acceptance",
          "Transfer",
          "Avoidance"
        ]
      }
    ],
    "why": "Multiply $60,000 by 0.40 for a single loss of $24,000. Once every four years gives an annual rate of 0.25, so expected annual loss is $6,000. Redundancy reduces impact while the activity continues.",
    "v7": "5.2"
  },
  {
    "id": 78,
    "obj": "5.1",
    "prompt": "The security office needs a mandatory, measurable requirement for minimum managed-device configurations under a broad security policy. Which document should it publish?",
    "choices": [
      "A standard",
      "A guideline",
      "A meeting agenda",
      "A vendor questionnaire"
    ],
    "pick": 1,
    "why": "A standard defines specific mandatory requirements. A guideline recommends a practice, and a procedure explains how to carry out a task.",
    "v7": "5.1"
  },
  {
    "id": 79,
    "obj": "5.1",
    "prompt": "A department wants to change the sensitivity classification of its research dataset. Which role normally has business authority to approve that classification?",
    "choices": [
      "Data owner",
      "Backup operator",
      "Network technician",
      "External auditor"
    ],
    "pick": 1,
    "why": "The owner makes business decisions about classification and use. Custodians implement safeguards according to those decisions.",
    "v7": "5.1"
  },
  {
    "id": 80,
    "obj": "5.2",
    "prompt": "After the university implements new controls, some exposure remains. Which risk should the business owner review before accepting the remaining exposure?",
    "choices": [
      "Residual risk",
      "Inherent risk",
      "Transferred ownership",
      "Annual revenue"
    ],
    "pick": 1,
    "why": "Residual risk is the exposure left after controls operate. Inherent risk describes the exposure before those controls.",
    "v7": "5.2"
  },
  {
    "id": 81,
    "obj": "5.2",
    "prompt": "A control would reduce annualized loss expectancy from $18,000 to $5,000 and cost $8,000 per year. Ignoring other benefits and costs, what is its estimated net annual benefit?",
    "choices": [
      "$5,000",
      "$13,000",
      "$10,000",
      "$3,000"
    ],
    "pick": 1,
    "why": "The expected reduction in loss is $13,000. Subtracting the annual control cost of $8,000 leaves $5,000 in estimated net benefit.",
    "v7": "5.2"
  },
  {
    "id": 82,
    "obj": "5.3",
    "prompt": "A new payroll vendor promises 99.95% monthly availability and a four-hour response for urgent incidents. Where should these measurable service targets appear?",
    "choices": [
      "Service level agreement",
      "Non-disclosure agreement",
      "Acceptable use policy",
      "Data classification standard"
    ],
    "pick": 1,
    "why": "A service level agreement establishes measurable performance targets. A non-disclosure agreement addresses confidentiality.",
    "v7": "5.3"
  },
  {
    "id": 83,
    "obj": "5.3",
    "prompt": "A university must be able to inspect a provider’s controls throughout a contract. Which clause most directly grants that capability?",
    "choices": [
      "Right to audit",
      "Automatic renewal",
      "Service credits",
      "Price adjustment"
    ],
    "pick": 1,
    "why": "A right-to-audit clause specifies the customer’s ability to assess compliance and inspect relevant evidence during the relationship.",
    "v7": "5.3"
  },
  {
    "id": 84,
    "obj": "5.4",
    "prompt": "The records office issues a valid legal hold concerning a project whose files normally expire tomorrow. What should the data custodian do?",
    "choices": [
      "Suspend disposal of covered records and document their preservation",
      "Run the routine deletion and retain only the deletion log",
      "Publish the records so all staff can preserve them",
      "Delete any copy created before the hold date"
    ],
    "pick": 1,
    "why": "A hold preserves records within its stated scope. The team should follow the authorized hold process until it is released.",
    "v7": "5.4"
  },
  {
    "id": 85,
    "obj": "5.4",
    "prompt": "A college selects why and how student addresses will be used. A mailing vendor processes them only on the college’s documented instructions. Which role best describes the mailing vendor?",
    "choices": [
      "Data processor",
      "Data controller",
      "Independent auditor",
      "Business risk owner"
    ],
    "pick": 1,
    "why": "The processor handles data on the controller’s behalf. In this scenario the college determines the purposes and means of processing.",
    "v7": "5.4"
  },
  {
    "id": 86,
    "obj": "5.5",
    "prompt": "An independent assessor wants evidence that quarterly access reviews actually operated throughout last year. Which evidence is most persuasive?",
    "choices": [
      "Dated sign-offs and remediation tickets sampled from all four quarters",
      "An unsigned access review template",
      "A policy that requires quarterly reviews",
      "A proposed schedule for next year"
    ],
    "pick": 1,
    "why": "Records of execution and follow-up demonstrate operating effectiveness over time. A policy alone describes the intended process.",
    "v7": "5.5"
  },
  {
    "id": 87,
    "obj": "5.5",
    "prompt": "A team compares deployed security controls with a target framework and lists missing safeguards for a remediation plan. Which assessment is this?",
    "choices": [
      "Gap analysis",
      "Disaster recovery exercise",
      "Threat intelligence collection",
      "Business impact analysis"
    ],
    "pick": 1,
    "why": "Gap analysis compares current and desired states. A business impact analysis focuses on how service disruption affects the organization.",
    "v7": "5.5"
  },
  {
    "id": 88,
    "obj": "5.6",
    "prompt": "A message from a familiar supplier requests an urgent bank account change. Which two employee actions best address payment diversion risk?",
    "choices": [
      "Call a known supplier contact using the approved directory",
      "Obtain the required independent payment-change approval",
      "Use only the phone number in the new email",
      "Reply to the message asking if it is legitimate",
      "Bypass verification because the invoice amount is correct"
    ],
    "pick": 2,
    "why": "Independent verification avoids relying on a potentially compromised channel. Dual approval adds a separate check before money moves.",
    "v7": "5.6"
  },
  {
    "id": 89,
    "obj": "5.6",
    "prompt": "A training team wants evidence that employees have become faster at raising suspicious email alerts. Which metric most directly tests that goal?",
    "choices": [
      "Median time from delivery to the first valid report",
      "Number of posters in each hallway",
      "Percentage of staff assigned a course",
      "Total number of slides presented"
    ],
    "pick": 1,
    "why": "Delivery-to-report time measures the behavior being trained. Compare equivalent exercises and track report rates too, so missed messages stay visible.",
    "v7": "5.6"
  },
  {
    "id": 90,
    "obj": "4.1",
    "prompt": "A legacy laboratory analyzer cannot be patched until a vendor visit. It only needs to send readings to one collector. What reduces exposure while keeping the lab operational?",
    "choices": [
      "Isolate it and allow only the required collector traffic",
      "Move the analyzer onto the general staff network",
      "Stop collecting its logs during the delay",
      "Add a second unrestricted network connection"
    ],
    "pick": 1,
    "why": "Segmentation and narrowly scoped access contain exposure during the exception. Record a deadline for remediation.",
    "v7": "2.5"
  },
  {
    "id": 91,
    "obj": "4.1",
    "prompt": "After a contractor’s last shift, the help desk disables the account and preserves its activity records. What mitigation is demonstrated?",
    "choices": [
      "Account deprovisioning",
      "Identity federation",
      "Certificate enrollment",
      "Security orchestration"
    ],
    "pick": 1,
    "why": "Disabling access when the relationship ends reduces exposure from stale accounts. Retaining audit history supports later investigations.",
    "v7": "2.5"
  },
  {
    "id": 92,
    "obj": "4.1",
    "prompt": "A receptionist only needs to schedule room access. Which change most directly implements least privilege?",
    "choices": [
      "Assign the room scheduler role only",
      "Issue a shared facilities administrator account",
      "Require a longer password for the existing admin role",
      "Audit the existing administrative privileges monthly"
    ],
    "pick": 1,
    "why": "A narrower role removes unnecessary capabilities now. Authentication and auditing do not reduce the rights already granted.",
    "v7": "2.5"
  },
  {
    "id": 93,
    "obj": "4.1",
    "prompt": "A device must satisfy baseline checks before joining the staff network. Noncompliant devices should reach only remediation services. What best meets the requirement?",
    "choices": [
      "Network access control with a quarantine segment",
      "A perimeter web application firewall",
      "Endpoint backup with a local recovery partition",
      "A VPN that admits every valid employee password"
    ],
    "pick": 1,
    "why": "Network access control can evaluate endpoint posture and place a noncompliant device into a constrained network.",
    "v7": "2.5"
  },
  {
    "id": 94,
    "obj": "4.1",
    "prompt": "A campus wants a record of unauthorized changes to its approved server settings and a way to restore them automatically. Which approach fits?",
    "choices": [
      "Enforce a managed configuration baseline",
      "Purchase a higher-bandwidth network connection",
      "Consolidate all servers into one subnet",
      "Increase the retention period for email"
    ],
    "pick": 1,
    "why": "Configuration management can detect and remediate drift from a tested baseline. It should log changes and honor approved exceptions.",
    "v7": "2.5"
  },
  {
    "id": 95,
    "obj": "4.1",
    "prompt": "Which two controls most directly reduce the chance of an infected endpoint reaching unrelated departments?",
    "choices": [
      "Apply interdepartmental firewall rules",
      "Restrict peer-to-peer traffic with host firewalls",
      "Extend the endpoint event log retention period",
      "Send connection events to a central collector",
      "Increase the frequency of scheduled patch reports"
    ],
    "pick": 2,
    "why": "Network boundaries and endpoint filtering reduce unnecessary lateral connectivity. Additional log retention improves investigation but does not stop connections.",
    "v7": "2.5"
  },
  {
    "id": 96,
    "obj": "4.1",
    "prompt": "Mail from an approved domain passes SPF at an authorized relay, but its visible From domain differs from the authenticated domain. Which policy checks alignment and tells receivers how to handle failures?",
    "choices": [
      "DMARC",
      "DKIM alone",
      "SPF alone",
      "DNSSEC"
    ],
    "pick": 1,
    "why": "DMARC checks alignment with the visible From domain using authenticated SPF or DKIM results and publishes a handling policy.",
    "v7": "4.5"
  },
  {
    "id": 97,
    "obj": "4.1",
    "prompt": "A facilities team needs to restrict lobby internet access by website category and retain web access logs. Which service best fits?",
    "choices": [
      "A secure web gateway",
      "An inbound load balancer",
      "A database activity monitor",
      "A password vault"
    ],
    "pick": 1,
    "why": "A secure web gateway can evaluate outbound browsing against categories and log decisions. A load balancer distributes inbound requests.",
    "v7": "4.5"
  },
  {
    "id": 98,
    "obj": "5.1",
    "prompt": "The university dean wants to know who is accountable for each security-related change and who only needs a status update. What is most useful?",
    "choices": [
      "A RACI matrix",
      "A recovery time objective",
      "A vulnerability severity score",
      "A data retention schedule"
    ],
    "pick": 1,
    "why": "A RACI matrix distinguishes those responsible, accountable, consulted and informed for a task.",
    "v7": "5.1"
  },
  {
    "id": 99,
    "obj": "5.2",
    "prompt": "A faculty system must be back online by 12:00 after failing at 09:00. The last acceptable recovery point is 08:45. Which pair meets both limits?",
    "choices": [
      "RTO 3 hours and RPO 15 minutes",
      "RTO 15 minutes and RPO 3 hours",
      "RTO 3 hours and RPO 3 hours",
      "RTO 15 hours and RPO 45 minutes"
    ],
    "pick": 1,
    "why": "The outage window is three hours. The difference between the failure and the last acceptable data point is fifteen minutes.",
    "v7": "5.2"
  },
  {
    "id": 100,
    "obj": "5.2",
    "prompt": "A team stops collecting personal phone numbers because the service has no need for them. Which treatment removes the exposure associated with storing those numbers?",
    "choices": [
      "Avoidance",
      "Acceptance",
      "Transfer",
      "Risk sharing"
    ],
    "pick": 1,
    "why": "Eliminating the activity removes that particular source of exposure. Accepting the risk would leave it in place.",
    "v7": "5.2"
  },
  {
    "id": 101,
    "obj": "5.3",
    "prompt": "A vendor will stop hosting student documents next month. Which two actions matter most for secure offboarding after the university confirms a complete export?",
    "choices": [
      "Revoke vendor integrations and access",
      "Obtain evidence of the agreed data disposal",
      "Leave service access active until the next review",
      "Accept a verbal promise to delete the primary copy",
      "Rely on a previous third-party attestation alone"
    ],
    "pick": 2,
    "why": "Revoke access paths and verify secure disposition under the agreement, including any retention obligations.",
    "v7": "5.3"
  },
  {
    "id": 102,
    "obj": "5.4",
    "prompt": "An assessor finds that archived applicant records remain indefinitely despite a documented two-year limit. No holds or exceptions apply. What should the records team implement?",
    "choices": [
      "Disposition rules tied to the approved retention schedule",
      "A new indefinite backup tier",
      "A new confidentiality label with the same retention",
      "A separate archive with no expiration"
    ],
    "pick": 1,
    "why": "Retention and disposition controls move or remove records when their authorized lifetime ends. Additional copies can extend the exposure.",
    "v7": "5.4"
  },
  {
    "id": 103,
    "obj": "5.6",
    "prompt": "After a simulated fraud exercise, most employees recognize suspicious emails, but few know where to send them. Which response addresses the measured gap?",
    "choices": [
      "Practice reporting through a clearly labeled reporting button",
      "Add another lecture on identifying unusual spelling",
      "Require a longer password for the email account",
      "Increase the length of the annual policy manual"
    ],
    "pick": 1,
    "why": "The missing skill is submitting a report. Hands-on rehearsal with the correct channel targets that specific behavior.",
    "v7": "5.6"
  },
  {
    "id": 104,
    "obj": "1.1",
    "prompt": "A finance system requires the employee who prepares a refund to be different from the one who approves it. Which principle most directly reduces the chance of a single employee committing fraud?",
    "choices": [
      "Separation of duties",
      "Job rotation",
      "Least functionality",
      "Data minimization"
    ],
    "pick": 1,
    "why": "Separating preparation from approval ensures that one person cannot complete both sides of the transaction.",
    "v7": "1.2"
  },
  {
    "id": 105,
    "obj": "1.3",
    "prompt": "A signed archive verifies correctly against a trusted publisher key, but the file is readable by anyone. Which two assurances does signature verification support?",
    "choices": [
      "Integrity of the signed contents",
      "Authenticity of the signer under the trusted key",
      "Confidentiality of every document",
      "Continuous service availability",
      "Guaranteed safety of all included software"
    ],
    "pick": 2,
    "why": "A valid signature links the signed bytes to the private key holder and detects modification. It does not encrypt the contents or establish that the software is safe.",
    "v7": "1.4"
  },
  {
    "id": 106,
    "obj": "2.4",
    "prompt": "Two simultaneous reservations both pass a check for the last available seat before either is recorded. Which software weakness best describes the result?",
    "choices": [
      "Race condition",
      "Insecure default password",
      "Expired certificate",
      "Excessive log retention"
    ],
    "pick": 1,
    "why": "The outcome depends on timing between checking and updating shared state. An atomic reservation prevents both clients from claiming one seat.",
    "v7": "2.3"
  },
  {
    "id": 107,
    "obj": "2.5",
    "prompt": "An account appears to sign in from two distant countries within six minutes. What should the analyst verify before escalating this as confirmed compromise?",
    "choices": [
      "Whether an approved VPN explains either address",
      "Whether both browsers negotiate modern TLS",
      "Whether the account is subject to a quarterly review",
      "Whether both log entries have the same retention policy"
    ],
    "pick": 1,
    "why": "Impossible travel is a useful signal, but VPN exits and geolocation errors can make legitimate sessions appear far apart.",
    "v7": "2.4"
  },
  {
    "id": 108,
    "obj": "3.1",
    "prompt": "A cloud provider maintains the physical hosts and hypervisor. The university administers each guest operating system and installs its applications. Which service model fits?",
    "choices": [
      "Infrastructure as a service",
      "Software as a service",
      "A fully managed application platform",
      "A managed identity directory"
    ],
    "pick": 1,
    "why": "In IaaS the customer typically maintains guest systems and applications. The provider maintains the underlying physical and virtualization layers.",
    "v7": "3.1"
  },
  {
    "id": 109,
    "obj": "3.4",
    "prompt": "A building has a generator that needs 45 seconds to stabilize after an outage. What best keeps the servers running during that gap?",
    "choices": [
      "An uninterruptible power supply",
      "A second network uplink",
      "An off-site data archive",
      "An extra circuit on the same failed source"
    ],
    "pick": 1,
    "why": "A UPS supplies immediate temporary power until a generator takes over or a safe shutdown is possible.",
    "v7": "3.4"
  }
];
