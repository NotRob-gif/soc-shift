// Original practice scenarios aligned to CompTIA Security+ SY0-701.
// The first choice is the key. Shuffle a copy for display to preserve it.
export const questions = [
  // 1.0 General Security Concepts
  {
    objective: '1.1',
    prompt:
      'A system alerts the SOC when a student sets up external email forwarding. Forwarding stays active. What function does the alert serve?',
    choices: ['Detective', 'Preventive', 'Corrective', 'Deterrent'],
    explanation:
      'A detective control identifies an event. Blocking the change would be preventive. Removing an unauthorized forwarding rule afterward would be corrective.',
  },
  {
    objective: '1.2',
    prompt:
      'A scholarship record is still private and available, but someone changed the payment amount without approval. Which property was lost?',
    choices: [
      'Integrity',
      'Availability',
      'Confidentiality',
      'Non-repudiation',
    ],
    explanation:
      'Integrity protects data against unauthorized changes. Confidentiality limits who can read it, and availability keeps it accessible to authorized users.',
  },
  {
    objective: '1.2',
    prompt:
      'The portal verifies your identity, then checks whether your role lets you view a ticket. What is that second step?',
    choices: [
      'Authorization',
      'Authentication',
      'Accounting',
      'Identification',
    ],
    explanation:
      'Authorization decides what an identity may do. Authentication verifies the identity, and accounting records actions for later review.',
  },
  {
    objective: '1.2',
    prompt:
      'A professor connects from a campus office. Which access decision best fits zero trust?',
    choices: [
      'Check identity and device health',
      'Trust the office network by default',
      'Trust all campus-issued laptops',
      'Grant access by building location',
    ],
    explanation:
      'Zero trust evaluates each access request using signals such as identity and device posture. A familiar location or campus asset tag alone does not establish trust.',
  },
  {
    objective: '1.2',
    prompt:
      'The SOC deploys a decoy web server with fake records to observe suspicious activity. What is this system called?',
    choices: ['Honeypot', 'Honeytoken', 'Jump server', 'Load balancer'],
    explanation:
      'A honeypot is a decoy system used to attract and monitor activity. A honeytoken is a decoy item, such as a unique fake credential, whose use can trigger an alert.',
  },
  {
    objective: '1.3',
    prompt:
      'A proposed mail filter might block registration notices. What should document how to restore the old settings if the change fails?',
    choices: [
      'Backout plan',
      'Impact analysis',
      'Maintenance window',
      'Approval record',
    ],
    explanation:
      'A backout plan specifies how to return to a known working state. An impact analysis predicts disruptions, and a maintenance window sets the time for the change.',
  },
  {
    objective: '1.3',
    prompt:
      'Before updating the identity service, the team lists connected apps and estimates how an outage would affect finals. What is it doing?',
    choices: [
      'Impact analysis',
      'Version control',
      'Acceptance testing',
      'Change approval',
    ],
    explanation:
      'Impact analysis examines dependencies and consequences before a change. Its findings help approvers decide whether to proceed and when to schedule the work.',
  },
  {
    objective: '1.4',
    prompt:
      'A powered-off loaner laptop is lost. Which control best protects all personal files on its internal drive if the drive is removed?',
    choices: [
      'Full-disk encryption',
      'A screen lock timeout',
      'A browser privacy setting',
      'A VPN connection',
    ],
    explanation:
      'Full-disk encryption protects stored files when the decryption key stays secure. A screen lock protects a running session, and a VPN protects network traffic.',
  },
  {
    objective: '1.4',
    prompt:
      'Students need to check who published a software update and whether it changed after release. What should they verify?',
    choices: [
      'A trusted publisher’s digital signature',
      'The file size listed on a mirror',
      'The download site’s privacy policy',
      'The timestamp in the file name',
    ],
    explanation:
      'A valid signature checked against a trusted publisher key supports authenticity and integrity. File size and timestamps alone cannot establish who signed the release.',
  },

  // 2.0 Threats, Vulnerabilities, and Mitigations
  {
    objective: '2.1',
    prompt:
      'A department stores student work in a cloud app it bought without the required IT review. What term describes this use?',
    choices: [
      'Shadow IT',
      'Managed services',
      'Third-party assessment',
      'Authorized outsourcing',
    ],
    explanation:
      'Shadow IT is technology used outside the organization’s approval or oversight. It can leave sensitive files outside normal access reviews and backup procedures.',
  },
  {
    objective: '2.2',
    prompt:
      'A student gets an SMS claiming a tuition refund is waiting behind a sign-in link. Which term specifically identifies this channel?',
    choices: ['Smishing', 'Vishing', 'Watering hole', 'Tailgating'],
    explanation:
      'Smishing uses text messages as phishing lures. Vishing uses voice calls. Check the refund through a known campus portal and report the suspicious message.',
  },
  {
    objective: '2.2',
    prompt:
      'A message from a dean’s hijacked mailbox asks payroll to reroute a deposit. Which incident best describes this request?',
    choices: [
      'Business email compromise',
      'Denial of service',
      'Watering hole attack',
      'Supply chain compromise',
    ],
    explanation:
      'Business email compromise uses a trusted business identity to induce an action such as redirecting funds. Confirm payment changes through an independent, known contact.',
  },
  {
    objective: '2.2',
    prompt:
      'An email says “Your account closes in ten minutes.” Which social engineering principle does the deadline exploit?',
    choices: ['Urgency', 'Consensus', 'Familiarity', 'Reciprocity'],
    explanation:
      'A deadline creates urgency to discourage verification. Consensus relies on what others supposedly did, while familiarity relies on recognition or a relationship.',
  },
  {
    objective: '2.3',
    prompt:
      'A lab router has the latest firmware, but the vendor has permanently ended support for this model. What is the underlying issue?',
    choices: [
      'End-of-life hardware',
      'Missing the latest patch',
      'An expired user account',
      'An untrusted certificate',
    ],
    explanation:
      'End-of-life products may receive no future fixes even when fully patched today. Plan a supported replacement and limit exposure while the lab migrates.',
  },
  {
    objective: '2.4',
    prompt:
      'Shared files suddenly become unreadable, and a note demands payment to restore them. Which threat best fits the evidence?',
    choices: ['Ransomware', 'Spyware', 'Keylogger', 'Adware'],
    explanation:
      'Loss of access paired with a payment demand is characteristic of ransomware. Preserve the evidence and follow the response plan to contain the incident.',
  },
  {
    objective: '2.4',
    prompt:
      'One account signs in from Texas and then Japan four minutes later. Which indicator should the analyst investigate first?',
    choices: [
      'Impossible travel',
      'Resource exhaustion',
      'Account lockout',
      'Missing logs',
    ],
    explanation:
      'The time between sign-ins is too short for physical travel. Verify device and VPN context before concluding the account is compromised, since network exits can change.',
  },
  {
    objective: '2.5',
    prompt:
      'A tutor needs to read assigned tickets but currently has campus-wide edit rights. Which principle directly addresses the excess access?',
    choices: [
      'Least privilege',
      'Separation of duties',
      'Job rotation',
      'Network segmentation',
    ],
    explanation:
      'Least privilege limits permissions to what a task requires. Give the tutor read access only to assigned tickets. Separation of duties divides sensitive work among people.',
  },
  {
    objective: '2.5',
    prompt:
      'The campus wants to limit how far an incident on guest Wi-Fi can spread into research systems. Which change most directly helps?',
    choices: [
      'Separate networks with access rules',
      'Increase wireless signal strength',
      'Keep guest logs for a longer period',
      'Add a second wireless controller',
    ],
    explanation:
      'Segmentation creates boundaries between networks. Enforce rules at those boundaries so guest devices cannot initiate connections to protected research systems.',
  },

  // 3.0 Security Architecture
  {
    objective: '3.1',
    prompt:
      'The university rents virtual machines. Campus IT manages the guest operating systems and apps while the provider runs the hardware. Which model fits?',
    choices: [
      'Infrastructure as a service',
      'Platform as a service',
      'Software as a service',
      'Function as a service',
    ],
    explanation:
      'In IaaS, the provider manages the underlying infrastructure. Campus IT generally owns guest OS patching and application security. In PaaS, the provider also manages the platform.',
  },
  {
    objective: '3.1',
    prompt:
      'The registrar uses a vendor-hosted email application. Which task typically stays with the university under this SaaS arrangement?',
    choices: [
      'Review staff mailbox permissions',
      'Patch the provider’s hypervisor',
      'Replace failed server disks',
      'Secure the provider’s server racks',
    ],
    explanation:
      'Under shared responsibility, the customer still manages its users, data and access settings. The provider generally operates the infrastructure and application.',
  },
  {
    objective: '3.2',
    prompt:
      'A network sensor must stop matching malicious traffic before it reaches the lab. Which deployment can directly drop the packets?',
    choices: [
      'Inline prevention system',
      'Passive detection sensor',
      'Read-only packet capture',
      'Central log collector',
    ],
    explanation:
      'An inline intrusion prevention system sits in the traffic path and can drop packets. Passive sensors observe copies of traffic and can alert on what they see.',
  },
  {
    objective: '3.2',
    prompt:
      'Administrators must reach private servers through one hardened host that records their sessions. Which component fits?',
    choices: [
      'Jump server',
      'Load balancer',
      'DNS resolver',
      'Web application firewall',
    ],
    explanation:
      'A jump server provides a controlled entry point for administrative sessions. Restrict direct access to the private servers so administrators must use that entry point.',
  },
  {
    objective: '3.3',
    prompt:
      'A transcript is moving from the registrar’s server to a student’s browser over HTTPS. What is the state of the data on the network?',
    choices: ['In transit', 'At rest', 'In use', 'Archived'],
    explanation:
      'Data moving between systems is in transit. TLS protects it during transfer. A saved copy is at rest, and data being processed in memory is in use.',
  },
  {
    objective: '3.3',
    prompt:
      'The help desk must see only the last four digits of a student ID on screen. The full value must stay in the database. Which technique fits?',
    choices: [
      'Dynamic data masking',
      'Full-disk encryption',
      'Database replication',
      'File integrity monitoring',
    ],
    explanation:
      'Dynamic masking hides selected characters when displaying data to a role. Disk encryption protects storage but does not decide which digits an authorized app displays.',
  },
  {
    objective: '3.4',
    prompt:
      'A registration service needs a fully equipped recovery site with current replicated data and minimal startup time. Which site type fits best?',
    choices: ['Hot site', 'Warm site', 'Cold site', 'Offline archive'],
    explanation:
      'A hot site maintains systems and current data ready for rapid failover. A warm site needs more preparation, while a cold site may provide little beyond space and utilities.',
  },
  {
    objective: '3.4',
    prompt:
      'An incident could damage every backup reachable from the production network. Which addition best limits that risk?',
    choices: [
      'A tested offline backup copy',
      'A second writable network share',
      'A larger online disk array',
      'An always-connected mirror',
    ],
    explanation:
      'An offline copy is disconnected and outside the reach of a network incident while stored. Test restoration regularly. A live mirror can replicate corrupted data.',
  },
  {
    objective: '3.4',
    prompt:
      'The library wants clients to keep reaching healthy web servers when one instance fails. What can route requests based on health checks?',
    choices: [
      'Load balancer',
      'Backup scheduler',
      'Certificate authority',
      'Network tap',
    ],
    explanation:
      'A load balancer can detect a failed instance and route requests to healthy ones. The service still needs enough spare capacity to handle the redirected traffic.',
  },

  // 4.0 Security Operations
  {
    objective: '4.1',
    prompt:
      'Campus IT must enforce screen locks and remotely wipe lost university phones. Which tool best manages these settings centrally?',
    choices: [
      'Mobile device management',
      'Web content filtering',
      'Network intrusion detection',
      'File integrity monitoring',
    ],
    explanation:
      'Mobile device management applies policies to enrolled devices and can issue a wipe command. A lost phone generally must reconnect to receive that command.',
  },
  {
    objective: '4.2',
    prompt:
      'A working SSD held confidential admissions data. It must be reused internally. What should happen before reassignment?',
    choices: [
      'Sanitize it and verify the result',
      'Delete files and empty the trash',
      'Rename the existing user profile',
      'Physically shred the drive',
    ],
    explanation:
      'Use an approved sanitization method appropriate for the SSD and verify it. Ordinary deletion may leave recoverable data, and destruction prevents the required reuse.',
  },
  {
    objective: '4.3',
    prompt:
      'A scanner flags an outdated app. An analyst verifies the fix is installed and the scanner misread the version. How should the finding be classified?',
    choices: [
      'False positive',
      'False negative',
      'True positive',
      'Accepted risk',
    ],
    explanation:
      'A false positive reports a problem that verification shows is absent. A false negative misses a real problem. Record the evidence so the team can tune the check.',
  },
  {
    objective: '4.4',
    prompt:
      'Analysts need to correlate sign-in logs, mail alerts and firewall events in one searchable timeline. Which tool is designed for this?',
    choices: [
      'SIEM',
      'Password vault',
      'Spam filter',
      'Network access control',
    ],
    explanation:
      'Security information and event management collects and correlates events from multiple sources. Consistent timestamps help analysts reconstruct the sequence.',
  },
  {
    objective: '4.5',
    prompt:
      'A domain owner wants to publish how receivers should handle email that fails both aligned SPF and aligned DKIM checks. What should it use?',
    choices: ['DMARC', 'SPF alone', 'DKIM alone', 'DNSSEC'],
    explanation:
      'DMARC publishes a handling policy and checks alignment with the visible From domain. One aligned pass from SPF or DKIM suffices. A lookalike domain may still pass its own checks.',
  },
  {
    objective: '4.6',
    prompt:
      'Which sign-in pair uses two different authentication factor types?',
    choices: [
      'Password and hardware security key',
      'Password and memorized PIN',
      'Fingerprint and face scan',
      'Smart card and hardware token',
    ],
    explanation:
      'A password is something you know, and a hardware key is something you have. Two secrets are both knowledge factors, and two biometric checks are both inherence factors.',
  },
  {
    objective: '4.7',
    prompt:
      'An automated workflow enriches phish reports, opens tickets and requests approval before blocking a sender. What coordinates the tools?',
    choices: [
      'Security orchestration',
      'Data classification',
      'Asset discovery',
      'Change logging',
    ],
    explanation:
      'Orchestration links tools into a coordinated workflow. Automation can handle repetitive steps while a human reviews disruptive actions that might affect legitimate mail.',
  },
  {
    objective: '4.8',
    prompt:
      'Responders isolate an affected workstation to limit spread while keeping it available for analysis. Which response phase does that action support?',
    choices: ['Containment', 'Eradication', 'Recovery', 'Lessons learned'],
    explanation:
      'Containment limits damage and spread. Eradication removes the cause, recovery restores trusted operations, and a lessons learned review improves the response process.',
  },
  {
    objective: '4.9',
    prompt:
      'Which source most directly shows which managed laptops requested the IP address for a suspicious domain through the campus resolver?',
    choices: [
      'DNS query logs',
      'Badge access records',
      'Backup job history',
      'Email delivery logs',
    ],
    explanation:
      'Resolver logs can link a queried name to a client and timestamp. A lookup alone does not prove a page loaded or that a student entered credentials.',
  },

  // 5.0 Security Program Management and Oversight
  {
    objective: '5.1',
    prompt:
      'Which document should explain whether students may use campus lab computers for personal projects?',
    choices: [
      'Acceptable use policy',
      'Incident response plan',
      'Data retention schedule',
      'Vendor service agreement',
    ],
    explanation:
      'An acceptable use policy defines permitted and prohibited uses of resources. It gives students a clear standard before they start using shared equipment.',
  },
  {
    objective: '5.1',
    prompt:
      'A policy requires identity checks before account recovery. What should list the exact steps an analyst must follow for each check?',
    choices: [
      'Procedure',
      'Risk appetite statement',
      'Privacy notice',
      'Strategic plan',
    ],
    explanation:
      'A procedure describes repeatable steps for performing a task. The policy sets the requirement. A privacy notice tells people how their data is handled.',
  },
  {
    objective: '5.2',
    prompt:
      'Insurance reimburses part of the cost of an eligible data breach. Which risk strategy applies to that portion of the loss?',
    choices: ['Transfer', 'Avoidance', 'Acceptance', 'Mitigation'],
    explanation:
      'Insurance transfers specified financial consequences to another party. The university still owns its security duties and retains risks outside the policy’s coverage.',
  },
  {
    objective: '5.2',
    prompt:
      'A campus outage costs $8,000 per incident and occurs twice a year on average. What is the annualized loss expectancy?',
    choices: ['$16,000', '$4,000', '$8,000', '$80,000'],
    explanation:
      'Multiply the single loss expectancy by the annualized rate of occurrence. Two incidents at $8,000 each give an expected annual loss of $16,000. Actual losses can vary.',
  },
  {
    objective: '5.2',
    prompt:
      'After enabling stronger sign-in checks, the team estimates the likelihood and impact of account compromise that remains. What is this risk called?',
    choices: [
      'Residual risk',
      'Inherent risk',
      'Risk appetite',
      'Risk tolerance',
    ],
    explanation:
      'Residual risk remains after controls are applied. Inherent risk is the exposure before controls. The team compares what remains with the risk it is willing to accept.',
  },
  {
    objective: '5.3',
    prompt:
      'A contract must let the university inspect a cloud vendor’s security controls. Which clause most directly grants that permission?',
    choices: [
      'Right to audit',
      'Uptime commitment',
      'Non-disclosure',
      'Payment terms',
    ],
    explanation:
      'A right-to-audit clause establishes permission to examine a vendor’s controls within agreed limits. A confidentiality clause governs how information may be shared.',
  },
  {
    objective: '5.4',
    prompt:
      'The university decides why and how student records are processed. A vendor acts only on its instructions. Which privacy role does the university hold?',
    choices: [
      'Data controller',
      'Data processor',
      'Data subject',
      'External auditor',
    ],
    explanation:
      'The controller determines the purposes and means of processing. The vendor acts as processor in this example. The students described by the records are the data subjects.',
  },
  {
    objective: '5.5',
    prompt:
      'An independent accounting firm examines campus controls against defined criteria and issues a formal audit report. Which activity is this?',
    choices: [
      'External audit',
      'Self-assessment',
      'Internal audit',
      'Tabletop exercise',
    ],
    explanation:
      'An external audit is performed by an independent party outside the organization. A self-assessment is conducted by the organization itself, and a tabletop rehearses a scenario.',
  },
  {
    objective: '5.6',
    prompt:
      'The SOC wants to know whether students report suspicious email promptly. Which training metric most directly measures that behavior?',
    choices: [
      'Time from delivery to first report',
      'Attendance at awareness training',
      'Number of emails blocked at the gateway',
      'Average time spent on course slides',
    ],
    explanation:
      'Time to first report measures how quickly a simulation produces a warning. Pair it with the percentage who report to see whether the behavior is widespread.',
  },
];
