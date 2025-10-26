"use client";

import { AlertCircle, Mail, MessagesSquare, Phone, ChevronDown } from "lucide-react";
import { useState } from "react";

import { Button } from "@repo/ui-shadcn/button";
import { Card, CardContent } from "@repo/ui-shadcn/card";
import { Input } from "@repo/ui-shadcn/input";
import { Textarea } from "@repo/ui-shadcn/text-area";
import { Heading, Text } from "@/components/ui/typography";
import { terminvereinbarungContent } from "@/config/services";

interface ContactInfo {
    icon: React.ReactNode;
    title: string;
    combinedText: string;
    href: string;
    badge?: string;
}

const contactInfo: ContactInfo[] = [
    {
        icon: <MessagesSquare className="size-6" />,
        title: "Terminanfrage",
        combinedText: "Nutzen Sie unser Kontaktformular zum Ausfüllen.",
        href: "/terminvereinbarung",
    },
    {
        icon: <Mail className="size-6" />,
        title: "Email",
        combinedText: "Schreiben Sie uns jederzeit an kontakt@rotter-kollegen.de.",
        href: "mailto:kontakt@rotter-kollegen.de",
    },
    {
        icon: <Phone className="size-6" />,
        title: "Telefon",
        combinedText: "Sie erreichen uns von Mo – Mi von 13:00 – 14:00 Uhr unter der 0731 718 862 50.",
        href: "tel:+4973171886250",
    },
];

