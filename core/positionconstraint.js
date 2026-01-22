/**
 * Module: PositionConstraint
 * Original ID: 47636
 * Exports: PositionConstraint
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PositionConstraint = void 0;
const i = o(48855);
class n extends i.Constraint {

    constructor(e = "") {

        super(e),
        this.Class = HSConstants.ModelClass.PositionConstraint,
        this.computeChain = []
    }
init(e, t) {

    if (super.init(e, t), this.localId = e.localId, this.type = e.type, e.inputs.forEach((e => {

        const o = (e.states  ||  []).map((e => {

            const o = t[e];
            return this.inputs[o.id] = o, o
        }), this);
    this.computeChain.push({

        method: e.method,
        states: o
    })
}), this), e.output instanceof Array) e.output.forEach((e => {

const o = t[e];
this.outputs[o.id] = o
}));
else {

    const o = t[e.output];
    this.outputs[o.id] = o
}
}
compute() {

    super.compute();
    let e = 0;
    this.computeChain.forEach((function (t) {

        const o = t.states.map((function (e) {

            return e.value
        }));
    switch (t.method) {

        case "add":
        e  +=  o.reduce((function (e, t) {

            return e + t
        }));
    break;
    case "sub":
    e  -=  o.reduce((function (e, t) {

        return e + t
    }));
break;
case "mul":
e  +=  o.reduce((function (e, t) {

    return e * t
}));
break;
case "div":
e  +=  o.reduce((function (e, t) {

    return e / t
}));
break;
case "result_add":
e  +=  o.reduce((function (e) {

    return e
}));
break;
case "result_sub":
e  -=  o.reduce((function (e) {

    return e
}));
break;
case "result_mul":
e  *=  o.reduce((function (e) {

    return e
}));
break;
case "result_div":
e  /=  o.reduce((function (e) {

    return e
}));
break;
case "nonnegative":
e = o.map((function (e) {

    return e < 0 ? 0 : e
}))[0]
}
})),
Object.values(this.outputs).forEach((t => {

    t.value = e
}))
}
dump(e = {
}) {

const t = super.dump(e),
o = [];
return this.computeChain.forEach((function (e) {

    o.push({

        method: e.method,
        states: e.states.map((function (e) {

            return e.id
        }))
})
})),
t[0].computeChain = o,
t
}
load(e, t = {
}) {

super.load(e, t),
this.computeChain = [],
e.computeChain.forEach((e => {

    const o = e.states.map((function (e) {

        return t.states[e]
    }));
this.computeChain.push({

    method: e.method,
    states: o
})
}), this)
}
verify() {

    return super.verify()  &&  !!this.computeChain
}
verifyBeforeDump() {

    return super.verifyBeforeDump()  &&  !!this.computeChain
}
}
t.PositionConstraint = n,
i.Constraint.registerClass("HSCore.Constraint.PositionConstraint", n),
i.Constraint.registerClass("hsw.core.constraint.PositionConstraint", n)
}
