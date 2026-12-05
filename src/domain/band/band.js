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
    photos,
    channel(id) {
      const found = frozenChannels.find((item) => item.id === id);
      if (!found) {
        throw new Error(`未知のチャンネルです: ${id}`);
      }
      return found;
    },
    ticker(titles) {
      return [theme, name, ...titles].join(" — ") + " —";
    },
  });
}
