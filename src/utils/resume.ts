import {
  contact,
  currentCareers,
  description,
  education,
  fullName,
  pastCareers,
  skills,
  socialId,
} from '../constants.ts';

const plain = (text: string) => text.replaceAll('\u2060', '');

const nowrap = (text: string) => `<span class="nowrap">${text}</span>`;

const keepHyphens = (text: string) => text.replaceAll(/\S+-\u2060\S+/g, (word) => nowrap(plain(word)));

const email = contact.find(({ href }) => href.startsWith('mailto:'))?.href.replace(/^mailto:|\?.*$/g, '');

const profiles = contact
  .filter(({ href }) => href.startsWith('https://'))
  .map(({ href }) => [href, href.replace(/^https:\/\/(www\.)?|\/$/g, '')])
  .toSorted(([, a], [, b]) => a.localeCompare(b));

const links = [[`https://${socialId}.com`, `${socialId}.com`], [`mailto:${email}`, email], ...profiles];

const roles = [...currentCareers, ...pastCareers].flatMap((role) => [
  `### ${role.title}, [${role.location}](${role.link}) <span class="dates">${role.startDate} to ${role.endDate ?? 'Present'}</span>`,
  '',
  ...(role.resume ?? []).map(
    (index) => `- ${keepHyphens(role.accomplishments[index] ?? '').replace(/\S+ \S+ \S+$/, nowrap)}`,
  ),
  '',
]);

const groups = (entries: [string, string[]][]) =>
  entries.map(([category, items]) => `- **${category}:** ${items.map(nowrap).join(', ')}`);

export const resumeMd = [
  `<header><h1>${fullName}</h1><p class="links">${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join(' ')}</p></header>`,
  '',
  `${plain(description)} ${education.title}, ${education.location}.`,
  '',
  '## Skills',
  '',
  ...groups(skills),
  '',
  '## Experience',
  '',
  ...roles,
].join('\n');
