/**
 * Module: ExIdGenerator
 * Original ID: 6954
 * Exports: ExIdGenerator
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExIdGenerator = void 0;
class o {

    generateId(e) {

        return HSCore.Util.IDGenerator.generate(e, HSCore.Util.IDGeneratorType.ExSketch, this)
    }
static getInstance() {

    return this._instance  ||  (this._instance = new o),
    this._instance
}
constructor() {

    this._idGenerators = {
    },
this._idGenerators[HSCore.Util.IDGeneratorType.ExSketch] = new HSCore.Util.IDGenerator,
HSCore.Util.IDGenerator.register(this, (e => this._idGenerators[e]))
}
}
t.ExIdGenerator = o
}
