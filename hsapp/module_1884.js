/**
 * Module: module_1884
 * Original ID: 1884
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_16435__) => {

    "use strict";
    __nested_webpack_require_16435__.d(__nested_webpack_exports__, {

        j: () => Transcript
    });
var _errors__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_16435__(7129),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_16435__(9859),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_16435__.n(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__),
three__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_16435__(9604),
three__WEBPACK_IMPORTED_MODULE_2___default = __nested_webpack_require_16435__.n(three__WEBPACK_IMPORTED_MODULE_2__),
_ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_16435__(5256),
_ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3___default = __nested_webpack_require_16435__.n(_ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__),
_typeidgenerator__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_16435__(2738);
const CLASS_NAME_KEY = "HSClass";
var AlterName,
ClassName,
e;
e = AlterName  ||  (AlterName = {
}),
e.Vec2 = "n",
e.Meta = "e",
function(e) {

    e.ContentType = "ContentType",
    e.Meta = "Meta",
    e.Vec2 = "Vec2",
    e.HSMath = "HSMath",
    e.Cur2 = "Cur2"
}(ClassName  ||  (ClassName = {
}));
class Transcript {

    constructor() {

        this._typeMaxIdMap = new Map,
        this._glob = __nested_webpack_require_16435__.g,
        this._context = new Map
    }
_getToJSON({

    name: e,
    toJSON: t
}) {

return t  ||  this._context.has(e)  &&  this._context.get(e).toJSON  ||  this._glob[e]  &&  this._glob[e].toJSON
}
_getFromJSON({

    fromJSON: e
}, t) {

return e  ||  this._context.has(t)  &&  this._context.get(t).fromJSON  ||  this._glob[t]  &&  this._glob[t].fromJSON
}
_isValidClassName(e) {

    return ""  ! ==   e  &&  "string"  ==  typeof e
}
addClass(e, t) {

    const i = t  ||  e.prototype.Class  ||  e.name;
    this._isValidClassName(i)  ||  console.warn("'name' must be provided to serialize custom class."),
    this._context.has(i)  &&  console.warn(`Transcription: '${
        i
    }' already exists in _context.`),
this._context.set(i, e)
}
removeClass(e, t) {

    let i = t  ||  e.prototype.Class  ||  e.name;
    this._isValidClassName(i)  ||  console.warn("'name' must be provided to serialize custom class."),
    this._context.has(i)  ||  console.warn(`'${
        i
    }' does not exist.`),
this._context.delete(i)
}
static _map(e, t, i) {

    const n = Array.isArray(t) ? [] : {
    };
if (i) {

    if (t   == =  i.rootObj  &&  (i.keys = [], i.objs = new Set, i.curKey = "root"), i.curKey  &&  i.keys.push(i.curKey), i.objs  &&  i.objs.has(t)) return __nested_webpack_require_16435__.g.assert(!1, `Meta ${
        i.rootObj && i.rootObj.id
    }: circular reference found (${
    i.keys.join("->")
})!`),
i.keys.pop(),
void(i.circularRef = !0);
i.objs  &&  i.objs.add(t)
}
return t  &&  Object.entries(t).forEach((t => {

    const s = t[0];
    let o = t[1];
    o = e(s, o), o  &&  o   == =  t[1]  &&  "object"  ==  typeof o  &&  (i  &&  (i.curKey = s), o = Transcript._map(e, o, i), i  &&  i.circularRef) ? delete i.circularRef : n[s] = o
})),
i  &&  (i.objs.delete(t), i.keys.pop()),
n
}
static load(e) {

    let t = new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.Meta;
    return Transcript._load(e, t),
    t
}
static _load(e, t) {

    let i = Object.assign(t, Transcript._map(((t, i) => {

        switch (t) {

            case "contentType":
            return i  &&  "string"  !=  typeof i ? new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentType(i._types) : new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentType(i);
            case "extension":
            return i ? new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.Extension(i.references, i, e.id) : i;
            default:
            return i
        }
}), e));
return i.seekId  ||  (i.seekId = i.id),
i
}
_getEntityId(e, t) {

    const i = this._typeMaxIdMap,
    n = e.indexOf("|"),
    s = n  >=  0 ? e.substring(0, n) : e;
    if (s  &&  !s.includes("/")) return s;
    const [o,
        r] = s.split("/");
    switch (o) {

        case "typeId":
        return _typeidgenerator__WEBPACK_IMPORTED_MODULE_4__.P.getEntityId(`${
            t
        }/${
        parseInt(r)+(i.get(t) || 0)
    }`);
case "entityId":
return r
}
throw new Error("不能识别的标识符：" + s)
}
_getTranscriptionId(e) {

    const t = this._typeMaxIdMap,
    i = _typeidgenerator__WEBPACK_IMPORTED_MODULE_4__.P.getTypeId(e.id);
    if (i) {

        const n = parseInt(i.split("/")[1]);
        if (n > (t.get(e.Class)  ||  0)) return "typeId/" + (n - (t.get(e.Class)  ||  0))
    }
return `entityId/${
    e.id
}`
}
_toTranscript(e) {

    switch (!0) {

        case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Vertex:
        {

            const t = e;
            return `${
                this._getTranscriptionId(t)
            }|${
            t.x
        }, ${
        t.y
    }, ${
    t.z
}`
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Wall:
{

    const t = e,
    i = [this.stringify(t.from),
        this.stringify(t.to),
        `${
            t.width
        }`,
    `${
        t.height3d
    }`].join("#");
return `${
    this._getTranscriptionId(t)
}|${
i
}`
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Floorplan:
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Scene:
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Layer:
{

    const t = e;
    return `${
        this._getTranscriptionId(t)
    }`
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.Material:
{

    const t = e.dump()[0];
    return JSON.stringify(t)
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.MixPaint:
const t = e.dump();
return JSON.stringify(t);
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Entity:
const i = e,
n = this._glob.HSApp.App.getApp().transcriptionMgr._registerEntityRulers.find((e => e.className   == =  this._getEntityClassName(i).split(".")[2]));
if (n) return n.stringifyFun(i);
let s = [`${
        i.x
    }`,
`${
    i.y
}`,
`${
    i.z
}`];
i.metadata  &&  s.push(`${
    i.metadata.name
}`);
const o = s.join("#");
return `${
    this._getTranscriptionId(i)
}|${
o
}`;
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.PointOnPointAssociation:
return this._stringifyObject(e);
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.Meta:
{

    const t = Transcript._map(((e, t) => {

        switch (e) {

            case "contentType":
            return t  &&  t.getTypeString ? t.getTypeString() : t;
            case "snapPlaneMesh":
            return null;
            case "colors":
            return [];
            case "userFreeData":
            return t  &&  "object"  ==  typeof t  &&  0   == =  Object.keys(t).length ? void 0 : t;
            case "extension":
            return t instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.Extension ? t.toJSON() : t;
            default:
            return t
        }
}), e, {

rootObj: e
});
return JSON.stringify(t)
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.Vec2:
const r = e;
return `${
    r.x
}, ${
r.y
}`;
case e instanceof three__WEBPACK_IMPORTED_MODULE_2__.Vector3:
const a = e;
return `${
    a.x
}, ${
a.y
}, ${
a.z
}`;
case e instanceof three__WEBPACK_IMPORTED_MODULE_2__.Vector2:
{

    const t = e;
    return `${
        t.x
    }, ${
    t.y
}`
}
case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.MaterialData:
const l = e.toJson();
return JSON.stringify(l);
case e instanceof _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.Curve2d:
const c = e.dump();
return JSON.stringify(c);
case e instanceof _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.GeoElement:
return JSON.stringify(e.dump());
default:
return
}
}
_getClassName(e) {

    const t = this._getEntityClassName(e),
    {

        constructor: i
    } = e;
return t  ||  (e => {

    switch (!0) {

        case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentType:
        return ClassName.ContentType;
        case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.Meta:
        return ClassName.Meta;
        case e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.Vec2:
        return ClassName.Vec2;
        case e instanceof HSMath.GeoElement:
        return ClassName.HSMath;
        case e instanceof _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.Curve2d:
        return ClassName.Cur2;
        default:
        return
    }
})(e)  ||  i.name
}
stringify(e) {

    if (!e) return JSON.stringify(e);
    switch (typeof e) {

        case "boolean":
        case "number":
        case "string":
        return JSON.stringify(e);
        case "symbol":
        throw new _errors__WEBPACK_IMPORTED_MODULE_0__.CO(`Symbol cannot be serialized. ${
            String(e)
        }`);
    case "function":
    return console.warn(`Function cannot be serialized. ${
        e.displayName || e.name || e
    }`),
"";
case "object":
const {

    constructor: t
} = e;
if (!t  ||  t   == =  Object) return this._stringifyObject(e);
if (t   == =  Map) {

    const t = this._stringifyMap(e);
    return JSON.stringify({

        [CLASS_NAME_KEY]: Map.name,
        p: t
    })
}
if (Array.isArray(e)) return this._stringifyArray(e);
const i = this._getClassName(e);
let n;
if (this._isValidClassName(i)  ||  console.warn("'name' must be provided to serialize custom class."), n = this._toTranscript(e), !n)
if (e instanceof _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentType) n = e  &&  e.getTypeString ? e.getTypeString() : e;
else if (e.toJSON) n = JSON.stringify(e.toJSON());
else {

    const s = this._getToJSON(t);
    if (!s) return console.warn(`'${
        i
    }' currently not supported to be transcripted.`),
"";
n = s(e)
}
return "string"  !=  typeof n  &&  console.warn("'toTranscript' or 'toJSON' must return string."),
JSON.stringify({

    [CLASS_NAME_KEY]: i,
    p: n
});
default:
console.warn("Unknown type. " + typeof e)
}
}
_stringifyProp(e, t) {

    const i = this.stringify(e);
    return i ? `"${
        t
    }":${
    i
}` : ""
}
_stringifyObject(e) {

    return `{
        ${
            Object.keys(e).map((t=>this._stringifyProp(e[t], t))).filter((e=>e)).join()
        }}`
}
_stringifyMap(e) {

    return `{
        ${
            [...e.entries()].map((e=>this._stringifyProp(e[1], e[0]))).filter((e=>e)).join()
        }}`
}
_stringifyArray(e) {

    const t = e.map((e => this.stringify(e))).filter((e => e));
    return t.length  ! ==   e.length ? (console.warn("Array cannot contain 'undefined'."), "[]") : `[${
            t
        }]`
}
_vertexEquals(e, t) {

    return _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.isSamePoint3(e, t)
}
_wallEquals(e, t) {

    return t.instanceOf(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSConstants.ModelClass.NgWall)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.from.x, t.from.x)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.from.y, t.from.y)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.from.z, t.from.z)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.to.x, t.to.x)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.to.y, t.to.y)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.to.z, t.to.z)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.width, t.width)  &&  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(e.height3d, t.height3d)
}
_getEntityClassName(e) {

    return e.Class  ||  e.constructor.prototype.Class
}
_fromTranscript(jsonString, className) {

    var _a;
    const floorplan = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Doc.getDocManager().activeDocument,
    getEntity = () => {

        const e = this._getEntityId(jsonString, className);
        let t = e ? floorplan.getEntityById(e) : void 0;
        if (t  &&  this._getEntityClassName(t)   == =  className) return t
    },
getEntityArgs = () => {

    const index = jsonString.indexOf("|"),
    entityArgs = jsonString.substring(index + 1, jsonString.length),
    splitStr = className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Vertex.prototype.Class ? ", " : "#";
    return entityArgs.split(splitStr).map((arg => "undefined"   == =  arg  ||  "null"   == =  arg ? eval(arg) : arg))
};
switch (!0) {

    case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Vertex.prototype.Class:
    const e = getEntityArgs();
    let t = e.map((e => Number(e))),
    i = getEntity();
    const n = {

        x: t[0],
        y: t[1],
        z: t[2]
    };
if (!i) {

    const e = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Doc.getDocManager().activeDocument;
    e.forEachPoint((e => {

        this._vertexEquals(n, e)  &&  (i = e)
    }))
}
return i  &&  this._vertexEquals(n, i)  ||  (i = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Vertex.create(...t)),
i;
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Wall.prototype.Class:
{

    const e = getEntityArgs();
    let t = e.map((e => this.parse(e)));
    const i = t[0],
    n = t[1],
    s = t[2],
    o = t[3];
    let r = getEntity();
    if (!r) {

        const e = {

            from: i,
            to: n,
            width: s,
            height3d: o
        },
    t = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Doc.getDocManager().activeDocument;
    t.forEachWall((t => {

        this._wallEquals(e, t)  &&  (r = t)
    }))
}
return r  ||  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Wall.create(i, n, s, o)
}
case className   == =  floorplan.Class:
return getEntity()  ||  floorplan;
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Scene.prototype.Class:
return getEntity()  ||  floorplan.scene;
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Layer.prototype.Class:
return getEntity()  ||  floorplan.scene.activeLayer;
case className   == =  ClassName.ContentType:
return new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentType(jsonString);
case className   == =  ClassName.Cur2:
{

    const e = JSON.parse(jsonString);
    return e.type   == =  _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.EN_GEO_ELEMENT_TYPE.EN_ARC_2D ? (new _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.Arc2d).load(e) : (new _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.Line2d).load(e)
}
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.Material.prototype.Class:
{

    const e = JSON.parse(jsonString);
    let t = floorplan.getEntityById(e.id);
    return t  ||  (t = new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.Material(e.id), t.load(e, {
    })),
t
}
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.MixPaint.prototype.Class:
{

    if (this._glob.HSApp.App.getApp().activeEnvironmentId   == =  this._glob.HSFPConstants.Environment.MixPaint) {

        const e = this._glob.HSApp.App.getApp().activeEnvironment.faceEntity;
        return e.material  &&  e.material.mixpaint
    }
const e = JSON.parse(jsonString),
t = e.find((e => "Mixpaint"   == =  e.l)),
i = new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.MixPaint(t.id),
n = Object.assign({
}, _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Doc.getDocManager().activeDocument.entityList),
s = {
};
return e.forEach((e => {

    s[e.id] = e, Object.keys(n).includes(e.id)  &&  delete n[e.id]
})),
i.load(t, {

    entities: n,
    data: s
}),
i
}
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.MixSketch2d.prototype.Class:
{

    if (this._glob.HSApp.App.getApp().activeEnvironmentId   == =  this._glob.HSFPConstants.Environment.MixPaint) {

        const e = this._glob.HSApp.App.getApp().activeEnvironment.faceEntity;
        return e.material  &&  e.material.mixpaint  &&  e.material.mixpaint.sketch2d
    }
let e = getEntity();
if (!e) {

    const t = this._getEntityId(jsonString, className);
    e = null   == =  (_a = Object.values(floorplan.entityList).find((e => e.parent  &&  e.parent.id   == =  t)))  ||  void 0   == =  _a ? void 0 : _a.parent
}
return e
}
case void 0  ! ==   _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Entity.getClass(className):
{

    const e = this._glob.HSApp.App.getApp().transcriptionMgr._registerEntityRulers.find((e => e.className   == =  className.split(".")[2]));
    if (e) return e.parseFun(jsonString, className);
    const t = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals,
    i = getEntityArgs(),
    n = this._getEntityId(jsonString, className),
    s = i[0],
    o = i[1],
    r = i[2],
    a = i[3],
    l = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.Entity.getClass(className);
    let c = Object.values(floorplan.entityList).filter((e => this._getEntityClassName(e)   == =  className  &&  e.instanceOf(className)));
    c.sort(((e, t) => Number(e.id) - Number(t.id)));
    let h = getEntity();
    if (h  &&  a) {

        const e = h.metadata.name;
        if (e  ! ==   a) {

            const e = c.filter((e => e.metadata.name   == =  a));
            if (1   == =  e.length) h = e[0];
            else if (e.length  >=  1) {

                const i = e.find((e => t(e.x, Number(s))  &&  t(e.y, Number(o))  &&  t(e.z, Number(r))));
                let n;
                i  ||  (n = e.find((e => t(e.x, 0)  &&  t(e.y, 0)  &&  t(e.z, 0)))),
                h = i  ||  n  ||  e[0]
            }
    }
}
if (!h) {

    let e = c.find((e => t(e.x, Number(s))  &&  t(e.y, Number(o))  &&  t(e.z, Number(r))))  ||  c.find((e => t(e.x, 0)  &&  t(e.y, 0)  &&  t(e.z, 0)));
    if (e) return e;
    {

        const e = new l;
        return console.warn("Cannot find the instance of entity, entity relative id is " + n + " entity class is " + this._getEntityClassName(e)),
        e.x = Number(s),
        e.y = Number(o),
        e.z = Number(r),
        e
    }
}
return h
}
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.PointOnPointAssociation.prototype.Class:
{

    let e = JSON.parse(jsonString);
    return e.Class = className,
    Object.getOwnPropertyNames(e).forEach((t => ((t, i) => {

        e[i] = this._instantiate(t)
    })(e[t], t))),
e
}
case className   == =  ClassName.Meta  ||  className   == =  AlterName.Meta:
let s = JSON.parse(jsonString);
return Transcript.load(s);
case className   == =  Map.name:
{

    let e = JSON.parse(jsonString);
    return e  &&  e.constructor   == =  Object ? (Object.getOwnPropertyNames(e).forEach((t => ((t, i) => {

        e[i] = this._instantiate(t)
    })(e[t], t))), new Map(Object.entries(e))) : new Map(e)
}
case className   == =  ClassName.Vec2  ||  className   == =  AlterName.Vec2:
return new _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.Vec2(...jsonString.split(", ").map(Number));
case className   == =  three__WEBPACK_IMPORTED_MODULE_2__.Vector3.name:
return new three__WEBPACK_IMPORTED_MODULE_2__.Vector3(...jsonString.split(", ").map(Number));
case className   == =  three__WEBPACK_IMPORTED_MODULE_2__.Vector2.name:
return new three__WEBPACK_IMPORTED_MODULE_2__.Vector2(...jsonString.split(", ").map(Number));
case className   == =  _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.MaterialData.name:
{

    let e = JSON.parse(jsonString);
    return _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Material.MaterialData.create(e)
}
case className   == =  ClassName.HSMath:
return _ali_homestyler_math__WEBPACK_IMPORTED_MODULE_3__.Loader.load(JSON.parse(jsonString));
case !!className  &&  !!jsonString:
return JSON.parse(jsonString);
default:
return
}
}
_instantiate(e) {

    if (!e) return e;
    switch (typeof e) {

        case "boolean":
        case "number":
        case "string":
        case "symbol":
        case "function":
        return e;
        case "object":
        const {

            constructor: t
        } = e;
    if (!t  ||  t   == =  Object) {

        const {

            [CLASS_NAME_KEY]: t,
            p: i
        } = e;
    if (!t) return Object.getOwnPropertyNames(e).forEach((t => ((t, i) => {

        e[i] = this._instantiate(t)
    })(e[t], t))),
e;
const n = this._fromTranscript(i, t);
if (n) return n;
const s = this._context.get(t)  ||  this._glob[t];
s  ||  console.warn(`Could not find '${
    t
}' class.`);
const o = this._getFromJSON(s, t);
return o ? o(i) : ("function"  !=  typeof s  &&  console.warn(`Registered '${
    t
}' class is not a valid class type`), new s(i))
}
return Array.isArray(e) ? e.map((e => this._instantiate(e))) : e;
default:
console.warn("Unknown type. " + typeof e)
}
}
parse(e) {

    return this._instantiate(JSON.parse(e))
}
resetTypeMaxIdMap() {

    this._typeMaxIdMap = _typeidgenerator__WEBPACK_IMPORTED_MODULE_4__.P.getSnapshot()
}
recordEntityCreated(e) {

    _typeidgenerator__WEBPACK_IMPORTED_MODULE_4__.P.generateTypeId(e.Class, e.id)
}
}
Transcript.instance = function() {

    return Transcript._instance = Transcript._instance  ||  new Transcript,
    Transcript._instance
}
}
