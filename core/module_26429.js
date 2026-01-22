/**
 * Module: module_26429
 * Original ID: 26429
 */

(__unused_webpack_module, exports, __nested_webpack_require_759955__) => {

    "use strict";
    Object.defineProperty(exports, "__esModule", {

        value: !0
    }),
exports.EquationConstraint = void 0;
const constraint_1 = __nested_webpack_require_759955__(48855);
class EquationConstraint extends constraint_1.Constraint {

    constructor(e = "") {

        super(e),
        this.Class = HSConstants.ModelClass.EquationConstraint,
        this.logger = log.logger(HSConstants.ModelClass.EquationConstraint),
        this.equation = "",
        this.isAssignmentExpression = !1
    }
init(e, t) {

    super.init(e, t),
    this.localId = e.localId,
    this.type = e.type,
    this.equation = e.equation,
    this.refresh(t)
}
refresh(e) {

    let t,
    o;
    try {

        t = Esprima.parse(this.equation),
        o = Esprima.tokenize(this.equation)
    } catch (e) {

    e instanceof Error  &&  this.logerror(e)
}
const i = new Array;
if (this.isAssignmentExpression = !1, 1  !=  t.body.length) return;
if (this.isAssignmentExpression = "AssignmentExpression"   == =  t.body[0].expression.type, 0  ==  this.isAssignmentExpression) return;
const n = new Array;
! function e(t, o) {

    for (const i in t) {

        const n = t[i];
        if ("CallExpression"  ==  n.type) {

            const e = n.callee;
            for (const t in e) "Identifier"  ==  e[t].type  &&  o.push(e[t].name)
        } else n instanceof Object  &&  e(n, o)
}
}(t, n),
o.forEach((e => {

    "Identifier"  ! ==   e.type  ||  n.includes(e.value)  ||  i.push(e.value)
}));
let r = !0;
i.forEach((t => {

    void 0   == =  e[t]  &&  (r = !1, this.logerror("Invalid equation in constraint: " + this.equation))
}), this),
r  &&  (i.length > 0  &&  (this.outputs[e[i[0]].id] = e[i[0]], i.splice(0, 1)), i.forEach((t => {

    this.inputs[e[t].id] = e[t]
}), this))
}
compute() {

    if (super.compute(), this.isAssignmentExpression) {

        let declares = "";
        Object.values(this.inputs).forEach((e => {

            declares  +=  "let " + e.localId + " = " + e.value + ";"
        }));
    let output = "";
    Object.values(this.outputs).length > 0  &&  (output = Object.values(this.outputs)[0].localId);
    const exc = declares + "let " + this.equation + ";
    " + output + ";
    ",
    result = eval(exc);
    Object.values(this.outputs).forEach((e => {

        e.value = result
    }))
}
}
dump(e = {
}) {

const t = super.dump(e);
return t[0].equationVariables = {

    equation: this.equation,
    isAssignmentExpression: this.isAssignmentExpression
},
t
}
load(e, t = {
}) {

super.load(e, t),
this.equation = e.equationVariables.equation,
this.isAssignmentExpression = e.equationVariables.isAssignmentExpression
}
logerror(e) {

    this.logger.error(e)
}
verify() {

    return super.verify()  &&  !!this.equation
}
verifyBeforeDump() {

    return super.verifyBeforeDump()  &&  !!this.equation
}
}
exports.EquationConstraint = EquationConstraint,
constraint_1.Constraint.registerClass("HSCore.Constraint.EquationConstraint", EquationConstraint),
constraint_1.Constraint.registerClass("hsw.core.constraint.EquationConstraint", EquationConstraint)
}
