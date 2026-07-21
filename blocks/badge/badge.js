/**
 * AEM Edge Delivery Services block for Universal Editor.
 * Expected authored rows (in model order):
 * label, shape, size, tone, appearance, avatar, avatarAlt.
 */
export default function decorate(block) {
  const rows = [...block.children];
  const valueAt = (index) => rows[index]?.textContent?.trim() || '';

  const label = valueAt(0) || 'Label';
  const shape = valueAt(1) || 'label';
  const size = valueAt(2) || 'large';
  const tone = valueAt(3) || 'blue';
  const appearance = valueAt(4) || 'solid';

  const avatarPicture = rows[5]?.querySelector('picture');
  const avatarImage = rows[5]?.querySelector('img');
  const avatarAlt = valueAt(6);

  const badge = document.createElement('span');
  badge.className = [
    'badge-component',
    `badge-component--${shape}`,
    `badge-component--${size}`,
    `badge-component--${tone}`,
    `badge-component--${appearance}`,
  ].join(' ');

  if (avatarPicture || avatarImage) {
    const avatar = document.createElement('span');
    avatar.className = 'badge-component__avatar';
    const media = avatarPicture || avatarImage;
    const clonedMedia = media.cloneNode(true);
    const img = clonedMedia.matches?.('img') ? clonedMedia : clonedMedia.querySelector('img');
    if (img) img.alt = avatarAlt || '';
    avatar.append(clonedMedia);
    badge.append(avatar);
  }

  const text = document.createElement('span');
  text.className = 'badge-component__text';
  text.textContent = label;
  badge.append(text);

  block.replaceChildren(badge);
}
