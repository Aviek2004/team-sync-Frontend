import { useRef } from "react";
import { useSelector } from "react-redux";
import { Camera, Loader2 } from "lucide-react";
import Avatar from "../../../../shared/ui/Avatar";
import { useAvatarUpload } from "../../hooks/useAvatarUpload";

const AvatarUpload = () => {
  let { employee } = useSelector((store) => store.auth);
  let { handleFile, isUploading } = useAvatarUpload();
  let inputRef = useRef(null);

  return (
    <div className="relative size-24 shrink-0">
      <Avatar name={employee?.name} src={employee?.avatar} size="lg" />

      <button
        type="button"
        aria-label="Change profile photo"
        title="Change profile photo"
        disabled={isUploading}
        onClick={() => inputRef.current?.click()}
        className="absolute -bottom-2 -right-2 flex size-9 items-center justify-center rounded-lg bg-[var(--accent)] text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-wait"
      >
        {isUploading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Camera size={16} />
        )}
      </button>

      <input
        ref={inputRef}
        type="file"
        aria-label="Profile photo file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
};

export default AvatarUpload;
