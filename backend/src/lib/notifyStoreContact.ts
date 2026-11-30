type SavedStoreContact = {
  id: number;
  storeName: string;
  createdAt: Date;
};

export async function notifyStoreContact(contact: SavedStoreContact): Promise<void> {
  const webhook = process.env.N8N_STORE_CONTACT_WEBHOOK_URL?.trim();
  if (!webhook) return;

  const token = process.env.N8N_STORE_CONTACT_WEBHOOK_TOKEN?.trim();
  if (!token) {
    console.warn('Store contact webhook skipped: missing authentication token.');
    return;
  }

  try {
    const url = new URL(webhook);
    const localHttp = url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !localHttp) || url.username || url.password) {
      console.warn('Store contact webhook skipped: invalid destination.');
      return;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mirage-Webhook-Token': token,
      },
      body: JSON.stringify({
        contactId: contact.id,
        storeName: contact.storeName.slice(0, 160),
        createdAt: contact.createdAt.toISOString(),
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      console.warn(`Store contact #${contact.id}: n8n returned HTTP ${response.status}.`);
    }
    await response.body?.cancel();
  } catch {
    console.warn(`Store contact #${contact.id}: n8n notification failed.`);
  }
}
