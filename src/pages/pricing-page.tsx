import { Link } from "@tanstack/react-router";
import { BadgeCheck, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { useSeo } from "@/hooks/use-seo";
import { useLanguage } from "@/i18n/language-context";
import { messages } from "@/i18n/messages";
import { siteConfig } from "@/lib/site-config";

export function PricingPage() {
  const { language } = useLanguage();
  const t = messages[language];

  useSeo({
    title: `${t.pricing.title} — Veriqorn`,
    description: t.pricing.description,
    path: "/pricing",
    language,
    keywords: t.seo.defaultKeywords,
  });

  const contactLink = (subject: string) =>
    `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}`;

  return (
    <div className="space-y-12 pb-16 pt-10 md:space-y-16 md:pt-14">
      <section className="rounded-2xl border border-border/80 bg-hero-glow p-6 shadow-[0_12px_40px_rgba(4,28,56,0.08)] md:p-8">
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl font-bold">{t.pricing.title}</h1>
          <p className="text-muted-foreground">{t.pricing.description}</p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold">{t.pricing.availableTitle}</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {t.pricing.plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={index === 0 ? "flex h-full flex-col border-primary/40" : "flex h-full flex-col"}
            >
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-4 text-3xl font-bold">{plan.price}</div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                {index === 0 ? (
                  <Link
                    to="/docs/$slug"
                    params={{ slug: "quick-start-installation" }}
                    hash=""
                    className={buttonVariants({ className: "w-full" })}
                  >
                    {t.pricing.installCta}
                  </Link>
                ) : siteConfig.contactEmail ? (
                  <a
                    href={contactLink(`Veriqorn: ${plan.name}`)}
                    className={buttonVariants({ variant: "outline", className: "w-full gap-2" })}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {t.pricing.contactCta}
                  </a>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold">{t.pricing.plannedTitle}</h2>
          <p className="max-w-3xl text-muted-foreground">{t.pricing.plannedDescription}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.pricing.planned.map((service) => (
            <Card key={service.name} className="h-full border-dashed">
              <CardHeader className="space-y-3">
                <Badge className="w-fit">{t.pricing.plannedBadge}</Badge>
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <p className="text-sm text-muted-foreground">{t.pricing.note}</p>
    </div>
  );
}
