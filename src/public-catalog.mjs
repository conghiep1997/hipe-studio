const PRIVATE_STAGES = new Set(['Candidate cục bộ']);

export function selectPublicProducts(catalog) {
  return catalog.filter(({ stage }) => !PRIVATE_STAGES.has(stage));
}

export function selectPublicMedia(products, manifest) {
  const files = new Set(manifest.filter(({ role }) => role === 'brand').map(({ file }) => file));

  for (const product of products) {
    for (const file of product.media || []) files.add(file);

    const showcase = product.showcaseMedia;
    if (showcase) {
      if (showcase.video) files.add(showcase.video);
      if (showcase.poster) files.add(showcase.poster);
      for (const { file } of showcase.images || []) files.add(file);
    }
  }

  const missing = [...files].filter((file) => !manifest.some((entry) => entry.file === file));
  if (missing.length) throw new Error(`Public media missing from content/media-sources.json: ${missing.join(', ')}`);

  return manifest.filter(({ file }) => files.has(file));
}
