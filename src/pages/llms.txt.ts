import { getPublishedArticles } from '../lib/articles';
import { categories } from '../lib/categories';

// llms.txt is built at deploy time so every published article is listed for AI tools
// without anyone editing this file. Update the fixed text here when pages, prices, or offers change.
const site = 'https://joshuaspence.co';

const intro = `# The Clarity Practice

> The Clarity Practice is the consulting work of Joshua Spence, based in Lexington, Kentucky. He helps pastors, churches, and small Christian nonprofits build simple systems and use AI wisely, so their time and money go further and more of their mission gets done. Tagline: A human approach to systems and AI.

Joshua has 14+ years in business and ministry operations and has served as a pastor, COO, and CEO across churches, nonprofits, and businesses. He works mainly with churches of 100 to 500 people and Christian nonprofits with budgets of $250K to $2M. Based in Kentucky, serving churches anywhere.

Every engagement starts with a free 30 minute Clarity Call. Monthly plans are Counsel, Steward, and Partner, starting at $600, $2,000, and $5,000 a month at the small church rate. Prices are published on the services page. Churches with an annual budget under $500,000 get 20% off. Website builds are $2,000 plus three months of Counsel.

## Pages

- [Home](https://joshuaspence.co/): who the practice serves and how it helps
- [How we work](https://joshuaspence.co/how-we-work/): the Clarity Conversation, a 90 minute session built on four questions (name the pain, demystify AI, ask the big questions, lay out the path)
- [Services and pricing](https://joshuaspence.co/services/): monthly plans, published prices, and common questions
- [About](https://joshuaspence.co/about/): Joshua Spence's background and convictions
- [Speaking](https://joshuaspence.co/speaking/): talks for conferences, denominations, retreats, and church teams on AI and ministry systems
- [Book a Clarity Call](https://joshuaspence.co/book/): schedule the free 30 minute call`;

const resources = `- [Free resources](https://joshuaspence.co/resources/): all free tools for pastors and church leaders
- [Church AI Policy Template](https://joshuaspence.co/resources/church-ai-policy-template/): free, editable AI use policy for churches in Word and PDF, covering convictions, welcome uses, firm limits, privacy, sermon guidance, and adoption
- [A Pastor's Guide to AI](https://joshuaspence.co/guide/): free field guide with a self-check, a 30-day plan, and five prompts to copy
- [The Roman Road](https://joshuaspence.co/essays/the-roman-road/): founding essay on AI, providence, and the church's calling
- [Articles](https://joshuaspence.co/articles/): all writing for pastors, on three shelves: AI and the church, Theology, and Systems and leadership
- [RSS feed](https://joshuaspence.co/rss.xml): new articles as they publish`;

const video = `## Video

- [YouTube channel](https://www.youtube.com/@JoshuaRossSpence_Official): short videos from Joshua Spence for pastors on the church, systems, and AI
- [Latest video](https://joshuaspence.co/watch/latest): always redirects to the newest video on the channel
- [From the channel](https://joshuaspence.co/#watch): the newest videos on the homepage`;

const contact = `## Contact

- Email: joshua@joshuaspence.org
- Writing and teaching: https://joshuaspence.org`;

export async function GET() {
  const articles = await getPublishedArticles();
  // Articles grouped by shelf, so an AI tool can see what Joshua writes about at a glance.
  const list = categories
    .map((c) => {
      const items = articles
        .filter((a) => a.data.category === c.slug)
        .map((a) => `- [${a.data.title}](${site}/articles/${a.slug}/): ${a.data.description}`);
      if (c.slug === 'theology') items.push(`- [The Roman Road](${site}/essays/the-roman-road/): founding essay on AI, providence, and the church's calling`);
      return items.length ? `### [${c.label}](${site}/articles/category/${c.slug}/)\n\n${c.blurb}\n\n${items.join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');
  const body = [intro, '## Resources\n\n' + resources, articles.length ? '## Articles\n\n' + list : '', video, contact]
    .filter(Boolean)
    .join('\n\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
