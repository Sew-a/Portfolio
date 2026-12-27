import { useState } from "react";
import "./Avatar.scss";

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
}

/**
 * User avatar image, falling back to the first letter of the name. Also falls back when the
 * image fails to load: the backend deletes replaced avatars, so older messages can hold dead links.
 */
const Avatar: React.FC<AvatarProps> = ({ name, src, size = "md" }) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <span className={`avatar avatar--${size}`} aria-hidden="true">
      {src && src !== failedSrc ? (
        <img src={src} alt="" className="avatar__img" onError={() => setFailedSrc(src)} />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </span>
  );
};

export default Avatar;
