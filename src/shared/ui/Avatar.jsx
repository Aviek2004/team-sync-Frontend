import { useState } from "react";
import { UserRound } from "lucide-react";
import { getInitials } from "../utils/format";

const SIZES = {
  sm: "size-7 rounded-full text-[10px]",
  md: "size-10 rounded-full text-xs",
  lg: "size-24 rounded-2xl text-3xl",
};

const Avatar = ({ name, src, size = "md" }) => {
  // remember which url failed, so a new photo gets another chance
  const [failedSrc, setFailedSrc] = useState(null);

  if (src && src !== failedSrc) {
    return (
      <img
        src={src}
        alt=""
        onError={() => setFailedSrc(src)}
        className={`${SIZES[size]} shrink-0 object-cover`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${SIZES[size]} flex shrink-0 items-center justify-center bg-[var(--accent)]/15 font-semibold text-[var(--accent)]`}
    >
      {getInitials(name) || <UserRound size="50%" />}
    </div>
  );
};

export default Avatar;
