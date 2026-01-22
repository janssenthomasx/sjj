/**
 * Module: Constraint
 * Original ID: 48855
 * Exports: Constraint
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Constraint = void 0;
const i = o(41861),
n = o(18439);
class r {

    constructor(e = "") {

        this.Class = HSConstants.ModelClass.Constraint,
        this.localId = "",
        this.type = "default",
        this.inputs = {
        },
    this.outputs = {
    },
this.id = HSCore.Util.IDGenerator.generate(e, HSCore.Util.IDGeneratorType.Constraint),
this.localId = "",
this.type = "default",
this.inputs = {
},
this.outputs = {
},
HSCore.Doc.getDocManager().activeDocument.constraintManager.add(this)
}
init(e, t) {

}
get ID() {

    return this.id
}
getClassName() {

    const e = this.Class  ||  this.constructor.prototype.Class;
    return e ? e.slice(e.lastIndexOf(".") + 1) : this.constructor.name
}
get tag() {

    return this._tag  ||  (this._tag = `${
        this.getClassName()
    }-${
    this.id
}`),
this._tag
}
verify() {

    return !!this.id  &&  !!this.localId
}
verifyBeforeDump() {

    return !!this.id  &&  !!this.localId
}
dump(e = {
}) {

this.verifyBeforeDump()  ||  log.error(`${
    this.Class
} ${
this.id
} verify failed!`, "HSCore.Dump.Error");
const t = {

    l: HSConstants.ClassLNameToSName.get(this.Class),
    id: this.id,
    localId: this.localId,
    type: this.type,
    inputs: Object.keys(this.inputs),
    outputs: Object.keys(this.outputs)
};
return e.constraintsData  &&  e.constraintsData.set(t.id, t),
[t]
}
load(e, t = {
}) {

this.localId = e.localId,
this.type = e.type,
e.inputs.forEach((e => {

    const o = n.State.loadFromDumpById(e, t, t.duringRestore);
    o ? this.inputs[o.id] = o : i.Logger.console.error(`Invalid input state in ${
        this.tag
    }`)
}), this),
e.outputs.forEach((e => {

    const o = n.State.loadFromDumpById(e, t, t.duringRestore);
    o ? this.outputs[o.id] = o : i.Logger.console.error(`Invalid output state in ${
        this.tag
    }`)
}), this)
}
compute() {

}
destroy() {

}
refresh(e) {

}
static registerClass(e, t) {

    t.prototype.Class = e,
    r._constructorByClassName.set(e, t)
}
static getClass(e) {

    let t = HSConstants.ClassSNameToLName.get(e);
    return t  ||  (t = e),
    r._constructorByClassName.get(t)
}
static createFromDump(e, t = {
}) {

if (!e) return;
let o,
i = e.id;
if (t.constraintIdGenerator  &&  (i = t.constraintIdGenerator.generate(i)), i  &&  t.constraints  &&  (o = t.constraints[i], o)) return o;
const n = r.getClass(e.l  ||  e.Class);
return n ? (o = new n(i), t.constraints  &&  (t.constraints[o.id] = o), o.load(e, t), o) : void 0
}
static dumpConstraint(e, t = {
}) {

const o = t.constraintsData  &&  t.constraintsData.get(e.id);
return o ? [o] : e.dump(t)
}
static loadFromDump(e, t = {
}) {

if (e) return r.getExistingConstraint(e.id, t)  ||  r.createFromDump(e, t)
}
static loadFromDumpById(e, t = {
}) {

if (e) return r.getExistingConstraint(e, t)  ||  (t.constraintsData ? r.createFromDump(t.constraintsData.get(e), t) : void 0)
}
static getExistingConstraint(e, t = {
}) {

if (!e) return;
let o = e;
return o  &&  t.constraintIdGenerator  &&  t.constraintIdGenerator.getNewId  &&  (o = t.constraintIdGenerator.getNewId(e)),
o ? t.getConstraintById ? t.getConstraintById(o) : t.constraints  &&  t.constraints[o] : void 0
}
}
t.Constraint = r,
r._constructorByClassName = new Map,
r.registerClass("HSCore.Constraint", r)
}
