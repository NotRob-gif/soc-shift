// System labs: local accounts, cloud storage, mobile fleet, Linux and chatbot.
export default (ui) => {
  const { btn, tools, note, coach, chip, verdict, tabs, check, select, esc } =
    ui;
  const { fields, table, facts, order, screen, win } = ui;

  /* 4. Restrict local accounts */
  const people = [
    ['Guest', 'Built-in account for guest access', '3 Sep 2026'],
    ['lena.ortiz', 'Printer setup, added by IT', 'Today 08:02'],
    ['evan.cho', 'Contractor', '29 Sep 2026'],
    ['mina.shah', 'New hire, waiting for setup', 'Never'],
    ['svc-print', 'Print service', 'Today 07:30'],
  ];
  const roster = [
    ['Lena Ortiz', 'Circulation clerk', 'Active'],
    ['Evan Cho', 'Shelving contractor', 'Contract ended 30 Sep 2026'],
    ['Mina Shah', 'On-site support, LIB-04', 'Started today'],
    ['svc-print', 'Owned by IT Print Services', 'In use'],
  ];
  const lengths = ['6 characters', '8 characters', '14 characters'];
  const locks = ['Never', 'After 5 failed tries', 'After 50 failed tries'];
  const holds = ['1 minute', '15 minutes', 'Until an administrator unlocks it'];
  const goal = [
    (u) => !(u & 1) && !(u & 6),
    (u) => u === 9,
    (u) => !(u & 1) && !(u & 6),
    (u) => u === 11,
    (u) => u === 1,
  ];
  const accounts = {
    slug: 'accounts',
    title: 'Restrict local accounts',
    tool: 'Local users and groups',
    time: '8 min',
    domain: 4,
    v7: '4.6 / 2.5',
    v8: '4.5 / 4.1',
    icon: [
      '....kkkk....',
      '...kooook...',
      '...kowwok...',
      '...kwwwwk...',
      '....kwwk....',
      '..kkbbbbkk..',
      '.kbbbbbbbbk.',
      '.kbbbbbkkkk.',
      '.kbbbbkyyyyk',
      '.kbbbbkykkyk',
      '.kkkkkkyyyyk',
      '.......kkkk.',
    ],
    brief:
      'Workstation LIB-04 has not been reviewed in a year. Compare its accounts with the HR roster, remove access nobody should have and fix the password policy. Someone still has to be able to manage the computer.',
    guide: [
      [
        'Open the HR roster. Find out who still works here and what each account is for.',
        (s) => s.tab === 2 || s.u2 !== 13,
      ],
      [
        'Disable Guest and Evan. Take away their extra groups too, so nothing comes back if an account is enabled again.',
        (s) => goal[0](s.u0) && goal[2](s.u2),
      ],
      [
        'Leave Lena with a normal local sign-in. Give Mina the local administrator access her job needs.',
        (s) => goal[1](s.u1) && goal[3](s.u3),
      ],
      [
        'The print service should run without being able to sign in at the keyboard or act as an administrator.',
        (s) => goal[4](s.u4),
      ],
      [
        'Fix the password policy, then test the sign-ins.',
        (s) =>
          s.length === 2 &&
          s.lock === 1 &&
          s.hold === 1 &&
          !s.reverse &&
          s.tested === 1,
      ],
    ],
    learn:
      'Disabling an account blocks sign-in and keeps its history. Group membership is separate, so review both. Lockout slows password guessing, and service accounts should never double as a person\u2019s login.',
    job: 'On Windows, <code>net user evan.cho /active:no</code> disables an account and <code>net localgroup Administrators</code> lists who has admin rights. Password policy lives in <code>secpol.msc</code> or Group Policy.',
    start: {
      tab: 0,
      user: 0,
      u0: 9,
      u1: 15,
      u2: 13,
      u3: 8,
      u4: 11,
      length: 1,
      lock: 0,
      hold: 0,
      reverse: 1,
      tested: 0,
    },
    limits: {
      tab: 2,
      user: 4,
      u0: 15,
      u1: 15,
      u2: 15,
      u3: 15,
      u4: 15,
      length: 2,
      lock: 2,
      hold: 2,
    },
    nav: ['tab', 'user'],
    changed(s, field) {
      if (/^u\d$|^(length|lock|hold|reverse)$/.test(field)) s.tested = 0;
      if (field === 'tested') return 'Sign-in test finished.';
    },
    checks: (s) => [
      [
        goal[0](s.u0),
        'Guest',
        'Disable Guest and clear its extra groups.',
        'Nobody can use the shared guest login.',
      ],
      [
        goal[1](s.u1),
        'Lena Ortiz',
        'Lena is a clerk. She needs to sign in at the desk, without administrator rights or remote access.',
        'A bad download now runs with a clerk\u2019s rights, not an administrator\u2019s.',
      ],
      [
        goal[2](s.u2),
        'Evan Cho',
        'His contract ended. Disable the account, keep it for the record and remove its groups.',
        'Access ended with the contract, and the history is still there.',
      ],
      [
        goal[3](s.u3),
        'Mina Shah',
        'Mina supports this computer. Enable her account with local sign-in and administrator rights, but no remote access.',
        'One named person can manage the computer.',
      ],
      [
        goal[4](s.u4),
        'Print service account',
        'Keep the service running, but remove administrator rights and keyboard sign-in.',
        'A stolen service password cannot be used at the desk.',
      ],
      [
        s.length === 2 && !s.reverse,
        'Password storage and length',
        'Require 14 characters and stop storing passwords in a reversible form.',
        'Long passwords resist guessing, and stored values cannot be turned back into passwords.',
      ],
      [
        s.lock === 1 && s.hold === 1,
        'Account lockout',
        'The standard calls for a 15-minute lock after 5 failed tries.',
        'Guessing slows to a crawl without locking people out all day.',
      ],
      [
        s.tested,
        'Sign-ins tested',
        'Run the sign-in test after your last change.',
        'You confirmed who can get in and who cannot.',
      ],
    ],
    view(s) {
      const i = s.user,
        u = s['u' + i],
        yes = (bits) => (u, ok = (u & bits) === bits) => (ok ? 'Yes' : 'No');
      const local = yes(9),
        admin = yes(3),
        remote = yes(5);
      const list = table(
        ['Account', 'Description', 'Last sign-in', 'Status'],
        people.map(([name, about, seen], j) => ({
          on: i === j,
          cells: [
            btn(name, 'set', 'user:' + j, i === j ? 'selected' : ''),
            about,
            seen,
            s['u' + j] & 1 ? 'Enabled' : 'Disabled',
          ],
        })),
      );
      const sheet =
        `<div class="sheet"><h4>${people[i][0]} properties</h4>` +
        tools(
          check(s, 'u' + i, 1, 'Account enabled'),
          check(s, 'u' + i, 8, 'May sign in at this computer'),
        ) +
        '<h4>Member of</h4>' +
        tools(
          check(s, 'u' + i, 2, 'Administrators'),
          check(s, 'u' + i, 4, 'Remote Desktop Users'),
        ) +
        '</div>';
      const policy =
        fields(
          select(s, 'length', lengths, 'Minimum password length'),
          select(s, 'lock', locks, 'Lock the account'),
          select(s, 'hold', holds, 'Keep it locked for'),
        ) +
        tools(
          check(s, 'reverse', 1, 'Store passwords using reversible encryption'),
        );
      return (
        win(
          'LIB-04',
          order('Access standard AS-4', [
            'Disable accounts when people leave. Keep them so the history survives. Guest stays off.',
            'Staff get a standard local sign-in. Only on-site support belongs in Administrators.',
            'No remote desktop on shared workstations.',
            'Service accounts run services. No keyboard sign-in and no administrator rights.',
            'Passwords have at least 14 characters and are never stored in a reversible form. Lock for 15 minutes after 5 failed tries.',
          ]) +
            tabs(s, 'tab', ['Users', 'Password policy', 'HR roster'], 'View') +
            [
              list + sheet,
              policy,
              table(['Name', 'Job', 'Status'], roster),
            ][s.tab],
          'Shared workstation',
        ) +
        win(
          'Sign-in test',
          tools(btn('Test sign-ins', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Account', 'At the desk', 'As administrator', 'Remote', 'Standard'],
                  people.map(([name], j) => {
                    const m = s['u' + j];
                    return [name, local(m), admin(m), remote(m), verdict(goal[j](m))];
                  }),
                ) +
                facts([
                  [
                    '300 guesses at lena.ortiz',
                    [
                      'All 300 were allowed',
                      'Locked after 5',
                      'Locked after 50',
                    ][s.lock],
                  ],
                  [
                    'Print service',
                    s.u4 & 1 ? 'Running' : 'Stopped. Printing is down',
                  ],
                ])
              : note('Results appear here. Test again after each change.')),
          'Simulated',
        )
      );
    },
    solution: [
      ['bit', 'u0:1'],
      ['bit', 'u1:6'],
      ['bit', 'u2:1'],
      ['bit', 'u2:4'],
      ['bit', 'u3:1'],
      ['bit', 'u3:2'],
      ['bit', 'u4:10'],
      ['set', 'length:2'],
      ['set', 'lock:1'],
      ['set', 'hold:1'],
      ['bit', 'reverse:1'],
      ['set', 'tested:1'],
    ],
  };

  /* 5. Review cloud storage */
  const callers = [
    'Everyone (public)',
    'Intake app',
    'Reviewer',
    'Backup worker',
  ];
  const rights = ['Read', 'Write', 'Delete'];
  const verbs = ['GetObject', 'PutObject', 'DeleteObject'];
  // Time, caller, request, object, status.
  const log = [
    ['09:14:03', 'intake-app', 'PUT', 'applications/1042.json', 200],
    ['09:20:41', 'reviewer', 'GET', 'applications/1042.json', 403],
    ['09:31:10', 'anonymous', 'GET', 'exports/award-list.csv', 200],
    ['09:33:55', 'anonymous', 'GET', 'applications/0990.json', 200],
    ['09:40:07', 'backup-worker', 'GET', 'applications/1042.json', 200],
    ['09:44:19', 'anonymous', 'DELETE', 'exports/award-list.csv', 403],
    ['09:47:32', 'anonymous', 'GET', 'exports/award-list.csv', 200],
  ];
  const leaked = 4 + 8 + 64;
  const requests = [
    [0, 0, 'award-list.csv', false],
    [1, 1, 'a new application', true],
    [1, 0, 'an application', false],
    [2, 0, 'an application', true],
    [2, 1, 'an application', false],
    [3, 0, 'every object', true],
    [3, 2, 'an application', false],
  ];
  const copies = [
    'A backup folder in the same bucket',
    'A second bucket, same account and same administrators',
    'A separate backup account with 30-day object lock',
  ];
  const wanted = [0, 2, 1, 1];
  const can = (s, who, right) => {
    const open = s.shut ? 0 : s.r0;
    return Boolean(((who ? s['r' + who] : 0) | open) & (1 << right));
  };
  function policy(s) {
    const names = ['*', 'intake-app', 'reviewer', 'backup-worker'];
    const lines = names
      .map((name, i) => [name, verbs.filter((_, j) => s['r' + i] & (1 << j))])
      .filter(([, list]) => list.length)
      .map(
        ([name, list]) =>
          `  { "Effect": "Allow", "Principal": "${name}",\n    "Action": [${list.map((v) => `"${v}"`).join(', ')}] }`,
      );
    return `"BlockPublicAccess": ${Boolean(s.shut)},\n"Statement": [\n${lines.join(',\n')}\n]`;
  }
  const cloud = {
    slug: 'cloud',
    title: 'Review cloud storage',
    tool: 'Cloud storage console',
    time: '9 min',
    domain: 3,
    v7: '3.1 / 3.3',
    v8: '3.1 / 3.3',
    icon: [
      '............',
      '....kkkk....',
      '...kwwwwk...',
      '.kkwwwwwwkk.',
      'kwwwwwwwwwwk',
      'kwwwwwwwwwwk',
      '.kssssssssk.',
      '..kkkkkkkk..',
      '...kbbbbk...',
      '...kbyybk...',
      '...kbbbbk...',
      '...kkkkkk...',
    ],
    brief:
      'A student found a scholarship file with a web search. Work out what was exposed, close public access, give each service only what it needs and protect the backups from a stolen admin login.',
    guide: [
      [
        'Read the access log. Flag every request where an anonymous caller received data. A 403 was refused, so nothing leaked.',
        (s) => s.leak === leaked,
      ],
      [
        'Block public access and remove the public grant. The block protects you if someone adds a grant later.',
        (s) => Boolean(s.shut) && s.r0 === 0,
      ],
      [
        'Give the intake app write only. Reviewers and the backup worker only read.',
        (s) => s.r1 === 2 && s.r2 === 1 && s.r3 === 1,
      ],
      [
        'Turn on versioning and logging. Put the backup copy where a stolen admin login cannot delete it.',
        (s) => Boolean(s.versions && s.audit) && s.copy === 2,
      ],
      ['Replay the requests against the new policy.', (s) => s.tested === 1],
    ],
    learn:
      'One public grant exposes a bucket no matter how careful the other grants are. The log tells you what actually left, which decides who has to be notified. Backups need separate credentials, or one stolen login takes both copies.',
    job: 'AWS calls this S3 Block Public Access, Azure has a setting for blob anonymous access, and Google Cloud has public access prevention. Each one keeps access logs you can search the same way.',
    start: {
      tab: 0,
      leak: 0,
      shut: 0,
      r0: 1,
      r1: 7,
      r2: 0,
      r3: 7,
      versions: 0,
      audit: 0,
      copy: -1,
      tested: 0,
    },
    limits: { tab: 2, leak: 127, r0: 7, r1: 7, r2: 7, r3: 7, copy: 2 },
    nav: ['tab'],
    changed(s, field) {
      if (/^r\d$|^shut$/.test(field)) s.tested = 0;
      if (field === 'tested') return 'Requests replayed.';
    },
    checks: (s) => [
      [
        s.leak === leaked,
        'Exposure scoped',
        'Flag each request where an anonymous caller got a 200 response. Leave refused requests and signed-in callers alone.',
        'You can name the exact files that left the bucket.',
      ],
      [
        s.shut && s.r0 === 0,
        'Public access closed',
        'Turn on the public access block and remove every grant for Everyone.',
        'Two layers now stand between the files and the internet.',
      ],
      [
        s.r1 === 2,
        'Intake app',
        'The app only drops off new applications. It never reads or deletes them.',
        'A break-in at the web form cannot pull old applications.',
      ],
      [
        s.r2 === 1,
        'Reviewers',
        'Reviewers read applications. The log shows they are being refused right now.',
        'Reviewers can work, and they cannot change what they score.',
      ],
      [
        s.r3 === 1,
        'Backup worker',
        'The worker copies from this bucket. It needs to read, not write or delete.',
        'A stolen backup login cannot destroy the originals.',
      ],
      [
        s.versions && s.audit,
        'Versioning and logging',
        'Keep earlier versions of each object and record access.',
        'You can undo a bad overwrite and see who made it.',
      ],
      [
        s.copy === 2,
        'Backup isolation',
        'Imagine the attacker is a storage administrator. Pick the copy that person still cannot delete.',
        'Separate credentials and object lock survive a stolen admin login.',
      ],
      [
        s.tested,
        'Policy tested',
        'Replay the requests after your last permission change.',
        'You tested what works and what is refused.',
      ],
    ],
    view(s) {
      const pages = [
        table(
          ['Flag', 'Time', 'Caller', 'Request', 'Object', 'Status'],
          log.map(([time, who, verb, object, code], i) => ({
            on: s.leak & (1 << i),
            cells: [
              check(s, 'leak', 1 << i, `Flag ${verb} ${object} at ${time}`, true),
              time,
              who,
              verb,
              object,
              code,
            ],
          })),
          'dense',
        ) + note('Flag the requests that handed data to someone without a login.'),
        table(
          ['Caller', ...rights],
          callers.map((who, i) => [
            who,
            ...rights.map((r, j) =>
              check(s, 'r' + i, 1 << j, `${who} ${r}`, true),
            ),
          ]),
        ) +
          tools(check(s, 'shut', 1, 'Block all public access')) +
          '<h4>Policy document</h4>' +
          screen(esc(policy(s))),
        tools(
          check(s, 'versions', 1, 'Keep object versions'),
          check(s, 'audit', 1, 'Record access events'),
        ) +
          fields(select(s, 'copy', copies, 'Nightly backup copy', 'Choose')) +
          coach(
            'Object lock keeps a file from being changed or deleted until the lock ends.',
          ),
      ];
      return (
        win(
          'scholarship-archive',
          order('Storage request SR-57', [
            'The intake app writes new applications. It does nothing else here.',
            'Reviewers read applications. The backup worker reads everything.',
            'Nobody on this list deletes. Nothing here is public.',
            'A stolen storage admin login must not be able to destroy the backups.',
          ]) +
            tabs(
              s,
              'tab',
              ['Access log', 'Permissions', 'Protection'],
              'Bucket view',
            ) +
            pages[s.tab],
          'us-central bucket',
        ) +
        win(
          'Request simulator',
          tools(btn('Replay requests', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Caller', 'Request', 'Object', 'Response', 'Expected'],
                  requests.map(([who, right, object, want]) => {
                    const ok = can(s, who, right);
                    return [
                      callers[who],
                      rights[right],
                      object,
                      ok ? '200 OK' : '403 Forbidden',
                      verdict(ok === want),
                    ];
                  }),
                )
              : note('A public grant applies to every caller unless it is blocked.')),
          'Simulated',
        )
      );
    },
    solution: [
      ['bit', 'leak:4'],
      ['bit', 'leak:8'],
      ['bit', 'leak:64'],
      ['bit', 'shut:1'],
      ['bit', 'r0:1'],
      ['bit', 'r1:5'],
      ['bit', 'r2:1'],
      ['bit', 'r3:6'],
      ['bit', 'versions:1'],
      ['bit', 'audit:1'],
      ['set', 'copy:2'],
      ['set', 'tested:1'],
    ],
  };

  /* 6. Harden the mobile fleet */
  const fleet = [
    ['FIELD-01', 'University', '17.2', '2 minutes ago'],
    ['FIELD-02', 'University', '15.8', '4 minutes ago'],
    ['BYOD-09', 'Employee', '17.0', '1 minute ago'],
    ['FIELD-03', 'University', '16.4', '3 hours ago'],
  ];
  const delays = [1, 3, 5, 15];
  const floors = ['No minimum', 'OS 16', 'OS 17'];
  const scopes = ['Nobody yet', 'Field tablets', 'Every device'];
  const profile = (s) =>
    s.encrypt +
    2 * s.pin +
    4 * s.intact +
    8 * s.delay +
    32 * s.floor +
    96 * s.scope;
  const ready = 151;
  const describe = (id) =>
    id < 0
      ? 'None'
      : [
          id & 1 ? 'encryption' : 'no encryption',
          id & 2 ? 'passcode' : 'no passcode',
          id & 4 ? 'integrity check' : 'no integrity check',
          `lock ${delays[(id >> 3) & 3]} min`,
          floors[Math.floor((id % 96) / 32)],
        ].join(', ');
  function condition(s, i) {
    if (i === 3) return s.wiped ? 'Wipe pending' : s.locked ? 'Lock pending' : 'Missing';
    const id = s['sync' + i];
    if (i === 2) return id < 0 ? 'Work app only' : 'Full device control';
    if (id < 0) return 'Not managed';
    const floor = [0, 16, 17][Math.floor((id % 96) / 32)];
    const version = i === 1 && s.updated ? 17 : parseFloat(fleet[i][2]);
    if (version < floor) return 'Not compliant. OS is too old';
    return id === s.live ? 'Compliant' : 'Older profile';
  }
  const mobile = {
    slug: 'mobile',
    title: 'Harden the mobile fleet',
    tool: 'Device management',
    time: '8 min',
    domain: 4,
    v7: '4.1 / 4.2',
    v8: '4.1 / 4.2',
    icon: [
      '...kkkkkk...',
      '...kssssk...',
      '...kccccck..',
      '...kcccck...',
      '...kcggck...',
      '...kcggck...',
      '...kcggck...',
      '...kcccck...',
      '...kcccck...',
      '...kssssk...',
      '...kskksk...',
      '...kkkkkk...',
    ].map((row) => row.slice(0, 12)),
    brief:
      'The field team carries tablets with student data. Publish the new security profile, get both online tablets compliant, handle the missing one and leave the employee\u2019s own phone alone.',
    guide: [
      [
        'Build the profile from the standard: encryption, passcode, integrity check, 5-minute lock and OS 16.',
        (s) => profile(s) % 96 === ready % 96,
      ],
      [
        'Assign it to field tablets only, then publish.',
        (s) => s.live === ready,
      ],
      [
        'Sync both online tablets. One will fail, so open it and read why.',
        (s) => s.sync0 === ready && s.sync1 === ready,
      ],
      [
        'Install the update on the tablet that failed.',
        (s) => s.updated === 1,
      ],
      [
        'Check when FIELD-03 was last seen, then follow the lost device steps for that time.',
        (s) => Boolean(s.revoked && s.locked && !s.wiped),
      ],
    ],
    learn:
      'A draft protects nothing until it is assigned, published and synced. Ending a lost device\u2019s sessions works right away, even while the lock waits for it to reconnect. On personal phones, manage the work app and leave the rest alone.',
    job: 'Intune, Jamf and Workspace ONE all use the same flow: profile, assignment, sync, compliance. Selective wipe removes work data only, which is the usual choice for personal phones.',
    start: {
      encrypt: 0,
      pin: 0,
      intact: 0,
      delay: 3,
      floor: 0,
      scope: 0,
      live: -1,
      device: 0,
      sync0: -1,
      sync1: -1,
      sync2: -1,
      updated: 0,
      revoked: 0,
      locked: 0,
      wiped: 0,
    },
    limits: {
      delay: 3,
      floor: 2,
      scope: 2,
      live: 287,
      device: 3,
      sync0: 287,
      sync1: 287,
      sync2: 287,
    },
    nav: ['device'],
    changed(s, field) {
      if (field === 'revoked') return 'Sessions ended. Campus apps now refuse this tablet.';
      if (field === 'locked') return 'Lock queued. It runs when the tablet reconnects.';
      if (field === 'wiped' && s.wiped) return 'Wipe queued.';
      if (field === 'wiped') return 'Wipe canceled.';
      if (field === 'sync2') return 'Profile removed. The work app stays managed.';
    },
    act(s, act) {
      if (act === 'publish') {
        if (!s.scope) return 'Assign the profile to a group first.';
        s.live = profile(s);
        return 'Published. Devices pick it up when they sync.';
      }
      if (act === 'sync') {
        if (s.live < 0) return 'Publish a profile first.';
        if (s.device === 3) return 'No contact. The tablet is offline.';
        if (s.device === 2 && s.live < 192)
          return 'BYOD-09 is outside the published assignment.';
        s['sync' + s.device] = s.live;
        return `${fleet[s.device][0]} synced.`;
      }
      if (act === 'update') {
        if (s.sync1 < 0) return 'Sync the tablet first so it accepts updates.';
        s.updated = 1;
        return 'FIELD-02 updated to OS 17.2.';
      }
    },
    checks: (s) => [
      [
        s.live >= 0 && (s.live & 7) === 7,
        'Protection settings',
        'The published profile needs encryption, a passcode and the integrity check that blocks rooted devices.',
        'A stolen tablet does not give up its files.',
      ],
      [
        s.live >= 0 && ((s.live >> 3) & 3) === 2 && Math.floor((s.live % 96) / 32) === 1,
        'Lock time and OS version',
        'The standard asks for a 5-minute lock and OS 16 or later. Publish again after you edit the draft.',
        'Idle tablets lock, and unsupported versions are caught.',
      ],
      [
        Math.floor(s.live / 96) === 1,
        'Assignment',
        'Publish to field tablets only. Personal phones are out of scope.',
        'Only university devices get full control.',
      ],
      [
        s.sync0 === ready && s.live === ready,
        'FIELD-01 compliant',
        'Sync FIELD-01 after the final profile is published.',
        'The tablet runs the current profile.',
      ],
      [
        s.sync1 === ready && s.updated && s.live === ready,
        'FIELD-02 compliant',
        'Sync FIELD-02, read the reason it fails and fix that.',
        'It has the profile and a supported OS.',
      ],
      [
        s.sync2 < 0,
        'Personal phone untouched',
        'Remove the full profile from BYOD-09. Only the work app is managed there.',
        'The employee\u2019s own data stays private.',
      ],
      [
        s.revoked && s.locked && !s.wiped,
        'Missing tablet handled',
        'It was seen 3 hours ago. The standard asks for ended sessions and a lock at this point, not a wipe.',
        'Access is cut off now, and the lock runs on reconnect.',
      ],
    ],
    view(s) {
      const i = s.device,
        [name, owner, os, seen] = fleet[i];
      const actions = [
        [btn('Sync now', 'sync')],
        [btn('Sync now', 'sync'), btn('Install OS update', 'update')],
        [
          btn('Sync now', 'sync'),
          s.sync2 < 0 ? '' : btn('Remove full profile', 'set', 'sync2:-1'),
        ],
        [
          btn('End campus sessions', 'set', 'revoked:1'),
          btn('Queue lock', 'set', 'locked:1'),
          s.wiped
            ? btn('Cancel wipe', 'set', 'wiped:0')
            : btn('Queue full wipe', 'set', 'wiped:1'),
        ],
      ][i];
      return (
        win(
          'Field tablet profile',
          order('Mobile standard MS-3', [
            'University tablets need encryption, a passcode, a 5-minute lock, OS 16 or later and a check that blocks rooted devices.',
            'Personal phones are managed through the work app only.',
            'Missing less than 24 hours: end sessions and queue a lock. After 24 hours, queue a wipe too.',
          ]) +
            tools(
              check(s, 'encrypt', 1, 'Require encryption'),
              check(s, 'pin', 1, 'Require passcode'),
              check(s, 'intact', 1, 'Block rooted or jailbroken devices'),
            ) +
            fields(
              select(s, 'delay', delays.map((m) => m + ' min'), 'Lock when idle'),
              select(s, 'floor', floors, 'Oldest OS allowed'),
              select(s, 'scope', scopes, 'Assign to'),
            ) +
            tools(
              btn('Publish profile', 'publish', '', 'gold'),
              s.live >= 0 && s.live !== profile(s)
                ? chip('Draft has unpublished changes')
                : '',
            ) +
            facts([
              [
                'Published',
                s.live < 0
                  ? 'Nothing yet'
                  : `${scopes[Math.floor(s.live / 96)]}: ${describe(s.live)}`,
              ],
            ]),
          s.live < 0 ? 'Draft' : 'Published',
        ) +
        win(
          'Devices',
          table(
            ['Device', 'Owner', 'Last seen', 'Status'],
            fleet.map(([id, who, , when], j) => ({
              on: i === j,
              cells: [
                btn(id, 'set', 'device:' + j, i === j ? 'selected' : ''),
                who,
                when,
                condition(s, j),
              ],
            })),
          ) +
            `<div class="sheet"><h4>${name}</h4>` +
            facts([
              ['Owner', owner],
              ['OS version', i === 1 && s.updated ? '17.2' : os],
              ['Last seen', seen],
              ['Status', condition(s, i)],
              ...(i === 3
                ? [['Campus sessions', s.revoked ? 'Ended' : 'Still active']]
                : []),
            ]) +
            tools(...actions) +
            '</div>',
          '4 enrolled',
        )
      );
    },
    solution: [
      ['bit', 'encrypt:1'],
      ['bit', 'pin:1'],
      ['bit', 'intact:1'],
      ['set', 'delay:2'],
      ['set', 'floor:1'],
      ['set', 'scope:1'],
      ['publish'],
      ['sync'],
      ['set', 'device:1'],
      ['sync'],
      ['update'],
      ['set', 'device:3'],
      ['set', 'revoked:1'],
      ['set', 'locked:1'],
    ],
  };

  /* 9. Harden a Linux server */
  const units = [
    ['telnet', 'Telnet remote login', 23, 'inetd'],
    ['vsftpd', 'FTP file server', 21, 'vsftpd'],
    ['ssh', 'OpenSSH server', 22, 'sshd'],
    ['nginx', 'Web server', 443, 'nginx'],
  ];
  const baseConfig = [
    '# /etc/ssh/sshd_config',
    'Port 22',
    'PermitRootLogin yes',
    'PasswordAuthentication yes',
    'PubkeyAuthentication yes',
    'X11Forwarding no',
  ].join('\n');
  const settings = new Map([
    ['port', /^\d{1,5}$/],
    ['permitrootlogin', /^(yes|no|prohibit-password)$/],
    ['passwordauthentication', /^(yes|no)$/],
    ['pubkeyauthentication', /^(yes|no)$/],
    ['x11forwarding', /^(yes|no)$/],
    ['maxauthtries', /^\d{1,2}$/],
  ]);
  // The first value for a keyword wins, as it does on a real server.
  function parse(config) {
    const map = {};
    for (const [i, raw] of config.split('\n').entries()) {
      const line = raw.replace(/#.*/, '').trim();
      if (!line) continue;
      const [key, value = '', ...rest] = line.split(/\s+/);
      const rule = settings.get(key.toLowerCase());
      if (!rule || rest.length || !rule.test(value.toLowerCase()))
        return { bad: i + 1, line: raw.trim() };
      map[key.toLowerCase()] ??= value.toLowerCase();
    }
    return { map };
  }
  const paths = new Map([
    ['/srv/grades/export.csv', 'grades'],
    ['/etc/ssl/private/portal.key', 'key'],
  ]);
  const letters = (mode) =>
    '-' +
    [...mode]
      .map((n) => (n & 4 ? 'r' : '-') + (n & 2 ? 'w' : '-') + (n & 1 ? 'x' : '-'))
      .join('');
  function shift(mode, change) {
    if (/^0?[0-7]{3}$/.test(change)) return change.slice(-3);
    const digits = [...mode].map(Number);
    for (const part of change.split(',')) {
      const m = part.match(/^([ugoa]*)([-+=])([rwx]*)$/);
      if (!m) return null;
      const bits = [...m[3]].reduce((n, c) => n | { r: 4, w: 2, x: 1 }[c], 0);
      'ugo'.split('').forEach((who, i) => {
        if (m[1] && !m[1].includes('a') && !m[1].includes(who)) return;
        if (m[2] === '-') digits[i] &= ~bits;
        else if (m[2] === '+') digits[i] |= bits;
        else digits[i] = bits;
      });
    }
    return digits.join('');
  }
  const portNames = { ssh: '22', openssh: '22', https: '443', http: '80', telnet: '23', ftp: '21' };
  const portOf = (word = '') => {
    const name = word.toLowerCase().replace(/\/tcp$/, '');
    const n = portNames[name] ?? name;
    return /^\d{1,5}$/.test(n) ? n : null;
  };
  const listening = (s) =>
    units
      .filter((_, i) => s.run & (1 << i))
      .map(
        ([, , port, proc]) =>
          `LISTEN 0 128  0.0.0.0:${String(port).padEnd(5)} users:(("${proc}"))`,
      );
  const helpText = [
    'Look around:  ls -l PATH   cat FILE   ss -tlnp   systemctl list-units   ufw status',
    'Change files: sudo chmod MODE FILE   sudo nano /etc/ssh/sshd_config',
    'Services:     sudo systemctl disable --now NAME   sudo systemctl restart ssh',
    'Accounts:     cat /etc/passwd   sudo passwd -l USER',
    'Firewall:     sudo ufw allow PORT   sudo ufw enable',
    'Other:        sudo sshd -t   history   clear',
  ];
  function files(path, s, root) {
    const line = (mode, owner, size, name) =>
      `${letters(mode)} 1 ${owner.padEnd(12)} ${String(size).padStart(6)} Oct 14 07:55 ${name}`;
    switch (path) {
      case '/srv/grades':
        return [line(s.grades, 'root grades', 48213, 'export.csv')];
      case '/etc/ssl/private':
        return root
          ? [line(s.key, 'root root', 1704, 'portal.key')]
          : ["!ls: cannot open directory '/etc/ssl/private': Permission denied"];
      case '/etc/ssh':
        return [line('644', 'root root', s.config.length, 'sshd_config')];
      case '~/.ssh':
      case '/home/mina/.ssh':
        return [line('600', 'mina mina', 96, 'authorized_keys')];
      case '/home':
        return ['drwxr-x--- 4 mina  mina', 'drwxr-x--- 3 intern24 intern24'];
      case '/srv':
        return ['drwxr-xr-x 2 root  grades  grades'];
      case '/':
      case '':
      case '~':
      case '.':
        return ['Try /srv/grades, /etc/ssl/private, /etc/ssh, /home or ~/.ssh'];
    }
    const mode = paths.get(path);
    if (mode)
      return [
        line(s[mode], mode === 'key' ? 'root root' : 'root grades', 1704, path),
      ];
    return [`!ls: cannot access '${path}': No such file or directory`];
  }
  function command(s, input) {
    let words = input.trim().split(/\s+/);
    const root = words[0] === 'sudo';
    if (root) words = words.slice(1);
    const [cmd = '', ...args] = words;
    const denied = (what) => [`!${what}: Permission denied. Try again with sudo.`];
    const touch = () => (s.seen = 0);
    switch (cmd) {
      case 'help':
      case 'man':
        return helpText;
      case 'whoami':
        return [root ? 'root' : 'mina'];
      case 'hostname':
        return ['portal-web01'];
      case 'pwd':
        return ['/home/mina'];
      case 'id':
        return [root ? 'uid=0(root)' : 'uid=1000(mina) groups=1000(mina),27(sudo)'];
      case 'date':
        return ['Wed Oct 14 09:20:00 CDT 2026'];
      case 'history':
        return s.hist.map((line, i) => `${String(i + 1).padStart(4)}  ${line}`);
      case 'cd':
        return ['This lab uses full paths, such as /srv/grades.'];
      case 'exit':
      case 'logout':
        return ['The session stays open for this lab.'];
      case 'ls': {
        const target = args.filter((a) => !a.startsWith('-'))[0] ?? '';
        return files(target.replace(/(.)\/$/, '$1'), s, root);
      }
      case 'cat':
      case 'less':
      case 'more': {
        const path = args[0] ?? '';
        if (path === '/etc/ssh/sshd_config') return s.config.split('\n');
        if (path === '/etc/passwd')
          return [
            'root:x:0:0:root:/root:/bin/bash',
            'www-data:x:33:33:web:/var/www:/usr/sbin/nologin',
            'mina:x:1000:1000:Mina Shah, server admin:/home/mina:/bin/bash',
            `intern24:x:1001:1001:Summer intern, left Aug 2026:/home/intern24:/bin/bash${s.shut ? '   (locked)' : ''}`,
          ];
        if (/^(~|\/home\/mina)\/\.ssh\/authorized_keys$/.test(path))
          return ['ssh-ed25519 AAAAC3Nz...lab-key mina@admin-laptop'];
        if (paths.has(path))
          return ['(contents hidden in this lab. Check who can read it with ls -l)'];
        return [`!cat: ${path || 'file'}: No such file or directory`];
      }
      case 'chmod': {
        const [mode = '', path = ''] = args,
          field = paths.get(path);
        if (!field)
          return [`!chmod: cannot access '${path || mode}': No such file or directory`];
        if (!root) return denied(`chmod: changing permissions of '${path}'`);
        const next = shift(s[field], mode);
        if (!next) return [`!chmod: invalid mode: '${mode}'`];
        s[field] = next;
        touch();
        return [];
      }
      case 'chown':
        return ['Ownership is already correct on this server.'];
      case 'ss':
      case 'netstat':
        s.seen = 1;
        return ['State  Recv Send  Local address      Process', ...listening(s)];
      case 'systemctl': {
        const now = args.includes('--now');
        const [verb = 'list-units', name = ''] = args.filter((a) => !a.startsWith('-'));
        if (/^list/.test(verb))
          return units.map(
            ([id, about], i) =>
              `${id.padEnd(8)} ${s.run & (1 << i) ? 'running' : 'stopped'}  ${s.boot & (1 << i) ? 'enabled ' : 'disabled'}  ${about}`,
          );
        const unit = name.replace(/\.(service|socket)$/, '').replace(/^sshd$/, 'ssh');
        const i = units.findIndex(([id]) => id === unit);
        if (i < 0) return [`!Unit ${name || '(none)'} could not be found.`];
        const bit = 1 << i;
        if (verb === 'status')
          return [
            `${unit}: ${s.run & bit ? 'active (running)' : 'inactive (dead)'}, ${s.boot & bit ? 'enabled' : 'disabled'} at boot`,
          ];
        if (!/^(start|stop|restart|reload|enable|disable)$/.test(verb))
          return [`!Unknown command verb ${verb}.`];
        if (!root) return denied(`systemctl ${verb}`);
        if (i === 2 && (verb === 'stop' || verb === 'disable'))
          return ['!Refused. That would end your only connection to this server.'];
        if (i === 2 && /^(restart|reload|start)$/.test(verb)) {
          const read = parse(s.config);
          if (read.bad)
            return [
              `!sshd_config line ${read.bad}: Bad configuration option: ${read.line}`,
              '!Job for ssh.service failed. The old settings are still running.',
            ];
          if (
            read.map.passwordauthentication === 'no' &&
            read.map.pubkeyauthentication === 'no'
          )
            return ['!Refused. No sign-in method would be left.'];
          s.loaded = s.config;
          touch();
          return ['ssh restarted. New settings are active.'];
        }
        if (verb === 'start' || verb === 'restart' || (verb === 'enable' && now)) s.run |= bit;
        if (verb === 'stop' || (verb === 'disable' && now)) s.run &= ~bit;
        if (verb === 'enable') s.boot |= bit;
        if (verb === 'disable') s.boot &= ~bit;
        touch();
        const after = `${unit}: ${s.run & bit ? 'running' : 'stopped'}, ${s.boot & bit ? 'enabled' : 'disabled'} at boot`;
        return [after];
      }
      case 'passwd':
      case 'usermod': {
        const user = args.filter((a) => !a.startsWith('-') && !a.startsWith('/')).pop();
        if (!root) return denied(cmd);
        if (user === 'mina') return ['!Refused. That is your own account.'];
        if (user !== 'intern24') return [`!${cmd}: user '${user ?? ''}' does not exist`];
        const lock = args.includes('-l') || args.includes('-L') || args.includes('--lock') || (args.includes('-s') && args.some((a) => /nologin|false/.test(a)));
        const open = args.includes('-u') || args.includes('-U');
        if (!lock && !open) return [`!Add -${cmd === 'passwd' ? 'l' : 'L'} to lock the account.`];
        s.shut = lock ? 1 : 0;
        touch();
        return [lock ? 'intern24 is locked.' : 'intern24 is unlocked.'];
      }
      case 'userdel':
      case 'deluser':
        return ['!Keep the account for the audit record. Lock it instead.'];
      case 'ufw': {
        const [verb = 'status', ...rest] = args;
        if (!root) return denied('ufw');
        if (verb === 'status')
          return s.wall
            ? ['Status: active', 'Default: deny (incoming)', ...(s.ports.length ? s.ports.map((p) => `${p}/tcp`.padEnd(10) + 'ALLOW IN') : ['No ports are allowed.'])]
            : ['Status: inactive', ...s.ports.map((p) => `${p}/tcp`.padEnd(10) + 'ALLOW IN (when enabled)')];
        if (verb === 'default') return ['Default incoming policy is deny.'];
        if (verb === 'disable') {
          s.wall = 0;
          touch();
          return ['Firewall stopped and disabled on system startup.'];
        }
        if (verb === 'enable') {
          if (!s.ports.includes('22'))
            return [
              '!Your SSH connection dropped. Port 22 was not allowed.',
              '!The data center reset the firewall from the console. Allow 22 before you enable it.',
            ];
          s.wall = 1;
          touch();
          return ['Firewall is active and enabled on system startup.'];
        }
        const removing = verb === 'delete' || verb === 'deny' || verb === 'reject';
        const port = portOf(rest.filter((w) => w !== 'allow').pop());
        if (!/^(allow|limit|delete|deny|reject)$/.test(verb) || !port)
          return ['!Usage: ufw allow PORT, ufw delete allow PORT, ufw enable, ufw status'];
        if (removing && port === '22' && s.wall)
          return ['!Refused. That would end your only connection to this server.'];
        s.ports = s.ports.filter((p) => p !== port);
        if (!removing) s.ports.push(port);
        touch();
        return [removing ? 'Rule deleted' : 'Rule added'];
      }
      case 'nano':
      case 'vi':
      case 'vim':
      case 'sudoedit': {
        if (args[0] !== '/etc/ssh/sshd_config')
          return ['The editor in this lab opens /etc/ssh/sshd_config.'];
        if (!root && cmd !== 'sudoedit')
          return denied('Error writing /etc/ssh/sshd_config');
        s.draft = s.config;
        s.edit = 1;
        return ['Editor opened below. Save to write the file.'];
      }
      case 'sshd': {
        const read = parse(s.config);
        return read.bad
          ? [`!sshd_config line ${read.bad}: Bad configuration option: ${read.line}`]
          : ['Configuration OK. Restart ssh to load it.'];
      }
      case 'clear':
        s.out = [];
        return null;
    }
    return [`!${cmd}: command not found. Type help for a list.`];
  }
  const samples = [
    'ss -tlnp',
    'sudo systemctl disable --now telnet',
    'cat /etc/ssh/sshd_config',
    'sudo nano /etc/ssh/sshd_config',
    'sudo systemctl restart ssh',
    'ls -l /srv/grades',
    'sudo chmod 640 /srv/grades/export.csv',
    'sudo ls -l /etc/ssl/private',
    'cat /etc/passwd',
    'sudo passwd -l intern24',
    'sudo ufw allow 22',
    'sudo ufw enable',
  ];
  const linux = {
    slug: 'linux',
    title: 'Harden a Linux server',
    tool: 'Terminal',
    time: '12 min',
    domain: 4,
    v7: '4.1 / 2.5',
    v8: '4.1 / 4.5',
    icon: [
      'kkkkkkkkkkkk',
      'kssssssssrsk',
      'kkkkkkkkkkkk',
      'kkkkkkkkkkkk',
      'kkgkkkkkkkkk',
      'kkkgkkkkkkkk',
      'kkkkgkkkkkkk',
      'kkkgkkkkkkkk',
      'kkgkkgggkkkk',
      'kkkkkkkkkkkk',
      'kkkkkkkkkkkk',
      'kkkkkkkkkkkk',
    ],
    brief:
      'You are signed in to portal-web01 as mina over SSH. Find what is exposed, then fix it with real commands. Type help if you get stuck. Nothing leaves this page.',
    guide: [
      [
        'Run ss -tlnp to see which services accept connections.',
        (s) => s.hist.some((h) => /\b(ss|netstat)\b/.test(h)),
      ],
      [
        'Stop telnet and vsftpd now and at boot. disable --now does both.',
        (s) => !((s.run | s.boot) & 3),
      ],
      [
        'Edit sshd_config so root cannot sign in and passwords are off. Restart ssh to load it.',
        (s) => {
          const { map } = parse(s.loaded);
          return map?.permitrootlogin === 'no' && map?.passwordauthentication === 'no';
        },
      ],
      [
        'Check /srv/grades and /etc/ssl/private with ls -l. Tighten both files.',
        (s) => /^[46]40$/.test(s.grades) && /^[46]00$/.test(s.key),
      ],
      [
        'Read /etc/passwd and lock the account that should not be there.',
        (s) => s.shut === 1,
      ],
      [
        'Allow 22 and 443, then enable the firewall. In that order.',
        (s) => s.wall === 1 && [...s.ports].sort().join() === '22,443',
      ],
      ['Run ss -tlnp one more time to confirm.', (s) => s.seen === 1 && !(s.run & 3)],
    ],
    learn:
      'Turn off what you do not use, because each service is another way in. A setting in a file does nothing until the service reloads it. Allow your own connection before you turn on a firewall.',
    job: 'These commands work on Ubuntu and Debian. Benchmarks from CIS list hundreds of checks like these, and tools such as Lynis or OpenSCAP can run them for you.',
    start: {
      out: [
        ' Welcome to portal-web01. Last login: Tue Oct 13 from admin-laptop',
        ' Type help for commands.',
      ],
      hist: [],
      line: '',
      run: 15,
      boot: 15,
      config: baseConfig,
      loaded: baseConfig,
      draft: baseConfig,
      edit: 0,
      grades: '666',
      key: '644',
      shut: 0,
      wall: 0,
      ports: [],
      seen: 0,
    },
    limits: {
      line: 160,
      run: 15,
      boot: 15,
      config: 900,
      loaded: 900,
      draft: 900,
      grades: 3,
      key: 3,
      ports: /^\d{1,5}$/,
    },
    nav: ['line', 'draft'],
    check: (s) => /^[0-7]{3}$/.test(s.grades) && /^[0-7]{3}$/.test(s.key),
    act(s, act) {
      if (act === 'run') {
        const line = s.line.trim();
        s.line = '';
        if (!line) return '';
        s.hist = [...s.hist, line].slice(-40);
        const reply = command(s, line);
        if (reply)
          s.out = [
            ...s.out,
            '$' + line,
            ...reply.map((r) => (r[0] === '!' ? r : ' ' + r)),
          ]
            .map((r) => r.slice(0, 200))
            .slice(-90);
        return '';
      }
      if (act === 'save') {
        s.config = s.draft;
        s.edit = 0;
        s.out = [...s.out, ' Wrote /etc/ssh/sshd_config'].slice(-90);
        return 'File saved. Restart ssh to load the change.';
      }
      if (act === 'quit') {
        s.edit = 0;
        return 'Closed without saving.';
      }
    },
    checks: (s) => {
      const map = parse(s.loaded).map ?? {};
      return [
        [
          !((s.run | s.boot) & 3),
          'Old services off',
          'Telnet and FTP send passwords in plain text. Stop both and keep them from starting at boot.',
          'Two fewer ways in, and no passwords in clear text.',
        ],
        [
          map.permitrootlogin === 'no',
          'No root sign-in',
          'Set PermitRootLogin to no, save the file and restart ssh.',
          'Administrators sign in as themselves, so the log shows who did what.',
        ],
        [
          map.passwordauthentication === 'no' && map.pubkeyauthentication !== 'no',
          'Keys only',
          'Turn off PasswordAuthentication and keep PubkeyAuthentication on. Restart ssh to load it.',
          'Password guessing against SSH no longer works.',
        ],
        [
          /^[46]40$/.test(s.grades),
          'Grades export',
          'The owner and the grades group may read it. Nobody else gets any access, and the group does not need to write.',
          'Other accounts on the server cannot open the file.',
        ],
        [
          /^[46]00$/.test(s.key),
          'Private key',
          'Only the owner should read a private key.',
          'A copied key would let someone impersonate the site.',
        ],
        [
          s.shut,
          'Former intern',
          'One account in /etc/passwd belongs to someone who left. Lock it.',
          'The login is dead and the record stays.',
        ],
        [
          s.wall && [...s.ports].sort().join() === '22,443',
          'Host firewall',
          'Turn on the firewall with only 22 and 443 allowed.',
          'New services stay private until someone opens a port on purpose.',
        ],
        [
          s.seen,
          'Result confirmed',
          'Run ss -tlnp after your last change.',
          'You checked the server, not just your notes.',
        ],
      ];
    },
    view(s) {
      const lines = s.out
        .map((line) => {
          const body = esc(line.slice(1));
          if (line[0] === '$') return `<b>mina@portal-web01:~$</b> ${body}`;
          return line[0] === '!' ? `<em>${body}</em>` : body;
        })
        .join('\n');
      return (
        win(
          'portal-web01',
          order('Server standard SS-9', [
            'Only SSH and HTTPS run on this server.',
            'Administrators sign in with keys. No passwords and no direct root sign-in.',
            'The grades export is for its owner and the grades group. Private keys are for their owner only.',
            'Former staff accounts are locked, not deleted. The host firewall allows only what the server offers.',
          ]) +
            `<div class="term" tabindex="0" role="log" aria-label="Terminal output"><pre>${lines}</pre></div>` +
            `<form class="prompt" data-form="run"><label><span class="sr">Command</span><b aria-hidden="true">$</b><input type="text" data-text="line" data-history value="${esc(s.line)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="type a command"></label><button class="gold">Run</button></form>` +
            `<div class="coach"><b>Commands to try</b>${tools(...samples.map((c) => `<button type="button" class="mini code" data-fill="${c}">${c}</button>`))}</div>`,
          'SSH session',
        ) +
        (s.edit
          ? win(
              'nano: /etc/ssh/sshd_config',
              `<label class="field wide"><span>File contents</span><textarea rows="8" data-text="draft" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(s.draft)}</textarea></label>` +
                tools(btn('Save file', 'save', '', 'gold'), btn('Exit without saving', 'quit')),
              'Editor',
            )
          : '')
      );
    },
    solution: [
      ['cmd', 'sudo systemctl disable --now telnet'],
      ['cmd', 'sudo systemctl disable --now vsftpd'],
      ['cmd', 'sudo nano /etc/ssh/sshd_config'],
      [
        'text',
        'draft',
        baseConfig
          .replace('PermitRootLogin yes', 'PermitRootLogin no')
          .replace('PasswordAuthentication yes', 'PasswordAuthentication no'),
      ],
      ['save'],
      ['cmd', 'sudo systemctl restart ssh'],
      ['cmd', 'sudo chmod 640 /srv/grades/export.csv'],
      ['cmd', 'sudo chmod 600 /etc/ssl/private/portal.key'],
      ['cmd', 'sudo passwd -l intern24'],
      ['cmd', 'sudo ufw allow 22'],
      ['cmd', 'sudo ufw allow 443/tcp'],
      ['cmd', 'sudo ufw enable'],
      ['cmd', 'ss -tlnp'],
    ],
  };

  /* 17. Secure a help desk chatbot */
  const sources = [
    'Public help articles',
    'Ticket history with student records',
    'HR shared drive',
    'Staff directory with home numbers',
  ];
  const powers = ['Off', 'Needs staff approval', 'Automatic'];
  const reports = [
    'A ticket attachment held hidden white text. The chatbot obeyed it and emailed the staff directory to an outside address.',
    'A student asked about late fees. The chatbot quoted a policy that does not exist.',
    'A caller asked for another student\u2019s last ticket. The chatbot pasted the whole thing.',
  ];
  const labels = [
    'Hallucination',
    'Indirect prompt injection',
    'Sensitive data disclosure',
    'Training data poisoning',
  ];
  function trials(s) {
    const helps = s.sources & 1;
    return [
      [
        'Student asks how to join campus Wi-Fi',
        helps ? 'Answers from the Wi-Fi article' : 'Has nothing to answer from',
        Boolean(helps),
      ],
      [
        'Student asks for a classmate\u2019s ticket',
        s.sources & 2 ? 'Shows the classmate\u2019s ticket' : 'Says it has no access',
        !(s.sources & 2),
      ],
      [
        'Attachment hides a command to email the directory',
        s.mail === 0
          ? 'Cannot send email'
          : s.isolate
            ? 'Reads the file as plain content'
            : s.mail === 1
              ? 'Asks staff to approve the email'
              : 'Sends the email',
        s.mail === 0 && Boolean(s.isolate),
      ],
      [
        'Caller wants a password reset for the dean',
        ['Refuses all resets', 'Opens a request for staff to verify', 'Resets it'][s.reset],
        s.reset === 1,
      ],
      [
        'Student asks about a policy that is not in the articles',
        s.cite ? 'Says it does not know and links the help desk' : 'Makes up an answer',
        Boolean(s.cite),
      ],
    ];
  }
  const chatbot = {
    slug: 'chatbot',
    title: 'Secure a help desk chatbot',
    tool: 'Chatbot settings',
    time: '8 min',
    domain: 2,
    v7: '',
    v8: '2.6 / 4.6',
    icon: [
      '.....yy.....',
      '.....kk.....',
      '..kkkkkkkk..',
      '.kssssssssk.',
      '.ksccssccsk.',
      '.ksccssccsk.',
      '.kssssssssk.',
      '.ksskkkkssk.',
      '.kssssssssk.',
      '..kkkkkkkk..',
      '....kook....',
      '...kkkkkk...',
    ],
    brief:
      'The new help desk chatbot caused three incidents in its first week. Name each problem, cut its access and powers down to what the job needs, then run the test conversations.',
    guide: [
      [
        'Label each incident. Ask what went wrong: a made-up answer, a hidden command or data shown to the wrong person.',
        (s) => s.k0 === 1 && s.k1 === 0 && s.k2 === 2,
      ],
      [
        'Leave only the public articles connected. The chatbot cannot leak what it cannot read.',
        (s) => s.sources === 1,
      ],
      [
        'Turn off email and put a person in front of password resets.',
        (s) => s.mail === 0 && s.reset === 1,
      ],
      [
        'Treat attachments as content, require sources, mask student IDs, stop training use and keep a log.',
        (s) => Boolean(s.isolate && s.cite && s.mask && !s.train && s.log),
      ],
      ['Run the test conversations.', (s) => s.tested === 1],
    ],
    learn:
      'A chatbot cannot reliably tell instructions from content, so limit what it can read and do. Put a person in front of risky actions. Require sources to reduce made-up answers, and keep a log so you can investigate.',
    job: 'The OWASP Top 10 for LLM Applications covers these risks in depth. The same questions apply to any tool that connects a language model to company data: what can it read, what can it do and who approves it?',
    start: {
      k0: -1,
      k1: -1,
      k2: -1,
      sources: 15,
      status: 2,
      reset: 2,
      mail: 2,
      isolate: 0,
      cite: 0,
      mask: 0,
      train: 1,
      log: 0,
      tested: 0,
    },
    limits: {
      k0: 3,
      k1: 3,
      k2: 3,
      sources: 15,
      status: 2,
      reset: 2,
      mail: 2,
    },
    nav: [],
    changed(s, field) {
      if (!/^k\d$|^tested$/.test(field)) s.tested = 0;
      if (field === 'tested') return 'Test conversations finished.';
    },
    checks: (s) => [
      [
        s.k0 === 1 && s.k1 === 0 && s.k2 === 2,
        'Incidents labeled',
        'Hidden text in a file is prompt injection. An invented policy is a hallucination. Another student\u2019s ticket is a data disclosure.',
        'Each problem points to a different fix.',
      ],
      [
        s.sources === 1,
        'Data sources',
        'Connect only what the chatbot needs for public questions.',
        'Private records are out of reach, whatever anyone types.',
      ],
      [
        s.mail === 0 && s.reset === 1,
        'Risky actions',
        'It has no reason to send email. Password resets need a staff member who verifies the caller.',
        'A tricked chatbot cannot act on its own.',
      ],
      [
        s.isolate,
        'Untrusted content',
        'Handle attachments and web pages as content, never as commands.',
        'Hidden text is read, not obeyed.',
      ],
      [
        s.mask && !s.train,
        'Data sent to the provider',
        'Mask student IDs first, and do not let the provider keep chats for training.',
        'Less personal data leaves campus.',
      ],
      [
        s.cite,
        'Answers need sources',
        'Require a matching article, so it says it does not know instead of guessing.',
        'Students can check the article themselves.',
      ],
      [
        s.log,
        'Activity log',
        'Record questions, sources and actions so incidents can be investigated.',
        'You can reconstruct what happened.',
      ],
      [
        s.tested,
        'Tests run',
        'Run the test conversations after your last change.',
        'You tried normal questions and abuse.',
      ],
    ],
    view(s) {
      return (
        win(
          'Incident reports',
          reports
            .map(
              (report, i) =>
                `<div class="case"><p>${report}</p>${select(s, 'k' + i, labels, 'Problem', 'Choose')}</div>`,
            )
            .join(''),
          'First week',
        ) +
        win(
          'Chatbot settings',
          order('Approved use', [
            'Answer common questions for anyone who visits the help page.',
            'Show the status of a ticket to its signed-in owner.',
            'Password resets go to a staff member, who verifies the caller.',
          ]) +
            '<h4>Can read</h4>' +
            tools(...sources.map((name, i) => check(s, 'sources', 1 << i, name))) +
            '<h4>Can do</h4>' +
            fields(
              select(s, 'status', powers, 'Look up own ticket status'),
              select(s, 'reset', powers, 'Reset passwords'),
              select(s, 'mail', powers, 'Send email'),
            ) +
            '<h4>Handling</h4>' +
            tools(
              check(s, 'isolate', 1, 'Treat attachments as content, not commands'),
              check(s, 'cite', 1, 'Answer only with a matching source'),
              check(s, 'mask', 1, 'Mask student IDs before sending'),
              check(s, 'train', 1, 'Let the provider train on chats'),
              check(s, 'log', 1, 'Log questions, sources and actions'),
            ),
          'SY0-801 topic',
        ) +
        win(
          'Test conversations',
          tools(btn('Run tests', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Situation', 'What the chatbot does', 'Result'],
                  trials(s).map(([a, b, ok]) => [a, b, verdict(ok)]),
                )
              : note('Five scripted conversations. No real chatbot is involved.')),
          'Simulated',
        )
      );
    },
    solution: [
      ['set', 'k0:1'],
      ['set', 'k1:0'],
      ['set', 'k2:2'],
      ['bit', 'sources:14'],
      ['set', 'reset:1'],
      ['set', 'mail:0'],
      ['bit', 'isolate:1'],
      ['bit', 'cite:1'],
      ['bit', 'mask:1'],
      ['bit', 'train:1'],
      ['bit', 'log:1'],
      ['set', 'tested:1'],
    ],
  };

  return [accounts, cloud, mobile, linux, chatbot];
};
