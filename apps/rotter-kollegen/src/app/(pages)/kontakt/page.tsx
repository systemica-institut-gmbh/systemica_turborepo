"use client";

import { AlertCircle, CheckCircle, Mail, MessagesSquare, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";

import { Button } from "@repo/ui-shadcn/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui-shadcn/card";
import { Input } from "@repo/ui-shadcn/input";
import { Label } from "@repo/ui-shadcn/label";
import { Textarea } from "@repo/ui-shadcn/text-area";
import { Heading, Text } from "@/components/ui/typography";

interface ContactInfo {
    icon: React.ReactNode;
    title: string;
    description: string;
    value: string;
    href: string;
    badge?: string;
}

const contactInfo: ContactInfo[] = [
    {
        icon: <Mail className="size-6" />,
        title: "Email",
        description: "Schreiben Sie uns jederzeit an",
        value: "kontakt@psydot.de",
        href: "mailto:kontakt@psydot.de",
    },
    {
        icon: <Phone className="size-6" />,
        title: "Telefon",
        description: "Mo – Mi, 13:00 – 14:00 Uhr",
        value: "+49 1522 244 9765",
        href: "tel:+4915222449765",
    },
    {
        icon: <MessagesSquare className="size-6" />,
        title: "Terminanfrage",
        description: "Nutzen Sie unser Kontaktformular",
        value: "Formular ausfüllen",
        href: "#contact-form",
    },
];

export default function KontaktPage() {
    const [formData, setFormData] = useState({
        anrede: "",
        vorname: "",
        nachname: "",
        telefon: "",
        email: "",
        standort: "",
        leistung: "",
        nachricht: "",
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    // Form validation
    const validateField = (field: string, value: string) => {
        switch (field) {
            case "email":
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return !value ? "E-Mail ist erforderlich" : !emailRegex.test(value) ? "Ungültige E-Mail-Adresse" : "";
            case "telefon":
                return !value ? "Telefonnummer ist erforderlich" : value.length < 10 ? "Telefonnummer zu kurz" : "";
            case "anrede":
            case "vorname":
            case "nachname":
            case "standort":
            case "leistung":
                return !value ? "Dieses Feld ist erforderlich" : "";
            default:
                return "";
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const requiredFields = ["anrede", "vorname", "nachname", "telefon", "email", "standort", "leistung"];

        requiredFields.forEach((field) => {
            const error = validateField(field, formData[field as keyof typeof formData]);
            if (error) newErrors[field] = error;
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Phone number validation
    const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const sanitized = value.replace(/[^0-9\s\-\(\)\+]/g, "");
        setFormData((prev) => ({ ...prev, telefon: sanitized }));

        // Clear error on input
        if (errors.telefon) {
            setErrors((prev) => ({ ...prev, telefon: "" }));
        }
    };

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));

        // Clear error on input
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 2000));
        const success = Math.random() > 0.3;
        setSubmitStatus(success ? "success" : "error");
        setIsSubmitting(false);

        if (success) {
            setFormData({
                anrede: "",
                vorname: "",
                nachname: "",
                telefon: "",
                email: "",
                standort: "",
                leistung: "",
                nachricht: "",
            });
            setErrors({});
        }
    };

    return (
        <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
            <div className="space-y-6 text-center">
                <div className="space-y-10">
                    {/* Header */}
                    <div className="text-center">
                        <Heading level="h1" className="mb-4">
                            Kontakt
                        </Heading>
                        <Text variant="body" className="mx-auto max-w-2xl">
                            Sie suchen psychologischen Beistand? Wir freuen uns auf Ihre Mitteilung und nehmen für eine
                            Terminvereinbarung gerne mit Ihnen Kontakt auf.
                        </Text>
                    </div>

                    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
                        {/* Contact Information */}
                        <div className="space-y-6 text-left">
                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <Card key={index} className="border-0 shadow-none">
                                        <CardContent className="p-6">
                                            <div className="flex items-start gap-4">
                                                <div className="text-primary flex flex-shrink-0 items-start justify-start pt-1">
                                                    {info.icon}
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-2 flex items-center gap-2">
                                                        <Heading level="h4" weight="semibold">
                                                            {info.title}
                                                        </Heading>
                                                        {info.badge && (
                                                            <span className="bg-primary/10 text-primary px-2 py-1 text-sm font-medium">
                                                                {info.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <Text variant="body" className="mb-2">
                                                        {info.description}
                                                    </Text>
                                                    <a
                                                        href={info.href}
                                                        className="text-primary text-sm font-medium transition-colors hover:opacity-80 md:text-base"
                                                    >
                                                        {info.value}
                                                    </a>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}

                                {/* Emergency Section with same spacing */}
                                <Card className="border-0 shadow-none">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex flex-shrink-0 items-start justify-start pt-1 text-red-600 dark:text-red-400">
                                                <AlertCircle className="size-6" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="mb-2 flex items-center gap-2">
                                                    <Heading
                                                        level="h4"
                                                        weight="semibold"
                                                        className="text-red-800 dark:text-red-200"
                                                    >
                                                        Notfall
                                                    </Heading>
                                                </div>
                                                <Text variant="body" className="mb-2 text-red-700 dark:text-red-300">
                                                    Bei akuten Krisen wenden Sie sich an:
                                                </Text>
                                                <Text
                                                    variant="body"
                                                    weight="medium"
                                                    className="text-red-700 dark:text-red-300"
                                                >
                                                    Notfallnummer 112 oder Telefonseelsorge 0800 111 0 111
                                                </Text>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <Card className="border-0 bg-transparent shadow-none" id="contact-form">
                            <CardContent className="p-0 text-left">
                                <div className="mb-6">
                                    <Heading level="h3" weight="semibold" className="mb-2 text-left">
                                        Nachricht senden
                                    </Heading>
                                    <Text variant="body" className="text-left">
                                        Für die Kontaktaufnahme benötigen wir folgende Angaben von Ihnen. Wir melden uns
                                        zeitnah bei Ihnen zurück.
                                    </Text>
                                </div>
                                <div className="space-y-6">
                                    {/* Personal Information Section */}
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="anrede"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Anrede *
                                                </Label>
                                                <div className="relative">
                                                    <select
                                                        id="anrede"
                                                        value={formData.anrede}
                                                        onChange={(e) => handleInputChange("anrede", e.target.value)}
                                                        className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary h-10 w-full appearance-none rounded-md border px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-1 md:text-base ${errors.anrede ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                        required
                                                        aria-describedby={errors.anrede ? "anrede-error" : undefined}
                                                    >
                                                        <option value="">Anrede wählen</option>
                                                        <option value="herr">Herr</option>
                                                        <option value="frau">Frau</option>
                                                        <option value="andere">Andere</option>
                                                    </select>
                                                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
                                                </div>
                                                {errors.anrede && (
                                                    <p id="anrede-error" className="text-sm text-red-600" role="alert">
                                                        {errors.anrede}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="vorname"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Vorname *
                                                </Label>
                                                <Input
                                                    id="vorname"
                                                    value={formData.vorname}
                                                    onChange={(e) => handleInputChange("vorname", e.target.value)}
                                                    placeholder="Ihr Vorname"
                                                    className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.vorname ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                    required
                                                    aria-describedby={errors.vorname ? "vorname-error" : undefined}
                                                />
                                                {errors.vorname && (
                                                    <p id="vorname-error" className="text-sm text-red-600" role="alert">
                                                        {errors.vorname}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="nachname"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Nachname *
                                                </Label>
                                                <Input
                                                    id="nachname"
                                                    value={formData.nachname}
                                                    onChange={(e) => handleInputChange("nachname", e.target.value)}
                                                    placeholder="Ihr Nachname"
                                                    className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.nachname ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                    required
                                                    aria-describedby={errors.nachname ? "nachname-error" : undefined}
                                                />
                                                {errors.nachname && (
                                                    <p
                                                        id="nachname-error"
                                                        className="text-sm text-red-600"
                                                        role="alert"
                                                    >
                                                        {errors.nachname}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Contact Information Section */}
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="telefon"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Telefon *
                                                </Label>
                                                <Input
                                                    id="telefon"
                                                    type="tel"
                                                    value={formData.telefon}
                                                    onChange={handlePhoneInput}
                                                    placeholder="Ihre Telefonnummer"
                                                    className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.telefon ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                    required
                                                    aria-describedby={errors.telefon ? "telefon-error" : undefined}
                                                />
                                                {errors.telefon && (
                                                    <p id="telefon-error" className="text-sm text-red-600" role="alert">
                                                        {errors.telefon}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="email"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    E-Mail *
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                                    placeholder="Ihre E-Mail-Adresse"
                                                    className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                    required
                                                    aria-describedby={errors.email ? "email-error" : undefined}
                                                />
                                                {errors.email && (
                                                    <p id="email-error" className="text-sm text-red-600" role="alert">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label
                                                htmlFor="standort"
                                                className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                            >
                                                Gewünschter Standort *
                                            </Label>
                                            <Input
                                                id="standort"
                                                value={formData.standort}
                                                onChange={(e) => handleInputChange("standort", e.target.value)}
                                                placeholder="Ulm, Stuttgart oder Karlsruhe"
                                                className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.standort ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                required
                                                aria-describedby={errors.standort ? "standort-error" : undefined}
                                            />
                                            {errors.standort && (
                                                <p id="standort-error" className="text-sm text-red-600" role="alert">
                                                    {errors.standort}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Service Request Section */}
                                    <div className="space-y-4">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="leistung"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Gewünschte Leistung *
                                                </Label>
                                                <Input
                                                    id="leistung"
                                                    value={formData.leistung}
                                                    onChange={(e) => handleInputChange("leistung", e.target.value)}
                                                    placeholder="Gewünschte Leistung eingeben"
                                                    className={`border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary text-sm md:text-base ${errors.leistung ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`}
                                                    required
                                                    aria-describedby={
                                                        errors.leistung ? "leistung-error" : "leistung-help"
                                                    }
                                                />
                                                {errors.leistung && (
                                                    <p
                                                        id="leistung-error"
                                                        className="text-sm text-red-600"
                                                        role="alert"
                                                    >
                                                        {errors.leistung}
                                                    </p>
                                                )}
                                                <div id="leistung-help">
                                                    <Text variant="caption" weight="medium">
                                                        Verfügbare Leistungen:{" "}
                                                    </Text>
                                                    <Text variant="caption">
                                                        Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges
                                                    </Text>
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label
                                                    htmlFor="nachricht"
                                                    className="text-secondary-text text-semi-bold text-left text-sm md:text-base"
                                                >
                                                    Ihre Nachricht an uns
                                                </Label>
                                                <Textarea
                                                    id="nachricht"
                                                    value={formData.nachricht}
                                                    onChange={(e) => handleInputChange("nachricht", e.target.value)}
                                                    placeholder="Teilen Sie uns weitere Details zu Ihrem Anliegen mit..."
                                                    rows={4}
                                                    className="border-border bg-gray-50/bg-gray-900 focus:border-primary focus:ring-primary resize-none text-sm md:text-base"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Status Messages */}
                                    {submitStatus === "success" && (
                                        <div
                                            className="flex items-center gap-2 border border-green-200 bg-green-50 p-3 dark:border-green-800 dark:bg-green-950"
                                            role="alert"
                                            aria-live="polite"
                                        >
                                            <CheckCircle className="size-6 text-green-600 dark:text-green-400" />
                                            <Text
                                                variant="body"
                                                weight="medium"
                                                className="text-green-800 dark:text-green-200"
                                            >
                                                Nachricht erfolgreich gesendet! Wir melden uns bald bei Ihnen.
                                            </Text>
                                        </div>
                                    )}

                                    {submitStatus === "error" && (
                                        <div
                                            className="flex items-center gap-2 border border-red-200 bg-red-50 p-3 dark:border-red-800 dark:bg-red-950"
                                            role="alert"
                                            aria-live="polite"
                                        >
                                            <AlertCircle className="size-6 text-red-600 dark:text-red-400" />
                                            <Text
                                                variant="body"
                                                weight="medium"
                                                className="text-red-800 dark:text-red-200"
                                            >
                                                Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.
                                            </Text>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <Button
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                        size="custom"
                                        className="text-md w-full md:text-base"
                                        aria-describedby="submit-status"
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center gap-4">
                                                <div className="h-4 w-4 animate-spin border-2 border-current border-t-transparent" />
                                                <span>Nachricht wird gesendet...</span>
                                            </div>
                                        ) : (
                                            "Jetzt Kontakt aufnehmen"
                                        )}
                                    </Button>

                                    <div id="submit-status" className="sr-only" aria-live="polite">
                                        {isSubmitting ? "Formular wird übermittelt" : "Formular bereit zum Absenden"}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
