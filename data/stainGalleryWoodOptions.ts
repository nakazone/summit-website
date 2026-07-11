export type StainGalleryWoodOption = {
  id: string
  name: string
}

/** Wood species selector in Step 3 (stain gallery). DuraSeal provides White Oak + Red Oak swatches on-site. */
export const stainGalleryWoodOptions: StainGalleryWoodOption[] = [
  { id: 'white-oak', name: 'White Oak' },
  { id: 'red-oak', name: 'Red Oak' },
  { id: 'american-cherry', name: 'American Cherry' },
  { id: 'hickory', name: 'Hickory' },
  { id: 'maple', name: 'Maple' },
]
