import { Page, Locator } from '@playwright/test';

export class TableComponent {
  private readonly page: Page;
  private readonly tableLocator: Locator;

  constructor(page: Page, tableSelector?: string) {
    this.page = page;
    this.tableLocator = tableSelector
      ? page.locator(tableSelector).first()
      : page.locator('table, [role="table"], [class*="table"]').first();
  }

  /** Wait for at least one row to be visible */
  async waitForRows(minRows = 1, timeout = 30000): Promise<void> {
    await this.page.waitForFunction(
      ([selector, min]: [string, number]) => {
        const table = document.querySelector(selector);
        if (!table) return false;
        const rows = table.querySelectorAll('tbody tr, [role="row"]:not([role="columnheader"])');
        return rows.length >= min;
      },
      ['table, [role="table"]', minRows] as [string, number],
      { timeout }
    );
  }

  /** Get all visible rows */
  get rows(): Locator {
    return this.tableLocator.locator('tbody tr, [role="row"]');
  }

  /** Get a specific row by 0-based index */
  row(index: number): Locator {
    return this.rows.nth(index);
  }

  /** Get row count */
  async rowCount(): Promise<number> {
    return this.rows.count();
  }

  /** Find a row that contains specific text */
  rowContaining(text: string): Locator {
    return this.tableLocator.getByRole('row').filter({ hasText: text });
  }

  /** Get the text of all cells in a specific column (0-indexed) */
  async getColumnValues(colIndex: number): Promise<string[]> {
    const rows = this.rows;
    const count = await rows.count();
    const values: string[] = [];
    for (let i = 0; i < count; i++) {
      const cell = rows.nth(i).locator('td, [role="cell"]').nth(colIndex);
      values.push((await cell.textContent()) ?? '');
    }
    return values;
  }

  /** Check if a row containing specific text exists in the table */
  async containsRow(text: string): Promise<boolean> {
    const row = this.rowContaining(text);
    return row.count().then((n) => n > 0);
  }

  /** Click an action button in a specific row */
  async clickRowAction(rowText: string, actionLabel: string | RegExp): Promise<void> {
    const row = this.rowContaining(rowText);
    const btn = row.getByRole('button', { name: actionLabel }).first();
    await btn.click();
  }

  /** Get all text from the table */
  async getAllText(): Promise<string> {
    return (await this.tableLocator.textContent()) ?? '';
  }

  /** Check if the table shows an empty-state message */
  async isEmpty(): Promise<boolean> {
    const count = await this.rows.count();
    return count === 0;
  }

  /** Search using the search input near the table */
  async search(query: string): Promise<void> {
    const searchInput = this.page
      .locator('input[type="search"], input[placeholder*="search" i], input[placeholder*="filter" i]')
      .first();
    await searchInput.fill(query);
    await this.page.keyboard.press('Enter');
  }
}
