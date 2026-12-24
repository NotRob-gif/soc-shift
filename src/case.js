// Guided fieldwork is separate from the scored SY0-701 question bank.
const evidence = [
  [
    'Inbox • 09:12',
    'The grant and library lures use award-check.example. Both impersonate university offices.',
  ],
  [
    'Maya • 09:18',
    'Received the grant lure and reported it without opening the link.',
  ],
  [
    'Leon • 09:23',
    'Entered his password on the fake library page at 09:16 and approved an unexpected prompt. He did not create a forwarding rule.',
  ],
  [
    'Logs • 09:26',
    'A new session at 09:17 created external forwarding at 09:18. The SOC was alerted immediately.',
  ],
  [
    'IT • 09:30',
    'Ticket MV-104 escalated. Revoke sessions, reset credentials and review mailbox rules.',
  ],
  [
    'IT • 09:34',
    'Recommended phishing-resistant sign-in, mail filtering and forwarding alerts.',
  ],
];
export function notesFor(stage) {
  return (
    evidence
      .filter((_, i) => stage >= [3, 5, 6, 7, 9, 10][i])
      .map(([a, b]) => `<p><b>${a}</b><br>${b}</p>`)
      .join('') || '<p>Evidence from the investigation will appear here.</p>'
  );
}
const message = (from, subject, body, target) => `
 <div class="mail"><b>${subject}</b><br>From · ${from}<hr>${body}<br><strong>Link preview</strong> · ${target}</div>`;
const grant = message(
  'Grants &lt;aid@award-check.example&gt;',
  'Last call for your grant',
  'You have 15 MINUTES to sign in or lose your $800 award.',
  'aid.mesa.example.award-check.example',
);
const reminder = message(
  'Library &lt;loans@mesa.example&gt;',
  'Loan reminder',
  'Your reserved book is ready. Visit the library desk by Friday.',
  'library.mesa.example',
);
const library = message(
  'Library &lt;desk@award-check.example&gt;',
  'Library access suspended',
  'Verify your password now to avoid a $50 fine.',
  'books.award-check.example',
);
const records =
  '<div class="mail"><b>Leon • Activity timeline</b><hr>09:04 · Known laptop · Library Wi-Fi<br>09:16 · Fake page submission reported<br>09:17 · New device · MFA approved<br>09:18 · New rule · Forward all mail to an external address<br>09:19 · Known laptop · Library Wi-Fi</div>';
