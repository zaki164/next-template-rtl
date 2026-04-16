"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  File02Icon,
  Clock01Icon,
  Dollar01Icon,
  Settings01Icon,
  SentIcon,
} from "@hugeicons/core-free-icons"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import arTranslations from "@/messages/ar.json"
import enTranslations from "@/messages/en.json"

interface RequestQuoteFormProps {
  locale?: "ar" | "en"
}

export function RequestQuoteForm({ locale = "ar" }: RequestQuoteFormProps) {
  const t = locale === "ar" ? arTranslations.requestQuote : enTranslations.requestQuote
  const isRTL = locale === "ar"

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    projectType: "",
    budgetRange: "",
    message: "",
  })

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    toast.success(t.toast.success)
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      projectType: "",
      budgetRange: "",
      message: "",
    })
  }

  const features = [
    {
      icon: File02Icon,
      title: t.features.detailedQuote.title,
      description: t.features.detailedQuote.description,
    },
    {
      icon: Clock01Icon,
      title: t.features.quickResponse.title,
      description: t.features.quickResponse.description,
    },
    {
      icon: Dollar01Icon,
      title: t.features.transparentPricing.title,
      description: t.features.transparentPricing.description,
    },
    {
      icon: Settings01Icon,
      title: t.features.flexibleOptions.title,
      description: t.features.flexibleOptions.description,
    },
  ]

  const projectTypes = [
    { value: "website", label: t.projectTypes.website },
    { value: "mobileApp", label: t.projectTypes.mobileApp },
  ]

  return (
    <div
      className="w-full"
      dir={isRTL ? "rtl" : "ltr"}
      data-lang={locale}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        {/* Features Section */}
        <div className="flex flex-col gap-4 order-2 lg:order-1">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex gap-4 rounded-xl border border-border/50 bg-card p-4 transition-colors hover:bg-card/80"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                <HugeiconsIcon
                  icon={feature.icon}
                  className="size-5 text-amber-500"
                  strokeWidth={2}
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form Section */}
        <div className="rounded-xl border border-border/50 bg-card p-6 order-1 lg:order-2">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Row 1: Full Name & Phone */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="fullName" className="text-foreground">
                  {t.form.fullName} <span className="text-amber-500">*</span>
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder={t.form.fullNamePlaceholder}
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="h-10 border-border/50 bg-background/50 placeholder:text-muted-foreground/60 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone" className="text-foreground">
                  {t.form.phone} <span className="text-amber-500">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={t.form.phonePlaceholder}
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="h-10 border-border/50 bg-background/50 placeholder:text-muted-foreground/60 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20"
                />
              </div>
            </div>

            {/* Row 2: Email & Project Type */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-foreground">
                  {t.form.email} <span className="text-amber-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t.form.emailPlaceholder}
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="h-10 border-border/50 bg-background/50 placeholder:text-muted-foreground/60 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="projectType" className="text-foreground">
                  {t.form.projectType} <span className="text-amber-500">*</span>
                </Label>
                <Select
                  required
                  value={formData.projectType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, projectType: value })
                  }
                >
                  <SelectTrigger className="h-10 w-full border-border/50 bg-background/50 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20">
                    <SelectValue placeholder={t.form.projectTypePlaceholder} />
                  </SelectTrigger>
                  <SelectContent data-lang={locale} dir={isRTL ? "rtl" : "ltr"}>
                    {projectTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 3: Budget Range */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="budgetRange" className="text-foreground">
                {t.form.budgetRange} <span className="text-amber-500">*</span>
              </Label>
              <Input
                id="budgetRange"
                type="text"
                placeholder={t.form.budgetRangePlaceholder}
                required
                value={formData.budgetRange}
                onChange={(e) =>
                  setFormData({ ...formData, budgetRange: e.target.value })
                }
                className="h-10 border-border/50 bg-background/50 placeholder:text-muted-foreground/60 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20"
              />
            </div>

            {/* Row 4: Message */}
            <div className="flex flex-col gap-2">
              <Label htmlFor="message" className="text-foreground">
                {t.form.message} <span className="text-amber-500">*</span>
              </Label>
              <Textarea
                id="message"
                placeholder={t.form.messagePlaceholder}
                required
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="min-h-24 resize-none border-border/50 bg-background/50 placeholder:text-muted-foreground/60 focus-visible:border-amber-500/50 focus-visible:ring-amber-500/20"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="h-11 w-full gap-2 bg-amber-500 text-black font-medium hover:bg-amber-400 focus-visible:ring-amber-500/20"
            >
              <HugeiconsIcon icon={SentIcon} className="size-4" strokeWidth={2} />
              {t.form.submit}
            </Button>

            {/* Privacy Notice */}
            <p className="text-center text-xs text-muted-foreground leading-relaxed">
              {t.form.privacyNotice}
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
