/**
 * Module: StructureNode
 * Original ID: 29345
 * Exports: StructureNode
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.StructureNode = void 0;
const i = o(92589);
class n extends i.GenericNode {

    constructor(e) {

        super(e.id),
        this.childNodes = [],
        this.realNode = e
    }
}
t.StructureNode = n
}
