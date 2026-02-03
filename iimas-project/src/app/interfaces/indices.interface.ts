import { Type } from "@angular/core";
import { Indice1Component } from "../indices/indice-1/indice-1.component";
import { Indice2Component } from "../indices/indice-2/indice-2.component";
import { Indice3Component } from "../indices/indice-3/indice-3.component";
import { Indice4Component } from "../indices/indice-4/indice-4.component";
import { Indice5Component } from "../indices/indice-5/indice-5.component";

export interface Indice {
    index: number;
    name: string;
    path: string;
    component: Type<any>;
}

export const indices: Indice[] = [
    {
        name: "Indice 1",
        path: "indice1",
        index: 1,
        component: Indice1Component
    }, {
        name: "Indice 2",
        path: "indice2",
        index: 2,
        component: Indice2Component
    }, {
        name: "Indice 3",
        path: "indice3",
        index: 3,
        component: Indice3Component
    }, {
        name: "Indice 4",
        path: "indice4",
        index: 4,
        component: Indice4Component
    }, {
        name: "Indice 5",
        path: "indice5",
        index: 5,
        component: Indice5Component
    }
]