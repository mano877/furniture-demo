import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { existsSync } from 'node:fs';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { validate } from '../components/EnquiryForm';
import { parseShortlist } from '../context/ShortlistContext';
import { categories, filterProducts, findProduct, pairsWith, products, rooms, scenes } from '../data/catalog';
import { checkFit } from '../lib/fit';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('catalogue', () => {
  it('has unique slugs, names and real images', () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.name)).size).toBe(products.length);
    for (const image of [...products.map((p) => p.slug), ...rooms.map((r) => r.image), ...scenes.map((s) => s.image)]) {
      expect(existsSync(`public/images/${image}.webp`), image).toBe(true);
    }
  });
  it('points every hotspot at a real piece', () => {
    for (const s of scenes.flatMap((x) => x.spots)) expect(findProduct(s.slug), s.slug).toBeDefined();
  });
  it('has pieces for every type and room', () => {
    for (const c of categories) expect(filterProducts({ category: c.slug }).length, c.slug).toBeGreaterThan(1);
    for (const r of rooms) expect(filterProducts({ room: r.slug }).length, r.slug).toBeGreaterThan(3);
  });
  it('suggests three other pieces', () => {
    for (const p of products) {
      expect(pairsWith(p)).toHaveLength(3);
      expect(pairsWith(p)).not.toContain(p);
    }
  });
});

describe('fit checker rules', () => {
  const size = { w: 96, d: 40, h: 28 };
  it('reads the wall', () => {
    expect(checkFit(size, 120)).toMatchObject({ wall: 'fits', spare: 24, door: 'unknown' });
    expect(checkFit(size, 98).wall).toBe('tight');
    expect(checkFit(size, 90).wall).toBe('no');
  });
  it('carries pieces through doors on their slimmest side', () => {
    expect(checkFit(size, 120, 30).door).toBe('fits');
    expect(checkFit(size, 120, 28).door).toBe('no');
  });
});

it('ignores damaged or outdated shortlists', () => {
  expect(parseShortlist('{nope')).toEqual([]);
  expect(parseShortlist('[null,{"slug":"gone","finish":"oak"},{"slug":"tarn-sofa","finish":"oak"}]')).toEqual([]);
  expect(parseShortlist('[{"slug":"tarn-sofa","finish":"greyWool"}]')).toHaveLength(1);
});

it('only asks for a date when booking a visit', () => {
  const v = { name: 'Ana', email: 'ana@example.com', date: '', message: '' };
  expect(validate(v, {})).toEqual({});
  expect(validate(v, { needsDate: true }).date).toBeTruthy();
});

describe('app', () => {
  it('explores rooms from the homepage', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const explorer = screen.getByRole('region', { name: /explore our rooms/i });
    await user.click(within(explorer).getByRole('button', { name: /show baulk/i }));
    expect(within(explorer).getByRole('link')).toHaveAttribute('href', '/furniture/baulk-table');
    await user.click(within(explorer).getByRole('button', { name: 'The garden room' }));
    expect(within(explorer).getByRole('link')).toHaveAttribute('href', '/furniture/cane-credenza');
  });

  it('filters, switches view and clears', async () => {
    const user = userEvent.setup();
    renderAt('/furniture');
    await user.click(screen.getByRole('button', { name: 'Beds' }));
    expect(screen.getByRole('status')).toHaveTextContent('2 pieces');
    await user.click(screen.getByRole('button', { name: 'Index view' }));
    expect(screen.getByText('84 × 94 × 14 in')).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText('Price'), 'under-1000');
    await user.click(screen.getByRole('button', { name: /show everything/i }));
    expect(screen.getByRole('status')).toHaveTextContent(`${products.length} pieces`);
  });

  it('takes a piece from fit check to shortlist to demo quote', async () => {
    const user = userEvent.setup();
    renderAt('/furniture/tarn-sofa');
    const wall = screen.getByLabelText('Wall, inches');
    await user.clear(wall);
    await user.type(wall, '90');
    expect(screen.getByText(/too wide by 6 inches/i)).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: 'Stone linen' }));
    await user.click(screen.getByRole('button', { name: 'Add to shortlist' }));
    await user.click(screen.getByRole('link', { name: 'Shortlist, 1 piece' }));
    expect(screen.getByText(/three-seat sofa, stone linen/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText('Name'), 'Ana Reyes');
    await user.type(screen.getByLabelText('Email'), 'ana@example.com');
    await user.click(screen.getByRole('button', { name: /request a quote/i }));
    expect(screen.getByText(/nothing has been sent/i)).toBeInTheDocument();
  });

  it('handles unknown pieces', () => {
    renderAt('/furniture/nope');
    expect(screen.getByRole('heading', { name: /nothing in this corner/i })).toBeInTheDocument();
  });
});
