import { ServiceData } from "@/config/services";
import { LocationData } from "@/config/location";

export function processContent(template: string, variables: Record<string, string>): string {
    return template.replace(/\{(\w+)\}/g, (match, key) => {
        return variables[key] || match;
    });
}

export function processServiceData(serviceData: ServiceData, locationData: LocationData): ServiceData {
    const variables = {
        serviceName: serviceData.title,
        locationName: locationData.name,
        locationId: locationData.id,
    };

    return {
        ...serviceData,
        title: processContent(serviceData.title, variables),
        description: processContent(serviceData.description, variables),
        sections: serviceData.sections.map((section) => ({
            ...section,
            title: processContent(section.title, variables),
            content: section.content.map((item) => ({
                ...item,
                text: item.text ? processContent(item.text, variables) : undefined,
                listItems: item.listItems?.map((listItem) => processContent(listItem, variables)),
            })),
        })),
        banner: serviceData.banner
            ? {
                  ...serviceData.banner,
                  title: processContent(serviceData.banner.title, variables),
                  subtitle: serviceData.banner.subtitle
                      ? processContent(serviceData.banner.subtitle, variables)
                      : undefined,
                  description: processContent(serviceData.banner.description, variables),
              }
            : undefined,
    };
}
