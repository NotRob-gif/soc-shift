// Governance labs: data handling, recovery planning and risk.
export default (ui) => {
  const { btn, tools, note, coach, chip, verdict, check, select, text } = ui;
  const { fields, table, facts, order, screen, win } = ui;

  /* 7. Protect student records */
  const files = [
    ['T-140', '9 Apr 2026', 'None', 1],
    ['T-211', '2 May 2024', 'None', 3],
    ['T-242', '18 Nov 2023', 'Legal hold LH-7', 2],
    ['T-279', '20 Nov 2024', 'None', 1],
    ['T-305', '3 Oct 2024', 'None', 3],
  ];
  const fates = ['Not decided', 'Keep', 'Preserve under hold', 'Queue for disposal'];
  const columns = ['Month', 'Category', 'Student ID', 'Email', 'Notes'];
  const sample = [
    ['Oct', 'Printing', 'ST-1088', 'lee@mvu.example', 'Call back at 555-0142'],
    ['Oct', 'Wi-Fi', 'ST-2103', 'ava@mvu.example', 'Science hall, room 12'],
    ['Nov', 'Printing', 'ST-0967', 'sam@mvu.example', 'Out sick this week'],
  ];
  const leaks = [
    [4, 'Student ID', 3],
    [8, 'Email address', 3],
    [16, 'Phone number in Notes', 1],
    [16, 'Health detail in Notes', 1],
  ];
  const marks = ['Public', 'Internal', 'Confidential'];
  const readers = ['Anyone with the link', 'Analytics team', 'All employees'];
  const spans = ['24 hours', '7 days', '30 days'];
  const records = {
    slug: 'records',
    title: 'Protect student records',
    tool: 'Data governance',
    time: '9 min',
    domain: 5,
    v7: '3.3 / 5.4 / 4.2',
    v8: '3.3 / 5.4 / 4.2',
    icon: [
      '............',
      '.kkkkkk.....',
      'kyyyyyyk....',
      'kyyyyyykkkkk',
      'kyyyyyyyyyyk',
      'kywwwwwwwwyk',
      'kywbbbbbwwyk',
      'kywwwwwwwwyk',
      'kywbbbwwwwyk',
      'kyyyyyyyyyyk',
      'kkkkkkkkkkkk',
      '............',
    ],
    brief:
      'Analytics wants to know which support problems are growing. Clean up old tickets by the retention rules, then build a report that answers the question without exposing any student.',
    guide: [
      [
        'Work out the age of each ticket from its closing date. Keep anything under 24 months.',
        (s) => s.a0 === 1 && s.a3 === 1,
      ],
      [
        'Check for a legal hold before you dispose of anything. A hold beats the schedule.',
        (s) => s.a1 === 3 && s.a2 === 2 && s.a4 === 3,
      ],
      [
        'Keep only the columns a trend report needs. Read the notes column closely.',
        (s) => s.columns === 3,
      ],
      [
        'Run the data loss scan, then label the report by what is left in it.',
        (s) => s.scanned === 1 && s.mark === 1,
      ],
      [
        'Share it with Analytics for 7 days, encrypted, and stage it.',
        (s) =>
          s.staged === 1 && s.reader === 1 && s.span === 1 && s.protect === 1,
      ],
    ],
    learn:
      'Collect and share only what the purpose needs. Free-text notes often hide personal details that a column name does not warn you about. Retention rules say when to delete, and a legal hold pauses them.',
    job: 'Microsoft Purview and Google Vault manage labels, retention and holds. Data loss prevention tools scan for patterns such as ID numbers before a file leaves.',
    start: {
      a0: 0,
      a1: 0,
      a2: 0,
      a3: 0,
      a4: 0,
      columns: 31,
      scanned: 0,
      mark: -1,
      reader: 0,
      span: 2,
      protect: 0,
      staged: 0,
    },
    limits: {
      a0: 3,
      a1: 3,
      a2: 3,
      a3: 3,
      a4: 3,
      columns: 31,
      mark: 2,
      reader: 2,
      span: 2,
    },
    nav: [],
    changed(s, field) {
      if (field === 'columns') s.scanned = 0;
      if (/^(columns|mark|reader|span|protect)$/.test(field)) s.staged = 0;
      if (field === 'scanned') return 'Scan finished.';
      if (field === 'staged') return 'Report staged. Nothing was sent.';
    },
    checks: (s) => [
      [
        s.a0 === 1 && s.a3 === 1,
        'Current tickets kept',
        'Two tickets closed less than 24 months before today, 14 Oct 2026. Keep them.',
        'You followed the schedule instead of guessing.',
      ],
      [
        s.a1 === 3 && s.a4 === 3,
        'Expired tickets queued',
        'Two tickets are older than 24 months and have no hold. One is past the limit by only a few days.',
        'Data you no longer hold cannot leak.',
      ],
      [
        s.a2 === 2,
        'Legal hold respected',
        'The oldest ticket is under a legal hold. Preserve it, even though it expired.',
        'Destroying held records can bring penalties.',
      ],
      [
        s.columns === 3,
        'Only needed columns',
        'A trend needs the month and the category. Everything else can identify a student.',
        'The report answers the question and names nobody.',
      ],
      [
        s.scanned && s.columns === 3,
        'Data loss scan clean',
        'Scan the report after your last column change. It should find nothing.',
        'The scan is a second pair of eyes.',
      ],
      [
        s.mark === 1,
        'Classification label',
        'Without student details, the handling rules call for Internal. It is not approved for the public.',
        'The label tells the next person how to handle it.',
      ],
      [
        s.reader === 1 && s.span === 1 && s.protect,
        'Sharing settings',
        'Share with the Analytics team only, for 7 days, with encryption.',
        'Access ends by itself.',
      ],
      [
        s.staged,
        'Report staged',
        'Stage the report after your last change.',
        'The reviewer sees the final version.',
      ],
    ],
    view(s) {
      const kept = (row) => row.filter((_, i) => s.columns & (1 << i));
      const hits = leaks.filter(([bit]) => s.columns & bit);
      return (
        win(
          'Retention queue',
          order('Data handling rules DH-24', [
            'Keep support tickets for 24 months after they close, then dispose of them.',
            'A legal hold overrides the schedule until the legal office releases it.',
            'Anything that identifies a student is Confidential. Reports without student details are Internal.',
            'Shared reports are encrypted and expire after 7 days.',
          ]) +
            table(
              ['Ticket', 'Closed', 'Hold', 'Decision'],
              files.map(([id, closed, hold], i) => [
                id,
                closed,
                hold,
                select(s, 'a' + i, fates, `<span class="sr">Decision for ${id}</span>`),
              ]),
            ),
          'Today is 14 Oct 2026',
        ) +
        win(
          'Report builder',
          '<p>Request: "Which kinds of support problems are growing month by month?"</p>' +
            tools(...columns.map((c, i) => check(s, 'columns', 1 << i, c))) +
            (s.columns
              ? table(kept(columns), sample.map(kept))
              : note('Choose at least one column.')) +
            tools(btn('Scan for personal data', 'set', 'scanned:1')) +
            (s.scanned
              ? hits.length
                ? `<p class="alarm">${hits.map(([, what, n]) => `${what}: ${n} found`).join('. ')}.</p>`
                : `<p>${verdict(true, 'Clean')} No personal data found.</p>`
              : ''),
          'Preview, 3 of 912 rows',
        ) +
        win(
          'Share',
          fields(
            select(s, 'mark', marks, 'Label', 'Choose'),
            select(s, 'reader', readers, 'Who can open it'),
            select(s, 'span', spans, 'Link expires after'),
          ) +
            tools(
              check(s, 'protect', 1, 'Encrypt the file'),
              btn('Stage report', 'set', 'staged:1', 'gold'),
            ) +
            (s.staged
              ? facts([
                  ['Status', 'Waiting for review'],
                  ['Columns', kept(columns).join(', ') || 'None'],
                  ['Label', marks[s.mark] ?? 'None'],
                  ['Access', `${readers[s.reader]}, ${spans[s.span]}`],
                  ['Encryption', s.protect ? 'On' : 'Off'],
                ])
              : ''),
          'Support trends',
        )
      );
    },
    solution: [
      ['set', 'a0:1'],
      ['set', 'a1:3'],
      ['set', 'a2:2'],
      ['set', 'a3:1'],
      ['set', 'a4:3'],
      ['bit', 'columns:28'],
      ['set', 'scanned:1'],
      ['set', 'mark:1'],
      ['set', 'reader:1'],
      ['set', 'span:1'],
      ['bit', 'protect:1'],
      ['set', 'staged:1'],
    ],
  };

  /* 15. Plan a recovery that works */
  // Name, allowed data loss and downtime in minutes, and the business reason.
  const systems = [
    ['Registration database', 15, 60, 'Students lose their place in class'],
    ['Department file shares', 1440, 480, 'Staff can work on paper for a day'],
    ['Course archive', 10080, 4320, 'Old material, rarely opened'],
  ];
  const plans = [
    ['Every 15 minutes', 15, 5, 40],
    ['Every hour', 60, 20, 20],
    ['Every night at 02:00', 1440, 740, 8],
    ['Every Sunday at 02:00', 10080, 5060, 2],
  ];
  const methods = [
    ['Standby server that is already running', 15, 60],
    ['Restore to spare hardware', 240, 25],
    ['Order hardware, then restore', 2880, 5],
  ];
  const budget = 170;
  const span = (min) => {
    const d = Math.floor(min / 1440),
      h = Math.floor((min % 1440) / 60),
      m = min % 60;
    return (
      [d && `${d} d`, h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ') ||
      '0 min'
    );
  };
  const cost = (s) =>
    [0, 1, 2].reduce(
      (sum, i) => sum + plans[s['b' + i]][3] + methods[s['m' + i]][2],
      0,
    ) +
    (s.away ? 10 : 0) +
    (s.lock ? 15 : 0);
  const meets = (s, i) =>
    plans[s['b' + i]][1] <= systems[i][1] &&
    methods[s['m' + i]][1] <= systems[i][2];
  const rooms = ['Straight onto the live server', 'An isolated test network'];
  const proofs = [
    'The backup job says it succeeded',
    'Open sample records and compare checksums',
    'The backup file is the usual size',
  ];
  const recovery = {
    slug: 'recovery',
    title: 'Plan a recovery that works',
    tool: 'Backup planner',
    time: '10 min',
    domain: 3,
    v7: '3.4 / 5.2',
    v8: '3.4 / 5.2',
    icon: [
      '..kkkkkkkk..',
      '.kcccccccck.',
      '.kkkkkkkkkk.',
      '.kbbbbbbbbk.',
      '.kbbbbbbgbk.',
      '.kkkkkkkkkk.',
      '.kbbbbbbbbk.',
      '.kbbbbbbgbk.',
      '.kkkkkkkkkk.',
      '.kbbbbbbbbk.',
      '..kkkkkkkk..',
      '............',
    ],
    brief:
      'Last year\u2019s ransomware drill failed because the backups were encrypted too. Match each system to its recovery targets, keep a copy that attackers cannot reach and stay within budget. Then prove it with a drill.',
    guide: [
      [
        'Read the targets. RPO is how much data you can lose. RTO is how long you can be down.',
        (s) => meets(s, 0),
      ],
      [
        'Set the backup schedule at least as often as the RPO, and a restore method faster than the RTO.',
        (s) => [0, 1, 2].every((i) => meets(s, i)),
      ],
      [
        'Add an off-site copy and a locked offline copy. Encrypt them.',
        (s) => Boolean(s.away && s.lock && s.crypt),
      ],
      [
        'Check the budget. If you are over it, find a system that has better protection than it needs.',
        (s) => cost(s) <= budget && [0, 1, 2].every((i) => meets(s, i)),
      ],
      [
        'Test a restore somewhere safe, then run the ransomware drill.',
        (s) => s.room === 1 && s.proof === 1 && s.drill === 1,
      ],
    ],
    learn:
      'RPO sets how often you back up. RTO sets how you restore. Three copies on two kinds of storage with one off-site is a good start, and one copy has to be offline or locked so ransomware cannot touch it. An untested backup is a guess.',
    job: 'Cloud services call the locked copy an immutable backup or object lock. Write the restore steps in a runbook, time the drill and compare it with the RTO.',
    start: {
      b0: 2,
      b1: 0,
      b2: 2,
      m0: 1,
      m1: 0,
      m2: 1,
      away: 0,
      lock: 0,
      crypt: 0,
      room: 0,
      proof: -1,
      drill: 0,
    },
    limits: { b0: 3, b1: 3, b2: 3, m0: 2, m1: 2, m2: 2, proof: 2 },
    nav: [],
    changed(s, field) {
      if (field === 'drill') return 'Drill finished.';
      s.drill = 0;
    },
    checks: (s) => [
      ...systems.map(([name, rpo, rto], i) => [
        meets(s, i),
        name,
        `Allowed data loss is ${span(rpo)} and allowed downtime is ${span(rto)}. Compare both with your settings.`,
        'Schedule and restore method both meet the target.',
      ]),
      [
        s.away && s.lock,
        'Copies out of reach',
        'Keep one copy off-site and one locked offline, so a stolen admin login cannot encrypt everything.',
        'A fire or an attacker cannot take every copy.',
      ],
      [
        s.crypt,
        'Backups encrypted',
        'A stolen backup holds the same data as the server. Encrypt it.',
        'A lost drive does not become a breach.',
      ],
      [
        cost(s) <= budget,
        'Within budget',
        `The plan costs ${cost(s)} points and the limit is ${budget}. Some system has more than it needs.`,
        'Money goes where downtime hurts most.',
      ],
      [
        s.room === 1 && s.proof === 1,
        'Restore test',
        'Restore into an isolated network and check real records. A success message does not prove the data is usable.',
        'You know the backup opens and the data is right.',
      ],
      [
        s.drill,
        'Drill run',
        'Run the drill after your last change.',
        'You have numbers to compare with the targets.',
      ],
    ],
    view(s) {
      const total = cost(s);
      return (
        win(
          'Recovery targets',
          table(
            ['System', 'Data loss allowed (RPO)', 'Downtime allowed (RTO)', 'If it fails'],
            systems.map(([name, rpo, rto, why]) => [name, span(rpo), span(rto), why]),
          ),
          'Impact analysis',
        ) +
        win(
          'Backup plan',
          systems
            .map(
              ([name], i) =>
                `<h4>${name}</h4>` +
                fields(
                  select(s, 'b' + i, plans.map((p) => `${p[0]} (${p[3]})`), 'Back up'),
                  select(s, 'm' + i, methods.map((m) => `${m[0]} (${m[2]})`), 'Recover by'),
                ),
            )
            .join('') +
            '<h4>Copies</h4>' +
            tools(
              check(s, 'away', 1, 'Off-site copy (10)'),
              check(s, 'lock', 1, 'Locked offline copy (15)'),
              check(s, 'crypt', 1, 'Encrypt backups (0)'),
            ) +
            coach('Numbers in parentheses are cost points.') +
            facts([
              [
                'Budget used',
                `${total} of ${budget} ${total > budget ? chip('Over budget', 'bad') : ''}`,
              ],
            ]),
          'Cost points per month',
        ) +
        win(
          'Test and drill',
          fields(
            select(s, 'room', rooms, 'Test the restore on'),
            select(s, 'proof', proofs, 'Accept it when', 'Choose'),
          ) +
            tools(btn('Run ransomware drill', 'set', 'drill:1', 'gold')) +
            (s.drill
              ? '<p>Wednesday 14:20. Ransomware runs with a stolen backup administrator login.</p>' +
                (s.lock
                  ? table(
                      ['System', 'Data lost', 'Back online after', 'Targets'],
                      systems.map(([name], i) => [
                        name,
                        span(plans[s['b' + i]][2]),
                        span(methods[s['m' + i]][1]),
                        verdict(meets(s, i), 'Met', 'Missed'),
                      ]),
                    )
                  : '<p class="alarm">Every online backup was encrypted too. Nothing is left to restore.</p>')
              : ''),
          'Simulated',
        )
      );
    },
    solution: [
      ['set', 'b0:0'],
      ['set', 'm0:0'],
      ['set', 'b1:2'],
      ['set', 'm1:1'],
      ['set', 'b2:3'],
      ['set', 'm2:2'],
      ['bit', 'away:1'],
      ['bit', 'lock:1'],
      ['bit', 'crypt:1'],
      ['set', 'room:1'],
      ['set', 'proof:1'],
      ['set', 'drill:1'],
    ],
  };

  /* 16. Work a risk register */
  const risks = [
    {
      name: 'Stolen laptops',
      facts: 'Each theft costs $2,000 in total. Six are stolen in a normal year.',
      offer: 'Cable locks and tracking cost $3,000 a year and cut thefts to two.',
      sle: 2000,
      aro: 6,
      ale: 12000,
      want: 0,
    },
    {
      name: 'Server room flood',
      facts:
        'Equipment is worth $400,000. A flood would ruin 30% of it. Expected once in 20 years.',
      offer:
        'Moving the room costs $50,000 a year. Insurance costs $3,000 a year and pays for flood damage.',
      sle: 120000,
      aro: 0.05,
      ale: 6000,
      want: 1,
    },
    {
      name: 'Old survey website',
      facts:
        'A breach would cost $80,000. Expected once in 10 years. Nobody has used the site since 2024.',
      offer: 'It can be shut down for free. Its data is past retention.',
      sle: 80000,
      aro: 0.1,
      ale: 8000,
      want: 2,
    },
    {
      name: 'Projector bulbs',
      facts: 'A bulb costs $90. Five burn out each year.',
      offer: 'A replacement service costs $2,000 a year.',
      sle: 90,
      aro: 5,
      ale: 450,
      want: 3,
    },
  ];
  const treatments = [
    'Mitigate: add a control',
    'Transfer: insure it or share it',
    'Avoid: stop the activity',
    'Accept: live with it',
  ];
  const number = (raw) => {
    const t = String(raw).replace(/[$,\s]/g, '');
    if (/^\d*\.?\d+\/\d*\.?\d+$/.test(t)) {
      const [a, b] = t.split('/').map(Number);
      return b ? a / b : NaN;
    }
    if (/^\d*\.?\d+%$/.test(t)) return parseFloat(t) / 100;
    return /^\d*\.?\d+$/.test(t) ? Number(t) : NaN;
  };
  const near = (raw, want) => Math.abs(number(raw) - want) < 0.0001 + want * 1e-6;
  const right = (s, field) => risks.every((r, i) => near(s[field + i], r[field]));
  const missed = (s, field) =>
    risks
      .filter((r, i) => !near(s[field + i], r[field]))
      .map((r) => r.name)
      .join(', ');
  const risk = {
    slug: 'risk',
    title: 'Work a risk register',
    tool: 'Risk register',
    time: '10 min',
    domain: 5,
    v7: '5.2',
    v8: '5.2',
    icon: [
      'kkkkkkkkkkkk',
      'kggggyyyrrrk',
      'kggggyyyrrrk',
      'kggggyyyrrrk',
      'kgggggyyyyyk',
      'kgggggyyyyyk',
      'kgggggyywwyk',
      'kggggggwkkwk',
      'kggggggwkkwk',
      'kgggggggwwgk',
      'kggggggggggk',
      'kkkkkkkkkkkk',
    ],
    brief:
      'The risk committee meets this afternoon. Put numbers on four risks, decide how to treat each one and show whether the laptop control is worth its price.',
    guide: [
      [
        'Find the cost of one event. When only part of an asset is lost, multiply its value by that share.',
        (s) => right(s, 'sle'),
      ],
      [
        'Turn "once in 20 years" into a yearly rate. Divide 1 by 20.',
        (s) => right(s, 'aro'),
      ],
      ['Multiply SLE by ARO to get the yearly loss.', (s) => right(s, 'ale')],
      [
        'Compare the yearly loss with the price of each option, then choose a treatment.',
        (s) => risks.every((r, i) => s['t' + i] === r.want),
      ],
      [
        'For the laptops, work out the loss after the control. Then subtract that and the control\u2019s price from the original loss. Name the largest yearly loss too.',
        (s) => near(s.after, 4000) && near(s.net, 5000) && s.top === 0,
      ],
    ],
    learn:
      'SLE is the asset value times the exposure factor. ALE is SLE times ARO. A control is worth it when it saves more per year than it costs. What is left afterward is residual risk, and the owner has to accept it.',
    job: 'Most teams keep the register in a spreadsheet or a GRC tool. The numbers are estimates, so write down where each one came from. Every entry needs an owner and a review date.',
    start: {
      ...Object.fromEntries(
        risks.flatMap((_, i) => [
          ['sle' + i, ''],
          ['aro' + i, ''],
          ['ale' + i, ''],
          ['t' + i, -1],
        ]),
      ),
      after: '',
      net: '',
      top: -1,
    },
    limits: {
      ...Object.fromEntries(
        risks.flatMap((_, i) => [
          ['sle' + i, 16],
          ['aro' + i, 16],
          ['ale' + i, 16],
          ['t' + i, 3],
        ]),
      ),
      after: 16,
      net: 16,
      top: 3,
    },
    nav: [],
    checks: (s) => [
      [
        right(s, 'sle'),
        'Single loss expectancy',
        `Check: ${missed(s, 'sle')}. Asset value times the share that would be lost.`,
        'One event has a clear price.',
      ],
      [
        right(s, 'aro'),
        'Annualized rate of occurrence',
        `Check: ${missed(s, 'aro')}. Once in 20 years is 1 divided by 20.`,
        'Rare events get a small yearly rate.',
      ],
      [
        right(s, 'ale'),
        'Annualized loss expectancy',
        `Check: ${missed(s, 'ale')}. Multiply SLE by ARO.`,
        'Now very different risks can be compared.',
      ],
      [
        s.top === 0,
        'Largest yearly loss',
        'Compare the four ALE values. The biggest single event is not the biggest yearly cost.',
        'Small losses that happen often add up.',
      ],
      [
        s.t0 === 0 && near(s.after, 4000) && near(s.net, 5000),
        'Laptop control',
        'Two thefts a year at $2,000 each remain. The benefit is the old ALE, minus the new ALE, minus the price of the control.',
        'The control saves $5,000 a year after its own cost.',
      ],
      [
        s.t1 === 1,
        'Flood treatment',
        'Moving the room costs far more than the yearly loss. Another option hands the cost to someone else.',
        'Insurance pays for the loss. The university still has to protect its data.',
      ],
      [
        s.t2 === 2,
        'Survey website treatment',
        'Nobody uses it and it can be shut down for free.',
        'No website, no breach.',
      ],
      [
        s.t3 === 3,
        'Projector treatment',
        'The service costs more than four times what the bulbs do.',
        'Accepting a small, known cost is a valid decision when it is written down.',
      ],
    ],
    view(s) {
      const cards = risks
        .map(
          (r, i) =>
            `<div class="case"><h4>${r.name}</h4><p>${r.facts}</p><p>${r.offer}</p>` +
            fields(
              text(s, 'sle' + i, 'SLE, one event ($)', '0', 'num'),
              text(s, 'aro' + i, 'ARO, events per year', '0', 'num'),
              text(s, 'ale' + i, 'ALE, per year ($)', '0', 'num'),
              select(s, 't' + i, treatments, 'Treatment', 'Choose'),
            ) +
            '</div>',
        )
        .join('');
      return (
        win(
          'Risk register',
          order('How to fill it in', [
            'SLE = asset value x exposure factor',
            'ARO = expected events per year',
            'ALE = SLE x ARO',
            'You can type a fraction such as 1/20.',
          ]) + cards,
          'Committee copy',
        ) +
        win(
          'Laptop control and summary',
          fields(
            text(s, 'after', 'Laptop ALE with the control ($)', '0', 'num'),
            text(s, 'net', 'Yearly benefit after its cost ($)', '0', 'num'),
            select(s, 'top', risks.map((r) => r.name), 'Largest yearly loss', 'Choose'),
          ) +
            coach('Yearly benefit = ALE before - ALE after - yearly cost of the control.'),
          'For the committee',
        )
      );
    },
    solution: [
      ...risks.flatMap((r, i) => [
        ['text', 'sle' + i, String(r.sle)],
        ['text', 'aro' + i, i === 1 ? '1/20' : String(r.aro)],
        ['text', 'ale' + i, '$' + r.ale.toLocaleString('en-US')],
        ['set', `t${i}:${r.want}`],
      ]),
      ['text', 'after', '4,000'],
      ['text', 'net', '5000'],
      ['set', 'top:0'],
    ],
  };

  return [records, recovery, risk];
};
