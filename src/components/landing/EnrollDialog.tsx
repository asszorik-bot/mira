import { useEffect, useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FORMATS, formatTenge, type FormatId } from "@/lib/course";
import { cn } from "@/lib/utils";

interface EnrollDialogProps {
  open: boolean;
  formatId: FormatId;
  onOpenChange: (open: boolean) => void;
  onFormatChange: (id: FormatId) => void;
}

export function EnrollDialog({ open, formatId, onOpenChange, onFormatChange }: EnrollDialogProps) {
  const [attempted, setAttempted] = useState(false);

  useEffect(() => {
    if (!open) setAttempted(false);
  }, [open]);

  const selected = FORMATS.find((f) => f.id === formatId);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Nothing is sent anywhere yet: the form and payment are not connected.
    setAttempted(true);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Запись на курс</DialogTitle>
          <DialogDescription>
            Выберите формат и оставьте контакты — дальше переход к оплате.
          </DialogDescription>
        </DialogHeader>

        <div
          role="note"
          className="flex gap-3 rounded-2xl border border-blue/25 bg-secondary p-3 text-sm text-secondary-foreground"
        >
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            Демо-режим: приём заявок и онлайн-оплата ещё не подключены. Данные из этой формы никуда
            не отправляются.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <fieldset className="space-y-2">
            <legend className="mb-2 text-sm font-semibold">Формат обучения</legend>
            {FORMATS.map((f) => (
              <label
                key={f.id}
                className={cn(
                  "grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border p-3 transition-colors",
                  f.id === formatId ? "border-primary bg-accent" : "border-border hover:bg-muted",
                )}
              >
                <input
                  type="radio"
                  name="format"
                  value={f.id}
                  checked={f.id === formatId}
                  onChange={() => onFormatChange(f.id)}
                  className="size-4 accent-(--primary)"
                />
                <span className="min-w-0 text-sm font-semibold">{f.name}</span>
                <span className="text-right text-sm">
                  <span className="mr-2 text-muted-foreground line-through">
                    {formatTenge(f.oldPrice)}
                  </span>
                  <span className="font-bold">{formatTenge(f.price)}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="enroll-name">Ваше имя</Label>
              <Input id="enroll-name" name="name" autoComplete="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="enroll-phone">Телефон / WhatsApp</Label>
              <Input
                id="enroll-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+7"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-strong px-6 py-3.5 text-base font-bold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
          >
            Перейти к оплате{selected ? ` · ${formatTenge(selected.price)}` : ""}
          </button>

          {attempted && (
            <p role="alert" className="rounded-2xl bg-accent p-3 text-sm text-accent-foreground">
              Заявка не отправлена и оплата не прошла: форма пока работает как демонстрация. Когда
              подключим приём заявок и оплату, эта кнопка откроет страницу оплаты.
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
