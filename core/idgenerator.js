/**
 * Module: IDGenerator
 * Original ID: 38477
 * Exports: IDGeneratorType, IDGenerator
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.IDGeneratorType = t.IDGenerator = void 0;
const o = {

    Entity: "entity",
    ExSketch: "exsketch",
    State: "state",
    Constraint: "constraint",
    Association: "association",
    Material: "material",
    Pave: "pave",
    Request: "request",
    Temp: "temp"
};
t.IDGeneratorType = o,
Object.freeze(o);
class i {

    constructor(e = 1) {

        this._nextId = e  ||  1
    }
logOverlengthId(e, t, o) {

    if (t - o > 1e7) {

        const i = `${
            e
        } entityId overlength`,
    n = {

        errorStack: new Error(i),
        description: i,
        errorInfo: {

            nextId: t,
            prevId: o,
            function: e
        }
};
log.error(i, "HSCore.Util.IDGenerator", !0, n)
}
}
generate(e) {

    let t = e;
    if (t) {

        const e = Number(t) + 1;
        assert(!Number.isNaN(e), "Entity Id should be a valid number", "HSCore.Util"),
        this.logOverlengthId("generate", e, this._nextId),
        e > this._nextId  &&  (this._nextId = e)
    } else t = String(this._nextId++);
return t
}
getNextId() {

    return this._nextId
}
syncId(e) {

    const t = Number(e);
    this.logOverlengthId("syncId", t, this._nextId),
    t > this._nextId  &&  (this._nextId = t)
}
resetId(e) {

    const t = Number(e);
    Number.isNaN(t)  ||  (this._nextId = t)
}
static register(e, t) {

    e ? i._generators.set(e, t) : i._generators.set(i._defaultKey, t)
}
static getGenerator(e, t) {

    return t = t  ||  i._defaultKey,
    i._generators.get(t)(e)
}
static generate(e, t, o) {

    const n = i.getGenerator(t, o);
    return assert(n, "ID generator not found!", "HSCore.Util"),
    n.generate(e)
}
}
t.IDGenerator = i,
i._defaultKey = {
},
i._generators = new WeakMap
}
