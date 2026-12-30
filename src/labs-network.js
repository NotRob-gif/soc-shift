// Network labs: outage triage, TLS, segmentation and campus Wi-Fi.
export default (ui) => {
  const { btn, tools, note, coach, chip, verdict, pick, check, select, text } =
    ui;
  const { fields, table, facts, order, screen, win, esc } = ui;

  /* 1. Diagnose a service outage */
  const services = ['Library', 'Registration', 'Student mail'];
  const minutes = ['09:10', '09:11', '09:12', '09:13', '09:14', '09:15'];
  // Connection requests, completed handshakes and backlog percent.
  const flow = [
    [
      [96, 95, 4],
      [142, 139, 6],
      [485, 471, 14],
      [920, 905, 22],
      [690, 681, 12],
      [251, 247, 7],
    ],
    [
      [122, 118, 5],
      [151, 148, 9],
      [640, 162, 49],
      [1830, 94, 99],
      [900, 127, 71],
      [150, 146, 10],
    ],
    [
      [82, 81, 3],
      [74, 72, 5],
      [168, 162, 12],
      [123, 122, 4],
      [112, 110, 5],
      [86, 85, 4],
    ],
  ];
  // Real visitors, residence hall requests and residence hall completions.
  const crowd = { 2: [190, 120, 102], 3: [160, 110, 65], 4: [165, 112, 86] };
  const filters = ['All packets', 'SYN', 'SYN, ACK', 'ACK'];
  const findings = [
    'Enrollment rush from real students',
    'SYN flood (denial of service)',
    'Port scan',
    'Expired certificate',
  ];
  const desks = [
    'Campus network response',
    'Certificate desk',
    'Student accounts',
  ];
  const limits = [
    'No limit',
    '10 per minute per address',
    '100 per minute per address',
  ];
  function packets(s) {
    const server = ['10.20.4.8', '10.20.4.10', '10.20.4.14'][s.service];
    const visitors =
      s.service === 1 && crowd[s.minute]
        ? [
            ['203.0.113.18'],
            ['198.51.100.201'],
            ['10.20.0.8', true],
            ['192.0.2.77'],
            ['203.0.113.140'],
          ]
        : [
            ['10.20.0.8', true],
            ['10.20.9.31', true],
            ['198.51.100.24', true],
          ];
    let ms = 104;
    const rows = [];
    const add = (from, to, flags) =>
      rows.push([`${minutes[s.minute]}:20.${(ms += 3)}`, from, to, flags]);
    for (const [ip, answers] of visitors) {
      add(ip, server, 'SYN');
      add(server, ip, 'SYN, ACK');
      if (answers) add(ip, server, 'ACK');
    }
    return rows.filter((row) => !s.filter || row[3] === filters[s.filter]);
  }
  function talkers(s) {
    const [asked, done] = flow[s.service][s.minute];
    const real = s.service === 1 && crowd[s.minute];
    const [all, hall, hallDone] = real || [
      asked,
      Math.round(asked * 0.55),
      Math.round(done * 0.55),
    ];
    const rows = [
      ['10.20.0.8', 'Residence hall gateway', hall, hallDone],
      ['Other visitors', 'Campus and home', all - hall, done - hallDone],
    ];
    if (real)
      rows.unshift([
        `${asked - all} different addresses`,
        'Off campus',
        '1 each',
        0,
      ]);
    return rows;
  }
  function replay(s) {
    const hall = s.limit === 1 ? 10 : 110,
      share = s.cookies & 2 ? 0.99 : 0.5875;
    if (s.offline) return [0, 0, 0];
    return [
      s.cookies & 2 ? 11 : 99,
      Math.round((hall + 50) * share),
      Math.round(hall * share),
    ];
  }
  const badMinute = (stamp) => [8, 9, 10].includes(stamp);
  const pinned = (stamp) =>
    stamp < 0
      ? 'Nothing pinned'
      : `${services[Math.floor(stamp / 6)]} at ${minutes[stamp % 6]}`;

  const traffic = {
    slug: 'traffic',
    title: 'Diagnose a service outage',
    tool: 'Traffic monitor',
    time: '8 min',
    domain: 2,
    v7: '2.4 / 4.9',
    v8: '2.5 / 4.8',
    icon: [
      'kkkkkkkkkkkk',
      'kbbbbbbbbbbk',
      'kbbbbbbrbbbk',
      'kbbbbbbrbbbk',
      'kbbbbbbrbbbk',
      'kbbgbbbrbybk',
      'kbbgbybrbybk',
      'kbbgbybrbybk',
      'kbbbbbbbbbbk',
      'kkkkkkkkkkkk',
      '....kssk....',
      '..kkkkkkkk..',
    ],
    brief:
      'Students say a campus service keeps timing out. Find the service and the cause, turn on a defense that keeps real students connected, then send a ticket the network team can act on.',
    guide: [
      [
        'Open each service. Look for the one where requests climb but completed connections do not.',
        (s) => s.service === 1 || badMinute(s.hand),
      ],
      [
        'Pick a bad minute. Pin its handshake summary and its backlog reading.',
        (s) => badMinute(s.hand) && s.hand === s.queue,
      ],
      [
        'Filter the packet capture for SYN, then ACK. Real visitors answer with an ACK. The flood never does.',
        (s) => s.filter > 0 || s.finding === 1,
      ],
      [
        'Turn on SYN cookies for that service. Check the top sources before you choose a rate limit.',
        (s) => Boolean(s.cookies & 2),
      ],
      [
        'Replay the busiest minute and confirm that real students get in.',
        (s) => s.tested === 1,
      ],
      [
        'Complete the ticket and route it to the team that runs campus traffic.',
        (s) =>
          s.affected === 1 &&
          s.onset === 2 &&
          s.finding === 1 &&
          s.team === 0,
      ],
    ],
    learn:
      'A rush of real users still finishes most handshakes. A SYN flood leaves half-open connections until the backlog is full. The source addresses are usually forged, so blocking them one at a time does nothing. SYN cookies let the server reply without holding a slot for every request.',
    job: 'On Linux, <code>ss -tan state syn-recv</code> lists half-open connections. In Wireshark, <code>tcp.flags.syn == 1 &amp;&amp; tcp.flags.ack == 0</code> shows connection requests only.',
    submit: 'Submit ticket',
    start: {
      service: 0,
      minute: 0,
      filter: 0,
      hand: -1,
      queue: -1,
      cookies: 0,
      limit: 0,
      block: 0,
      offline: 0,
      tested: 0,
      affected: -1,
      onset: -1,
      finding: -1,
      team: -1,
    },
    limits: {
      service: 2,
      minute: 5,
      filter: 3,
      hand: 17,
      queue: 17,
      cookies: 7,
      limit: 2,
      affected: 2,
      onset: 5,
      finding: 3,
      team: 2,
    },
    nav: ['service', 'minute', 'filter'],
    changed(s, field) {
      if (['cookies', 'limit', 'block', 'offline'].includes(field))
        s.tested = 0;
      if (field === 'hand' || field === 'queue') return 'Pinned to the ticket.';
      if (field === 'tested') return 'Replay finished.';
    },
    checks: (s) => [
      [
        badMinute(s.hand),
        'Handshake evidence',
        'Find the service and minute where many requests arrive but few handshakes complete. Pin that summary.',
        'Unfinished handshakes separate a flood from a busy day.',
      ],
      [
        badMinute(s.queue) && s.queue === s.hand,
        'Backlog evidence',
        'Pin the backlog reading from the same service and minute as your handshake summary.',
        'Two readings from the same minute support one conclusion.',
      ],
      [
        s.affected === 1 && s.onset === 2,
        'Scope of the outage',
        'Name the affected service and the first minute when completed connections fell behind requests. It started before the peak.',
        'Responders need the start time to line up other logs.',
      ],
      [
        s.finding === 1,
        'Finding',
        'High volume alone does not prove an attack. Compare how many handshakes finish on the busy Library service.',
        'Many requests, few ACK replies and a full backlog point to a SYN flood.',
      ],
      [
        Boolean(s.cookies & 2),
        'Defense in place',
        'Protect the affected service from half-open connections. The sources never repeat, so think about the server side.',
        'SYN cookies stop the backlog from filling.',
      ],
      [
        !s.offline && s.limit !== 1 && !s.block,
        'Real students unaffected',
        'Remove any setting that hurts real visitors. The residence hall shares one address, and forged addresses do not come back.',
        'A shared gateway looks busy because hundreds of students sit behind it.',
      ],
      [
        s.tested,
        'Defense tested',
        'Replay the busiest minute after your last change to the edge protection.',
        'The replay shows the result instead of assuming it.',
      ],
      [
        s.team === 0,
        'Ticket routed',
        'Send availability attacks to the team that manages campus traffic.',
        'The network team can filter traffic upstream.',
      ],
    ],
    view(s) {
      const data = flow[s.service],
        [asked, done, used] = data[s.minute],
        stamp = s.service * 6 + s.minute;
      const bars = data
        .map(
          ([r, d], i) =>
            `<button type="button" class="bar" aria-pressed="${i === s.minute}" aria-label="${minutes[i]}, ${r} requests, ${d} completed" data-act="set" data-arg="minute:${i}"><small>${r}</small><span style="height:${Math.ceil(r / 20) + 3}px"><i style="height:${(100 * d) / r}%"></i></span>${minutes[i]}</button>`,
        )
        .join('');
      const [queue, students, hall] = replay(s);
      return (
        win(
          'Connections by service',
          pick(s, 'service', services, 'Service') +
            `<div class="bars" role="group" aria-label="Minute" data-group>${bars}</div>` +
            note(
              'Teal is completed. Amber is still waiting for the final ACK.',
            ) +
            facts([
              ['Requests', asked],
              ['Completed', done],
              ['Half-open', asked - done],
              ['Backlog', used + '% full'],
            ]) +
            tools(
              btn('Pin handshake summary', 'set', 'hand:' + stamp),
              btn('Pin backlog reading', 'set', 'queue:' + stamp),
            ),
          'Wednesday 14 Oct',
        ) +
        win(
          `Packet capture`,
          pick(s, 'filter', filters, 'Packet filter') +
            table(['Time', 'Source', 'Destination', 'Flags'], packets(s)) +
            '<h4>Top sources this minute</h4>' +
            table(['Source', 'Where', 'Requests', 'Completed'], talkers(s)),
          `${services[s.service]} ${minutes[s.minute]}`,
        ) +
        win(
          'Edge protection',
          '<h4>SYN cookies</h4>' +
            tools(...services.map((n, i) => check(s, 'cookies', 1 << i, n))) +
            fields(select(s, 'limit', limits, 'New connections allowed')) +
            tools(
              check(s, 'block', 1, 'Block 203.0.113.18'),
              check(s, 'offline', 1, 'Take Registration offline'),
            ) +
            coach(
              'The residence hall gateway sends more than 100 real requests in a busy minute.',
            ) +
            tools(btn('Replay 09:13', 'set', 'tested:1')) +
            (s.tested
              ? table(
                  ['Registration at 09:13', 'Before', 'Now'],
                  [
                    ['Backlog', '99% full', queue + '% full'],
                    [
                      'Real visitors connected',
                      '94 of 160',
                      students + ' of 160',
                    ],
                    ['From the residence hall', '65 of 110', hall + ' of 110'],
                  ],
                )
              : ''),
          'Campus edge',
        ) +
        win(
          'Incident ticket',
          facts([
            ['Handshakes', pinned(s.hand)],
            ['Backlog', pinned(s.queue)],
          ]) +
            fields(
              select(s, 'affected', services, 'Affected service', 'Choose'),
              select(s, 'onset', minutes, 'First abnormal minute', 'Choose'),
              select(s, 'finding', findings, 'Finding', 'Choose'),
              select(s, 'team', desks, 'Send to', 'Choose'),
            ),
          'NET-311',
        )
      );
    },
    solution: [
      ['set', 'hand:9'],
      ['set', 'queue:9'],
      ['bit', 'cookies:2'],
      ['set', 'tested:1'],
      ['set', 'affected:1'],
      ['set', 'onset:2'],
      ['set', 'finding:1'],
      ['set', 'team:0'],
    ],
  };

  /* 2. Repair the TLS policy */
  const sites = [
    'enroll.mvu.example',
    'library.mvu.example',
    'staff.mvu.example',
  ];
  const versions = ['TLS 1.0', 'TLS 1.1', 'TLS 1.2', 'TLS 1.3'];
  const ca = 'MVU Issuing CA';
  const keys = ['RSA 1024', 'RSA 2048', 'ECDSA P-256'];
  const certs = [
    [sites[0], ca, '30 Sep 2025', '30 Sep 2026', false],
    [sites[0], ca, '1 Oct 2026', '1 Oct 2027', true],
    [sites[1], ca, '12 Mar 2026', '12 Mar 2027', true],
    ['archive.mvu.example', ca, '2 Feb 2026', '2 Feb 2027', true],
    [sites[2], sites[2], '10 Oct 2026', '10 Oct 2027', true],
    [sites[2], ca, '14 Oct 2026', '14 Oct 2027', true],
  ];
  const needed = [12, 12, 8];
  function certProblem(s, i) {
    const [name, issuer, , ends, current] = certs[s['c' + i]];
    if (!current) return 'expired ' + ends;
    if (issuer !== ca) return 'self-signed, not trusted by campus devices';
    if (name !== sites[i]) return 'wrong name, issued to ' + name;
    return '';
  }
  function scan(s) {
    return sites
      .map((site, i) => {
        const offered = versions
          .map(
            (v, j) =>
              `  ${v}  ${s['p' + i] & (1 << j) ? 'offered' + (j < 2 ? '  (deprecated)' : '') : 'off'}`,
          )
          .join('\n');
        return `<b>${site}:443</b>\n${offered}\n  Certificate  ${certProblem(s, i) || 'trusted, name matches, in date'}`;
      })
      .join('\n\n');
  }
  const tls = {
    slug: 'tls',
    title: 'Repair the TLS policy',
    tool: 'Certificate console',
    time: '9 min',
    domain: 1,
    v7: '1.4 / 4.1',
    v8: '1.3 / 4.1',
    icon: [
      '....kkkk....',
      '...kssssk...',
      '..ksk..ksk..',
      '..ksk..ksk..',
      '.kkkkkkkkkk.',
      '.kyyyyyyyyk.',
      '.kyyykkyyyk.',
      '.kyyykkyyyk.',
      '.kyyyykyyyk.',
      '.kyyykkyyyk.',
      '.kooooooook.',
      '.kkkkkkkkkk.',
    ],
    brief:
      'A security review flagged three campus websites. Scan them, turn off obsolete protocols without cutting off supported devices, and fix every certificate problem. One site needs a brand new certificate.',
    guide: [
      [
        'Run a scan and read what each site offers. Note every certificate problem.',
        (s) => s.report > 0,
      ],
      [
        'For each site, leave on only the protocol versions that the standard allows.',
        (s) => needed.every((n, i) => s['p' + i] === n),
      ],
      [
        'Read the certificate store. The name, the issuer and the dates all have to be right before you bind one.',
        (s) => !certProblem(s, 0) && !certProblem(s, 1),
      ],
      [
        'Staff has no trusted certificate. Create a signing request with a strong key and send it to the campus CA.',
        (s) => s.issued === 1,
      ],
      [
        'Bind the new certificate and scan again.',
        (s) => s.report === 2 && !certProblem(s, 2),
      ],
    ],
    learn:
      'Browsers check three things on a certificate: a trusted issuer, a matching name and valid dates. A signing request carries the public key and the name. The private key stays on the server.',
    job: 'Check a live site with <code>openssl s_client -connect host:443 -servername host</code>. Create a request with <code>openssl req -new</code>. Tools such as testssl.sh report old protocol versions.',
    start: {
      server: 0,
      p0: 15,
      p1: 14,
      p2: 10,
      c0: 0,
      c1: 3,
      c2: 4,
      host: '',
      key: -1,
      csr: 0,
      issued: 0,
      report: 0,
    },
    limits: {
      server: 2,
      p0: 15,
      p1: 15,
      p2: 15,
      c0: 5,
      c1: 5,
      c2: 5,
      host: 60,
      key: 2,
      report: 2,
    },
    nav: ['server'],
    changed(s, field) {
      if (/^[cp]\d$/.test(field) && s.report) s.report = 1;
      if (field === 'host' || field === 'key') s.csr = 0;
      if (/^c\d$/.test(field)) return 'Certificate bound to the site.';
      if (field === 'report') return 'Scan finished.';
    },
    act(s, act) {
      const host = s.host.trim().toLowerCase();
      if (act === 'request') {
        if (!host || s.key < 0) return 'Enter the site name and choose a key.';
        s.csr = 1;
        return 'Request created. The private key stays on the server.';
      }
      if (act === 'sign') {
        if (!s.csr) return 'Create the request first.';
        if (!sites.includes(host))
          return 'Rejected. That name does not belong to a campus site.';
        if (host !== sites[2])
          return 'Rejected. A valid certificate for that name is already in the store.';
        if (s.key === 0)
          return 'Rejected. The campus CA does not sign 1024-bit keys.';
        s.issued = 1;
        return 'Issued. The new certificate is in the store.';
      }
    },
    checks: (s) => [
      ...sites.map((site, i) => [
        s['p' + i] === needed[i],
        `${site.split('.')[0]} protocols`,
        i === 2
          ? 'Staff devices all support TLS 1.3, so the standard allows only that version.'
          : 'Remove deprecated versions, but keep TLS 1.2 for older managed devices.',
        i === 2
          ? 'One modern version is the smallest target.'
          : 'Old versions are off and supported devices still connect.',
      ]),
      ...sites.map((site, i) => [
        !certProblem(s, i),
        `${site.split('.')[0]} certificate`,
        `Problem: ${certProblem(s, i)}. Check the name, the issuer and the dates.`,
        'Trusted issuer, matching name and current dates.',
      ]),
      [
        s.issued,
        'New certificate request',
        'Create a request for the site without a trusted certificate. Use a key of at least RSA 2048 or ECDSA P-256.',
        'The CA signed your public key. Your private key never left the server.',
      ],
      [
        s.report === 2,
        'Final scan',
        'Scan again after your last change.',
        'The scan confirms what visitors will actually get.',
      ],
    ],
    view(s) {
      const i = s.server;
      const store = certs.slice(0, s.issued ? 6 : 5);
      return (
        win(
          'Site scanner',
          order('Campus standard CS-12', [
            'enroll and library allow TLS 1.2 and TLS 1.3. Some managed devices still need 1.2.',
            'staff allows TLS 1.3 only.',
            'Every certificate is in date, matches the site name and comes from the MVU Issuing CA.',
          ]) +
            tools(
              btn('Scan all sites', 'set', 'report:2', 'gold'),
              s.report === 1 ? chip('Settings changed. Scan again.') : '',
            ) +
            (s.report === 2 ? screen(scan(s)) : ''),
          'Today is 14 Oct 2026',
        ) +
        win(
          'Listener settings',
          pick(s, 'server', sites, 'Site') +
            '<h4>Protocols offered</h4>' +
            tools(...versions.map((v, j) => check(s, 'p' + i, 1 << j, v))) +
            '<h4>Certificate store</h4>' +
            table(
              ['Issued to', 'Issued by', 'Valid from', 'Expires', ''],
              store.map(([name, issuer, from, ends], j) => ({
                on: s['c' + i] === j,
                cells: [
                  name,
                  issuer,
                  from,
                  ends,
                  s['c' + i] === j
                    ? chip('In use')
                    : btn('Bind', 'set', `c${i}:${j}`),
                ],
              })),
            ),
          sites[i],
        ) +
        win(
          'Request a certificate',
          coach(
            'Type the full site name exactly as visitors enter it. A certificate for the wrong name fails in the browser.',
          ) +
            fields(
              text(s, 'host', 'Site name (common name and SAN)', 'host.mvu.example'),
              select(s, 'key', keys, 'New key', 'Choose'),
            ) +
            tools(
              btn('Create request', 'request'),
              btn('Send to campus CA', 'sign'),
            ) +
            (s.csr
              ? screen(
                  `<b>Certificate signing request</b>\n  Subject      CN = ${esc(s.host.trim().toLowerCase())}\n  SAN          DNS:${esc(s.host.trim().toLowerCase())}\n  Public key   ${keys[s.key] ?? ''}\n\n<b>Kept on the server</b>\n  Private key  readable by the web service only`,
                )
              : ''),
          ca,
        )
      );
    },
    solution: [
      ['bit', 'p0:3'],
      ['bit', 'p1:2'],
      ['bit', 'p2:2'],
      ['set', 'c0:1'],
      ['set', 'c1:2'],
      ['text', 'host', 'staff.mvu.example'],
      ['set', 'key:2'],
      ['request'],
      ['sign'],
      ['set', 'c2:5'],
      ['set', 'report:2'],
    ],
  };

  /* 3. Build a screened subnet */
  const zones = ['Any', 'Internet', 'Screened subnet', 'Application', 'Data'];
  const ports = [
    'Any',
    'HTTPS 443',
    'App TLS 8443',
    'SQL 5432',
    'SSH 22',
  ];
  const servers = ['Gateway', 'Portal', 'Records'];
  const parties = ['Internet visitor', ...servers];
  const approved = ['1121', '1232', '1343'];
  const remarks = {
    '0121': 'Maintenance block from March',
    1143: 'Temporary vendor access',
    1000: 'Left over from the migration',
  };
  // From, to, port and whether the design request approves it.
  const plan = [
    [0, 1, 1, 1],
    [1, 2, 2, 1],
    [2, 3, 3, 1],
    [0, 2, 2, 0],
    [0, 3, 3, 0],
    [1, 3, 3, 0],
    [0, 1, 4, 0],
    [3, 0, 1, 0],
  ];
  const zoneOf = (s, party) => (party ? s['z' + (party - 1)] : 1);
  function decide(s, from, to, port) {
    const a = zoneOf(s, from),
      b = zoneOf(s, to);
    if (a === b) return [true, 'Same zone. The firewall never sees it.'];
    const n = s.rules.findIndex(
      ([, x, y, p]) =>
        (x === '0' || +x === a) &&
        (y === '0' || +y === b) &&
        (p === '0' || +p === port),
    );
    if (n < 0) return [false, 'No rule matched. Default deny.'];
    return [s.rules[n][0] === '1', `Rule ${n + 1} matched.`];
  }
  const covers = (a, b) =>
    [1, 2, 3].every((i) => a[i] === '0' || a[i] === b[i]);
  const shadowed = (rules) =>
    rules.findIndex((rule, i) =>
      rules.slice(0, i).some((earlier) => covers(earlier, rule)),
    );
  const zonesLab = {
    slug: 'zones',
    title: 'Build a screened subnet',
    tool: 'Firewall manager',
    time: '10 min',
    domain: 3,
    v7: '3.2 / 4.5',
    v8: '3.2 / 4.1',
    icon: [
      'kkkkkkkkkkkk',
      'krrrkrrrkrrk',
      'krrrkrrrkrrk',
      'kkkkkkkkkkkk',
      'krkrrrkrrrkk',
      'krkrrrkrrrkk',
      'kkkkkkkkkkkk',
      'krrrkyykkrrk',
      'krrrkyoykrrk',
      'kkkkkoookkkk',
      'krkrrorokrrk',
      'kkkkkkkkkkkk',
    ],
    brief:
      'The campus portal goes public next week. Put each server in the right zone, clean up the firewall policy and prove that only the approved paths work.',
    guide: [
      [
        'Move Gateway to the screened subnet, Portal to Application and Records to Data.',
        (s) => s.z0 === 2 && s.z1 === 3 && s.z2 === 4,
      ],
      [
        'Read the policy from the top. The first matching rule wins, so the old deny in rule 1 would hide a new allow. Take it out.',
        (s) =>
          !s.rules.includes('0121') ||
          (s.rules.includes(approved[0]) && shadowed(s.rules) < 0),
      ],
      [
        'Delete the other leftover rules. Add one narrow allow rule for each approved path.',
        (s) =>
          approved.every((r) => s.rules.includes(r)) &&
          s.rules.every((r) => r[0] === '0' || approved.includes(r)),
      ],
      [
        'Send a test packet if a result surprises you. It shows which rule matched.',
        (s) => s.sent === 1 || s.tested === 1,
      ],
      ['Run the full test plan.', (s) => s.tested === 1],
    ],
    learn:
      'A screened subnet gives the internet one place to land. Firewalls read rules from the top and stop at the first match, so order matters. Servers in the same zone can reach each other without passing the firewall, which is why each tier gets its own zone.',
    job: 'The same ideas apply to pfSense, Palo Alto, Cisco ACLs and cloud security groups. Document every rule with an owner and an end date so temporary access actually ends.',
    start: {
      host: 0,
      z0: 3,
      z1: 2,
      z2: 2,
      rules: ['0121', '1143', '1000'],
      fa: 1,
      fs: 1,
      fd: 2,
      fp: 1,
      tf: 0,
      tt: 1,
      tp: 1,
      sent: 0,
      tested: 0,
    },
    limits: {
      host: 2,
      z0: 4,
      z1: 4,
      z2: 4,
      rules: /^[01][0-4]{3}$/,
      fs: 4,
      fd: 4,
      fp: 4,
      tf: 3,
      tt: 3,
      tp: 4,
    },
    nav: ['host', 'fa', 'fs', 'fd', 'fp', 'tf', 'tt', 'tp', 'sent'],
    changed(s, field) {
      if (/^z\d$/.test(field)) s.tested = s.sent = 0;
      if (/^t[ftp]$/.test(field)) s.sent = 0;
      if (field === 'tested') return 'Test plan finished.';
    },
    act(s, act, arg) {
      const i = Number(arg);
      if (act === 'add') {
        const rule = `${s.fa}${s.fs}${s.fd}${s.fp}`;
        if (s.rules.includes(rule)) return 'That rule is already in the list.';
        if (s.fs && s.fs === s.fd)
          return 'Choose two different zones. Traffic inside a zone skips the firewall.';
        if (s.rules.length > 11) return 'Remove a rule before adding another.';
        s.rules.push(rule);
        s.tested = s.sent = 0;
        return 'Rule added at the bottom of the list.';
      }
      if (!s.rules[i]) return false;
      if (act === 'drop') s.rules.splice(i, 1);
      else if (act === 'up' && i > 0)
        s.rules.splice(i - 1, 2, s.rules[i], s.rules[i - 1]);
      else if (act === 'down' && i < s.rules.length - 1)
        s.rules.splice(i, 2, s.rules[i + 1], s.rules[i]);
      else return false;
      s.tested = s.sent = 0;
      return act === 'drop' ? 'Rule deleted.' : 'Rule moved.';
    },
    checks: (s) => {
      const results = plan.map(([a, b, p, want]) => [
        decide(s, a, b, p)[0] === Boolean(want),
        want,
      ]);
      const hidden = shadowed(s.rules);
      return [
        [
          s.z0 === 2,
          'Gateway in the screened subnet',
          'Gateway is the only server that visitors reach. It belongs between the internet and the internal zones.',
          'A break-in here still leaves a firewall in front of the data.',
        ],
        [
          s.z1 === 3 && s.z2 === 4,
          'Portal and Records separated',
          'Give Portal and Records their own zones. Servers that share a zone are not filtered from each other.',
          'The firewall now sees every step between tiers.',
        ],
        [
          results.every(([ok, want]) => ok || !want),
          'Approved paths work',
          'At least one approved path is blocked. Send a test packet to see which rule matched first.',
          'Visitors, the application and the database can each do their job.',
        ],
        [
          results.every(([ok, want]) => ok || want),
          'Everything else is blocked',
          'At least one path that nobody approved still works. Look for broad allows and shared zones.',
          'Default deny covers whatever the rules do not mention.',
        ],
        [
          s.rules.every((r) => r[0] === '0' || approved.includes(r)),
          'No extra access',
          'Every allow rule needs one source, one destination and one service from the design request.',
          'Narrow rules are easy to review next year.',
        ],
        [
          hidden < 0,
          'Clean rule order',
          `Rule ${hidden + 1} can never match because an earlier rule covers it. Move it up or delete the earlier one.`,
          'Every rule in the list can take effect.',
        ],
        [
          s.tested,
          'Test plan run',
          'Run the test plan after your last change.',
          'You tested allowed and blocked paths.',
        ],
      ];
    },
    view(s) {
      const map = zones
        .slice(1)
        .map((zone, i) =>
          i
            ? `<button type="button" data-act="set" data-arg="z${s.host}:${i + 1}" aria-pressed="${s['z' + s.host] === i + 1}"><b>${zone}</b><span>${servers.filter((_, j) => s['z' + j] === i + 1).join(', ') || 'Empty'}</span></button>`
            : `<div class="cloud"><b>${zone}</b><span>Visitors</span></div>`,
        )
        .join('');
      const arrow = (mark, label, act, i, off) =>
        off
          ? ''
          : btn(
              `<span aria-hidden="true">${mark}</span><span class="sr">${label} rule ${i + 1}</span>`,
              act,
              i,
              'mini',
            );
      const rows = s.rules.map((rule, i) => [
        i + 1,
        chip(rule[0] === '1' ? 'Allow' : 'Deny', rule[0] === '1' ? '' : 'bad'),
        zones[rule[1]],
        zones[rule[2]],
        ports[rule[3]],
        remarks[rule] || 'Added today',
        `<div class="tools tight">${arrow('▲', 'Move up', 'up', i, !i)}${arrow('▼', 'Move down', 'down', i, i === s.rules.length - 1)}${btn(`Delete<span class="sr"> rule ${i + 1}</span>`, 'drop', i, 'mini')}</div>`,
      ]);
      rows.push(['', chip('Deny', 'bad'), 'Any', 'Any', 'Any', 'Default', '']);
      const [ok, reason] = decide(s, s.tf, s.tt, s.tp);
      return (
        win(
          'Network map',
          order('Design request DR-118', [
            'Gateway answers visitors on HTTPS 443. It is the only server the internet may reach.',
            'Portal runs the application. Only Gateway calls it, on App TLS 8443.',
            'Records stores student data. Only Portal queries it, on SQL 5432.',
            'Nothing else is approved. Administrators use a separate management network.',
          ]) +
            pick(s, 'host', servers, 'Server to move') +
            `<div class="map" role="group" aria-label="Move ${servers[s.host]} to" data-group>${map}</div>` +
            note(`Select a zone to move ${servers[s.host]}.`),
          'MVU core network',
        ) +
        win(
          'Policy',
          table(
            ['#', 'Action', 'From', 'To', 'Service', 'Note', 'Edit'],
            rows,
          ) +
            '<h4>New rule</h4>' +
            fields(
              select(s, 'fa', ['Deny', 'Allow'], 'Action'),
              select(s, 'fs', zones, 'From'),
              select(s, 'fd', zones, 'To'),
              select(s, 'fp', ports, 'Service'),
            ) +
            tools(btn('Add rule', 'add', '', 'gold')),
          'First match wins',
        ) +
        win(
          'Packet tester',
          fields(
            select(s, 'tf', parties, 'From'),
            select(s, 'tt', parties, 'To'),
            select(s, 'tp', ports.slice(0, 5), 'Service'),
          ) +
            tools(
              btn('Send test packet', 'set', 'sent:1'),
              btn('Run test plan', 'set', 'tested:1', 'gold'),
            ) +
            (s.sent
              ? `<p>${verdict(ok, 'Allowed', 'Blocked')} ${reason}</p>`
              : '') +
            (s.tested
              ? table(
                  ['Path', 'Service', 'Result', 'Why', 'Design'],
                  plan.map(([a, b, p, want]) => {
                    const [open, why] = decide(s, a, b, p);
                    return [
                      `${parties[a]} to ${parties[b]}`,
                      ports[p],
                      open ? 'Allowed' : 'Blocked',
                      why,
                      verdict(open === Boolean(want), 'Match', 'Mismatch'),
                    ];
                  }),
                )
              : ''),
          'Simulated traffic',
        )
      );
    },
    solution: [
      ['set', 'z0:2'],
      ['set', 'z1:3'],
      ['set', 'z2:4'],
      ['drop', '0'],
      ['drop', '0'],
      ['drop', '0'],
      ['add'],
      ['set', 'fs:2'],
      ['set', 'fd:3'],
      ['set', 'fp:2'],
      ['add'],
      ['set', 'fs:3'],
      ['set', 'fd:4'],
      ['set', 'fp:3'],
      ['add'],
      ['set', 'tested:1'],
    ],
  };

  /* 13. Secure campus Wi-Fi */
  const networks = ['MVU-Staff', 'MVU-Guest', 'MVU-Sensors'];
  const modes = [
    'Open',
    'WEP',
    'WPA2-Personal',
    'WPA3-Personal',
    'Enhanced Open (OWE)',
    'WPA3-Enterprise (802.1X)',
  ];
  const vlans = ['10 Staff', '50 Guest', '60 Devices'];
  const radius = [
    'dns1.mvu.example',
    'radius1.mvu.example',
    'print1.mvu.example',
  ];
  const channels = [1, 3, 6, 8, 11];
  const radios = ['Library-1', 'Library-2', 'Library-3'];
  // SSID, BSSID, channel, signal, security, wired port.
  const survey = [
    ['MVU-Staff', '02:4d:56:10:01:a0', 3, -48, 'Encrypted', 'LIB-2/11'],
    ['MVU-Staff', '06:9e:21:7c:44:02', 11, -39, 'Open', 'Not on our wire'],
    ['MVU-Guest', '02:4d:56:10:01:b1', 6, -55, 'Open', 'LIB-2/12'],
    ['BeanThere Cafe', '06:a1:9b:30:5e:10', 1, -84, 'WPA2', 'Not on our wire'],
    ['PrintSetup', '06:33:c8:02:9a:7f', 8, -44, 'WPA2', 'LIB-2/14'],
    ['MVU-Sensors', '02:4d:56:10:01:c2', 8, -51, 'Encrypted', 'LIB-2/13'],
  ];
  const calls = ['Not reviewed', 'Ours', 'Neighbor', 'Rogue'];
  const truth = [1, 3, 1, 2, 3, 1];
  const wall = ['LIB-2/11', 'LIB-2/12', 'LIB-2/13', 'LIB-2/14'];
  const staffOk = (s) => s.m0 === 5 && s.radius === 1;
  function clients(s) {
    return [
      [
        'Staff laptop on MVU-Staff',
        s.m0 !== 5
          ? 'Joins with a password that everyone shares'
          : s.radius !== 1
            ? 'Cannot connect. No RADIUS answer'
            : s.trust
              ? 'Signs in with a personal account'
              : 'Signs in, but would also trust a fake server',
        staffOk(s) && s.trust && s.v0 === 0,
      ],
      [
        'Guest phone on MVU-Guest',
        (s.m1 === 4
          ? 'Encrypted, no password'
          : s.m1 === 0
            ? 'Readable by anyone nearby'
            : 'Asks guests for a password') +
          (s.v1 === 1 ? '' : ', lands on ' + vlans[s.v1]) +
          (s.iso & 2 ? '' : ', can reach other guests'),
        s.m1 === 4 && s.v1 === 1 && s.iso & 2,
      ],
      [
        'Temperature sensor on MVU-Sensors',
        s.m2 > 2
          ? 'Cannot connect. Unsupported security'
          : ['Joins without encryption', 'Joins with broken encryption', 'Joins with a passphrase'][s.m2] +
            (s.v2 === 2 ? '' : ', lands on ' + vlans[s.v2]),
        s.m2 === 2 && s.v2 === 2,
      ],
    ];
  }
  const clean = (s) =>
    [s.ch0, s.ch1, s.ch2]
      .map((i) => channels[i])
      .sort((a, b) => a - b)
      .join() === '1,6,11';
  const wifi = {
    slug: 'wifi',
    title: 'Secure campus Wi-Fi',
    tool: 'Wireless controller',
    time: '10 min',
    domain: 4,
    v7: '4.1 / 2.4',
    v8: '4.1 / 2.5',
    icon: [
      '............',
      '..cccccccc..',
      '.cc......cc.',
      'cc..cccc..cc',
      '...cc..cc...',
      '..cc.....c..',
      '.....cc.....',
      '....kyyk....',
      '....kyyk....',
      '.....kk.....',
      '....kkkk....',
      '............',
    ],
    brief:
      'The library gets a wireless refresh. Set the right security for staff, guests and sensors, find the access points that do not belong and stop the radios from interfering with each other.',
    guide: [
      [
        'Give staff WPA3-Enterprise. It needs a RADIUS server and clients that verify its certificate.',
        (s) => staffOk(s) && s.trust === 1,
      ],
      [
        'Guests need encryption without a password, their own VLAN and client isolation.',
        (s) => s.m1 === 4 && s.v1 === 1 && Boolean(s.iso & 2),
      ],
      [
        'Give the sensors the strongest mode they support, on the device VLAN.',
        (s) => s.m2 === 2 && s.v2 === 2,
      ],
      [
        'Turn off WPS on every network.',
        (s) => s.wps === 0,
      ],
      [
        'Compare each survey entry with the approved radio list. A familiar name proves nothing. Shut the wall port that feeds the unapproved one.',
        (s) => truth.every((t, i) => s['r' + i] === t) && s.port === 3,
      ],
      [
        'Give neighboring radios channels 1, 6 and 11, then run the client test.',
        (s) => clean(s) && s.tested === 1,
      ],
    ],
    learn:
      'Enterprise Wi-Fi checks each person through 802.1X and RADIUS, so one leaked password does not open the network. Enhanced Open encrypts guest traffic without a password. An evil twin copies your network name, so trust the BSSID and the wired port, not the name.',
    job: 'Controllers from Cisco, Aruba and UniFi all sort nearby radios into managed, neighbor and rogue. On 2.4 GHz, only channels 1, 6 and 11 do not overlap. Never jam or disrupt a neighbor\u2019s network.',
    start: {
      ssid: 0,
      m0: 2,
      m1: 0,
      m2: 1,
      v0: 0,
      v1: 0,
      v2: 0,
      iso: 0,
      wps: 7,
      radius: -1,
      trust: 0,
      r0: 0,
      r1: 0,
      r2: 0,
      r3: 0,
      r4: 0,
      r5: 0,
      port: -1,
      ch0: 1,
      ch1: 2,
      ch2: 3,
      tested: 0,
    },
    limits: {
      ssid: 2,
      m0: 5,
      m1: 5,
      m2: 5,
      v0: 2,
      v1: 2,
      v2: 2,
      iso: 7,
      wps: 7,
      radius: 2,
      r0: 3,
      r1: 3,
      r2: 3,
      r3: 3,
      r4: 3,
      r5: 3,
      port: 3,
      ch0: 4,
      ch1: 4,
      ch2: 4,
    },
    nav: ['ssid'],
    changed(s, field) {
      if (/^[mv]\d$|^(iso|wps|radius|trust)$/.test(field)) s.tested = 0;
      if (field === 'tested') return 'Client test finished.';
    },
    checks: (s) => [
      [
        staffOk(s) && s.trust && s.v0 === 0,
        'Staff network',
        'Staff need individual sign-in through 802.1X, a working RADIUS server and clients that verify its certificate.',
        'Each person signs in as themselves, and laptops refuse a fake server.',
      ],
      [
        s.m1 === 4 && s.v1 === 1 && s.iso & 2,
        'Guest network',
        'Guests need encryption without a password, the guest VLAN and client isolation.',
        'Guests reach the internet and nothing else.',
      ],
      [
        s.m2 === 2 && s.v2 === 2,
        'Sensor network',
        'Use the strongest mode the sensors support and keep them on the device VLAN.',
        'Weak devices stay in their own segment.',
      ],
      [
        s.wps === 0,
        'WPS off',
        'Turn off WPS on all three networks. Its short PIN can be guessed.',
        'The short PIN can no longer be used to join.',
      ],
      [
        s.r1 === 3 && s.r4 === 3,
        'Rogue radios found',
        'Two radios do not belong. One copies a campus name. One is plugged into a library wall port without approval.',
        'You found the evil twin and the unapproved access point.',
      ],
      [
        [0, 2, 3, 5].every((i) => s['r' + i] === truth[i]),
        'Other radios labeled',
        'Match each BSSID with the approved list. A nearby business is a neighbor, not a threat.',
        'Your own radios and the neighbor are left alone.',
      ],
      [
        s.port === 3,
        'Unapproved access point unplugged',
        'Disable the wall port that feeds the unapproved access point. The survey shows which one.',
        'Shutting the port removes it from the campus network.',
      ],
      [
        clean(s),
        'Channel plan',
        'Channels 3 and 8 overlap their neighbors. Use 1, 6 and 11, one for each radio.',
        'The three radios no longer talk over each other.',
      ],
      [
        s.tested,
        'Clients tested',
        'Run the client test after your last network change.',
        'All three client types were checked.',
      ],
    ],
    view(s) {
      const i = s.ssid;
      return (
        win(
          'Wireless networks',
          order('Wireless standard WS-6', [
            'Staff sign in with their own campus account. No shared password.',
            'Guests get encrypted Wi-Fi without a password, on the guest VLAN. They cannot see each other.',
            'The temperature sensors support WPA2-Personal at best. They stay off the staff network.',
            'WPS is not allowed.',
          ]) +
            pick(s, 'ssid', networks, 'Wireless network') +
            fields(
              select(s, 'm' + i, modes, 'Security'),
              select(s, 'v' + i, vlans, 'VLAN'),
            ) +
            tools(
              check(s, 'iso', 1 << i, 'Client isolation'),
              check(s, 'wps', 1 << i, 'WPS button and PIN'),
            ) +
            (s['m' + i] === 5
              ? '<h4>802.1X sign-in</h4>' +
                fields(
                  select(s, 'radius', radius, 'RADIUS server', 'Choose'),
                ) +
                tools(
                  check(s, 'trust', 1, 'Clients must verify the server certificate'),
                )
              : '') +
            tools(btn('Test clients', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Client', 'What happens', 'Standard'],
                  clients(s).map(([a, b, ok]) => [a, b, verdict(ok)]),
                )
              : ''),
          networks[i],
        ) +
        win(
          'Radio survey',
          '<h4>Approved radios</h4>' +
            table(
              ['Access point', 'BSSIDs', 'Wall port'],
              [
                ['Library-1', '02:4d:56:10:01:a0 to a2', 'LIB-2/11'],
                ['Library-2', '02:4d:56:10:01:b0 to b2', 'LIB-2/12'],
                ['Library-3', '02:4d:56:10:01:c0 to c2', 'LIB-2/13'],
              ],
            ) +
            '<h4>Heard in the library</h4>' +
            table(
              ['Name', 'BSSID', 'Ch', 'Signal', 'Security', 'Wired side', 'Label'],
              survey.map(([name, id, ch, dbm, sec, wire], j) => [
                name,
                `<code>${id}</code>`,
                ch,
                dbm + ' dBm',
                sec,
                wire,
                select(s, 'r' + j, calls, `<span class="sr">Label for ${name} ${id}</span>`),
              ]),
              'dense',
            ) +
            fields(
              select(s, 'port', wall, 'Disable wall port', 'None'),
            ),
          'Library, floor 2',
        ) +
        win(
          'Channel plan, 2.4 GHz',
          fields(
            ...radios.map((name, j) => select(s, 'ch' + j, channels, name)),
          ) +
            `<div class="spectrum" aria-hidden="true">${radios
              .map(
                (name, j) =>
                  `<i class="r${j}" style="left:${((channels[s['ch' + j]] - 1) / 14) * 100}%"><b>${channels[s['ch' + j]]}</b></i>`,
              )
              .join('')}</div>` +
            coach('Each radio spreads over about four channels. Keep the shapes apart.'),
          clean(s) ? 'No overlap' : 'Overlap',
        )
      );
    },
    solution: [
      ['set', 'm0:5'],
      ['set', 'radius:1'],
      ['bit', 'trust:1'],
      ['set', 'm1:4'],
      ['set', 'v1:1'],
      ['bit', 'iso:2'],
      ['set', 'm2:2'],
      ['set', 'v2:2'],
      ['bit', 'wps:7'],
      ...truth.map((t, i) => ['set', `r${i}:${t}`]),
      ['set', 'port:3'],
      ['set', 'ch0:0'],
      ['set', 'ch1:2'],
      ['set', 'ch2:4'],
      ['set', 'tested:1'],
    ],
  };

  return [traffic, tls, zonesLab, wifi];
};
