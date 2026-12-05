export function member({ order, name, role }) {
  return Object.freeze({
    order,
    name,
    role,
    indexLabel: String(order).padStart(2, "0"),
    roleLabel: role.replaceAll("/", " / "),
  });
}

export function socialChannel({ id, label, href }) {
  return Object.freeze({ id, label, href });
}

export function contactChannel(email) {
  const address = email.trim();
  return Object.freeze({
    email: address,
    mailtoHref: `mailto:${address}`,
    gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`,
  });
}

export function band({
  name,
  shortName,
  theme,
  statement,
  originLabel,
  originJa,
  genreLabel,
  genres,
  members,
  channels,
  contact = null,
  photos,
}) {
  const frozenMembers = Object.freeze([...members]);
  const frozenChannels = Object.freeze([...channels]);

  return Object.freeze({
    name,
    shortName,
    theme,
    statement,
    originLabel,
    originJa,
    genreLabel,
    genres: Object.freeze([...genres]),
    members: frozenMembers,
    channels: frozenChannels,
    contact,
    photos,
    channel(id) {
      const found = frozenChannels.find((item) => item.id === id);
      if (!found) {
        throw new Error(`未知のチャンネルです: ${id}`);
      }
      return found;
    },
  });
}
