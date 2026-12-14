"use client";
import { checkInToInPersonEvent } from "@/lib/api/in-person";
import { Button } from "@repo/ui/button";
import { toast } from "@repo/ui/sonner";
import { TypographyP } from "@repo/ui/typography";
import { useEffect, useRef, useState } from "react";
import { QrReader } from "react-qr-reader";
import {
  MediaPermissionsError,
  MediaPermissionsErrorType,
  requestMediaPermissions,
} from "mic-check";
import { LoadingCircle } from "@repo/ui/icons";
import { useTranslations } from "next-intl";

export default function QrCodeScanner() {
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastResult = useRef<string>();
  const t = useTranslations("InPerson.scan");

  useEffect(() => {
    checkMediaPermissions();
  }, []);

  const checkMediaPermissions = () => {
    requestMediaPermissions({ video: true, audio: false })
      .then(() => {})
      .catch((error: MediaPermissionsError) => {
        console.log("MediaOnboardingDialog: ", error);
        if (error.type === MediaPermissionsErrorType.SystemPermissionDenied) {
          setError(t("permissionDenied"));
        } else if (
          error.type === MediaPermissionsErrorType.UserPermissionDenied
        ) {
          setError(t("browserNoCamera"));
        } else if (
          error.type === MediaPermissionsErrorType.CouldNotStartVideoSource
        ) {
          setError(t("cameraBusy"));
        }
      });
  };

  const checkInUser = async (data: { eventId: number; userId: string }) => {
    setIsLoading(true);
    setIsScanning(false);
    const res = await checkInToInPersonEvent({
      ...data,
      checkInTime: new Date().toISOString(),
    });

    if (res === true) {
      toast.success(t("checkedIn"));
    } else if (res === "already_checked_in") {
      toast.error(t("alreadyCheckedIn"));
    } else if (res === "no_permission") {
      toast.error(t("noPermission"));
    } else {
      toast.error(t("error"));
    }

    setIsLoading(false);
  };

  if (isScanning) {
    return (
      <div className="p-4">
        <QrReader
          onResult={(result) => {
            if (!!result) {
              if (lastResult.current === result.getText()) {
                return;
              }

              lastResult.current = result.getText();
              if (!isLoading) {
                checkInUser(
                  JSON.parse(result.getText()) as {
                    eventId: number;
                    userId: string;
                  },
                );
              }
            }
          }}
          constraints={{
            width: 800,
            facingMode: "environment",
          }}
        />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center p-4 gap-4">
      <TypographyP className="text-center">{t("instructions")}</TypographyP>
      {error && <TypographyP className="text-destructive">{error}</TypographyP>}
      <Button onClick={() => setIsScanning(true)} disabled={isLoading}>
        {isLoading ? (
          <>
            <LoadingCircle /> {t("checkingIn")}
          </>
        ) : (
          t("button")
        )}
      </Button>
    </div>
  );
}
