import { ModeToggle } from "@/components/mode-toggle"
import { RequestQuoteForm } from "@/components/request-quote-form"

export default function RequestQuotePage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl" data-lang="ar">
      <header className="flex justify-start p-4">
        <ModeToggle />
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-foreground">طلب عرض سعر</h1>
          <p className="mt-2 text-muted-foreground">
            احصل على عرض سعر مخصص لمشروعك
          </p>
        </div>
        <div className="mx-auto max-w-4xl">
          <RequestQuoteForm locale="ar" />
        </div>
      </main>
    </div>
  )
}