export default function KontaktPage() {
    const [formData, setFormData] = useState({
        vorname: "",
        nachname: "",
        telefon: "",
        email: "",
        kostentraeger: "",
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
            case "vorname":
            case "nachname":
            case "kostentraeger":
            case "standort":
            case "leistung":
                return !value ? "Dieses Feld ist erforderlich" : "";
            default:
                return "";
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        const requiredFields = ["vorname", "nachname", "telefon", "email", "kostentraeger", "standort"];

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
        setSubmitStatus("idle");

        try {
            // Send email via API
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSubmitStatus("success");
                // Clear form on success
                setFormData({
                    vorname: "",
                    nachname: "",
                    telefon: "",
                    email: "",
                    kostentraeger: "",
                    standort: "",
                    leistung: "",
                    nachricht: "",
                });
                setErrors({});

                // Reset success message after 5 seconds
                setTimeout(() => {
                    setSubmitStatus("idle");
                }, 5000);
            } else {
                setSubmitStatus("error");
                console.error("Error sending email:", data.message);

                // Reset error message after 5 seconds
                setTimeout(() => {
                    setSubmitStatus("idle");
                }, 5000);
            }
        } catch (error) {
            setSubmitStatus("error");
            console.error("Error sending email:", error);

            // Reset error message after 5 seconds
            setTimeout(() => {
                setSubmitStatus("idle");
            }, 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderContactText = (info: ContactInfo) => {
        if (info.title === "Email") {
            return (
                <Text variant="body">
                    Schreiben Sie uns jederzeit an{" "}
                    <Text as="span" weight="semibold">
                        kontakt@rotter-kollegen.de
                    </Text>
                </Text>
            );
        } else if (info.title === "Telefon") {
            return (
                <Text variant="body">
                    Mo – Mi, 13:00 – 14:00 Uhr unter{" "}
                    <Text as="span" weight="semibold">
                        0731 718 862 50
                    </Text>
                </Text>
            );
        } else {
            return <Text variant="body">{info.combinedText}</Text>;
        }
    };

    return (
        <div className={"grid w-full space-y-14 overflow-x-hidden md:space-y-24 md:px-24"}>
            <div className="space-y-12">
                <div className="space-y-10">
                    {/* Header */}
                    <div className="space-y-8 text-left">
                        <Heading level="h1" className="mb-4">
                            Terminvereinbarung
                        </Heading>
                        <Text variant="body" className="max-w-2xl space-y-10">
                            Sie suchen psychologische Unterstützung? Wir freuen uns auf Ihre Mitteilung und nehmen für
                            eine Terminvereinbarung mit Ihnen Kontakt auf.
                        </Text>
                    </div>

                    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
                        {/* Contact Form - LEFT SIDE */}
                        <Card className="border-0 bg-transparent shadow-none" id="contact-form">
                            <CardContent className="p-0 text-left">
                                <div className="space-y-10">
                                    {/* Personal Information Section */}
                                    <div className="space-y-8">
                                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                            <div className="space-y-2">
                                                <Text variant="body">Vorname *</Text>
                                                <Input
                                                    id="vorname"
                                                    value={formData.vorname}
                                                    onChange={(e) => handleInputChange("vorname", e.target.value)}
                                                    placeholder="Ihr Vorname"
                                                    className={`!text-md !md:text-paragraph placeholder:!text-md placeholder:!md:text-paragraph !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${errors.vorname ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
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
                                                <Text variant="body">Nachname *</Text>
                                                <Input
                                                    id="nachname"
                                                    value={formData.nachname}
                                                    onChange={(e) => handleInputChange("nachname", e.target.value)}
                                                    placeholder="Ihr Nachname"
                                                    className={`!text-md !md:text-paragraph placeholder:!text-md placeholder:!md:text-paragraph !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${errors.nachname ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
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
                                    <div className="space-y-8">
                                        <div className="grid grid-cols-1 gap-8">
                                            <div className="space-y-2">
                                                <Text variant="body">Telefon *</Text>
                                                <Input
                                                    id="telefon"
                                                    type="tel"
                                                    value={formData.telefon}
                                                    onChange={handlePhoneInput}
                                                    placeholder="Ihre Telefonnummer"
                                                    className={`!text-md !md:text-paragraph placeholder:!text-md placeholder:!md:text-paragraph !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${errors.telefon ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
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
                                                <Text variant="body">E-Mail *</Text>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                                    placeholder="Ihre E-Mail-Adresse"
                                                    className={`!text-md !md:text-paragraph placeholder:!text-md placeholder:!md:text-paragraph !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${errors.email ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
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
                                            <Text variant="body">Ihr Kostenträger *</Text>
                                            <div className="relative">
                                                <select
                                                    id="kostentraeger"
                                                    value={formData.kostentraeger}
                                                    onChange={(e) => handleInputChange("kostentraeger", e.target.value)}
                                                    className={`!text-md !md:text-paragraph w-full appearance-none !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !py-2 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${!formData.kostentraeger ? "text-gray-500" : "text-black"} ${errors.kostentraeger ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
                                                    required
                                                    aria-describedby={
                                                        errors.kostentraeger ? "kostentraeger-error" : undefined
                                                    }
                                                >
                                                    <option value="" disabled hidden>
                                                        Bitte auswählen
                                                    </option>
                                                    <option value="Selbstzahler:in" className="text-black">
                                                        Selbstzahler:in
                                                    </option>
                                                    <option value="Privatversichert" className="text-black">
                                                        Privatversichert
                                                    </option>
                                                    <option value="Heilfürsorge" className="text-black">
                                                        Heilfürsorge
                                                    </option>
                                                </select>
                                                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 transform text-gray-500" />
                                            </div>
                                            {errors.kostentraeger && (
                                                <p
                                                    id="kostentraeger-error"
                                                    className="text-sm text-red-600"
                                                    role="alert"
                                                >
                                                    {errors.kostentraeger}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <Text variant="body">Gewünschter Standort *</Text>
                                            <div className="relative">
                                                <select
                                                    id="standort"
                                                    value={formData.standort}
                                                    onChange={(e) => handleInputChange("standort", e.target.value)}
                                                    className={`!text-md !md:text-paragraph w-full appearance-none !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !py-2 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0 ${!formData.standort ? "text-gray-500" : "text-black"} ${errors.standort ? "!border-b-red-500 focus:!border-b-red-500" : "!border-b-border focus:!border-b-primary"}`}
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
                                                    required
                                                    aria-describedby={errors.standort ? "standort-error" : undefined}
                                                >
                                                    <option value="" disabled hidden>
                                                        Bitte auswählen
                                                    </option>
                                                    <option value="Ulm" className="text-black">
                                                        Ulm
                                                    </option>
                                                    <option value="Stuttgart" className="text-black">
                                                        Stuttgart
                                                    </option>
                                                    <option value="Karlsruhe" className="text-black">
                                                        Karlsruhe
                                                    </option>
                                                </select>
                                                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 transform text-gray-500" />
                                            </div>
                                            {errors.standort && (
                                                <p id="standort-error" className="text-sm text-red-600" role="alert">
                                                    {errors.standort}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Service Request Section */}
                                    <div className="space-y-8">
                                        <div className="space-y-8">
                                            <div className="space-y-2">
                                                <Text variant="body">Ihre Nachricht an uns</Text>
                                                <Textarea
                                                    id="nachricht"
                                                    value={formData.nachricht}
                                                    onChange={(e) => handleInputChange("nachricht", e.target.value)}
                                                    placeholder="Teilen Sie uns weitere Details zu Ihrem Anliegen mit..."
                                                    rows={4}
                                                    className="!border-b-border focus:!border-b-primary !text-md !md:text-paragraph placeholder:!text-md placeholder:!md:text-paragraph resize-none !rounded-none !border-0 !border-b-2 bg-transparent !px-0 !shadow-none !outline-none !ring-0 !ring-offset-0 focus:!border-0 focus:!border-b-2 focus:!bg-transparent focus:!shadow-none focus:!outline-none focus:!ring-0 focus:!ring-offset-0 focus-visible:!shadow-none focus-visible:!outline-none focus-visible:!ring-0"
                                                    style={{ boxShadow: "none !important", outline: "none !important" }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        onClick={handleSubmit}
                                        disabled={isSubmitting}
                                        size="custom"
                                        className="text-md text-primary-foreground mt-6 w-full font-normal uppercase"
                                        style={{ textTransform: "uppercase" }}
                                        aria-describedby="submit-status"
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center gap-4">
                                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                                <span>WIRD GESENDET...</span>
                                            </div>
                                        ) : (
                                            "JETZT KONTAKT AUFNEHMEN"
                                        )}
                                    </Button>

                                    {/* Success/Error Messages */}
                                    {submitStatus === "success" && (
                                        <div
                                            className="rounded-md bg-green-50 p-4 text-green-800"
                                            role="alert"
                                            aria-live="polite"
                                        >
                                            <Text variant="body" className="text-green-800">
                                                Vielen Dank für Ihre Nachricht! Wir haben Ihre Terminanfrage erhalten und
                                                werden uns zeitnah bei Ihnen melden.
                                            </Text>
                                        </div>
                                    )}

                                    {submitStatus === "error" && (
                                        <div
                                            className="rounded-md bg-red-50 p-4 text-red-800"
                                            role="alert"
                                            aria-live="polite"
                                        >
                                            <Text variant="body" className="text-red-800">
                                                Es gab ein Problem beim Versenden Ihrer Nachricht. Bitte versuchen Sie es
                                                erneut oder kontaktieren Sie uns direkt per E-Mail oder Telefon.
                                            </Text>
                                        </div>
                                    )}

                                    <div id="submit-status" className="sr-only" aria-live="polite">
                                        {isSubmitting
                                            ? "E-Mail wird versendet"
                                            : submitStatus === "success"
                                              ? "E-Mail erfolgreich versendet"
                                              : submitStatus === "error"
                                                ? "Fehler beim Versenden der E-Mail"
                                                : "Formular bereit zum Absenden"}
                                    </div>

                                    {/* Additional Content Section */}
                                    <div className="mt-12 space-y-8 pt-8">
                                        <Heading level="h2">{terminvereinbarungContent.title}</Heading>
                                        <div className="space-y-6">
                                            {terminvereinbarungContent.paragraphs.map((paragraph, index) => (
                                                <Text key={index} variant="body" className="text-secondary-text">
                                                    {paragraph}
                                                </Text>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Contact Information - RIGHT SIDE */}
                        <div className="space-y-6 text-left">
                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <Card key={index} className="border-0 shadow-none bg-[#F8F9FA]">
                                        <CardContent className="p-6">
                                            <div className="flex items-start gap-4">
                                                <a
                                                    href={info.href}
                                                    className="text-primary flex flex-shrink-0 items-start justify-start pt-1 transition-colors hover:opacity-80"
                                                >
                                                    {info.icon}
                                                </a>
                                                <div className="min-w-0 flex-1">
                                                    <div className="mb-2 flex items-center gap-2">
                                                        <Text weight="bold" className="text-primary-text">
                                                            {info.title}
                                                        </Text>
                                                        {info.badge && (
                                                            <span className="bg-primary/10 text-primary px-2 py-1 text-sm font-medium">
                                                                {info.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <a href={info.href} className="transition-colors hover:opacity-80">
                                                        {renderContactText(info)}
                                                    </a>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}

                                {/* Emergency Section */}
                                <Card className="border-0 shadow-none bg-[#F8F9FA]">
                                    <CardContent className="p-6">
                                        <div className="flex items-start gap-4">
                                            <div className="flex flex-shrink-0 items-start justify-start pt-1 text-[#EF3A57]">
                                                <AlertCircle className="size-6" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="mb-2 flex items-center gap-2">
                                                    <Text variant="body" className="text-[#EF3A57]">
                                                        Akute Notfälle und Krisen
                                                    </Text>
                                                </div>
                                                <Text variant="body" className="mb-2 text-[#EF3A57]">
                                                    In akuten psychischen Notfällen oder Krisen wenden Sie sich bitte an
                                                    die bundesweite Notfallnummer 112.
                                                </Text>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
