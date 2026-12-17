const examples = [
  { city: "abbotsford-bc", place: "Abbotsford · Residential", title: "Four-foot black chain-link fence and backyard gate in Abbotsford", slug: "abbotsford-four-foot-black-chain-link", photo: "abbotsford-four-foot", alt: "Black chain-link gate viewed from the lawn at an Abbotsford home", detail: "The four-foot residential fence includes a framed gate at the lawn. The open mesh leaves a view toward the lane, while a tall hedge fills the view along the side of the yard.", question: "For a similar yard, draw the path of the widest item you take through the gate. Mark the turn before the opening and the spot where you stand to reach the latch.", label: "Explore the four-foot backyard fence" },
  { city: "coquitlam-bc", place: "Coquitlam · School grounds", title: "Chain-link fencing at Burke Mountain Secondary in Coquitlam", slug: "burke-mountain-secondary-chain-link", photo: "burke-mountain-secondary", alt: "Black chain-link fence beside the paved walkway at Burke Mountain Secondary", detail: "At this Coquitlam school site, a black chain-link fence borders a paved walkway opposite a rock cut. From lower on the hillside, two runs of fencing are visible at different elevations.", question: "For an estimate, pair those two views with matching references on a drawing. That gives the installer a way to distinguish the upper edge from another run visible below.", label: "View the Burke Mountain site notes" }
];

export function LocalFenceProjects({ city }: { city?: string }) {
  const projects = examples.filter(item => !city || city === item.city);
  if (!projects.length) return null;
  return <section id="bc-projects" aria-labelledby="bc-heading" className="bg-neutral-950 text-white px-5 py-14">
    <div className="max-w-6xl mx-auto">
      <p className="text-amber-400 font-mono uppercase tracking-widest text-xs">BC project photographs · LS Fencing &amp; Metal Work</p>
      <h2 id="bc-heading" className="text-3xl font-bold mt-3 mb-8">{city ? "A local chain-link installation" : "Black chain link on two very different sites"}</h2>
      <div className={city ? "max-w-3xl" : "grid gap-8 md:grid-cols-2"}>
        {projects.map(item => <article key={item.slug}>
          <img src={'/projects/'+item.photo+'-share.jpg'} width={1200} height={630} loading="lazy" alt={item.alt} className="w-full rounded-xl"/>
          <p className="mt-5 text-sm text-amber-400">{item.place}</p>
          <h3 className="text-2xl font-semibold mt-2">{item.title}</h3>
          <p className="mt-3 text-neutral-300 leading-relaxed">{item.detail}</p>
          <p className="mt-3 text-neutral-300 leading-relaxed">{item.question}</p>
          <a className="inline-block mt-5 underline underline-offset-4 text-amber-400" href={'https://lsfence.ca/projects/'+item.slug+'/'}>{item.label} on LSFence.ca ↗</a>
        </article>)}
      </div>
    </div>
  </section>
}
