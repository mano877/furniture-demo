/**
 * Brand settings for the Oak & Form demo. Oak & Form is fictional, and every contact
 * detail below is a placeholder. Replace them all before any real use.
 */
export const site = {
  name: 'Oak & Form',
  email: 'studio@oakandform.example',
  phone: '+1 555 010 0187',
  address: ['Oak & Form Showroom', '00 Example Wharf', 'Your City'],
  hours: [
    { days: 'Wednesday to Saturday', time: '10 am – 6 pm' },
    { days: 'Sunday', time: '11 am – 4 pm' },
    { days: 'Monday and Tuesday', time: 'By appointment' },
  ],
  socials: ['Instagram', 'Pinterest', 'LinkedIn'],
} as const;

export const navLinks = [
  { to: '/furniture', label: 'Furniture' },
  { to: '/workshop', label: 'Workshop' },
  { to: '/visit', label: 'Visit' },
] as const;
