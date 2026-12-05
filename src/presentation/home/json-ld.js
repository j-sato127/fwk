export function musicGroupJsonLd(profile) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: profile.name,
    genre: [...profile.genres],
    foundingLocation: { "@type": "Place", name: profile.originJa },
    ...(profile.contact ? { email: profile.contact.mailtoHref } : {}),
    sameAs: profile.channels.map((channel) => channel.href),
    member: profile.members.map((person) => ({
      "@type": "OrganizationRole",
      roleName: person.role,
      member: { "@type": "Person", name: person.name },
    })),
  };
}
