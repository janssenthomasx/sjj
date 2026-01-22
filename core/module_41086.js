/**
 * Module: module_41086
 * Original ID: 41086
 */

function (__unused_webpack_module, exports, __nested_webpack_require_1174506__) {

    "use strict";
    var __decorate = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(exports, "__esModule", {

    value: !0
}),
exports.Hole_IO = exports.Hole = void 0;
const opening_1 = __nested_webpack_require_1174506__(86866),
entity_1 = __nested_webpack_require_1174506__(24567),
object_1 = __nested_webpack_require_1174506__(97842);
class Hole_IO extends opening_1.Opening_IO {

    setParams(e, t) {

        t.forEach((t => {

            void 0  ! ==   t.value  &&  null  ! ==   t.value  &&  e._paramValues.set(t.id, t.value)
        })),
    this.updateProfile(e)
}
updateProfile(e) {

    if (e.profileConfig) {

        const t = e;
        if (t.profileConfig.XLength  &&  (t.__XLength = t._evaluateExp(t.profileConfig.XLength)), HSCore.Util.Content.isWallOpening(t)) {

            const e = t._evaluateExp("#l#");
            void 0  ! ==   e  &&  (t.__thickness = e),
            t.profileConfig.ZLength  &&  (t.__ZLength = t._evaluateExp(t.profileConfig.ZLength))
        } else {

        const e = t._evaluateExp("#h#");
        void 0  ! ==   e  &&  (t.__thickness = e),
        t.profileConfig.YLength  &&  (t.__YLength = t._evaluateExp(t.profileConfig.YLength))
    }
let o = t.profileConfig.template;
const i = /\${
    ([^
    }]+)
}/;
let n;
for (; n = i.exec(o);) {

    const e = n[1],
    r = HSCore.Util.Math.toPersistentPrecision(t._evaluateExp(e));
    o = o.replace(i, r)
}
t.__profile = o
}
}
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return e.supportPM()  ||  (r.paramData = e.getParams()),
t  &&  t(n, e),
n
}
load(e, t, o) {

    if (super.load(e, t, o), !e.supportPM())
    if (t.paramData) this.setParams(e, t.paramData);
    else {

        const t = [{

                id: "w",
                value: e.XLength
            },
        {

            id: "h",
            value: e.ZLength
        }];
this.setParams(e, t)
}
}
}
exports.Hole_IO = Hole_IO;
class Hole extends opening_1.Opening {

    constructor(e = "", t) {

        super(e, t),
        this.__paramValues = new Map,
        this._paramValues = new Map
    }
static create(e) {

    const t = new Hole;
    return t.initByMeta(e),
    t
}
get profileConfig() {

    return this.metadata  &&  this.metadata.profileConfig
}
initByMeta(e, t = void 0, o = !1, i = !1) {

    super.initByMeta(e, t, o, i),
    o  ||  this.updateProfile(e)
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["profileConfig"].forEach((t => {

        e.add(t)
    })),
e
}
getIO() {

    return Hole_IO.instance()
}
canAddPocket() {

    return !!this.metadata  &&  !this.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.AirConditionHoleOpening)  &&  !this.metadata.hasPocket
}
setParamValue(e, t) {

    if (this.getParamValue(e)   == =  t) return;
    const o = new Map(this.__paramValues);
    o.set(e, t),
    this._paramValues = o
}
getParamValue(e) {

    return this._paramValues.get(e)
}
getParams() {

    return Array.from(this._paramValues).map((function (e) {

        return {

            id: e[0],
            value: e[1]
        }
}))
}
setParams(e) {

    const t = new Map(this.__paramValues);
    e.forEach((function (e) {

        void 0  ! ==   e.value  &&  null  ! ==   e.value  &&  t.set(e.id, e.value)
    }), this),
this._paramValues = t
}
updateProfile(e) {

    if (!e.profileConfig) return;
    if (this.supportPM()) return;
    const t = new Map;
    this.profileConfig.parameters.forEach((function (e) {

        t.set(e.id, e.defaultValue)
    }), this),
this._paramValues = t
}
_updateProfile() {

    if (this.profileConfig) {

        if (this.profileConfig.XLength  &&  (this.XLength = this._evaluateExp(this.profileConfig.XLength)), HSCore.Util.Content.isWallOpening(this)) {

            const e = this._evaluateExp("#l#");
            void 0  ! ==   e  &&  (this.thickness = e),
            this.profileConfig.ZLength  &&  (this.ZLength = this._evaluateExp(this.profileConfig.ZLength))
        } else {

        const e = this._evaluateExp("#h#");
        void 0  ! ==   e  &&  (this.thickness = e),
        this.profileConfig.YLength  &&  (this.YLength = this._evaluateExp(this.profileConfig.YLength))
    }
if (this.supportPM()) this.updateByPM();
else {

    let e = this.profileConfig.template;
    const t = /\${
        ([^
        }]+)
}/;
let o;
for (; o = t.exec(e);) {

    const i = o[1],
    n = HSCore.Util.Math.toPersistentPrecision(this._evaluateExp(i));
    e = e.replace(t, n)
}
this.refreshFrontProfile(e)
}
}
}
_evaluateExp(exp) {

    const paramCatchRe = /#([^#]+)#/;
    let results;
    for (; results = paramCatchRe.exec(exp);) {

        const e = results[1],
        t = this._paramValues.get(e);
        exp = exp.replace(paramCatchRe, t)
    }
return eval(exp)
}
getBaseboardCutterInfo(e) {

    const t = super.getBaseboardCutterInfo(e);
    return !this.getPocket()  &&  this.z < 1e-6  &&  t.forEach((t => {

        t.cutPath.forEach((o => {

            (e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  !e.surfaceObj.surface.containsPoint(o.getEndPt())  ||  !e.surfaceObj.surface.containsPoint(o.getStartPt())  &&  e.surfaceObj.surface.containsPoint(o.getEndPt()))  &&  t.patchLines.push(o)
        }))
})),
t
}
}
__decorate([(0, object_1.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._updateProfile()
        },
    noEvent: !0
})], Hole.prototype, "_paramValues", void 0), exports.Hole = Hole, entity_1.Entity.registerClass(HSConstants.ModelClass.NgHole, Hole)
}
