/**
 * Module: XLength
 * Original ID: 69470
 * Exports: XLength, YLength, ZLength
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_2323893__) => {

    "use strict";
    __nested_webpack_require_2323893__.r(__nested_webpack_exports__),
    __nested_webpack_require_2323893__.d(__nested_webpack_exports__, {

        PAssembly: () => PAssembly,
        PAssemblyRotationEnum: () => PAssemblyRotationEnum,
        PAssemblyViewTypeEnum: () => PAssemblyViewTypeEnum,
        PAssembly_IO: () => PAssembly_IO
    });
var core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_2323893__(10501),
core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_2323893__.n(core_js_modules_es_error_cause_js__WEBPACK_IMPORTED_MODULE_0__),
core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_2323893__(68396),
core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_2323893__.n(core_js_modules_es_array_includes_js__WEBPACK_IMPORTED_MODULE_1__),
core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_2323893__(4155),
core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_2___default = __nested_webpack_require_2323893__.n(core_js_modules_es_array_iterator_js__WEBPACK_IMPORTED_MODULE_2__),
core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_3__ = __nested_webpack_require_2323893__(60537),
core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_3___default = __nested_webpack_require_2323893__.n(core_js_modules_es_array_push_js__WEBPACK_IMPORTED_MODULE_3__),
core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4__ = __nested_webpack_require_2323893__(58206),
core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4___default = __nested_webpack_require_2323893__.n(core_js_modules_es_regexp_exec_js__WEBPACK_IMPORTED_MODULE_4__),
core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_5__ = __nested_webpack_require_2323893__(44122),
core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_5___default = __nested_webpack_require_2323893__.n(core_js_modules_es_regexp_to_string_js__WEBPACK_IMPORTED_MODULE_5__),
core_js_modules_es_string_includes_js__WEBPACK_IMPORTED_MODULE_6__ = __nested_webpack_require_2323893__(89090),
core_js_modules_es_string_includes_js__WEBPACK_IMPORTED_MODULE_6___default = __nested_webpack_require_2323893__.n(core_js_modules_es_string_includes_js__WEBPACK_IMPORTED_MODULE_6__),
core_js_modules_es_string_search_js__WEBPACK_IMPORTED_MODULE_7__ = __nested_webpack_require_2323893__(37343),
core_js_modules_es_string_search_js__WEBPACK_IMPORTED_MODULE_7___default = __nested_webpack_require_2323893__.n(core_js_modules_es_string_search_js__WEBPACK_IMPORTED_MODULE_7__),
core_js_modules_es_string_starts_with_js__WEBPACK_IMPORTED_MODULE_8__ = __nested_webpack_require_2323893__(30739),
core_js_modules_es_string_starts_with_js__WEBPACK_IMPORTED_MODULE_8___default = __nested_webpack_require_2323893__.n(core_js_modules_es_string_starts_with_js__WEBPACK_IMPORTED_MODULE_8__),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_9__ = __nested_webpack_require_2323893__(61227),
core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_9___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_constructor_js__WEBPACK_IMPORTED_MODULE_9__),
core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_10__ = __nested_webpack_require_2323893__(77805),
core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_10___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_filter_js__WEBPACK_IMPORTED_MODULE_10__),
core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_11__ = __nested_webpack_require_2323893__(86352),
core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_11___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_find_js__WEBPACK_IMPORTED_MODULE_11__),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_12__ = __nested_webpack_require_2323893__(4968),
core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_12___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_for_each_js__WEBPACK_IMPORTED_MODULE_12__),
core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_13__ = __nested_webpack_require_2323893__(2121),
core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_13___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_map_js__WEBPACK_IMPORTED_MODULE_13__),
core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_14__ = __nested_webpack_require_2323893__(53399),
core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_14___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_iterator_some_js__WEBPACK_IMPORTED_MODULE_14__),
core_js_modules_esnext_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_15__ = __nested_webpack_require_2323893__(91334),
core_js_modules_esnext_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_15___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_difference_v2_js__WEBPACK_IMPORTED_MODULE_15__),
core_js_modules_esnext_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_16__ = __nested_webpack_require_2323893__(61392),
core_js_modules_esnext_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_16___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_intersection_v2_js__WEBPACK_IMPORTED_MODULE_16__),
core_js_modules_esnext_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_17__ = __nested_webpack_require_2323893__(62073),
core_js_modules_esnext_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_17___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_is_disjoint_from_v2_js__WEBPACK_IMPORTED_MODULE_17__),
core_js_modules_esnext_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_18__ = __nested_webpack_require_2323893__(12944),
core_js_modules_esnext_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_18___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_is_subset_of_v2_js__WEBPACK_IMPORTED_MODULE_18__),
core_js_modules_esnext_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_19__ = __nested_webpack_require_2323893__(43807),
core_js_modules_esnext_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_19___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_is_superset_of_v2_js__WEBPACK_IMPORTED_MODULE_19__),
core_js_modules_esnext_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_20__ = __nested_webpack_require_2323893__(52884),
core_js_modules_esnext_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_20___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_symmetric_difference_v2_js__WEBPACK_IMPORTED_MODULE_20__),
core_js_modules_esnext_set_union_v2_js__WEBPACK_IMPORTED_MODULE_21__ = __nested_webpack_require_2323893__(83630),
core_js_modules_esnext_set_union_v2_js__WEBPACK_IMPORTED_MODULE_21___default = __nested_webpack_require_2323893__.n(core_js_modules_esnext_set_union_v2_js__WEBPACK_IMPORTED_MODULE_21__),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_22__ = __nested_webpack_require_2323893__(38776),
core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_22___default = __nested_webpack_require_2323893__.n(core_js_modules_web_dom_collections_iterator_js__WEBPACK_IMPORTED_MODULE_22__),
_content__WEBPACK_IMPORTED_MODULE_23__ = __nested_webpack_require_2323893__(20551),
_content__WEBPACK_IMPORTED_MODULE_23___default = __nested_webpack_require_2323893__.n(_content__WEBPACK_IMPORTED_MODULE_23__),
_entity__WEBPACK_IMPORTED_MODULE_24__ = __nested_webpack_require_2323893__(24567),
_entity__WEBPACK_IMPORTED_MODULE_24___default = __nested_webpack_require_2323893__.n(_entity__WEBPACK_IMPORTED_MODULE_24__),
_pmodel__WEBPACK_IMPORTED_MODULE_25__ = __nested_webpack_require_2323893__(67997),
_pbox__WEBPACK_IMPORTED_MODULE_26__ = __nested_webpack_require_2323893__(24469),
_pcontent__WEBPACK_IMPORTED_MODULE_27__ = __nested_webpack_require_2323893__(90413),
_pextruding__WEBPACK_IMPORTED_MODULE_28__ = __nested_webpack_require_2323893__(45406),
_pmolding__WEBPACK_IMPORTED_MODULE_29__ = __nested_webpack_require_2323893__(62592),
_material_material__WEBPACK_IMPORTED_MODULE_30__ = __nested_webpack_require_2323893__(40747),
_material_material__WEBPACK_IMPORTED_MODULE_30___default = __nested_webpack_require_2323893__.n(_material_material__WEBPACK_IMPORTED_MODULE_30__),
_state_state__WEBPACK_IMPORTED_MODULE_31__ = __nested_webpack_require_2323893__(18439),
_state_pointstate__WEBPACK_IMPORTED_MODULE_32__ = __nested_webpack_require_2323893__(40579),
_state_pointstate__WEBPACK_IMPORTED_MODULE_32___default = __nested_webpack_require_2323893__.n(_state_pointstate__WEBPACK_IMPORTED_MODULE_32__),
_state_arraystate__WEBPACK_IMPORTED_MODULE_33__ = __nested_webpack_require_2323893__(38026),
_constraint_equationconstraint__WEBPACK_IMPORTED_MODULE_34__ = __nested_webpack_require_2323893__(26429),
_constraint_positionconstraint__WEBPACK_IMPORTED_MODULE_35__ = __nested_webpack_require_2323893__(47636),
_constraint_constraintfactory__WEBPACK_IMPORTED_MODULE_36__ = __nested_webpack_require_2323893__(99857),
_factory__WEBPACK_IMPORTED_MODULE_37__ = __nested_webpack_require_2323893__(50856),
_customizedcabinet__WEBPACK_IMPORTED_MODULE_38__ = __nested_webpack_require_2323893__(70665),
_util_base_signal__WEBPACK_IMPORTED_MODULE_39__ = __nested_webpack_require_2323893__(55995),
_util_object__WEBPACK_IMPORTED_MODULE_40__ = __nested_webpack_require_2323893__(97842),
_util_passemblyutil__WEBPACK_IMPORTED_MODULE_41__ = __nested_webpack_require_2323893__(23408),
_log_logger__WEBPACK_IMPORTED_MODULE_42__ = __nested_webpack_require_2323893__(41861);

function ownKeys(e, t) {

    var o = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function (t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    o.push.apply(o, i)
}
return o
}

function _objectSpread(e) {

    for (var t = 1; t < arguments.length; t++) {

        var o = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? ownKeys(Object(o), !0).forEach((function (t) {

        _defineProperty(e, t, o[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach((function (t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(o, t))
}))
}
return e
}

function _defineProperty(e, t, o) {

    return (t = _toPropertyKey(t)) in e ? Object.defineProperty(e, t, {

        value: o,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = o,
e
}

function _toPropertyKey(e) {

    var t = _toPrimitive(e, "string");
    return "symbol"  ==  typeof t ? t : t + ""
}

function _toPrimitive(e, t) {

    if ("object"  !=  typeof e  ||  !e) return e;
    var o = e[Symbol.toPrimitive];
    if (void 0  ! ==   o) {

        var i = o.call(e, t  ||  "default");
        if ("object"  !=  typeof i) return i;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
return ("string"   == =  t ? String : Number)(e)
}
const PAssemblyViewTypeEnum = {

    Front: "Front",
    Top: "Top"
};
Object.freeze(PAssemblyViewTypeEnum);
const PAssemblyRotationEnum = {

    Left: "1",
    Right: "2",
    Top: "3",
    Bottom: "4",
    Pull: "5",
    Fixed: "6",
    FixedDoor: "62",
    FakedDoor: "61",
    Folding: "7",
    FoldingMain: "71",
    FoldingWidth: "72",
    Folder: "8",
    FolderWith: "81"
};
Object.freeze(PAssemblyRotationEnum);
class PAssembly_IO extends _content__WEBPACK_IMPORTED_MODULE_23__.Content_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        },
    n = super.dump(e, void 0, o, i);
    const r = n[0];
    if (e.localId  &&  (r.localId = e.localId), o  &&  e.forEachChild((e => {

        n = n.concat(e.dump(t, o, i))
    })), e.material  &&  (r.material = e.material.id, (o  ||  this.mustDeepClone(r.material))  &&  (n = n.concat(e.material.dump(t, o, i)))), r.states = Object.values(e.states).map((e => e.id)), r.constraints = Object.values(e.constraints).map((e => e.id)), r.x = e.__x.id, r.y = e.__y.id, r.z = e.__z.id, r.XLength = e.__XLength.id, r.YLength = e.__YLength.id, r.ZLength = e.__ZLength.id, r.XRotation = e.__XRotation.id, r.YRotation = e.__YRotation.id, r.ZRotation = e.__ZRotation.id, e.extendParameters  &&  Object.values(e.extendParameters).length > 0) {

    r.extendParameters = {
    };
for (const t in e.extendParameters) e.extendParameters.hasOwnProperty(t)  &&  e["__" + t]  &&  (r.extendParameters[t] = e["__" + t].id)
}
if (r.idMap = e.idMap, e.isOpened) {

    const t = {

        type: "translation",
        translation: e.translation
    };
r.animations = r.animations  ||  [],
r.animations.push(t)
}
return t  &&  t(n, e),
n
}
load(e, t, o) {

    e.states = {
    },
e.constraints = {
},
super.load(e, t, o);
let i = !0;
if (e.forEachChild((t => {

    let n = t instanceof HSCore.Model.PAssembly  ||  t instanceof HSCore.Model.PModel;
    o  &&  o.invalidIds  &&  (n = n  &&  !o.invalidIds.includes(t.id)), !n  &&  e.logger  &&  log.error("".concat(e.tag, " has invalid children"), "HSCore.Load.Error"), i = i  &&  n
})), !i  &&  o  &&  o.invalidIds) return void o.invalidIds.push(e.id);
e.metadata.snapPlaneMesh = null,
e.__z = 0,
e._defineStateFields(),
e.localId = t.localId  ||  "",
t.material  &&  (e.__material = _entity__WEBPACK_IMPORTED_MODULE_24__.Entity.loadFromDumpById(t.material, o)),
t.states.forEach((t => {

    const i = o.states[t];
    i ? e.states[i.localId] = i : _log_logger__WEBPACK_IMPORTED_MODULE_42__.Logger.console.assert(!1)
})),
t.constraints.forEach((t => {

    const i = o.constraints[t];
    i ? e.constraints[i.localId] = i : _log_logger__WEBPACK_IMPORTED_MODULE_42__.Logger.console.assert(!1)
})),
t.idMap  &&  (e.idMap = t.idMap),
t.isOpened ? (e.__isOpened = !0, e.__translation = t.translation) : (e.__isOpened = !1, e.__translation = [0, 0, 0]);
const n = _content__WEBPACK_IMPORTED_MODULE_23__.Content.getAnimationByType(t.animations, "translation");
if (n ? (e.__isOpened = !0, e.__translation = n.translation) : (e.__isOpened = !1, e.__translation = [0, 0, 0]), 0  ! ==   t.x  &&  0  ! ==   t.y) {

    if (e.__x = o.states[t.x], e.__y = o.states[t.y], e.__z = o.states[t.z], e.__XLength = o.states[t.XLength], e.__YLength = o.states[t.YLength], e.__ZLength = o.states[t.ZLength], !(e.__x  &&  e.__y  &&  e.__z  &&  e.__XLength  &&  e.__YLength  &&  e.__ZLength)) return log.error("".concat(e.tag, " undefined state values."), "HSCore.Load.Error"),
    o.invalidIds  &&  o.invalidIds.push(e.id),
    void (e._host  &&  (_log_logger__WEBPACK_IMPORTED_MODULE_42__.Logger.console.assert(!1, "".concat(e.tag, " removed from host ").concat(e._host.id, ".")), e.assignTo(null)));
    e.__x.bindObjectFieldChanged(e, "x"),
    e.__y.bindObjectFieldChanged(e, "y"),
    e.__z.bindObjectFieldChanged(e, "z"),
    e.__XLength.bindObjectFieldChanged(e, "XLength"),
    e.__YLength.bindObjectFieldChanged(e, "YLength"),
    e.__ZLength.bindObjectFieldChanged(e, "ZLength"),
    e.updateDefaultValues()
}
if ("string"  ==  typeof t.XRotation  &&  o.states[t.XRotation] ? (e.__XRotation.unbindObject(e), e.__XRotation = o.states[t.XRotation], e.__XRotation.bindObjectFieldChanged(e, "XRotation")) : "number"  ==  typeof t.XRotation  &&  (e.__XRotation = t.XRotation), "string"  ==  typeof t.YRotation  &&  o.states[t.YRotation] ? (e.__YRotation.unbindObject(e), e.__YRotation = o.states[t.YRotation], e.__YRotation.bindObjectFieldChanged(e, "YRotation")) : "number"  ==  typeof t.YRotation  &&  (e.__YRotation = t.YRotation), "string"  ==  typeof t.ZRotation  &&  o.states[t.ZRotation] ? (e.__ZRotation.unbindObject(e), e.__ZRotation = o.states[t.ZRotation], e.__ZRotation.bindObjectFieldChanged(e, "ZRotation")) : "number"  ==  typeof t.ZRotation  &&  (e.__ZRotation = t.ZRotation), t.extendParameters) {

    e.extendParameters = {
    };
for (const i in t.extendParameters)
if (t.extendParameters.hasOwnProperty(i)) {

    e.defineStateField(i, 0);
    const n = o.states[t.extendParameters[i]];
    n  &&  (e["__" + i].unbindObject(e), e["__" + i] = n, e["__" + i].bindObjectFieldChanged(e, i)),
    e.extendParameters[i] = e["__" + i]
}
}
HSCore.Util.PaintMaterial.migrateMaterialColor(o, e.__material),
e.compute()
}
}
class PAssembly extends _content__WEBPACK_IMPORTED_MODULE_23__.Content {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineField("isOpened", !1),
        this.defineField("translation", [0, 0, 0]),
        this.defineField("material", void 0),
        this.defineField("doorThickness", 0),
        this.states = {
        },
    this.constraints = {
    },
this.extendParameters = {
},
this.signalMoldingChanged = new _util_base_signal__WEBPACK_IMPORTED_MODULE_39__.Signal(this)
}
destroy() {

    this._disposed  ||  (this.signalMoldingChanged.dispose(), this.signalMoldingChanged = void 0, this.states = void 0, this.constraints = void 0, super.destroy())
}
static create(e, t) {

    const o = new PAssembly;
    return e  &&  t  &&  o.initByMeta(e, t),
    o
}
migrateContentMetaData(e) {

    this.metadata  &&  e.productType   == =  HSCatalog.ProductTypeEnum.PAssemblyPackage  &&  (this.metadata.thumbnail = e.thumbnail, Array.isArray(e.images)  &&  (this.metadata.images = e.images))
}
initByMeta(e, t, o) {

    super.initByMeta(e, t, o);
    let i = e;
    if (e.contentType  &&  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)  &&  (i = _objectSpread({
    }, e)), this.__z = 0, i  &&  t) {

    if (i.productDataById  &&  t.material) {

        const e = i.productDataById[t.material];
        this.material = _material_material__WEBPACK_IMPORTED_MODULE_30__.Material.create(e)
    }
this.localId = t.localId  ||  this.localId,
this._init(i, t)
}
void 0  ! ==   i.defaultHeight  &&  "number"  !=  typeof this.__z  &&  (this.__z.__value = i.defaultHeight)
}
getMetadataFilterKeys() {

    return null
}
createSnappingMesh() {

    const e = new THREE.Object3D;
    if (this.forEachChild((function (t) {

        t.snappingObj  &&  (new HSCore.Ext.Threejs.OBJLoader).parseex(t.snappingObj).children.slice().forEach((function (t) {

            e.add(t)
        }))
}), this), e.position.x = this.x, e.position.y = this.y, e.position.z = this.z, this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Countertop)) {

const t = this.getChild(_customizedcabinet__WEBPACK_IMPORTED_MODULE_38__.CustomizedCabinetSurfaceTypeEnum.CounterTop),
o = this.getChild(_customizedcabinet__WEBPACK_IMPORTED_MODULE_38__.CabinetMoldingEnum.NoDripEdge);
e.position.z = o.YSize > .02 ? o.YSize - t.height : 0
}
this.metadata.snapPlaneMesh = e
}
setMaterial(e, t) {

    let o = "cbnt_body",
    i = t;
    if ("string"  ==  typeof e ? o = e : i = e, i.Class   == =  HSConstants.ModelClass.NgMaterial) {

        let e = i.seekId;
        i.metadata  &&  (e = i.metadata.seekId),
        this.material = _material_material__WEBPACK_IMPORTED_MODULE_30__.Material.create(i),
        this.material.seekId = e
    } else this.material = _material_material__WEBPACK_IMPORTED_MODULE_30__.Material.create(i);
this.logger.assert(this.material.seekId  &&  this.material.seekId.toString().length > 10, "(".concat(this.id, ") was set a material which seekId is incorrect: ").concat(this.material.seekId)),
this.forEachChild((e => {

    e.setMaterial(this.material)
})),
this.contents  &&  Object.values(this.contents).forEach((e => {

    e.metadata  &&  e.metadata.contentType  &&  e.metadata.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetComponent)  &&  e.setMaterial(o, this.material)
}))
}
getMaterial() {

    const e = Object.values(this.children).find((e => !(!(e instanceof _pbox__WEBPACK_IMPORTED_MODULE_26__.PBox  ||  e instanceof _pextruding__WEBPACK_IMPORTED_MODULE_28__.PExtruding)  ||  !e.getMaterial()  ||  this.material  &&  e.getMaterial().seekId   == =  this.material.seekId)));
    return e ? e.getMaterial() : this.material
}
getPath() {

    let e;
    return this.forEachChild((t => {

        "countertop"   == =  t.localId  &&  (e = t.getPaths()[0])
    })),
e
}
updateChildren(e) {

    e.forEach((e => {

        const t = e.options;
        this.updateStates(t.states  ||  []), this.forEachChild((o => {

            o.localId   == =  e.localId  &&  o.update(t)
        }))
})),
this.compute()
}
getChild(e) {

    let t;
    return this.forEachChild((o => {

        o.localId   == =  e  &&  (t = o)
    })),
t
}
updateStates(e) {

    (Array.isArray(e) ? e : [e]).forEach((e => {

        this.states[e.id].value = e.value
    })),
this.compute()
}
getStateById(e) {

    return this.states[e]
}
hasState(e) {

    return !!this.states[e]
}
verify() {

    const e = Object.values(this.children).some((e => !e.verify()));
    if (e) return !e;
    const t = ["x",
        "y",
        "z",
        "XLength",
        "YLength",
        "ZLength",
        "XRotation",
        "YRotation",
        "ZRotation"].find((e => void 0   == =  this["__".concat(e)]  ||  !this["__".concat(e)].verify));
    if (t) return log.error("".concat(this.tag, ": invalid ").concat(t, "."), "HSCore.Verify.Error", !0),
    !1;
    if (!this.__x.verify()  ||  !this.__y.verify()  ||  !this.__z.verify()) return log.error("".concat(this.tag, ": invalid xyz."), "HSCore.Verify.Error", !0),
    !1;
    if ((Math.abs(this.x) > HSConstants.Constants.Max_Vertex_Value  ||  Math.abs(this.y) > HSConstants.Constants.Max_Vertex_Value)  &&  (log.error("".concat(this.tag, ": xy (").concat(this.x, ", ").concat(this.y, ") is out of range."), "HSCore.Verify.Error", !0), this.x = 0, this.y = 0), !this.__XLength.verify()  ||  !this.__YLength.verify()  ||  !this.__ZLength.verify()) return log.error("".concat(this.tag, ": invalid XYZLength."), "HSCore.Verify.Error", !0),
    !1;
    if (!this.__XRotation.verify()  ||  !this.__YRotation.verify()  ||  !this.__ZRotation.verify()) return log.error("".concat(this.tag, ": invalid XYZRotation."), "HSCore.Verify.Error", !0),
    !1;
    let o = Object.values(this.states).find((e => !e.verify()));
    return !o  &&  (o = Object.values(this.constraints).find((e => !e.verify()  ||  !!Object.values(e.inputs).find((e => !this.states[e.localId]))  ||  !!Object.values(e.outputs).find((e => !this.states[e.localId])))), !o)
}
getIO() {

    return PAssembly_IO.instance()
}
addConstraint(e) {

    this.constraints[e.localId] = e
}
removeConstraint(e) {

    delete this.constraints[e.localId]
}
getConstraintsByChildId(e, t) {

    const o = [],
    i = [];
    return Object.values(this.constraints).forEach((n => {

        t  &&  n.equation  &&  -1  !=  n.equation.search(e) ? i.push(n) : n.localId.startsWith(e) ? o.push(n) : 1   == =  Object.values(n.outputs).length  &&  Object.values(n.outputs).forEach((t => {

            t.localId.startsWith(e)  &&  i.push(n)
        }))
})),
o.concat(i)
}
removeConstraintsByChildId(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (!e) return;
    const o = this.getConstraintsByChildId(e, t);
    return o.forEach((e => {

        this.removeConstraint(e)
    })),
o
}
removeConstraintsByStateId(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (!e) return;
    if (this.constraints[e]  &&  this.removeConstraint(this.constraints[e]), !t) return;
    const o = [];
    return Object.values(this.constraints).forEach((i => {

        t  &&  -1  !=  i.equation.search(e)  &&  o.push(i)
    })),
o.forEach((e => {

    this.removeConstraint(e)
})),
o
}
removeConstraintsByOutputStateId(e) {

    if (e)
    for (const t of Object.values(this.constraints)) {

        const o = Object.values(t.outputs);
        if (1   == =  o.length  &&  o[0].localId   == =  e) {

            this.removeConstraint(t);
            break
        }
}
}
addState(e) {

    this.states[e.localId]  ||  (this.states[e.localId] = e)
}
removeState(e) {

    delete this.states[e.localId]
}
removeStatesByChildId(e) {

    if (!e) return;
    const t = this.getStatesByChildId(e);
    return t.forEach((e => {

        this.removeState(e)
    })),
t
}
getStatesByChildId(e) {

    const t = [];
    return Object.values(this.states).forEach((function (o) {

        o.localId.startsWith(e)  &&  t.push(o)
    }), this),
t
}
forEachState(e, t) {

    e  &&  (Object.values(this.states).forEach((function (o) {

        e.call(t, o)
    }), this), this.forEachChild((o => {

    o.forEachState  &&  o.forEachState((o => {

        e.call(t, o)
    }))
})))
}
forEachConstraint(e, t) {

    e  &&  Object.values(this.constraints).forEach((function (o) {

        e.call(t, o)
    }), this)
}
clone() {

    const e = PAssembly.superClass_.clone.apply(this, Array.prototype.slice.call(arguments)),
    t = [];
    return e.forEachChild((function (e) {

        t.push(e.clone())
    }), this),
e.removeAllChildren(),
t.forEach((function (t) {

    e.addChild(t)
}), this),
e
}
perfectClone() {

    const cloned = new (eval(this.Class)),
    data = this.getDumpContext();
    return cloned.load(data.dump, data.context),
    cloned.metadata = this.metadata,
    cloned.updateStatesAndConstraintsID(),
    cloned
}
getDumpContext() {

    const e = (e, t) => {

        let o;
        return o = e.l   == =  HSConstants.ClassLNameToSName.get("HSCore.State.PointState") ? new _state_pointstate__WEBPACK_IMPORTED_MODULE_32__.PointState(e.id) : e.l   == =  HSConstants.ClassLNameToSName.get("HSCore.State.ArrayState") ? new _state_arraystate__WEBPACK_IMPORTED_MODULE_33__.ArrayState(e.id) : new _state_state__WEBPACK_IMPORTED_MODULE_31__.State(e.id),
        o.load(e, t),
        t.states[o.id] = o,
        t.statesData[o.id] = e,
        o
    },
t = (e, t) => {

    let o;
    return e.l   == =  HSConstants.ClassLNameToSName.get("HSCore.Constraint.PositionConstraint") ? o = new _constraint_positionconstraint__WEBPACK_IMPORTED_MODULE_35__.PositionConstraint(e.id) : e.l   == =  HSConstants.ClassLNameToSName.get("HSCore.Constraint.EquationConstraint")  &&  (o = new _constraint_equationconstraint__WEBPACK_IMPORTED_MODULE_34__.EquationConstraint(e.id)),
    o  &&  (o.load(e, t), t.constraints[o.id] = o),
    o
},
o = HSCore.Util.Entity.getRootEntity(this),
i = [],
n = [];
HSCore.Util.State.collectStates(o, (e => {

    i.push(e)
})),
HSCore.Util.Constraint.collectConstraints(o, (e => {

    n.push(e)
}));
const r = this.dump(),
a = [],
s = [];
i.forEach((e => {

    a.push(e.dump()[0])
})),
n.forEach((e => {

    s.push(e.dump()[0])
}));
const l = HSCore.Doc.getDocManager().activeDocument,
c = new Map,
d = (l._getAllMetadata(c), {

    states: {
    },
constraints: {
},
data: {
},
productsMap: c,
cameras: {
},
entities: {
},
statesData: {
},
idGenerator: {

    generate: e => HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.Entity)
}
});
for (const t of a) e(t, d);
for (const e of s) t(e, d);
for (const e of r) d.data[e.id] = e;
return {

    dump: r[0],
    context: d
}
}
updateStatesAndConstraintsID() {

    const e = e => {

        const t = {
        };
    for (const o in e) {

        const i = e[o];
        t[i.id] = i
    }
return t
};
HSCore.Util.State.collectStates(this, (e => {

    e.id = HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.State)
})),
HSCore.Util.Constraint.collectConstraints(this, (t => {

    t.id = HSCore.Util.IDGenerator.generate(void 0, HSCore.Util.IDGeneratorType.Constraint), t.inputs = e(t.inputs), t.outputs = e(t.outputs)
}))
}
_findDefaultValues(e, t) {

    return !(!e  ||  !e.defaultValues)  &&  e.defaultValues.find((e => {

        const o = e.equation.toLowerCase().split(" ").join("");
        return t.some((e => o.indexOf(e)  >=  0))
    }))
}
refreshBoundInternal() {

    let e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : void 0;
    return _util_passemblyutil__WEBPACK_IMPORTED_MODULE_41__.PAssemblyUtil.getBounding(this, e)
}
resize(e, t, o) {

    const i = [],
    n = [],
    r = this.getUniqueParent(),
    a = !(r instanceof PAssembly);
    [{

            id: this.__XLength.localId,
            value: e
        },
    {

        id: this.__YLength.localId,
        value: t
    },
{

    id: this.__ZLength.localId,
    value: o
}].forEach((e => {

this.hasState(e.id) ? i.push(e) : !a  &&  r.hasState(e.id)  &&  n.push(e)
})),
a  ||  (n.forEach((e => {

    r.removeConstraintsByOutputStateId(e.id)
})), r.updateStates(n)),
this.updateStates(i),
this.updateDefaultValues()
}
updateDefaultValues() {

    this._preDefaultValues = {

        XLength: this.__XLength.value,
        YLength: this.__YLength.value,
        ZLength: this.__ZLength.value
    }
}
assignTo(e) {

    if ((!e  ||  "function"  !=  typeof e.getHost  ||  e.getHost()  ! ==   this)  &&  (super.assignTo(e), this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardI))) {

        const e = this.getStateById("id_global_board_depth");
        if (e)
        if (this._host  &&  this._host instanceof PAssembly) {

            const t = this._host.getStateById("ID_cornercab_leftboard_d");
            e.value = t ? t.value : this._host.YLength
        } else e.value = HSConstants.Constants.CABINET_VIRTUAL_PATH_DEFAULT_DEPTH
}
}
_resizeGussetDoor(e) {

    HSCore.Util.Entity.traverseGetEntitiesByContentType(e, HSCatalog.ContentTypeEnum.ParamGussetDoor).forEach((e => {

        if (!(e instanceof HSCore.Model.PAssembly)) return;
        if (!e.contentType  ||  !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamGussetDoor)) return;
        const t = e.metadata.userFreeData.childTemplate;
        if (!t  ||  !Object.values(e.children).length) return;
        const o = Object.values(e.children)[0],
        i = Object.values(o.children)[0].metadata;
        HSCore.Util.PAssembly.resizeParamGussetDoor(e, i, t)
    }))
}
onFieldChanged(e, t, o) {

    if (this.updateStateForContrains(e), this.updateExtendParametersState(e, t, o), "ZLength"   == =  e) {

        const e = [HSCatalog.ContentTypeEnum.CornerWallCabinet,
            HSCatalog.ContentTypeEnum.WallCabinet];
        this.contentType  &&  !this.contentType.isTypeOf(e)  &&  this.moveAttachedContents("z", t - o + this.z, t)
    }
"x"  ! ==   e  &&  "y"  ! ==   e  &&  "z"  ! ==   e  &&  "XRotation"  ! ==   e  &&  "YRotation"  ! ==   e  &&  "ZRotation"  ! ==   e  &&  "XLength"  ! ==   e  &&  "YLength"  ! ==   e  &&  "ZLength"  ! ==   e  ||  (isNaN(o)  &&  this.logger.assert(!1, "".concat(this.tag, ": ").concat(e, " should not be assigned a NaN: ").concat(t, "->").concat(o)), this.forEachChild((i => i.onFieldChanged(e, t, o)))),
super.onFieldChanged(e, t, o)
}
setFlagOn(e, t) {

    this.forEachChild((function (o) {

        o.setFlagOn(e, t)
    })),
e   == =  HSCore.Model.EntityFlagEnum.hidden  &&  this.forEachContent((o => {

    o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CabinetAppliance)  &&  o.setFlagOn(e, t)
})),
super.setFlagOn(e, t)
}
setFlagOff(e, t) {

    this.forEachChild((function (o) {

        o.setFlagOff(e, t)
    })),
e   == =  HSCore.Model.EntityFlagEnum.hidden  &&  this.forEachContent((o => {

    o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CabinetAppliance)  &&  o.setFlagOff(e, t)
})),
super.setFlagOff(e, t)
}
_defineStateFields() {

    this.defineStateField("XLength", 0),
    this.defineStateField("YLength", 0),
    this.defineStateField("ZLength", 0),
    this.defineStateField("x", 0),
    this.defineStateField("y", 0),
    this.defineStateField("z", 0),
    this.defineStateField("ZRotation", 0),
    this.defineStateField("XRotation", 0),
    this.defineStateField("YRotation", 0)
}
_init(e, t) {

    this.metadata = e,
    this._defineStateFields(),
    t.states  &&  this.addStates(t.states),
    t.defaultValues  &&  this._setDefaultValues(t.defaultValues),
    t.constraints  &&  this.addConstraints(t.constraints),
    this.addExtendParameters(t.parameters),
    (0, _util_object__WEBPACK_IMPORTED_MODULE_40__.bindFieldsByState)(this, t.parameters, this.states),
    t.children  &&  this.insertChildren(t.children),
    this.idMap = t.params,
    this.updateDefaultValues(),
    this.compute()
}
addExtendParameters(e) {

    this.extendParameters = {
    };
for (const t in e) this.hasOwnProperty(t)  ||  -1  !=  t.indexOf("comments")  ||  (this.defineStateField(t, 0), this.extendParameters[t] = this["__" + t])
}
_setDefaultValues(e) {

    this.addConstraints(e),
    this.compute(),
    this.constraints = {
    }
}
addStates(e) {

    const t = [
        [],
        [],
        []
    ];
let o;
e.forEach((e => {

    "array"   == =  e.type ? t[2].push(e) : "point"   == =  e.type ? t[1].push(e) : t[0].push(e)
})),
this.addSizeStatesForContrains(),
t[0].forEach((e => {

    o = new _state_state__WEBPACK_IMPORTED_MODULE_31__.State, o.init(e), this.addState(o)
})),
t[1].forEach((e => {

    o = new _state_pointstate__WEBPACK_IMPORTED_MODULE_32__.PointState, o.init(e, this.states), this.addState(o)
})),
t[2].forEach((e => {

    o = new _state_arraystate__WEBPACK_IMPORTED_MODULE_33__.ArrayState, o.init(e, this.states), this.addState(o)
}))
}
addSizeStatesForContrains() {

    [{

            _des: "宽度WIDTH",
            isCtlParam: !0,
            localId: "WIDTH",
            value: this.XLength  ||  .2
        },
    {

        _des: "深度DEPTH",
        isCtlParam: !0,
        localId: "DEPTH",
        value: this.YLength  ||  .2
    },
{

    _des: "高度HEIGHT",
    isCtlParam: !0,
    localId: "HEIGHT",
    value: this.ZLength  ||  .2
}].forEach((e => {

if (!this.hasState(e.localId)) {

    const t = new _state_state__WEBPACK_IMPORTED_MODULE_31__.State;
    t.init(e), this.addState(t)
}
}))
}
updateStateForContrains(e) {

    const t = {

        XLength: "WIDTH",
        YLength: "DEPTH",
        ZLength: "HEIGHT"
    };
if (t[e]) {

    const o = this.getStateById(t[e]);
    o  &&  (o.__value = this[e], this.compute())
}
}
updateExtendParametersState(e, t, o) {

    if (this.extendParameters[e]) {

        this.extendParameters[e] = this["__" + e];
        const t = this.getStateById(e);
        t  &&  (t.__value = o, this.compute())
    }
}
addConstraints(e) {

    const t = [],
    o = _constraint_constraintfactory__WEBPACK_IMPORTED_MODULE_36__.ConstraintFactory.instance();
    return e.forEach((e => {

        const i = o.createConstraint(e, this.states);
        void 0   == =  i.localId  &&  1   == =  Object.values(i.outputs).length  &&  (i.localId = Object.values(i.outputs)[0].localId + "_eq"), this.addConstraint(i), t.push(i)
    })),
t
}
insertChildren(e) {

    e.forEach((e => {

        this.insertChild(e)
    }))
}
insertChild(e) {

    const t = e.type  ||  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.eExtrude,
    o = this.metadata  &&  this.metadata.productDataById  ||  {
    },
i = e.material  ||  this.metadata.userFreeData  &&  this.metadata.userFreeData.material,
n = e.seekId;
let r = o[n],
a = o  &&  o[e.productId];
!a  &&  o  &&  "doorAssembly"   == =  e.localId  &&  (a = Object.values(o).find((t => t  &&  t.localId   == =  e.localId)), !r  &&  a  &&  (r = a));
const s = e.parameters  ||  {
},
l = function (e) {

    const t = {
    };
return Object.keys(e).forEach((function (o) {

    let i = e[o];
    "string"  ==  typeof i  &&  this.states[i]  &&  (i = this.states[i].value), t[o] = i
}), this),
t
}.bind(this),
c = {

    localId: e.localId,
    parameters: l(s),
    content: r,
    material: o[i],
    resource: a,
    materialComponentName: e.materialComponentName,
    needClip: !!e.needClip  &&  e.needClip,
    layoutInfo: e.layoutInfo ? e.layoutInfo : void 0
};
let d;
const h = _factory__WEBPACK_IMPORTED_MODULE_37__.W.getEntityClassByType(t);
if (t   == =  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.eExtrude) d = h.create(c);
else if (t   == =  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.eMolding) d = h.create(c);
else if (t   == =  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.eContent) d = h.create(c);
else if (t   == =  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.eBox) d = h.create(c);
else if (t   == =  _pmodel__WEBPACK_IMPORTED_MODULE_25__.PModelTypes.ePSegmentLoft) c.content = void 0,
c.resource = r,
d = h.create(c);
else if (h) {

    let t = this.metadata.productDataById[n];
    t  ||  (t = {
    }, t.userFreeData = e, t.XLength = 2, t.YLength = 2, t.ZLength = 2, t.productType = "PAssembly", t.unit = "cm", t.contentType = new HSCatalog.ContentType(e.meta.contentType)),
t.productDataById = t.productDataById  ||  {
},
Object.values(this.metadata.productDataById).forEach((e => {

    let o = !0;
    e.seekId  ==  t.seekId  &&  (o = !1), o  &&  (t.productDataById[e.seekId] = e)
})),
d = h.create(t, e)
}
d  &&  (e  &&  s  &&  (0, _util_object__WEBPACK_IMPORTED_MODULE_40__.bindFieldsByState)(d, s, this.states), this.addChild(d))
}
insertChildByMeta(e) {

    e.states  &&  this.addStates(e.states),
    e.constraints  &&  this.addConstraints(e.constraints),
    e.childrenData  &&  this.insertChildren(e.childrenData)
}
canAddContent(e) {

    return !!(e  &&  e instanceof _content__WEBPACK_IMPORTED_MODULE_23__.Content)  &&  e.contentType.isTypeOf([HSCatalog.ContentTypeEnum.ext_SnapedToOthers, HSCatalog.ContentTypeEnum.ext_OnTopCenterOfContent, HSCatalog.ContentTypeEnum.ext_CabinetAppliance, HSCatalog.ContentTypeEnum.ext_SnapedToOthers])
}
_buildConstraintList(e, t, o, i) {

    if (o.includes(e)) throw new Error("Detected infinit loop with id: " + e);
    o.push(e),
    (t.get(e)  ||  []).forEach((function (e) {

        const n = Array.from(o);
        this._buildConstraintList(e, t, n, i)
    }), this),
i.push(e)
}
isContentInRoom(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = e.getOuterLoopPolygon();
    if (!o) return !1;
    let i,
    n,
    r;
    i = 0,
    n = 0,
    r = 0,
    this.forEachChild((e => {

        if (e instanceof _pextruding__WEBPACK_IMPORTED_MODULE_28__.PExtruding  ||  e instanceof _pmolding__WEBPACK_IMPORTED_MODULE_29__.PMolding) {

            let t = e.getPaths();
            t = Array.isArray(t[0]) ? t : [t], t.forEach((t => {

                Array.isArray(t)  &&  t.forEach((t => {

                    i = i + t.x + e.x, n = n + t.y + e.y, r++
                }))
        }))
} else (e instanceof _pbox__WEBPACK_IMPORTED_MODULE_26__.PBox  ||  e instanceof _pcontent__WEBPACK_IMPORTED_MODULE_27__.PContent)  &&  (i  +=  e.x, n  +=  e.y, r++)
})),
r  &&  (i  /=  r, n  /=  r);
const a = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this),
s = new THREE.Vector3(i, n, 0).applyMatrix4(a);
return i = s.x,
n = s.y,
!!HSCore.Util.Math.isPointInPolygon({

    x: i,
    y: n
}, o, t)
}
isContentInLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (!HSCore.Util.Layer.isInSameLayer(e, this)) return !1;
    const o = HSCore.Doc.getDocManager().geometryManager,
    i = o.getFaceRoomInfo(e) ? o.getFaceRoomInfo(e).loop : void 0,
    n = i.loopPath ? i.loopPath : void 0;
    if (null  ==  n) return !1;
    let r,
    a,
    s;
    r = 0,
    a = 0,
    s = 0,
    this.forEachChild((e => {

        if (e instanceof _pextruding__WEBPACK_IMPORTED_MODULE_28__.PExtruding  ||  e instanceof _pmolding__WEBPACK_IMPORTED_MODULE_29__.PMolding) {

            let t = e.getPaths();
            t = Array.isArray(t[0]) ? t : [t], t.forEach((t => {

                Array.isArray(t)  &&  t.forEach((t => {

                    r = r + t.x + e.x, a = a + t.y + e.y, s++
                }))
        }))
} else (e instanceof _pbox__WEBPACK_IMPORTED_MODULE_26__.PBox  ||  e instanceof _pcontent__WEBPACK_IMPORTED_MODULE_27__.PContent)  &&  (r  +=  e.x, a  +=  e.y, s++)
})),
s  &&  (r  /=  s, a  /=  s);
const l = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this),
c = new THREE.Vector3(r, a, 0).applyMatrix4(l);
return r = c.x,
a = c.y,
!(!n  ||  !HSCore.Util.Math.isPointInPolygon({

    x: r,
    y: a
}, n, t))
}
transact() {

}
compute() {

    if (!this.constraints) return;
    const e = new Map,
    t = new Map,
    o = new Map;
    Object.values(this.constraints).forEach((function (i) {

        Object.values(i.outputs).forEach((function (e) {

            t.set(e.localId, Object.values(i.inputs).map((function (e) {

                return e.localId
            }))), o.set(e.localId, i)
    })), Object.values(i.inputs).forEach((function (t) {

    e.set(t.localId, Object.values(i.outputs)[0].localId)
}))
}), this);
const i = [];
t.forEach(((t, o) => {

    e.has(o)  ||  i.push(o)
}));
try {

    const e = new Set;
    i.forEach((i => {

        const n = [];
        this._buildConstraintList(i, t, [], n), n.forEach((t => {

            if (e.has(t)) return;
            const i = o.get(t);
            i  &&  i.compute(), e.add(t)
        }))
}))
} catch (e) {

_log_logger__WEBPACK_IMPORTED_MODULE_42__.Logger.console.error(e.message)
}
}
forEachMaterial(e, t) {

    e  &&  (super.forEachMaterial(e, t), this.material  &&  e.call(t, this.material), this.forEachChild((function (o) {

        o.forEachMaterial(e, t)
    })))
}
moveAttachedContents(e, t, o, i) {

    const n = this[e] - t;
    if (HSCore.Util.Math.isZero(n)) return;
    const r = (t, o) => {

        const i = o  ||  n,
        r = t["__" + e];
        r instanceof _state_state__WEBPACK_IMPORTED_MODULE_31__.State ? r.value  +=  i : t["__" + e]  +=  i,
        t.dirty()
    },
a = this.getParentsInPath().find((e => e instanceof HSCore.Model.PAssembly  &&  e  ! ==   this)),
s = this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.UnitWardrobe);
this.forEachContent((function (e) {

    (e => {

        const {

            contentType: t
        } = e;
    return t.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardL)
})(e)  ||  o  &&  (((e, t) => e.z > t.z  &&  e.z + e.ZLength < t.z + (o  ||  t.ZLength))(e, this)  ||  (e => e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_FloorBasedContent))(e))  ||  (a  &&  s  &&  void 0  ! ==   i ? r(e, i) : r(e))
}), this)
}
rotateAttachedContents(e, t) {

    if (HSCore.Util.Math.isZero(e)) return;
    t = t  ||  {

        x: this.x,
        y: this.y
    };
const o = this.getParentsInPath().find((e => e instanceof HSCore.Model.PAssembly  &&  e  ! ==   this)),
i = this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.UnitWardrobe);
o  &&  i  &&  (t = {

    x: o.x,
    y: o.y
}),
this.forEachContent((o => {

    if (!(e => {

        const {

            contentType: t
        } = e;
    return t.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardI)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CabinetZipBoardL)
})(o)) {

const i = HSCore.Util.Math.rotatePointCW(t, o, e);
o.rotation = (o.rotation + e) % 360, (0, _util_object__WEBPACK_IMPORTED_MODULE_40__.updateField)(o, "x", i.x), (0, _util_object__WEBPACK_IMPORTED_MODULE_40__.updateField)(o, "y", i.y)
}
}), this)
}
flipSelf() {

    super.flipSelf(),
    this.forEachChild((e => {

        e.flipSelf()
    }))
}
getViewPaths() {

    let e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : PAssemblyViewTypeEnum.Front,
    t = arguments.length > 1 ? arguments[1] : void 0,
    o = arguments.length > 2 ? arguments[2] : void 0;
    switch (e) {

        case PAssemblyViewTypeEnum.Front:
        return HSCore.Util.PAssemblyPath.getFrontView(this, t, o);
        case PAssemblyViewTypeEnum.Top:
        default:
        return HSCore.Util.PAssemblyPath.getTopView(this)
    }
}
getTopPAssembly() {

    const e = this.getParentsInPath();
    for (let t = 0; t < e.length; t++)
    if (e[t] instanceof PAssembly) return e[t]
}
getRelatedMetaDatas() {

    const e = [];
    return this.metadata  &&  e.push(this.metadata),
    e
}
getLightBandData() {

    const e = [];
    return HSCore.Util.Entity.getLightStrips(this).forEach((t => {

        e.xPushCollection(t.getLightBandData())
    })),
e
}
replaceParent(e) {

    if (!HSCore.Util.PAssemblyBody.isContentHasPAssemblyParent(this)) return super.replaceParent(e)
}
static derivePassemblys() {

    const e = {
    };
return e[HSCore.Model.PModelTypes.ePAssembly] = HSCore.Model.PAssembly,
e[HSCore.Model.PModelTypes.ePSlidingDoor] = HSCore.Model.PSlidingDoor,
e[HSCore.Model.PModelTypes.ePSlidingDoorLeaf] = HSCore.Model.PSlidingDoorLeaf,
e
}
canTransactField() {

    return !1
}
}
_entity__WEBPACK_IMPORTED_MODULE_24__.Entity.registerClass(HSConstants.ModelClass.NgPAssembly, PAssembly)
}