// Each decision gives feedback before progression. The first option is
// the best supported response. Display order is randomized by the UI.
export const tasks = {
  2: [
    [
      'Inbox • 1 of 3',
      grant,
      'Which part of this link reveals the actual registered domain in this simulation?',
      ['award-check.example', 'mesa.example', 'aid.mesa.example'],
      'Read the host from the right. Here the last two labels identify the registered domain. The university name is tucked into a misleading subdomain.',
    ],
    [
      'Inbox • 1 of 3',
      grant,
      'Which pair of clues most strongly supports reporting this message?',
      [
        'Off-campus domain and manufactured urgency',
        'A dollar amount and capital letters alone',
        'An address with a subdomain and a deadline alone',
      ],
      'The sender and sign-in host are outside mesa.example. Threatening an immediate loss adds pressure to skip verification. Preserve and report the message.',
    ],
    [
      'Inbox • 2 of 3',
      reminder,
      'Mesa Vista uses mesa.example. How should you handle this reminder?',
      [
        'Check the reservation in the bookmarked portal',
        'Declare it safe based only on the display name',
        'Report it as confirmed fraud because it has a deadline',
      ],
      'The host is consistent with the campus domain and the request is routine. Names can be spoofed and accounts compromised. A known portal avoids trusting the email.',
    ],
    [
      'Inbox • 3 of 3',
      library,
      'What connects this message to the grant email?',
      [
        'The shared award-check.example domain',
        'The matching penalty amount',
        'The same purported department',
      ],
      'Different stories reuse infrastructure. Report both as suspected phishing and preserve the original messages and headers. The security team can search for other recipients.',
    ],
  ],
  6: [
    [
      'Library PC',
      records,
      'Which event best supports persistence beyond the initial sign-in?',
      [
        '09:18 · External forwarding rule',
        '09:17 · Sign-in from a new device',
        '09:19 · Known laptop online',
      ],
      'A forwarding rule can keep copying new mail even after a password reset. Leon denies creating one. The SOC has received a high-priority alert.',
    ],
    [
      'Library PC',
      records,
      'What should the response team preserve to corroborate the report?',
      [
        'Authentication and mailbox audit records with timestamps',
        'Only a screenshot of the login page',
        'Leon’s current password and next one-time code',
      ],
      'Preserve time-aligned logs and original messages in an access-controlled case. Credentials and one-time codes should never be collected in a ticket.',
    ],
  ],
  8: [
    [
      'MV-104 • Category',
      '',
      'Which classification belongs on the ticket?',
      [
        'Phishing with suspected account compromise',
        'Unplanned library service outage',
        'Physical theft of student equipment',
      ],
      'Two messages use the same external domain to solicit credentials. Leon’s submission and an unexpected session make this more than an unsolicited advertising report.',
    ],
    [
      'MV-104 • Impact',
      '',
      'Which incident summary is accurate?',
      [
        'One reported credential submission, one recipient who did not click, wider scope unknown',
        'Confirmed compromise of all campus accounts',
        'No exposure because MFA was enabled',
      ],
      'Document what you can support. Approval of a fraudulent push can allow sign-in. Search for more recipients without claiming unconfirmed victims.',
    ],
    [
      'MV-104 • Response',
      '',
      'What should IT prioritize under the incident playbook?',
      [
        'Escalate urgently, revoke sessions, secure credentials and remove unauthorized rules after recording them',
        'Close the ticket after deleting the email',
        'Have Leon change his password next week and leave active sessions alone',
      ],
      'Contain active access promptly. Coordinate credential reset and MFA review with verified IT staff. Preserve evidence, remove persistence and monitor for renewed activity.',
    ],
  ],
  9: [
    [
      'Security kiosk • Identity',
      '',
      'Which sign-in control best resists a fake campus login page?',
      [
        'Origin-bound FIDO2 security keys or passkeys',
        'Longer passwords as the only factor',
        'More frequent approval prompts',
      ],
      'The authenticator binds a credential to the legitimate relying party. A different site cannot request a valid sign-in for the campus domain.',
    ],
    [
      'Security kiosk • Email',
      '',
      'Which action directly reduces exposure to these two lures?',
      [
        'Quarantine matching messages and block confirmed malicious URLs',
        'Rely solely on DMARC for mesa.example',
        'Block all messages containing the word “library”',
      ],
      'DMARC helps prevent direct spoofing of a protected domain. An attacker using another domain can still pass authentication for it. Filter confirmed indicators and monitor for variants.',
    ],
    [
      'Security kiosk • Monitoring',
      '',
      'Which change helps find similar compromises earlier?',
      [
        'Alert on new external forwarding rules and correlate with unusual sessions',
        'Disable mailbox auditing to reduce alert volume',
        'Rely only on an annual policy review',
      ],
      'Logging and correlation make suspicious changes visible. Analysts still need to validate legitimate exceptions and investigate the associated sessions.',
    ],
  ],
};
export const interviews = [
  [
    'Maya',
    'That grant would cover my books. For a second I thought I’d missed the deadline.',
    [
      [
        'What did the email promise?',
        'An $800 grant. It said I had fifteen minutes to claim it. The sender looked like Financial Aid until I expanded the address.',
      ],
      [
        'Did you follow the link?',
        'No. I used the report button. My friend Leon got a different message in the library, though. He looked worried.',
      ],
    ],
  ],
  [
    'Leon',
    'I thought the library was going to fine me. Please don’t tell me I’ve made things worse.',
    [
      [
        'You did the right thing reporting. What happened?',
        'I opened the link at 09:16 and entered my campus password. A prompt popped up, so I approved it. Then the page went blank.',
      ],
      [
        'Did you set up email forwarding?',
        'No. I got a notification about a mail rule I didn’t recognize. I’ve called IT from the directory. They’re securing my account now.',
      ],
    ],
  ],
];
