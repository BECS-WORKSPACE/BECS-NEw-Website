import { useState } from 'react';
import './BorderedIcon.css';

/**
 * BorderedIcon — A reusable bordered icon wrapper for react-icons.
 *
 * @param {React.ElementType} icon - A react-icons component (e.g. FiHome, FiShoppingCart)
 * @param {'square'|'rounded'|'circle'} variant - Border shape variant
 * @param {'xs'|'sm'|'md'|'lg'} size - Overall size of the bordered container
 * @param {'default'|'primary'|'success'|'warning'|'info'|'danger'|'ghost'} color - Color theme
 * @param {number} [badge] - Optional badge count (renders a small badge overlay)
 * @param {function} [onClick] - Click handler
 * @param {string} [className] - Additional CSS classes
 * @param {string} [ariaLabel] - Accessible label
 * @param {boolean} [active] - Active/selected state
 * @param {object} [style] - Additional inline styles
 */
export default function BorderedIcon({
  icon: Icon,
  variant = 'rounded',
  size = 'md',
  color = 'default',
  badge,
  onClick,
  className = '',
  ariaLabel,
  active = false,
  style,
  ...rest
}) {
  const [hovered, setHovered] = useState(false);

  const isInteractive = !!onClick;
  const Tag = isInteractive ? 'button' : 'span';

  return (
    <Tag
      className={[
        'bordered-icon',
        `bordered-icon--${variant}`,
        `bordered-icon--${size}`,
        `bordered-icon--${color}`,
        active && 'bordered-icon--active',
        isInteractive && 'bordered-icon--interactive',
        hovered && 'bordered-icon--hovered',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={ariaLabel}
      type={isInteractive ? 'button' : undefined}
      style={style}
      {...rest}
    >
      {Icon && <Icon className="bordered-icon__svg" />}
      {badge != null && badge > 0 && (
        <span className="bordered-icon__badge">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </Tag>
  );
}

