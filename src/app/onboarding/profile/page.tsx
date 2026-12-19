"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AuthShell } from "@/components/auth/AuthShell";
import { IconWarning14 } from "@/components/icons/IconWarning14";
import { IconWarning16 } from "@/components/icons/IconWarning16";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useAppState } from "@/lib/app-state";
import { TAKEN_USERNAMES, USERNAME_SUGGESTIONS } from "@/lib/mock-data";
import { useGuard } from "@/lib/use-guard";
import styles from "./profile.module.css";
import { lazyOverlay } from "@/components/ui/lazy";
import { Icon } from "@/components/ui/Icon";

// Loaded on first upload, not with the page.
const CropModal = lazyOverlay(() => import("@/components/profile/CropModal").then((m) => m.CropModal));

type PhotoError = null | "required" | "too-large";
const MAX_BYTES = 5 * 1024 * 1024;

/**
 * L7 / L9 — 3f Profile Completion: 1:1583 empty · 1:1842 filled · 1:2654 username taken ·
 * 1:1704 photo required · 1:1680 file too large · 1:1888 PRO-002 (photo set). L8 crop modal on top.
 */
export default function ProfilePage() {
  const router = useRouter();
  const { state, update } = useAppState();
  const ready = useGuard((s) => s.loggedIn, "/login");
  const [first, setFirst] = useState(state.profile.firstName);
  const [last, setLast] = useState(state.profile.lastName);
  const [username, setUsername] = useState(state.profile.username);
  const [photo, setPhoto] = useState<string | null>(state.profile.photo);
  const [photoError, setPhotoError] = useState<PhotoError>(null);
  const [taken, setTaken] = useState(false);
  const [cropSrc, setCropSrc] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function pickFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type) || file.size > MAX_BYTES) {
      setPhotoError("too-large");
      return;
    }
    setPhotoError(null);
    setCropSrc(URL.createObjectURL(file));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const u = username.trim().toLowerCase();
    if (TAKEN_USERNAMES.includes(u)) {
      setTaken(true);
      return;
    }
    if (!photo) {
      setPhotoError("required");
      return;
    }
    update({ profile: { firstName: first.trim(), lastName: last.trim(), username: u, photo } });
    router.push("/onboarding/website");
  }

  if (!ready) return null;
  const filled = first.trim() && last.trim() && username.trim();
  const variant = photoError ? "muted" : photo ? "purple" : "primary";

  return (
    <>
      <AuthShell overlay="strong" figmaTop={222} width={440} variant="profile" className={styles.card}>
        <form onSubmit={submit} noValidate className={styles.form}>
          <h1 className={styles.title}>Complete your profile</h1>
          <p className={styles.subtitle}>This is how fans will see you.</p>

          <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="visually-hidden" tabIndex={-1} aria-label="Choose a profile photo" onChange={pickFile} />
          {photo ? (
            <div className={styles.photoGroup}>
              <div className={styles.avatarFrame}>
                {/* eslint-disable-next-line @next/next/no-img-element -- user's cropped photo (data URL) */}
                <img src={photo} alt="Your profile photo" className={styles.avatarPhoto} />
              </div>
              <button type="button" className={`${styles.replace} hit44`} onClick={() => fileRef.current?.click()}>
                Replace Photo
              </button>
            </div>
          ) : (
            <button
              type="button"
              className={styles.avatarButton}
              aria-label="Upload profile photo"
              aria-describedby={photoError ? "photo-error" : undefined}
              onClick={() => fileRef.current?.click()}
            >
              { }
              <Icon src={photoError ? "/icons/avatar-placeholder-90-error.svg" : "/icons/avatar-placeholder-90.svg"} size={90} />
              <span className={styles.plus} aria-hidden="true">
                +
              </span>
            </button>
          )}
          {photoError && (
            <p id="photo-error" role="alert" className={`${styles.photoError} ${photoError === "too-large" ? styles.photoErrorWide : ""}`}>
              <IconWarning16 className={styles.photoErrorIcon} />
              <span>{photoError === "required" ? "A profile photo is required" : "This file is too large. Please use a PNG or JPG under 5MB."}</span>
            </p>
          )}

          <div className={styles.nameRow}>
            <div className={styles.field}>
              <label htmlFor="first" className={styles.label}>
                First Name
              </label>
              <TextField id="first" className={styles.input} autoComplete="given-name" placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
            </div>
            <div className={styles.field}>
              <label htmlFor="last" className={styles.label}>
                Last Name
              </label>
              <TextField id="last" className={styles.input} autoComplete="family-name" placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="username" className={styles.label}>
              Username
            </label>
            <TextField
              id="username"
              className={styles.input}
              autoComplete="username"
              placeholder="Choose a username"
              value={username}
              invalid={taken}
              aria-describedby={taken ? "username-error" : "username-url"}
              onChange={(e) => {
                setUsername(e.target.value.replace(/\s/g, ""));
                setTaken(false);
              }}
            />
            {taken && (
              <>
                <p id="username-error" role="alert" className={styles.usernameError}>
                  <IconWarning14 className={styles.photoErrorIcon} />
                  <span>This username is already taken.</span>
                </p>
                <div className={styles.tryRow}>
                  <span className={styles.tryLabel}>Try:</span>
                  {USERNAME_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={styles.chip}
                      onClick={() => {
                        setUsername(s);
                        setTaken(false);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <p id="username-url" className={styles.url}>
            creators.app/{username.trim().toLowerCase() || "username"}
          </p>

          <Button type="submit" font="inter" variant={variant} disabled={!filled || !!photoError}>
            Continue
          </Button>
        </form>
      </AuthShell>

      {cropSrc && (
        <CropModal
          src={cropSrc}
          onCancel={() => setCropSrc(null)}
          onSave={(dataUrl) => {
            setPhoto(dataUrl);
            setPhotoError(null);
            setCropSrc(null);
          }}
        />
      )}
    </>
  );
}
