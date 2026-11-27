# CartMuse — Personal Shopping Concierge

CartMuse is an original student portfolio concept: a conversational shopping assistant that starts with a shopper's **purpose, occasion, and budget**, then creates a small curated shortlist. Instead of behaving like a generic store FAQ bot, it focuses on gift discovery, practical bundles, and mindful everyday picks.

## Why this project is distinctive

- **Brief-first discovery:** users describe who/what they are shopping for and can include a budget.
- **Occasion-led gift finder:** matches creative and personal gift ideas.
- **Bundle thinking:** suggests complementary work/study essentials.
- **Mindful picks:** highlights reusable and long-use sample products.
- **Budget filtering:** understands examples such as `gift under ₹1000`.
- **Idea basket:** keeps selected ideas in a simple session-level cart.
- **Editorial visual identity:** warm paper palette, botanical green, and a magazine-inspired layout.

## Built with

- HTML5
- CSS3 (responsive layout)
- Vanilla JavaScript (keyword/rule-based conversation logic)

## Run locally

Download or clone this repository and open `index.html` in a modern browser. No package installation or API key is required.

## Publish with GitHub Pages

1. Create a **public** repository named `cartmuse-shopping-concierge`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the website; copy the URL shown in the Pages section.

## Try these prompts

- `I need a thoughtful gift under ₹1500 for a friend who loves art.`
- `Build me a work-from-home starter kit under ₹3000.`
- `Show me mindful everyday essentials under ₹1000.`
- `Compare products`
- `Show all products under ₹700`

## Customise

Edit the `catalogue` array in `script.js` to change the fictional product names, prices, tags, and descriptions. Update the `answer()` function to add more intents and responses. Change the visual identity in `style.css`.

## Important limitations

CartMuse is a **front-end demonstration**, not a production e-commerce system. It uses fictional sample products and rule-based JavaScript responses. It has no real inventory, accounts, database, order fulfilment, live delivery tracking, or payment processing. The idea basket is not persisted after a page refresh. Never enter real payment information.

## Academic originality note

This implementation is written specifically for this project brief with its own name, visual theme, interaction flow, sample catalogue, and conversation logic. No one can guarantee that no similar idea or phrase exists anywhere online. Before submitting, review the code, understand how it works, and add your own improvements and screenshots so you can confidently explain your work.
