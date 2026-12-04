import { getPlayStoreMedia, type AppListing } from '../data/apps';
import { AppImage } from './AppImage';

interface AppPreviewMediaProps {
  app: AppListing;
  className?: string;
}

/**
 * Renders the Play Store preview graphic cleanly:
 * - For 16:9 widescreen Play Store feature graphics (Kelola, Arisan, IniApa, Fullscreen Browser),
 *   displays the full graphic with balanced framing.
 * - For apps whose Play Store gallery uses portrait mobile screenshots (Tory),
 *   frames 3 phone screenshots side-by-side on a matching warm studio canvas so zero UI text is cropped.
 */
export function AppPreviewMedia({ app, className = '' }: AppPreviewMediaProps) {
  const media = getPlayStoreMedia(app.packageId, app.bannerUrl);

  if (media.portraitShowcase && media.screenshots.length >= 2) {
    const trio = media.screenshots.slice(0, 3);
    return (
      <div
        className={`w-full h-full flex items-center justify-center gap-3 sm:gap-4 px-5 py-4 overflow-hidden ${className}`}
        style={{ backgroundColor: media.showcaseBg || '#F5F5F4' }}
      >
        {trio.map((shotUrl, idx) => (
          <div
            key={shotUrl}
            className={`h-full max-h-[240px] aspect-[9/16] rounded-xl overflow-hidden shadow-md border border-black/10 bg-white shrink-0 transition-transform duration-300 ${
              idx === 1 ? 'scale-[1.03] z-10' : 'opacity-95'
            }`}
          >
            <AppImage
              src={shotUrl}
              alt={`Tangkapan layar ${idx + 1} ${app.title}`}
              title={app.title}
              accent={app.iconAccent}
              className="w-full h-full object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <AppImage
      src={app.bannerUrl}
      alt={`Pratinjau Google Play ${app.title}`}
      title={app.title}
      accent={app.iconAccent}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

interface AppIconBadgeProps {
  app: AppListing;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export function AppIconBadge({ app, size = 'md' }: AppIconBadgeProps) {
  const media = getPlayStoreMedia(app.packageId, app.bannerUrl);
  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 rounded-lg'
      : size === 'xl'
        ? 'w-14 h-14 rounded-2xl'
        : size === 'lg'
          ? 'w-12 h-12 rounded-xl'
          : 'w-10 h-10 rounded-xl';

  if (media.iconUrl) {
    return (
      <div
        className={`${sizeClass} overflow-hidden border border-black/10 bg-white shrink-0 shadow-xs`}
      >
        <AppImage
          src={media.iconUrl}
          alt={`Ikon resmi ${app.title}`}
          title={app.title}
          accent={app.iconAccent}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} flex items-center justify-center text-white font-display font-bold text-xs shrink-0`}
      style={{ backgroundColor: app.iconAccent }}
    >
      {app.title.slice(0, 2).toUpperCase()}
    </div>
  );
}
