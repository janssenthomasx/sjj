/**
 * Module: module_80601
 * Original ID: 80601
 */

function (__unused_webpack_module, exports, __nested_webpack_require_2794404__) {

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
exports.WindowHole_IO = exports.WindowHole = void 0;
const parametricmodel_1 = __nested_webpack_require_2794404__(48961),
entity_1 = __nested_webpack_require_2794404__(24567),
signal_1 = __nested_webpack_require_2794404__(55995),
object_1 = __nested_webpack_require_2794404__(97842),
wall_1 = __nested_webpack_require_2794404__(41464),
opening_1 = __nested_webpack_require_2794404__(77181);
class WindowHole_IO extends parametricmodel_1.ParametricModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = e,
    a = n[0];
    return a.XLength = r.XLength,
    a.YLength = r.YLength,
    a.ZLength = r.ZLength,
    1  ! ==   r.XScale  &&  (a.XScale = r.XScale),
    1  ! ==   r.YScale  &&  (a.YScale = r.YScale),
    1  ! ==   r.ZScale  &&  (a.ZScale = r.ZScale),
    a.profile = r.profile,
    t  &&  t(n, r),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__XLength = t.XLength,
    i.__YLength = t.YLength,
    i.__ZLength = t.ZLength,
    i.__XScale = t.XScale  ||  1,
    i.__YScale = t.YScale  ||  1,
    i.__ZScale = t.ZScale  ||  1,
    i.profile = t.profile
}
}
exports.WindowHole_IO = WindowHole_IO;
class WindowHole extends parametricmodel_1.ParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.__XLength = 0,
        this.__YLength = 0,
        this.__ZLength = 0,
        this.__XScale = 1,
        this.__YScale = 1,
        this.__ZScale = 1,
        this.profile = "";
        const o = new Map;
        o.set("w", this.XLength),
        o.set("h", this.ZLength),
        this.profileConfig = {

            template: "M${
                0.5*#w#
            }, 0 L${
            0.5*#w#
        }, ${
        #h#
    } L${
    -0.5*#w#
}, ${
#h#
} L${
-0.5*#w#
}, 0 L${
0.5*#w#
}, 0",
paramValues: o
},
this.parameters.innerFrom = new THREE.Vector2(0, 0),
this.parameters.innerTo = new THREE.Vector2(0, 0),
this.parameters.outerFrom = new THREE.Vector2(0, 0),
this.parameters.outerTo = new THREE.Vector2(0, 0),
this.parameters.topNeedFill = !0,
this.parameters.bottomNeedFill = !0,
this.parameters.fromSideNeedFill = !0,
this.parameters.toSideNeedFill = !1,
this.signalPocketAdded = new signal_1.Signal(this),
this.signalPocketRemoved = new signal_1.Signal(this)
}
get XSize() {

    return this.XLength * this.XScale
}
get YSize() {

    return this.YLength * this.YScale
}
get ZSize() {

    return this.ZLength * this.ZScale
}
set rotation(e) {

}
get rotation() {

    const e = this.host;
    return e ? e.rotation : 0
}
destroy() {

    this._disposed  ||  (this.signalPocketAdded.dispose(), this.signalPocketAdded = void 0, this.signalPocketRemoved.dispose(), this.signalPocketRemoved = void 0, super.destroy())
}
initByParameters(e) {

    super.initByParameters(e);
    const t = HSCore.Material.Manager.instance();
    let o = !1;
    this.parameters.topNeedFill = !0,
    this.parameters.bottomNeedFill = !0,
    this.parameters.fromSideNeedFill = !0,
    this.parameters.x = this.parameters.y = this.parameters.z = 0,
    null  !=  e.innerFrom  &&  (this.parameters.innerFrom = e.innerFrom, o = !0),
    null  !=  e.innerTo  &&  (this.parameters.innerTo = e.innerTo, o = !0),
    null  !=  e.outerFrom  &&  (this.parameters.outerFrom = e.outerFrom, o = !0),
    null  !=  e.outerTo  &&  (this.parameters.outerTo = e.outerTo, o = !0),
    null  !=  e.topNeedFill  &&  (this.parameters.topNeedFill = e.topNeedFill, o = !0),
    null  !=  e.bottomNeedFill  &&  (this.parameters.bottomNeedFill = e.bottomNeedFill, o = !0),
    null  !=  e.fromSideNeedFill  &&  (this.parameters.fromSideNeedFill = e.fromSideNeedFill, o = !0),
    null  !=  e.toSideNeedFill  &&  (this.parameters.toSideNeedFill = e.toSideNeedFill, o = !0),
    null  !=  e.x  &&  (this.parameters.x = e.x, o = !0),
    null  !=  e.y  &&  (this.parameters.y = e.y, o = !0),
    null  !=  e.z  &&  (this.parameters.z = e.z, o = !0),
    this.parameters.materialData  ||  (this.parameters.materialData = t.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone(), o = !0),
    this.parameters.sideMaterialData  ||  (this.parameters.sideMaterialData = t.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone(), o = !0),
    this.parameters.topMaterialData  ||  (this.parameters.topMaterialData = t.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone(), o = !0),
    this.parameters.bottomMaterialData  ||  (this.parameters.bottomMaterialData = t.getDefaultMaterialData("DEFAULT_WALL_WHITE_PAINT").clone(), o = !0),
    o  &&  this.onParametersChanged()
}
getIO() {

    return WindowHole_IO.instance()
}
onParametersChanged() {

    if (!(this.parameters  &&  this.parameters.innerFrom  &&  this.parameters.innerTo  &&  this.parameters.outerFrom  &&  this.parameters.outerTo)) return;
    this.z = this.parameters.elevation + this.parameters.z,
    this.ZLength = this.parameters.height  ||  this.ZLength;
    const e = function (e) {

        return new THREE.Vector2(e.x, e.y)
    },
t = e(this.parameters.innerFrom),
o = e(this.parameters.outerFrom),
i = e(this.parameters.outerTo),
n = (new THREE.Vector2).addVectors(t, i).multiplyScalar(.5);
this.x = n.x,
this.y = n.y,
null  !=  this.parameters.x  &&  null  !=  this.parameters.y  &&  (this.x  +=  this.parameters.x, this.y  +=  this.parameters.y),
this.XLength = o.distanceTo(i),
this.YLength = o.distanceTo(t),
this._updateProfile(),
this._host  &&  this._host.dirty()
}
_updateProfile() {

    this.profileConfig.paramValues.set("w", this.XLength),
    this.profileConfig.paramValues.set("h", this.ZLength);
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
this.profile = e
}
_evaluateExp(exp) {

    const paramCatchRe = /#([^#]+)#/;
    let results;
    for (; results = paramCatchRe.exec(exp);) {

        const e = results[1],
        t = this.profileConfig.paramValues.get(e);
        exp = exp.replace(paramCatchRe, t)
    }
return eval(exp)
}
canAddPocket() {

    return !0
}
_notifyHost() {

    const e = this.getHost();
    if (!e) return;
    const t = !0   == =  this._previewParams ? {

        dirtyMixPaint: !1
    } : void 0;
e instanceof wall_1.Wall  &&  opening_1.OpeningUtil.getHostWalls(this, e).forEach((e => e.dirtyGeometry(t)))
}
}
__decorate([(0, object_1.EntityField)()], WindowHole.prototype, "XLength", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "YLength", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "ZLength", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "XScale", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "YScale", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "ZScale", void 0), __decorate([(0, object_1.EntityField)()], WindowHole.prototype, "parameters", void 0), __decorate([(0, object_1.EntityField)({

        prefix: "_",
        preSet() {

            this._notifyHost();
            const e = this._host;
            e  &&  e.removeOpening  &&  (e.removeOpening(this), e.dirty())
        },
    validate: e => !e  ||  e.addOpening,
    postSet(e, t) {

        if (t) {

            const e = t;
            e.addOpening(this), e.dirty(), this._notifyHost()
        }
}
})], WindowHole.prototype, "host", void 0), exports.WindowHole = WindowHole, entity_1.Entity.registerClass(HSConstants.ModelClass.NgParametricWindowHole, WindowHole)
}
