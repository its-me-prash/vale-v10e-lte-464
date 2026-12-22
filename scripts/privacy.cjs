// Run locally before publishing. Reports categories only, never matching values.
const {execFileSync} = require('node:child_process');
const git = (...args) => execFileSync('git', args, {maxBuffer: 32e6});
const rules = [
  ['mobile ID', /(?<!\d)(?:\d[ -]?){14,32}(?!\d)/],
  ['MAC', /\b(?:[a-f0-9]{2}[:-]){5}[a-f0-9]{2}\b/i],
  ['device ID', /\b(?:imei[12]?|meid|iccid|imsi|eid|android[ _-]?id|serial(?:no|number)?|seriennummer|s\/n|mac[ _-]?address|msisdn|device[ _-]?id)\b[\s"'|:=#.-]+[a-z0-9_-]*\d[a-z0-9_-]{3,}/i],
  ['UUID', /\b[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}\b/i],
  ['hex ID', /\b[a-f0-9]{16}\b/i],
  ['activation code', /LPA:1\$/i],
  ['device query', /\b(?:adb(?:\.exe)?\s+devices|ro\.(?:boot\.)?serialno|getprop\s+.*serialno)\b/i],
  ['IP', /\b(?:\d{1,3}\.){3}\d{1,3}\b/],
  ['contact', /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i],
];
// The same public Incar OTA certificate is used by multiple models.
const publicCertificate = ['dd15c3d6','c6be43c5','23273801','70673857','b3a1697e','e9bac15c','34c9b197','4de833f1'].join('');
function scan(text) {
  text = text.replaceAll(publicCertificate, '').replaceAll(publicCertificate.toUpperCase(), '');
  return rules.filter(([,pattern]) => pattern.test(text)).map(([label]) => label);
}
let count=0;
const samples = ['0'.repeat(15), Array(6).fill('AA').join(':'), 'S/N: TEST' + '1'.repeat(5),
  [8,4,4,4,12].map(n=>'b'.repeat(n)).join('-'), 'a'.repeat(16), 'LPA:'+'1$', 'adb '+'devices',
  Array(4).fill('0').join('.'), 'test'+'@example.invalid'];
rules.forEach(([label],i) => {
  if (!scan(samples[i]).includes(label)) throw Error('Control failed: '+label);
});
if (process.argv.includes('--test-block')) {
  inspect('synthetic', Buffer.from(samples[0]));
  process.exit(process.exitCode || 0);
}
function inspect(name,data) {
  count++;
  const flags=data.includes(0)?['binary: manual review required']:scan(data.toString('utf8'));
  if(flags.length) {
    console.error(name, flags.join(', '));
    process.exitCode=1;
  }
}
function tree(rev) {
  const paths=git('ls-tree','-rz','--name-only',rev).toString().split('\0').filter(Boolean);
  if(!paths.length) throw Error('Empty tree');
  for(const path of paths) inspect(rev.slice(0,8)+' '+path, git('show',rev+':'+path));
}
const revisions=process.argv.includes('--history')?git('rev-list','--all').toString().trim().split('\n'):[];
for(const rev of revisions) {
  inspect(rev.slice(0,8)+' message',git('log','-1','--format=%B',rev));
  tree(rev);
}
tree(git('write-tree').toString().trim());
console.log(count+' checks, '+revisions.length+' historical commits, '+rules.length+' controls');
