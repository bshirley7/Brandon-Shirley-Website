// Illustrative questions, shared by the portfolio globe and the guided investigation.
// The app combines many sources. These examples don't request or display live records.
export const investigations = [
  {
    id: 'security',
    label: 'Security',
    question: 'Has a regional conflict spread?',
    lead: 'Check reports of military movements against local coverage, official statements and travel advisories.',
    sources: 'Local reporting, official statements and travel advisories',
    example:
      'Several outlets report military movements. Trace each account to its original source and compare publication times. Five headlines can trace back to a single witness.',
  },
  {
    id: 'economy',
    label: 'Economy',
    question: 'Is a key supplier cutting jobs?',
    lead: 'Compare WARN notices of planned layoffs with company filings and regional economic trends.',
    sources: 'WARN notices, company filings and economic indicators',
    example:
      'A supplier announces a restructuring. Match the sites in its WARN notices to the locations you rely on. Compare the planned layoff dates with your delivery schedule before calling the supplier.',
  },
  {
    id: 'cyber',
    label: 'Cyber',
    question: 'Was the outage a cyberattack?',
    lead: 'Follow reports of cyberattacks back to the first disclosure and check what the company has confirmed.',
    sources: 'Incident reports, breach disclosures and company statements',
    example:
      'An outage interrupts customer orders. Compare the first reports of a cyberattack with the provider’s own timeline. Tell customers what the provider has confirmed and flag what remains unknown.',
  },
  {
    id: 'travel',
    label: 'Travel',
    question: 'Should our team change its travel plans?',
    lead: 'Compare travel advisories with airport notices and flight activity to see which routes are affected.',
    sources: 'Travel advisories, airport notices and flight activity',
    example:
      'A new advisory covers a whole region. Check its effective date and compare airport notices with actual arrivals and departures before rerouting a team.',
  },
  {
    id: 'weather',
    label: 'Weather',
    question: 'Could wildfire smoke reach our sites?',
    lead: 'Replay wind patterns alongside weather alerts and wildfire maps to see how atmospheric conditions changed.',
    sources: 'Weather alerts, fire perimeters and atmospheric observations',
    example:
      'A fire is still miles away. Replay changes in wind direction alongside the fire perimeter to see which locations warrant a closer look.',
  },
  {
    id: 'orbit',
    label: 'Orbit',
    question: 'Does the satellite image fit the story?',
    lead: 'Compare satellite imagery with historical orbital tracks to check a claim about when and where a photo was taken.',
    sources: 'Orbital tracks, satellite imagery and observation times',
    example:
      'An image circulates with a claim about when it was taken. Compare the time and place with the satellite’s recorded path. A matching pass makes the claim plausible, but the image still needs verification.',
  },
];

export function investigationFor(id) {
  return investigations.find((entry) => entry.id === id) ?? investigations[0];
}
