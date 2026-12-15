export function selectPublicProducts(catalog) {
  return catalog.filter(({ visibility }) => visibility === 'public');
}

export function selectPublicMedia(products, manifest) {
  const files = new Set(manifest.filter(({ role }) => role === 'brand').map(({ file }) => file));
  const mediaByFile = new Map(manifest.map((entry) => [entry.file, entry]));

  for (const product of products) {
    for (const file of product.media || []) files.add(file);

    const showcase = product.showcaseMedia;
    if (showcase) {
      if (showcase.video) files.add(showcase.video);
      if (showcase.poster) files.add(showcase.poster);
      for (const { file } of showcase.images || []) files.add(file);
    }
  }

  const missing = [...files].filter((file) => !mediaByFile.has(file));
  if (missing.length) throw new Error(`Public media missing from content/media-sources.json: ${missing.join(', ')}`);
  const unapproved = [...files].filter((file) => mediaByFile.get(file).publishable !== true);
  if (unapproved.length) throw new Error(`Public media not approved for publication: ${unapproved.join(', ')}`);

  return manifest.filter(({ file, publishable }) => files.has(file) && publishable === true);
}
