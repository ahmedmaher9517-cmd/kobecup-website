import { BrandMark } from "@/components/brand-mark";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center space-y-5">
      <div className="flex justify-center">
        <BrandMark size="md" />
      </div>
      <p className="text-sm tracking-[0.3em] opacity-60">404</p>
      <h1 className="text-3xl font-bold">الصفحة مش موجودة</h1>
      <p className="opacity-70">يمكن الرابط اتغيّر أو المنتج اتشال.</p>
      <div className="flex gap-3 justify-center">
        <ButtonLink href="/shop">تصفّح المتجر</ButtonLink>
        <ButtonLink href="/" variant="outline">
          الرئيسية
        </ButtonLink>
      </div>
    </div>
  );
}
