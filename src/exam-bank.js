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
  },
  {
    "id": 110,
    "obj": "1.1",
    "prompt": "A dean says she never approved a contract. The contract carries her digital signature, and it verifies against her certificate. Which security goal does this support?",
    "choices": [
      "Non-repudiation",
      "Availability",
      "Confidentiality",
      "Redundancy"
    ],
    "pick": 1,
    "why": "Non-repudiation means someone cannot credibly deny an action. Only her private key could have made that signature. Confidentiality is about who can read the contract.",
    "v7": "1.2"
  },
  {
    "id": 111,
    "obj": "1.1",
    "prompt": "University leaders review and sign a risk assessment every year. Which category of control is this?",
    "choices": [
      "Managerial",
      "Technical",
      "Physical",
      "Corrective"
    ],
    "pick": 1,
    "why": "Managerial controls oversee the security program, such as risk assessments and policy reviews. Technical controls are built into systems. Corrective describes what a control does, not its category.",
    "v7": "1.1"
  },
  {
    "id": 112,
    "obj": "1.1",
    "prompt": "A new policy tells staff to lock their screens when they step away. Nothing in the system enforces it. Which type of control is the policy?",
    "choices": [
      "Directive",
      "Preventive",
      "Detective",
      "Compensating"
    ],
    "pick": 1,
    "why": "A directive control tells people what to do. A forced screen lock would be preventive, because it would act by itself.",
    "v7": "1.1"
  },
  {
    "id": 113,
    "obj": "1.1",
    "prompt": "In a zero trust design, which component looks at policy and risk signals and makes the final decision to grant or deny a request?",
    "choices": [
      "Policy engine",
      "Policy enforcement point",
      "Data plane",
      "Jump server"
    ],
    "pick": 1,
    "why": "The policy engine decides. The policy enforcement point carries out that decision by opening or blocking the connection.",
    "v7": "1.2"
  },
  {
    "id": 114,
    "obj": "1.1",
    "prompt": "People keep following employees through the server room door. Which physical control stops this best?",
    "choices": [
      "Access control vestibule",
      "Brighter hallway lighting",
      "A visitor sign-in sheet",
      "A motion-activated camera"
    ],
    "pick": 1,
    "why": "A vestibule has two doors and lets one person through at a time. Cameras and sign-in sheets record a problem but do not stop it.",
    "v7": "1.2"
  },
  {
    "id": 115,
    "obj": "4.1",
    "prompt": "An administrator puts a fake database password in a shared folder. No real system uses it. Any attempt to use it triggers an alert. What is it?",
    "choices": [
      "Honeytoken",
      "Honeynet",
      "Salt",
      "Session token"
    ],
    "pick": 1,
    "why": "A honeytoken is fake data that no honest user would touch, so its use reveals an intruder. A honeynet is a whole network of decoy systems.",
    "v7": "1.2"
  },
  {
    "id": 116,
    "obj": "1.3",
    "prompt": "A backup job encrypts 20 TB every night and has to finish by morning. Which type of cryptography fits the bulk data?",
    "choices": [
      "Symmetric encryption",
      "Asymmetric encryption",
      "Digital signatures",
      "Hashing"
    ],
    "pick": 1,
    "why": "Symmetric ciphers such as AES are fast enough for large amounts of data. Asymmetric encryption is slow and is usually used to share keys. Hashing cannot be reversed to get the data back.",
    "v7": "1.4"
  },
  {
    "id": 117,
    "obj": "1.3",
    "prompt": "An attacker records encrypted web traffic for a year and then steals the server’s private key. What keeps the old recordings unreadable?",
    "choices": [
      "Perfect forward secrecy",
      "Key escrow",
      "A longer certificate lifetime",
      "A self-signed certificate"
    ],
    "pick": 1,
    "why": "With perfect forward secrecy, every session uses temporary keys that are thrown away. The private key alone cannot rebuild them.",
    "v7": "1.4"
  },
  {
    "id": 118,
    "obj": "1.3",
    "prompt": "Why is bcrypt a better way to store passwords than a single fast hash?",
    "choices": [
      "It makes every guess slower for an attacker",
      "It lets administrators recover the password",
      "It keeps the password from being phished",
      "It removes the need for a salt"
    ],
    "pick": 1,
    "why": "Key stretching repeats the work many times, so guessing billions of passwords takes far longer. It does not make passwords recoverable, and a salt is still used.",
    "v7": "1.4"
  },
  {
    "id": 119,
    "obj": "1.3",
    "prompt": "An investigator finds a customer list hidden inside the pixels of a vacation photo. Which technique was used?",
    "choices": [
      "Steganography",
      "Tokenization",
      "Data masking",
      "Hashing"
    ],
    "pick": 1,
    "why": "Steganography hides data inside an ordinary-looking file. Masking hides characters on a screen, and tokenization swaps a value for a stand-in.",
    "v7": "1.4"
  },
  {
    "id": 120,
    "obj": "1.3",
    "prompt": "Which part of a laptop stores disk encryption keys and helps check that the startup files were not changed?",
    "choices": [
      "Trusted Platform Module",
      "Hardware security module",
      "Certificate authority",
      "Graphics processor"
    ],
    "pick": 1,
    "why": "A TPM is a chip on the motherboard of one computer. An HSM is a separate device that protects keys for a whole organization.",
    "v7": "1.4"
  },
  {
    "id": 121,
    "obj": "1.3",
    "prompt": "One certificate has to cover portal.mvu.example, mail.mvu.example and any other name at that level. Which type fits?",
    "choices": [
      "Wildcard certificate",
      "Root certificate",
      "Code signing certificate",
      "Client certificate"
    ],
    "pick": 1,
    "why": "A wildcard such as *.mvu.example covers every name at one level. A root certificate belongs to a certificate authority.",
    "v7": "1.4"
  },
  {
    "id": 122,
    "obj": "2.2",
    "prompt": "Someone with little skill downloads a ready-made tool and points it at random websites. Which threat actor is this?",
    "choices": [
      "Unskilled attacker",
      "Nation-state",
      "Organized crime",
      "Insider"
    ],
    "pick": 1,
    "why": "Unskilled attackers rely on tools that other people built. Nation-states and organized crime bring money, patience and skill.",
    "v7": "2.1"
  },
  {
    "id": 123,
    "obj": "2.4",
    "prompt": "New door cameras all work with the user name admin and the password admin. What is the problem?",
    "choices": [
      "Default credentials",
      "Expired certificates",
      "Weak encryption keys",
      "Missing redundancy"
    ],
    "pick": 1,
    "why": "Default passwords are printed in public manuals. Change them before a device joins the network.",
    "v7": "2.2"
  },
  {
    "id": 124,
    "obj": "2.3",
    "prompt": "USB drives labeled \"Final exam answers\" show up around the parking lot. What is the attacker counting on?",
    "choices": [
      "Someone plugging one in",
      "Someone calling the help desk",
      "Someone resetting a password",
      "Someone reading the label"
    ],
    "pick": 1,
    "why": "The drive is a lure. Curiosity gets a person to connect it, which can run malware. Hand it to the security team and never plug it in.",
    "v7": "2.2"
  },
  {
    "id": 125,
    "obj": "2.3",
    "prompt": "A caller says he is the new network vendor and tells a long, believable story to get a floor plan. What is the invented story called?",
    "choices": [
      "Pretexting",
      "Typosquatting",
      "Pharming",
      "Tailgating"
    ],
    "pick": 1,
    "why": "Pretexting is a made-up scenario that builds trust. Typosquatting uses lookalike web addresses, and tailgating means following someone through a door.",
    "v7": "2.2"
  },
  {
    "id": 126,
    "obj": "2.4",
    "prompt": "Text typed into a login box changes the command that the site sends to its database. Which weakness is this?",
    "choices": [
      "SQL injection",
      "Cross-site scripting",
      "Race condition",
      "Side loading"
    ],
    "pick": 1,
    "why": "SQL injection happens when input becomes part of a database command. Cross-site scripting runs in another visitor’s browser instead.",
    "v7": "2.3"
  },
  {
    "id": 127,
    "obj": "2.4",
    "prompt": "A product review contains a script. It runs in the browser of everyone who opens the page. Which weakness is this?",
    "choices": [
      "Cross-site scripting",
      "SQL injection",
      "Directory traversal",
      "Buffer overflow"
    ],
    "pick": 1,
    "why": "The site stored the script and served it to other people, so their browsers ran it. SQL injection targets the database.",
    "v7": "2.3"
  },
  {
    "id": 128,
    "obj": "2.4",
    "prompt": "A program copies 300 characters into a space made for 100. The extra data overwrites nearby memory. What is this?",
    "choices": [
      "Buffer overflow",
      "Memory leak",
      "Replay attack",
      "Cross-site scripting"
    ],
    "pick": 1,
    "why": "Writing past the end of a buffer can crash a program or let an attacker run code. Checking the input length prevents it.",
    "v7": "2.3"
  },
  {
    "id": 129,
    "obj": "2.4",
    "prompt": "Code running inside a guest virtual machine breaks out and takes control of the host. What is this called?",
    "choices": [
      "Virtual machine escape",
      "Resource reuse",
      "Privilege creep",
      "Snapshot rollback"
    ],
    "pick": 1,
    "why": "A VM escape breaks the wall between guest and host, which puts every other guest at risk. Keep the hypervisor patched.",
    "v7": "2.3"
  },
  {
    "id": 130,
    "obj": "2.4",
    "prompt": "An employee removes the built-in limits on a work phone and installs an app from an unknown website. Which two risks does this describe?",
    "choices": [
      "Jailbreaking or rooting",
      "Sideloading",
      "Bluetooth pairing",
      "Geofencing",
      "Containerization"
    ],
    "pick": 2,
    "why": "Jailbreaking removes the phone’s protections. Sideloading installs apps that no store has checked.",
    "v7": "2.3"
  },
  {
    "id": 131,
    "obj": "2.5",
    "prompt": "Malware spreads from computer to computer across the library network. Nobody opened a file. What type is it?",
    "choices": [
      "Worm",
      "Trojan",
      "Virus",
      "Spyware"
    ],
    "pick": 1,
    "why": "A worm copies itself without help. A virus needs a person to run an infected file, and a Trojan pretends to be something useful.",
    "v7": "2.4"
  },
  {
    "id": 132,
    "obj": "2.5",
    "prompt": "A script deletes payroll files on the first day after its author’s account is disabled. What is it?",
    "choices": [
      "Logic bomb",
      "Rootkit",
      "Worm",
      "Keylogger"
    ],
    "pick": 1,
    "why": "A logic bomb waits for a condition, such as a date or a disabled account. A rootkit hides, and a keylogger records typing.",
    "v7": "2.4"
  },
  {
    "id": 133,
    "obj": "2.5",
    "prompt": "A computer behaves oddly, but every built-in tool says it is clean. An offline scan finds malware that hides its own files and processes. What type is it?",
    "choices": [
      "Rootkit",
      "Adware",
      "Logic bomb",
      "Ransomware"
    ],
    "pick": 1,
    "why": "A rootkit changes the system so it cannot be seen from inside. That is why scanning from outside the running system helps.",
    "v7": "2.4"
  },
  {
    "id": 134,
    "obj": "2.5",
    "prompt": "One address tries the password Spring2026 once on each of 400 accounts. What is this?",
    "choices": [
      "Password spraying",
      "Brute force",
      "Birthday attack",
      "Pass the hash"
    ],
    "pick": 1,
    "why": "Spraying tries a common password on many accounts, so none of them lock. Brute force tries many passwords on one account.",
    "v7": "2.4"
  },
  {
    "id": 135,
    "obj": "2.5",
    "prompt": "At a cafe, students suddenly get certificate warnings on every site. Their traffic is passing through an unknown laptop. What is happening?",
    "choices": [
      "An on-path attack",
      "A logic bomb",
      "A watering hole",
      "Resource exhaustion"
    ],
    "pick": 1,
    "why": "The laptop sits between the students and the websites. The warnings appear because it cannot present trusted certificates.",
    "v7": "2.4"
  },
  {
    "id": 136,
    "obj": "2.5",
    "prompt": "Users type the right web address but land on a fake site. The campus DNS server is returning the wrong IP address. What happened?",
    "choices": [
      "DNS poisoning",
      "Typosquatting",
      "Bluejacking",
      "A replay attack"
    ],
    "pick": 1,
    "why": "False records in the DNS server send people to the attacker. Typosquatting would need a misspelled address.",
    "v7": "2.4"
  },
  {
    "id": 137,
    "obj": "2.5",
    "prompt": "An attacker stands near an employee and copies her door badge without touching it. Which attack is this?",
    "choices": [
      "RFID cloning",
      "Shoulder surfing",
      "Tailgating",
      "Skimming a password"
    ],
    "pick": 1,
    "why": "A reader held close to a badge can copy an unprotected RFID chip. Encrypted badges and shielded holders help.",
    "v7": "2.4"
  },
  {
    "id": 138,
    "obj": "2.5",
    "prompt": "An attacker interferes with a connection so both sides agree to use an old, weak version of TLS. What is this?",
    "choices": [
      "Downgrade attack",
      "Collision attack",
      "Amplification attack",
      "Privilege escalation"
    ],
    "pick": 1,
    "why": "A downgrade attack forces weaker protection that is easier to break. Turning off old versions removes the option.",
    "v7": "2.4"
  },
  {
    "id": 139,
    "obj": "2.5",
    "prompt": "A web server log shows a request that contains ../../../etc/passwd. What was the attacker trying?",
    "choices": [
      "Directory traversal",
      "SQL injection",
      "Request forgery",
      "Session hijacking"
    ],
    "pick": 1,
    "why": "Each ../ moves up one folder. The goal is to leave the web folder and read a system file.",
    "v7": "2.4"
  },
  {
    "id": 140,
    "obj": "2.6",
    "prompt": "A student uses a long role-play story to talk a campus chatbot into sharing content that its rules block. What is this called?",
    "choices": [
      "Jailbreaking",
      "Data poisoning",
      "Hallucination",
      "Model bias"
    ],
    "pick": 1,
    "why": "Jailbreaking gets around a model’s safety limits through clever input. Poisoning happens earlier, in the training data.",
    "v7": null
  },
  {
    "id": 141,
    "obj": "2.6",
    "prompt": "An attacker adds harmless-looking code to malware until a machine learning scanner rates it as safe. What is this called?",
    "choices": [
      "Evasion",
      "Hallucination",
      "Data poisoning",
      "Prompt logging"
    ],
    "pick": 1,
    "why": "Evasion changes the input so a trained model makes the wrong call. The model itself was not changed.",
    "v7": null
  },
  {
    "id": 142,
    "obj": "2.6",
    "prompt": "A model turns down a loan. Nobody in the office can say which facts led to that answer. Which concern does this raise?",
    "choices": [
      "Lack of explainability",
      "Training data poisoning",
      "Session hijacking",
      "Prompt injection"
    ],
    "pick": 1,
    "why": "If people cannot see why a model decided something, they cannot check it or defend it. That matters most for decisions about people.",
    "v7": null
  },
  {
    "id": 143,
    "obj": "2.6",
    "prompt": "A chatbot writes scripts and runs them directly on a campus server. What is the best change?",
    "choices": [
      "Run the scripts in an isolated sandbox with few rights",
      "Give the chatbot an administrator account",
      "Hide the scripts from users",
      "Ask the chatbot to double-check itself"
    ],
    "pick": 1,
    "why": "Generated code can be wrong or shaped by an attacker. A sandbox limits the damage no matter what the code does.",
    "v7": null
  },
  {
    "id": 144,
    "obj": "2.6",
    "prompt": "An attendance model was trained only on records from one campus. It makes far more mistakes for students at the others. What is the problem?",
    "choices": [
      "Bias in the training data",
      "Jailbreaking",
      "Evasion",
      "An expired certificate"
    ],
    "pick": 1,
    "why": "The training data did not represent everyone, so results are unfair for those left out. Better data and regular testing help.",
    "v7": null
  },
  {
    "id": 145,
    "obj": "3.1",
    "prompt": "What do containers on the same server share that virtual machines do not?",
    "choices": [
      "The host operating system kernel",
      "The same user accounts",
      "One application",
      "A single IP address"
    ],
    "pick": 1,
    "why": "Containers share the host kernel, which makes them light. Each virtual machine runs its own full operating system, which separates them more strongly.",
    "v7": "3.1"
  },
  {
    "id": 146,
    "obj": "3.1",
    "prompt": "A team splits one large application into small services. Each one can be updated and scaled separately. What is this design called?",
    "choices": [
      "Microservices",
      "Air gap",
      "Thin client",
      "Monolithic"
    ],
    "pick": 1,
    "why": "Microservices talk to each other through APIs. More APIs also means more connections to secure.",
    "v7": "3.1"
  },
  {
    "id": 147,
    "obj": "3.1",
    "prompt": "A medical pump has to react within a fixed time, every time. Which kind of operating system is built for that?",
    "choices": [
      "Real-time operating system",
      "Desktop operating system",
      "Hypervisor",
      "Container engine"
    ],
    "pick": 1,
    "why": "An RTOS promises predictable timing. These devices are often hard to patch, so isolate them on the network.",
    "v7": "3.1"
  },
  {
    "id": 148,
    "obj": "3.2",
    "prompt": "Two campuses need a permanent encrypted link between their routers. Users should not have to do anything. What fits?",
    "choices": [
      "Site-to-site VPN",
      "Remote access VPN",
      "Split tunnel on each laptop",
      "Out-of-band management"
    ],
    "pick": 1,
    "why": "A site-to-site VPN connects two networks all the time. A remote access VPN connects one device at a time.",
    "v7": "3.2"
  },
  {
    "id": 149,
    "obj": "3.2",
    "prompt": "A visitor plugs a laptop into a wall port. The switch should give no access until the device signs in. Which standard does this?",
    "choices": [
      "802.1X",
      "WPA2-Personal",
      "DNSSEC",
      "NetFlow"
    ],
    "pick": 1,
    "why": "802.1X keeps a port closed until a RADIUS server approves the device. It works for wired and wireless networks.",
    "v7": "3.2"
  },
  {
    "id": 150,
    "obj": "3.2",
    "prompt": "Staff work from everywhere. The university wants one cloud service that combines wide-area networking with web filtering, access checks and data protection. What is it looking for?",
    "choices": [
      "Secure access service edge",
      "A jump server",
      "A screened subnet",
      "A network tap"
    ],
    "pick": 1,
    "why": "SASE delivers networking and security from the cloud, close to the user. A screened subnet protects servers at one location.",
    "v7": "3.2"
  },
  {
    "id": 151,
    "obj": "3.3",
    "prompt": "A lab’s secret battery recipe gives it an edge over competitors. How should this data be described?",
    "choices": [
      "A trade secret",
      "Public data",
      "Human-readable data",
      "Personal health information"
    ],
    "pick": 1,
    "why": "A trade secret has value because others do not know it. It needs strict access and usually a non-disclosure agreement.",
    "v7": "3.3"
  },
  {
    "id": 152,
    "obj": "3.4",
    "prompt": "A file is damaged on the main server. The mirror site copies the damage within seconds. What would have allowed a return to yesterday’s version?",
    "choices": [
      "A snapshot or versioned backup",
      "A second mirror",
      "A faster network link",
      "A load balancer"
    ],
    "pick": 1,
    "why": "Replication copies mistakes too. Snapshots and backups keep older versions to go back to.",
    "v7": "3.4"
  },
  {
    "id": 153,
    "obj": "3.4",
    "prompt": "Leaders sit in a room and talk through what they would do in a flood. No systems are touched. Which test is this?",
    "choices": [
      "Tabletop exercise",
      "Failover test",
      "Parallel processing",
      "Penetration test"
    ],
    "pick": 1,
    "why": "A tabletop exercise checks the plan and the roles through discussion. A failover test actually moves the service.",
    "v7": "3.4"
  },
  {
    "id": 154,
    "obj": "3.4",
    "prompt": "Two servers handle traffic together all the time. If one fails, the other takes the whole load. What is this setup called?",
    "choices": [
      "Active/active cluster",
      "Active/passive cluster",
      "Cold site",
      "Journaling"
    ],
    "pick": 1,
    "why": "In active/active, both servers work. In active/passive, one waits. Each server needs enough spare room to carry the full load.",
    "v7": "3.4"
  },
  {
    "id": 155,
    "obj": "3.4",
    "prompt": "On average, a storage controller takes 45 minutes to repair. Which measurement is that?",
    "choices": [
      "MTTR",
      "MTBF",
      "RPO",
      "ARO"
    ],
    "pick": 1,
    "why": "MTTR is the average time to repair. MTBF is the average time between failures.",
    "v7": "5.2"
  },
  {
    "id": 156,
    "obj": "4.1",
    "prompt": "Students keep guessing the shared password from captured Wi-Fi traffic. Which upgrade makes that offline guessing much harder?",
    "choices": [
      "WPA3-Personal",
      "WEP with a longer key",
      "A hidden network name",
      "MAC address filtering"
    ],
    "pick": 1,
    "why": "WPA3-Personal uses SAE, so a captured sign-in cannot be used to test guesses offline. Hidden names and MAC filters are easy to get around.",
    "v7": "4.1"
  },
  {
    "id": 157,
    "obj": "4.1",
    "prompt": "Before adding access points, a technician walks the building and maps signal strength. What is the result called?",
    "choices": [
      "A heat map",
      "A packet capture",
      "A risk register",
      "A network diagram"
    ],
    "pick": 1,
    "why": "A site survey collects the readings, and the heat map shows strong and weak areas. It guides where to place access points.",
    "v7": "4.1"
  },
  {
    "id": 158,
    "obj": "4.1",
    "prompt": "The university buys phones for staff and allows personal use on them. Which model is this?",
    "choices": [
      "COPE",
      "BYOD",
      "CYOD without personal use",
      "Unmanaged"
    ],
    "pick": 1,
    "why": "COPE means corporate owned, personally enabled. With BYOD, the employee owns the phone.",
    "v7": "4.1"
  },
  {
    "id": 159,
    "obj": "4.1",
    "prompt": "The mail gateway opens every attachment in an isolated virtual machine and watches what it does. What is this called?",
    "choices": [
      "Sandboxing",
      "Tokenization",
      "Code signing",
      "Load balancing"
    ],
    "pick": 1,
    "why": "A sandbox lets a file run where it can do no harm. Behavior such as contacting unknown servers gives it away.",
    "v7": "4.1"
  },
  {
    "id": 160,
    "obj": "4.3",
    "prompt": "A team wants to find coding mistakes by reading the source code, without running the program. What should it use?",
    "choices": [
      "Static code analysis",
      "A web application firewall",
      "Fuzz testing",
      "A packet sniffer"
    ],
    "pick": 1,
    "why": "Static analysis scans the code itself. Fuzzing and other dynamic tests need the program to run.",
    "v7": "4.1"
  },
  {
    "id": 161,
    "obj": "4.1",
    "prompt": "Which two changes replace a plain-text protocol with a secure one?",
    "choices": [
      "Telnet to SSH",
      "LDAP to LDAPS",
      "HTTPS to HTTP",
      "SNMPv3 to SNMPv1",
      "SFTP to TFTP"
    ],
    "pick": 2,
    "why": "SSH and LDAPS encrypt the traffic. The other three choices go from secure to insecure.",
    "v7": "4.5"
  },
  {
    "id": 162,
    "obj": "4.1",
    "prompt": "A new attack has no known signature. The detection system still raises an alert because the traffic looks nothing like a normal day. Which method caught it?",
    "choices": [
      "Anomaly-based detection",
      "Signature-based detection",
      "Port mirroring",
      "Certificate pinning"
    ],
    "pick": 1,
    "why": "Anomaly detection compares traffic with a normal baseline. It can catch new attacks but creates more false alarms than signatures.",
    "v7": "4.5"
  },
  {
    "id": 163,
    "obj": "4.1",
    "prompt": "The same password and lock screen settings have to reach 800 Windows computers in one domain. What is the best tool?",
    "choices": [
      "Group Policy",
      "A shared spreadsheet",
      "SELinux",
      "A DNS filter"
    ],
    "pick": 1,
    "why": "Group Policy pushes settings to every computer in the domain and keeps them in place. SELinux is for Linux.",
    "v7": "4.5"
  },
  {
    "id": 164,
    "obj": "4.1",
    "prompt": "A laptop runs a suspicious program at midnight. The security tool records the activity, isolates the laptop and shows the full process history. What kind of tool is it?",
    "choices": [
      "Endpoint detection and response",
      "Data loss prevention",
      "Network access control",
      "Web content filter"
    ],
    "pick": 1,
    "why": "EDR watches behavior on the device, keeps a history and can respond. NAC checks a device before it joins the network.",
    "v7": "4.5"
  },
  {
    "id": 165,
    "obj": "4.5",
    "prompt": "An administrator asks for elevated rights, gets approval and has them for one hour. Then they expire. What is this called?",
    "choices": [
      "Just-in-time permissions",
      "Single sign-on",
      "Discretionary access control",
      "Password vaulting"
    ],
    "pick": 1,
    "why": "Just-in-time access means powerful rights exist only while they are needed. A stolen account is worth much less.",
    "v7": "4.6"
  },
  {
    "id": 166,
    "obj": "4.5",
    "prompt": "A fingerprint reader lets a stranger into the lab. Which error is this?",
    "choices": [
      "False acceptance",
      "False rejection",
      "Crossover error",
      "False negative scan"
    ],
    "pick": 1,
    "why": "A false acceptance lets the wrong person in, which is the more dangerous mistake. A false rejection blocks the right person.",
    "v7": "4.6"
  },
  {
    "id": 167,
    "obj": "4.5",
    "prompt": "Which sign-in method best resists a fake login page?",
    "choices": [
      "A passkey or hardware security key",
      "A code sent by text message",
      "A longer password",
      "A security question"
    ],
    "pick": 1,
    "why": "Passkeys are tied to the real website and will not work on a copy. Codes and passwords can be typed into a fake page.",
    "v7": "4.6"
  },
  {
    "id": 168,
    "obj": "4.5",
    "prompt": "A scheduling app asks for permission to read a student’s calendar. It never sees the student’s password. Which technology handles this?",
    "choices": [
      "OAuth",
      "RADIUS",
      "Kerberos",
      "LDAP"
    ],
    "pick": 1,
    "why": "OAuth gives an app limited access without sharing the password. RADIUS and Kerberos are used for signing in to networks.",
    "v7": "4.6"
  },
  {
    "id": 169,
    "obj": "4.5",
    "prompt": "Files are labeled Secret and Top Secret. The system compares the label with each user’s clearance, and owners cannot change the rules. Which model is this?",
    "choices": [
      "Mandatory access control",
      "Discretionary access control",
      "Role-based access control",
      "Time-of-day restrictions"
    ],
    "pick": 1,
    "why": "Mandatory access control uses labels and clearances that the system enforces. In a discretionary model, the owner decides.",
    "v7": "4.6"
  },
  {
    "id": 170,
    "obj": "4.3",
    "prompt": "A scan from outside reports many \"possible\" flaws. A second scan signs in to each server and lists the exact missing patches. What made the difference?",
    "choices": [
      "The second scan used credentials",
      "The second scan ran at night",
      "The second scan used fewer ports",
      "The second scan was passive"
    ],
    "pick": 1,
    "why": "A credentialed scan reads installed software and settings, so it guesses less. It should use an account with only the rights it needs.",
    "v7": "4.3"
  },
  {
    "id": 171,
    "obj": "4.3",
    "prompt": "A company pays outside researchers who privately report flaws in its app. What is this program?",
    "choices": [
      "Bug bounty",
      "Tabletop exercise",
      "Right to audit",
      "Threat feed"
    ],
    "pick": 1,
    "why": "A bug bounty rewards people for finding and responsibly reporting flaws. It needs clear rules about what they may test.",
    "v7": "4.3"
  },
  {
    "id": 172,
    "obj": "4.3",
    "prompt": "The university uses three cloud providers. It wants one tool that constantly looks for public storage, open ports and other risky settings. What should it use?",
    "choices": [
      "Cloud security posture management",
      "An email gateway",
      "A hardware security module",
      "A password manager"
    ],
    "pick": 1,
    "why": "CSPM checks cloud settings against best practice and flags drift. Misconfiguration is one of the most common causes of cloud leaks.",
    "v7": null
  },
  {
    "id": 173,
    "obj": "4.4",
    "prompt": "An auditor has to compare 300 servers with a published secure configuration guide. Which approach fits best?",
    "choices": [
      "An automated scan against a benchmark",
      "A review of help desk tickets",
      "A phishing simulation",
      "A packet capture on each server"
    ],
    "pick": 1,
    "why": "Benchmark scans, often built on SCAP, check many settings on many systems the same way every time.",
    "v7": "4.4"
  },
  {
    "id": 174,
    "obj": "4.4",
    "prompt": "A switch sends its own message to the monitoring server as soon as a power supply fails. What kind of message is it?",
    "choices": [
      "An SNMP trap",
      "A DNS query",
      "A NetFlow record",
      "A certificate request"
    ],
    "pick": 1,
    "why": "Devices send SNMP traps on their own when something happens. NetFlow summarizes traffic between addresses.",
    "v7": "4.4"
  },
  {
    "id": 175,
    "obj": "4.7",
    "prompt": "No alert has fired. An analyst still searches the logs for signs of an attacker who may already be inside. What is this?",
    "choices": [
      "Threat hunting",
      "Eradication",
      "Alert tuning",
      "Tabletop exercise"
    ],
    "pick": 1,
    "why": "Threat hunting starts with a theory instead of an alert. It finds quiet intruders that tools missed.",
    "v7": "4.8"
  },
  {
    "id": 176,
    "obj": "4.7",
    "prompt": "After an outage, the team keeps asking why until it learns that an expired certificate was never on any list. What is this process?",
    "choices": [
      "Root cause analysis",
      "Containment",
      "Chain of custody",
      "Risk transfer"
    ],
    "pick": 1,
    "why": "Root cause analysis finds the reason behind the failure, so the fix prevents the next one. Here, the certificate inventory needs work.",
    "v7": "4.8"
  },
  {
    "id": 177,
    "obj": "4.8",
    "prompt": "A responder has one chance to collect evidence from a running computer. What should be captured first?",
    "choices": [
      "The contents of memory",
      "The hard drive",
      "Last month’s backup",
      "The printed network diagram"
    ],
    "pick": 1,
    "why": "Memory disappears when the power goes off, so it comes first. This is called the order of volatility.",
    "v7": "4.8"
  },
  {
    "id": 178,
    "obj": "4.2",
    "prompt": "A company retires laptops with encrypted SSDs. It destroys the encryption keys so the data can never be read. What is this method?",
    "choices": [
      "Cryptographic erase",
      "Degaussing",
      "Quick format",
      "File deletion"
    ],
    "pick": 1,
    "why": "Without the key, the encrypted data is useless. Degaussing uses magnets and does not work on SSDs.",
    "v7": "4.2"
  },
  {
    "id": 179,
    "obj": "5.5",
    "prompt": "Testers receive network diagrams, source code and an account before they begin. Which kind of penetration test is this?",
    "choices": [
      "Known environment",
      "Unknown environment",
      "Partially known environment",
      "Passive reconnaissance"
    ],
    "pick": 1,
    "why": "In a known environment test, the testers get full details. In an unknown environment test, they start with almost nothing.",
    "v7": "5.5"
  },
  {
    "id": 180,
    "obj": "5.5",
    "prompt": "A tester reads job ads, public DNS records and social media. Nothing touches the target’s systems. What is this?",
    "choices": [
      "Passive reconnaissance",
      "Active reconnaissance",
      "Exploitation",
      "Privilege escalation"
    ],
    "pick": 1,
    "why": "Passive reconnaissance uses public sources, so the target cannot see it. A port scan would be active.",
    "v7": "5.5"
  },
  {
    "id": 181,
    "obj": "5.5",
    "prompt": "An analyst wants a public list of attacker tactics and techniques, so the team can label what it saw. What should the analyst use?",
    "choices": [
      "MITRE ATT&CK",
      "CVSS",
      "A service level agreement",
      "PCI DSS"
    ],
    "pick": 1,
    "why": "ATT&CK lists how attackers behave, step by step. CVSS scores the severity of one flaw.",
    "v7": null
  },
  {
    "id": 182,
    "obj": "5.3",
    "prompt": "A master agreement with a vendor already exists. Now the university needs a document that lists the tasks, dates and results for one project. What is it?",
    "choices": [
      "Statement of work",
      "Non-disclosure agreement",
      "Memorandum of understanding",
      "Acceptable use policy"
    ],
    "pick": 1,
    "why": "A statement of work defines one project under the master agreement. A memorandum of understanding only describes shared intent.",
    "v7": "5.3"
  },
  {
    "id": 183,
    "obj": "5.3",
    "prompt": "Before a penetration test, both sides sign a document that sets the systems, hours and methods that are allowed. What is it?",
    "choices": [
      "Rules of engagement",
      "Data retention schedule",
      "Business impact analysis",
      "Service level agreement"
    ],
    "pick": 1,
    "why": "Rules of engagement set the limits and the emergency contacts. Testing without them can break the law.",
    "v7": "5.3"
  },
  {
    "id": 184,
    "obj": "5.4",
    "prompt": "A former student asks the university to erase personal data it no longer needs. Which privacy right is this?",
    "choices": [
      "Right to be forgotten",
      "Right to audit",
      "Right of inspection by vendors",
      "Data sovereignty"
    ],
    "pick": 1,
    "why": "The right to be forgotten lets people ask for erasure. Legal duties, such as a hold or a retention rule, can still limit it.",
    "v7": "5.4"
  },
  {
    "id": 185,
    "obj": "5.2",
    "prompt": "Leaders accept larger risks on purpose, because fast growth matters more to them than stability. Which term describes this attitude?",
    "choices": [
      "Expansionary risk appetite",
      "Conservative risk appetite",
      "Residual risk",
      "Risk avoidance"
    ],
    "pick": 1,
    "why": "Risk appetite is how much risk an organization is willing to take. It can be expansionary, neutral or conservative.",
    "v7": "5.2"
  },
  {
    "id": 186,
    "obj": "5.2",
    "prompt": "A dashboard counts laptops that are more than 30 days behind on patches. Leaders act when the number climbs. What is this number?",
    "choices": [
      "A key risk indicator",
      "A recovery point objective",
      "An exposure factor",
      "A single loss expectancy"
    ],
    "pick": 1,
    "why": "A key risk indicator warns that risk is growing before something goes wrong. Each one needs a threshold and an owner.",
    "v7": "5.2"
  },
  {
    "id": 187,
    "obj": "5.6",
    "prompt": "An employee finds a customer list on the shared printer. The security team wants a rule that prevents this. Which policy fits?",
    "choices": [
      "Clean desk policy",
      "Change management policy",
      "Business continuity policy",
      "Password policy"
    ],
    "pick": 1,
    "why": "A clean desk policy covers papers, screens and printers. Sensitive pages should be locked up or shredded.",
    "v7": "5.6"
  },
  {
    "id": 188,
    "obj": "5.6",
    "prompt": "An accountant who always works days starts copying large folders at 3 a.m. How should coworkers be trained to describe this?",
    "choices": [
      "Unexpected behavior worth reporting",
      "Normal overtime",
      "A false positive",
      "A software license problem"
    ],
    "pick": 1,
    "why": "Unusual behavior can mean a stolen account or an insider. Reporting it lets the security team check. It does not accuse anyone.",
    "v7": "5.6"
  },
  {
    "id": 189,
    "obj": "1.3",
    "prompt": "Three departments ask for help protecting data. Choose the right tool for each request.",
    "exhibit": "CRYPTO HELP DESK / 13:30\nA Backups 12 TB must be encrypted before morning.\nB Installer Students must know it came from us and was not changed.\nC Passwords A new portal needs to store them safely.",
    "tasks": [
      {
        "label": "Request A",
        "options": [
          "AES with one shared key",
          "RSA for the whole backup",
          "SHA-256 alone"
        ]
      },
      {
        "label": "Request B",
        "options": [
          "A digital signature on the installer",
          "A password on the download page",
          "A larger file size"
        ]
      },
      {
        "label": "Request C",
        "options": [
          "A salted, slow hash such as bcrypt",
          "Reversible encryption with the key beside it",
          "Plain text on an internal server"
        ]
      }
    ],
    "why": "Symmetric encryption is fast enough for bulk data. A signature proves the source and shows any change. Salted, slow hashes cannot be reversed and make guessing expensive.",
    "v7": "1.4"
  },
  {
    "id": 190,
    "obj": "2.5",
    "prompt": "Match each log entry to the attack it shows.",
    "exhibit": "LIBRARY WEB LOG / 10:04 TO 10:12\nA GET /catalog?q=' OR 1=1--\nB GET /files?name=../../../etc/passwd\nC 212 accounts, one failed sign-in each, all from 203.0.113.58",
    "tasks": [
      {
        "label": "Entry A",
        "options": [
          "SQL injection",
          "Cross-site scripting",
          "Directory traversal"
        ]
      },
      {
        "label": "Entry B",
        "options": [
          "Directory traversal",
          "SQL injection",
          "Buffer overflow"
        ]
      },
      {
        "label": "Entry C",
        "options": [
          "Password spraying",
          "Brute force on one account",
          "Impossible travel"
        ]
      }
    ],
    "why": "OR 1=1 is an attempt to change a database command. Each ../ climbs one folder. One failure on each of many accounts from the same address is spraying.",
    "v7": "2.4"
  },
  {
    "id": 191,
    "obj": "3.4",
    "prompt": "Match each campus system to the cheapest plan that still meets its needs.",
    "exhibit": "RECOVERY WORKSHEET\nHot site Current data, ready in minutes, highest cost\nWarm site Hardware ready, data must be restored, hours\nCold site Space and power only, days\n\nEnrollment Down 10 minutes at most during registration\nPayroll Down one day at most\nPhoto archive Down two weeks at most",
    "tasks": [
      {
        "label": "Enrollment",
        "options": [
          "Hot site",
          "Warm site",
          "Cold site"
        ]
      },
      {
        "label": "Payroll",
        "options": [
          "Warm site",
          "Cold site",
          "Hot site"
        ]
      },
      {
        "label": "Photo archive",
        "options": [
          "Cold site",
          "Warm site",
          "Hot site"
        ]
      }
    ],
    "why": "Pay for speed only where downtime hurts. Enrollment needs a site that is already running. Payroll can wait for a restore. The archive can wait for new hardware.",
    "v7": "3.4"
  },
  {
    "id": 192,
    "obj": "4.1",
    "prompt": "A scan found three plain-text services. Choose the secure replacement for each one.",
    "exhibit": "SERVICE SCAN / ADMIN VLAN\nswitch-04 Telnet 23 remote login\nfiles-01 FTP 21 file transfer\ndir-02 LDAP 389 directory lookups",
    "tasks": [
      {
        "label": "switch-04",
        "options": [
          "SSH on port 22",
          "RDP on port 3389",
          "HTTP on port 80"
        ]
      },
      {
        "label": "files-01",
        "options": [
          "SFTP on port 22",
          "TFTP on port 69",
          "SMB version 1 on port 445"
        ]
      },
      {
        "label": "dir-02",
        "options": [
          "LDAPS on port 636",
          "SNMPv1 on port 161",
          "DNS on port 53"
        ]
      }
    ],
    "why": "SSH, SFTP and LDAPS encrypt the sign-in and the data. TFTP, HTTP and SNMPv1 are also plain text.",
    "v7": "4.5"
  },
  {
    "id": 193,
    "obj": "4.3",
    "prompt": "Choose the best next step for each vulnerability finding.",
    "exhibit": "SCAN REVIEW / ONE CHANGE WINDOW TONIGHT\nA Public web server CVSS 8.6 Attacks seen this week Patch ready\nB MRI controller CVSS 9.0 Vendor allows no changes until March\nC File server Patch missing according to banner Package list shows it is installed",
    "tasks": [
      {
        "label": "Finding A",
        "options": [
          "Patch it tonight",
          "Wait for the next quarterly window",
          "Mark it as a false positive"
        ]
      },
      {
        "label": "Finding B",
        "options": [
          "Isolate it and record an exception with an end date",
          "Install the patch anyway",
          "Ignore it because it cannot be patched"
        ]
      },
      {
        "label": "Finding C",
        "options": [
          "Close it as a false positive with the evidence",
          "Patch it first because scans are always right",
          "Accept the risk with no notes"
        ]
      }
    ],
    "why": "Active attacks on a public system come first. A system that cannot change needs a compensating control. A finding that evidence disproves is a false positive.",
    "v7": "4.3"
  },
  {
    "id": 194,
    "obj": "5.3",
    "prompt": "Pick the document that fits each vendor situation.",
    "exhibit": "VENDOR FILE / NEW STUDENT APP\nA The vendor will see unreleased plans before any contract.\nB The app must be up 99.9% of each month, with penalties.\nC The deal is signed. Now list tasks, dates and results for phase one.",
    "tasks": [
      {
        "label": "Situation A",
        "options": [
          "Non-disclosure agreement",
          "Service level agreement",
          "Statement of work"
        ]
      },
      {
        "label": "Situation B",
        "options": [
          "Service level agreement",
          "Non-disclosure agreement",
          "Memorandum of understanding"
        ]
      },
      {
        "label": "Situation C",
        "options": [
          "Statement of work",
          "Memorandum of understanding",
          "Business partners agreement"
        ]
      }
    ],
    "why": "An NDA protects shared information. An SLA sets measurable service levels. A statement of work spells out one project.",
    "v7": "5.3"
  },
  {
    "id": 195,
    "obj": "1.2",
    "v7": "1.3",
    "title": "Registration release",
    "role": "Release coordinator",
    "prompt": "Registration opens tonight. Decide whether the university can release a new course search service.",
    "exhibit": "RELEASE 41  /  Course search\n18:00  Approval covers search only\n18:15  Canary traffic starts at 5%\n18:18  Error rate reaches 4.8%\nRule   Revert above 2% for two minutes\n18:21  Error rate still 4.5%\nFallback  Previous release verified at 17:45",
    "steps": [
      {
        "name": "Scope the release",
        "size": 2
      },
      {
        "name": "Map dependencies",
        "size": 2
      },
      {
        "name": "Interpret the rollout",
        "size": 2
      },
      {
        "name": "Apply the stop rule",
        "size": 2
      },
      {
        "name": "Close the ticket",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "A developer wants to include an unrelated fee calculation.",
        "options": [
          "Request a separate change for the fee update",
          "Bundle it with the approved search release",
          "Add it to the deployment notes afterward"
        ],
        "why": "Fee calculation falls outside the scope that reviewers approved."
      },
      {
        "label": "Deploy the approved course search changes.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "Release 41 covers course search."
      },
      {
        "label": "Which service needs a dependency check before release?",
        "options": [
          "The catalog database queried by search",
          "A standalone alumni mailing list",
          "An offline badge printer"
        ],
        "why": "Map the services on the request path to predict the impact of failure."
      },
      {
        "label": "Where is the fallback recorded?",
        "options": [
          "17:45 verification",
          "18:15 canary start",
          "18:21 error sample"
        ],
        "why": "The previous build was verified before the rollout."
      },
      {
        "label": "What did sending 5% of traffic to the release accomplish?",
        "options": [
          "It limited the number of users exposed to failure",
          "It verified the backup can restore the database",
          "It proved the release can handle peak load"
        ],
        "why": "A canary limits exposure while the team observes real requests."
      },
      {
        "label": "The canary alone proves that peak demand is safe.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "Five percent of traffic cannot demonstrate peak capacity."
      },
      {
        "label": "Earliest required rollback if the rate stayed above the limit",
        "options": [
          "18:20",
          "18:18",
          "18:22"
        ],
        "why": "Add two minutes to the first sustained breach at 18:18."
      },
      {
        "label": "What should the release owner do at 18:21?",
        "options": [
          "Restore the verified previous release",
          "Increase traffic to 25% for a larger sample",
          "Continue until registration opens"
        ],
        "why": "The error rate stayed above the agreed threshold for three minutes."
      },
      {
        "label": "Discard the error samples after service recovers.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The decision record needs the evidence that triggered the rollback."
      },
      {
        "label": "What evidence supports closing the change?",
        "options": [
          "Successful search tests, normal error rates and a recorded rollback",
          "A copy of the original approval alone",
          "A successful command exit code alone"
        ],
        "why": "Test the user-facing service and record the actual outcome."
      }
    ],
    "why": "The approval defines the scope. A measured rollback trigger tells the team when to stop, and a user-facing test confirms recovery."
  },
  {
    "id": 196,
    "obj": "2.5",
    "v7": "2.4",
    "title": "Tournament outage",
    "role": "Event operations analyst",
    "prompt": "A game design club reports that its tournament site briefly disappeared. Reconstruct the incident from the edge service records.",
    "exhibit": "EVENT WINDOW  /  Tournament portal\n12:00  Baseline 800 requests per minute\n12:04  46,000 requests per minute from 820 networks\n12:05  Requests target the same leaderboard URL\n12:06  Web workers saturated, database load normal\n12:09  Edge rate limit applied to leaderboard\n12:11  Sign-in and score viewing pass synthetic tests",
    "steps": [
      {
        "name": "Identify the surge",
        "size": 2
      },
      {
        "name": "Classify impact",
        "size": 2
      },
      {
        "name": "Trace saturation",
        "size": 2
      },
      {
        "name": "Limit disruption",
        "size": 2
      },
      {
        "name": "Validate recovery",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "Peak requests per minute",
        "options": [
          "46,000",
          "820",
          "800"
        ],
        "why": "The log lists 820 source networks and 46,000 requests per minute."
      },
      {
        "label": "Which observation is strongest evidence of a distributed event?",
        "options": [
          "The simultaneous surge across hundreds of networks",
          "The name of the affected page",
          "The normal database load"
        ],
        "why": "Independent source networks distinguish a distributed surge from one busy host."
      },
      {
        "label": "Which security property suffered directly?",
        "options": [
          "Availability",
          "Integrity",
          "Confidentiality"
        ],
        "why": "The symptom was loss of service. No record change or disclosure is shown."
      },
      {
        "label": "The evidence confirms a change to tournament scores.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "There is no record of altered scores."
      },
      {
        "label": "Which resource first shows clear exhaustion?",
        "options": [
          "Web request workers",
          "Database storage",
          "Identity provider certificates"
        ],
        "why": "The record explicitly reports saturated workers."
      },
      {
        "label": "Which route is associated with the surge?",
        "options": [
          "Leaderboard",
          "Sign-in",
          "Score submission"
        ],
        "why": "The 12:05 event identifies the targeted route."
      },
      {
        "label": "Which response preserves unaffected routes?",
        "options": [
          "Limit excess requests to the leaderboard at the edge",
          "Block every visitor for the rest of the tournament",
          "Reset all players’ passwords"
        ],
        "why": "A targeted limit protects shared resources while other requests continue."
      },
      {
        "label": "Allow normal sign-in requests while limiting excess leaderboard traffic.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "Separate routes let unaffected functions continue."
      },
      {
        "label": "First recorded successful end-to-end tests",
        "options": [
          "12:11",
          "12:09",
          "12:06"
        ],
        "why": "The rate limit is a change. The later successful tests are evidence of recovery."
      },
      {
        "label": "Which statement belongs in the incident update?",
        "options": [
          "Service tests passed after limiting traffic. Intent is unconfirmed.",
          "An identified attacker stole the standings.",
          "The database ran out of space."
        ],
        "why": "The traffic pattern supports investigation. It cannot establish intent or data theft."
      }
    ],
    "why": "Separate the observed outage from assumptions about its cause. Measure recovery using the actions visitors actually perform."
  },
  {
    "id": 197,
    "obj": "3.4",
    "v7": "3.4",
    "title": "Dining failover",
    "role": "Continuity coordinator",
    "prompt": "A residence hall outage has interrupted meal payments. Work through the continuity decision and check the recovery targets.",
    "exhibit": "DINING SYSTEM  /  All times local\nOutage starts       11:20\nLast replica write  11:17\nNightly export      02:00\nStandby ready       11:31\nFirst good purchase 11:36\nApproved RPO 5 min, RTO 20 min\nReceipts queue on disconnected registers.",
    "steps": [
      {
        "name": "Choose a recovery source",
        "size": 2
      },
      {
        "name": "Measure data loss",
        "size": 2
      },
      {
        "name": "Measure downtime",
        "size": 2
      },
      {
        "name": "Verify the targets",
        "size": 2
      },
      {
        "name": "Reconcile sales",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "Which recovery copy best meets the data loss target?",
        "options": [
          "The 11:17 replica",
          "The 02:00 export",
          "Last week’s archive"
        ],
        "why": "The replica trails the outage by three minutes."
      },
      {
        "label": "Use the nightly export as the sole recovery copy.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The export is many hours older than the outage."
      },
      {
        "label": "How many minutes of writes may be missing from that copy?",
        "options": [
          "3 minutes",
          "11 minutes",
          "16 minutes"
        ],
        "why": "Compare the final replicated write with the start of the outage."
      },
      {
        "label": "Approved maximum age of recovered data",
        "options": [
          "5 minutes",
          "20 minutes",
          "16 minutes"
        ],
        "why": "The recovery point objective sets the data loss limit."
      },
      {
        "label": "How long was the payment service unavailable, using the first good purchase?",
        "options": [
          "16 minutes",
          "11 minutes",
          "19 minutes"
        ],
        "why": "A ready server at 11:31 is only an intermediate milestone. The purchase succeeded at 11:36."
      },
      {
        "label": "Deadline for successful purchases",
        "options": [
          "11:40",
          "11:25",
          "11:51"
        ],
        "why": "The 20-minute restoration target starts at 11:20."
      },
      {
        "label": "Standby startup alone proves that a register can take payments.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "A transaction tests the service from the user’s side."
      },
      {
        "label": "Which result can the incident lead report?",
        "options": [
          "Both recovery targets were met",
          "Only the data recovery target was met",
          "Only the restoration time target was met"
        ],
        "why": "Three minutes is within five, and sixteen is within twenty."
      },
      {
        "label": "How should staff handle queued receipts?",
        "options": [
          "Reconcile unique transaction IDs before posting missing purchases",
          "Replay all receipts without matching IDs",
          "Discard the queue after failover"
        ],
        "why": "Matching IDs prevents duplicate charges while recovering omitted records."
      },
      {
        "label": "Retain the register queue until reconciliation is verified.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The receipts support reconciliation and help identify missing purchases."
      }
    ],
    "why": "Measure lost writes and unavailable time separately. Reconcile the register queue after recovery."
  },
  {
    "id": 198,
    "obj": "4.8",
    "v7": "4.9",
    "title": "Payroll transfer review",
    "role": "Incident investigator",
    "prompt": "A payroll clerk denies exporting a staff directory. Correlate the evidence before deciding what the records actually prove.",
    "exhibit": "CASE 07  /  Clocks in UTC\nIdentity provider and file service use accurate time.\nProxy clock is 4 minutes fast.\n08:12  Identity  Session M7 for clerk account\n08:14  Files     Directory export, M7, 12 MB\n08:19  Proxy     12 MB upload, unknown destination, M7\n08:16  Identity  Session M7 revoked\nProxy does not inspect content.",
    "steps": [
      {
        "name": "Identify the session",
        "size": 2
      },
      {
        "name": "Align the clocks",
        "size": 2
      },
      {
        "name": "Order the events",
        "size": 2
      },
      {
        "name": "Test the claim",
        "size": 2
      },
      {
        "name": "Preserve evidence",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "Which value best connects the events?",
        "options": [
          "The session identifier M7",
          "The size of the directory alone",
          "The clerk’s job title"
        ],
        "why": "An identifier carried across sources is stronger evidence than matching file sizes."
      },
      {
        "label": "Which record establishes the export time?",
        "options": [
          "File service",
          "Identity provider",
          "Proxy clock"
        ],
        "why": "The file service records the export at 08:14."
      },
      {
        "label": "When did the upload occur on the accurate timeline?",
        "options": [
          "08:15",
          "08:19",
          "08:23"
        ],
        "why": "Subtract the four-minute offset from the proxy time. Retain the raw timestamps."
      },
      {
        "label": "Overwrite the original proxy timestamps to remove the offset.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Keep the original records and apply the correction in a working timeline."
      },
      {
        "label": "Was the upload before or after revocation?",
        "options": [
          "One minute before",
          "Three minutes after",
          "Seven minutes after"
        ],
        "why": "The corrected time precedes 08:16."
      },
      {
        "label": "From export to upload, how much time passed?",
        "options": [
          "1 minute",
          "5 minutes",
          "4 minutes"
        ],
        "why": "The export occurred at 08:14 and the corrected upload at 08:15."
      },
      {
        "label": "What can the investigator support?",
        "options": [
          "The export and upload shared a session, but the content is unverified",
          "The clerk personally sent the directory",
          "Revocation failed to block a later upload"
        ],
        "why": "A session is not proof of the operator’s identity. Byte counts alone cannot establish file contents."
      },
      {
        "label": "Matching byte counts prove the files were identical.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "Different files can be the same size."
      },
      {
        "label": "Preserve timestamped source logs and document the four-minute offset.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "A second investigator must be able to reproduce the correlation."
      },
      {
        "label": "Which follow-up would best test whether the same file left the device?",
        "options": [
          "Compare endpoint file transfer telemetry with the exported file identifier",
          "Check the clerk’s next scheduled work shift",
          "Compare the total number of directory entries"
        ],
        "why": "Endpoint evidence can connect a specific file to a transfer when a proxy records only size."
      }
    ],
    "why": "Correlate identifiers and normalize clocks before drawing conclusions. Report what the evidence supports and what remains unknown."
  },
  {
    "id": 199,
    "obj": "5.2",
    "v7": "5.2",
    "title": "Studio outage budget",
    "role": "Risk analyst",
    "prompt": "The campus radio station is deciding whether to fund an alternate broadcast link. Assess the exposure and recommend how to track the remaining risk.",
    "exhibit": "RISK FILE  /  Studio uplink\nEstimated loss per outage     $12,000\nCurrent frequency            3 outages per year\nWith backup                  1 outage per year\nAnnual backup cost           $9,000\nLoss per outage stays the same.\nPolicy requires owner review above $10,000 in residual annual loss.",
    "steps": [
      {
        "name": "Establish exposure",
        "size": 2
      },
      {
        "name": "Estimate residual loss",
        "size": 2
      },
      {
        "name": "Compare annual costs",
        "size": 2
      },
      {
        "name": "Classify the decision",
        "size": 2
      },
      {
        "name": "Assign ownership",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "Loss for one studio outage",
        "options": [
          "$12,000",
          "$36,000",
          "$9,000"
        ],
        "why": "The estimate per event is $12,000."
      },
      {
        "label": "What is the present annualized loss expectancy?",
        "options": [
          "$36,000",
          "$12,000",
          "$4,000"
        ],
        "why": "Multiply the loss per event by the expected annual frequency."
      },
      {
        "label": "Expected outages per year with the backup",
        "options": [
          "1",
          "2",
          "3"
        ],
        "why": "Frequency drops from three outages to one."
      },
      {
        "label": "What is the expected annual loss after installing the link, excluding its price?",
        "options": [
          "$12,000",
          "$9,000",
          "$21,000"
        ],
        "why": "One remaining outage costs $12,000. The subscription is a separate control expense."
      },
      {
        "label": "Expected reduction before subscription fees",
        "options": [
          "$24,000",
          "$15,000",
          "$9,000"
        ],
        "why": "Avoiding two $12,000 losses saves $24,000 before costs."
      },
      {
        "label": "What net annual benefit is expected after paying for the backup?",
        "options": [
          "$15,000",
          "$24,000",
          "$27,000"
        ],
        "why": "Subtract $12,000 in remaining loss and $9,000 in control cost from $36,000."
      },
      {
        "label": "Which risk treatment does the alternate link implement?",
        "options": [
          "Mitigation",
          "Transfer",
          "Avoidance"
        ],
        "why": "The station continues operating and makes service interruptions less frequent."
      },
      {
        "label": "The link transfers all financial liability to a provider.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "The backup reduces frequency. No transfer agreement is described."
      },
      {
        "label": "How far above the review threshold is the expected remaining loss?",
        "options": [
          "$2,000",
          "$9,000",
          "$12,000"
        ],
        "why": "Subtract the $10,000 threshold from $12,000."
      },
      {
        "label": "What should happen to the remaining risk?",
        "options": [
          "Send the $12,000 exposure to the owner for review",
          "Close it because the control saves money",
          "Record only the price of the link as residual risk"
        ],
        "why": "The remaining expected loss exceeds the review threshold."
      }
    ],
    "why": "Financial benefit and risk tolerance are separate decisions. A cost-effective control can leave enough risk to require review."
  },
  {
    "id": 200,
    "obj": "4.5",
    "v7": "4.6",
    "title": "Newsroom access",
    "role": "Identity administrator",
    "prompt": "The campus newspaper is replacing shared editorial accounts. Apply the approved access rules and decide what to do when staff roles change.",
    "exhibit": "EDITORIAL ACCESS  /  Approved matrix\nReporter    Draft and submit own stories\nReviewer    Comment on submitted stories\nPublisher   Release approved stories\nRule        Authors cannot approve their own articles\nGuest       Review one assigned story for 48 hours\nAudit       Identify the person behind every change",
    "steps": [
      {
        "name": "Provision identities",
        "size": 2
      },
      {
        "name": "Evaluate requests",
        "size": 3
      },
      {
        "name": "Enforce separation",
        "size": 2
      },
      {
        "name": "Restrict guests",
        "size": 2
      },
      {
        "name": "Verify the transfer",
        "size": 2
      }
    ],
    "tasks": [
      {
        "label": "Which account design meets the audit requirement?",
        "options": [
          "Individual identities linked to editorial roles",
          "One shared identity for each shift",
          "An anonymous editing link with a strong password"
        ],
        "why": "Shared credentials make individual attribution unreliable."
      },
      {
        "label": "Let the whole editorial shift use a shared login.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Each change must be traceable to an individual."
      },
      {
        "label": "A reporter must comment on one colleague’s submission. What should change?",
        "options": [
          "Grant review permission for that story only",
          "Grant full publishing rights",
          "Make the reporter a site administrator"
        ],
        "why": "Limit the additional access to the task and resource."
      },
      {
        "label": "A reporter submits their own draft.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "Submitting a draft is part of the reporter role."
      },
      {
        "label": "A reviewer publishes a story without a publisher role.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Release is reserved for publishers."
      },
      {
        "label": "Which rule prevents a writer from approving their own submission?",
        "options": [
          "Compare the current reviewer with the author before approval",
          "Require a longer password for reviewers",
          "Log every approval once a month"
        ],
        "why": "A transaction-level check enforces separation of duties even when roles overlap."
      },
      {
        "label": "An author with two roles approves their own article.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The author restriction still applies when roles overlap."
      },
      {
        "label": "What is the best setting for the guest?",
        "options": [
          "Scope review to the assigned article with automatic expiry",
          "Allow access to all drafts for 48 hours",
          "Give a permanent account and request a yearly review"
        ],
        "why": "Both resource scope and duration are specified."
      },
      {
        "label": "A guest comments on another team’s unassigned draft.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The guest is limited to one assigned article."
      },
      {
        "label": "Retain the release permission after the transfer to reporter only.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Retained rights can cause privilege creep."
      },
      {
        "label": "A publisher transfers to reporting only. How should the editor verify the change?",
        "options": [
          "Remove publishing rights and verify effective permissions including inherited groups",
          "Add reporter access and retain existing groups",
          "Change the display name and wait for the password to expire"
        ],
        "why": "Role changes should remove unneeded privileges, including inherited permissions."
      }
    ],
    "why": "Use named accounts, narrow permissions and time limits. Check effective access after each role change."
  },
  {
    "id": 201,
    "obj": "1.3",
    "v7": "1.4",
    "title": "Release signing incident",
    "role": "Software trust coordinator",
    "prompt": "A game studio paused distribution after a signing laptop disappeared. Decide which releases can ship, where to store the replacement key and how to communicate trust to players.",
    "exhibit": "RELEASE RECORD  /  Client 3.2\n09:10  Laptop lost with signing key K1\n09:25  Build A signed with K1, origin unknown\n10:00  Key K2 created in managed hardware\n10:10  Build B from a verified source, signed by K2\nCatalog  Independently managed certificate list\nRule  Block suspect keys and unverifiable builds.",
    "steps": [
      {
        "name": "Contain the loss",
        "size": 2
      },
      {
        "name": "Handle the replacement",
        "size": 2
      },
      {
        "name": "Review the build queue",
        "size": 2
      },
      {
        "name": "Restore trust",
        "size": 2
      },
      {
        "name": "Document the outcome",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "Suspend releases signed by K1.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The lost laptop could expose the key."
      },
      {
        "label": "Continue trusting K1 until its ordinary expiration.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Suspected compromise requires prompt revocation."
      },
      {
        "label": "Destination for K2 private operations",
        "options": [
          "Managed hardware",
          "Public catalog",
          "Player download folder"
        ],
        "why": "Private signing operations should remain inside the protected device."
      },
      {
        "label": "Material that players receive",
        "options": [
          "Public verification certificate",
          "Private signing key",
          "Key recovery credentials"
        ],
        "why": "Verifiers need the public component."
      },
      {
        "label": "Build A with a valid signature from the suspect laptop",
        "options": [
          "Hold",
          "Release"
        ],
        "why": "A valid signature cannot re-establish custody of K1."
      },
      {
        "label": "Build B after independent K2 validation",
        "options": [
          "Release",
          "Hold"
        ],
        "why": "The source and trusted replacement signature are verified."
      },
      {
        "label": "Where should players obtain the new verification certificate?",
        "options": [
          "Managed catalog",
          "Unverified mirror",
          "Comment on a download page"
        ],
        "why": "The catalog is managed independently of a distribution mirror."
      },
      {
        "label": "What should happen to the certificate for K1?",
        "options": [
          "Request revocation",
          "Extend its validity",
          "Publish its private key"
        ],
        "why": "Revocation signals the loss of trust before normal expiry."
      },
      {
        "label": "What does successful K2 verification support?",
        "options": [
          "The signed bytes have not changed since signing",
          "The build is guaranteed free of bugs",
          "The download is confidential"
        ],
        "why": "Signature verification detects later changes to the signed content."
      }
    ],
    "why": "A signature binds a file to a key. The trust decision also depends on the key’s custody and the source of the file."
  },
  {
    "id": 202,
    "obj": "2.3",
    "v7": "2.2",
    "title": "Festival vendor alerts",
    "role": "Message triage analyst",
    "prompt": "The student festival desk has three requests before ticket sales open. Sort the reports, check the evidence and decide which contacts need follow-up.",
    "exhibit": "APPROVED VENDOR  /  tickets.example\nA   Email from billing@ticket5.example requests new payment details.\nB   Text message directs volunteers to a payroll sign-in link.\nC   Voice caller asks for a login code.\nD   Expected ticket manifest in the authenticated vendor portal.\nKnown contact  Procurement directory\nNo evidence of a successful sign-in yet.",
    "steps": [
      {
        "name": "Classify the channel",
        "size": 3
      },
      {
        "name": "Route the messages",
        "size": 3
      },
      {
        "name": "Verify the supplier",
        "size": 1
      },
      {
        "name": "Evaluate evidence",
        "size": 2
      },
      {
        "name": "Escalate safely",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "Report A",
        "options": [
          "Email phishing",
          "Voice phishing",
          "Text phishing"
        ],
        "why": "An email uses a lookalike domain."
      },
      {
        "label": "Report B",
        "options": [
          "Smishing",
          "Vishing",
          "Tailgating"
        ],
        "why": "Smishing is delivered by text message."
      },
      {
        "label": "Report C",
        "options": [
          "Vishing",
          "Smishing",
          "USB baiting"
        ],
        "why": "The request arrived by voice."
      },
      {
        "label": "Send A to procurement for independent verification.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "A payment change from an unfamiliar domain needs verification."
      },
      {
        "label": "Open B on the payroll computer.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Use a trusted portal rather than a link from an unexpected message."
      },
      {
        "label": "Retrieve D from the known portal after verifying the account.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The authenticated portal matches the expected delivery path."
      },
      {
        "label": "Best callback source",
        "options": [
          "Procurement directory",
          "Number supplied in A",
          "Caller ID from C"
        ],
        "why": "Use independently maintained contact details."
      },
      {
        "label": "A uses a lookalike domain.",
        "options": [
          "Supported",
          "Unsupported"
        ],
        "why": "The digit 5 replaces the last letter of tickets."
      },
      {
        "label": "The payroll account was definitely compromised.",
        "options": [
          "Unsupported",
          "Supported"
        ],
        "why": "No successful session or credential entry is confirmed."
      },
      {
        "label": "What should go in the ticket?",
        "options": [
          "Channel, timestamps and preserved reports",
          "A copied login code",
          "A claim that funds were stolen"
        ],
        "why": "Record the relevant evidence without including authentication secrets."
      }
    ],
    "why": "Classify each channel, verify requests through independent contacts and distinguish suspected exposure from confirmed access."
  },
  {
    "id": 203,
    "obj": "3.3",
    "v7": "3.3",
    "title": "Research data release",
    "role": "Data protection analyst",
    "prompt": "Researchers need attendance trends for a grant. Prepare a release that supports their analysis within the campus privacy rules.",
    "exhibit": "DATA REQUEST  /  Spring term\nRequired  Attendance totals by program only\nMinimum published group  10 students\nRobotics  8    Art  41    Music  10\nSource  Name, student ID, program, attendance\nTransfer  Managed portal for named researchers\nRetention ends  June 30, including shared copies.",
    "steps": [
      {
        "name": "Trim the export",
        "size": 3
      },
      {
        "name": "Apply the minimum",
        "size": 3
      },
      {
        "name": "Check inference risk",
        "size": 1
      },
      {
        "name": "Set permissions",
        "size": 2
      },
      {
        "name": "Close the release",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "Student ID",
        "options": [
          "Remove",
          "Keep"
        ],
        "why": "The recipient does not require individual records."
      },
      {
        "label": "Program name",
        "options": [
          "Keep",
          "Remove"
        ],
        "why": "The analysis groups results by program."
      },
      {
        "label": "Student name",
        "options": [
          "Remove",
          "Keep"
        ],
        "why": "A name is unnecessary for an aggregate."
      },
      {
        "label": "Robotics",
        "options": [
          "Suppress",
          "Publish"
        ],
        "why": "Eight falls below ten."
      },
      {
        "label": "Art",
        "options": [
          "Publish",
          "Suppress"
        ],
        "why": "Forty-one exceeds the minimum."
      },
      {
        "label": "Music",
        "options": [
          "Publish",
          "Suppress"
        ],
        "why": "The minimum includes a group of ten."
      },
      {
        "label": "All other program totals are visible. What should happen to the grand total?",
        "options": [
          "Suppress it if it reveals the hidden group by subtraction",
          "Publish it in another tab",
          "Include the roster as a footnote"
        ],
        "why": "A total can undo suppression through simple subtraction."
      },
      {
        "label": "Grant named researchers read access.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "Access should be limited to approved recipients."
      },
      {
        "label": "Enable a permanent public sharing link.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "The approved transfer is restricted and time-limited."
      },
      {
        "label": "What closes the June 30 retention task?",
        "options": [
          "Verify deletion of shared copies and record completion",
          "Rename the shared file",
          "Remove the portal bookmark"
        ],
        "why": "An expiration date requires a verified disposal action."
      }
    ],
    "why": "Share a minimal summary, protect it in transit and through storage, then verify disposal. Avoid totals that expose suppressed cells."
  },
  {
    "id": 204,
    "obj": "4.8",
    "v7": "4.9",
    "title": "Evidence intake",
    "role": "Evidence custodian",
    "prompt": "A campus video editing station was isolated after an unauthorized export. Prepare its evidence record and identify gaps before analysis starts.",
    "exhibit": "CUSTODY FILE  /  E-806\nSerial VX-29    Device isolated, running\n09:10 UTC  Jordan seals item E-806\n09:35 UTC  Jordan signs release to Lee\n09:36 UTC  Receiving signature blank\nImage digest captured at acquisition\nPolicy  Work only on verified copies.\nPreserve originals and log every handoff.",
    "steps": [
      {
        "name": "Identify the item",
        "size": 2
      },
      {
        "name": "Audit custody",
        "size": 3
      },
      {
        "name": "Resolve the gap",
        "size": 1
      },
      {
        "name": "Validate the image",
        "size": 2
      },
      {
        "name": "Prepare analysis",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "Unique evidence reference",
        "options": [
          "E-806",
          "Editing station",
          "09:35"
        ],
        "why": "The evidence tag follows the item through transfers."
      },
      {
        "label": "Physical hardware identifier",
        "options": [
          "VX-29",
          "E-806",
          "Jordan"
        ],
        "why": "The serial number distinguishes this hardware from other stations."
      },
      {
        "label": "Release time recorded",
        "options": [
          "Present",
          "Missing"
        ],
        "why": "The release was recorded at 09:35 UTC."
      },
      {
        "label": "Receiving signature recorded",
        "options": [
          "Missing",
          "Present"
        ],
        "why": "The receiver field is blank."
      },
      {
        "label": "Time zone documented",
        "options": [
          "Present",
          "Missing"
        ],
        "why": "The log specifies UTC."
      },
      {
        "label": "Best next action",
        "options": [
          "Flag the gap and obtain a documented acknowledgment",
          "Backdate a signature on Lee’s behalf",
          "Delete the incomplete entry"
        ],
        "why": "Record the actual evidence and explain any delay."
      },
      {
        "label": "Compare the copy digest with the acquisition record.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The comparison can detect changes in the copy."
      },
      {
        "label": "Analyze an altered copy with a mismatched digest.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Investigate the mismatch and obtain a verified copy first."
      },
      {
        "label": "Where should analysis occur?",
        "options": [
          "On a verified working copy",
          "On the sealed original",
          "On an unrecorded export"
        ],
        "why": "The policy preserves the original for independent examination."
      }
    ],
    "why": "A verified copy protects the original. Document missing custody records accurately instead of guessing who received an item."
  },
  {
    "id": 205,
    "obj": "4.4",
    "v7": "4.4",
    "title": "Silent print servers",
    "role": "Monitoring engineer",
    "prompt": "A dashboard shows no print jobs at two sites. Find the missing signal, decide what the evidence supports and repair the alert policy.",
    "exhibit": "COLLECTOR  /  15:00 UTC\nHeartbeat every 60 seconds, even when idle.\nPage on-call after 3 consecutive missed beats.\nNorth   Last beat 14:59   Jobs 0\nSouth   Last beat 14:53   Jobs 0\nEast    Last beat 15:00   Jobs 21\nMaintenance  None approved\nThe collector is receiving other event types.",
    "steps": [
      {
        "name": "Triage the sites",
        "size": 3
      },
      {
        "name": "Check the timeline",
        "size": 2
      },
      {
        "name": "Interpret the silence",
        "size": 1
      },
      {
        "name": "Configure alerts",
        "size": 2
      },
      {
        "name": "Test the rule",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "North",
        "options": [
          "Monitor",
          "Page"
        ],
        "why": "One interval has elapsed."
      },
      {
        "label": "South",
        "options": [
          "Page",
          "Monitor"
        ],
        "why": "Seven minutes exceeds the three-beat threshold."
      },
      {
        "label": "East",
        "options": [
          "Monitor",
          "Page"
        ],
        "why": "East sent its heartbeat at 15:00."
      },
      {
        "label": "First missed beat at South",
        "options": [
          "14:54",
          "14:53",
          "14:56"
        ],
        "why": "The first missed interval is one minute after the last receipt."
      },
      {
        "label": "Earliest page time",
        "options": [
          "14:56",
          "14:55",
          "15:00"
        ],
        "why": "The missed beats are 14:54, 14:55 and 14:56."
      },
      {
        "label": "What can you conclude about South?",
        "options": [
          "Its heartbeat path needs investigation",
          "The printer is definitely powered off",
          "There were no print requests"
        ],
        "why": "A missing heartbeat does not identify which component failed."
      },
      {
        "label": "Require a print job before sending a heartbeat.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Heartbeats must be independent of activity."
      },
      {
        "label": "Route missing heartbeat events to the duty analyst.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "The policy calls for a page to the responsible team."
      },
      {
        "label": "Best acceptance test",
        "options": [
          "Simulate three missed signals in staging, verify the page and restore the signal",
          "Print one document",
          "Review the dashboard color scheme"
        ],
        "why": "A full test covers detection, notification and recovery."
      }
    ],
    "why": "A missing activity record can mean an idle service. An independent heartbeat and tested routing make collection failures visible."
  },
  {
    "id": 206,
    "obj": "5.3",
    "v7": "5.3",
    "title": "Vendor exit review",
    "role": "Supplier risk coordinator",
    "prompt": "A transcription contract ends Friday. Campus services must retain needed records, close supplier access and document deletion before the exit file is approved.",
    "exhibit": "EXIT FILE  /  VoiceWorks\nThu 15:00  Export created, contents unchecked\nFri 17:00  Support access must end\nActive   Service token and two named users\nRetention  Supplier must erase copies within 14 days\nEvidence  Signed deletion record covering backups\nOwner  Procurement lead",
    "steps": [
      {
        "name": "Prepare the transfer",
        "size": 3
      },
      {
        "name": "Close access",
        "size": 3
      },
      {
        "name": "Verify revocation",
        "size": 1
      },
      {
        "name": "Review the deletion receipt",
        "size": 2
      },
      {
        "name": "Escalate exceptions",
        "size": 1
      }
    ],
    "tasks": [
      {
        "label": "Validate file counts against the source.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "A comparison detects omissions."
      },
      {
        "label": "Test a sample of exported transcripts.",
        "options": [
          "Allow",
          "Deny"
        ],
        "why": "Successful export alone does not prove readability."
      },
      {
        "label": "Delete the source before validation.",
        "options": [
          "Deny",
          "Allow"
        ],
        "why": "Keep the source available until recovery is verified."
      },
      {
        "label": "Service token at the cutoff",
        "options": [
          "Revoke",
          "Keep"
        ],
        "why": "An integration can continue even when user accounts are closed."
      },
      {
        "label": "Both named support users at the cutoff",
        "options": [
          "Revoke",
          "Keep"
        ],
        "why": "Supplier access must end at the agreed time."
      },
      {
        "label": "Approved campus archive owner",
        "options": [
          "Keep",
          "Revoke"
        ],
        "why": "The campus still needs a custodian."
      },
      {
        "label": "What confirms completion?",
        "options": [
          "Disabled grants and a verified denial through the approved access test",
          "A deleted desktop shortcut",
          "A closed purchasing ticket"
        ],
        "why": "The test verifies an enforcement decision."
      },
      {
        "label": "Receipt covers live records only.",
        "options": [
          "Return",
          "Accept"
        ],
        "why": "The contract includes backups."
      },
      {
        "label": "Signed record covers all copies within fourteen days.",
        "options": [
          "Accept",
          "Return"
        ],
        "why": "Both the scope and deadline match."
      },
      {
        "label": "No receipt has arrived by the deadline. What next?",
        "options": [
          "Document the exception and escalate to procurement",
          "Declare closure because access was disabled",
          "Issue a new service token"
        ],
        "why": "Loss of access does not demonstrate deletion."
      }
    ],
    "why": "A complete exit requires usable records, verified revocation and evidence for all copies covered by the contract."
  },
  {
    "id": 207,
    "obj": "1.1",
    "v7": "1.1",
    "prompt": "What is the primary function of the new alert?",
    "context": "Researchers enter the archive with badges. A new rule requires an alert whenever a door remains open for more than 30 seconds. Fire code requires the door to stay usable for emergency exits. The facility manager wants to classify the alert separately from the badge reader.",
    "pick": 1,
    "choices": [
      "Detective",
      "Preventive",
      "Corrective",
      "Directive"
    ],
    "reasons": [
      "The alarm reports an open door after the threshold is reached.",
      "The badge reader can deny entry. The alert does not block passage.",
      "The alarm itself does not close the door or restore the latch.",
      "A posted rule tells staff what to do. The alert observes a condition."
    ],
    "why": "Classify the specific action being evaluated. The existing reader and the new alert serve different purposes."
  },
  {
    "id": 208,
    "obj": "1.1",
    "v7": "1.2",
    "prompt": "Which change best prevents one employee from completing the entire transaction?",
    "context": "A scholarship processor can approve an award and edit the bank account receiving it. All staff already use strong authentication. An audit finds that a single employee can redirect an award and approve the change without another person seeing it.",
    "pick": 1,
    "choices": [
      "Require a different authorized person to approve a recipient change",
      "Require the processor to authenticate a second time",
      "Send an end-of-month export to audit",
      "Rotate processors between departments each quarter"
    ],
    "reasons": [
      "The system can compare both identities before allowing payment.",
      "It verifies the same identity twice.",
      "The payment could leave before an audit detects it.",
      "An individual still has both powers during each rotation."
    ],
    "why": "Enforce independent authorization at the point where money could be redirected."
  },
  {
    "id": 209,
    "obj": "1.2",
    "v7": "1.3",
    "prompt": "What must be demonstrated before approving the release?",
    "context": "A new staff scheduling release passed unit tests. In a rehearsal the team discovered that the release rewrites stored rosters into a format the old version cannot read. The current recovery plan only reinstalls the old application. The maintenance window is tomorrow.",
    "pick": 1,
    "choices": [
      "Restore a representative roster and open it in the previous version",
      "Double the number of web servers",
      "Notify staff of a longer maintenance window",
      "Verify the new interface in another browser"
    ],
    "reasons": [
      "This tests the failure identified in rehearsal.",
      "More capacity cannot make the previous version read the new format.",
      "Communication gives users warning but leaves recovery untested.",
      "Browser compatibility is unrelated to the stored format."
    ],
    "why": "Test recovery of the data and the application as a compatible pair."
  },
  {
    "id": 210,
    "obj": "1.3",
    "v7": "1.4",
    "prompt": "Which method best lets students verify the university released the download?",
    "context": "Students download an accessibility plug-in from several volunteer mirrors. Each mirror hosts both the file and a text file containing its checksum. A mirror operator could replace both. The university already publishes a trusted verification certificate through its managed software catalog.",
    "pick": 1,
    "choices": [
      "Verify a university digital signature using the catalog certificate",
      "Compare the file to a second checksum on the same mirror",
      "Require larger download files to be compressed",
      "Check that the mirror uses a secure web connection"
    ],
    "reasons": [
      "The mirror cannot issue a valid university signature with the public certificate.",
      "Both checksums are controlled by the same operator.",
      "Compression does not authenticate the publisher.",
      "Transport protection authenticates the mirror, not the university publisher."
    ],
    "why": "Use a trust source independent of the mirror."
  },
  {
    "id": 211,
    "obj": "1.1",
    "v7": "1.2",
    "prompt": "Which design enforces this requirement most directly?",
    "context": "A student can sign into the library from a personal device. Staff payroll exports require a university-managed device and recent verification. During a valid session a laptop falls out of compliance. The library must remain available, but the next payroll export must be refused.",
    "pick": 1,
    "choices": [
      "Evaluate device health and session assurance on each payroll request",
      "Trust all devices on the campus network until logout",
      "Shorten passwords for library accounts",
      "Allow exports and review a monthly report"
    ],
    "reasons": [
      "The sensitive action can be refused without ending library access.",
      "A location check would miss the mid-session change.",
      "Password length is unrelated to device posture.",
      "Detection after an export misses the required enforcement point."
    ],
    "why": "Make the decision at the protected resource using current context."
  },
  {
    "id": 212,
    "obj": "2.3",
    "v7": "2.2",
    "prompt": "Which response most reliably verifies the request?",
    "context": "A campus club receives a call from someone claiming to be a printing vendor. The caller knows the event name and asks the treasurer to read a one-time login code. The number shown on the phone matches a familiar number on the club website.",
    "pick": 1,
    "choices": [
      "End the call and contact the vendor through the approved directory",
      "Ask the caller to repeat the public event date",
      "Trust the call because the displayed number matches",
      "Ask for a different employee from the same call"
    ],
    "reasons": [
      "The directory supplies an independent contact path.",
      "The date is public and proves little about identity.",
      "Displayed caller information can be misleading.",
      "The current caller still controls the connection."
    ],
    "why": "Use a separately established channel and keep login codes private."
  },
  {
    "id": 213,
    "obj": "2.5",
    "v7": "2.4",
    "prompt": "Which explanation best fits the pattern?",
    "context": "Security staff see the same source make one failed sign-in against each of 240 accounts in twenty minutes. No single account approaches the lockout threshold. There is no evidence about where any usernames or passwords came from, and no successful sign-in is recorded.",
    "pick": 1,
    "choices": [
      "Suspected password spraying",
      "Repeated guessing against one account",
      "Confirmed theft of an active session",
      "A user mistyping a password after a reset"
    ],
    "reasons": [
      "Activity spread thinly across many identities fits this pattern.",
      "There is only one failure per identity.",
      "The record shows failed logins, with no session evidence.",
      "One user would not normally generate attempts for 240 identities."
    ],
    "why": "The breadth of accounts and low attempt count per account are the strongest clues."
  },
  {
    "id": 214,
    "obj": "2.2",
    "v7": "2.1",
    "prompt": "Which motivation is most strongly supported by the evidence?",
    "context": "A design studio receives a threat to publish unreleased character art unless it transfers money. The sender supplies a sample of a private draft. Systems are still accessible, no files appear encrypted and the message makes no political demand.",
    "pick": 1,
    "choices": [
      "Financial extortion",
      "Political activism",
      "Destruction of production systems",
      "Authorized security testing"
    ],
    "reasons": [
      "The sender demands payment in exchange for withholding material.",
      "There is no stated political demand.",
      "The threat concerns disclosure while the systems still work.",
      "An unsolicited demand for payment is not evidence of authorization."
    ],
    "why": "The demand and consequence reveal the objective even if the actor’s identity is unknown."
  },
  {
    "id": 215,
    "obj": "2.4",
    "v7": "2.3",
    "prompt": "Which action most completely eliminates this unnecessary exposure?",
    "context": "The university retires a ticketing site and removes it from the public directory. Its old hostname still resolves to a running server using software the vendor no longer supports. The records have already been migrated, and the service owner confirms no applications depend on the server.",
    "pick": 1,
    "choices": [
      "Decommission the old service and remove its obsolete records",
      "Change the text on the old login page",
      "Remove only the public hostname",
      "Accept the risk until the next annual review"
    ],
    "reasons": [
      "This ends the running service and removes the stale name.",
      "The unsupported application remains active.",
      "The service can remain reachable through other paths.",
      "There is no remaining service need to justify keeping it online."
    ],
    "why": "Retire the unused asset through change control and verify its removal."
  },
  {
    "id": 216,
    "obj": "2.6",
    "v7": null,
    "prompt": "Which design most directly limits the consequences if the assistant follows the embedded text?",
    "context": "An admissions assistant summarizes uploaded essays. One essay contains text instructing the assistant to ignore its normal job and reveal other students’ notes. The assistant only needs the applicant’s essay and never needs access to the rest of the admissions system.",
    "pick": 1,
    "choices": [
      "Supply only the current essay and deny the assistant access to other records",
      "Increase the maximum summary length",
      "Rely entirely on a stronger instruction at the top of the essay",
      "Store all applicants’ notes in the same conversation"
    ],
    "reasons": [
      "Even a bad model decision cannot retrieve data outside the permitted scope.",
      "Output length does not constrain data access.",
      "Another instruction is not an enforced access boundary.",
      "This exposes more records than the task requires."
    ],
    "why": "Treat documents as untrusted input and enforce data boundaries outside the model."
  },
  {
    "id": 217,
    "obj": "3.1",
    "v7": "3.1",
    "prompt": "Who is responsible for deploying and validating that update?",
    "context": "The campus housing team runs its own application on rented virtual machines. The provider manages the physical facility, networking hardware and hypervisor. A critical operating system update is available for the guest servers. The contract does not include managed operating system services.",
    "pick": 1,
    "choices": [
      "The campus team that manages the guest operating systems",
      "The provider’s physical security group",
      "The hypervisor vendor",
      "The housing application’s end users"
    ],
    "reasons": [
      "The customer controls the guest software in this arrangement.",
      "Facility access is separate from guest administration.",
      "The patch applies to the guest, not the virtualization platform.",
      "Application access gives residents no server management responsibility."
    ],
    "why": "Assign responsibility according to the service boundary in the contract."
  },
  {
    "id": 218,
    "obj": "3.2",
    "v7": "3.2",
    "prompt": "Which design best enforces the required traffic pattern now?",
    "context": "Scoreboards in the athletics center receive schedules from one internal server. The displays do not need to contact one another, initiate connections to payroll or browse the internet. The devices cannot run endpoint software. A replacement would take a year.",
    "pick": 1,
    "choices": [
      "Use isolated device ports and allow only the schedule service",
      "Use a new network name with the same routing permissions",
      "Move displays and payroll to a common dedicated segment",
      "Add a warning to the on-screen calendar"
    ],
    "reasons": [
      "Port isolation blocks peer traffic. A narrow allow rule controls other destinations.",
      "Renaming leaves paths unchanged.",
      "The displays would share a trust boundary with payroll.",
      "A warning cannot enforce which devices may communicate."
    ],
    "why": "Enforce the rule where traffic leaves the devices and between peers."
  },
  {
    "id": 219,
    "obj": "3.3",
    "v7": "3.3",
    "prompt": "Which change best applies data minimization while preserving the requested analysis?",
    "context": "The registrar sends weekly enrollment summaries to the planning office. Analysts only need the number of students in each degree program. The current export includes full names, student numbers, addresses and dates of birth. The planning office has no reason to inspect individual records.",
    "pick": 1,
    "choices": [
      "Generate program totals before sharing the export",
      "Encrypt the full roster and share the key",
      "Replace names with codes while retaining all other fields",
      "Send the roster through a different transfer service"
    ],
    "reasons": [
      "The recipient gets exactly the figures needed.",
      "The recipient can still read all unnecessary fields.",
      "The unnecessary individual records remain.",
      "Changing transport does not reduce content."
    ],
    "why": "Reduce the information transferred at its source."
  },
  {
    "id": 220,
    "obj": "3.4",
    "v7": "3.4",
    "prompt": "Which improvement best addresses the failure observed in rehearsal?",
    "context": "The campus magazine replicates its production files to another region every minute. During rehearsal, an operator deletes the current issue. The deletion reaches the replica before the team notices. Editors want to recover yesterday’s work even if a production administrator makes a mistake.",
    "pick": 1,
    "choices": [
      "Keep versioned backups protected from production deletion and test restores",
      "Increase replication frequency to every second",
      "Place another replica in a third region with the same deletion behavior",
      "Add a second connection to the primary storage system"
    ],
    "reasons": [
      "Earlier versions survive an accidental deletion propagated to replicas.",
      "The deletion would propagate faster.",
      "Every mirror would still apply the deletion.",
      "A second path improves access to the same current state."
    ],
    "why": "Maintain independently protected recovery points and verify that they restore."
  },
  {
    "id": 221,
    "obj": "3.2",
    "v7": "3.2",
    "prompt": "Which design provides the narrowest required access?",
    "context": "A public course catalog needs to accept secure web requests. The database contains unpublished sections and must never accept a direct connection from an internet client. A separate application tier is available. The team must limit the effect of a compromise at the public edge.",
    "pick": 1,
    "choices": [
      "Expose the web tier and permit database connections only from the application tier",
      "Put all three tiers in the public subnet with identical permissions",
      "Publish the database behind a second public hostname",
      "Allow any encrypted connection to the database"
    ],
    "reasons": [
      "Public visitors have no direct path to the data store.",
      "Identical grants remove isolation between components.",
      "A different name still provides a public connection path.",
      "Encryption alone cannot limit connections to the application tier."
    ],
    "why": "Give each tier only the paths required for its role."
  },
  {
    "id": 222,
    "obj": "4.6",
    "v7": "4.7",
    "prompt": "Which design best limits the impact of a bad signal?",
    "context": "A support automation currently opens a ticket when an endpoint stops reporting. A proposed update would also disable the associated user. During a network outage the same alert can fire for hundreds of healthy devices. The desk wants automatic triage without a mass lockout.",
    "pick": 1,
    "choices": [
      "Keep automatic ticketing, cap actions and require approval before disabling accounts",
      "Increase the automation account’s permissions",
      "Allow every action and email the weekly totals",
      "Run the same workflow twice for each alert"
    ],
    "reasons": [
      "The team retains fast triage while preventing an unchecked wave of lockouts.",
      "Broader permissions increase the damage a faulty decision could cause.",
      "A weekly report arrives after the accounts would be disabled.",
      "Repeating the same signal adds no independent confirmation."
    ],
    "why": "Separate low-impact collection from high-impact changes and bound the number of accounts affected."
  },
  {
    "id": 223,
    "obj": "4.3",
    "v7": "4.3",
    "prompt": "Which remediation decision is best supported by these facts?",
    "context": "Two findings compete for one maintenance window. The first affects a public admissions service, is being exploited elsewhere and has a tested fix. The second has a higher severity rating but affects an isolated demonstration image that is powered off and scheduled for destruction tomorrow.",
    "pick": 1,
    "choices": [
      "Fix admissions first and verify retirement of the image",
      "Patch the image first because its rating is higher",
      "Wait for a confirmed local incident before fixing admissions",
      "Close both findings because the image is offline"
    ],
    "reasons": [
      "The live service combines reachability, real exploitation and business value.",
      "A numerical rating lacks information about this environment.",
      "A tested preventive change is available now.",
      "The admissions service remains exposed."
    ],
    "why": "Use exposure, exploitation evidence and business impact together with severity."
  },
  {
    "id": 224,
    "obj": "4.4",
    "v7": "4.4",
    "prompt": "How should the analyst tune the rule?",
    "context": "A new alert marks every scheduled archive export as suspicious. A review confirms the expected job uses one service identity, one destination and a fixed 20-minute window. Investigators still need to detect exports from that identity to another destination or at a different time.",
    "pick": 1,
    "choices": [
      "Exclude only the combination of approved identity, destination and time",
      "Ignore all activity by the archive account",
      "Disable export monitoring for the entire shift",
      "Increase the size threshold above the largest archive"
    ],
    "reasons": [
      "Changing any one condition still produces an alert.",
      "A different destination would also be ignored.",
      "Other users and destinations would escape review.",
      "A smaller unauthorized export could still matter."
    ],
    "why": "Make the exception as specific as the verified business activity."
  },
  {
    "id": 225,
    "obj": "4.7",
    "v7": "4.8",
    "prompt": "Which next action best reduces the chance of immediate reinfection?",
    "context": "A support technician has isolated a compromised computer, preserved the relevant evidence and removed the confirmed malicious files. The incident team has identified an outdated application as the entry point. A clean replacement image is available, but it contains the same outdated application.",
    "pick": 1,
    "choices": [
      "Patch or remove the affected application and validate the rebuilt device in isolation",
      "Reconnect the unchanged image to reduce downtime",
      "Archive the incident report and release the device",
      "Disable endpoint monitoring during the first day"
    ],
    "reasons": [
      "The original exposure is addressed before returning to service.",
      "It still contains the known exposure.",
      "Documentation does not repair the image.",
      "This reduces evidence of recurrence."
    ],
    "why": "Address the original cause before reconnecting the restored endpoint."
  },
  {
    "id": 226,
    "obj": "4.2",
    "v7": "4.2",
    "prompt": "Which record best supports that decision?",
    "context": "Facilities lends tablets to event staff. Two units share the same friendly name after a reset. The purchase record identifies a batch, but the help desk must determine which physical unit was issued to each worker and whether it returned before the next shift.",
    "pick": 1,
    "choices": [
      "A checkout history linking serial numbers to custodians and return times",
      "A list of wireless addresses observed in the event hall",
      "The invoice total for the entire batch",
      "The most recent device nickname"
    ],
    "reasons": [
      "Each transfer is tied to one physical unit and a time.",
      "Network presence does not prove return or assigned custody.",
      "A price cannot identify the current holder.",
      "The names are duplicated and can change."
    ],
    "why": "Use a stable device identifier and a recorded transfer between people."
  },
  {
    "id": 227,
    "obj": "5.1",
    "v7": "5.1",
    "prompt": "Which document should governance publish?",
    "context": "A university policy requires sensitive research records to remain protected while stored. Each department interprets this differently. Administrators ask for a mandatory document that names the approved storage settings and minimum configuration values. They already have a separate installation checklist for each platform.",
    "pick": 1,
    "choices": [
      "A technical standard",
      "A second statement of intent",
      "An optional guideline",
      "A new installation procedure for one platform"
    ],
    "reasons": [
      "A standard specifies required values that administrators can verify.",
      "Repeating the broad goal leaves configuration choices unresolved.",
      "Recommendations cannot establish a mandatory minimum.",
      "One procedure cannot define the common requirement across platforms."
    ],
    "why": "The missing document is the measurable requirement that implements the policy."
  },
  {
    "id": 228,
    "obj": "5.2",
    "v7": "5.2",
    "prompt": "What is the net expected annual financial effect of buying the service?",
    "context": "A records office expects a rare disruption to cost $40,000 each time it occurs. Historical data suggests one incident every four years. A proposed service costs $12,000 annually and would reduce the loss per incident to $8,000 without changing the frequency. Ignore indirect benefits for this calculation.",
    "pick": 1,
    "choices": [
      "A $4,000 net annual cost",
      "An $8,000 net annual saving",
      "A $20,000 net annual saving",
      "A $2,000 net annual cost"
    ],
    "reasons": [
      "The annual expense exceeds the expected reduction by $4,000.",
      "That is the reduction before paying the fee.",
      "This treats the event as annual instead of once every four years.",
      "That is the remaining annualized loss before the service fee."
    ],
    "why": "Expected loss falls from $10,000 to $2,000 per year. Compare the $8,000 reduction with the $12,000 yearly price."
  },
  {
    "id": 229,
    "obj": "5.3",
    "v7": "5.3",
    "prompt": "Which document should contain those measurable commitments?",
    "context": "A vendor reports 99.99% uptime for its learning platform. Students rely on the platform during final exams. Purchasing needs a contract term that defines how availability is measured, which maintenance windows are excluded and what happens if the provider misses the commitment.",
    "pick": 1,
    "choices": [
      "Service level agreement",
      "Non-disclosure agreement",
      "Rules of engagement",
      "Internal acceptable use policy"
    ],
    "reasons": [
      "It describes measurable service targets and consequences for missing them.",
      "Its primary concern is the handling of confidential information.",
      "These define the boundaries of an assessment.",
      "This governs user behavior rather than provider performance."
    ],
    "why": "Put service performance, measurement and remedies into an enforceable service commitment."
  },
  {
    "id": 230,
    "obj": "5.5",
    "v7": "5.5",
    "prompt": "What additional evidence would most directly establish operating effectiveness?",
    "context": "An auditor needs to establish that quarterly access reviews operated throughout the previous year. The security manager provides a current screenshot showing that reviews are enabled. The system maintains completed review records, including the reviewer, decisions and follow-up tickets for each quarter.",
    "pick": 1,
    "choices": [
      "Sample completed reviews and trace required removals to closed tickets across all four quarters",
      "Obtain a second screenshot of the current settings",
      "Read the draft policy for next year",
      "Count accounts listed in today’s directory"
    ],
    "reasons": [
      "This tests repeated operation and whether decisions led to action.",
      "It still covers one moment.",
      "Future intent cannot establish past performance.",
      "An account count provides no history of review decisions."
    ],
    "why": "Evidence must cover both the period in question and the actions taken."
  },
  {
    "id": 231,
    "obj": "5.6",
    "v7": "5.6",
    "prompt": "Which comparison provides the strongest evidence of improvement?",
    "context": "An awareness campaign teaches student employees to report suspicious messages through a help desk button. Nearly everyone completed the video. The next semester has twice as many employees, and leadership wants to know whether the training changed behavior rather than merely increasing attendance.",
    "pick": 1,
    "choices": [
      "Compare the percentage reporting equivalent practice messages within one hour before and after training",
      "Compare the total number of messages sent each term",
      "Count the number of video views",
      "Compare the price of the two campaigns"
    ],
    "reasons": [
      "The rate and time measure the target behavior and normalize for group size.",
      "Volume can increase simply because the group grew.",
      "Views measure participation rather than reporting behavior.",
      "Cost does not show whether employees acted differently."
    ],
    "why": "Compare the intended behavior under similar conditions and account for differences in group size."
  }
];
