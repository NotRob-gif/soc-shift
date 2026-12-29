// Detection labs: sign-in logs, email, scan triage, evidence and web logs.
export default (ui) => {
  const { btn, tools, note, coach, chip, verdict, pick, check, select, text } =
    ui;
  const { fields, table, facts, order, screen, win, esc } = ui;

  /* 8. Trace a password attack */
  const attacker = '203.0.113.58';
  const targets =
    'aking bdiaz cfinch dkim egrant fhale gross hlopez imoore jpatel kreed lsantos mtran nwood oyoung pzhang'.split(
      ' ',
    );
  const clock = (total) =>
    [8 + Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
      .map((n) => String(n).padStart(2, '0'))
      .join(':');
  const signins = [];
  {
    const add = (at, user, src, result, device) =>
      signins.push({ at, user, src, result, device });
    // Two passes over the same accounts, half an hour apart.
    targets.forEach((user, i) => add(365 + i * 40, user, attacker, 'fail', 'new'));
    targets.forEach((user, i) =>
      add(2165 + i * 40, user, attacker, user === 'dkim' ? 'success' : 'fail', 'new'),
    );
    add(3160, 'dkim', attacker, 'success', 'new');
    for (let i = 0; i < 7; i++)
      add(1450 + i * 16, 'tgreen', '10.14.3.22', 'fail', 'known');
    add(1591, 'tgreen', '10.14.3.22', 'success', 'known');
    for (let i = 0; i < 12; i++)
      add(i * 300 + 12, 'svc-scan', '10.14.0.9', 'fail', 'known');
    [
      'dkim 10.14.5.40 131',
      'aking 10.14.5.12 214',
      'lsantos 10.14.6.8 402',
      'mtran 10.14.6.31 655',
      'rvega 10.14.2.5 871',
      'fhale 10.14.5.77 1203',
      'jpatel 198.51.100.140 1390',
      'oyoung 10.14.6.90 1777',
      'cfinch 10.14.5.19 2040',
      'pzhang 10.14.6.44 2650',
      'bdiaz 10.14.5.23 2911',
      'kreed 10.14.6.12 3305',
    ].forEach((line) => {
      const [user, src, at] = line.split(' ');
      add(Number(at), user, src, 'success', 'known');
    });
    signins.sort((a, b) => a.at - b.at);
  }
  const firstHit = signins.findIndex(
    (e) => e.src === attacker && e.result === 'success',
  );
  function search(query) {
    const tests = [];
    for (const word of query.trim().toLowerCase().split(/\s+/).filter(Boolean)) {
      const negative = word[0] === '-';
      const [field, value] = word.replace(/^-/, '').split(':');
      const key = { source: 'src', ip: 'src', account: 'user' }[field] ?? field;
      if (value === undefined || !['user', 'src', 'result', 'device'].includes(key))
        return {
          error: `I can't read "${word}". Use user:, src:, result: or device:.`,
        };
      const want = value.replace(/^failed$|^failure$/, 'fail');
      tests.push((e) => {
        const hit = want.endsWith('*')
          ? e[key].startsWith(want.slice(0, -1))
          : e[key] === want;
        return hit !== negative;
      });
    }
    return { events: signins.filter((e) => tests.every((t) => t(e))) };
  }
  const groups = ['source address', 'account'];
  const measures = ['failed sign-ins', 'different accounts that failed'];
  const counts = [3, 5, 10, 20];
  const spans = [5, 15, 30];
  function alerts(s) {
    const key = s.group ? 'user' : 'src';
    const fails = signins.filter((e) => e.result === 'fail');
    const found = [];
    for (const who of new Set(fails.map((e) => e[key]))) {
      const list = fails.filter((e) => e[key] === who);
      const hit = list.find((e) => {
        const recent = list.filter(
          (x) => x.at <= e.at && x.at > e.at - spans[s.span] * 60,
        );
        const size = s.measure
          ? new Set(recent.map((x) => x.user)).size
          : recent.length;
        return size >= counts[s.count];
      });
      if (hit) found.push([who, clock(hit.at)]);
    }
    return found;
  }
  const techniques = [
    'Brute force on one account',
    'Password spraying',
    'Pass the hash',
    'Someone forgot a password',
  ];
  const signinsLab = {
    slug: 'signins',
    title: 'Trace a password attack',
    tool: 'Log search',
    time: '12 min',
    domain: 4,
    v7: '4.9 / 2.4 / 4.4',
    v8: '4.8 / 2.5 / 4.4',
    icon: [
      '.kkkkkkkkk..',
      '.kwwwwwwwk..',
      '.kwbbbbwwk..',
      '.kwwwwwwwk..',
      '.kwrrrrkkkk.',
      '.kwwwwkcccck',
      '.kwbbbkccwck',
      '.kwwwwkcccck',
      '.kwbbbwkkkk.',
      '.kwwwwwwwkk.',
      '.kkkkkkkkkkk',
      '..........kk',
    ],
    brief:
      'The help desk has a pile of failed sign-ins from this morning. Search the log, separate the attack from ordinary mistakes, contain the one account that was taken over and write an alert that catches this next time.',
    guide: [
      [
        'Search for result:fail and summarize by source. Compare failures with the number of different accounts.',
        (s) => s.bad !== '' || s.by === 1,
      ],
      [
        'Mark the source that tried many accounts. Then search src: with that address and result:success.',
        (s) => s.bad === attacker,
      ],
      [
        'Pin the first success and mark the account. The attacker is inside from that moment.',
        (s) => s.first === firstHit && s.who === 'dkim',
      ],
      [
        'Name the technique. Then end that account\u2019s sessions, reset the password and block the source.',
        (s) =>
          s.technique === 1 &&
          Boolean(s.revoke && s.reset && s.block && !s.freeze),
      ],
      [
        'Write an alert that counts different accounts per source, then test it on this log. It should fire once.',
        (s) => s.tested === 1 && alerts(s).map((a) => a[0]).join() === attacker,
      ],
    ],
    learn:
      'Password spraying tries a few common passwords on many accounts, so no single account locks. Count different accounts per source to see it. A success after many failures from the same place is the event that matters most.',
    job: 'Windows records failures as event 4625 and successes as 4624. In Splunk the key step is <code>stats dc(user) by src</code>. In Microsoft Sentinel it is <code>summarize dcount(UserPrincipalName) by IPAddress</code>.',
    start: {
      query: '',
      live: '',
      by: 0,
      bad: '',
      who: '',
      first: -1,
      technique: -1,
      revoke: 0,
      reset: 0,
      block: 0,
      freeze: 0,
      group: 1,
      measure: 0,
      count: 0,
      span: 0,
      tested: 0,
    },
    limits: {
      query: 120,
      live: 120,
      by: 2,
      bad: 40,
      who: 40,
      first: signins.length - 1,
      technique: 3,
      count: 3,
      span: 2,
    },
    nav: ['query', 'live', 'by'],
    changed(s, field) {
      if (['group', 'measure', 'count', 'span'].includes(field)) s.tested = 0;
      if (field === 'first') return 'Pinned as the first successful sign-in.';
      if (field === 'tested') return 'Alert tested on this morning\u2019s log.';
    },
    act(s, act, arg) {
      if (act === 'search') {
        s.live = s.query.trim();
        return search(s.live).error ? 'Search not understood.' : 'Search finished.';
      }
      if (act === 'filter') {
        const field = arg.split(':')[0];
        const rest = s.query
          .trim()
          .split(/\s+/)
          .filter((w) => w && !w.startsWith(field + ':'));
        s.query = s.live = arg.endsWith(':') ? rest.join(' ') : [...rest, arg].join(' ');
        return 'Search updated.';
      }
      if (act === 'mark') {
        if (!signins.some((e) => e.src === arg)) return false;
        s.bad = arg;
        return 'Source marked in the case file.';
      }
      if (act === 'who') {
        if (!signins.some((e) => e.user === arg)) return false;
        s.who = arg;
        return 'Account marked in the case file.';
      }
    },
    checks: (s) => {
      const fired = alerts(s).map((a) => a[0]);
      return [
        [
          s.bad === attacker,
          'Attack source',
          'Look for one source that failed against many different accounts. A person who forgot a password fails on one.',
          'One address touched sixteen accounts.',
        ],
        [
          s.technique === 1,
          'Technique',
          'Each account saw only one or two tries, spread over time. Think about why the attacker avoided more.',
          'Few tries per account keeps the attack under the lockout limit.',
        ],
        [
          s.who === 'dkim',
          'Account taken over',
          'Search for successful sign-ins from the attack source.',
          'Failures are noise until one of them works.',
        ],
        [
          s.first === firstHit,
          'Start of the intrusion',
          'Pin the earliest success from the attack source. A later one hides the first minutes.',
          'Everything after this moment needs a closer look.',
        ],
        [
          s.revoke && s.reset,
          'Account contained',
          'End the active sessions and reset the password. A new password alone leaves the open session running.',
          'The stolen password and the open session are both useless now.',
        ],
        [
          s.block && !s.freeze,
          'Proportionate response',
          'Block the source. Disabling all sixteen accounts would lock out fifteen people who are fine.',
          'The attack stops and everyone else keeps working.',
        ],
        [
          fired.length === 1 && fired[0] === attacker,
          'Useful alert',
          fired.length > 1
            ? 'The alert also fires on ordinary mistakes. Count different accounts per source instead of raw failures.'
            : 'The alert misses the attack. Group by source, count different accounts and use a reachable number.',
          'It catches the attack and ignores the forgotten password and the broken scanner.',
        ],
        [
          s.tested,
          'Alert tested',
          'Test the alert after your last change to it.',
          'Testing on old logs shows false alarms before they wake anyone.',
        ],
      ];
    },
    view(s) {
      const { events = [], error } = search(s.live);
      const cell = (field, value) =>
        btn(value, 'filter', `${field}:${value}`, 'link');
      const shown = events.slice(0, 18);
      const list = table(
        ['Time', 'Account', 'Source', 'Result', 'Device', ''],
        shown.map((e) => {
          const id = signins.indexOf(e);
          return {
            on: s.first === id,
            cells: [
              clock(e.at),
              cell('user', e.user),
              cell('src', e.src),
              chip(e.result, e.result === 'fail' ? 'bad' : 'good'),
              e.device,
              e.result === 'success'
                ? btn(
                    `Pin<span class="sr"> ${e.user} at ${clock(e.at)}</span>`,
                    'set',
                    'first:' + id,
                    'mini',
                  )
                : '',
            ],
          };
        }),
        'dense',
      );
      function summary() {
        const key = s.by === 1 ? 'src' : 'user',
          other = s.by === 1 ? 'user' : 'src';
        const rows = [...new Set(events.map((e) => e[key]))]
          .map((name) => {
            const mine = events.filter((e) => e[key] === name);
            return [
              name,
              mine.filter((e) => e.result === 'fail').length,
              mine.filter((e) => e.result === 'success').length,
              new Set(mine.map((e) => e[other])).size,
              clock(mine[0].at),
              clock(mine.at(-1).at),
            ];
          })
          .sort((a, b) => b[1] - a[1] || b[2] - a[2])
          .slice(0, 12);
        return table(
          [
            s.by === 1 ? 'Source' : 'Account',
            'Failed',
            'Worked',
            s.by === 1 ? 'Different accounts' : 'Different sources',
            'First',
            'Last',
            '',
          ],
          rows.map(([name, ...rest]) => ({
            on: name === s.bad || name === s.who,
            cells: [
              cell(key, name),
              ...rest,
              s.by === 1
                ? btn(`Mark<span class="sr"> ${name}</span>`, 'mark', name, 'mini')
                : btn(`Mark<span class="sr"> ${name}</span>`, 'who', name, 'mini'),
            ],
          })),
          'dense',
        );
      }
      const pinned = signins[s.first];
      const fired = alerts(s);
      return (
        win(
          'Sign-in log',
          `<form class="prompt light" data-form="search"><label><span class="sr">Search the sign-in log</span><input type="text" data-text="query" value="${esc(s.query)}" placeholder="result:fail src:10.14.*" autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="gold">Search</button></form>` +
            tools(
              ...['result:fail', 'result:success', 'device:new'].map((q) =>
                btn(q, 'filter', q, 'mini code'),
              ),
              s.live ? btn('Clear', 'filter', 'x:', 'mini') : '',
            ) +
            pick(s, 'by', ['Events', 'By source', 'By account'], 'Show') +
            (error
              ? `<p class="alarm">${esc(error)}</p>`
              : `<p class="note">${events.length} of ${signins.length} events${!s.by && events.length > shown.length ? `, first ${shown.length} shown` : ''}. Select a value to filter by it.</p>` +
                (events.length ? (s.by ? summary() : list) : '')),
          '14 Oct, 08:00 to 09:00',
        ) +
        win(
          'Case file',
          facts([
            ['Attack source', esc(s.bad) || 'Not marked'],
            ['Account taken over', esc(s.who) || 'Not marked'],
            [
              'First success',
              pinned ? `${pinned.user} at ${clock(pinned.at)}` : 'Not pinned',
            ],
          ]) +
            fields(select(s, 'technique', techniques, 'Technique', 'Choose')) +
            '<h4>Contain</h4>' +
            tools(
              check(s, 'revoke', 1, `End sessions for ${esc(s.who) || 'the account'}`),
              check(s, 'reset', 1, 'Reset its password'),
              check(s, 'block', 1, `Block ${esc(s.bad) || 'the source'}`),
              check(s, 'freeze', 1, 'Disable all 16 targeted accounts'),
            ),
          'SOC-208',
        ) +
        win(
          'New alert',
          fields(
            select(s, 'group', groups, 'Watch each'),
            select(s, 'measure', measures, 'Count'),
            select(s, 'count', counts.map((n) => n + ' or more'), 'Alert at'),
            select(s, 'span', spans.map((n) => n + ' minutes'), 'Within'),
          ) +
            tools(btn('Test on this log', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? fired.length
                ? table(
                    ['Would alert on', 'At', 'Verdict'],
                    fired.map(([who, at]) => [
                      who,
                      at,
                      verdict(who === attacker, 'Attack', 'False alarm'),
                    ]),
                  )
                : '<p class="alarm">Nothing fired. The attack was missed.</p>'
              : ''),
          'Detection rule',
        )
      );
    },
    solution: [
      ['filter', 'result:fail'],
      ['mark', attacker],
      ['who', 'dkim'],
      ['set', 'first:' + firstHit],
      ['set', 'technique:1'],
      ['bit', 'revoke:1'],
      ['bit', 'reset:1'],
      ['bit', 'block:1'],
      ['set', 'group:0'],
      ['set', 'measure:1'],
      ['set', 'count:1'],
      ['set', 'span:1'],
      ['set', 'tested:1'],
    ],
  };

  /* 10. Stop spoofed campus email */
  const campusIp = '198.51.100.10',
    newsIp = '192.0.2.40',
    newsSpf = 'spf.bluebonnetmail.example';
  const publicKey = 'v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCB';
  const inside = (ip, range) => {
    const [base, bits = '32'] = range.split('/');
    const num = (a) => a.split('.').reduce((n, part) => n * 256 + Number(part), 0);
    if (!/^(\d{1,3}\.){3}\d{1,3}$/.test(base) || !/^\d{1,2}$/.test(bits) || +bits > 32)
      return null;
    const size = 2 ** (32 - bits);
    return Math.floor(num(ip) / size) === Math.floor(num(base) / size);
  };
  function spf(record, ip) {
    const words = record.trim().split(/\s+/);
    if (words[0].toLowerCase() !== 'v=spf1')
      return { error: 'SPF has to start with v=spf1.' };
    let result = 'neutral',
      done = false,
      all = '';
    for (const word of words.slice(1)) {
      const m = word.toLowerCase().match(/^([+~?-]?)(all|ip4|include|mx|a)(?::(.+))?$/);
      if (!m || (m[2] === 'all' && m[3]) || (/ip4|include/.test(m[2]) && !m[3]))
        return { error: `SPF does not understand "${word}".` };
      let match = m[2] === 'all';
      if (m[2] === 'ip4') {
        match = inside(ip, m[3]);
        if (match === null) return { error: `"${word}" is not a valid address.` };
      }
      if (m[2] === 'mx' || m[2] === 'a') match = ip === campusIp;
      if (m[2] === 'include') {
        if (m[3] !== newsSpf) return { error: `No SPF record found at ${m[3]}.` };
        match = ip === newsIp;
      }
      if (m[2] === 'all') all = m[1] || '+';
      if (match && !done) {
        result = { '-': 'fail', '~': 'softfail', '?': 'neutral' }[m[1]] ?? 'pass';
        done = true;
      }
    }
    return { result, all };
  }
  function dmarc(record) {
    if (!record.trim()) return { missing: true };
    const tags = {};
    for (const part of record.split(';').map((p) => p.trim()).filter(Boolean)) {
      const [k, ...v] = part.split('=');
      const name = k.trim().toLowerCase();
      if (!v.length || !/^(v|p|sp|rua|ruf|adkim|aspf|pct|fo)$/.test(name))
        return { error: `DMARC does not understand "${part}".` };
      tags[name] = v.join('=').trim();
    }
    if (!/^v=dmarc1\b/i.test(record.trim()))
      return { error: 'DMARC has to start with v=DMARC1.' };
    if (!/^(none|quarantine|reject)$/i.test(tags.p ?? ''))
      return { error: 'DMARC needs p=none, p=quarantine or p=reject.' };
    return { p: tags.p.toLowerCase(), rua: tags.rua ?? '' };
  }
  const signed = (s) =>
    /^oct26\._domainkey(\.mvu\.example\.?)?$/i.test(s.sHost.trim()) &&
    s.sKey.replace(/\s/g, '') === publicKey.replace(/\s/g, '');
  // Subject, visible sender, sending server, DKIM signed, legitimate.
  const letters = [
    ['Class schedule', 'registrar@mvu.example', campusIp, true, true],
    ['Alumni newsletter', 'alumni@mvu.example', newsIp, false, true],
    ['Class schedule, sent on by a club list', 'registrar@mvu.example', '192.0.2.99', true, true],
    ['Confirm your bank details', 'payroll@mvu.example', '203.0.113.200', false, false],
  ];
  function deliver(s, [, , ip, dkim]) {
    const a = spf(s.sSpf, ip),
      policy = dmarc(s.sDmarc);
    const spfText = a.error ? 'error' : a.result;
    const dkimText = dkim ? (signed(s) ? 'pass' : 'no key found') : 'not signed';
    const pass = spfText === 'pass' || dkimText === 'pass';
    const place =
      pass || !policy.p || policy.p === 'none'
        ? 'Inbox'
        : policy.p === 'reject'
          ? 'Rejected'
          : 'Spam folder';
    return { spfText, dkimText, pass, place };
  }
  const answers = [
    'Tighten our own DMARC policy again',
    'Filter and report the lookalike domain, and teach staff to check it',
    'Remove our SPF record',
  ];
  const mail = {
    slug: 'mail',
    title: 'Stop spoofed campus email',
    tool: 'DNS zone editor',
    time: '12 min',
    domain: 4,
    v7: '4.5 / 2.2',
    v8: '4.1 / 2.3',
    icon: [
      '............',
      'kkkkkkkkkkkk',
      'kwkwwwwwwkwk',
      'kwwkwwwwkwwk',
      'kwwwkwwkwwwk',
      'kwwwwkkwwwwk',
      'kwwkwwwwkwwk',
      'kwkwwwwwwkwk',
      'kkkkkkkkkggk',
      '........gwwg',
      '........gwwg',
      '.........gg.',
    ],
    brief:
      'Staff keep getting fake payroll emails that look like they come from mvu.example. Publish SPF, DKIM and DMARC records so receivers can tell real campus mail from forgeries, without losing the alumni newsletter.',
    guide: [
      [
        'Write the SPF record. List the campus server and the newsletter service, then end with -all or ~all.',
        (s) => {
          const r = (ip) => spf(s.sSpf, ip).result;
          return r(campusIp) === 'pass' && r(newsIp) === 'pass' && /fail/.test(r('203.0.113.200'));
        },
      ],
      [
        'Publish the DKIM key. The host is the selector, a dot, then _domainkey.',
        (s) => signed(s),
      ],
      [
        'Start DMARC with p=none and a report address, save, and test. Check that real mail passes.',
        (s) => Boolean(dmarc(s.sDmarc).rua),
      ],
      [
        'When real mail passes, change the policy to quarantine or reject. Save and test again.',
        (s) => /quarantine|reject/.test(dmarc(s.sDmarc).p ?? '') && s.tested === 1,
      ],
      ['Decide what to do about the lookalike domain.', (s) => s.look === 1],
    ],
    learn:
      'SPF lists the servers that may send for a domain. DKIM signs the message, so it survives forwarding. DMARC ties both to the From address people see and tells receivers what to do when neither one matches. None of them stop a lookalike domain.',
    job: 'Look up any domain with <code>dig TXT _dmarc.example.com</code>. In a mailbox, open the original message and find the Authentication-Results header. Teams start at p=none, read the reports, then tighten the policy.',
    start: {
      spf: 'v=spf1 ip4:198.51.100.10 +all',
      host: '',
      key: '',
      dmarc: '',
      sSpf: 'v=spf1 ip4:198.51.100.10 +all',
      sHost: '',
      sKey: '',
      sDmarc: '',
      look: -1,
      tested: 0,
    },
    limits: {
      spf: 160,
      host: 60,
      key: 160,
      dmarc: 160,
      sSpf: 160,
      sHost: 60,
      sKey: 160,
      sDmarc: 160,
      look: 2,
    },
    nav: [],
    changed(s, field) {
      if (field === 'tested') return 'Test messages delivered.';
    },
    act(s, act) {
      if (act === 'copy') {
        s.key = publicKey;
        return 'Key copied into the DKIM value.';
      }
      if (act === 'save') {
        const bad = spf(s.spf, campusIp).error || dmarc(s.dmarc).error;
        if (bad) return 'Not saved. ' + bad;
        s.sSpf = s.spf;
        s.sHost = s.host;
        s.sKey = s.key;
        s.sDmarc = s.dmarc;
        s.tested = 0;
        return 'Zone saved. Send the test messages again.';
      }
    },
    checks: (s) => {
      const home = spf(s.sSpf, campusIp),
        news = spf(s.sSpf, newsIp),
        rule = dmarc(s.sDmarc);
      const sent = letters.map((letter) => deliver(s, letter));
      return [
        [
          home.result === 'pass' && news.result === 'pass',
          'SPF covers every real sender',
          'Both the campus server and the newsletter service need to pass. Use ip4: for the address and include: for the service.',
          'Every approved sender is on the list.',
        ],
        [
          /[-~]/.test(home.all ?? ''),
          'SPF is closed',
          'The record ends with +all, which approves the whole internet. End it with -all or ~all.',
          'Servers that are not listed no longer pass.',
        ],
        [
          signed(s),
          'DKIM key published',
          'Use the host oct26._domainkey and the full key from the mail server.',
          'Receivers can verify the signature, even on forwarded mail.',
        ],
        [
          /quarantine|reject/.test(rule.p ?? ''),
          'DMARC enforced',
          'p=none only watches. Move to p=quarantine or p=reject once real mail passes.',
          'Receivers now act on forged mail.',
        ],
        [
          /^mailto:[^@\s]+@mvu\.example$/i.test(rule.rua ?? ''),
          'DMARC reports',
          'Add rua=mailto: with the campus report address, dmarc@mvu.example.',
          'Reports show who sends as your domain.',
        ],
        [
          sent.slice(0, 3).every((m) => m.pass && m.place === 'Inbox') &&
            sent[3].place !== 'Inbox',
          'Right mail delivered',
          'All three real messages should reach the inbox, and the forged one should not.',
          'Real mail arrives and the forgery does not.',
        ],
        [
          s.look === 1,
          'Lookalike domain',
          'That sender owns mvu-pay.example, so it passes its own checks. Your DNS records have no say over it.',
          'Filters and trained people cover what DNS cannot.',
        ],
        [
          s.tested,
          'Records tested',
          'Send the test messages after you last saved the zone.',
          'You saw the result from the receiver\u2019s side.',
        ],
      ];
    },
    view(s) {
      const dirty =
        s.spf !== s.sSpf || s.host !== s.sHost || s.key !== s.sKey || s.dmarc !== s.sDmarc;
      return (
        win(
          'DNS zone: mvu.example',
          order('Email request EM-19', [
            `The campus mail server sends from ${campusIp}.`,
            `The alumni newsletter is sent by a service. Its SPF record is at ${newsSpf}.`,
            'Forged mail goes to spam or is rejected. Reports go to dmarc@mvu.example.',
          ]) +
            '<h4>SPF</h4>' +
            fields(text(s, 'spf', 'TXT record for mvu.example', 'v=spf1 ...', 'wide code')) +
            coach('Example of the format: <code>v=spf1 ip4:203.0.113.5 include:spf.service.example -all</code>') +
            '<h4>DKIM</h4>' +
            facts([
              ['Selector on the mail server', 'oct26'],
              ['Public key', `<code class="wrap">${publicKey}</code>`],
            ]) +
            fields(
              text(s, 'host', 'TXT host', 'selector._domainkey', 'code'),
              text(s, 'key', 'Value', 'v=DKIM1; ...', 'wide code'),
            ) +
            tools(btn('Copy key into value', 'copy', '', 'mini')) +
            '<h4>DMARC</h4>' +
            fields(text(s, 'dmarc', 'TXT record for _dmarc.mvu.example', 'v=DMARC1; p=...', 'wide code')) +
            coach('Example of the format: <code>v=DMARC1; p=none; rua=mailto:reports@example.com</code>') +
            tools(
              btn('Save zone', 'save', '', 'gold'),
              dirty ? chip('Unsaved changes') : '',
            ),
          'Records',
        ) +
        win(
          'Test messages',
          tools(btn('Send test messages', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Message', 'From', 'Server', 'SPF', 'DKIM', 'DMARC', 'Lands in'],
                  letters.map((letter) => {
                    const r = deliver(s, letter);
                    const good = letter[4] ? r.place === 'Inbox' && r.pass : r.place !== 'Inbox';
                    return [
                      letter[0],
                      letter[1],
                      letter[2],
                      r.spfText,
                      r.dkimText,
                      r.pass ? 'pass' : 'fail',
                      `${r.place} ${verdict(good, 'Right', 'Wrong')}`,
                    ];
                  }),
                  'dense',
                )
              : note('Three real messages and one forgery, checked against the saved zone.')) +
            '<h4>One more report</h4>' +
            `<p>This one came from payroll@mvu-pay.example. SPF, DKIM and DMARC all pass for mvu-pay.example.</p>` +
            fields(select(s, 'look', answers, 'What helps against it?', 'Choose')),
          'Receiving server',
        )
      );
    },
    solution: [
      ['text', 'spf', `v=spf1 ip4:${campusIp} include:${newsSpf} -all`],
      ['text', 'host', 'oct26._domainkey'],
      ['copy'],
      ['text', 'dmarc', 'v=DMARC1; p=quarantine; rua=mailto:dmarc@mvu.example'],
      ['save'],
      ['set', 'tested:1'],
      ['set', 'look:1'],
    ],
  };

  /* 11. Triage a vulnerability scan */
  const plans = [
    'Not decided',
    'Patch tonight',
    'Next monthly window',
    'Exception',
    'False positive',
  ];
  const findings = [
    {
      asset: 'pay-web01',
      about: 'Payment portal',
      title: 'Web framework runs attacker code',
      score: 8.1,
      vector: 'Network, no login needed',
      where: 'Internet',
      proof:
        'Version confirmed on the server. The vendor reports attacks in the wild. A patch is ready.',
      want: 1,
    },
    {
      asset: 'train-vm7',
      about: 'Training image',
      title: 'Database service takeover',
      score: 9.8,
      vector: 'Network, no login needed',
      where: 'Powered off',
      proof:
        'The image has been off since June and has no network adapter. It is rebuilt before each class.',
      want: 2,
    },
    {
      asset: 'files-02',
      about: 'File server',
      title: 'Old SSH version',
      score: 7.5,
      vector: 'Network, no login needed',
      where: 'Campus network',
      proof:
        'The scanner read only the version banner. The package history shows that the vendor added the fix to this version on 2 Sep.',
      want: 4,
    },
    {
      asset: 'scope-14',
      about: 'Microscope controller',
      title: 'Unsupported operating system',
      score: 8.8,
      vector: 'Network, no login needed',
      where: 'Campus network',
      proof:
        'The vendor will not allow changes before its visit on 31 Jan 2027. The controller only sends images to one server.',
      want: 3,
    },
    {
      asset: 'vpn-01',
      about: 'VPN gateway',
      title: 'Sign-in bypass',
      score: 9.1,
      vector: 'Network, no login needed',
      where: 'Internet',
      proof:
        'Working exploit code is public. The vendor released a fix yesterday. The restart takes ten minutes.',
      want: 1,
    },
    {
      asset: '42 laptops',
      about: 'Staff laptops',
      title: 'Browser memory flaw',
      score: 6.5,
      vector: 'Network, user has to open a page',
      where: 'Behind the firewall',
      proof:
        'No known attacks. Browsers update themselves within a week, and the monthly window catches the rest.',
      want: 2,
    },
  ];
  const shields = [
    'Isolate it and allow only the image server',
    'Ask staff to be careful with it',
    'Raise its scan score',
  ];
  const ends = ['31 Jan 2027, after the vendor visit', 'No end date'];
  const approvers = ['The science dean, who owns the system', 'You, the analyst'];
  const tonight = (s) =>
    findings.map((_, i) => i).filter((i) => s['t' + i] === 1);
  const vulns = {
    slug: 'vulns',
    title: 'Triage a vulnerability scan',
    tool: 'Vulnerability manager',
    time: '10 min',
    domain: 4,
    v7: '4.3 / 5.2',
    v8: '4.3 / 2.1',
    icon: [
      '.....kk.....',
      '..kkkggkkk..',
      '.kgggggkkkk.',
      '.kggggkbbbk.',
      '.kggggkbbbk.',
      '.kggwwkbbbk.',
      '.kgwggkwbbk.',
      '..kggwkbwk..',
      '..kgggwwbk..',
      '...kggkbk...',
      '....kgkk....',
      '.....kk.....',
    ],
    brief:
      'The scanner sent six findings. Tonight\u2019s change window has room for two patches. Investigate each finding, decide what happens to it, then prove the fixes worked.',
    guide: [
      [
        'Open each finding and investigate it. The score is a starting point, not the answer.',
        (s) => s.seen === 63,
      ],
      [
        'Give tonight\u2019s two slots to flaws that attackers can reach and are using now. The powered-off image and the laptops can wait for the monthly window.',
        (s) => tonight(s).join() === '0,4' && s.t1 === 2 && s.t5 === 2,
      ],
      [
        'Mark the finding that is already fixed as a false positive. You need the evidence first.',
        (s) => s.t2 === 4 && Boolean(s.seen & 4),
      ],
      [
        'The microscope cannot be patched yet. Record an exception with a safeguard, an end date and the right approver.',
        (s) => s.t3 === 3 && s.shield === 0 && s.until === 0 && s.owner === 0,
      ],
      [
        'Run the change window, then scan again with credentials.',
        (s) => s.done === 17 && s.scan === 2,
      ],
    ],
    learn:
      'CVSS measures how bad a flaw could be. Risk also depends on whether attackers can reach it, whether they are using it and what the system does. Close a finding only when a new scan or other evidence shows it is fixed.',
    job: 'CISA keeps a public list of known exploited vulnerabilities that many teams patch first. Credentialed scans in Nessus or OpenVAS read installed packages, which cuts false positives.',
    start: {
      sel: 0,
      seen: 0,
      t0: 0,
      t1: 0,
      t2: 0,
      t3: 0,
      t4: 0,
      t5: 0,
      shield: -1,
      until: -1,
      owner: -1,
      done: 0,
      login: 0,
      scan: 0,
    },
    limits: {
      sel: 5,
      seen: 63,
      t0: 4,
      t1: 4,
      t2: 4,
      t3: 4,
      t4: 4,
      t5: 4,
      shield: 2,
      done: 63,
      scan: 2,
    },
    nav: ['sel', 'login'],
    act(s, act, arg) {
      if (act === 'look') {
        s.seen |= 1 << s.sel;
        return 'Evidence added to the finding.';
      }
      if (act === 'window') {
        const list = tonight(s);
        if (!list.length) return 'Choose what to patch tonight first.';
        if (list.length > 2)
          return `That is ${list.length} patches. Tonight has room for two.`;
        s.done = list.reduce((sum, i) => sum | (1 << i), 0);
        s.scan = 0;
        return 'Change window finished. Scan again to confirm.';
      }
      if (act === 'rescan') {
        s.scan = s.login ? 2 : 1;
        return 'Scan finished.';
      }
    },
    checks: (s) => [
      [
        s.t0 === 1 && s.t4 === 1 && tonight(s).length === 2,
        'Tonight\u2019s two slots',
        'Pick the two flaws that are reachable from the internet and have working attacks.',
        'You closed the doors attackers are trying right now.',
      ],
      [
        s.t1 === 2,
        'Highest score, low urgency',
        'A 9.8 on a machine that is off and unplugged can wait for the next window.',
        'Exposure changed the priority, not the score.',
      ],
      [
        s.t2 === 4 && s.seen & 4,
        'False positive with evidence',
        'Investigate the SSH finding. The version number looks old, but the package history tells another story.',
        'You closed it with proof, so it will hold up in a review.',
      ],
      [
        s.t3 === 3 && s.shield === 0,
        'Compensating control',
        'The microscope cannot be patched, so shrink what can reach it.',
        'Isolation lowers the risk while the flaw remains.',
      ],
      [
        s.t3 === 3 && s.until === 0 && s.owner === 0,
        'Exception on record',
        'An exception needs an end date, and the system owner has to accept the risk.',
        'The right person accepted the risk, and it comes back for review.',
      ],
      [
        s.t5 === 2,
        'Laptops',
        'No known attacks, and most browsers update on their own. The monthly window is enough.',
        'Routine work stays routine.',
      ],
      [
        s.done === 17,
        'Change window run',
        'Run tonight\u2019s window after your plan is right.',
        'Both patches are in.',
      ],
      [
        s.done && s.scan === 2,
        'Fixes confirmed',
        'Scan again after the window, with credentials turned on.',
        'The scanner signed in and read the installed versions.',
      ],
    ],
    view(s) {
      const f = findings[s.sel],
        known = s.seen & (1 << s.sel);
      const state = (i) => {
        if (!s.scan) return s.done & (1 << i) ? 'Patched, not confirmed' : plans[s['t' + i]];
        if (s.done & (1 << i)) return 'Fixed';
        if (i === 2 && s.scan === 2) return 'Not found';
        return 'Still present';
      };
      return (
        win(
          'Findings',
          table(
            ['System', 'Finding', 'CVSS', 'Reachable from', 'Plan'],
            findings.map((x, i) => ({
              on: s.sel === i,
              cells: [
                btn(x.asset, 'set', 'sel:' + i, s.sel === i ? 'selected' : ''),
                x.title,
                chip(x.score.toFixed(1), x.score >= 9 ? 'bad' : ''),
                x.where,
                plans[s['t' + i]],
              ],
            })),
          ) +
            `<div class="sheet"><h4>${f.asset}: ${f.title}</h4>` +
            facts([
              ['System', f.about],
              ['Attack path', f.vector],
              ['Reachable from', f.where],
              ['Evidence', known ? f.proof : 'Not investigated yet'],
            ]) +
            tools(known ? '' : btn('Investigate', 'look')) +
            fields(select(s, 't' + s.sel, plans, 'Plan for this finding')) +
            (s['t' + s.sel] === 3
              ? '<h4>Exception record</h4>' +
                fields(
                  select(s, 'shield', shields, 'Safeguard until it is fixed', 'Choose'),
                  select(s, 'until', ends, 'Ends', 'Choose'),
                  select(s, 'owner', approvers, 'Risk accepted by', 'Choose'),
                )
              : '') +
            '</div>',
          'Scan of 13 Oct',
        ) +
        win(
          'Change window and rescan',
          facts([
            [
              'Tonight',
              tonight(s)
                .map((i) => findings[i].asset)
                .join(', ') || 'Nothing planned',
            ],
            ['Room for', '2 patches'],
          ]) +
            tools(
              btn('Run tonight\u2019s window', 'window', '', 'gold'),
              check(s, 'login', 1, 'Scan with credentials'),
              btn('Scan again', 'rescan'),
            ) +
            (s.scan
              ? table(
                  ['System', 'Result'],
                  findings.map((x, i) => [x.asset, state(i)]),
                )
              : ''),
          'Wednesday 22:00',
        )
      );
    },
    solution: [
      ...[0, 1, 2, 3, 4, 5].flatMap((i) => [
        ['set', 'sel:' + i],
        ['look'],
        ['set', `t${i}:${[1, 2, 4, 3, 1, 2][i]}`],
      ]),
      ['set', 'shield:0'],
      ['set', 'until:0'],
      ['set', 'owner:0'],
      ['window'],
      ['bit', 'login:1'],
      ['rescan'],
    ],
  };

  /* 12. Contain and preserve an infected PC */
  // Name, process ID, depth, detail, network.
  const processes = [
    ['explorer.exe', 1420, 0, 'Windows desktop, signed by Microsoft', ''],
    ['chrome.exe', 1988, 1, 'Browser, signed by Google', '14 connections'],
    ['outlook.exe', 2210, 1, 'Mail, signed by Microsoft', 'mail.mvu.example'],
    ['winword.exe', 3084, 2, 'Opened Invoice_Oct.docm from an email', ''],
    ['powershell.exe', 3350, 3, 'Hidden window, encoded command', 'One download'],
    [
      'updsvc.exe',
      3412,
      4,
      'C:\\Users\\Public\\updsvc.exe, not signed',
      '203.0.113.91 every 60 seconds',
    ],
    ['backup-agent.exe', 1204, 0, 'Campus backup, signed', 'backup.mvu.example'],
  ];
  const moves = {
    isolate: 'Isolated from the network. The response console still has access.',
    memory: 'Memory saved to case storage.',
    power: 'Powered off.',
    copy: 'Files copied while the drive was mounted.',
    image: 'Full disk image taken through a write blocker.',
    hash: 'SHA-256 compared.',
    wipe: 'Drive wiped and Windows reinstalled.',
    creds: 'Password reset and sessions ended for the user.',
  };
  const digest = {
    source: '9c41e7a2 5b08d3f6 71aa2c94 e01b6d57',
    copy: '2f6603bd c81e94a7 0d52f7e8 6ab91c30',
  };
  const seals = ['Evidence locker, signed in', 'Help desk shelf', 'Back to the user'];
  const at = (s, move) => s.log.indexOf(move);
  const did = (s, move) => at(s, move) >= 0;
  const before = (s, a, b) => did(s, a) && (!did(s, b) || at(s, a) < at(s, b));
  const evidence = {
    slug: 'evidence',
    title: 'Contain and preserve an infected PC',
    tool: 'Endpoint response',
    time: '10 min',
    domain: 4,
    v7: '4.8 / 4.9 / 2.4',
    v8: '4.7 / 4.8 / 2.5',
    icon: [
      '..kkkkkkkk..',
      '..kssssssk..',
      '.kkkkkkkkkk.',
      '.kyyyyyyyyk.',
      '.kyywwwwyyk.',
      '.kyywkkwyyk.',
      '.kyywwwwyyk.',
      '.kyyyyyyyyk.',
      '.kyrrrrrryk.',
      '.kyyyyyyyyk.',
      '.kkkkkkkkkk.',
      '............',
    ],
    brief:
      'A finance PC is calling an unknown server every minute, and the case may go to court. Find what is running, stop it from spreading and collect evidence in an order that does not destroy it.',
    guide: [
      [
        'Read the process tree. Follow the unsigned program back up to the file that started it all.',
        (s) => s.bad === 5 && s.entry === 3,
      ],
      [
        'Isolate the PC first. Leave it running, because memory disappears when the power goes off.',
        (s) => s.log[0] === 'isolate',
      ],
      [
        'Save memory, then power off.',
        (s) => before(s, 'memory', 'power'),
      ],
      [
        'Image the drive through a write blocker and compare the hashes.',
        (s) => did(s, 'image') && at(s, 'hash') > at(s, 'image'),
      ],
      [
        'Fill in the custody record. Copy the seal number from the bag.',
        (s) =>
          s.name.trim().length > 1 &&
          s.seal.trim().toUpperCase() === 'MV-7741' &&
          s.place === 0,
      ],
      [
        'Only now rebuild the PC and secure the user\u2019s account.',
        (s) => before(s, 'image', 'wipe') && did(s, 'wipe') && did(s, 'creds'),
      ],
    ],
    learn:
      'Collect the most volatile evidence first: memory, then disk. A write blocker keeps the original unchanged, and matching hashes prove the copy is exact. Chain of custody records who had the evidence and when.',
    job: 'Endpoint tools such as Defender and CrowdStrike can isolate a computer and keep their own connection. Responders use tools such as FTK Imager for disk images and check them with <code>sha256sum</code> or <code>Get-FileHash</code>.',
    start: {
      bad: -1,
      entry: -1,
      log: [],
      name: '',
      seal: '',
      place: -1,
    },
    limits: {
      bad: 6,
      entry: 6,
      log: /^(isolate|memory|power|copy|image|hash|wipe|creds)$/,
      name: 40,
      seal: 20,
      place: 2,
    },
    nav: [],
    act(s, act, arg) {
      if (act !== 'do' || !Object.hasOwn(moves, arg)) return false;
      if (arg !== 'hash' && did(s, arg)) return 'Already done.';
      if (arg === 'memory' && (did(s, 'power') || did(s, 'wipe')))
        return 'Too late. Memory was lost when the PC shut down. Undo to try another order.';
      if (arg === 'image' && !did(s, 'power'))
        return 'Power off first. The drive comes out before it goes into the write blocker.';
      if ((arg === 'image' || arg === 'copy') && did(s, 'wipe'))
        return 'Too late. The drive was already wiped. Undo to try another order.';
      if (arg === 'copy' && did(s, 'power')) return 'The PC is off. Use the write blocker.';
      if (arg === 'hash' && !did(s, 'image') && !did(s, 'copy'))
        return 'There is no copy to compare yet.';
      if (arg === 'hash') s.log = s.log.filter((m) => m !== 'hash');
      s.log.push(arg);
      return moves[arg];
    },
    checks: (s) => [
      [
        s.bad === 5,
        'Malicious process',
        'Look for an unsigned program in an odd folder with steady outside connections.',
        'The regular 60-second contact is typical beaconing.',
      ],
      [
        s.entry === 3,
        'How it started',
        'Walk up the tree from the malicious program. A document opened from email started the chain.',
        'You can now search for the same attachment in other mailboxes.',
      ],
      [
        s.log[0] === 'isolate',
        'Isolated first',
        'Cut the network connection before anything else, so the malware cannot spread or receive orders.',
        'The PC stayed on, so memory survived.',
      ],
      [
        before(s, 'memory', 'power') && did(s, 'power'),
        'Memory before power off',
        'Save memory while the PC is running, then power off. Undo if you already shut it down.',
        'Running code, keys and connections were captured.',
      ],
      [
        did(s, 'image') && !did(s, 'copy'),
        'Forensic disk image',
        'Copying files from a running system changes them. Use a full image through a write blocker.',
        'The original drive was not altered.',
      ],
      [
        did(s, 'image') && at(s, 'hash') > at(s, 'image'),
        'Image verified',
        'Compare the SHA-256 values after you take the image.',
        'Matching hashes show the image is an exact copy.',
      ],
      [
        s.name.trim().length > 1 &&
          s.seal.trim().toUpperCase() === 'MV-7741' &&
          s.place === 0,
        'Chain of custody',
        'Record who collected the drive, the seal number printed on the bag and secure storage.',
        'Anyone can trace who held the evidence.',
      ],
      [
        did(s, 'wipe') && before(s, 'image', 'wipe') && did(s, 'image') && did(s, 'creds'),
        'Clean recovery',
        'Rebuild the PC after the evidence is safe, and reset the user\u2019s credentials.',
        'The user gets a clean PC, and stolen credentials stop working.',
      ],
    ],
    view(s) {
      const names = processes.map(([name, id]) => `${name} (${id})`);
      const gone = did(s, 'power');
      const hashed = did(s, 'hash');
      const clean = did(s, 'image');
      return (
        win(
          'FIN-PC-12',
          table(
            ['Process', 'Details', 'Network'],
            processes.map(([name, id, depth, about, net], i) => ({
              on: s.bad === i || s.entry === i,
              cells: [
                `<span class="branch" style="--d:${depth}">${name} <small>${id}</small></span>`,
                about,
                net || 'None',
              ],
            })),
            'dense',
          ) +
            fields(
              select(s, 'bad', names, 'Malicious process', 'Choose'),
              select(s, 'entry', names, 'Program that opened the infected file', 'Choose'),
            ),
          gone ? 'Powered off' : did(s, 'isolate') ? 'Isolated' : 'Online',
        ) +
        win(
          'Response actions',
          tools(
            btn('Isolate from network', 'do', 'isolate'),
            btn('Save memory', 'do', 'memory'),
            btn('Power off', 'do', 'power'),
            btn('Copy files from the running PC', 'do', 'copy'),
            btn('Image drive with write blocker', 'do', 'image'),
            btn('Compare hashes', 'do', 'hash'),
            btn('Wipe and reinstall', 'do', 'wipe'),
            btn('Reset user credentials', 'do', 'creds'),
          ) +
            '<h4>Action log</h4>' +
            (s.log.length
              ? `<ol class="steps">${s.log.map((m) => `<li>${moves[m]}</li>`).join('')}</ol>`
              : note('Nothing yet. Order matters, and Undo takes back the last action.')) +
            (hashed
              ? screen(
                  `SHA-256\n  Original drive  ${digest.source}\n  Your copy       ${clean ? digest.source : digest.copy}\n  ${clean ? 'The values match.' : 'The values do not match. The files changed while you copied them.'}`,
                )
              : ''),
          'Case MV-219',
        ) +
        win(
          'Chain of custody',
          `<div class="bag"><b>Evidence bag</b><span>Seal MV-7741</span><span>SSD, 512 GB, from FIN-PC-12</span></div>` +
            fields(
              text(s, 'name', 'Collected by', 'your analyst name'),
              text(s, 'seal', 'Seal number', 'from the bag'),
              select(s, 'place', seals, 'Released to', 'Choose'),
            ),
          'Form EV-1',
        )
      );
    },
    solution: [
      ['set', 'bad:5'],
      ['set', 'entry:3'],
      ['do', 'isolate'],
      ['do', 'memory'],
      ['do', 'power'],
      ['do', 'image'],
      ['do', 'hash'],
      ['text', 'name', 'M. Shah'],
      ['text', 'seal', 'mv-7741'],
      ['set', 'place:0'],
      ['do', 'wipe'],
      ['do', 'creds'],
    ],
  };

  /* 14. Read a web server log */
  // Time, source, request, status, bytes, kind, rule.
  const visits = [
    ['10:02:11', '10.14.8.20', '/catalog?q=dune', 200, 5120, 1],
    ['10:04:37', '198.51.100.77', '/catalog?q=%27%20OR%201%3D1--', 500, 312, 2],
    [
      '10:05:02',
      '198.51.100.77',
      '/catalog?q=%27%20UNION%20SELECT%20name%2Cemail%20FROM%20patrons--',
      200,
      48213,
      2,
    ],
    ['10:06:48', '10.14.8.31', '/catalog?q=O%27Brien', 200, 4980, 1],
    ['10:09:15', '203.0.113.9', '/files?name=..%2F..%2F..%2Fetc%2Fpasswd', 403, 199, 3],
    ['10:09:21', '203.0.113.9', '/files?name=%252e%252e%252fconfig.bak', 404, 187, 3],
    [
      '10:12:40',
      '192.0.2.61',
      '/review?text=%3Cscript%3Esend(document.cookie)%3C%2Fscript%3E',
      200,
      2210,
      4,
    ],
    ['10:15:06', '10.14.9.2', '/files?name=library-hours.pdf', 200, 88122, 1],
  ];
  const kinds = [
    'Not reviewed',
    'Normal visit',
    'SQL injection',
    'Directory traversal',
    'Cross-site scripting',
  ];
  const decode = (raw) =>
    raw.replace(/%([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
  const stages = ['Off', 'Log only', 'Block'];
  const repairs = [
    'Use parameterized queries in the catalog search',
    'Rename the patrons table',
    'Hide the 500 error page',
    'Ask visitors not to use quotation marks',
  ];
  // What the firewall does with each logged request.
  function screenVisit(s, i) {
    const kind = visits[i][5];
    let mode = 0;
    if (kind === 2) mode = s.w0;
    if (kind === 3) mode = i === 5 && !s.deep ? 0 : s.w1;
    if (kind === 4) mode = s.w2;
    if (i === 3 && !s.tuned) mode = s.w0;
    return mode;
  }
  const weblog = {
    slug: 'weblog',
    title: 'Read a web server log',
    tool: 'Web log and firewall',
    time: '10 min',
    domain: 2,
    v7: '2.4 / 2.3 / 4.9',
    v8: '2.5 / 2.4 / 4.8',
    icon: [
      'kkkkkkkkkkkk',
      'krkykgkkkkkk',
      'kkkkkkkkkkkk',
      'kwwwwwwwwwwk',
      'kwbbbwwbbwwk',
      'kwwwwwwwwwwk',
      'kwrrrrrrrwwk',
      'kwwwwwwwwwwk',
      'kwbbwwbbbbwk',
      'kwwwwwwwwwwk',
      'kwwwwwwwwwwk',
      'kkkkkkkkkkkk',
    ],
    brief:
      'Someone has been poking at the library website. Decode the requests, find the attack that worked and set up the web application firewall so it stops attacks without blocking a student who searches for O\u2019Brien.',
    guide: [
      [
        'Open each request and decode it. Attackers use percent codes to hide characters. One request is encoded twice.',
        (s) => s.d1 > 0 && s.d5 > 1,
      ],
      [
        'Label all eight. Quotes with SQL words, ../ paths and script tags are the clues.',
        (s) => visits.every((v, i) => s['c' + i] === v[5]),
      ],
      [
        'Find the attack that worked. Compare the status and the size with a normal search.',
        (s) => s.hit === 2,
      ],
      [
        'Set the rules to log first, replay, and fix the false alarm. Then switch to block.',
        (s) => s.w0 === 2 && s.w1 === 2 && s.w2 === 2 && Boolean(s.tuned && s.deep),
      ],
      [
        'Choose the code fix that removes the flaw, then replay the log.',
        (s) => s.fix === 0 && s.tested === 1,
      ],
    ],
    learn:
      'SQL injection mixes quotes with database words. Traversal climbs folders with ../ and scripting attacks carry script tags. A 200 status with an unusually large reply suggests data left. A web application firewall buys time, but the code still needs the fix.',
    job: 'ModSecurity with the OWASP Core Rule Set, Cloudflare and AWS WAF all offer log and block modes. CyberChef decodes URLs quickly. Prepared statements exist in every major language.',
    start: {
      sel: 0,
      ...Object.fromEntries(visits.map((_, i) => ['d' + i, 0])),
      ...Object.fromEntries(visits.map((_, i) => ['c' + i, 0])),
      hit: -1,
      w0: 0,
      w1: 0,
      w2: 0,
      tuned: 0,
      deep: 0,
      fix: -1,
      tested: 0,
    },
    limits: {
      sel: 7,
      ...Object.fromEntries(visits.map((_, i) => ['d' + i, 2])),
      ...Object.fromEntries(visits.map((_, i) => ['c' + i, 4])),
      hit: 7,
      w0: 2,
      w1: 2,
      w2: 2,
      fix: 3,
    },
    nav: ['sel', ...visits.map((_, i) => 'd' + i)],
    changed(s, field) {
      if (/^w\d$|^(tuned|deep)$/.test(field)) s.tested = 0;
      if (field === 'hit') return 'Marked as the attack that worked.';
      if (field === 'tested') return 'Log replayed.';
    },
    checks: (s) => [
      [
        visits.every((v, i) => s['c' + i] === v[5]),
        'Requests labeled',
        'Decode every request first. One harmless search contains an apostrophe, and one attack is encoded twice.',
        'You can tell a probe from a visitor.',
      ],
      [
        s.hit === 2,
        'Attack that worked',
        'Look for an attack with status 200 and a reply far larger than a normal search.',
        'A 48 KB reply to a UNION query means patron data probably left.',
      ],
      [
        s.w0 === 2 && s.tuned,
        'SQL rule tuned',
        'Block SQL injection, but do not block names with an apostrophe.',
        'The attack stops and O\u2019Brien still finds a book.',
      ],
      [
        s.w1 === 2 && s.deep,
        'Traversal rule',
        'Block traversal and decode input fully, or the double-encoded request slips through.',
        'Both versions of the trick are caught.',
      ],
      [
        s.w2 === 2,
        'Script rule',
        'Block script tags in reviews.',
        'Other visitors do not run the attacker\u2019s script.',
      ],
      [
        s.fix === 0,
        'Fix in the code',
        'Pick the change that keeps user input from ever becoming part of the SQL command.',
        'Parameterized queries remove the flaw itself.',
      ],
      [
        s.tested,
        'Log replayed',
        'Replay the log after your last rule change.',
        'You checked attacks and normal visits.',
      ],
    ],
    view(s) {
      const i = s.sel,
        [time, source, raw, status, size] = visits[i];
      let shown = raw;
      for (let n = 0; n < s['d' + i]; n++) shown = decode(shown);
      const more = /%[0-9a-f]{2}/i.test(shown);
      return (
        win(
          'access.log',
          table(
            ['', 'Time', 'Source', 'Request', 'Status', 'Bytes', 'Label'],
            visits.map(([t, ip, path, code, bytes], j) => ({
              on: i === j,
              cells: [
                btn(
                  `${j + 1}<span class="sr"> open request</span>`,
                  'set',
                  'sel:' + j,
                  i === j ? 'selected' : '',
                ),
                t,
                ip,
                `<code class="wrap">${esc(path)}</code>`,
                code,
                bytes.toLocaleString('en-US'),
                kinds[s['c' + j]],
              ],
            })),
            'dense',
          ) +
            `<div class="sheet"><h4>Request ${i + 1}</h4>` +
            screen(
              `${time}  ${source}\nGET ${esc(shown)}\nStatus ${status}, ${size.toLocaleString('en-US')} bytes`,
            ) +
            tools(
              s['d' + i] < 2 && more
                ? btn(s['d' + i] ? 'Decode again' : 'Decode', 'set', `d${i}:${s['d' + i] + 1}`)
                : '',
              s['d' + i] ? btn('Show original', 'set', `d${i}:0`) : '',
              btn(s.hit === i ? 'Marked as successful' : 'This attack worked', 'set', 'hit:' + i),
            ) +
            fields(select(s, 'c' + i, kinds, 'Label')) +
            '</div>',
          'library.mvu.example',
        ) +
        win(
          'Web application firewall',
          fields(
            select(s, 'w0', stages, 'SQL injection rule'),
            select(s, 'w1', stages, 'Directory traversal rule'),
            select(s, 'w2', stages, 'Script rule'),
          ) +
            tools(
              check(s, 'tuned', 1, 'Allow a lone apostrophe in searches'),
              check(s, 'deep', 1, 'Decode input fully before matching'),
            ) +
            fields(select(s, 'fix', repairs, 'Ticket for the developers', 'Choose')) +
            tools(btn('Replay log', 'set', 'tested:1', 'gold')) +
            (s.tested
              ? table(
                  ['Request', 'Type', 'Firewall', 'Result'],
                  visits.map((v, j) => {
                    const mode = screenVisit(s, j),
                      bad = v[5] > 1;
                    return [
                      j + 1,
                      bad ? 'Attack' : 'Visitor',
                      ['Allowed', 'Allowed, logged', 'Blocked'][mode],
                      verdict(bad ? mode === 2 : mode < 1, 'Right', bad ? 'Missed' : 'False alarm'),
                    ];
                  }),
                )
              : ''),
          'Policy editor',
        )
      );
    },
    solution: [
      ['set', 'd1:1'],
      ['set', 'd5:2'],
      ...visits.map((v, i) => ['set', `c${i}:${v[5]}`]),
      ['set', 'hit:2'],
      ['set', 'w0:2'],
      ['set', 'w1:2'],
      ['set', 'w2:2'],
      ['bit', 'tuned:1'],
      ['bit', 'deep:1'],
      ['set', 'fix:0'],
      ['set', 'tested:1'],
    ],
  };

  return [signinsLab, mail, vulns, evidence, weblog];
};
