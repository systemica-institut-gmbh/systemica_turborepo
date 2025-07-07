export interface ResourceItem {
    resource: string;  // German: Ressource
    otherArray: ResourceArrayItem[];  // German: otherArr
}

export interface ResourceArrayItem {
    rowIndex: number | "R";  // German: rowI
    value: string;
}

export interface ResourceStep {
    data: ResourceItem[];
    stepName: string;     // German: Ressourcendiagnostik
} 