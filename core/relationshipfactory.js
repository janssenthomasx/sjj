/**
 * Module: RelationshipFactory
 * Original ID: 75537
 * Exports: RelationshipFactory
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RelationshipFactory = void 0;
const i = o(2025);
t.RelationshipFactory = class {

    createRelationshipModel(e, t, o) {

        return e  &&  t.configRegister.isAvailableType(e) ? new i.Node(e, t, o) : null
    }
}
}
