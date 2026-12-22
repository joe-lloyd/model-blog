interface Sized {
  width: number;
  height: number;
}

export interface Row<Item> {
  items: Item[];
  slack: number;
}

const FULL_ROW = 3.7;
const SHORTEST_STRETCHED_ROW = 2.3;

interface Layout<Item> {
  cost: number;
  rows: Row<Item>[];
}

function toRow<Item extends Sized>(items: Item[]): Layout<Item> {
  const ratio = items.reduce((sum, { width, height }) => sum + width / height, 0);
  const slack = ratio < SHORTEST_STRETCHED_ROW ? FULL_ROW - ratio : 0;
  return { cost: (ratio - FULL_ROW) ** 2, rows: [{ items, slack }] };
}

export function justifyRows<Item extends Sized>(items: Item[]): Row<Item>[] {
  const best: Layout<Item>[] = [{ cost: 0, rows: [] }];
  for (let end = 1; end <= items.length; end += 1) {
    const candidates = best.map((before, start) => {
      const last = toRow(items.slice(start, end));
      return {
        cost: before.cost + last.cost,
        rows: [...before.rows, ...last.rows],
      };
    });
    best.push(candidates.reduce((a, b) => (b.cost < a.cost ? b : a)));
  }
  return best[items.length].rows;
}
