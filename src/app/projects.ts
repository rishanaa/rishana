const projects = {
  freshfold: {
    name: "Freshfold", summary: "makes laundry easy with quick pickups and doorstep delivery",
    figma: "https://www.figma.com/design/qTwgkNNhM8G8v6IOyoNsf1/FRESHFOLD?node-id=68-17&t=fkysV0vb4KHjSTcd-1",
  },
  raftude: {
    name: "Raftude", summary: "is a b2b wholesale bag platform that makes sourcing simple",
    figma: "https://www.figma.com/design/7SJEvjJ21VZv52G9suQUTO/Raftude?node-id=0-1&t=IlbjC63HftfC0NPT-1",
    live: "https://raftude.vercel.app/",
  },
  purelypea: {
    name: "PurelyPea", summary: "makes exploring natural baby foods simple for parents",
    figma: "https://www.figma.com/design/K0WMMYGW9C7k3jnodTZb3s/PurelyPea?node-id=0-1&t=90w2AzncCSGMsIt2-1",
    live: "https://purelypea.vercel.app/"
  }
};

export const recentProjects = [
  { ...projects.purelypea, slug: "purelypea", category: "Baby food website", theme: "pea", background: "/assets/purelypea-website-mockup.png" },
  { ...projects.raftude, slug: "raftude", category: "B2B e-commerce", theme: "bags", background: "/assets/raftude-website-mockup.png" },
  { ...projects.freshfold, slug: "freshfold", category: "Mobile app design", theme: "laundry", background: "/assets/freshfold-app-showcase.png" },
] as const;
