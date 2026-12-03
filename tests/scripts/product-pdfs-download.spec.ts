import { test, expect } from '../helpers/site';

const documents = ['Starter-Overview', 'Platform-Overview', 'Product-Overview', 'OrangeHRM-ROI'];

test.describe('Product overview documents', { tag: ['@regression', '@resources'] }, () => {
  for (const name of documents) {
    test(`${name}.pdf is served as a PDF`, async ({ request }) => {
      const response = await request.get(`/assets/Documents/pdf/${name}.pdf`);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('application/pdf');
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });
  }
});
