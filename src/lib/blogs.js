export const blogs = [
  {
    slug: 'fine-balance',
    title: 'A Fine Balance — creating a sense of intimacy at every turn',
    category: 'Design Insight',
    tag: 'Design',
    date: '12 March 2025',
    readTime: '6 min read',
    excerpt: 'Designer Charu Gandhi has transformed a raw, shell-and-core property into a warm and inviting family home in the sky — where every corner holds intention.',
    content: `
      <h2>The Philosophy of Intimacy in Grand Spaces</h2>
      <p>Creating a sense of intimacy within large, open-plan architectural spaces requires a delicate balance of proportion, materiality, and lighting. In our latest project, we embraced the raw scale of a penthouse while systematically breaking it down into distinct, human-centric zones.</p>
      
      <p>The journey begins at the entryway, where a dramatic shift in ceiling height and the introduction of textured, darker materials immediately condition the mind for transition. Rather than feeling exposed, the resident feels embraced.</p>

      <h2>Material Selection</h2>
      <p>We utilized a palette of rich walnuts, brushed bronze, and honed travertine. These materials absorb light rather than reflecting it harshly, contributing to a muted, serene ambiance. The focus was on tactile engagement—materials that invite touch and reveal their depth upon closer inspection.</p>

      <h2>Conclusion</h2>
      <p>Ultimately, a home should not just be a showcase; it must be a sanctuary. By layering textures, controlling scale, and curating light, we transformed a vast expanse into a series of intimate, deeply personal moments.</p>
    `,
  },
  {
    slug: 'material-matters',
    title: 'Material Matters — the art of selecting timeless finishes',
    category: 'Craftsmanship',
    tag: 'Materials',
    date: '28 Feb 2025',
    readTime: '4 min read',
    excerpt: 'Explore the intricate process behind sourcing and curating tactile materials that elevate interior spaces to new heights of luxury and permanence.',
    content: `
      <h2>Beyond the Surface</h2>
      <p>The true luxury of an interior lies not merely in its visual impact, but in its tactile resonance. The selection of materials is the foundational act of creating a space that matures beautifully over time.</p>

      <p>In our studio, the material library is our sanctuary. We source globally, seeking out artisans who understand the intrinsic nature of their mediums, whether it's hand-poured glass from Murano or sustainably sourced timber from Scandinavia.</p>

      <h2>The Patina of Time</h2>
      <p>We actively seek out materials that develop a patina. Unlacquered brass, natural stone, and oil-finished woods do not degrade; they evolve. They record the history of the house and its inhabitants, adding layers of narrative to the architecture.</p>
    `,
  },
  {
    slug: 'aequo-console',
    title: 'The AEQUO Console — gallery-like proportion meets striking materiality',
    category: 'Collaboration',
    tag: 'Furniture',
    date: '14 Feb 2025',
    readTime: '3 min read',
    excerpt: 'An exclusive look at our collaborative bespoke furniture piece, blurring the lines between functional design and sculptural art.',
    content: `
      <h2>Sculpting Function</h2>
      <p>Collaboration is at the heart of our design process. When we partnered to create the AEQUO Console, the directive was simple: design a piece that commands a room without overpowering it.</p>

      <h2>The Intersection of Craft and Vision</h2>
      <p>The console features a monolithic base carved from a single block of Nero Marquina marble, juxtaposed with a delicate, patinated bronze top. The tension between the heavy, grounded base and the seemingly floating surface creates a dynamic visual dialogue.</p>

      <p>Every edge was considered, every joint meticulously detailed. The AEQUO is more than a piece of furniture; it is an exploration of mass, void, and the poetic potential of raw materials.</p>
    `,
  }
];

export function getBlogBySlug(slug) {
  return blogs.find((blog) => blog.slug === slug);
}
