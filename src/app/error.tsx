"use client";

import { Button, ButtonLink } from "@/components/ui/button";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="px-6 py-20 max-w-lg mx-auto text-center space-y-5">
      <h1 className="text-3xl font-bold">حصلت مشكلة</h1>
      <p className="opacity-75">مقدرناش نحمّل الصفحة دلوقتي. جرّب تاني بعد لحظة.</p>
      <div className="flex gap-3 justify-center">
        <Button onClick={reset}>حاول تاني</Button>
        <ButtonLink href="/" variant="outline">
          الرئيسية
        </ButtonLink>
      </div>
    </div>
  );
}
