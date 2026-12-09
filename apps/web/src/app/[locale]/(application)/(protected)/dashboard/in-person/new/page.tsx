"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, buttonVariants } from "@repo/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@repo/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@repo/ui/form";
import { LoadingCircle } from "@repo/ui/icons";
import { Input } from "@repo/ui/input";
import { EmailChipsInput } from "@repo/ui/email-chips-input";
import { createInPersonAttendanceLink } from "@/lib/api/in-person";
import { toast } from "@repo/ui/sonner";
import { Link } from "@/i18n/navigation";
import { TypographyP } from "@repo/ui/typography";
import { useState } from "react";
import { UploadEmailCsv } from "./upload-csv";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";

export default function CreateInPersonAttendanceLinkForm() {
  const t = useTranslations("InPerson.new");
  const common = useTranslations("Common");
  const validation = useTranslations("Validation");
  const locale = useLocale();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [slug, setSlug] = useState<string | null>(null);

  const formSchema = z.object({
    name: z.string().min(2, validation("nameMin")),
    venue: z.string().optional(),
    allowedEmailDomains: z.array(z.string()).default([]),
    allowedEmails: z.array(z.string()).default([]),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      allowedEmailDomains: [],
      allowedEmails: [],
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const timeStamp = new Date().toISOString();
    const res = await createInPersonAttendanceLink({
      ...data,
      date: timeStamp,
      startTime: timeStamp,
    });

    if (res === false) {
      toast.error(t("createError"));
    } else {
      toast.success(t("created"));
      setSlug(res);
    }
    setIsSubmitting(false);
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-full gap-4 mt-6">
      {slug && (
        <Card className="w-full max-w-lg">
          <CardContent className="mt-4 flex items-center justify-between gap-2">
            <TypographyP>{t("createdCard")}</TypographyP>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
              <Button
                variant={"secondary"}
                onClick={async () => {
                  const prefix =
                    locale !== routing.defaultLocale ? `/${locale}` : "";
                  await navigator.clipboard.writeText(
                    `${location.origin}${prefix}/in-person/${slug}`,
                  );
                  toast.success(common("linkCopied"));
                }}
              >
                {common("share")}
              </Button>
              <Link
                href={`/dashboard/in-person/${slug}`}
                className={buttonVariants()}
              >
                {common("view")}
              </Link>
            </div>
          </CardContent>
        </Card>
      )}
      <Card className={"w-full max-w-lg border-none"}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>{t("title")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name={"name"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("eventName")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("eventNamePlaceholder")}
                        defaultValue={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"venue"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("venue")}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t("venuePlaceholder")}
                        defaultValue={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"allowedEmailDomains"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("allowedDomains")}</FormLabel>
                    <FormControl>
                      <EmailChipsInput
                        domainOnly
                        emails={field.value}
                        setEmails={field.onChange}
                      />
                    </FormControl>
                    <FormDescription>
                      {t("allowedDomainsDescription")}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={"allowedEmails"}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("allowedEmails")}</FormLabel>
                    <FormControl>
                      <div>
                        <EmailChipsInput
                          emails={field.value}
                          setEmails={field.onChange}
                        />
                        <TypographyP className="my-2 text-center">
                          {common("or")}
                        </TypographyP>
                        <UploadEmailCsv onComplete={field.onChange} />
                      </div>
                    </FormControl>
                    <FormDescription>
                      {t("allowedEmailsDescription")}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button disabled={isSubmitting}>
                {isSubmitting ? <LoadingCircle /> : common("create")}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
