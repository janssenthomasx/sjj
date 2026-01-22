/**
 * Module: Context
 * Original ID: 34192
 * Exports: Context
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Context = void 0;
const i = o(75537),
n = o(36105);
t.Context = class {

    constructor(e) {

        this._factory = new i.RelationshipFactory,
        this.configRegister = new n.ConfigRegister(this),
        this.manager = e
    }
createRelationshipModel(e, t) {

    return this._factory.createRelationshipModel(e, this, t)
}
}
}
