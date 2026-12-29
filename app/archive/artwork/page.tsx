import type { Metadata } from 'next';
import { breadcrumbGraph, withCanonical } from '@/lib/seo';
import { getArtworks } from '@/lib/content';
import { listPublicImages } from '@/lib/public-images';
import { isBlank } from '@/lib/present';
import { JsonLd } from '@/components/seo/JsonLd';
import { Section } from '@/components/layout/Section';
import { Masonry } from '@/components/archive/Masonry';
import { ratioForSize, type GalleryItem } from '@/components/archive/gallery-item';
import { ArtworkIntro } from '@/components/worlds/ArtworkIntro';

export const metadata: Metadata = withCanonical('/archive/artwork', {
  title: 'Artwork',
  description:
    'Canvas and texture, kept beside the photographs because they come from the same attention — colour studies and painted surfaces from that looking practice.',
});

export default async function ArtworkPage() {
  const crumbs = breadcrumbGraph([
    { name: 'Archive', path: '/archive' },
    { name: 'Artwork' },
  ]);
  const files = listPublicImages('artwork');
  const artworks = files.length > 0 ? [] : await getArtworks();

  const items: GalleryItem[] =
    files.length > 0
      ? files.map((src, index) => ({
          slug: `artwork-file-${index + 1}`,
          title: 'Artwork',
          meta: '',
          ratio: '4 / 5',
          label: 'Artwork',
          src,
        }))
      : artworks.map((artwork) => ({
          slug: artwork.slug,
          title: artwork.isPlaceholder ? 'Reserved' : artwork.title,
          meta: artwork.isPlaceholder
            ? 'Artwork'
            : [artwork.medium, artwork.year].filter((value) => !isBlank(value)).join(' · '),
          ratio: ratioForSize(artwork.size),
          label: 'Artwork',
        }));

  return (
    <>
      {crumbs ? <JsonLd data={crumbs} /> : null}
      <ArtworkIntro />

      <Section id="gallery" className="scroll-mt-28 pt-0" width="wide" labelledBy="gallery-heading">
        <h2 id="gallery-heading" className="sr-only">
          Gallery
        </h2>
        <Masonry items={items} />
      </Section>
    </>
  );
}
