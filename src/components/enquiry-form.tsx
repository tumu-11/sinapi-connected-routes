import { useLanguage } from "@/lib/language";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { services, type ServiceId } from "@/lib/content";
import { enquirySchema } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const initialValues = { name: "", email: "", phone: "", message: "", trap: "" };

export function EnquiryForm({ initialService }: { initialService?: ServiceId | undefined }) {
  const { t, language } = useLanguage();
  const [service, setService] = useState<ServiceId | "general">(initialService ?? "general");
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [reference, setReference] = useState("");
  const save = useServerFn(submitEnquiry);
  const mutation = useMutation({ mutationFn: save });

  const update = (field: keyof typeof initialValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => { const next = { ...current }; delete next[field]; return next; });
    setFormError("");
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = enquirySchema.safeParse({ service, ...values });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (result) => {
          if (result.ok) { setReference(result.id); setFormError(""); }
          else setFormError(result.message);
        },
        onError: () => setFormError("The enquiry could not be sent. Your entries are still here; please try again or use the published contact links."),
      },
    );
  };

  if (reference) {
    const selected = services.find((item) => item.id === service)?.name ?? "General enquiry";
    return (
      <div className="tactile-panel rounded-2xl p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-12 text-success" aria-hidden="true" />
        <h2 className="mt-5 font-display text-4xl">{t("Your enquiry is stored.")}</h2>
        <p className="mx-auto mt-3 max-w-md leading-7 text-muted-foreground">{language === "fr" ? "Votre message est reçu. Conservez cette référence :" : `Your ${selected.toLowerCase()} message has been received. Keep this reference for your records:`}</p>
        <code className="mt-5 block rounded-lg bg-muted p-3 text-sm break-all">{reference}</code>
        <button type="button" className="tactile-button mt-7 bg-primary text-primary-foreground" onClick={() => { setValues(initialValues); setReference(""); setService("general"); }}>{t("Send another enquiry")}</button>
      </div>
    );
  }

  const fieldError = (name: string) =>{t("errors[name] ?")}<p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-destructive" role="alert">{t(errors[name] ?? "")}</p> : null;
  const describedBy = (name: string) => errors[name] ? `${name}-error` : undefined;

  return (
    <form onSubmit={onSubmit} noValidate className="tactile-panel rounded-2xl p-5 sm:p-8" aria-label="Service enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-2 block text-sm font-bold">{t("Which service can help?")}</label>
          <Select value={service} onValueChange={(value) => setService(value as ServiceId | "general")}>
            <SelectTrigger id="service" className="field-recessed h-12 text-base"><SelectValue placeholder="Choose a service" /></SelectTrigger>
            <SelectContent className="rounded-lg p-1">
              <SelectItem value="general" className="min-h-11">{t("General enquiry")}</SelectItem>
              {services.map((item) => <SelectItem key={item.id} value={item.id} className="min-h-11">{t(item.name)}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-bold">{t("Name")}</label>
          <input id="name" name="name" autoComplete="name" maxLength={100} value={values.name} onChange={(e) => update("name", e.target.value)} className="field-recessed" aria-invalid={Boolean(errors["name"])} aria-describedby={describedBy("name")} placeholder={t("Your full name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-bold">{t("Email")}</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={255} value={values.email} onChange={(e) => update("email", e.target.value)} className="field-recessed" aria-invalid={Boolean(errors["email"])} aria-describedby={describedBy("email")} placeholder="you@example.com" />
          {fieldError("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="phone" className="mb-2 block text-sm font-bold">{t("Phone")}<span className="font-normal text-muted-foreground">{t("(optional)")}</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} value={values.phone} onChange={(e) => update("phone", e.target.value)} className="field-recessed" aria-invalid={Boolean(errors["phone"])} aria-describedby={describedBy("phone")} placeholder={t("Include your country code")} />
          {fieldError("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-bold">{t("How can SINAPI help?")}</label>
          <textarea id="message" name="message" rows={5} maxLength={1500} value={values.message} onChange={(e) => update("message", e.target.value)} className="field-recessed min-h-36 resize-y" aria-invalid={Boolean(errors["message"])} aria-describedby={describedBy("message")} placeholder={t("Share your destination, transaction, shipment, wholesale or recruitment question.")} />
          <div className="flex items-start justify-between gap-4"><div>{fieldError("message")}</div><span className="mt-1.5 shrink-0 text-xs text-muted-foreground">{values.message.length}/1500</span></div>
        </div>
      </div>
      <div className="absolute left-[-10000px]" aria-hidden="true"><label htmlFor="company-site">{t("Leave this field empty")}</label><input id="company-site" tabIndex={-1} autoComplete="off" value={values.trap} onChange={(e) => update("trap", e.target.value)} /></div>
      {formError ? <p className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm font-semibold text-destructive" role="alert">{t(formError)}</p> : null}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-5 text-muted-foreground">{t("Your message is stored privately. Do not include passwords, PINs or full payment details.")}</p>
        <button type="submit" disabled={mutation.isPending} className="tactile-button shrink-0 bg-primary text-primary-foreground disabled:cursor-wait disabled:opacity-65">
          {mutation.isPending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />{t(":")}<Send className="size-4" aria-hidden="true" />}
          {t(mutation.isPending ? "Storing enquiry…" : "Send enquiry")}
        </button>
      </div>
    </form>
  );
}
