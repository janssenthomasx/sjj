/**
 * Module: module_379314
 * Original ID: 379314
 */

(A, t, e) => {

    ! function(A, t) {

        for (var e in t) A[e] = t[e]
    }(t, function(A) {

    var t = {
    };

function e(elementId) {

    if (t[elementId]) return t[elementId].exports;
    var eN_EVENT_TYPE = t[elementId] = {

        debugWarn: elementId,
        l: !1,
        exports: {
        }
};
return A[elementId].call(eN_EVENT_TYPE.exports, eN_EVENT_TYPE, eN_EVENT_TYPE.exports, e), eN_EVENT_TYPE.l = !0, eN_EVENT_TYPE.exports
}
return e.flagTester = A, e.familyLoadEvent = t, e.d = function(A, t, elementId) {

    e.o(A, t)  ||  Object.defineProperty(A, t, {

        enumerable: !0,
        get: elementId
    })
}, e.eventManagerGeneric = function(A) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(A, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(A, "__esModule", {

value: !0
})
}, e.t = function(A, t) {

if (1 & t  &&  (A = e(A)), 8 & t) return A;
if (4 & t  &&  "object"  ==  typeof A  &&  A  &&  A.__esModule) return A;
var elementId = Object.create(null);
if (e.eventManagerGeneric(elementId), Object.defineProperty(elementId, "default", {

    enumerable: !0,
    value: A
}), 2 & t  &&  "string"  !=  typeof A)
for (var eN_EVENT_TYPE in A) e.d(elementId, eN_EVENT_TYPE, function(t) {

    return A[t]
}.bind(null, eN_EVENT_TYPE));
return elementId
}, e.elementEvent = function(A) {

var t = A  &&  A.__esModule ? function() {

    return A.default
} : function() {

return A
};
return e.d(t, "selectionEvent", t), t
}, e.o = function(A, t) {

return Object.prototype.hasOwnProperty.call(A, t)
}, e.cmdFinishedEvent = "", e(e.elementIdEvent = 0)
}({

"/7QA": function(A, t, e) {

    "use strict";
    e.eventManagerGeneric(t), e.d(t, "axios", (function() {

        return axios.selectionEvent
    })), e.d(t, "graphlib", (function() {

    return graphlib
})), e.d(t, "math", (function() {

return math
})), e.d(t, "brep", (function() {

return brep
})), e.d(t, "Short", (function() {

return short
})), e.d(t, "colorStr2Hex", (function() {

return $
})), e.d(t, "intToCssColor", (function() {

return intToCssColor
})), e.d(t, "isNumber", (function() {

return isNumber
})), e.d(t, "rgbToHex", (function() {

return rgbToHex
})), e.d(t, "AddGridHelper", (function() {

return addGridHelper
})), e.d(t, "addAxis", (function() {

return addAxis
})), e.d(t, "setUVToRenderMesh", (function() {

return setUVToRenderMesh
})), e.d(t, "applyContentMaterialToUV", (function() {

return applyContentMaterialToUV
})), e.d(t, "JsonData", (function() {

return jsonData
})), e.d(t, "DBElement", (function() {

return dBElement
})), e.d(t, "ITopoNameAndGNodeId", (function() {
})), e.d(t, "IDBPropertyGeneric", (function() {
})), e.d(t, "MathCommonObj", (function() {

return mathCommonObj
})), e.d(t, "IElement", (function() {
})), e.d(t, "IElementRelationship", (function() {
})), e.d(t, "Element", (function() {

return element
})), e.d(t, "getElementSerialId", (function() {

return getElementSerialId
})), e.d(t, "elementMeta", (function() {

return elementMeta
})), e.d(t, "Category", (function() {

return category
})), e.d(t, "CategoryUniqueElement", (function() {

return categoryUniqueElement
})), e.d(t, "ElementId", (function() {

return elementId
})), e.d(t, "TDocument", (function() {

return tDocument
})), e.d(t, "IDocument", (function() {
})), e.d(t, "ElementClass", (function() {
})), e.d(t, "DocSaver", (function() {

return docSaver
})), e.d(t, "FileUtil", (function() {

return fileUtil
})), e.d(t, "JsonUtil", (function() {

return jsonUtil
})), e.d(t, "TmpElement", (function() {

return tmpElement
})), e.d(t, "Transaction", (function() {

return transaction
})), e.d(t, "TransactionGroup", (function() {

return transactionGroup
})), e.d(t, "ModelView", (function() {

return modelView
})), e.d(t, "GNode", (function() {

return gNode
})), e.d(t, "GNode3d", (function() {

return gNode3d
})), e.d(t, "GGeoNode2d", (function() {

return gGeoNode2d
})), e.d(t, "GGroup3d", (function() {

return gGroup3d
})), e.d(t, "GRep", (function() {

return $A
})), e.d(t, "GNODE_TYPE", (function() {

return gNODE_TYPE
})), e.d(t, "GNodeKey", (function() {

return gNodeKey
})), e.d(t, "IPointStyle", (function() {
})), e.d(t, "ILineStyle", (function() {
})), e.d(t, "IStyle", (function() {
})), e.d(t, "getFaceStyle", (function() {

return getFaceStyle
})), e.d(t, "IFaceStyle", (function() {
})), e.d(t, "IFatLineStyle", (function() {
})), e.d(t, "GPoint2d", (function() {

return gPoint2d
})), e.d(t, "GPoint3d", (function() {

return gPoint3d
})), e.d(t, "symbolTopoName", (function() {

return symbolTopoName
})), e.d(t, "isTopoNameValid", (function() {

return isTopoNameValid
})), e.d(t, "ITopoName", (function() {
})), e.d(t, "symbolGNodeId", (function() {

return symbolGNodeId
})), e.d(t, "ITopoNameArrField", (function() {
})), e.d(t, "taggedGNodeIdToGeo", (function() {

return taggedGNodeIdToGeo
})), e.d(t, "taggedTopoNameToGeo", (function() {

return taggedTopoNameToGeo
})), e.d(t, "getGNodeIdFromGeo", (function() {

return $t
})), e.d(t, "getTopoNameFromGeo", (function() {

return getTopoNameFromGeo
})), e.d(t, "defaultTopoFind", (function() {

return defaultTopoFind
})), e.d(t, "makeDefaultTopoFindFunc", (function() {

return makeDefaultTopoFindFunc
})), e.d(t, "askForGNodeId", (function() {

return askForGNodeId
})), e.d(t, "resetDBProperties", (function() {

return resetDBProperties
})), e.d(t, "GCurve2d", (function() {

return gCurve2d
})), e.d(t, "GCurve3d", (function() {

return gCurve3d
})), e.d(t, "GCurves", (function() {

return gCurves
})), e.d(t, "GEdge", (function() {

return gEdge
})), e.d(t, "GFace", (function() {

return gFace
})), e.d(t, "GSurface", (function() {

return gSurface
})), e.d(t, "GBody", (function() {

return gBody
})), e.d(t, "IGFace", (function() {
})), e.d(t, "GMesh", (function() {

return gMesh
})), e.d(t, "GText3d", (function() {

return gText3d
})), e.d(t, "GRepRef", (function() {

return gRepRef
})), e.d(t, "GEmptyNodeRef", (function() {

return gEmptyNodeRef
})), e.d(t, "getLowLevelGnodeId", (function() {

return getLowLevelGnodeId
})), e.d(t, "RenderGroup", (function() {

return renderGroup
})), e.d(t, "RenderMesh", (function() {

return renderMesh
})), e.d(t, "RenderNode", (function() {

return renderNode
})), e.d(t, "RenderPoint", (function() {

return renderPoint
})), e.d(t, "RenderEdge", (function() {

return renderEdge
})), e.d(t, "EN_RNODE_TYPE", (function() {

return eN_RNODE_TYPE
})), e.d(t, "RenderText", (function() {

return renderText
})), e.d(t, "CameraInfo", (function() {

return cameraInfo
})), e.d(t, "IRender", (function() {

return iRender
})), e.d(t, "IRenderFeatures", (function() {
})), e.d(t, "EN_RENDER_AREA", (function() {

return eN_RENDER_AREA
})), e.d(t, "Event", (function() {

return event
})), e.d(t, "EventManager", (function() {

return eventManager
})), e.d(t, "EventManagerGeneric", (function() {

return eventManagerGeneric
})), e.d(t, "IEventHandler", (function() {
})), e.d(t, "CmdFinishedEvent", (function() {

return cmdFinishedEvent
})), e.d(t, "ElementEvent", (function() {

return elementEvent
})), e.d(t, "SelectionEvent", (function() {

return selectionEvent
})), e.d(t, "MessageEvent", (function() {

return messageEvent
})), e.d(t, "SnappeddEvent", (function() {

return snappeddEvent
})), e.d(t, "eventManager", (function() {

return eventManager
})), e.d(t, "HighLight", (function() {

return highLight
})), e.d(t, "Selection", (function() {

return selection
})), e.d(t, "EN_EVENT_TYPE", (function() {

return eN_EVENT_TYPE
})), e.d(t, "DebugWarn", (function() {

return debugWarn
})), e.d(t, "RayToCurve3dDistance", (function() {

return rayToCurve3dDistance
})), e.d(t, "EN_CATEGORY_IDS", (function() {

return eN_CATEGORY_IDS
})), e.d(t, "IFlags", (function() {
})), e.d(t, "Flags", (function() {

return flags
})), e.d(t, "FlagTester", (function() {

return flagTester
})), e.d(t, "UniqueElementUtil", (function() {

return uniqueElementUtil
})), e.d(t, "UniqueElement", (function() {

return uniqueElement
})), e.d(t, "WorkPlane", (function() {

return workPlane
})), e.d(t, "transact", (function() {

return transact
})), e.d(t, "syncTransact", (function() {

return syncTransact
})), e.d(t, "categoryInvalid", (function() {

return categoryInvalid
})), e.d(t, "categoryModelLine", (function() {

return categoryModelLine
})), e.d(t, "categoryModelView", (function() {

return categoryModelView
})), e.d(t, "categoryTmpElement", (function() {

return categoryTmpElement
})), e.d(t, "IUIView", (function() {
})), e.d(t, "ICamera", (function() {
})), e.d(t, "IRenderPicker", (function() {
})), e.d(t, "IRayPickResult", (function() {
})), e.d(t, "createModelViewGrepFunc", (function() {
})), e.d(t, "CalculatorMgr", (function() {

return calculatorMgr
})), e.d(t, "EN_SIMPLE_CALC_OPERATION", (function() {

return eN_SIMPLE_CALC_OPERATION
})), e.d(t, "ISimpleCalculatorConfig", (function() {
})), e.d(t, "SimpleCalculator", (function() {

return simpleCalculator
})), e.d(t, "ICalculator", (function() {
})), e.d(t, "ICalcConfig", (function() {
})), e.d(t, "BaseCalculator", (function() {

return baseCalculator
})), e.d(t, "PropertyId", (function() {

return propertyId
})), e.d(t, "PropertyIdUtil", (function() {

return propertyIdUtil
})), e.d(t, "TmpElementPainter", (function() {

return tmpElementPainter
})), e.d(t, "IDumpLoad", (function() {
})), e.d(t, "IJSON", (function() {
})), e.d(t, "keyOf", (function() {

return keyOf
})), e.d(t, "Class", (function() {
})), e.d(t, "DocumentManager", (function() {

return documentManager
})), e.d(t, "IDocFile", (function() {
})), e.d(t, "unzipDocFile", (function() {

return unzipDocFile
})), e.d(t, "ResourceCache", (function() {

return resourceCache
})), e.d(t, "Loader", (function() {

return loader
})), e.d(t, "Cmd", (function() {

return cmd
})), e.d(t, "CmdManager", (function() {

return cmdManager
})), e.d(t, "registerCmd", (function() {

return registerCmd
})), e.d(t, "ModelCmdIds", (function() {

return modelCmdIds
})), e.d(t, "CataLogManager", (function() {

return cataLogManager
})), e.d(t, "ProductMeta", (function() {

return productMeta
})), e.d(t, "globalURLTranformer", (function() {

return globalURLTranformer
})), e.d(t, "Catalog", (function() {

return catalog
})), e.d(t, "FamilyLoadEvent", (function() {

return familyLoadEvent
})), e.d(t, "IDocData", (function() {
})), e.d(t, "Unit", (function() {

return unit
})), e.d(t, "FamilyDeleteEvent", (function() {

return familyDeleteEvent
})), e.d(t, "ElementIdEvent", (function() {

return elementIdEvent
})), e.d(t, "GBodyUtil", (function() {

return gBodyUtil
})), e.d(t, "categoryForm", (function() {

return categoryForm
})), e.d(t, "CategoryForm", (function() {

return categoryForm
})), e.d(t, "UndoCmd", (function() {

return undoCmd
})), e.d(t, "RedoCmd", (function() {

return redoCmd
})), e.d(t, "ENUM_PAVE_METHOD", (function() {

return eNUM_PAVE_METHOD
})), e.d(t, "ENUM_COLOR_MODE", (function() {

return eNUM_COLOR_MODE
})), e.d(t, "symbolOriginUVBox", (function() {

return symbolOriginUVBox
})), e.d(t, "EN_DOCUMENT_TYPE", (function() {

return eN_DOCUMENT_TYPE
})), e.d(t, "sleep", (function() {

return sleep
})), e.d(t, "doNothing", (function() {

return doNothing
})), e.d(t, "traverseTree", (function() {

return traverseTree
})), e.d(t, "PmMetaMgr", (function() {

return pmMetaMgr
})), e.d(t, "getPmFileBySeekIdAsync", (function() {

return getPmFileBySeekIdAsync
})), e.d(t, "getPmFileBySeekIdSync", (function() {

return $e
})), e.d(t, "getOssURLFile", (function() {

return getOssURLFile
})), e.d(t, "getPmFileFromMeta", (function() {

return getPmFileFromMeta
})), e.d(t, "EN_TRANSFORM_TYPE", (function() {

return eN_TRANSFORM_TYPE
})), e.d(t, "Content", (function() {

return content
})), e.d(t, "DBContent", (function() {

return dBContent
})), e.d(t, "TransformableElement", (function() {

return transformableElement
})), e.d(t, "DBTransformableElement", (function() {

return dBTransformableElement
})), e.d(t, "TransformedGRepCalculator", (function() {

return transformedGRepCalculator
})), e.d(t, "ContentGRepCalculator", (function() {

return contentGRepCalculator
})), e.d(t, "getGrepFromGltf", (function() {

return getGrepFromGltf
})), e.d(t, "DataStoreElement", (function() {

return dataStoreElement
})), e.d(t, "WorkPlaneUE", (function() {

return workPlaneUE
})), e.d(t, "GrepKeepElement", (function() {

return grepKeepElement
})), e.d(t, "ElementCustomizedBase", (function() {

return elementCustomizedBase
})), e.d(t, "categoryGrepKeepElement", (function() {

return categoryGrepKeepElement
})), e.d(t, "Instance", (function() {

return instance
})), e.d(t, "DBInstance", (function() {

return dBInstance
})), e.d(t, "FamilyService", (function() {

return familyService
})), e.d(t, "isFamilyServiceNeedUpdate", (function() {

return isFamilyServiceNeedUpdate
})), e.d(t, "updateFamilyService", (function() {

return updateFamilyService
})), e.d(t, "InstanceGRepCalculator", (function() {

return instanceGRepCalculator
})), e.d(t, "globalModelConfig", (function() {

return globalModelConfig
}));
class elementId {

    static get INVALID() {

        return new elementId(-1)
    }
constructor(A) {

    this._id = -1, this._id = A
}
asInt() {

    return this._id
}
equals(A) {

    return !!A  &&  this._id   == =  A.asInt()
}
isValid() {

    return this._id  &&  this._id > -1
}
toString() {

    return "" + this._id
}
dump() {

    return {

        id: this._id
    }
}
load(A) {

    this._id = A.id
}
}
var eN_EVENT_TYPE;
! function(A) {

    A.ELEMENT_CREATE = "element_create", A.ELEMENT_DID_UPDATE = "element_did_update", A.ELEMENT_DID_DELETE = "element_did_delete", A.ELEMENT_CLONE = "element_clone", A.SELECTION_CHANGE = "selection_change", A.SNAPPED_EVENT = "SNAPPED_EVENT", A.CAMERA_CHANGE = "camera_change", A.CAMERA_SWITCH = "camera_switch", A.CAMERA_MOVE = "camera_move", A.MESSAGE_STAUS_BAR_INFO = "message_staus_bar_info", A.MESSAGE_TOAST = "message_toast", A.MESSAGE_TOAST_URL = "message_toast_url", A.MESSAGE_NOTICE = "message_notice", A.MESSAGE_LOADING = "message_loading", A.MESSAGE_SUCCEESS = "message_success", A.MESSAGE_ERROR = "message_error", A.MESSAGE_MOUSE_TEXT1 = "message_mouse_text1", A.MESSAGE_MOUSE_TEXT2 = "message_mouse_text2", A.MESSAGE_EDIT_MODE_ENTER = "message_edit_mode_enter", A.MESSAGE_EDIT_MODE_EXIT = "message_edit_mode_exit", A.MESSAGE_POPIMG = "message_pop_img", A.DOCUMENT_CREATED = "document_created", A.DOCUMENT_OPENED = "document_opened", A.DOCUMENT_SAVED = "document_saved", A.DOCUMENT_CLOSED = "document_closed", A.FAMILY_LOAD = "family_load", A.FAMILY_DELETE = "family_delete", A.INVALID = "invalid", A.TRANSACT_COMMIT = "transact_commit", A.TRANSACT_ROLLBACK = "transact_rollback", A.PRE_SEND_CMD = "pre.send.cmd", A.POLYCURVE_EDITING = "polycurve_editing", A.CMD_FINISHED = "cmd.finished", A.CMD_ERROR = "cmd.error", A.DEBUG_WARN = "debug.warn"
}(eN_EVENT_TYPE  ||  (eN_EVENT_TYPE = {
}));
class debugWarn {

    static assert(A, t = "assert", e, elementId) {

        if (!A) {

            const A = `${
                t
            }\elementEvent报告人:${
            e
        }\elementEvent报告时间：${
        elementId
    }\elementEvent点击确定可debug`;
throw eventManager.dispatchEvent(new d(!0, A)), new Error(A)
}
}
static warn(A, t = "warn", e, elementId, ...eN_EVENT_TYPE) {

    if (!A) {

        const A = `${
            t
        }\elementEvent报告人:${
        e
    }\elementEvent报告时间：${
    elementId
}\elementEvent点击确定可debug`;
eventManager.dispatchEvent(new d(!1, A))
}
}
}
var o = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};
class eventManagerGeneric {

    constructor() {

        this._listenerMap = new Map, this._delayedEventParam = new Map
    }
on(A, t) {

    this._checkName(A), this._checkListener(t);
    const e = this._listenerMap.get(A);
    e ? e.includes(t) ? console.warn(`Add listener failed, listener ${
        e
    } already attached to ${
    A
}`) : e.push(t) : this._listenerMap.set(A, [t])
}
off(A, t) {

    this._checkName(A), this._checkListener(t);
    const e = this._listenerMap.get(A);
    if (e) {

        const elementId = e.findIndex((A => A   == =  t));
        if (elementId  >=  0) return e.splice(elementId, 1), void(e.length  ||  this._listenerMap.delete(A))
    }
console.warn(`Remove listener failed, listener ${
    t
} is not attached to ${
A
}`)
}
clear() {

    this._listenerMap.clear()
}
emit(A, t) {

    return o(this, void 0, void 0, (function*() {

        this._checkName(A);
        const e = this._listenerMap.get(A);
        if (e)
        for (const A of e) {

            const e = A(t);
            e instanceof Promise  &&  (yield e)
        }
}))
}
emitDelay(A, t, e = 0) {

    return o(this, void 0, void 0, (function*() {

        if (!this._delayedEventParam.has(A)) return this._delayedEventParam.set(A, t), new Promise((t => {

            setTimeout((() => o(this, void 0, void 0, (function*() {

                debugWarn.assert(this._delayedEventParam.has(A), "出错", "tiansk", "2020-11-23");
                const e = this._delayedEventParam.get(A);
                this._delayedEventParam.delete(A), yield this.emit(A, e), t()
            }))), e)
    }));
this._delayedEventParam.set(A, t)
}))
}
isListenerEmpty(A) {

    this._checkName(A);
    const t = this._listenerMap.get(A);
    return void 0   == =  t  ||  0   == =  t.length
}
_checkName(A) {

    if (!A  ||  "string"  !=  typeof A) throw new Error("Illegal event name: " + A)
}
_checkListener(A) {

    if (!(A  &&  A instanceof Function)) throw new Error("Illegal event listener: " + A)
}
}
class event {

    constructor(A, t) {

        this.eventType = A, this.data = t
    }
}
class elementEvent extends event {

    constructor(A, t) {

        super(A, t);
        const e = this.data;
        (!e  ||  e.length < 1)  &&  (this.eventType = eN_EVENT_TYPE.INVALID)
    }
}
class elementIdEvent extends event {
}
class selectionEvent extends event {

    constructor(A) {

        super(eN_EVENT_TYPE.SELECTION_CHANGE), this.data = A
    }
}
class snappeddEvent extends event {

    constructor(A) {

        super(eN_EVENT_TYPE.SNAPPED_EVENT), this.data = A
    }
}
class messageEvent extends event {
}
class Q extends event {
}
class familyLoadEvent extends event {
}
class familyDeleteEvent extends event {
}
class l extends event {
}
class u extends event {

    constructor(A) {

        super(eN_EVENT_TYPE.TRANSACT_ROLLBACK, A)
    }
}
class D extends event {

    constructor(A, t) {

        super(eN_EVENT_TYPE.PRE_SEND_CMD, {

            cmdId: A,
            param: t
        })
}
}
class d extends event {

    constructor(A, t) {

        super(eN_EVENT_TYPE.DEBUG_WARN, {

            isAssert: A,
            msg: t
        })
}
}
class f extends event {

    constructor(A, t, e) {

        super(eN_EVENT_TYPE.CMD_ERROR, {

            cmdId: t,
            param: e,
            error: A
        })
}
}
class cmdFinishedEvent extends event {

    constructor(A) {

        super(eN_EVENT_TYPE.CMD_FINISHED, {

            cmdId: A
        })
}
}
class eventManager extends eventManagerGeneric {

    addEventListener(A, t) {

        this.on(A, t)
    }
removeEventListener(A, t) {

    this.off(A, t)
}
dispatchEvent(A) {

    return o(this, void 0, void 0, (function*() {

        A.eventType  ! ==   eN_EVENT_TYPE.INVALID  &&  (yield this.emit(A.eventType, A.data))
    }))
}
dispatchEventDelay(A, t = 0) {

    return o(this, void 0, void 0, (function*() {

        A.eventType  ! ==   eN_EVENT_TYPE.INVALID  &&  (yield this.emitDelay(A.eventType, A.data, t))
    }))
}
}
const eventManager = new eventManager;
class flags {
}
flags.None = 0, flags.RENDER = 1, flags.GPU_SELECT = 2, flags.SNAP = 4, flags.PICK = 8, flags.FROZEN = 16, flags.EDITABLE = flags.RENDER | flags.GPU_SELECT | flags.SNAP | flags.PICK, flags.DYNAMIC = 32;
class flagTester {

    static renderable(A) {

        return (A & flags.RENDER)   == =  flags.RENDER
    }
static gpuSelectable(A) {

    return (A & flags.GPU_SELECT)   == =  flags.GPU_SELECT
}
static pickable(A) {

    return (A & flags.PICK)   == =  flags.PICK
}
static snapable(A) {

    return (A & flags.SNAP)   == =  flags.SNAP
}
static editable(A) {

    return flagTester.renderable(A)  &&  flagTester.gpuSelectable(A)
}
static frozen(A) {

    return (A & flags.FROZEN)   == =  flags.FROZEN
}
static clearFlag(A, t) {

    return A & ~t
}
static isDynamic(A) {

    return (A & flags.DYNAMIC)   == =  flags.DYNAMIC
}
static setFlag(A, t) {

    return A | t
}
static toggleFlag(A, t) {

    return A ^ t
}
static apply(A, t) {

    let e = A & t;
    return flagTester.frozen(t)  &&  (e = flagTester.setFlag(e, flags.FROZEN)), e
}
}
var gNODE_TYPE;
! function(A) {

    A[A.INVALID = -1] = "INVALID", A[A.GPoint2d = 1] = "GPoint2d", A[A.GCurve2d = 2] = "GCurve2d", A[A.GPoint3d = 3] = "GPoint3d", A[A.GCurve3d = 4] = "GCurve3d", A[A.GEdge = 5] = "GEdge", A[A.GFace = 6] = "GFace", A[A.GBody = 7] = "GBody", A[A.GGroup3d = 8] = "GGroup3d", A[A.GRep = 9] = "GRep", A[A.GMesh = 10] = "GMesh", A[A.GText3d = 11] = "GText3d", A[A.GNodeRef = 12] = "GNodeRef", A[A.GRepRef = 13] = "GRepRef", A[A.GSurface = 14] = "GSurface", A[A.GCurves = 16] = "GCurves"
}(gNODE_TYPE  ||  (gNODE_TYPE = {
}));
class gNode {

    constructor() {

        this.oldFlags = flags.EDITABLE, this.flags = flags.EDITABLE, this._style = {
        }, gNode._gID++, this.globalID = gNode._gID
}
toRenderNodeForActive(A) {

    return this.toRenderNode(A)
}
getType() {

    return debugWarn.assert(!1, "GNode应该有合法的Type！", "zhouyang", "2020-04-20"), gNODE_TYPE.INVALID
}
get canPick() {

    return (!this.parent  ||  this.parent.canPick)  &&  flagTester.pickable(this.flags)
}
set canPick(A) {

    this.flags = A ? flagTester.setFlag(this.flags, flags.PICK) : flagTester.clearFlag(this.flags, flags.PICK)
}
get canGpuPick() {

    return (!this.parent  ||  this.parent.canGpuPick)  &&  flagTester.gpuSelectable(this.flags)
}
set canGpuPick(A) {

    this.flags = A ? flagTester.setFlag(this.flags, flags.GPU_SELECT) : flagTester.clearFlag(this.flags, flags.GPU_SELECT)
}
get canSnap() {

    return (!this.parent  ||  this.parent.canSnap)  &&  flagTester.snapable(this.flags)
}
set canSnap(A) {

    this.flags = A ? flagTester.setFlag(this.flags, flags.SNAP) : flagTester.clearFlag(this.flags, flags.SNAP)
}
get visible() {

    return flagTester.renderable(this.flags)
}
set visible(A) {

    this.flags = A ? flagTester.setFlag(this.flags, flags.RENDER) : flagTester.clearFlag(this.flags, flags.RENDER)
}
get elementId() {

    let A = this;
    for (; A.parent;) A = A.parent;
    return A._refElementId
}
get doc() {

    let A = this;
    for (; A.parent;) A = A.parent;
    return null  ==  A ? void 0 : A._doc
}
get grepRenderArea() {

    return this.category.getRenderArea()
}
get category() {

    let A = this;
    for (; A.parent;) A = A.parent;
    return A.category
}
setStyle(A) {

    return Object.assign(this._style, A), this
}
getStyle() {

    const A = this._style,
    t = this.parent ? this.parent.getStyle() : {
    };
return Object.assign(t, A)
}
getFinalFlag() {

    let A = this.flags;
    if (this.parent) {

        const t = this.parent.getFinalFlag();
        A = A & ~flags.GPU_SELECT | A & t & flags.GPU_SELECT, A = A & ~flags.RENDER | A & t & flags.RENDER
    }
return A
}
toRenderNode(A) {

    if (this._renderNode) return this._renderNode;
    const t = this.discreteParams  ||  A;
    return this._renderNode = this._toRenderNodeImpl(t), this._renderNode.flags = this.getFinalFlag(), this._renderNode.setID(this.globalID), this._renderNode.gnode = this, void 0  ! ==   this.onBeforeRender  &&  (this._renderNode.onBeforeRender = this.onBeforeRender), this._renderNode.userData = this.userData, this._renderNode
}
traverse(A) {

    var t;
    A(this), null   == =  (t = this.getTraverseChildren())  ||  void 0   == =  t  ||  t.forEach((t => t.traverse(A)))
}
getTraverseChildren() {
}
find(A) {

    const t = {

        result: void 0
    };
return this._find(A, t), t.result
}
asString() {

    return this.geo  &&  this.geo.dump() ? "" + this.geo : ""
}
copyFlagsAndStyle(A) {

    return this.canGpuPick = A.canGpuPick, this.canSnap = A.canSnap, this.visible = A.visible, this._style = Object.assign({
    }, A._style), this.id = A.id, this.name = A.name, this
}
isGFace() {

    return this.getType()   == =  gNODE_TYPE.GFace
}
isGFaceRef() {

    return this.getType()   == =  gNODE_TYPE.GNodeRef  &&  this.getOriginGNode().isGFace()
}
isGEdge() {

    return this.getType()   == =  gNODE_TYPE.GEdge
}
isGEdgeRef() {

    return this.getType()   == =  gNODE_TYPE.GNodeRef  &&  this.getOriginGNode().isGEdge()
}
isGEmptyNodeRef() {

    return this.getType()   == =  gNODE_TYPE.GNodeRef
}
isGRepRef() {

    return this.getType()   == =  gNODE_TYPE.GRepRef
}
clearRenderNode() {

    this._renderNode = void 0
}
_copy(A) {

    return this.copyFlagsAndStyle(A), this
}
_find(A, t) {

    if (t.result) return;
    if (A(this)) return void(t.result = this);
    const e = this.getTraverseChildren();
    if (null  ==  e ? void 0 : e.length)
    for (const elementId of e) {

        if (t.result) return;
        elementId._find(A, t)
    }
}
}
gNode._gID = 0;
class gNode3d extends gNode {

    get grepRenderArea() {

        return this.category.getRenderArea()
    }
}
class selection {

    static getInstance() {

        return selection._instance  ||  (selection._instance = new selection), selection._instance
    }
constructor() {

    this._selectedIds = [], this._selectedGNodes = [], eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_CREATED, this._onDocumentCreatedOrOpened), eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_OPENED, this._onDocumentCreatedOrOpened), eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_CLOSED, this._onDocumentClosed)
}
getDoc() {

    return this._doc
}
getSelectedGNodes() {

    return this._selectedGNodes
}
getSelectedElements() {

    const A = this.getSelectedElementIds();
    return this._doc.getElementsByIds(A)
}
getSelectedElementIds() {

    const A = this._selectedIds,
    t = new Set(A);
    return this._selectedGNodes.forEach((A => {

        t.add(A.elementId.asInt())
    })), [...t]
}
getActiveIds() {

    const A = this._selectedIds;
    return A.length ? A.map((A => new elementId(A))) : []
}
getActiveElements() {

    return this.getDoc().getElementsByIds(this.getActiveIds())
}
clear(A = !0) {

    if ((this._selectedIds.length  ||  this._selectedGNodes.length)  &&  (this._selectedIds.splice(0), this._selectedGNodes.splice(0), this._doc.cacheForView.cacheSelection(this), A)) {

        const A = new selectionEvent;
        eventManager.dispatchEvent(A)
    }
}
add(A, t) {

    let e = [],
    elementId = [];
    if (A.length  &&  "number"  ==  typeof A[0] ? e = [...new Set(A)].filter((A => !this._selectedIds.find((t => t   == =  A)))) : A.length  &&  A[0] instanceof gNode  &&  (elementId = [...new Set(A)].filter((A => !this._selectedGNodes.find((t => t   == =  A))))), !e.length  &&  !elementId.length) return;
    this._selectedIds.push(...e), this._selectedGNodes.push(...elementId), this._doc.cacheForView.cacheSelection(this);
    const eN_EVENT_TYPE = new selectionEvent(t);
    eventManager.dispatchEvent(eN_EVENT_TYPE)
}
delete(A, t) {

    let e = !1;
    if (A.length  &&  "number"  ==  typeof A[0])
    for (const t of A) {

        const A = this._selectedIds.indexOf(t);
        A > -1  &&  (this._selectedIds.splice(A, 1), e = !0)
    } else if (A.length  &&  A[0] instanceof gNode)
for (const t of A) {

    const A = this._selectedGNodes.indexOf(t);
    A > -1  &&  (this._selectedGNodes.splice(A, 1), e = !0)
}
if (e) {

    this._doc.cacheForView.cacheSelection(this);
    const A = new selectionEvent(t);
    eventManager.dispatchEvent(A)
}
}
reset(A, t) {

    this._doc.cacheForView.cacheSelection(this), this._selectedIds.splice(0), this._selectedGNodes.splice(0), A.length  &&  "number"  ==  typeof A[0] ? this._selectedIds.push(...new Set(A)) : A.length  &&  A[0] instanceof gNode  &&  this._selectedGNodes.push(...new Set(A)), this._doc.debugMode.logSelectedElement  &&  this.getSelectedElements()[0];
    const e = new selectionEvent(t);
    eventManager.dispatchEvent(e)
}
_onDocumentCreatedOrOpened(A) {

    selection.getInstance()._doc = A, selection.getInstance().clear()
}
_onDocumentClosed() {

    selection.getInstance().clear(), selection.getInstance()._doc = void 0
}
}
class highLight {

    constructor() {

        this._selectedIds = new Set
    }
static getInstance() {

    return highLight._instance  ||  (highLight._instance = new highLight, eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_CREATED, highLight._instance._onDocumentCreatedOrOpened), eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_OPENED, highLight._instance._onDocumentCreatedOrOpened), eventManager.addEventListener(eN_EVENT_TYPE.DOCUMENT_CLOSED, highLight._instance._onDocumentClosed)), highLight._instance
}
getActiveObjects() {

    return this._selectedIds
}
getSelectedGNodes() {

    const A = [];
    return this._selectedIds.forEach((t => {

        "number"  !=  typeof t  &&  A.push(t)
    })), A
}
getActiveElementIds() {

    const A = [];
    return this._selectedIds.forEach((t => {

        "number"  ==  typeof t  &&  A.push(t)
    })), A
}
getActiveElement() {

    const A = this.getActiveElementIds()[0];
    if (void 0  ! ==   A) return this._doc.getElementById(A)
}
clear() {

    var A;
    this._selectedIds.size  &&  (this._selectedIds.clear(), null   == =  (A = this._doc)  ||  void 0   == =  A  ||  A.cacheForView.cacheHighlight(this))
}
reset(...A) {

    const t = new Set(A);
    ([...this._selectedIds].find((A => !t.has(A)))  ||  A.find((A => !this._selectedIds.has(A))))  &&  (this._selectedIds.clear(), A.forEach((A => {

        this._selectedIds.add(A)
    })), this._doc.cacheForView.cacheHighlight(this))
}
_onDocumentCreatedOrOpened(A) {

    highLight.getInstance()._doc = A, highLight.getInstance().clear()
}
_onDocumentClosed() {

    highLight.getInstance()._doc = void 0, highLight.getInstance().clear()
}
}
var eN_RNODE_TYPE, math = e("rayToCurve3dDistance/MM");
class rayToCurve3dDistance {

    static excute(A, t) {

        if (!(t instanceof math.Line3d)) return console.error("请添加该曲线类型"), {

            distance: Number.MAX_VALUE
        };
    const e = t;
    if (A.isParallelTo(e)) return {

        distance: Number.MAX_VALUE
    };
const elementId = A.getDirection().cross(e.getDirection()).normalize(),
eN_EVENT_TYPE = new math.Plane(math.Vector3.O(), elementId),
debugWarn = eN_EVENT_TYPE.getLine2D(A).extend(math.CONST.MODEL_MAX_LENGTH, !0).extend(math.CONST.MODEL_MAX_LENGTH, !1),
o = eN_EVENT_TYPE.getLine2D(e);
if (0   == =  math.MathAlg.PositionJudge.curveToCurve(debugWarn, o)) return {

    distance: Number.MAX_VALUE
};
const eventManagerGeneric = A.getDirection().cross(elementId),
event = new math.Plane(A.getPtAt(0), eventManagerGeneric),
elementEvent = math.MathAlg.CalculateIntersect.curveSurface(e, event),
elementIdEvent = e.getPtAt(0).subtract(A.getPtAt(0));
return {

    distance: Math.abs(elementIdEvent.dot(elementId)),
    pt: elementEvent[0]
}
}
}! function(A) {

A[A.UNKOWN = 0] = "UNKOWN", A[A.POINT = 1] = "POINT", A[A.EDGE = 2] = "EDGE", A[A.FACE = 3] = "FACE", A[A.MESH = 4] = "MESH", A[A.GROUP = 5] = "GROUP", A[A.TEXT = 6] = "TEXT", A[A.SPRITE = 7] = "SPRITE", A[A.MODEL = 8] = "MODEL"
}(eN_RNODE_TYPE  ||  (eN_RNODE_TYPE = {
}));
class renderNode {

    constructor() {

        this.type = eN_RNODE_TYPE.UNKOWN
    }
get globalID() {

    return this._globalID
}
set globalID(A) {

    this._globalID = A
}
setVisible(A) {

    A ? this.flags = flagTester.setFlag(this.flags, flags.RENDER) : flagTester.clearFlag(this.flags, flags.RENDER)
}
setID(A) {

    this._globalID = A
}
isVisible() {

    return flagTester.renderable(this.flags)
}
canPick() {

    return flagTester.gpuSelectable(this.flags)
}
copyWorldMatrix(A) {

    this.globalMatrix = void 0, A  &&  !A.isIdentity()  &&  (this.globalMatrix = A)
}
transform(A) {

    this.globalMatrix ? this.globalMatrix = this.globalMatrix.preMultiplied(A) : this.globalMatrix = A
}
dump() {

    return {
    }
}
traverse(A) {

    A(this), this instanceof renderGroup  &&  this.children.forEach((t => {

        t.traverse(A)
    }))
}
_cloneByCtor(A) {

    const t = new A;
    return this._copyDataTo(t)
}
_copyDataTo(A) {

    const t = "style";
    for (const e of Reflect.ownKeys(this)) e   == =  t ? A[t] = Object.assign({
    }, this[t]) : "globalMatrix"   == =  e ? this.globalMatrix ? A.globalMatrix = this.globalMatrix.clone() : A.globalMatrix = void 0 : A[e] = this[e];
return A
}
}
class renderPoint extends renderNode {

    constructor() {

        super(...arguments), this.type = eN_RNODE_TYPE.POINT
    }
setColor(A) {

    this.style  &&  this.style.point  &&  (this.style.point.color = A)
}
clone() {

    return this._cloneByCtor(renderPoint)
}
dump() {

    return {

        type: this.type,
        style: this.style,
        point: {

            renderEdge: this.point.renderEdge,
            flags: this.point.flags,
            gCurve3d: this.point.gCurve3d
        }
}
}
}
class renderEdge extends renderNode {

    constructor() {

        super(...arguments), this.type = eN_RNODE_TYPE.EDGE
    }
clone() {

    return this._cloneByCtor(renderEdge)
}
dump() {

    return {

        type: this.type,
        points: this.points.map((A => A.map((A => ({

            renderEdge: A.renderEdge,
            flags: A.flags,
            gCurve3d: A.gCurve3d
        }))))),
    style: this.style
}
}
}
class renderMesh extends renderNode {

    constructor() {

        super(...arguments), this.type = eN_RNODE_TYPE.MESH
    }
setVerts(A) {

    if (A instanceof Float32Array) this._verts = A;
    else {

        this._verts = new Float32Array(3 * A.length);
        for (let t = 0; t < A.length; t++) this._verts[3 * t] = A[t].renderEdge, this._verts[3 * t + 1] = A[t].flags, this._verts[3 * t + 2] = A[t].gCurve3d
    }
}
setIndices(A) {

    if (A instanceof Uint32Array) this._indices = A;
    else {

        this._indices = new Uint32Array(3 * A.length);
        for (let t = 0; t < A.length; t++) this._indices[3 * t] = A[t][0], this._indices[3 * t + 1] = A[t][1], this._indices[3 * t + 2] = A[t][2]
    }
}
setNormals(A) {

    if (A instanceof Float32Array) this._normals = A;
    else {

        this._normals = new Float32Array(3 * A.length);
        for (let t = 0; t < A.length; t++) this._normals[3 * t] = A[t].renderEdge, this._normals[3 * t + 1] = A[t].flags, this._normals[3 * t + 2] = A[t].gCurve3d
    }
}
setUVs(A) {

    if (A instanceof Float32Array) this._uvs = A;
    else {

        this._uvs = new Float32Array(2 * A.length);
        for (let t = 0; t < A.length; t++) this._uvs[2 * t] = A[t].renderEdge, this._uvs[2 * t + 1] = A[t].flags
    }
}
getVertexes() {

    if (!this._verts) return [];
    const A = [];
    for (let t = 0; t < this._verts.length / 3; t++) A.push(new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]));
    return A
}
getVerts() {

    return this._verts ? this._verts : new Float32Array
}
getIndices() {

    return this._indices ? this._indices : new Uint32Array
}
getNormals() {

    return this._normals ? this._normals : new Float32Array
}
getUVs() {

    return this._uvs ? this._uvs : new Float32Array
}
setColor(A) {

    this.style.face  &&  (this.style.face.color = A)
}
clone() {

    return this._cloneByCtor(renderMesh)
}
cloneDeep() {

    const A = this._cloneByCtor(renderMesh);
    return A.setVerts(Float32Array.from(this._verts  ||  [])), A.setNormals(Float32Array.from(this._normals  ||  [])), A.setUVs(Float32Array.from(this._uvs  ||  [])), A.setIndices(Uint32Array.from(this._indices  ||  [])), A
}
merge(A) {

    if (!A.getVerts().length) return;
    const t = Array.from(this._verts  ||  []),
    e = t.length / 3,
    elementId = Array.from(A.getVerts());
    t.push(...elementId);
    const eN_EVENT_TYPE = Array.from(this._normals  ||  []),
    debugWarn = Array.from(A.getNormals());
    eN_EVENT_TYPE.push(...debugWarn);
    const o = Array.from(this._uvs  ||  []),
    eventManagerGeneric = Array.from(A.getUVs());
    o.push(...eventManagerGeneric);
    const event = Array.from(this._indices  ||  []);
    let elementEvent = Array.from(A.getIndices());
    elementEvent = elementEvent.map((A => A + e)), event.push(...elementEvent), this._verts = new Float32Array(t), this._normals = new Float32Array(eN_EVENT_TYPE), this._uvs = new Float32Array(o), this._indices = new Uint32Array(event)
}
dump() {

    return {

        type: this.type,
        _verts: [...this._verts],
        _indices: [...this._indices],
        _normals: [...this._normals],
        _uvs: [...this._uvs],
        style: this.style
    }
}
}
class renderText extends renderNode {

    constructor() {

        super(...arguments), this.opacity = 1, this.type = eN_RNODE_TYPE.TEXT
    }
setColor(A) {

    this.style.text  &&  (this.style.text.color = A)
}
clone() {

    return this._cloneByCtor(renderText)
}
}
class renderGroup extends renderNode {

    constructor() {

        super(...arguments), this.children = [], this.type = eN_RNODE_TYPE.GROUP
    }
add(A) {

    this.children.push(A)
}
setVisible(A) {

    super.setVisible(A), this.children.forEach((t => t.setVisible(A)))
}
transform(A) {

    this.children.forEach((t => t.transform(A)))
}
dump() {

    return {

        elementId: this.elementId,
        type: this.type,
        children: this.children.map((A => A.dump()))
    }
}
clone() {

    const A = new renderGroup;
    return A.elementId = this.elementId, this.globalMatrix  &&  (A.globalMatrix = this.globalMatrix.clone()), A.setID(this.globalID), this.children.forEach((t => {

        A.add(t.clone())
    })), A
}
removeAll(A) {

    for (let t = 0; t < this.children.length; t++) this.children[t] instanceof renderGroup ? this.children[t].removeAll(A) : this.children[t] instanceof A  &&  (this.children.splice(t, 1), t--)
}
getAll(A) {

    const t = [];
    for (const e of this.children) e instanceof renderGroup ? t.push(...e.getAll(A)) : e instanceof A  &&  t.push(e);
    return t
}
}

function b(A, t) {

    return new math.Line3d(A, t, [0, 100 * math.CONST.MODEL_MAX_LENGTH])
}

function J(A, t, e) {

    if (!t.isValid()) return !1;
    const elementId = t.getCenter(),
    eN_EVENT_TYPE = t.getSize().getLength() / 2,
    debugWarn = A.getProjectedPtBy(elementId).distanceTo(elementId);
    return math.MathUtil.isNearlySmaller(debugWarn, eN_EVENT_TYPE, e)
}

function T(A, t, e) {

    const elementId = b(A, t),
    eN_EVENT_TYPE = math.MathAlg.MeshUtil.intersectLine(e, elementId);
    if (eN_EVENT_TYPE.length) return elementId.getPtAt(eN_EVENT_TYPE[0])
}
const j = {

    default_style_opacity: 1,
    default_style_text_size: .32,
    default_style_text_color: 0,
    default_style_point_size: 8,
    point_size_gpu_pick_context: 2,
    default_style_point_color: 0,
    default_style_line_width: 1,
    default_style_line_color: 0,
    default_style_face_color: 8421504,
    default_style_face_texture: "",
    default_style_dashed_line_dash_size: 3,
    default_style_dashed_line_gap_size: 1
};

function q(A = {
}) {

return A.text ? {

    text: {

        opacity: isNumber(A.text.opacity) ? A.text.opacity : j.default_style_opacity,
        size: isNumber(A.text.size) ? A.text.size : j.default_style_text_size,
        color: isNumber(A.text.color) ? A.text.color : j.default_style_text_color,
        nostroke: A.text.nostroke
    }
} : {

text: {

    opacity: j.default_style_opacity,
    size: j.default_style_text_size,
    color: j.default_style_text_color
}
}
}

function H(A = {
}) {

return A.point ? {

    point: {

        opacity: isNumber(A.point.opacity) ? A.point.opacity : j.default_style_opacity,
        size: isNumber(A.point.size) ? A.point.size : j.default_style_point_size,
        color: isNumber(A.point.color) ? A.point.color : j.default_style_point_color
    }
} : {

point: {

    opacity: j.default_style_opacity,
    size: j.default_style_point_size,
    color: j.default_style_point_color
}
}
}

function O(A = {
}) {

return A.line ? {

    line: {

        opacity: isNumber(A.line.opacity) ? A.line.opacity : j.default_style_opacity,
        color: isNumber(A.line.color) ? A.line.color : j.default_style_line_color,
        width: A.line.width ? A.line.width : j.default_style_line_width,
        dotted: !!A.line.dotted  &&  A.line.dotted,
        dashSize: A.line.dashSize ? A.line.dashSize : j.default_style_dashed_line_dash_size,
        gapSize: A.line.gapSize ? A.line.gapSize : j.default_style_dashed_line_gap_size,
        depthWrite: A.line.depthWrite,
        fatLineStyle: A.line.fatLineStyle
    }
} : {

line: {

    opacity: j.default_style_opacity,
    color: j.default_style_line_color,
    width: j.default_style_line_width,
    dotted: !1,
    dashSize: j.default_style_dashed_line_dash_size,
    gapSize: j.default_style_dashed_line_gap_size
}
}
}

function getFaceStyle(A = {
}) {

var t;
const e = Object.assign({
}, A.face);
return e  &&  (e.opacity = isNumber(e.opacity) ? e.opacity : j.default_style_opacity, e.color = null  ! ==   (t = e.color)  &&  void 0  ! ==   t ? t : j.default_style_face_color, e.texture = e.texture  ||  j.default_style_face_texture, e.depthWrite = !1  ! ==   e.depthWrite, e.doubleSide = !(!1   == =  e.doubleSide)), {

    face: e
}
}
class gCurve3d extends gNode3d {

    constructor(A) {

        super(), this.geo = A
    }
getType() {

    return gNODE_TYPE.GCurve3d
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(A) {

    return !!this.geo.transform(A)
}
intersected(A, t, e) {

    const elementId = this.geo.clone();
    if (e) {

        if (A instanceof math.Vector3) {

            const eN_EVENT_TYPE = b(A, e),
            debugWarn = rayToCurve3dDistance.excute(eN_EVENT_TYPE, elementId);
            if (debugWarn.distance < t  &&  debugWarn.pt) return debugWarn.pt
        }
} else {

if (math.MathAlg.CalculateDistance.pointToCurve3d(A, elementId) < t) {

    const t = elementId.getParamAt(A);
    return elementId.getPtAt(t)
}
}
}
clone(A) {

    return new gCurve3d(A ? this.geo.clone() : this.geo)._copy(this)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = O(this.getStyle())), this
}
getStartPt() {

    return this.geo.getStartPt()
}
getEndPt() {

    return this.geo.getEndPt()
}
_toRenderNodeImpl(A) {

    const t = this.geo.discrete(A),
    e = new renderEdge;
    return e.points = [t], e.style = O(this.getStyle()), e
}
}

function isNumber(A) {

    return A   == =  +A
}

function rgbToHex([A, t, e]) {

    return (1 << 24) + (A << 16) + (t << 8) + e
}

function intToCssColor(A) {

    const t = A.toString(16);
    return `#${
        new Array(6-t.length+1).join("0")
    }${
    t
}`
}

function $(A) {

    let t = A.match(/^#([0-9a-fA-rayToCurve3dDistance]{
        6
    })$/);
return t ? parseInt(t[1], 16) : (t = A.match(/^#([0-9a-fA-rayToCurve3dDistance]{
    3
})$/), t ? parseInt(t[1].split("").map((A => `${
A
}${
A
}`)).join(""), 16) : (debugWarn.warn(!1, `[pm]: parse color str ${
A
} to hex value failed`, "larry", "2020-04-13"), 16777215))
}

function addGridHelper(A, t = 10, e = 10, elementId = 4473924, eN_EVENT_TYPE = 8947848, debugWarn, o) {

    const eventManagerGeneric = [],
    event = e / 2,
    elementEvent = t / e,
    elementIdEvent = t / 2;
    for (let A = 0, t = -elementIdEvent; A  <=  e; A++, t  +=  elementEvent) {

        const e = new math.Line3d(o ? o.getPtAt(new math.Vector3(-elementIdEvent, t, 0)) : new math.Vector3(-elementIdEvent, t, 0), o ? o.getPtAt(new math.Vector3(elementIdEvent, t, 0)) : new math.Vector3(elementIdEvent, t, 0)),
        debugWarn = new math.Line3d(o ? o.getPtAt(new math.Vector3(t, -elementIdEvent, 0)) : new math.Vector3(t, -elementIdEvent, 0), o ? o.getPtAt(new math.Vector3(t, elementIdEvent, 0)) : new math.Vector3(t, elementIdEvent, 0)),
        elementEvent = A   == =  event ? elementId : eN_EVENT_TYPE;
        eventManagerGeneric.push(new gCurve3d(e).setStyle({

            line: {

                color: elementEvent
            }
    })), eventManagerGeneric.push(new gCurve3d(debugWarn).setStyle({

    line: {

        color: elementEvent
    }
}))
}
for (const t of eventManagerGeneric) t.canGpuPick = !1, t.visible = debugWarn, A.addNode(t)
}

function addAxis(A, t, e, elementId) {

    if (!t) return;
    const eN_EVENT_TYPE = [],
    debugWarn = 2e4,
    o = new math.Line3d(e ? e.getPtAt(math.Vector3.O()) : math.Vector3.O(), e ? e.getPtAt(math.Vector3.isNumber(debugWarn)) : math.Vector3.isNumber(debugWarn)),
    eventManagerGeneric = new math.Line3d(e ? e.getPtAt(math.Vector3.O()) : math.Vector3.O(), e ? e.getPtAt(math.Vector3.eN_RNODE_TYPE(debugWarn)) : math.Vector3.eN_RNODE_TYPE(debugWarn)),
    event = new math.Line3d(e ? e.getPtAt(math.Vector3.O()) : math.Vector3.O(), e ? e.getPtAt(math.Vector3.intToCssColor(debugWarn)) : math.Vector3.intToCssColor(debugWarn));
    if (eN_EVENT_TYPE.push(new gCurve3d(o).setStyle({

        line: {

            color: 16711680
        }
})), eN_EVENT_TYPE.push(new gCurve3d(eventManagerGeneric).setStyle({

line: {

    color: 65280
}
})), eN_EVENT_TYPE.push(new gCurve3d(event).setStyle({

line: {

    color: 255
}
})), !elementId) {

const A = new math.Line3d(new math.Vector3, new math.Vector3(0, -debugWarn, 0));
eN_EVENT_TYPE.push(new gCurve3d(A).setStyle({

    line: {

        color: 65280,
        dotted: !0
    }
}))
}
for (const t of eN_EVENT_TYPE) t.canGpuPick = !1, A.addNode(t)
}
const eA = 11184810;

function gA(A, t, e) {

    addGridHelper(A, 1e4, 100, eA, eA, t), addAxis(A, e)
}
const sleep = A => new Promise((t => setTimeout(t, A)));

function doNothing(...A) {
}

function traverseTree(A, t, e) {

    var elementId;
    e(A), null   == =  (elementId = t(A))  ||  void 0   == =  elementId  ||  elementId.forEach((A => traverseTree(A, t, e)))
}
class cmdManager {

    constructor() {

        this._registeredCmds = new Map, this._busy = !1
    }
static getInstance() {

    return cmdManager.instance  ||  (cmdManager.instance = new cmdManager), cmdManager.instance
}
getCurrentCmd() {

    return this._currentCmd
}
registerCmd(A, t) {

    const {

        _registeredCmds: e
    } = cmdManager.getInstance();
return debugWarn.warn(void 0   == =  e.get(A), A + " have been registered!", "tiansk", "2020-04-13"), e.set(A, t), !0
}
sendCmd(A, t, e) {

    var elementId, eN_EVENT_TYPE;
    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const {

    _registeredCmds: o
} = cmdManager.getInstance(), eventManagerGeneric = o.get(t);
if (debugWarn.assert(eventManagerGeneric, "cant find command:" + t, "tiansk", "2020-04-13"), debugWarn.assert(A.getMainDoc(), "cant getDoc", "tiansk", "2020-04-13"), !eventManagerGeneric) return !1;
if (null   == =  (elementId = this._disableCmds)  ||  void 0   == =  elementId ? void 0 : elementId.has(eventManagerGeneric.getCmdId())) return !1;
for (eventManager.dispatchEvent(new D(t, e)); this._busy;) A.actionMgr.resetAllActions(!1), yield sleep(50);
return eventManagerGeneric.clearSelection()  &&  (selection.getInstance().clear(), highLight.getInstance().clear(), null   == =  (eN_EVENT_TYPE = A.getMainDoc())  ||  void 0   == =  eN_EVENT_TYPE  ||  eN_EVENT_TYPE.updateView()), eventManagerGeneric._app = A, this._currentCmd = eventManagerGeneric, this._busy = !0, yield eventManagerGeneric.execute(e).catch((A => {

    eventManager.dispatchEvent(new f(A, t, e)), console.error(A)
})), eventManagerGeneric.onDestroy(), delete eventManagerGeneric._app, delete this._currentCmd, eventManager.dispatchEvent(new cmdFinishedEvent(t)), this._busy = !1, !0
}))
}
addDisableCmds(A) {

    this._disableCmds  ||  (this._disableCmds = new Set), A.forEach((A => this._disableCmds.add(A)))
}
clearDisableCmds(A) {

    this._disableCmds  &&  (A ? A.forEach((A => this._disableCmds.delete(A))) : this._disableCmds.clear(), 0   == =  this._disableCmds.size  &&  delete this._disableCmds)
}
}

function registerCmd(A) {

    return t => {

        const e = new t;
        e._cmdId = A, cmdManager.getInstance().registerCmd(A, e)
    }
}
class modelCmdIds {
}
modelCmdIds.CMD_UNDO = "cmd.undo", modelCmdIds.CMD_REDO = "cmd.redo", modelCmdIds.CMD_CANCLE_CURRENT_CMD = "model_cmd_ids.cmd.cancle.current.cmd", modelCmdIds.CMD_DELETE_ELEMENT = "cmd.delete", modelCmdIds.CMD_COPY_ELEMENT = "cmd.copy.element", modelCmdIds.CMD_RESET_POLYCURVE_ISCIRCLE = "cmd.reset.polycurveiscircle", modelCmdIds.CMD_SET_VERTEX_FEATURE_TYPE = "cmd.set.vertexfeaturetype", modelCmdIds.CMD_CREATE_VARIABLE = "cmd.create.variable", modelCmdIds.CMD_EDIT_VARIABLE = "cmd.edit.variable", modelCmdIds.CMD_RESET_DB_PROPERTY = "cmd.edit.db.property", modelCmdIds.CMD_MAKE_DB_PROPERTY_TO_EXPRESSION = "cmd.make.db.property.to.expression";
class cmd {

    getCmdId() {

        return this._cmdId
    }
getName() {

    return this.getCmdId()
}
getCurrentDoc() {

    return this._app.getMainDoc()
}
getIApp() {

    return debugWarn.assert(this._app, "启动cmd后才可以调该方法", "tiansk", "2020-09-11"), this._app
}
clearSelection() {

    return !0
}
execute(A) {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

this.executeSync(A)
}))
}
executeSync(A) {
}
onDestroy() {
}
}
var aA = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
};
let undoCmd = class extends cmd {

    executeSync() {

        this.getCurrentDoc().transactionMgr.undo(), this.getCurrentDoc().updateView()
    }
};
undoCmd = aA([registerCmd(modelCmdIds.CMD_UNDO)], undoCmd);
let redoCmd = class extends cmd {

    executeSync() {

        this.getCurrentDoc().transactionMgr.redo(), this.getCurrentDoc().updateView()
    }
};

function QA(A, t) {

    return !("CALC_GRep"  ! ==   t  &&  "visible"  ! ==   t  &&  "internalVisible"  ! ==   t  &&  "CALC_INVISIBLE"  ! ==   t  ||  !A.shouldShowInViewStatic())
}
redoCmd = aA([registerCmd(modelCmdIds.CMD_REDO)], redoCmd);
class cA {

    constructor(A) {

        this._doc = A, this._added = new Set, this._deleted = new Set, this._modified = new Set, this._modifiedProperties = new Map
    }
onElementsAdded(A) {

    A.forEach((A => this._added.add(A)))
}
onElementsUpdated(A) {

    A.forEach((A => this._modified.add(A.id.asInt())))
}
onElementsDeleted(A) {

    A.forEach((A => this._deleted.add(A)))
}
clear() {

    this._added.clear(), this._modified.clear(), this._modifiedProperties.clear(), this._deleted.clear()
}
collectUsedIds(A) {

    [...this._added, ...this._deleted].forEach((t => A.add(t.id.asInt()))), [...this._modifiedProperties.keys()].forEach((t => A.add(t)))
}
getModifiedElements() {

    const A = new Set;
    return this._added.forEach((t => A.add(t.id.asInt()))), this._modified.forEach((t => A.add(t))), A
}
getModifiedDatasToRegenerate() {

    const A = new Map;
    this._added.forEach((t => {

        if (!t.shouldShowInPropertyGraphStatic()) return;
        const e = t.db.ownKeys();
        let elementId = A.get(t.id.asInt());
        elementId  ||  (elementId = [], A.set(t.id.asInt(), elementId)), e.forEach((A => elementId.push(A)))
    })), this._modified.forEach((t => {

    const e = this._doc.getElementById(t);
    if (debugWarn.assert(e, "ele为空？", "tiansk", "2020-04-13"), !e.shouldShowInPropertyGraphStatic()) return;
    const elementId = Object.keys(e.db._cachedNewData);
    if (elementId.length) {

        let t = A.get(e.id.asInt());
        t  ||  (t = [], A.set(e.id.asInt(), t)), elementId.forEach((A => t.push(A)))
    }
}));
const t = [];
for (const [e, eN_EVENT_TYPE] of A) t.push({

    id: new elementId(e),
    modifiedKeys: eN_EVENT_TYPE
});
return t
}
commit() {

    if (this._compress(), this.isEmpty()) return !1;
    const A = [];
    return this._modifiedProperties.clear(), this._modified.forEach((t => {

        const e = this._doc.getElementById(t);
        debugWarn.assert(e, "修改的Element为空", "tiansk", "2020-04-13");
        const elementId = e.db.getModified();
        !e.isTemporary()  &&  elementId  &&  elementId.length  &&  (this._modifiedProperties.set(t, elementId), A.push({

            element: e,
            modifiedKeys: elementId.map((A => A.propertyName))
        })), e.db.commit()
})), this._added.forEach((A => A.db.commit())), this.updateDependencyGraph(), this._updateViewCache(), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added].map((A => ({

element: A
}))))), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, A)), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted].map((A => ({

element: A
}))))), !0
}
merge(A) {

    const t = new Set([...A._added]),
    e = new Set([...A._deleted]),
    elementId = new Map;
    A._modifiedProperties.forEach(((A, t) => elementId.set(t, A)));
    for (const A of [...this._added]) debugWarn.assert(!t.has(A), "不可能发生", "tiansk", "2020-04-24"), e.has(A) ? (this._added.delete(A), e.delete(A)) : elementId.delete(A.id.asInt());
    for (const A of [...this._deleted]) debugWarn.assert(!t.has(A)  &&  !e.has(A)  &&  !elementId.has(A.id.asInt()), "不可能发生", "tiansk", "2020-04-24");
    for (const [A, eN_EVENT_TYPE] of this._modifiedProperties)
    if ([...t].find((t => t.id.asInt()   == =  A))) debugWarn.assert(!1, "不可能发生", "tiansk", "2020-04-24");
    else if (elementId.has(A)) {

        elementId.get(A).forEach((A => {

            const t = eN_EVENT_TYPE.find((t => t.propertyName   == =  A.propertyName));
            t ? t.newValue = A.newValue : eN_EVENT_TYPE.push(A)
        })), elementId.delete(A)
} else if ([...e].find((t => t.id.asInt()   == =  A))) {

this._modifiedProperties.delete(A);
const t = [...e].find((t => t.id.asInt()   == =  A));
eN_EVENT_TYPE.forEach((({

    propertyName: A,
    oldValue: e
}) => {

t.db._db[A] = e
}))
}
t.forEach((A => this._added.add(A))), e.forEach((A => this._deleted.add(A))), elementId.forEach(((A, t) => {

    this._modifiedProperties.set(t, A)
})), this._modified.clear(), this._modifiedProperties.forEach(((A, t) => this._modified.add(t)))
}
updateDependencyGraph() {

    this._compress();
    const A = [...this._added].filter((A => !!this._doc.getElementById(A.id))),
    t = [];
    this._modified.forEach((A => {

        const e = this._doc.getElementById(A);
        debugWarn.assert(e, "修改的Element为空?", "tiansk", "2020-04-13"), t.push(e)
    })), this._doc.cacheForElementsGraph.onElementsAdded(A), this._doc.cacheForElementsGraph.onElementsUpdated(t), this._doc.cacheForElementsGraph.onElementsDeleted([...this._deleted])
}
rollback() {

    return this._handleElementsFromDB("delete", ...this._added), this._handleElementsFromDB("add", ...this._deleted), this._modified.forEach((A => {

        const t = this._doc.getElementById(A);
        t  &&  t.db.rollBack()
    })), !0
}
reverseAndExcute(A = !0) {

    this._reverse(), this._execute(A)
}
revert() {

    const A = this._doc.elementMgr;
    this._deleted.forEach((t => A.add(t))), this._doc.transactionMgr.getTransactionCache().onElementsAdded([...this._deleted]), this._doc.deleteElementsById(...[...this._added].map((A => A.id)));
    for (const [A, t] of this._modifiedProperties) {

        const e = this._doc.getElementById(A);
        debugWarn.assert(e, "element为空？", "tiansk", "2020-04-13");
        for (const {

            oldValue: A,
            propertyName: elementId
        } of t) e.db[elementId] = A
}
}
isEmpty() {

    return !this._added.size  &&  !this._deleted.size  &&  !this._modified.size
}
_compress() {

    for (const A of this._added) this._modified.has(A.id.asInt())  &&  (A.db.commit(), this._modified.delete(A.id.asInt()));
    for (const A of this._deleted) this._modified.has(A.id.asInt())  &&  (A.db.rollBack(), this._modified.delete(A.id.asInt()));
    this._deleted.forEach((A => {

        this._added.has(A)  &&  (this._deleted.delete(A), this._added.delete(A))
    }))
}
_updateViewCache() {

    const A = new Set;
    for (const [t, e] of this._modifiedProperties) {

        const elementId = this._doc.getElementById(t);
        debugWarn.assert(elementId, "element为空？", "tiansk", "2020-04-13"), e.find((({

            propertyName: A
        }) => QA(elementId, A)))  &&  A.add(elementId)
}
this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, [...A]), this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added]), this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted])
}
_execute(A = !0) {

    this._handleElementsFromDB("add", ...this._added);
    const t = [];
    for (const [A, e] of this._modifiedProperties) {

        const elementId = this._doc.getElementById(A);
        debugWarn.assert(elementId, "element为空？", "tiansk", "2020-04-13"), t.push({

            element: elementId,
            modifiedKeys: e.map((A => A.propertyName))
        });
    for (const A of e) debugWarn.assert(void 0   == =  elementId.db._cachedNewData[A.propertyName], "数据没有提交？", "tiansk", "2020-04-13"), elementId.db._db[A.propertyName] = A.newValue
}
this._handleElementsFromDB("delete", ...this._deleted), this.updateDependencyGraph(), this._updateViewCache(), A  &&  (eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added].map((A => ({

    element: A
}))))), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, t)), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted].map((A => ({

element: A
}))))))
}
_reverse() {

    const A = [...this._added],
    t = [...this._deleted];
    this._added.clear(), this._deleted.clear(), A.forEach((A => this._deleted.add(A))), t.forEach((A => this._added.add(A)));
    for (const [A, t] of this._modifiedProperties) {

        const e = this._doc.getElementById(A);
        debugWarn.assert(e, "element为空？", "tiansk", "2020-04-13");
        for (const A of t)[A.oldValue, A.newValue] = [A.newValue, A.oldValue]
    }
}
_handleElementsFromDB(A, ...t) {

    const e = this._doc.elementMgr;
    t.forEach((t => {

        debugWarn.warn(!t.db.isTransient(), "数据没有入库？", "tiansk", "2020-04-13"), "add"   == =  A ? e.add(t) : e.delete(t)
    }))
}
}
var hA;
! function(A) {

    A.EN_NOT_STARTED = "not-started", A.EN_STARTED = "started", A.EN_COMMITTED = "committed", A.EN_ROLLED_BACK = "rolled_back"
}(hA  ||  (hA = {
}));
class lA {

    constructor(A, t) {

        this.doc = A, this._status = hA.EN_NOT_STARTED, this.doc = A, this.name = t, this.start()
    }
start() {

    var A;
    return this._status = hA.EN_STARTED, "__root__"   == =  this.name  ||  (null   == =  (A = this.doc.transactionMgr.getLastLeafTranGroup(!0))  ||  void 0   == =  A  ||  A.clearRedoList(), this.parent = this.doc.transactionMgr.getCurrentTransactionGroup(), debugWarn.assert(this.parent, "没有找到transactionGroup", "tiansk", "202-04-29"), this.parent.startTransaction(this)), !0
}
getStatus() {

    return this._status
}
isGroup() {

    return !1
}
commit() {

    return this._status = hA.EN_COMMITTED, !0
}
rollBack() {

    return this._status = hA.EN_ROLLED_BACK, !0
}
}
class transaction extends lA {

    constructor(A, t) {

        super(A, t), this.doc = A, this.canUndo = !0, this.undoRedoEntity = new cA(A)
    }
commit() {

    this.dontSendCommitEvent  ||  eventManager.dispatchEvent(new l(eN_EVENT_TYPE.TRANSACT_COMMIT, this.name));
    return this.undoRedoEntity.commit()  ||  this.parent.popTransaction(this), super.commit(), !0
}
rollBack() {

    return this.undoRedoEntity.rollback(), this.parent.popTransaction(this), super.rollBack(), !0
}
reverseAndExcute() {

    this.undoRedoEntity.reverseAndExcute()
}
merge(A) {

    return this.undoRedoEntity.merge(A.undoRedoEntity), this
}
isGroup() {

    return !1
}
collectUsedIds(A) {

    this.undoRedoEntity.collectUsedIds(A)
}
}

function DA(A) {

    debugWarn.assert(!(A instanceof Promise), "只能调同步方法", "tiansk", "2021-06-01")
}
var dA = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};

function fA(A, t) {

    const e = selection.getInstance().getSelectedElementIds();
    if (e.length) {

        const elementId = A.undoRedoEntity.getModifiedElements();
        e.find((A => elementId.has(A)))  &&  selection.getInstance().reset(e, null  ==  t ? void 0 : t.selectionEventParam)
    }
if ((null  ==  t ? void 0 : t.dontUpdateView)  ||  A.doc.updateView(), null  ==  t ? void 0 : t.mergeToLastTransaction) {

    const t = A.parent;
    debugWarn.assert(t, "事务没有parant?", "tiansk", "2020-08-03");
    const e = t.undoList.length,
    elementId = t.undoList[e - 2],
    eN_EVENT_TYPE = t.undoList[e - 1];
    elementId instanceof transaction  &&  eN_EVENT_TYPE   == =  A  &&  (elementId.merge(eN_EVENT_TYPE), t.undoList.splice(e - 1, 1))
}
}

function pA(A, t, e) {

    (null  ==  e ? void 0 : e.dontConsoleError)  ||  console.error(A), t.rollBack(), (null  ==  e ? void 0 : e.dontUpdateView)  ||  t.doc.updateView(), t.doc.cacheForElementsGraph.clear(), t.doc.cacheForElementsGraph.onElementsAdded(t.doc.filterElements()), eventManager.dispatchEvent(new u(A.message  ||  "错误"))
}

function wA(A, t, e) {

    let elementId;
    A.debugMode.showTransactionTime  &&  (elementId = Date.now());
    const eN_EVENT_TYPE = new transaction(A, t);
    return eN_EVENT_TYPE.canUndo = !(null  ==  e ? void 0 : e.cantUndo), [elementId, eN_EVENT_TYPE]
}

function transact(A, t, e, elementId) {

    return dA(this, void 0, void 0, (function*() {

        const [eN_EVENT_TYPE, debugWarn] = wA(A, t, elementId);
        try {

            let t;
            const eN_EVENT_TYPE = e();
            if (eN_EVENT_TYPE instanceof Promise  &&  (yield eN_EVENT_TYPE.catch((A => {

                (null  ==  elementId ? void 0 : elementId.dontConsoleError)  ||  console.error(A), t = A.message
            }))), t) throw new Error(t);
        if ((null  ==  elementId ? void 0 : elementId.notRegenerate)  ||  (yield A.regenerate(!(null  ==  elementId ? void 0 : elementId.dontConsoleError)).catch((A => {

            (null  ==  elementId ? void 0 : elementId.dontConsoleError)  ||  console.error(A), t = A.message
        }))), t) throw new Error(t);
    return debugWarn.dontSendCommitEvent = null  ==  elementId ? void 0 : elementId.dontLogToTranscription, debugWarn.commit(), fA(debugWarn, elementId), !0
} catch (A) {

pA(A, debugWarn, elementId)
} finally {

A.debugMode.showTransactionTime  &&  eN_EVENT_TYPE  &&  Date.now()
}
return !1
}))
}

function syncTransact(A, t, e, elementId) {

    const [eN_EVENT_TYPE, debugWarn] = wA(A, t, elementId);
    try {

        if (DA(e()), !(null  ==  elementId ? void 0 : elementId.notRegenerate)) {

            DA(A.syncRegenerate(!(null  ==  elementId ? void 0 : elementId.dontConsoleError)))
        }
    return debugWarn.commit(), fA(debugWarn, elementId), !0
} catch (A) {

pA(A, debugWarn, elementId)
} finally {

A.debugMode.showTransactionTime  &&  eN_EVENT_TYPE  &&  Date.now()
}
return !1
}
var mA = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};
let NA = class extends cmd {

    clearSelection() {

        return !1
    }
execute(A) {

    return mA(this, void 0, void 0, (function*() {

        if (void 0   == =  A) yield this._deleteSelection();
        else {

            const t = this.getCurrentDoc();
            yield transact(t, "delete element", (() => {

                t.deleteElementsById(A)
            }))
    }
}))
}
_deleteSelection() {

    return mA(this, void 0, void 0, (function*() {

        const A = selection.getInstance().getSelectedElementIds();
        if (!A.length) return;
        const t = this.getCurrentDoc(),
        e = [];
        let elementId = !0;
        t.getElementsByIds(A).forEach((A => {

            A.canBeDeleted() ? e.push(A.id) : elementId = !1
        })), e.length  &&  (selection.getInstance().clear(), highLight.getInstance().clear(), yield transact(t, "删除", (() => {

        this.getCurrentDoc().deleteElementsById(...e)
    })))
}))
}
};
NA = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([registerCmd(modelCmdIds.CMD_DELETE_ELEMENT)], NA);

function resetDBProperties(A, t) {

    for (const e of t) {

        const t = A.getElementById(e.elementId);
        if (e.propertyName.startsWith("CALC_")) t.db[e.propertyName] = e.dumpedProperty;
        else {

            const A = t.newEmptyDB();
            A.commit();
            const elementId = {
            };
        elementId[e.propertyName] = e.dumpedProperty, A.load(elementId);
        const eN_EVENT_TYPE = A[e.propertyName];
        debugWarn.assert(void 0  ! ==   eN_EVENT_TYPE, "找不到修改的值", "tiansk", "2020-05-20"), t.db[e.propertyName] = eN_EVENT_TYPE
    }
}
}
let RA = class extends cmd {

    clearSelection() {

        return !1
    }
execute(A) {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const t = selection.getInstance().getSelectedElementIds()[0];
if (void 0   == =  A[0].elementId  &&  void 0   == =  t) return;
const e = this.getCurrentDoc();
yield transact(e, "create variable element", (() => {

    resetDBProperties(e, A.map((A => ({

        elementId: A.elementId  ||  t,
        propertyName: A.propertyName,
        dumpedProperty: A.dumpedProperty
    }))))
}))
}))
}
};
RA = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([registerCmd(modelCmdIds.CMD_RESET_DB_PROPERTY)], RA);
let GA = class extends cmd {

    executeSync() {

        return function(A, t, e, elementId) {

            function eN_EVENT_TYPE(A) {

                return A instanceof e ? A : new e((function(t) {

                    t(A)
                }))
        }
    return new(e  ||  (e = Promise))((function(e, debugWarn) {

        function o(A) {

            try {

                event(elementId.next(A))
            } catch (A) {

            debugWarn(A)
        }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {
}))
}
};
GA = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([registerCmd(modelCmdIds.CMD_CANCLE_CURRENT_CMD)], GA);
var eNUM_PAVE_METHOD, eNUM_COLOR_MODE, brep = e("poG8"),
short = e("KZCZ"),
graphlib = e("zyDN"),
vA = e("zr5I"),
axios = e.elementEvent(vA);
(function(A) {

    A.REPEAT = "repeat", A.STRETCH = "stretch"
})(eNUM_PAVE_METHOD  ||  (eNUM_PAVE_METHOD = {
})),
function(A) {

    A.texture = "texture", A.color = "color", A.blend = "blend"
}(eNUM_COLOR_MODE  ||  (eNUM_COLOR_MODE = {
}));
const symbolOriginUVBox = Symbol("symbolOriginUVBox");
class LA {

    toMaterialObjByFaceStyle(A) {

        var t, e, elementId, eN_EVENT_TYPE, debugWarn, o;
        return {

            seekId: "",
            version: A.version,
            align: A.align,
            tileSize_x: A.tileSizeX  ||  1,
            tileSize_y: A.tileSizeY  ||  1,
            colorMode: null  ! ==   (t = A.colorMode)  &&  void 0  ! ==   t ? t : "color",
            color: null  ! ==   (e = A.color)  &&  void 0  ! ==   e ? e : 16777215,
            textureUrl: null  ! ==   (elementId = A.texture)  &&  void 0  ! ==   elementId ? elementId : "",
            offsetX: null  ! ==   (eN_EVENT_TYPE = A.offsetX)  &&  void 0  ! ==   eN_EVENT_TYPE ? eN_EVENT_TYPE : 0,
            offsetY: -(null  ! ==   (debugWarn = A.offsetY)  &&  void 0  ! ==   debugWarn ? debugWarn : 0),
            rotation: null  ! ==   (o = A.rotation)  &&  void 0  ! ==   o ? o : 0,
            scaleX: A.scaleX  ||  1,
            scaleY: A.scaleY  ||  1,
            normalParams: A.normalMap ? [{

                    textureUrl: A.normalMap
                }] : void 0,
        fit: "stretch"   == =  A.paveMethod  ||  void 0,
        isTransparent: !1
    }
}
getUvTransformByFaceStyle(A, t) {

    const e = this.toMaterialObjByFaceStyle(t);
    return this._getUvTransformByMaterialObj(A, e)
}
getLocalToWorldUVTransformRTS(A) {

    var t;
    const {

        rotation: e,
        offsetX: elementId,
        offsetY: eN_EVENT_TYPE,
        tileSize_x: debugWarn,
        tileSize_y: o,
        scaleX: eventManagerGeneric,
        scaleY: event,
        flipX: elementEvent,
        flipY: elementIdEvent
    } = A, selectionEvent = 1 / (debugWarn * eventManagerGeneric) * (elementEvent ? -1 : 1), snappeddEvent = 1 / (o * event) * (elementIdEvent ? -1 : 1), messageEvent = new math.Matrix3;
return (null   == =  (t = A.version)  ||  void 0   == =  t ? void 0 : t.includes("diy")) ? (messageEvent.applyTranslate({

    renderEdge: -elementId,
    flags: -eN_EVENT_TYPE
}), messageEvent.applyRotate(math.Vector2.O(), -e * Math.PI / 180), messageEvent.applyScale(math.Vector2.O(), {

renderEdge: selectionEvent,
flags: snappeddEvent
})) : (messageEvent.applyRotate(math.Vector2.O(), -e * Math.PI / 180), messageEvent.applyTranslate({

renderEdge: -elementId,
flags: -eN_EVENT_TYPE
}), messageEvent.applyScale(math.Vector2.O(), {

renderEdge: selectionEvent,
flags: snappeddEvent
})), messageEvent
}
_getUvTransformByMaterialObj(A, t) {

    const {

        srcUvBox: e,
        alignType: elementId
    } = A, eN_EVENT_TYPE = e.max.renderEdge - e.min.renderEdge, debugWarn = e.max.flags - e.min.flags, o = {

    renderEdge: 0,
    flags: 0
};
if ("topLeft"   == =  elementId) o.renderEdge = -e.min.renderEdge, o.flags = -e.max.flags;
else o.renderEdge = -e.min.renderEdge, o.flags = -e.min.flags;
const eventManagerGeneric = math.Matrix3.makeTranslate(o),
{

    rotation: event,
    tileSize_x: elementEvent,
    tileSize_y: elementIdEvent,
    fit: selectionEvent
} = t;
t.rotation = -event, selectionEvent  &&  (t.scaleX = eN_EVENT_TYPE / elementEvent, t.scaleY = debugWarn / elementIdEvent);
return this.getLocalToWorldUVTransformRTS(t).multiply(eventManagerGeneric)
}
}

function setUVToRenderMesh(A, t, e, elementId, eN_EVENT_TYPE = !1, debugWarn = !0) {

    const o = A  &&  A.getBirthVersion()  ||  0,
    eventManagerGeneric = [];
    if (t instanceof Float32Array)
    for (let A = 0; A < t.length; A  +=  2) eventManagerGeneric.push({

        renderEdge: t[A],
        flags: t[A + 1]
    });
else t.forEach((([A, t]) => eventManagerGeneric.push({

    renderEdge: A,
    flags: t
})));
elementId[symbolOriginUVBox] = new math.Box2(eventManagerGeneric), eN_EVENT_TYPE  ||  function(A, t, e = !0, elementId = 1) {

    if (null  ==  t ? void 0 : t.version) {

        const e = new math.Box2(A),
        elementId = (new LA).getUvTransformByFaceStyle({

            srcUvBox: e,
            alignType: t.align
        }, t);
    return A.forEach((A => {

        const t = new math.Vector2(A).transform(elementId);
        A.renderEdge = t.renderEdge, A.flags = t.flags
    })), !0
}
const eN_EVENT_TYPE = (null  ==  t ? void 0 : t.rotation)  ||  0,
debugWarn = (null  ==  t ? void 0 : t.tileSizeX)  ||  1,
o = (null  ==  t ? void 0 : t.tileSizeY)  ||  1,
eventManagerGeneric = (null  ==  t ? void 0 : t.paveMethod)  ||  eNUM_PAVE_METHOD.REPEAT,
event = (null  ==  t ? void 0 : t.offsetX)  ||  0,
elementEvent = (null  ==  t ? void 0 : t.offsetY)  ||  0,
elementIdEvent = (null  ==  t ? void 0 : t.scaleX)  ||  1,
selectionEvent = (null  ==  t ? void 0 : t.scaleY)  ||  1,
snappeddEvent = new math.Box2(A);
let messageEvent = debugWarn,
Q = o;
const familyLoadEvent = snappeddEvent.getSize();
eventManagerGeneric   == =  eNUM_PAVE_METHOD.STRETCH  &&  (messageEvent = familyLoadEvent.renderEdge, Q = familyLoadEvent.flags);
const familyDeleteEvent = new math.Matrix3;
e  &&  familyDeleteEvent.applyTranslate(snappeddEvent.min.reverse()), familyDeleteEvent.applyScale(math.Vector2.O(), {

    renderEdge: 1 / (elementIdEvent * messageEvent),
    flags: 1 / (selectionEvent * Q)
});
let l = new math.Vector2(event / (elementIdEvent * messageEvent), elementEvent / (selectionEvent * Q));
if (0   == =  elementId  &&  (l = new math.Vector2(elementIdEvent * messageEvent, selectionEvent * Q)), eN_EVENT_TYPE % 360) {

    const A = math.MathUtil.degreeToRadius(eN_EVENT_TYPE);
    familyDeleteEvent.applyRotate(math.Vector2.O(), A), l.rotate(math.Vector2.O(), A)
}(event  ||  elementEvent)  &&  (0   == =  elementId ? familyDeleteEvent.applyTranslate({

renderEdge: event / l.renderEdge,
flags: elementEvent / l.flags
}) : familyDeleteEvent.applyTranslate(l)), !familyDeleteEvent.isIdentity()  &&  A.forEach((A => {

const t = new math.Vector2(A).transform(familyDeleteEvent);
A.renderEdge = t.renderEdge, A.flags = t.flags
}))
}(eventManagerGeneric, e, debugWarn, o), elementId.setUVs(eventManagerGeneric)
}
const applyContentMaterialToUV = (A, t = 0, e = 1, elementId = 1, eN_EVENT_TYPE = eNUM_PAVE_METHOD.REPEAT, debugWarn = 0, o = 0) => {

    const eventManagerGeneric = (() => {

        const t = new math.Box2;
        for (const e of A) t.expandByPoint(new math.Vector2(e[0], e[1]));
        return t
    })();
let event = e,
elementEvent = elementId;
if (eN_EVENT_TYPE   == =  eNUM_PAVE_METHOD.STRETCH) {

    const A = eventManagerGeneric.getSize();
    event = A.renderEdge, elementEvent = A.flags
}
const elementIdEvent = {

    renderEdge: (eventManagerGeneric.min.renderEdge + eventManagerGeneric.max.renderEdge) / 2,
    flags: (eventManagerGeneric.min.flags + eventManagerGeneric.max.flags) / 2
},
selectionEvent = t * Math.PI / 180;
for (const t of A) {

    const A = new math.Vector2(t[0], t[1]);
    A.renderEdge  -=  debugWarn, A.flags  -=  o;
    const e = math.Matrix3.makeRotate(elementIdEvent, selectionEvent);
    A.transform(e), A.renderEdge  /=  event, A.flags  /=  elementEvent, t[0] = A.renderEdge, t[1] = A.flags
}
return A
};
class jsonData {

    constructor() {

        this.json = {
        }
}
dump() {

    return this.json
}
load(A) {

    return this.json = Object.assign({
    }, A), this
}
set(A, t) {

    this.json[A] = t
}
get(A) {

    return this.json[A]
}
delete(A) {

    delete this.json[A]
}
clone() {

    const A = Object.assign({
    }, this.json),
t = new jsonData;
return t.json = A, t
}
}
class propertyId {

    constructor(A, t) {

        this.eleId = A, this.propertyName = t
    }
toString() {

    return `${
        this.eleId.asInt()
    }${
    propertyId.CONNECTOR
}${
this.propertyName
}`
}
}
propertyId.CONNECTOR = ".";
class propertyIdUtil {

    static genId(A, t, e) {

        const elementId = A.getElementById(t);
        return debugWarn.assert(elementId, "element不存在", "tiansk", "2020-04-13"), debugWarn.assert(e in elementId.db, "属性不存在", "tiansk", "2020-04-13"), new propertyId(elementId.id, e)
    }
static addIdToArrIfExist(A, t, e, elementId) {

    const eN_EVENT_TYPE = A.getElementById(t);
    return !(!eN_EVENT_TYPE  ||  !eN_EVENT_TYPE.db  ||  (elementId.push(new propertyId(eN_EVENT_TYPE.id, e)), 0))
}
}
class gPoint3d extends gNode3d {

    constructor(A) {

        super(), this.geo = A
    }
getType() {

    return gNODE_TYPE.GPoint3d
}
getBoundingBox() {

    const A = this.geo.clone();
    return new math.Box3([A])
}
transform(A) {

    return !!this.geo.transform(A)
}
clone(A) {

    return new gPoint3d(A ? this.geo.clone() : this.geo)._copy(this)
}
intersected(A, t, e) {

    const elementId = this.geo.clone();
    if (!e) return A.sqDistanceTo(elementId) < 5 * t ? elementId : void 0;
    if (A instanceof math.Vector3) {

        const eN_EVENT_TYPE = b(A, e);
        return math.MathAlg.CalculateDistance.pointToCurve3d(elementId, eN_EVENT_TYPE) < t ? elementId : void 0
    }
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = H(this.getStyle())), this
}
_toRenderNodeImpl() {

    const A = new renderPoint;
    return A.point = this.geo, A.style = H(this.getStyle()), A
}
}
class gCurves extends gNode3d {

    constructor(A, t) {

        super(), this.geo = A, this.edges = t
    }
getType() {

    return gNODE_TYPE.GCurves
}
getBoundingBox() {

    const A = new math.Box3;
    return this.geo.forEach((t => A.union(t.getBoundingBox()))), A
}
transform(A) {

    return this.geo.forEach((t => t.transform(A))), !0
}
intersected(A, t, e) {
}
clone(A) {

    return new gCurves(this.geo.map((t => A ? t.clone() : t)), this.edges)._copy(this)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = O(this.getStyle())), this
}
_toRenderNodeImpl(A) {

    const t = new renderEdge;
    return t.points = this.geo.map((t => t.discrete(A))), t.style = O(this.getStyle()), t
}
}
class gFace extends gNode3d {

    constructor(A, t) {

        super(), this.geo = A, this.gbody = t, this.parent = t
    }
getType() {

    return gNODE_TYPE.GFace
}
setInternalGRep(A) {

    this._internalGRep = A
}
getTopoGEdges() {

    return this.gbody ? this.gbody.edgeList.filter((A => !!A.geo.getFaces().find((A => A.tag   == =  this.geo.tag)))) : []
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(A) {

    const t = this.geo;
    return t.setSurface(t.getSurface().transform(A)), !!t
}
getFinalPlane() {

    const A = this.geo.getSurface().clone();
    if (A.isPlane()) return this.geo.getSameDirWithSurface()  ||  A.reverse(), A
}
intersected(A, t, e) {

    const elementId = this.geo;
    if (!e) {

        return brep.alg.BrepPositionJudge.isPtInFace(A, elementId, t) ? A : void 0
    }
const eN_EVENT_TYPE = b(A, e);
if (J(eN_EVENT_TYPE, this.getBoundingBox(), t)) try {

    const A = elementId.getSurface(),
    e = math.MathAlg.CalculateIntersect.curveSurface(eN_EVENT_TYPE, A);
    if (!e.length) return;
    return e.find((A => brep.alg.BrepPositionJudge.isPtInFace(A, elementId, t)  &&  eN_EVENT_TYPE.containsProjectedPt(A)))
} catch (t) {

const elementId = this.toRenderNode();
if (!(elementId instanceof renderMesh)) return;
return T(A, e, {

    vertices: [...elementId.getVerts()],
    faces: [...elementId.getIndices()],
    normals: [...elementId.getNormals()],
    uvs: [...elementId.getUVs()]
})
}
}
clone() {

    if (!this.gbody) {

        const A = new gFace(this.geo);
        return A._copy(this), A
    }
throw new Error("cant implement")
}
toRenderNodeForActive(A) {

    if (this._renderNode  &&  this._renderNode instanceof renderMesh) return this._renderNode.cloneDeep();
    const t = new renderMesh;
    try {

        const e = this.geo.tessellate(!1, A),
        {

            vertices: elementId,
            faces: eN_EVENT_TYPE,
            normals: debugWarn,
            uvs: o
        } = e.mesh;
    if (t.setVerts(elementId.map((([A, t, e]) => ({

        renderEdge: A,
        flags: t,
        gCurve3d: e
    })))), eN_EVENT_TYPE  &&  t.setIndices(eN_EVENT_TYPE), debugWarn  &&  t.setNormals(debugWarn.map((([A, t, e]) => ({

    renderEdge: A,
    flags: t,
    gCurve3d: e
})))), o) {

const A = this.getStyle().face;
setUVToRenderMesh(this.doc, o, A, t)
}
} catch (A) {

console.error(A), debugWarn.warn(!1, "invalid gface", "", "")
}
return t.style = getFaceStyle(this.getStyle()), t.userData = this.userData, t
}
setStyle(A) {

    var t, e, elementId, eN_EVENT_TYPE;
    if (super.setStyle(A), this._renderNode) {

        const A = null   == =  (t = this._renderNode.style.face)  ||  void 0   == =  t ? void 0 : t.tileSizeX,
        debugWarn = null   == =  (e = this._renderNode.style.face)  ||  void 0   == =  e ? void 0 : e.tileSizeY;
        if (A  ||  debugWarn) this.clearRenderNode();
        else {

            const t = this.getStyle(),
            e = null   == =  (elementId = t.face)  ||  void 0   == =  elementId ? void 0 : elementId.tileSizeX,
            o = null   == =  (eN_EVENT_TYPE = t.face)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.tileSizeY;
            A   == =  e  &&  debugWarn   == =  o  ||  this._renderNode.traverse((A => {

                A instanceof renderMesh  &&  setUVToRenderMesh(this.doc, A.getUVs(), t.face, A)
            })), this._renderNode.style = getFaceStyle(t)
    }
}
return this
}
_toRenderNodeImpl(A) {

    if (this._internalGRep) {

        this._internalGRep.elementId = this.elementId;
        const A = this._internalGRep.toRenderNode();
        return A.traverse((A => {

            if (A instanceof renderGroup) return;
            const t = ++gNode._gID;
            A.setID(t), A.gnode = this
        })), A
}
return this.toRenderNodeForActive(A)
}
}
class gEdge extends gNode3d {

    constructor(A, t) {

        super(), this.geo = A, this.gbody = t, this.parent = t
    }
getType() {

    return gNODE_TYPE.GEdge
}
getTopoFaces() {

    return this.gbody ? this.gbody.faceList.filter((A => !!A.geo.getEdges().find((A => A.tag   == =  this.geo.tag)))) : []
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(A) {

    const t = this.geo;
    return t.setCurve(t.getCurve().transform(A)), !!t
}
intersected(A, t, e) {

    const elementId = this.geo.getCurve().clone();
    if (e) {

        if (A instanceof math.Vector3) {

            const eN_EVENT_TYPE = b(A, e),
            debugWarn = rayToCurve3dDistance.excute(eN_EVENT_TYPE, elementId);
            if (debugWarn.distance < t  &&  debugWarn.pt) return debugWarn.pt
        }
} else {

if (math.MathAlg.CalculateDistance.pointToCurve3d(A, elementId) < t) return A
}
}
clone() {

    if (!this.gbody) {

        const A = new gEdge(this.geo);
        return A._copy(this), A
    }
throw new Error("cant implement")
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = O(this.getStyle())), this
}
getStartPt() {

    return this.geo.getStartVertex().getPoint().clone()
}
getEndPt() {

    return this.geo.getEndVertex().getPoint().clone()
}
_toRenderNodeImpl(A) {

    const t = this.geo.getCurve().discrete(A),
    e = new renderEdge;
    return e.points = [t], e.style = O(this.getStyle()), e
}
}
class gGroup3d extends gNode3d {

    constructor() {

        super(...arguments), this._children = []
    }
getType() {

    return gNODE_TYPE.GGroup3d
}
addNode(A) {

    A.parent = this, this._children.push(A)
}
transform(A) {

    for (const t of this._children) {

        if (!t.transform(A)) return !1
    }
return !0
}
removeNodeByglobalID(A) {

    for (let t = 0; t < this._children.length; t++) {

        if (this._children[t].globalID   == =  A) return this._children.splice(t, 1), !0;
        if (this.children[t] instanceof gGroup3d) {

            if (this.children[t].removeNodeByglobalID(A)) return !0
        }
}
return !1
}
addNodes(...A) {

    A.forEach((A => this.addNode(A)))
}
addPoint3d(A) {

    const t = new gPoint3d(A);
    return this.addNode(t), t
}
addCurve3d(A) {

    const t = new gCurve3d(A);
    return this.addNode(t), t
}
addGFace(A, t) {

    const e = new gFace(A);
    return void 0  ! ==   t  &&  (e.id = t), this.addNode(e), e
}
addGEdge(A, t) {

    const e = new gEdge(A);
    return void 0  ! ==   t  &&  (e.id = t), this.addNode(e), e
}
addGCurves(A) {

    const t = new gCurves(A);
    return this.addNode(t), t
}
isEmpty() {

    return this._children.length < 1
}
getBoundingBox() {

    const A = new math.Box3;
    return this._children.forEach((t => {

        const e = t.getBoundingBox();
        e.isValid()  &&  A.union(e)
    })), A
}
intersected(A, t, e) {

    for (const elementId of this._children) {

        const eN_EVENT_TYPE = elementId.intersected(A, t, e);
        if (eN_EVENT_TYPE) return eN_EVENT_TYPE
    }
}
getTraverseChildren() {

    return this._children
}
clear() {

    this._children.splice(0)
}
asString() {

    let A = "";
    return this._children.forEach((t => {

        A  +=  t.asString() + "\elementEvent"
    })), A
}
clone() {

    return (new gGroup3d)._copy(this)
}
clearRenderNode() {

    this.children.forEach((A => A.clearRenderNode())), this._renderNode = void 0
}
_toRenderNodeImpl(A) {

    const t = new renderGroup;
    return this.elementId  &&  (t.elementId = this.elementId.asInt()), this._children.forEach((e => {

        const elementId = e.toRenderNode(A);
        t.add(elementId)
    })), t.setID(this.globalID), t
}
_copy(A, t) {

    return super._copy(A), A._children.forEach((A => this.addNode(A.clone(t)))), this
}
get children() {

    return this._children
}
}

function getLowLevelGnodeId(A) {

    if (A.includes("|")) {

        const t = A.indexOf("|"),
        e = A.substring(t + 1);
        return debugWarn.assert(t > -1, "gnode id error", "tiansk", "2022-06-01"), "~" + e
    }
if (A.includes(".")) {

    const t = A.indexOf("."),
    e = A.substring(t + 1);
    return debugWarn.assert(t > -1, "gnode id error", "tiansk", "2022-06-01"), Number.parseInt(e, 10)
}
}
class gEmptyNodeRef extends gNode {

    constructor(A, t) {

        super(), this._gnode = A, this._matrix = t, this._path = [], this.visible = A.visible, this.disableGNodeRenderFeature = A.disableGNodeRenderFeature, this.userData = A.userData, this.flags = A.flags
    }
getPath() {

    return this._path
}
getElementPath() {

    return this._path.map((A => Number.parseInt(A.split("@")[0], 10)))
}
setPath(A) {

    this._path = A
}
getOriginGNode() {

    return this._gnode
}
getMatrix() {

    return this._matrix  ||  new math.Matrix4
}
getType() {

    return gNODE_TYPE.GNodeRef
}
transform(A) {

    return !0
}
getBoundingBox() {

    return new math.Box3
}
intersected(A, t, e) {

    let elementId, eN_EVENT_TYPE;
    if (this._matrix) {

        const t = this._matrix.inversed();
        debugWarn.assert(t, "矩阵无法求逆?", "tiansk", "2020-08-20"), elementId = A.transformed(t), eN_EVENT_TYPE = e.vecTransformed(t)
    } else elementId = A, eN_EVENT_TYPE = e;
const o = this._gnode.intersected(elementId, t, eN_EVENT_TYPE);
return this._matrix ? null  ==  o ? void 0 : o.transform(this._matrix) : o
}
clone() {

    throw new Error("cant clone")
}
getCurve3ds(A = !1) {

    const t = [],
    e = this._gnode;
    return e.getType()   == =  gNODE_TYPE.GCurve3d ? t.push(e.geo) : e.getType()   == =  gNODE_TYPE.GEdge ? t.push(e.geo.getCurve()) : A  ||  e.getType()  ! ==   gNODE_TYPE.GCurves  ||  t.push(...e.geo), this._matrix  &&  !this._matrix.isIdentity() ? t.map((A => A.transformed(this._matrix))) : t
}
getFinalPlane() {

    const A = this.getOriginGNode();
    if (!A.isGFace()) return;
    const t = A.getFinalPlane();
    return this._matrix ? null  ==  t ? void 0 : t.transform(this._matrix) : t
}
getSurface() {

    let A;
    const t = this._gnode;
    return t.getType()   == =  gNODE_TYPE.GFace ? A = t.geo.getSurface() : t.getType()   == =  gNODE_TYPE.GSurface  &&  (A = t.geo), A  &&  this._matrix  &&  !this._matrix.isIdentity() ? A.transformed(this._matrix) : A
}
_toRenderNodeImpl(A) {

    const t = this.getOriginGNode().toRenderNode(A);
    if (!this._matrix) return t;
    const e = t.clone();
    return e.transform(this._matrix), e
}
}
class gRepRef extends gNode3d {

    static makeGNodeToGRepRef(A, t) {

        const e = new $A;
        return e.addNode(A), new gRepRef(e, t)
    }
static create(A, t, e) {

    const elementId = new gRepRef(A, null  ==  e ? void 0 : e.matrix, null  ==  e ? void 0 : e.gemptyNodeFilter, null  ==  e ? void 0 : e.overriddenStyle);
    return elementId._curPathId = t.asInt(), (null  ==  e ? void 0 : e.key)  &&  (elementId._key = e.key), elementId
}
constructor(A, t, e, elementId) {

    super(), this._grep = A, this._matrix = t, this._gemptyNodeFilter = e, this._overriddenStyle = elementId, this._curPathId = -1, this._key = "0", this._emptyNodes = new Map
}
getType() {

    return gNODE_TYPE.GRepRef
}
getTraverseChildren() {

    return [...this._emptyNodes.values()]
}
getCurPath() {

    return this._curPathId
}
getKey() {

    return this._key
}
getOriginGRep() {

    return this._grep
}
getMatrix() {

    return this._matrix
}
getBoundingBox() {

    const A = this._grep.getBoundingBox();
    if (!this._matrix  ||  this._matrix.isIdentity()) return A;
    const t = A.getCornerPts().map((A => A.transform(this._matrix)));
    return new math.Box3(t)
}
transform(A) {

    return this._matrix ? this._matrix.preMultiply(A) : this._matrix = A, !0
}
intersected(A, t, e) {

    for (const elementId of this.getTraverseChildren()) {

        const eN_EVENT_TYPE = elementId.intersected(A, t, e);
        if (eN_EVENT_TYPE) return eN_EVENT_TYPE
    }
}
clone() {

    const A = new gRepRef(this._grep, this._matrix);
    return A._curPathId = this._curPathId, A._key = this._key, A
}
_toRenderNodeImpl() {

    const A = new renderGroup;
    this._emptyNodes.clear();
    const t = this._grep.toRenderNode();
    return t.traverse((e => {

        var elementId, eN_EVENT_TYPE, o, eventManagerGeneric, event, elementEvent, elementIdEvent;
        if (e instanceof renderGroup) return;
        let selectionEvent = this._matrix,
        snappeddEvent = e.gnode;
        debugWarn.assert(snappeddEvent, "没有找到gnode", "tiansk", "2020-08-19");
        const messageEvent = [`${
                this._curPathId>-1?this._curPathId:null  == = (elementId=this.elementId) || void 0  == = elementId?void 0:elementId.asInt()
            }@${
            this._key
        }`];
if (snappeddEvent instanceof gEmptyNodeRef) {

    messageEvent.push(...snappeddEvent.getPath());
    const A = snappeddEvent.getMatrix();
    A  &&  (selectionEvent = selectionEvent ? selectionEvent.multiplied(A) : A), snappeddEvent = snappeddEvent.getOriginGNode()
}
const Q = new gEmptyNodeRef(snappeddEvent, selectionEvent);
if (Q.id = `~${
    messageEvent.join("|")
}.${
snappeddEvent.id
}`, Q.setPath(messageEvent), Q.parent = this, this._gemptyNodeFilter  &&  !this._gemptyNodeFilter(Q)) return;
this._emptyNodes.set(Q.globalID, Q), Q.parent = this;
const familyLoadEvent = e.clone();
if (familyLoadEvent.setID(Q.globalID), familyLoadEvent.gnode = Q, t.userData = e.userData, this._matrix  &&  familyLoadEvent.transform(this._matrix), this._overriddenStyle) try {

    const A = JSON.parse(JSON.stringify(familyLoadEvent.style));
    (null   == =  (eN_EVENT_TYPE = this._overriddenStyle)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.point)  &&  (A.point = A.point  ||  {
    }, Object.assign(A.point, null   == =  (o = this._overriddenStyle)  ||  void 0   == =  o ? void 0 : o.point)), (null   == =  (eventManagerGeneric = this._overriddenStyle)  ||  void 0   == =  eventManagerGeneric ? void 0 : eventManagerGeneric.line)  &&  (A.line = A.line  ||  {
}, Object.assign(A.line, null   == =  (event = this._overriddenStyle)  ||  void 0   == =  event ? void 0 : event.line)), (null   == =  (elementEvent = this._overriddenStyle)  ||  void 0   == =  elementEvent ? void 0 : elementEvent.face)  &&  (A.face = A.face  ||  {
}, Object.assign(A.face, null   == =  (elementIdEvent = this._overriddenStyle)  ||  void 0   == =  elementIdEvent ? void 0 : elementIdEvent.face)), familyLoadEvent.style = A
} catch (A) {
}
A.add(familyLoadEvent)
})), A.setID(this.globalID), A
}
}
class $A extends gGroup3d {

    constructor() {

        super(...arguments), this.enableRenderFeature = !0, this.wireOnlySameAsWhite = !1
    }
static get empty() {

    return new $A
}
get grepRenderArea() {

    var A;
    return null  ! ==   (A = this._selfRenderArea)  &&  void 0  ! ==   A ? A : super.grepRenderArea
}
set grepRenderArea(A) {

    this._selfRenderArea = A
}
getType() {

    return gNODE_TYPE.GRep
}
set elementId(A) {

    this._refElementId = A
}
get elementId() {

    return this._refElementId
}
set doc(A) {

    this._doc = A
}
get doc() {

    return this._doc
}
set category(A) {

    this._category = A
}
get category() {

    return this._category
}
set wireframeStyle(A) {

    this._wireframeStyle = A
}
get wireframeStyle() {

    return this._wireframeStyle
}
getGNodeById(A, t) {

    var e;
    if (!("string"  ==  typeof A  &&  A.startsWith("~")  &&  t)) return this.find((t => t.id   == =  A));
    const elementId = A.substring(1),
    [eN_EVENT_TYPE, debugWarn] = elementId.split(".");
    if (!eN_EVENT_TYPE  ||  !debugWarn) return;
    const o = Number.parseInt(debugWarn, 10),
    eventManagerGeneric = eN_EVENT_TYPE.split("|").map((A => {

        const [t, e] = A.split("@");
        return {

            id: Number.parseInt(t, 10),
            key: e
        }
}));
if (Number.isNaN(o)  ||  !eventManagerGeneric.length) return;
let event, elementEvent = this;
for (; elementEvent  &&  eventManagerGeneric.length;) {

    const A = elementEvent.children.find((A => A.getType()   == =  gNODE_TYPE.GRepRef  &&  A.getCurPath()   == =  eventManagerGeneric[0].id  &&  A.getKey()   == =  eventManagerGeneric[0].key));
    A ? (elementEvent = A.getOriginGRep(), event = (null  ! ==   (e = A.getMatrix())  &&  void 0  ! ==   e ? e : new math.Matrix4).multiplied(event  ||  new math.Matrix4), eventManagerGeneric.shift()) : elementEvent = void 0
}
const elementIdEvent = null  ==  elementEvent ? void 0 : elementEvent.find((A => A.id   == =  o));
if (!elementIdEvent) return;
const selectionEvent = new gEmptyNodeRef(elementIdEvent, event);
selectionEvent.id = A;
const snappeddEvent = elementId.split("|");
return selectionEvent.setPath(snappeddEvent), selectionEvent
}
clone(A) {

    return (new $A)._copy(this, A)
}
getBoundingBox() {

    return this._cachedBbx  ||  (this._cachedBbx = super.getBoundingBox()), this._cachedBbx
}
_copy(A, t) {

    return super._copy(A, t), this.elementId = A.elementId, this.category = A.category, this
}
}

function At(A) {

    return A  &&  A.dump instanceof Function  &&  A.load instanceof Function
}

function tt(A) {

    const t = typeof A;
    return "number"   == =  t  ||  "string"   == =  t  ||  "boolean"   == =  t ? A : At(A) ? A.dump() : ((Array.isArray(A)  ||  A instanceof Map  ||  A instanceof Set  ||  !A)  &&  (console.error("未支持的BD数据类型", A), debugWarn.assert(!1, "未支持的BD数据类型", "zhouyag", "2020-05-14")), A)
}
var et;
! function(A) {

    A[A.INVALID = 0] = "INVALID", A[A.NUMBER = 1] = "NUMBER", A[A.STRING = 2] = "STRING", A[A.BOOLEAN = 3] = "BOOLEAN", A[A.I_DUMP_LOAD = 4] = "I_DUMP_LOAD", A[A.ARRAY = 5] = "ARRAY"
}(et  ||  (et = {
}));
const mathCommonObj = Symbol("MathCommonObj");
class It {

    constructor() {

        this._cachedNewData = {
        }, this._db = {
    }
}
getDoc() {

    return this._doc
}
ownKeys() {

    return [...new Set([...Object.keys(this._db), ...Object.keys(this._cachedNewData)])]
}
rollBack() {

    Object.keys(this._cachedNewData).forEach((A => {

        this[A] = this._db[A]
    })), this.commit()
}
isTransient() {

    return !!Object.keys(this._cachedNewData).length
}
commit() {

    Object.keys(this._cachedNewData).forEach((A => {

        this._db[A] = this._cachedNewData[A]
    })), this._clearCache()
}
getModified() {

    const A = [];
    return Object.keys(this._cachedNewData).forEach((t => {

        const e = {
        };
    e.propertyName = t, e.oldValue = this._db[t], e.newValue = this._cachedNewData[t], A.push(e)
})), A
}
dump() {

    return this._dumpData(this._db)
}
load(A) {

    const t = this;
    for (const e of this.ownKeys())
    if (!e.startsWith("highLight")  &&  !e.startsWith("CALC_")  &&  void 0  ! ==   A[e]  &&  null  ! ==   A[e])
    if (Array.isArray(this[e])) t[e] = this._loadArray(A, e);
    else if (this[e] instanceof Map) t[e] = this._loadMap(A, e);
    else if (this[e] instanceof Set) t[e] = this._loadSet(A, e);
    else if (At(this[e])) {

        const elementId = new this[e].constructor;
        elementId.load(A[e]), t[e] = elementId
    } else {

    if (this[e]   == =  mathCommonObj) {

        const elementId = math.Loader.load(A[e]);
        t[e] = elementId;
        continue
    }
t[e] = A[e]
}
}
dumpWithCache() {

    const A = this._dumpData(this._db),
    t = this._dumpData(this._cachedNewData);
    return Object.assign(A, t)
}
clone() {

    const A = new this.constructor;
    return A.load(this.dump()), A
}
_dumpData(A = {
}) {

const t = new this.constructor,
e = {
};
for (const elementId of Object.keys(A))
if (!elementId.startsWith("highLight")  &&  !elementId.startsWith("CALC_"))
if (Array.isArray(A[elementId])) {

    const eN_EVENT_TYPE = this._dumpArray(A[elementId]),
    debugWarn = this._dumpArray(t[elementId]);
    if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
    e[elementId] = eN_EVENT_TYPE
} else if (A[elementId] instanceof Map) {

const eN_EVENT_TYPE = this._dumpMap(A[elementId]),
debugWarn = this._dumpMap(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
e[elementId] = eN_EVENT_TYPE
} else if (A[elementId] instanceof Set) {

const eN_EVENT_TYPE = this._dumpSet(A[elementId]),
debugWarn = this._dumpSet(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
e[elementId] = eN_EVENT_TYPE
} else {

const eN_EVENT_TYPE = tt(A[elementId]),
debugWarn = tt(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
e[elementId] = eN_EVENT_TYPE
}
return e
}
_dumpArray(A) {

    const t = [...A];
    for (let A = 0; A < t.length; ++A) {

        const e = t[A];
        t[A] = e instanceof Array ? this._dumpArray(e) : tt(e)
    }
return t
}
_loadArray(A, t) {

    if (0   == =  A[t].length) return [];
    const e = this._db[t][0].constructor,
    elementId = this._db[t][0],
    eN_EVENT_TYPE = At(this._db[t][0]),
    debugWarn = A[t].map((A => {

        if (eN_EVENT_TYPE) {

            const t = new e;
            return t.load(A), t
        }
    if (elementId   == =  mathCommonObj) {

        return math.Loader.load(A)
    }
return A
}));
return debugWarn
}
_dumpMap(A) {

    const t = [...A];
    for (let A = 0; A < t.length; ++A) {

        const e = this._dumpArray(t[A]);
        t[A] = e
    }
return this._dumpArray(t)
}
_loadMap(A, t) {

    let e, elementId;
    debugWarn.assert(this._db[t].size > 0, "DB数据需要提供初始值", "zhouyang", "2020-05-14");
    for (const A of this._db[t].values()) {

        e = A.constructor, elementId = At(A);
        break
    }
const eN_EVENT_TYPE = new Map;
for (const o of A[t]) {

    o instanceof Array  ||  (console.error("未支持的BD数据类型", o), debugWarn.assert(!1, "未支持的BD数据类型", "zhouyang", "2020-05-14"));
    const A = o[0];
    let t = o[1];
    if (elementId) {

        const A = new e;
        A.load(t), t = A
    }
eN_EVENT_TYPE.set(A, t)
}
return eN_EVENT_TYPE
}
_dumpSet(A) {

    const t = [...A];
    return this._dumpArray(t)
}
_loadSet(A, t) {

    let e, elementId;
    debugWarn.assert(this._db[t].size > 0, "DB数据需要提供初始值", "zhouyang", "2020-05-14");
    for (const A of this._db[t].values()) {

        e = A.constructor, elementId = At(A);
        break
    }
const eN_EVENT_TYPE = new Set;
for (let debugWarn of A[t]) {

    if (elementId) {

        const A = new e;
        A.load(debugWarn), debugWarn = A
    }
eN_EVENT_TYPE.add(debugWarn)
}
return eN_EVENT_TYPE
}
_clearCache() {

    Object.keys(this._cachedNewData).forEach((A => {

        delete this._cachedNewData[A]
    })), this._cachedNewData = {
}
}
}
class dBElement extends It {

    constructor() {

        super(...arguments), this.id = elementId.INVALID, this.name = "", this.invalidInfo = "", this.jsonData = new jsonData, this.CALC_CachedData = null, this.CALC_GRep = $A.empty, this.CALC_BodiesForToponame = null, this.topoNameToGNodeIdMap = new Map([
            ["", ""]
        ]), this.CALC_RegisteredCalculators = void 0, this.visible = !0, this.internalVisible = !0, this.CALC_INVISIBLE = new Set
}
setJsonData(A, t) {

    const e = this.jsonData.clone();
    e.set(A, t), this.jsonData = e
}
deleteJsonData(A) {

    const t = this.jsonData.clone();
    t.delete(A), this.jsonData = t
}
getJsonData(A) {

    return this.jsonData.get(A)
}
genPropertyId(A) {

    return debugWarn.assert(A in this  &&  "string"  ==  typeof A, "属性不存在 -- " + A, "tiansk", "2020-04-13"), propertyIdUtil.genId(this.getDoc(), this.id, A)
}
}
var eN_RENDER_AREA, eN_CATEGORY_IDS;
(function(A) {

    A[A.BASE = 0] = "BASE", A[A.MODEL = 1] = "MODEL", A[A.ACTIVE = 2] = "ACTIVE", A[A.SELECTION = 3] = "SELECTION", A[A.OVERLAY = 4] = "OVERLAY", A[A.___COUNT = 5] = "___COUNT"
})(eN_RENDER_AREA  ||  (eN_RENDER_AREA = {
})),
function(A) {

    A.INVALID = "invalid", A.MODEL_LINE = "MODEL_LINE", A.INSTANCE = "INSTANCE", A.TMP = "TMP", A.WORK_PLANE_UE = "work_plane_ue", A.USER_DATA_UE = "user_dta_ue", A.MODEL_VIEW = "model_view", A.UNIQUE_ELEMENT = "unique_element"
}(eN_CATEGORY_IDS  ||  (eN_CATEGORY_IDS = {
}));
const Ct = new Map;
class category {

    constructor(A = eN_CATEGORY_IDS.INVALID) {

        this.id = A, this._defaultStyle = {
        }, Ct.set(A, this)
}
setStyle(A = {
}) {

Object.assign(this._defaultStyle, A)
}
getStyle() {

    return this._defaultStyle
}
getRenderArea() {

    return eN_RENDER_AREA.MODEL
}
}
const categoryInvalid = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.INVALID)
    }
};
class at {
}

function getElementSerialId(A) {

    return A._meta_.ctor
}
at.canCreate = !1;
class calculatorMgr {

    constructor() {

        this._registeredCalculators = new Map
    }
static getInstance() {

    return calculatorMgr.instance  ||  (calculatorMgr.instance = new calculatorMgr), calculatorMgr.instance
}
collectCalculators(A) {

    return this._getCalculators(A)
}
registerElementCalculator(A, t) {

    let e = this._getCalculators(A);
    e  ||  (e = new Map, this._registeredCalculators.set(getElementSerialId(A), e));
    const elementId = t.getOutputProperty(),
    eN_EVENT_TYPE = e.get(elementId);
    return debugWarn.warn(void 0   == =  eN_EVENT_TYPE, `${
        A.name
    }.${
    elementId
} will overwite selectionEvent existing calculator`, "tiansk", "2020-04-13"), e.set(elementId, t), !0
}
unregisterElementCalculator(A, t) {

    const e = this._getCalculators(A);
    if (!e) return !1;
    const elementId = t.getOutputProperty(),
    eN_EVENT_TYPE = e.get(elementId);
    return debugWarn.assert(eN_EVENT_TYPE   == =  t, `${
        A.name
    }.${
    elementId
} unregister failed!`, "tiansk", "2020-04-13"), e.delete(elementId), !0
}
_getCalculators(A) {

    return this._registeredCalculators.get(getElementSerialId(A))
}
}
class element {

    constructor() {

        debugWarn.assert(at.canCreate, `请使用pm.app.document.create(${
            this.constructor.name
        }).init()创建Element`, "tiansk", "2020-04-13"), this.__createElementDB ? this._db = this.newEmptyDB() : this._db = new dBElement, this._db.commit()
}
get db() {

    return this._db
}
getDoc() {

    return this._db.getDoc()
}
get category() {

    return categoryInvalid
}
get id() {

    return this._db.id
}
set id(A) {

    this._db.id = A
}
get name() {

    return this._db.name
}
set name(A) {

    this._db.name = A
}
get visible() {

    return this._db.visible
}
set visible(A) {

    this._db.visible = A
}
get internalVisible() {

    return this._db.internalVisible
}
set internalVisible(A) {

    this._db.internalVisible = A
}
set invalidInfo(A) {

    this._db.invalidInfo = A
}
get invalidInfo() {

    return this._db.invalidInfo
}
isElementVisible(A) {

    return void 0  ! ==   A ? !this._db.CALC_INVISIBLE.has(A) : this.visible  &&  this.internalVisible  &&  0   == =  this._db.CALC_INVISIBLE.size
}
isElementCustomizedVisible(A) {

    return void 0  ! ==   A ? !this._db.CALC_INVISIBLE.has(A) : 0   == =  this._db.CALC_INVISIBLE.size
}
setCustomizedVisible(A, t) {

    if (t) {

        if (this.db.CALC_INVISIBLE.has(A)) {

            const t = new Set(this.db.CALC_INVISIBLE);
            t.delete(A), this._db.CALC_INVISIBLE = t
        }
} else if (!this.db.CALC_INVISIBLE.has(A)) {

const t = new Set(this.db.CALC_INVISIBLE);
t.add(A), this._db.CALC_INVISIBLE = t
}
}
isTemporary() {

    return !1
}
isVisibleAsInstance() {

    return !0
}
asyncOnLoad() {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

this.onLoad()
}))
}
getGNodesWhenSelected() {

    const A = [],
    t = this.getGRep();
    return null  ==  t  ||  t.traverse((t => {

        let e, elementId = t;
        t.getType()   == =  gNODE_TYPE.GNodeRef  &&  (elementId = t.getOriginGNode(), e = t.getMatrix());
        const eN_EVENT_TYPE = [];
        if (elementId.getType()   == =  gNODE_TYPE.GCurve3d) eN_EVENT_TYPE.push(elementId.geo);
        else if (elementId.getType()   == =  gNODE_TYPE.GEdge) eN_EVENT_TYPE.push(elementId.geo.getCurve());
        else if (elementId.getType()   == =  gNODE_TYPE.GCurves) eN_EVENT_TYPE.push(...elementId.geo);
        else if (elementId.getType()   == =  gNODE_TYPE.GSurface) {

            elementId.geo.getLoops().forEach((A => A.forEach((A => eN_EVENT_TYPE.push(A)))))
        }
    e ? eN_EVENT_TYPE.forEach((t => A.push(t.transformed(e)))) : A.push(...eN_EVENT_TYPE)
})), [new gCurves(A)]
}
getGNodesWhenActive() {

    return this.getGNodesWhenSelected()
}
onLoad() {
}
newEmptyDB() {

    const A = this.__createElementDB();
    return A.commit(), A
}
registerCalculator(...A) {

    if (!A.length) return !1;
    let t;
    return t = this._db.CALC_RegisteredCalculators ? new Map(this._db.CALC_RegisteredCalculators.entries()) : new Map, A.forEach((A => t.set(A.getOutputProperty(), A))), this._db.CALC_RegisteredCalculators = t, !0
}
getRegisteredCalculator(A) {

    var t;
    return null   == =  (t = this._db.CALC_RegisteredCalculators)  ||  void 0   == =  t ? void 0 : t.get(A)
}
unRegisterCalculator(A) {

    if (!this._db.CALC_RegisteredCalculators) return !0;
    const t = new Map(this._db.CALC_RegisteredCalculators);
    return t.delete(A), this._db.CALC_RegisteredCalculators = t, !0
}
getCalculatorInstances() {

    const A = this._collectClassCalculators(),
    t = new Map,
    e = A.map((A => A.clone()));
    this._db.CALC_RegisteredCalculators  &&  e.push(...this._db.CALC_RegisteredCalculators.values());
    for (const A of e) A.init(this.db), t.set(A.getOutputProperty(), A);
    return [...t.values()]
}
markDirty() {

    const A = this._db.dump();
    this._db.load(A)
}
markGRepDirty() {

    this._db.CALC_GRep = new $A
}
shouldShowInViewStatic() {

    return !0
}
shouldShowInPropertyGraphStatic() {

    return !0
}
shouldShowInDeletionGraphStatic() {

    return !1
}
shouldSave() {

    var A;
    return !this.isTemporary()  &&  !!(null   == =  (A = this.constructor._meta_)  ||  void 0   == =  A ? void 0 : A.save)
}
reportDependency() {

    return [void 0, void 0]
}
updateForWeakParentDeletion(A) {
}
getGRep() {

    const A = this.db.CALC_GRep;
    if (!A.elementId) {

        A.elementId = this.id, A.doc = this.getDoc(), A.category = this.category;
        const t = A.getStyle();
        A.setStyle(this.category.getStyle()), A.setStyle(t)
    }
return A
}
setGRep(A) {

    return A.elementId = this.id, A.doc = this.getDoc(), A.category = this.category, A.isEmpty()  ||  A.setStyle(this.category.getStyle()), this.db.CALC_GRep   == =  A  &&  A.clearRenderNode(), this.db.CALC_GRep = A, this.db.CALC_GRep.category = this.category, !0
}
canBeMoved() {

    return !1
}
canBeRotated() {

    return !1
}
translate(A) {

    return !1
}
transform(A) {

    return !1
}
rotate(A, t, e) {

    const elementId = math.Matrix4.makeRotate(A, t, e);
    return this.transform(elementId)
}
canBeDeleted() {

    return !0
}
canBeCopied() {

    return !0
}
clone() {

    if (debugWarn.assert(this.canBeCopied(), "此对象不能被拷贝！", "zhouyang", "2020-04-23"), !this.canBeCopied()) return this;
    const A = this.getDoc().create(this.constructor);
    eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CLONE, [{

            element: A,
            srcElement: this
        }]));
const t = this._db.dumpWithCache(),
e = this.reportAttributesToIgnoreOnCopy();
debugWarn.assert(e.has(element._reportCopyFunctionCalledSymbol), "reportRelatedElementsToIgnore中未调用父类此方法！", "zhouyang", "2020-04-23"), e.delete(element._reportCopyFunctionCalledSymbol);
for (const A of e) debugWarn.assert(t[A], "Element不存在此属性", "zhouyang", "2020-04-23"), delete t[A];
return A.db.load(t), A
}
reportAttributesToIgnoreOnCopy() {

    const A = new Set;
    return A.add(element._reportCopyFunctionCalledSymbol), A.add("id"), A
}
getCachedData() {

    return this._db.CALC_CachedData
}
setCachedData(A) {

    this._db.CALC_CachedData = A
}
getSerialId() {

    return getElementSerialId(this.constructor)
}
_collectClassCalculators() {

    const A = [];
    let t = this.__proto__;
    for (; A.push(t.constructor), t.constructor  ! ==   element;) t = t.__proto__;
    A.reverse();
    const e = new Map;
    for (const t of A) {

        const A = calculatorMgr.getInstance().collectCalculators(t);
        if (A)
        for (const [t, elementId] of A) e.set(t, elementId)
    }
return [...e.values()]
}
}
element._reportCopyFunctionCalledSymbol = Symbol("reportCopyFunctionCalledSymbol"), element._meta_ = {

    ctor: ""
};
const ct = new Map;

function elementMeta(A, t, e = !0) {

    return function(A) {

        const t = new A,
        e = Object.keys(t).filter((A => !A.startsWith("highLight")));
        e.forEach((t => {

            Object.defineProperty(A.prototype, t, {

                set(A) {

                    const e = this._doc;
                    if (this.id  &&  this.id.isValid()) {

                        const A = e.getElementById(this.id);
                        A  &&  (A.isTemporary()  ||  (e.checkIfCanModifyDoc(), e.transactionMgr.getTransactionCache().onElementsUpdated([A])), QA(A, t)  &&  e.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, [A]))
                    }
                this._cachedNewData[t] = A
            },
        get() {

            return void 0  ! ==   this._cachedNewData[t] ? this._cachedNewData[t] : this._db[t]
        }
})
}))
}(t), elementId => {

debugWarn.assert(!ct.has(A), A + " already registered", "tiansk", "2020-06-01"), elementId.prototype.__createElementDB = () => new t, ct.set(A, elementId), elementId._meta_ = {

    save: e,
    ctor: A
}
}
}
class categoryUniqueElement extends category {

    constructor(A) {

        super(A  ||  eN_CATEGORY_IDS.UNIQUE_ELEMENT)
    }
}
const ut = new categoryUniqueElement;
var Dt, dt = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};

function ft(A, t, e) {

    A.getElementById(t)  ||  debugWarn.assert(!1, `${
        t.toString()
    }已被删除，其属性${
    e
}依在更新？`, "tiansk", "2020-04-13")
}
class pt {

    constructor(A, t = !0) {

        this._doc = A, this._consoleError = t
    }
regenerateAll() {

    return dt(this, void 0, void 0, (function*() {

        const A = this._getPpIdsToRegenerateAll();
        for (const t of A) yield this.regeneratePropery(t);
        this._postRegenerateAll()
    }))
}
syncRegenerateAll() {

    const A = this._getPpIdsToRegenerateAll();
    for (const t of A) this.syncRegeneratePropery(t);
    this._postRegenerateAll()
}
regenerate() {

    return dt(this, void 0, void 0, (function*() {

        const A = this._getPropertyIdsToRegenerate();
        for (const t of A) {

            let A;
            if (yield this.regeneratePropery(t).catch((t => {

                A = t.message
            })), A) throw new Error(A)
    }
return this._doc._isRegenerating = !1, !0
}))
}
syncRegenerate() {

    const A = this._getPropertyIdsToRegenerate();
    for (const t of A) this.syncRegeneratePropery(t);
    return this._doc._isRegenerating = !1, !0
}
regeneratePropery({

    eleId: A,
    propertyName: t
}) {

return dt(this, void 0, void 0, (function*() {

    ft(this._doc, A, t);
    const e = this._doc.cacheForElementsGraph.propertyGraph.getCachedCalculator(A, t);
    if (!e) return;
    let elementId;
    try {

        const A = e.execute();
        A instanceof Promise  &&  (yield A.catch((A => {

            this._consoleError  &&  console.error(A), elementId = A.message
        })))
} catch (A) {

this._consoleError  &&  console.error(A), elementId = A.message
}
if (elementId) throw this._doc._isRegenerating = !1, new Error(elementId)
}))
}
syncRegeneratePropery({

    eleId: A,
    propertyName: t
}) {

ft(this._doc, A, t);
const e = this._doc.cacheForElementsGraph.propertyGraph.getCachedCalculator(A, t);
if (e) try {

    DA(e.execute())
} catch (A) {

throw this._doc._isRegenerating = !1, this._consoleError  &&  console.error(A), new Error(A.message)
}
}
_getPropertyIdsToRegenerate() {

    if (!this._doc.transactionMgr.getCurrentTransaction()) return debugWarn.assert(!1, "没有起事务，为什么调关联更新?", "tiansk", "2020-04-13"), [];
    const A = this._doc.transactionMgr.getCurrentTransaction();
    A  &&  A.undoRedoEntity.updateDependencyGraph();
    if (!this._doc.cacheForElementsGraph.propertyGraph.hasNoCircle()) throw new Error("错误，该操作会导致依赖成环");
    const t = this._doc.transactionMgr.getTransactionCache().getModifiedDatasToRegenerate(),
    e = [];
    for (const {

        id: A,
        modifiedKeys: elementId
    } of t) elementId.forEach((t => e.push(new propertyId(A, t))));
return this._doc.cacheForElementsGraph.getPropertyIdsToRegenerate(e)
}
_getPpIdsToRegenerateAll() {

    return this._doc.cacheForElementsGraph.clear(), this._doc.cacheForElementsGraph.onElementsAdded(this._doc.filterElements()), this._doc.cacheForElementsGraph.propertyTopoSort()
}
_postRegenerateAll() {

    var A, t;
    this._doc.cacheForView.clear(), null   == =  (A = this._doc.transactionMgr.getCurrentTransaction())  ||  void 0   == =  A  ||  A.undoRedoEntity.clear(), null   == =  (t = this._doc.transactionMgr.getCurrentTransaction())  ||  void 0   == =  t  ||  t.undoRedoEntity.onElementsAdded(this._doc.filterElements())
}
}
class wt {

    constructor() {

        this.logSelectedElement = !1, this.showGNodeId = !1, this.showTopoName = !1, this.showTransactionTime = !1, this.vUseV0 = !1, this.sdkHasNoView = !0, this.sketchCvAux = !1, this.dontThrowErrorInSolver = !1
    }
}! function(A) {

A[A.ELEMENTS_ADDED = 0] = "ELEMENTS_ADDED", A[A.ELEMENTS_MODIFIED = 1] = "ELEMENTS_MODIFIED", A[A.ELEMENTS_DELETED = 2] = "ELEMENTS_DELETED", A[A.__COUNT = 3] = "__COUNT"
}(Dt  ||  (Dt = {
}));
class Mt {

    constructor() {

        this.container = [];
        for (let A = 0; A < Dt.__COUNT; A++) this.container.push(new Set)
    }
isChanged() {

    for (const A of this.container)
    if (A.size) return !0;
    return this.selection  ||  this.highLight
}
clear() {

    for (const A of this.container) A.clear();
    delete this.selection, delete this.highLight
}
cacheHighlight(A) {

    this.highLight = A
}
cacheSelection(A) {

    this.selection = A
}
cacheElementChanged(A, t) {

    const e = t.filter((A => A.shouldShowInViewStatic())),
    elementId = this.container[Dt.ELEMENTS_MODIFIED],
    debugWarn = this.container[Dt.ELEMENTS_DELETED];
    eN_EVENT_TYPE.ELEMENT_DID_UPDATE   == =  A  ||  eN_EVENT_TYPE.ELEMENT_CREATE   == =  A ? e.forEach((A => {

        debugWarn.has(A.id.asInt())  &&  debugWarn.delete(A.id.asInt()), elementId.add(A.id.asInt())
    })) : eN_EVENT_TYPE.ELEMENT_DID_DELETE   == =  A  &&  e.forEach((A => {

    elementId.has(A.id.asInt())  &&  elementId.delete(A.id.asInt()), debugWarn.add(A.id.asInt())
}))
}
}
class yt {

    constructor() {

        this.clear()
    }
clear() {

    this._graph = new graphlib.Graph
}
getAllDownStreamSortedNodes(A) {

    const t = {
    };
this._cachedTopoSorts.forEach(((A, e) => {

    t[A] = e
}));
return this.getAllDownStreamNodes(A).sort(((A, e) => {

    var elementId, eN_EVENT_TYPE;
    return (null  ! ==   (elementId = t[A])  &&  void 0  ! ==   elementId ? elementId : 0) - (null  ! ==   (eN_EVENT_TYPE = t[e])  &&  void 0  ! ==   eN_EVENT_TYPE ? eN_EVENT_TYPE : 0)
}))
}
getAllDownStreamNodes(A) {

    const t = this._graph,
    e = [],
    elementId = [];
    A.forEach((A => {

        t.hasNode(A) ? elementId.push(A) : e.push(A)
    }));
const eN_EVENT_TYPE = graphlib.alg.preorder(t, elementId);
return e.push(...eN_EVENT_TYPE), e
}
getDownStreamNodes(A) {

    const t = this._graph,
    e = new Set;
    return A.forEach((A => {

        if (!t.hasNode(A)) return;
        const elementId = t.successors(A);
        elementId  &&  elementId.forEach((A => e.add(A)))
    })), [...e]
}
toString() {

    const A = this._graph.edges().map((({

        renderPoint: A,
        eventManager: t
    }) => [this._convertNodeToReadble(A), this._convertNodeToReadble(t)]));
return JSON.stringify(A)
}
hasNoCircle() {

    try {

        return this._cachedTopoSorts = graphlib.alg.topsort(this._graph), !0
    } catch (A) {

    return !1
}
}
onElementsAdded(A) {

    A.forEach((A => {

        this._convertToEdge(A).forEach((({

            renderPoint: A,
            eventManager: t
        }) => {

        void 0  ! ==   A ? (debugWarn.assert(A.includes(propertyId.CONNECTOR)  &&  t.includes(propertyId.CONNECTOR), "数据格式不正确", "tiansk", "2020-04-17"), this._graph.setEdge(A, t)) : this._graph.setNode(t)
    }))
}))
}
onElementsDeleted(A) {

    if (!A.length) return;
    const t = A[0].getDoc(),
    e = this._graph,
    elementId = new Set;
    for (const t of A) elementId.add(t.id.toString());
    const eN_EVENT_TYPE = e.edges(),
    debugWarn = [];
    for (const A of eN_EVENT_TYPE) {

        const t = A.eventManager.split("."),
        e = t.length ? t[0] : "";
        elementId.has(e)  &&  debugWarn.push(A)
    }
debugWarn.forEach((A => e.removeEdge(A)));
const o = e.nodes().filter((A => {

    const t = e.nodeEdges(A);
    return !t  ||  !t.length
}));
o.forEach((A => {

    const elementId = Number.parseInt(A, 10);
    t.getElementById(elementId)  ||  e.removeNode(A)
}))
}
onElementsUpdated(A) {

    this.onElementsDeleted(A), this.onElementsAdded(A)
}
}
class mt extends yt {

    constructor(A, t) {

        if (super(), this._doc = A, this._convertNodeToReadble = A => {

            var t;
            const e = Number.parseInt(A, 10);
            return "" + (null   == =  (t = this._doc.getElementById(e))  ||  void 0   == =  t ? void 0 : t.constructor.name) + e
        }, this._convertToEdge = A => {

        const t = A.reportDependency()[this._strongOrWeak];
        if (!t) return [];
        const e = this._idToNode(A.id);
        return t.filter((A => A  &&  A.isValid())).map((A => ({

            renderPoint: this._idToNode(A),
            eventManager: e
        })))
}, "strong"   == =  t) this._strongOrWeak = 0;
else {

    if ("weak"  ! ==   t) throw new Error("bad param");
    this._strongOrWeak = 1
}
}
_idToNode(A) {

    return new propertyId(A, "").toString()
}
}
class Nt extends mt {

    constructor(A) {

        super(A, "strong")
    }
getStrongToDelete(A) {

    if (!A.length) return [];
    const t = A.map((A => this._idToNode(A)));
    return this.getAllDownStreamNodes(t).map((A => Number.parseInt(A, 10)))
}
}
class St extends mt {

    constructor(A) {

        super(A, "weak")
    }
getWeakToNotify(A) {

    if (!A.length) return [];
    const t = A.map((A => this._idToNode(A)));
    return this.getDownStreamNodes(t).map((A => new elementId(Number.parseInt(A, 10))))
}
}
class Rt extends yt {

    constructor(A) {

        super(), this._doc = A, this._cachedCalculators = new Map, this._convertToEdge = A => {

            debugWarn.assert(A.id.isValid(), "ID不合法", "tiansk", "2020-04-13");
            let t = this._cachedCalculators.get(A.id.asInt());
            t  ||  (t = new Map, this._cachedCalculators.set(A.id.asInt(), t));
            const e = [],
            elementId = A.getCalculatorInstances();
            for (const eN_EVENT_TYPE of elementId) {

                let elementId;
                const debugWarn = eN_EVENT_TYPE.getOutputProperty();
                elementId = debugWarn.includes(".") ? `${
                    A.db.id.asInt()
                }.${
                debugWarn
            }` : A.db.genPropertyId(debugWarn).toString(), t.set(debugWarn, eN_EVENT_TYPE);
        const o = eN_EVENT_TYPE.getInputPropertyIds(),
        eventManagerGeneric = [];
        o.filter((A => A.eleId.isValid())).forEach((A => {

            eventManagerGeneric.push({

                renderPoint: A.toString(),
                eventManager: elementId
            })
    })), eventManagerGeneric.length  ||  eventManagerGeneric.push({

    renderPoint: void 0,
    eventManager: elementId
}), eventManagerGeneric.forEach((A => e.push(A)))
}
return e
}, this._convertNodeToReadble = A => {

const t = this._doc.getElementById(Number.parseInt(A, 10));
return t ? (t.name  ||  t.constructor.name) + A : A
}
}
getCalcDataCount() {

    return this._graph.nodes().length
}
topoSort() {

    const A = graphlib.alg.topsort(this._graph);
    return this._cachedTopoSorts = A, A.map((A => this._nodeToPropertyId(A)))
}
getPropertiesToUpdate(A) {

    const t = A.map((A => A.toString()));
    return this.getAllDownStreamSortedNodes(t).map((A => {

        const t = A.indexOf(propertyId.CONNECTOR),
        e = A.substring(0, t),
        eN_EVENT_TYPE = A.substring(t + 1);
        return new propertyId(new elementId(Number.parseInt(e, 10)), eN_EVENT_TYPE)
    }))
}
getInfluencedElements(A) {

    const t = A.map((A => A.toString())),
    e = this.getAllDownStreamSortedNodes(t).map((A => {

        const t = A.indexOf(propertyId.CONNECTOR),
        e = A.substring(0, t);
        return Number.parseInt(e, 10)
    }));
return [...new Set(e)].map((A => new elementId(A)))
}
getCachedCalculator(A, t) {

    var e;
    return null   == =  (e = this._cachedCalculators.get(A.asInt()))  ||  void 0   == =  e ? void 0 : e.get(t)
}
onElementsDeleted(A) {

    super.onElementsDeleted(A), A.forEach((A => this._cachedCalculators.delete(A.id.asInt())))
}
onElementsUpdated(A) {

    if (!A.length) return;
    const t = A[0].getDoc(),
    e = this._graph,
    elementId = new Set(A.map((A => A.id.toString()))),
    eN_EVENT_TYPE = e.edges(),
    debugWarn = new Map;
    for (const A of eN_EVENT_TYPE) {

        const t = A.eventManager.split("."),
        e = t.length ? t[0] : "";
        elementId.has(e)  &&  debugWarn.set(`${
            A.renderPoint
        }=${
        A.eventManager
    }`, A)
}
if (A.forEach((A => this._cachedCalculators.delete(A.id.asInt()))), A.forEach((A => {

    this._convertToEdge(A).forEach((({

        renderPoint: A,
        eventManager: t
    }) => {

    void 0  ! ==   A ? debugWarn.delete(`${
        A
    }=${
    t
}`)  ||  this._graph.setEdge(A, t) : this._graph.setNode(t)
}))
})), !debugWarn.size) return;
debugWarn.forEach((A => e.removeEdge(A)));
const o = e.nodes().filter((A => {

    const t = e.nodeEdges(A);
    return !t  ||  !t.length
}));
o.forEach((A => {

    const elementId = Number.parseInt(A, 10);
    t.getElementById(elementId)  ||  e.removeNode(A)
}))
}
_nodeToPropertyId(A) {

    const t = A.indexOf(propertyId.CONNECTOR);
    let e, eN_EVENT_TYPE;
    if (!(t > -1)) throw new Error("node is invalid");
    return e = A.substring(0, t), eN_EVENT_TYPE = A.substring(t + 1), new propertyId(new elementId(Number.parseInt(e, 10)), eN_EVENT_TYPE)
}
}
class Gt {

    constructor(A) {

        this.onElementsAdded = A => {

            const t = this._getInternalGraphes(),
            e = this._getFilteredElements(A);
            for (let A = 0; A < 3; A++) t[A].onElementsAdded(e[A])
        }, this.onElementsDeleted = A => {

        const t = this._getInternalGraphes(),
        e = this._getFilteredElements(A);
        for (let A = 0; A < 3; A++) t[A].onElementsDeleted(e[A])
    }, this.onElementsUpdated = A => {

    const t = this._getInternalGraphes(),
    e = this._getFilteredElements(A);
    for (let A = 0; A < 3; A++) t[A].onElementsUpdated(e[A])
}, this.strong = new Nt(A), this.weak = new St(A), this.propertyGraph = new Rt(A)
}
getStrongDescendantsToDelete(A) {

    return this.strong.getStrongToDelete([A])
}
getWeaksToNotify(A) {

    return this.weak.getWeakToNotify([A])
}
getPropertyIdsToRegenerate(A) {

    return this.propertyGraph.getPropertiesToUpdate(A)
}
propertyTopoSort() {

    return this.propertyGraph.topoSort()
}
getCalcDataCount() {

    return this.propertyGraph.getCalcDataCount()
}
clear() {

    this.propertyGraph.clear(), this.strong.clear(), this.weak.clear()
}
_getInternalGraphes() {

    return [this.strong, this.weak, this.propertyGraph]
}
_getFilteredElements(A) {

    const t = A.filter((A => A.shouldShowInDeletionGraphStatic())),
    e = A.filter((A => A.shouldShowInPropertyGraphStatic()));
    return [t, t, e]
}
}
class _t {

    constructor() {

        this._unstablePool = [], this._tmpPool = [], this._currentStableIndex = 0, this.reset()
    }
reset(A) {

    this._unstablePool.splice(0);
    for (let t = 0; t < _t.MAX_UNSTABLE_NUM; t++) {

        const e = _t.MAX_UNSTABLE_OFFSET + t;
        if (!(null  ==  A ? void 0 : A.has(e))  &&  (this._unstablePool.push(e), this._unstablePool.length  >=  1e3)) break
    }
this._tmpPool.splice(0);
for (let t = 0; t < _t.MAX_TMP_NUM; t++) {

    const e = _t.MAX_TMP_OFFSET + t;
    (null  ==  A ? void 0 : A.has(e))  ||  this._tmpPool.push(e)
}
}
genId(A) {

    return A.isTemporary() ? this.genTmpId() : A.constructor._meta_  &&  A.constructor._meta_.save ? this.genStableId() : this.genUnstableId()
}
genTmpId() {

    const A = this._tmpPool.pop();
    if (void 0  ! ==   A) return new elementId(A)
}
genUnstableId() {

    const A = this._unstablePool.pop();
    if (void 0  ! ==   A) return new elementId(A)
}
genStableId() {

    const A = ++this._currentStableIndex;
    return debugWarn.assert(A < _t.MAX_UNSTABLE_OFFSET, "stable id资源已耗尽", "tiansk", "2020-08-03"), new elementId(A)
}
clearStableId(A) {

    this._currentStableIndex = A
}
isStableId(A) {

    return A < _t.MAX_UNSTABLE_OFFSET
}
}
_t.MAX_TMP_NUM = 1e3, _t.MAX_TMP_OFFSET = Math.pow(2, 32) - _t.MAX_TMP_NUM, _t.MAX_UNSTABLE_NUM = 1e6, _t.MAX_UNSTABLE_OFFSET = Math.pow(2, 32) - _t.MAX_UNSTABLE_NUM - _t.MAX_TMP_NUM;
const categoryTmpElement = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.TMP)
    }
getRenderArea() {

    return eN_RENDER_AREA.OVERLAY
}
};

function unzipDocFile(A) {

    var t, e;
    if (null   == =  (t = null  ==  A ? void 0 : A.doc)  ||  void 0   == =  t ? void 0 : t.length) return A;
    if (!(null   == =  (e = null  ==  A ? void 0 : A.zippedDoc)  ||  void 0   == =  e ? void 0 : e.length)) return A;
    const elementId = Object.assign({
    }, A);
return elementId.doc = A.zippedDoc.map((([A, t, e]) => e.map((e => {

    const elementId = {

        _ctor_: A
    };
return e.forEach((([A, e]) => {

    elementId[t[A]] = e
})), elementId
})))).flat(), elementId
}
var Ft = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};
class docSaver {

    static dumpEmptyDoc() {

        return {

            versionCode: 0,
            birthVersion: jt,
            fileExtension: "pm",
            documentName: "new-doc",
            docUUID: "renderText" + short.uuid(),
            documentType: 0,
            doc: []
        }
}
constructor(A) {

    this._doc = A
}
reflect(A) {

    return Ft(this, void 0, void 0, (function*() {

        try {

            const t = JSON.parse(A);
            if (!t.fileExtension) throw new Error("cant recognize this file");
            yield this.load(t)
        } catch (A) {

        console.error("file format error", A)
    }
}))
}
dump(A = !1) {

    const t = this._doc.getAllElementsByCtor(),
    e = t.map((A => {

        var t;
        return null   == =  (t = A.getDependentSeekIds)  ||  void 0   == =  t ? void 0 : t.call(A)
    })).flat().filter((A => A)),
elementId = t.map((A => {

    var t;
    return null   == =  (t = A.getSubpartSeekIds)  ||  void 0   == =  t ? void 0 : t.call(A)
})).flat().filter((A => A)),
eN_EVENT_TYPE = {

    versionCode: this._doc.getVersion(),
    birthVersion: this._doc.getBirthVersion(),
    fileExtension: this._doc.fileExtension,
    documentName: this._doc.getName(),
    docUUID: this._doc.getUUID(),
    documentType: this._doc.getDocumentType()
};
return A ? eN_EVENT_TYPE.zippedDoc = this._zipDump() : eN_EVENT_TYPE.doc = this._dump(), (null  ==  e ? void 0 : e.length)  &&  (eN_EVENT_TYPE.dependentSeekIds = [...new Set(e)]), (null  ==  elementId ? void 0 : elementId.length)  &&  (eN_EVENT_TYPE.subpartSeekIds = [...new Set(elementId)]), eN_EVENT_TYPE
}
import (A) {

    let t = [];
    const e = syncTransact(this._doc, "导入Elements", (() => {

        t = this._fillQDocument(A, !1);
        for (const A of t) try {

            A.onLoad()
        } catch (A) {

        console.error(A)
    }
}));
return e ? t : []
}
load(A) {

    return Ft(this, void 0, void 0, (function*() {

        try {

            const t = new transaction(this._doc, "打开文件");
            t.canUndo = !1, this._clearQDocument(), this._fillQDocument(A);
            for (const A of this._doc.filterElements()) yield A.asyncOnLoad().catch((A => {

                console.error(A)
            }));
        return yield this._doc.regenerateAll().catch((A => {

            console.error("regenerateAll error", A)
        })), t.commit(), this._doc.updateView(!0), !0
} catch (A) {

console.error(A), debugWarn.warn(!1, "parsing saved doc failed -- " + A, "", "")
}
return !1
}))
}
syncLoad(A) {

    try {

        const t = new transaction(this._doc, "打开文件");
        t.canUndo = !1, this._clearQDocument(), this._fillQDocument(A);
        for (const A of this._doc.filterElements()) A.onLoad();
        return this._doc.syncRegenerateAll(), t.commit(), this._doc.updateView(!0), !0
    } catch (A) {

    console.error(A), debugWarn.warn(!1, "parsing saved doc failed -- " + A, "", "")
}
return !1
}
fillDocAndOnLoad(A) {

    try {

        const t = new transaction(this._doc, "填充db，并执行onload，但不执行关联更新");
        t.canUndo = !1, this._clearQDocument(), this._fillQDocument(A);
        for (const A of this._doc.filterElements()) A.onLoad();
        return t
    } catch (A) {

    console.error(A), debugWarn.warn(!1, "parsing saved doc failed -- " + A, "", "")
}
}
_clearQDocument() {

    this._doc.filterElements((A => A.category   == =  categoryTmpElement  ||  A.constructor._meta_  &&  A.constructor._meta_.save)).map((A => A.id)).forEach((A => this._doc.elementMgr.delete(this._doc.getElementById(A))))
}
_fillQDocument(A, t = !0) {

    const e = [],
    elementId = unzipDocFile(A);
    elementId.doc.forEach((A => {

        try {

            const t = ct.get(A._ctor_);
            if (!t) return void console.error(`cant find element ctor ${
                A._ctor_
            } laod element failed!!`);
        at.canCreate = !0;
        const elementId = new t;
        elementId._db._doc = this._doc, elementId.db.load(A), e.push(elementId)
    } catch (t) {

    console.error(t), debugWarn.warn(!1, `load element ${
        A
    } failed`, "tiansk", "2020-04-10")
} finally {

at.canCreate = !1
}
}));
for (const A of e) {

    const e = this._doc.elementMgr.add(A, t);
    debugWarn.assert(e, "elementId重复", "tiansk", "2020-04-09")
}
if (this._doc.transactionMgr.getTransactionCache().onElementsAdded(e), e.length) {

    const A = Math.max(...e.map((A => A.id.asInt())));
    this._doc.idPool.clearStableId(A)
}
return t  &&  (this._doc.setName(elementId.documentName), this._doc.setVersion(elementId.versionCode), this._doc._birthVersionCode = elementId.birthVersion  ||  0, this._doc.fileExtension = elementId.fileExtension, debugWarn.assert(void 0  ! ==   this._doc._docUUID, "", "", ""), this._doc._docUUID = elementId.docUUID), e
}
_dump() {

    return this._doc.filterElements().filter((A => !A.isTemporary()  &&  A.constructor._meta_  &&  A.constructor._meta_.save)).map((A => Object.assign({

        _ctor_: A.constructor._meta_.ctor
    }, A.db.dump())))
}
_zipDump() {

    const A = [],
    t = this._doc.elementMgr.getElementsMapDbg();
    for (const [, e] of t) {

        const t = new Set,
        elementId = e.filter((A => !A.isTemporary()  &&  A.constructor._meta_  &&  A.constructor._meta_.save)).map((A => {

            const e = A.db.dump();
            return Object.keys(e).forEach((A => t.add(A))), e
        }));
    if (!elementId.length) continue;
    const eN_EVENT_TYPE = [...t],
    debugWarn = new Map(eN_EVENT_TYPE.map(((A, t) => [A, t]))),
    o = [];
    elementId.forEach((A => {

        const t = [];
        Object.keys(A).forEach((e => {

            const elementId = debugWarn.get(e);
            t.push([elementId, A[e]])
        })), o.push(t)
})), A.push([e[0].getSerialId(), eN_EVENT_TYPE, o])
}
return A
}
}
class transactionGroup extends lA {

    constructor(A, t) {

        super(A, t), this.undoList = [], this.redoList = [], "__root__"  ! ==   t  &&  (this._timeStart = Date.now())
    }
startTransaction(A) {

    var t;
    debugWarn.assert(this.getStatus()   == =  hA.EN_STARTED, "事务组已完成，不能再启动事务", "tiansk", "2020-04-26");
    const e = null   == =  (t = this.getCurrentTransaction())  ||  void 0   == =  t ? void 0 : t.name,
    elementId = A.name;
    debugWarn.assert(this.getStatus()   == =  hA.EN_STARTED  &&  !this.getCurrentTransaction(), `事务不能嵌套, 新事务${
        elementId
    }, 未完成的事务${
    e
}`, "tiansk", "2020-04-26"), this.undoList.push(A), this.redoList.splice(0);
const eN_EVENT_TYPE = Math.max(this._getMaxUndoStackSize(), 4);
if (this.undoList.length  <=  eN_EVENT_TYPE) return;
const o = this.undoList.shift();
if (o  &&  this.parent) {

    const A = this._toTransaction(o),
    t = this._toTransaction(this.undoList[0]);
    this.undoList[0] = A.merge(t)
}
}
popTransaction(A) {

    return debugWarn.assert(this.undoList.pop()   == =  A, "只能pop栈顶事务", "tiansk", "2020-04-26"), !0
}
getCurrentTransaction() {

    const A = this.undoList[this.undoList.length - 1];
    if (A  &&  !A.isGroup()  &&  A.getStatus()   == =  hA.EN_STARTED) return A
}
getLastLeafTranGroup(A) {

    let t;
    if (this.undoList[this.undoList.length - 1]) t = this.undoList[this.undoList.length - 1];
    else {

        const e = A ? this.undoList : this.redoList;
        t = e[e.length - 1]
    }
return t ? t.isGroup() ? t.getLastLeafTranGroup(A) : t.parent : this
}
getCurrentTransactionGroup() {

    const A = this.undoList.slice(0).reverse().find((A => A.isGroup()  &&  A.getStatus()   == =  hA.EN_STARTED));
    return A ? A.getCurrentTransactionGroup() : this.getStatus()   == =  hA.EN_STARTED ? this : void 0
}
commit() {

    var A;
    return super.commit(), this.undoList.length  ||  null   == =  (A = this.parent)  ||  void 0   == =  A  ||  A.popTransaction(this), this.doc.updateView(), !0
}
rollBack() {

    var A;
    if (super.rollBack(), this._showTime(!1), !this.undoList.length) return null   == =  (A = this.parent)  ||  void 0   == =  A  ||  A.undoList.pop(), !0;
    const t = this._compressToTransaction(),
    e = this.parent;
    return e._replaceTailTransaction(this, t), e._undoWithoutRedo(t), !0
}
assimilate() {

    var A, t;
    if (super.commit(), this._showTime(!0), !this.undoList.length) return null   == =  (A = this.parent)  ||  void 0   == =  A  ||  A.undoList.pop(), !0;
    const e = this._compressToTransaction();
    return null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t._replaceTailTransaction(this, e), this.doc.updateView(), !0
}
collectUsedIds(A) {

    this.undoList.concat(this.redoList).forEach((t => t.collectUsedIds(A)))
}
revert() {

    const A = this.undoList.pop();
    A  &&  !A.isGroup()  &&  A.undoRedoEntity.reverseAndExcute(!1)
}
undo() {

    const A = this.undoList[this.undoList.length - 1];
    if (!A) return !1;
    if (A.isGroup()) {

        const t = A;
        return !!t._undoListNotEmpty()  &&  t.undo()
    }
return !!A.canUndo  &&  (A.reverseAndExcute(), this.undoList.pop(), this.redoList.push(A), !0)
}
redo() {

    const A = this.redoList[this.redoList.length - 1];
    if (!A) return !1;
    if (A.isGroup()) {

        const t = A;
        return !!t._redoListNotEmpty()  &&  t.redo()
    }
return A.reverseAndExcute(), this.redoList.pop(), this.undoList.push(A), !0
}
canUndo() {

    const A = this.undoList[this.undoList.length - 1];
    if (!A) return !1;
    if (A.isGroup()) {

        const t = A;
        return !!t._undoListNotEmpty()  &&  t.canUndo()
    }
return !!A.canUndo
}
canRedo() {

    const A = this.redoList[this.redoList.length - 1];
    if (!A) return !1;
    if (A.isGroup()) {

        const t = A;
        return !!t._redoListNotEmpty()  &&  t.redo()
    }
return !0
}
isGroup() {

    return !0
}
clearRedoList() {

    this.redoList.splice(0)
}
setMaxUndoStackSize(A) {

    this._maxUndoStackSize = A
}
_getMaxUndoStackSize() {

    var A;
    return this._maxUndoStackSize  ||  (null   == =  (A = this.parent)  ||  void 0   == =  A ? void 0 : A._getMaxUndoStackSize())  ||  30
}
_replaceTailTransaction(A, t) {

    return debugWarn.assert(this.undoList[this.undoList.length - 1]   == =  A, "只能替换栈顶事务", "tiansk", "2020-04-26"), this.undoList[this.undoList.length - 1] = t, t.parent = this, !0
}
_undoWithoutRedo(A) {

    return A.reverseAndExcute(), this.undoList.pop(), !0
}
_toTransaction(A) {

    return A.isGroup() ? A._compressToTransaction() : A
}
_compressToTransaction() {

    if (!this.undoList.length) {

        const A = new transaction(this.doc, "empty");
        return A._status = hA.EN_COMMITTED, A
    }
const A = this.undoList[0].name + "->" + this.undoList[this.undoList.length - 1].name;
for (; this.undoList.length > 1;) {

    const A = this._toTransaction(this.undoList.pop()),
    t = this._toTransaction(this.undoList[this.undoList.length - 1]);
    this.undoList[this.undoList.length - 1] = t, t.merge(A)
}
const t = this.undoList[0];
return t.name = A, t.canUndo = !0, t
}
_undoListNotEmpty() {

    return !!this.undoList.length
}
_redoListNotEmpty() {

    return !!this.redoList.length
}
_showTime(A) {
}
}
class xt {

    init(A) {

        this._rootNode = new transactionGroup(A, "__root__"), this.setMaxUndoStackSize(30)
    }
clear() {

    this._rootNode.undoList.splice(0), this._rootNode.clearRedoList()
}
setMaxUndoStackSize(A) {

    this._rootNode.setMaxUndoStackSize(A)
}
getCurrentTransaction() {

    const A = this._rootNode.getCurrentTransactionGroup();
    if (A) return A.getCurrentTransaction()
}
getCurrentTransactionGroup() {

    return this._rootNode.getCurrentTransactionGroup()
}
getLastLeafTranGroup(A) {

    return this._rootNode.getLastLeafTranGroup(A)
}
getLastTransactNodeName() {

    let A = this._rootNode;
    for (;;) {

        if (!A.isGroup()) return A.name;
        {

            const t = A;
            if (!t.undoList.length) return A.name;
            A = t.undoList[t.undoList.length - 1]
        }
}
}
getTransactionCache() {

    return debugWarn.assert(this.getCurrentTransaction(), "没有事务", "tiansk", "2020-04-24"), this.getCurrentTransaction().undoRedoEntity
}
undo() {

    var A;
    return !!(null   == =  (A = this.getLastLeafTranGroup(!0))  ||  void 0   == =  A ? void 0 : A.undo())
}
redo() {

    var A;
    return !!(null   == =  (A = this.getLastLeafTranGroup(!1))  ||  void 0   == =  A ? void 0 : A.redo())
}
canUndo() {

    var A;
    return !!(null   == =  (A = this.getLastLeafTranGroup(!0))  ||  void 0   == =  A ? void 0 : A.canUndo())
}
canRedo() {

    var A;
    return !!(null   == =  (A = this.getLastLeafTranGroup(!0))  ||  void 0   == =  A ? void 0 : A.canRedo())
}
idPoolGC() {

    const A = new Set;
    return this._rootNode.collectUsedIds(A), A
}
}
var Pt = e("RaNV");
class jsonUtil {

    static pack(A) {

        const t = Pt.pack(A);
        let e = A;
        "object"  ==  typeof A  &&  (e = JSON.stringify(A));
        const elementId = e.length;
        let eN_EVENT_TYPE = t.length / elementId * 100;
        return eN_EVENT_TYPE = Number(eN_EVENT_TYPE.toFixed(2)), t
    }
static unpack(A) {

    return A.startsWith("{
        ")  ||  A.startsWith("[") ? JSON.parse(A) : Pt.unpack(A)
        }
    static parse(A) {

        let t = {
        };
    try {

        t = jsonUtil.unpack(A)
    } catch (e) {

    try {

        t = JSON.parse(A)
    } catch (A) {

    return t
}
}
return t
}
static stringify(A) {

    let t = "";
    try {

        t = JSON.stringify(A)
    } catch (A) {

    return t
}
return t
}
}
class Ut {

    constructor() {

        this._allElements = new Map, this._ctorToElements = new Map
    }
clear() {

    this._allElements.clear(), this._ctorToElements.clear()
}
getAllElements() {

    return [...this._allElements.values()]
}
getElementsMap() {

    return this._allElements
}
getElementsMapDbg() {

    const A = new Map;
    for (const t of this._ctorToElements.values()) t.size  &&  A.set(t.values().next().value, [...t]);
    return A
}
getElementById(A) {

    return this._allElements.get(A)
}
getElementByCtor(A) {

    const t = this._ctorToElements.get(A);
    return t ? [...t] : []
}
add(A, t = !0) {

    if (!t  &&  this._allElements.get(A.id.asInt())) return !1;
    this._allElements.set(A.id.asInt(), A);
    const e = this._ctorToElements.get(A.getSerialId());
    return e ? e.add(A) : this._ctorToElements.set(A.getSerialId(), new Set([A])), !0
}
delete(A) {

    this._allElements.delete(A.id.asInt());
    const t = this._ctorToElements.get(A.getSerialId());
    t  &&  t.delete(A)
}
}
const categoryModelView = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.MODEL_VIEW)
    }
getRenderArea() {

    return eN_RENDER_AREA.OVERLAY
}
};
let modelView = class extends element {

    constructor() {

        super(...arguments), this._idToGRepMap = new Map, this._renderDirty = !0, this._showGrid = !0, this._showAxis = !0, this._createModelViewGrepFunc = gA
    }
isTemporary() {

    return !0
}
modelViewInit(A) {

    return A  &&  (this._createModelViewGrepFunc = A), this.setGRep(this.createGRep()), this
}
get category() {

    return categoryModelView
}
getCameraInfo() {

    return this.iRender.getActiveCameraInfo()
}
onMount() {

    this.iRender.createScene(), this.generateAll(), this.iRender.updateView()
}
isVisibleAsInstance() {

    return !1
}
onUnMount() {

    this.iRender.clearScene(), this._idToGRepMap.clear()
}
getAllVisibleGReps() {

    return [...this._idToGRepMap.values()].filter((A => void 0   == =  A.grepRenderArea  ||  A.grepRenderArea   == =  eN_RENDER_AREA.MODEL))
}
generateAll() {

    this._idToGRepMap.clear(), this.iRender.clearScene();
    const A = this.getDoc();
    for (const t of A.filterElements()) {

        if (!this._isElementValid(t)) continue;
        const A = t.getGRep();
        A  &&  this._addGRep(A)
    }
}
shouldShowInPropertyGraphStatic() {

    return !1
}
createGRep() {

    const A = new $A;
    return this._createModelViewGrepFunc(A, this._showGrid, this._showAxis), A
}
get showGrid() {

    return this._showGrid
}
set showGrid(A) {

    this._showGrid  ! ==   A  &&  (this._showGrid = A, this.setGRep(this.createGRep()))
}
get showAxis() {

    return this._showAxis
}
set showAxis(A) {

    this._showAxis  ! ==   A  &&  (this._showAxis = A, this.setGRep(this.createGRep()))
}
updateView(A = !1) {

    if (A) return this.generateAll(), void this.iRender.updateView();
    this.getDoc().cacheForView.isChanged()  &&  (this._renderDirty = !1, this._updateElements(), this._updateSelection(), this._updateHighlight(), this._renderDirty  &&  this.iRender.updateView())
}
asString() {

    let A = "";
    for (const [, t] of this._idToGRepMap) A  +=  t.asString() + "\elementEvent";
    return A
}
_updateElements() {

    const {

        container: A
    } = this.getDoc().cacheForView, t = A[Dt.ELEMENTS_ADDED].keys(), e = A[Dt.ELEMENTS_MODIFIED].keys(), elementId = A[Dt.ELEMENTS_DELETED].keys();
for (const A of t) {

    const t = this.getDoc().getElementById(A);
    if (!t) continue;
    const e = t.getGRep();
    e  &&  this._isElementValid(t)  &&  this._addGRep(e)
}
for (const A of e) {

    const t = this.getDoc().getElementById(A);
    if (!t) continue;
    const e = t.getGRep();
    this._isElementValid(t) ? this._updateGRep(e) : this._removeGRep(A)
}
for (const A of elementId) this._removeGRep(A)
}
_isElementValid(A) {

    if (!A.shouldShowInViewStatic()) return !1;
    const t = A.getGRep();
    return t  &&  !t.isEmpty()  &&  A.isElementVisible()
}
_updateSelection() {

    const {

        selection: A
    } = this.getDoc().cacheForView;
if (!A) return;
const t = A.getActiveElements(),
e = A.getSelectedGNodes();
this.iRender.clearSelection(), this._renderDirty = !0;
const elementId = [],
eN_EVENT_TYPE = [],
debugWarn = [],
o = [];
e.forEach((A => {

    if (A.getType()   == =  gNODE_TYPE.GEdge) elementId.push(A.geo.getCurve());
    else if (A.getType()   == =  gNODE_TYPE.GCurve3d) elementId.push(A.geo);
    else if (A.getType()   == =  gNODE_TYPE.GCurves) elementId.push(...A.geo);
    else if (A.getType()   == =  gNODE_TYPE.GPoint3d) eN_EVENT_TYPE.push(A.toRenderNode());
    else {

        const t = A.toRenderNodeForActive();
        t instanceof renderMesh ? debugWarn.push(t) : t instanceof renderEdge  &&  o.push(t)
    }
}));
const eventManagerGeneric = [];
if (t.forEach((A => {

    A.getGNodesWhenSelected().forEach((A => {

        A instanceof renderMesh ? debugWarn.push(A) : A instanceof gCurves ? eventManagerGeneric.push(A) : A instanceof renderPoint  &&  eN_EVENT_TYPE.push(A)
    }))
})), eventManagerGeneric.forEach((A => {

A.drawOverlay ? this.iRender.drawSelections(A) : elementId.push(...A.geo)
})), elementId.length) {

const A = new gCurves(elementId);
this.iRender.drawSelections(A)
}
if (eN_EVENT_TYPE.forEach((A => this.iRender.drawSelections(A))), debugWarn.length  &&  this.iRender.drawSelections(debugWarn), o.length > 1) {

    const A = new renderEdge;
    A.points = [], o.forEach((t => {

        t.points.forEach((e => {

            const elementId = e.map((A => t.globalMatrix ? new math.Vector3(A).transform(t.globalMatrix) : new math.Vector3(A)));
            A.points.push(elementId)
        }))
})), this.iRender.drawSelections(A)
} else 1   == =  o.length  &&  this.iRender.drawSelections(o[0])
}
_updateHighlight() {

    const {

        highLight: A
    } = this.getDoc().cacheForView;
if (!A) return;
const t = A.getActiveObjects();
this.iRender.clearHighlight(), this._renderDirty = !0;
const e = [],
elementId = [],
eN_EVENT_TYPE = [],
debugWarn = [],
o = [];
t.forEach((A => {

    if ("number"  ==  typeof A) e.push(A);
    else if (A) {

        const t = A;
        if (t.getType()   == =  gNODE_TYPE.GEdge) elementId.push(t.geo.getCurve().clone());
        else if (t.getType()   == =  gNODE_TYPE.GCurve3d) elementId.push(t.geo);
        else if (t.getType()   == =  gNODE_TYPE.GCurves) t.geo.forEach((A => elementId.push(A)));
        else if (t.getType()   == =  gNODE_TYPE.GPoint3d) eN_EVENT_TYPE.push(t.toRenderNode());
        else {

            const A = t.toRenderNodeForActive();
            A instanceof renderMesh ? debugWarn.push(A) : A instanceof renderEdge  &&  o.push(A)
        }
}
}));
const eventManagerGeneric = [];
let event;
if (e.forEach((A => {

    const t = this.getDoc().getElementById(A);
    t.category.activeFaceStyle  &&  (event = t.category.activeFaceStyle);
    t.getGNodesWhenActive().forEach((A => {

        A instanceof renderMesh ? debugWarn.push(A) : A instanceof gCurves ? eventManagerGeneric.push(A) : A instanceof renderPoint  &&  eN_EVENT_TYPE.push(A)
    }))
})), eventManagerGeneric.forEach((A => {

A.drawOverlay ? this.iRender.drawActives(A) : A.geo.forEach((A => elementId.push(A)))
})), elementId.length) {

const A = new gCurves(elementId);
this.iRender.drawActives(A)
}
if (eN_EVENT_TYPE.forEach((A => this.iRender.drawActives(A))), debugWarn.length  &&  this.iRender.drawActives(debugWarn, event), o.length > 1) {

    const A = new renderEdge;
    A.points = [], o.forEach((t => {

        t.points.forEach((e => {

            const elementId = e.map((A => t.globalMatrix ? new math.Vector3(A).transform(t.globalMatrix) : new math.Vector3(A)));
            A.points.push(elementId)
        }))
})), this.iRender.drawActives(A)
} else 1   == =  o.length  &&  this.iRender.drawActives(o[0]);
this._renderDirty = !0
}
_addGRep(A) {

    if (!A) return;
    const t = A.elementId.asInt();
    A.isEmpty() ? this._removeGRep(t) : (this._idToGRepMap.set(t, A), this.iRender.addGrep(A), this._renderDirty = !0)
}
_removeGRep(A) {

    const t = this.iRender.removeObject(A);
    this._idToGRepMap.delete(A), t  &&  (this._renderDirty = !0)
}
_updateGRep(A) {

    const t = A.elementId.asInt();
    A.isEmpty()  &&  this._removeGRep(t), this._idToGRepMap.set(t, A), this.iRender.removeObject(t), this.iRender.addGrep(A), this._renderDirty = !0
}
};
modelView = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("ModelView", dBElement, !1)], modelView);
var Tt = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};
const jt = 2;
class tDocument {

    constructor(A, t, e) {

        this.cacheForView = new Mt, this.cacheForElementsGraph = new Gt(this), this.debugMode = new wt, this.idPool = new _t, this.fileExtension = "pm", this._versionCode = 0, this._birthVersionCode = jt, this._isRegenerating = !1, this._name = A, this._documentType = t, this.elementMgr = new Ut, this.transactionMgr = new xt, this.transactionMgr.init(this), this._docUUID = e  ||  "renderText" + short.uuid()
    }
getName() {

    return this._name
}
setName(A) {

    return this._name = A, this
}
getUUID() {

    return this._docUUID
}
getDocumentType() {

    return this._documentType
}
getVersion() {

    return this._versionCode
}
setVersion(A) {

    this._versionCode = A
}
getBirthVersion() {

    return this._birthVersionCode
}
create(A) {

    at.canCreate = !0;
    const t = new A;
    t._db._doc = this;
    let e = this.idPool.genId(t);
    if (!e) {

        const A = this.transactionMgr.idPoolGC();
        [...this.elementMgr.getElementsMap().keys()].forEach((t => A.add(t))), this.idPool.reset(A), e = this.idPool.genId(t)
    }
return debugWarn.assert(e, "Id资源已耗尽", "tiansk", "2020-04-13"), t.id = e, at.canCreate = !1, debugWarn.assert(!this.getElementById(t.id), "该Id已存在", "tiansk", "2020-04-13"), t.isTemporary()  ||  this.checkIfCanModifyDoc(), debugWarn.assert(A._meta_  &&  A._meta_.ctor, "Element未注册meta", "zhouyang", "2020-08-20"), this.elementMgr.add(t), t.isTemporary()  ||  this.transactionMgr.getTransactionCache().onElementsAdded([t]), t
}
regenerateAll() {

    return Tt(this, void 0, void 0, (function*() {

        const A = new pt(this);
        return yield A.regenerateAll(), !0
    }))
}
syncRegenerateAll() {

    return new pt(this).syncRegenerateAll(), !0
}
regenerate(A = !0) {

    return Tt(this, void 0, void 0, (function*() {

        this._isRegenerating = !0;
        return new pt(this, A).regenerate()
    }))
}
syncRegenerate(A = !0) {

    this._isRegenerating = !0;
    return new pt(this, A).syncRegenerate()
}
getElementById(A) {

    let t;
    return t = A instanceof elementId ? A.asInt() : A, this.elementMgr.getElementById(t)
}
getElementsByIds(A) {

    const t = [];
    return A.forEach((A => {

        const e = this.getElementById(A);
        e  &&  t.push(e)
    })), t
}
filterElements(A) {

    return A ? this.elementMgr.getAllElements().filter(A) : this.elementMgr.getAllElements()
}
getAllElementsByCtor(A) {

    return A ? this.elementMgr.getElementByCtor(A._meta_.ctor) : this.filterElements()
}
deleteElementsById(...A) {

    const t = this.getElementsByIds(A);
    if (!t.length) return !1;
    const e = new Set;
    t.forEach((A => {

        e.add(A.id.asInt()), this.cacheForElementsGraph.getStrongDescendantsToDelete(A.id).forEach((A => e.add(A)))
    }));
const o = [];
let eventManagerGeneric = !0;
const event = [];
return e.forEach((A => {

    const t = this.getElementById(A);
    if (!t) return;
    let eN_EVENT_TYPE = this.cacheForElementsGraph.getWeaksToNotify(new elementId(A));
    eN_EVENT_TYPE = eN_EVENT_TYPE.filter((A => !e.has(A.asInt()))), this.getElementsByIds(eN_EVENT_TYPE).forEach((A => {

        event.push({

            child: A,
            parent: t
        })
})), t.isTemporary()  ||  (eventManagerGeneric = !1), o.push(t)
})), event.forEach((({

child: A,
parent: t
}) => {

this.getElementById(A.id)  &&  A.updateForWeakParentDeletion(t)
})), eventManagerGeneric  ||  (this.checkIfCanModifyDoc(), debugWarn.assert(!this._isRegenerating, "关联更新的过程中不能执行删除", "tiansk", "2020-04-13"), this.transactionMgr.getTransactionCache().onElementsDeleted(o)), o.forEach((A => {

this.elementMgr.delete(A)
})), this.cacheForElementsGraph.onElementsDeleted(o), this.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_DELETE, o), !0
}
updateView(A = !1) {

    return this.getAllElementsByCtor(modelView).forEach((t => t.updateView(A))), this.cacheForView.clear(), !0
}
checkIfCanModifyDoc() {

    debugWarn.assert(this.transactionMgr.getCurrentTransaction(), "事务外不可修改文档", "tiansk", "2020-04-13")
}
save(A = !1) {

    return new docSaver(this).dump(A)
}
saveAsCrypto() {

    const A = this.save();
    return {

        data: jsonUtil.pack(A)
    }
}
}
var eN_DOCUMENT_TYPE;
! function(A) {

    A[A.PROJECT_DOC = 0] = "PROJECT_DOC", A[A.FAMILY_DOC = 1] = "FAMILY_DOC"
}(eN_DOCUMENT_TYPE  ||  (eN_DOCUMENT_TYPE = {
}));
class fileUtil {

    static parse(A) {

        try {

            const t = jsonUtil.parse(A.trim());
            if (!t.fileExtension) throw new Error("cant recognize this file");
            return t
        } catch (A) {

        return void console.error("file format error")
    }
}
}
let tmpElement = class extends element {

    isTemporary() {

        return !0
    }
get category() {

    return categoryTmpElement
}
init() {

    return this
}
shouldShowInDeletionGraphStatic() {

    return !1
}
shouldShowInPropertyGraphStatic() {

    return !1
}
};
tmpElement = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("TmpElement", dBElement, !1)], tmpElement);
class gGeoNode2d extends gNode {

    constructor(A, t) {

        super(), this.plane = A.clone(), this.geo = t
    }
performTranslate(A) {

    const t = math.Matrix4.makeTranslate(A);
    this.transform(t)
}
transform(A) {

    return !!this.plane.transform(A)
}
get grepRenderArea() {

    return this.category.getRenderArea()
}
getBoundingBox() {

    return new math.Box3
}
_copy(A) {

    return super._copy(A), this
}
}
const symbolTopoName = Symbol("toponame"),
symbolGNodeId = Symbol("gnodeId");

function taggedGNodeIdToGeo(A, t) {

    A[symbolGNodeId] = t
}

function $t(A, t = !0) {

    return t  &&  "number"  !=  typeof A[symbolGNodeId]  &&  debugWarn.assert(!1, "无法获取gnodeId", "tiansk", "2021-08-06"), A[symbolGNodeId]
}

function taggedTopoNameToGeo(A, t) {

    A[symbolTopoName] = t
}

function getTopoNameFromGeo(A, t = !0) {

    return t  &&  debugWarn.assert("object"  ==  typeof(null  ==  A ? void 0 : A[symbolTopoName]), "无法获取toponame", "tiansk", "2021-08-06"), null  ==  A ? void 0 : A[symbolTopoName]
}

function ee(A) {

    return "string"  ==  typeof A  ||  "boolean"  ==  typeof A  ||  "number"  ==  typeof A
}

function isTopoNameValid(A) {

    if ("object"  !=  typeof A  ||  null   == =  A) return !1;
    let t = !1;
    try {

        const e = JSON.stringify(A);
        if (t = JSON.parse(e), A.constructor  ! ==   t.constructor) return !1
    } catch (A) {

    return !1
}
let e = !1;
for (const t of Object.keys(A)) {

    const elementId = A[t];
    if (Array.isArray(elementId)) {

        if (elementId.some((A => !ee(A)))) return !1
    } else {

    if (!ee(elementId)) return !1;
    e = !0
}
}
return !!e  &&  t
}
class gNodeKey {

    constructor(A, t, e) {

        this.eleId = null  !=  A ? A : elementId.INVALID, "number"  !=  typeof t  &&  "string"  !=  typeof t  ||  (this.id = t), this.type = e
    }
clone() {

    return (new gNodeKey).load(this.dump())
}
isValid() {

    var A;
    return !!(null   == =  (A = this.eleId)  ||  void 0   == =  A ? void 0 : A.isValid())
}
getElement(A) {

    return A.getElementById(this.eleId)
}
getGNode(A) {

    const t = this.getElement(A);
    if (t) return t.getGRep().getGNodeById(this.id, !0)
}
getFace(A, t) {

    do {

        const e = this.getElement(A);
        let elementId = t  ||  (null  ==  e ? void 0 : e.db.CALC_BodiesForToponame);
        if ((null  ==  elementId ? void 0 : elementId.length)  ||  (elementId = [], null  ==  e  ||  e.getGRep().traverse((A => {

            if (A.getType()   == =  gNODE_TYPE.GFace) {

                const t = A.geo.getParent();
                null  ==  elementId  ||  elementId.push(t)
            }
    }))), !elementId.length) break;
for (const A of [...new Set(elementId)])
if (A.getType()   == =  math.EN_GEO_ELEMENT_TYPE.EN_BREP_SHELL  ||  A.getType()   == =  math.EN_GEO_ELEMENT_TYPE.EN_BREP_BODY) {

    const t = A.getFaces().find((A => $t(A, !1)   == =  this.id));
    if (t) return {

        f: t
    }
}
} while (0);
const e = this.getGNode(A);
return (null  ==  e ? void 0 : e.isGFace()) ? {

    f: e.geo
} : (null  ==  e ? void 0 : e.isGEmptyNodeRef())  &&  e.getOriginGNode().isGFace() ? {

f: e.getOriginGNode().geo,
flagTester: e.getMatrix().clone()
} : void 0
}
getSurface(A) {

    const t = this.getFace(A);
    if (!t) return;
    return {

        surface: t.f.getSurface().clone(),
        reverse: !t.f.getSameDirWithSurface(),
        flagTester: t.flagTester
    }
}
getFinalPlane(A) {

    const t = this.getSurface(A);
    if (!(null  ==  t ? void 0 : t.surface.isPlane())) return;
    const {

        surface: e,
        reverse: elementId,
        flagTester: eN_EVENT_TYPE
    } = t;
return elementId  &&  e.reverse(), eN_EVENT_TYPE  &&  !eN_EVENT_TYPE.isIdentity()  &&  e.transform(eN_EVENT_TYPE), e
}
dump() {

    return {

        eleId: this.eleId.asInt(),
        gnodeId: this.id,
        type: this.type
    }
}
load(A) {

    return this.id = A.gnodeId, this.eleId = new elementId(A.eleId), this.type = A.type, this
}
}
class gPoint2d extends gGeoNode2d {

    constructor(A, t) {

        super(A, t)
    }
getType() {

    return gNODE_TYPE.GPoint2d
}
getBoundingBox() {

    return new math.Box3
}
intersected(A, t, e) {

    const elementId = this.plane.getPtAt(this.geo);
    if (A.sqDistanceTo(elementId) < 5 * t) return elementId
}
clone(A) {

    return new gPoint2d(this.plane, A ? this.geo.clone() : this.geo)._copy(this)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = H(this.getStyle())), this
}
_toRenderNodeImpl() {

    const A = new renderPoint;
    return A.point = this.plane.getPtAt(this.geo), A.style = H(this.getStyle()), A
}
}

function defaultTopoFind(A, t, e) {

    let elementId = t.slice(0);
    for (const t of e) {

        const e = new Set(A[t]);
        let eN_EVENT_TYPE = elementId.map((A => {

            var elementId;
            const eN_EVENT_TYPE = null   == =  (elementId = A.topoName)  ||  void 0   == =  elementId ? void 0 : elementId[t];
            if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.length)) return;
            const debugWarn = eN_EVENT_TYPE.filter((A => e.has(A))).length;
            return {

                candidate: A,
                ratio: debugWarn / eN_EVENT_TYPE.length
            }
    })).filter((A => null  ==  A ? void 0 : A.ratio)).sort(((A, t) => t.ratio - A.ratio));
if (!eN_EVENT_TYPE.length) return;
if (eN_EVENT_TYPE = eN_EVENT_TYPE.filter((A => math.MathUtil.isNearlyEqual(A.ratio, eN_EVENT_TYPE[0].ratio))), 1   == =  eN_EVENT_TYPE.length) return eN_EVENT_TYPE[0].candidate;
elementId = eN_EVENT_TYPE.map((A => A.candidate))
}
return elementId[0]
}

function makeDefaultTopoFindFunc(A) {

    return (t, e) => defaultTopoFind(t, e, A)
}

function Ce(A, t, e) {

    A.topoNameToGNodeIdMap.delete("");
    const {

        key: elementId,
        arrayFields: eN_EVENT_TYPE
    } = function(A) {

    const t = isTopoNameValid(A);
    debugWarn.assert(t, "拓扑命名不合法", "tiansk", "2021-08-05");
    const e = Object.keys(A).filter((e => {

        const elementId = ee(A[e]);
        return elementId  &&  delete t[e], elementId
    }));
if (!e.length) throw new Error("拓扑命名非法");
e.sort();
const elementId = e.map((t => {

    const e = A[t];
    ("" + e).includes("=")  &&  debugWarn.assert(!1, "拓扑命名不能存在“=”", "tiansk", "2021-08-05");
    let elementId = t + ".";
    return elementId  +=  "number"  ==  typeof e ? e.toFixed(0) : A[t], elementId
})).join("=");
return {

    key: elementId,
    arrayFields: Object.keys(t).length ? t : void 0
}
}(t), o = A.topoNameToGNodeIdMap.get(elementId);
if (null  ==  o ? void 0 : o.length) {

    if (!e) return debugWarn.assert(1   == =  o.length, "命名错误", "tiansk", "2021-08-06"), o[0].id;
    const A = e(t, o);
    if (A) return A.id
}
const eventManagerGeneric = JSON.stringify([...A.topoNameToGNodeIdMap]),
event = JSON.parse(eventManagerGeneric),
elementEvent = new Map(event);
let elementIdEvent;
if (A.topoNameToGNodeIdMap = elementEvent, A.topoNameToGNodeIdMap.size) {

    const t = [...A.topoNameToGNodeIdMap.values()].flat(100).map((A => A.id));
    elementIdEvent = Math.max(...t)
} else elementIdEvent = 0;
elementIdEvent++;
let selectionEvent = elementEvent.get(elementId);
return selectionEvent  ||  (selectionEvent = [], elementEvent.set(elementId, selectionEvent)), selectionEvent.push({

    id: elementIdEvent,
    topoName: eN_EVENT_TYPE
}), elementIdEvent
}

function askForGNodeId(A, t, e, elementId) {

    taggedGNodeIdToGeo(e, Ce(A, t, elementId)), taggedTopoNameToGeo(e, t)
}
class gCurve2d extends gGeoNode2d {

    constructor(A, t) {

        super(A, t)
    }
getType() {

    return gNODE_TYPE.GCurve2d
}
intersected(A, t, e) {

    const elementId = new math.Vector2,
    eN_EVENT_TYPE = this.plane.getUVAt(A);
    if (math.MathAlg.CalculateDistance.pointToCurve2d(eN_EVENT_TYPE, this.geo, elementId) < t) return this.plane.getPtAt(elementId)
}
clone() {

    return new gCurve2d(this.plane, this.geo.clone())._copy(this)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = O(this.getStyle())), this
}
_toRenderNodeImpl(A) {

    const t = this.geo.discrete(A),
    e = new renderEdge;
    return e.points = [t.map((A => this.plane.getPtAt(A)))], e.style = O(this.getStyle()), e
}
}
class gSurface extends gNode3d {

    constructor(A) {

        super(), this.geo = A
    }
getType() {

    return gNODE_TYPE.GSurface
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(A) {

    return !!this.geo.transform(A)
}
intersected(A, t, e) {

    const elementId = this.geo.clone();
    if (e) {

        const t = b(A, e),
        eN_EVENT_TYPE = math.MathAlg.CalculateIntersect.curveSurface(t, elementId);
        if (eN_EVENT_TYPE.length > 0) {

            const A = eN_EVENT_TYPE[0];
            try {

                if (elementId.containsPoint(A)  &&  t.containsProjectedPt(A)) return A
            } catch (A) {

            console.error(A), math.Log.e([elementId], "face 不合法")
        }
}
} else {

if (math.MathAlg.CalculateDistance.pointToSurface(A, elementId) < t) return A
}
}
clone(A) {

    return new gSurface(A ? this.geo.clone() : this.geo)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = getFaceStyle(this.getStyle())), this
}
_toRenderNodeImpl(A) {

    const t = new renderMesh;
    try {

        const e = this.geo.tessellate(!1, A),
        {

            vertices: elementId,
            faces: eN_EVENT_TYPE,
            normals: debugWarn,
            uvs: o
        } = e.mesh;
    t.setVerts(elementId.map((([A, t, e]) => ({

        renderEdge: A,
        flags: t,
        gCurve3d: e
    })))), eN_EVENT_TYPE  &&  t.setIndices(eN_EVENT_TYPE), debugWarn  &&  t.setNormals(debugWarn.map((([A, t, e]) => ({

    renderEdge: A,
    flags: t,
    gCurve3d: e
})))), o  &&  setUVToRenderMesh(this.doc, o, this.getStyle().face, t)
} catch (A) {

console.error(A), debugWarn.warn(!1, "invalid GSurface", "", "")
}
return t.style = getFaceStyle(this.getStyle()), t.userData = this.userData, t
}
}
class gBody extends gNode3d {

    get geo() {

        return this._geo
    }
get faceList() {

    return this._gfaceList
}
get edgeList() {

    return this._gedgeList
}
constructor(A, t, e = !0) {

    super(), this._gfaceList = [], this._gedgeList = [], this.resetBody(A, t, e)
}
resetBody(A, t, e) {

    if (this._geo = A, this._gfaceList.splice(0), this._gedgeList.splice(0), A.getFaces().forEach((A => {

        var e;
        const elementId = new gFace(A, this);
        elementId.id = null  ! ==   (e = null  ==  t ? void 0 : t.get(A.tag))  &&  void 0  ! ==   e ? e : elementId.globalID, this._gfaceList.push(elementId)
    })), e)
for (const e of A.getEdges()) {

    if (e.getSmooth()) continue;
    if (0   == =  e.getCurve().getLength()) continue;
    const A = new gEdge(e, this);
    A.id = (null  ==  t ? void 0 : t.get(e.tag))  ||  A.globalID, this._gedgeList.push(A)
}
}
transform(A) {

    return !!this._geo.transform(A)
}
getBodyChildren() {

    return this.faceList.concat(this.edgeList)
}
getType() {

    return gNODE_TYPE.GBody
}
getTraverseChildren() {

    return this._gedgeList.concat(this._gfaceList)
}
getBody() {

    return this._geo
}
clone(A) {

    return new gBody(A ? this._geo.clone() : this._geo)._copy(this)
}
intersected(A, t, e) {

    return this._toGGroup().intersected(A, t, e)
}
getBoundingBox() {

    return this._toGGroup().getBoundingBox()
}
_toGGroup() {

    const A = new gGroup3d;
    return A.addNodes(...this._gfaceList, ...this._gedgeList), A.parent = this, A
}
_toRenderNodeImpl(A) {

    return gGroup3d.prototype._toRenderNodeImpl.call(this._toGGroup(), A)
}
_copy(A) {

    super._copy(A);
    const t = A.getBodyChildren(),
    e = this.getBodyChildren();
    for (let A = 0; A < t.length; A++) e[A].copyFlagsAndStyle(t[A]);
    return this
}
}
class gMesh extends gNode3d {

    constructor(A, t, e, elementId) {

        super(), this._verts = A, this._indices = t, this._normals = e, this._uvs = elementId
    }
get vertices() {

    return this._verts
}
get indices() {

    return this._indices
}
get normals() {

    return this._normals
}
get uvs() {

    return this._uvs
}
getType() {

    return gNODE_TYPE.GMesh
}
transform(A) {

    if (this._verts)
    for (let t = 0; t < this._verts.length / 3; t++) {

        const e = new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]);
        e.transform(A), this._verts[3 * t] = e.renderEdge, this._verts[3 * t + 1] = e.flags, this._verts[3 * t + 2] = e.gCurve3d
    }
if (this._normals)
for (let t = 0; t < this._normals.length / 3; t++) {

    const e = new math.Vector3(this._normals[3 * t], this._normals[3 * t + 1], this._normals[3 * t + 2]);
    e.vecTransform(A), this._normals[3 * t] = e.renderEdge, this._normals[3 * t + 1] = e.flags, this._normals[3 * t + 2] = e.gCurve3d
}
return !0
}
clone() {

    const A = new gMesh(Float32Array.from(this._verts), Uint32Array.from(this._indices), Float32Array.from(this._normals), Float32Array.from(this._uvs));
    return A._copy(this), A
}
getBoundingBox() {

    const A = new math.Box3;
    for (let t = 0; t < this._verts.length / 3; t++) {

        const e = new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]);
        A.expandByPoint(e)
    }
return A
}
toIFlatMesh() {

    return {

        vertices: [...this._verts],
        faces: [...this._indices],
        normals: [...this._normals],
        uvs: [...this._uvs]
    }
}
intersected(A, t, e) {

    if (J(b(A, e), this.getBoundingBox(), t)) return T(A, e, this.toIFlatMesh())
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = getFaceStyle(this.getStyle())), this
}
_toRenderNodeImpl(A) {

    const t = new renderMesh;
    t.setVerts(this._verts), t.setIndices(this._indices), t.setNormals(this._normals);
    const e = this.getStyle();
    if (this.isContent) {

        const A = [];
        for (let t = 0; t < this._uvs.length; t  +=  2) A.push([this._uvs[t], this._uvs[t + 1]]);
        const elementId = e.face;
        elementId  &&  applyContentMaterialToUV(A, elementId.rotation, elementId.tileSizeX, elementId.tileSizeY, elementId.paveMethod, elementId.offsetX, elementId.offsetY), t.setUVs(A.map((([A, t]) => ({

            renderEdge: A,
            flags: t
        }))))
} else setUVToRenderMesh(this.doc, this._uvs, e.face, t, this.keepUV);
return t.style = e, t.userData = this.userData, t
}
}
class gText3d extends gNode3d {

    constructor(A, t) {

        super(), this.text = A, this.position = math.Vector3.O(), t  &&  (this.position = t)
    }
getType() {

    return gNODE_TYPE.GText3d
}
getBoundingBox() {

    return new math.Box3
}
transform(A) {

    return !!this.position.transform(A)
}
intersected(A, t, e) {
}
clone() {

    return new gText3d(this.text)._copy(this)
}
setStyle(A) {

    return super.setStyle(A), this._renderNode  &&  (this._renderNode.style = q(this.getStyle())), this
}
_toRenderNodeImpl() {

    const A = new renderText;
    return A.text = this.text, A.style = q(this.getStyle()), A.position = this.position.toXYZ(), A
}
_copy(A) {

    return super._copy(A), this.position = A.position.clone(), this
}
}
class cameraInfo {

    constructor() {

        this.top = 0, this.left = this.top, this.bottom = 1, this.right = this.bottom, this.near = .1, this.far = 2e3, this.fov = 60, this.orthogonal = !0, this.pixelToWorldScale = 1, this.position = new math.Vector3, this.forwardVector = new math.Vector3, this.matrixView = new math.Matrix4, this.matrixProjection = new math.Matrix4
    }
}
class iRender {

    get renderFeature() {

        return this._renderFeature
    }
set renderFeature(A) {

    this.renderFeature.geometry  ! ==   A.geometry  &&  (this._renderFeature = {

        geometry: A.geometry
    }, this._updateViewWithRenderFeature())
}
constructor() {

    this.id = 0, this._renderFeature = {

        geometry: "real"
    }, iRender._idTotal++, this.id = iRender._idTotal
}
clearSelection() {

    this.clearRenderArea(eN_RENDER_AREA.SELECTION)
}
clearHighlight() {

    this.clearRenderArea(eN_RENDER_AREA.ACTIVE)
}
updateElementTransformationDynamic(A, t) {
}
updateElementVisible(A, t) {
}
render() {
}
isSync() {

    return !0
}
set camera(A) {

    this._viewCamera = A
}
get camera() {

    return this._viewCamera
}
}
iRender._idTotal = 0;
class uniqueElementUtil {

    static getOrCreateUniqueElement(A, t) {

        const e = A.getAllElementsByCtor(t);
        return debugWarn.assert(e.length < 2, "该Element不是唯一的?", "tiansk", "2020-04-13"), 1   == =  e.length ? e[0] : A.create(t)
    }
static getUniqueElement(A, t) {

    const e = A.getAllElementsByCtor(t);
    return debugWarn.assert(e.length < 2, "该Element不是唯一的?", "tiansk", "2020-04-13"), e[0]
}
}
class uniqueElement extends element {

    get category() {

        return ut
    }
}
class workPlane {

    constructor(A, t) {

        this._name = "工作平面", this._gnodeElementID = elementId.INVALID, A instanceof math.Plane ? this._ctorByPlane(A) : function(A) {

            if (A  &&  "number"  ==  typeof A.id  &&  A.elementId instanceof elementId  &&  A.geo instanceof brep.Face) return A
        }(A) ? this._ctorByGFace(A, t) : this._ctorByPlane(math.Plane.XOY())
}
clone() {

    const A = new workPlane;
    return A._plane = this._plane, A._gnodeElementID = this._gnodeElementID, A
}
get plane() {

    return this._plane
}
set plane(A) {

    this._plane = A
}
get name() {

    return this._name
}
set name(A) {

    this._name = A
}
getGFaceElementId() {

    return this._gnodeElementID
}
dump() {

    return {

        plane: this._plane.dump(),
        gnodeElementID: this._gnodeElementID.asInt(),
        name: this._name
    }
}
load(A) {

    return this._plane = math.Plane.XOY().load(A.plane), this._gnodeElementID = new elementId(A.gnodeElementID), this._name = A.name, this
}
_ctorByPlane(A) {

    this._plane = A
}
_ctorByGFace(A, t) {

    debugWarn.warn(t, "doc为空", "zhouyang", "2020-04-29"), this._gnodeElementID = A.elementId;
    t.getElementById(A.elementId)  ||  debugWarn.warn(!1, `can not find associate element by element id [${
            A.elementId
        }]`, "", "");
const e = A.geo.getSurface();
e instanceof math.Plane ? this._plane = e.clone() : (debugWarn.warn(!1, "workingplane picking selectionEvent non-plane surface, use XOY plane instead", "", ""), this._plane = math.Plane.XOY())
}
}
const categoryModelLine = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.MODEL_LINE), this._defaultStyle = {

            line: {

                width: 2,
                color: 16711935
            }
    }
}
getRenderArea() {

    return eN_RENDER_AREA.OVERLAY
}
};
class baseCalculator {

    constructor(A) {

        this._config = A
    }
init(A) {

    this._db = A
}
clone() {

    return new this.constructor(this._config)
}
}
var eN_SIMPLE_CALC_OPERATION;
! function(A) {

    A[A.EN_ASSIGN = 0] = "EN_ASSIGN", A[A.EN_ADD = 1] = "EN_ADD", A[A.EN_SUB = 2] = "EN_SUB", A[A.EN_MULTI = 3] = "EN_MULTI", A[A.EN_DIV = 4] = "EN_DIV"
}(eN_SIMPLE_CALC_OPERATION  ||  (eN_SIMPLE_CALC_OPERATION = {
}));
class simpleCalculator extends baseCalculator {

    constructor(A) {

        super(A)
    }
getOutputProperty() {

    return this._config.outPropertyName
}
getInputPropertyIds() {

    const A = [this._db.genPropertyId(this._config.inputPropertyName1)];
    return this._config.inputPropertyName2  &&  A.push(this._db.genPropertyId(this._config.inputPropertyName2)), A
}
execute() {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const {

    outPropertyName: A,
    inputPropertyName1: t,
    inputPropertyName2: e
} = this._config;
if (debugWarn.assert(t, "操作符1不能为空", "tiansk", "2020-04-13"), this._config.operation   == =  eN_SIMPLE_CALC_OPERATION.EN_ASSIGN) return debugWarn.assert(!e, "赋值操作不需要操作符2", "tiansk", "2020-04-13"), this._db[this._config.outPropertyName] = this._db[this._config.inputPropertyName1], !0;
switch (debugWarn.assert(e, "操作符2不能为空", "tiansk", "2020-04-13"), this._config.operation) {

    case eN_SIMPLE_CALC_OPERATION.EN_ADD:
    return this._db[A] = this._db[t] + this._db[e], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_SUB:
    return this._db[A] = this._db[t] - this._db[e], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_MULTI:
    return this._db[A] = this._db[t] * this._db[e], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_DIV:
    return this._db[A] = this._db[t] / this._db[e], !0
}
throw new Error("not support this operation")
}))
}
}
class tmpElementPainter {

    constructor(A) {

        this._tmpGRepRemoved = !1, this._doc = A, this._tmpElementId = A.create(tmpElement).init().id
    }
get tmpElement() {

    const A = this._doc.getElementById(this._tmpElementId);
    return debugWarn.assert(A, "ele为空", "zhouyang", ""), A
}
drawTmpCurve(A, t) {

    const e = new $A,
    elementId = e.addCurve3d(A);
    void 0  ! ==   t  &&  elementId.setStyle({

        line: {

            color: t
        }
}), this.drawTmpGRep(e)
}
drawTmpLine(A, t, e) {

    if (A.equals(t)) return;
    const elementId = new $A,
    eN_EVENT_TYPE = elementId.addCurve3d(new math.Line3d(A, t));
    void 0  ! ==   e  &&  eN_EVENT_TYPE.setStyle({

        line: {

            color: e
        }
}), this.drawTmpGRep(elementId)
}
drawTmpRect(A, t, e) {

    const elementId = Math.min(A.renderEdge, t.renderEdge);
    let eN_EVENT_TYPE = Math.min(A.flags, t.flags);
    const debugWarn = Math.max(A.renderEdge, t.renderEdge);
    let o = Math.max(A.flags, t.flags);
    A.flags > t.flags ? (eN_EVENT_TYPE = t.flags, o = A.flags) : (eN_EVENT_TYPE = A.flags, o = t.flags);
    const eventManagerGeneric = [new math.Vector2(elementId, eN_EVENT_TYPE), new math.Vector2(debugWarn, eN_EVENT_TYPE), new math.Vector2(debugWarn, o), new math.Vector2(elementId, o)],
    event = new $A,
    {

        length: elementEvent
    } = eventManagerGeneric;
for (let A = 0; A < elementEvent; A++) {

    const t = new gCurve3d(new math.Line3d(eventManagerGeneric[A].toXYZ(), eventManagerGeneric[(A + 1) % elementEvent].toXYZ()));
    event.addNode(t)
}
this.drawTmpGRep(event, e)
}
drawTmpTriangle(A, t, e) {

    const elementId = new $A;
    elementId.addCurve3d(new math.Line3d(A, t)), elementId.addCurve3d(new math.Line3d(A, e)), elementId.addCurve3d(new math.Line3d(e, t)), this.drawTmpGRep(elementId)
}
drawTmpGRep(A, t = 8947848, e = !1) {

    A.enableRenderFeature = e, A.canGpuPick = !1, A.elementId = this._tmpElementId, A.setStyle({

        line: {

            color: t,
            width: 1
        }
}), this.tmpElement.setGRep(A), this._tmpGRepRemoved = !1
}
clearTmp() {

    this._tmpGRepRemoved  ||  this._doc.getElementById(this._tmpElementId)  &&  (this.drawTmpGRep($A.empty), this._tmpGRepRemoved = !0, highLight.getInstance().getSelectedGNodes().length  &&  highLight.getInstance().clear(), this._doc.updateView())
}
destroy() {

    this.clearTmp(), this._doc.deleteElementsById(this._tmpElementId), delete this._tmpElement
}
}

function keyOf(A) {

    return A
}
class documentManager {

    constructor() {

        this._uuidToDocuments = new Map, this._shouleSendEvent = !1
    }
static getInstance() {

    return documentManager._instance  ||  (documentManager._instance = new documentManager, documentManager._instance._shouleSendEvent = !0), documentManager._instance
}
getDocumentByUUID(A) {

    const t = this._uuidToDocuments.get(A);
    if (t) return t
}
getDocumentCount() {

    return this._uuidToDocuments.size
}
openDocument(A) {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

debugWarn.assert(void 0  ! ==   A.documentName  &&  void 0  ! ==   A.docUUID, "不存在此runtimeId的document!", "zhouyang", "2020-04-20");
const t = this.createMainDocument(A.documentName, A.docUUID),
e = new docSaver(t);
if (yield e.load(A)) return this._shouleSendEvent  &&  eventManager.dispatchEvent(new messageEvent(eN_EVENT_TYPE.DOCUMENT_OPENED, t)), t
}))
}
createMainDocument(A, t) {

    const e = new tDocument(A, eN_DOCUMENT_TYPE.PROJECT_DOC, t);
    return debugWarn.assert(!this._uuidToDocuments.get(e.getUUID()), "uuid重复", "tiansk", "2020-09-15"), this._uuidToDocuments.set(e.getUUID(), e), this._shouleSendEvent  &&  eventManager.dispatchEvent(new Q(eN_EVENT_TYPE.DOCUMENT_OPENED, e)), e
}
closeDocument(A) {

    const t = this._uuidToDocuments.get(A);
    t  &&  t.elementMgr.clear();
    return this._uuidToDocuments.delete(A)  &&  this._shouleSendEvent  &&  eventManager.dispatchEvent(new Q(eN_EVENT_TYPE.DOCUMENT_CLOSED)), !0
}
}
class resourceCache {

    constructor() {

        this._elementId2Key = new Map
    }
deleteCacheByElementId(A) {

    const t = this._elementId2Key.get(A);
    t  &&  (this._elementId2Key.delete(A), Array.from(this._elementId2Key.values()).includes(t)  ||  t  &&  this._deleteCache(t))
}
get(A, t) {

    const e = this._getCacheKey(A, t);
    if (e) return this._doGet(e, t)
}
set(A, t, e) {

    const elementId = this._getCacheKey(A, e);
    elementId  &&  this._doSet(elementId, t, e)
}
_doSet(A, t, e) {

    e  &&  e.elementId  &&  this._elementId2Key.set(e.elementId, A)
}
_doGet(A, t) {

    t  &&  t.elementId  &&  !this._elementId2Key.has(t.elementId)  &&  this._elementId2Key.set(t.elementId, A)
}
_getCacheKey(A, t = {
}) {

if (!t.skipCache) return t.cacheKey ? t.cacheKey : this._doGenerateCacheKey(A)
}
_doGenerateCacheKey(A) {

    return A
}
}
class loader {

    constructor(A) {

        this._cache = A
    }
load(A, t) {

    const e = this.getFromCache(A, t);
    if (e) return e;
    const elementId = this.doLoad(A, t).then((A => A));
    return this._cache.set(A, elementId, t), elementId
}
getFromCache(A, t) {

    return this._cache.get(A, t)
}
clearCache() {

    this._cache.clear()
}
}
class catalog {

    static get mtop() {

        return this._mtop  ||  (debugWarn.assert(this._registerMtopFunc, "请注册mtop", "tiansk", "2002-10-12"), this._mtop = this._registerMtopFunc()), this._mtop
    }
static getProductById(A) {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

if (this._getProductById) return this._getProductById(A);
const t = {

    tenant: this.config.tenant,
    lang: this.config.language,
    branch: this.config.region,
    id: A,
    disablecache: !1,
    timestamp: 0
};
return this.mtop.Catalog.getProductById({

    data: t
}).then((A => {

const t = A.data;
return t  &&  t.result  &&  t.result.item  &&  t.code  &&  "SUCCESS"   == =  t.code ? t.result.item : Promise.reject(t)
})).catch((A => Promise.reject(A)))
}))
}
static setMtopRegisterFunc(A) {

    this._registerMtopFunc = A
}
static regiterGetProductById(A) {

    this._getProductById = A
}
}

function Ge(A) {

    return !!A.attributes.find((A => {

        var t, e;
        return "ContentType"   == =  A.name  &&  (null   == =  (e = null   == =  (t = A.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  e ? void 0 : e.includes("/paint"))
    }))
}

function _e(A) {

    return !!A.attributes.find((A => {

        var t, e;
        return "ContentType"   == =  A.name  &&  (null   == =  (e = null   == =  (t = A.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  e ? void 0 : e.includes("material/wallwrap"))
    }))
}

function Ye(A) {

    var t;
    const e = null   == =  (t = A.attributes.find((A => "attr-is-transparent"   == =  A.id)))  ||  void 0   == =  t ? void 0 : t.values[0];
    return !!e  &&  "true"   == =  e.value
}
catalog.config = {

    server: "https://pre-api.shejijia.com/fpmw",
    tenant: "ezhome",
    language: "zh_CN",
    region: ""
};
class productMeta {

    constructor() {

        this.jsonData = new jsonData
    }
static create(A) {

    const t = new productMeta;
    return t.jsonData.load(productMeta.getMetaProps(A)), t
}
static getMetaProps(A) {

    var t;
    const e = A => A  &&  A.thumbnail ? A.thumbnail : A.model ? A.model  &&  A.model.textureUrl  &&  !A.model.textureUrl.includes("data:image") ? A.model.textureUrl.indexOf("?") > 0 ? A.model.textureUrl + "&type=icon" : A.model.textureUrl + "?type=icon" : A.model.textureUrl : "",
    elementId = (A => {

        let t = Pe.Unknown;
        switch (A.productType) {

            case "Wallpapers":
            case "FloorTiles":
            t = Pe.Material;
            break;
            case "3D":
            t = Pe.Model;
            break;
            default:
            Ge(A) ? t = Pe.Material : A.productType  &&  (t = A.productType)
        }
    return t
})(A);
return {

    id: A.id,
    name: A.name  ||  "",
    unit: A.unit  ||  "cm",
    productType: elementId,
    imageResized: A.imagesResize  &&  A.imagesResize[0] ? A.imagesResize[0] : e(A),
    image: A.images  &&  A.images[0] ? A.images[0] : e(A),
    vendor: A.vendor  ||  "",
    boundingBox: A.boundingBox,
    categoryId: (null   == =  (t = A.categories)  ||  void 0   == =  t ? void 0 : t.length) ? A.categories[0] : ""
}
}
setJsonData(A, t) {

    const e = this.jsonData.clone();
    e.set(A, t), this.jsonData = e
}
deleteJsonData(A) {

    const t = this.jsonData.clone();
    t.delete(A), this.jsonData = t
}
getJsonData(A) {

    return this.jsonData.get(A)
}
clone() {

    const A = new productMeta;
    return A.jsonData = this.jsonData.clone(), A
}
}
class unit {

    static ConvertToMeter(A, t) {

        return Number(t) * unit.ConvertToMeterFactor[A.toLowerCase()]
    }
static ConvertToMilliMeter(A, t) {

    return Number(t) * unit.ConvertToMeterFactor[A.toLowerCase()] * 1e3
}
}
unit.ConvertToMeterFactor = {

    feet: .3048,
    ft: .3048,
    inches: .0254,
    in: .0254,
    cm: .01,
    dm: .1,
    flagTester: 1,
    km: 1e3,
    mm: .001,
    meters: 1,
    centimeters: .01,
    kilometers: 1e3,
    millimeters: .001
};
class ke {

    static updateMeta(A, t) {

        const e = t.boundingBox ? t.boundingBox : {

            xLen: 100,
            yLen: 100,
            zLen: 100
        },
    elementId = t.model ? t.model : {

        modelUrl: "",
        textureUrl: ""
    },
eN_EVENT_TYPE = {

    XLength: unit.ConvertToMeter(A.getJsonData("unit"), e.xLen),
    YLength: unit.ConvertToMeter(A.getJsonData("unit"), e.yLen),
    ZLength: unit.ConvertToMeter(A.getJsonData("unit"), e.zLen),
    modelTexture: elementId.textureUrl,
    model3d: elementId.modelBinaryUrl  ||  elementId.modelNormalizedUrl  ||  elementId.modelUrl
};
return A.jsonData.load(Object.assign(Object.assign({
}, A.jsonData.json), eN_EVENT_TYPE)), A
}
}
class ve {

    static updateMeta(A, t) {

        var e;
        let elementId = 100,
        eN_EVENT_TYPE = 100;
        if (t.tileSize) {

            const A = t.tileSize;
            if (A.includes(", ")) {

                const t = A.split(", "),
                e = Number(t[0]),
                debugWarn = Number(t[1]);
                e > 0  &&  debugWarn > 0  &&  (elementId = e, eN_EVENT_TYPE = debugWarn)
            } else {

            const t = Number(A);
            t > 0  &&  (elementId = t, eN_EVENT_TYPE = t)
        }
}
const debugWarn = Ge(t),
o = function(A) {

    var t;
    const e = null   == =  (t = A.attributes.find((A => "AssetType"   == =  A.name)))  ||  void 0   == =  t ? void 0 : t.free[0];
    if (!e) return;
    const elementId = Number.parseInt(e, 10);
    return Number.isNaN(elementId) ? void 0 : elementId
}(t);
let eventManagerGeneric = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
t.attributes.find((A => "AssetType"   == =  A.name))  &&  debugWarn  &&  void 0  ! ==   o  &&  (eventManagerGeneric = "");
const event = {

    tileSize: {

        renderEdge: unit.ConvertToMilliMeter(A.getJsonData("unit"), elementId),
        flags: unit.ConvertToMilliMeter(A.getJsonData("unit"), eN_EVENT_TYPE)
    },
textureUrl: eventManagerGeneric,
color: o,
colorName: debugWarn ? null   == =  (e = t.color)  ||  void 0   == =  e ? void 0 : e.displayName : "",
normalTextureUrl: "",
normalTileSizeX: 0,
normalTileSizeY: 0,
paveMethod: _e(t) ? "stretch" : "repeat",
isTransparent: Ye(t)
};
return t.model  &&  t.model.normalTextureUrl  &&  (event.normalTextureUrl = t.model.normalTextureUrl, event.normalTileSizeX = event.tileSize.renderEdge, event.normalTileSizeY = event.tileSize.flags), A.jsonData.load(Object.assign(Object.assign({
}, A.jsonData.json), event)), A
}
}
class xe {

    static updateMeta(A, t) {

        let e = "";
        t.profile  &&  (e = t.profile);
        const elementId = {

            profileSize: t.profileSize,
            proprofileSvg: e
        };
    return A.jsonData.load(Object.assign(Object.assign({
    }, A.jsonData.json), elementId)), A
}
}
const Pe = {

    Unknown: "unknown",
    Model: "3D",
    Material: "Wallpapers",
    ProfileSvg: "Profile"
};
class Le {

    static build(A) {

        debugWarn.assert(A, "failed to build product meta: missing data", "luting", "2020-05-11");
        const t = productMeta.create(A);
        switch ((Ge(A)  ||  "ParamPaintTemplate"   == =  t.getJsonData("productType"))  &&  t.setJsonData("productType", Pe.Material), t.getJsonData("productType")) {

            case Pe.Model:
            return ke.updateMeta(t, A);
            case Pe.Material:
            return ve.updateMeta(t, A);
            case Pe.ProfileSvg:
            return xe.updateMeta(t, A)
        }
    return A
}
}
class cataLogManager {

    constructor() {

        this._buildingPromiseBySeekId = new Map
    }
static getInstance() {

    return cataLogManager._instance  ||  (cataLogManager._instance = new cataLogManager), cataLogManager._instance
}
getProductBySeekId(A, t) {

    return function(A, t, e, elementId) {

        function eN_EVENT_TYPE(A) {

            return A instanceof e ? A : new e((function(t) {

                t(A)
            }))
    }
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

debugWarn.assert(A, "invalid seekId", "luting", "2020-05-11");
const e = t ? void 0 : this._buildingPromiseBySeekId.get(A);
if (e) return e;
let elementId = !1;
const eN_EVENT_TYPE = yield catalog.getProductById(A).catch((A => {

    elementId = !0
}));
if (elementId) return;
const o = Le.build(eN_EVENT_TYPE.item  ||  eN_EVENT_TYPE);
return this._buildingPromiseBySeekId.set(A, o), o
}))
}
getProductBySeekIdFromCache(A) {

    return debugWarn.assert(A, "invalid seekId", "luting", "2020-05-11"), this._buildingPromiseBySeekId.get(A)
}
deleteCacheBySeekId(A) {

    return this._buildingPromiseBySeekId.delete(A)
}
}
const globalURLTranformer = new class {

    transform(A) {

        var t;
        return (null   == =  (t = this._transformFunc)  ||  void 0   == =  t ? void 0 : t.call(this, A))  ||  A
    }
setTransformFunc(A) {

    this._transformFunc = A
}
};
class gBodyUtil {

    static drawBoxGCurves(A, t, e = {

        line: {

            dotted: !0,
            dashSize: 6,
            gapSize: 6
        }
}, elementId = 1) {

const eN_EVENT_TYPE = t.clone();
if (!eN_EVENT_TYPE.isValid()) return;
if (!math.MathUtil.isNearlyEqual(1, elementId)) {

    const A = eN_EVENT_TYPE.getSize().multiply(elementId);
    eN_EVENT_TYPE.setFromCenterAndSize(eN_EVENT_TYPE.getCenter(), A)
}
const debugWarn = eN_EVENT_TYPE.getSize(),
o = new math.Vector3(eN_EVENT_TYPE.min.renderEdge, eN_EVENT_TYPE.min.flags, eN_EVENT_TYPE.min.gCurve3d),
eventManagerGeneric = new math.Vector3(o.renderEdge + debugWarn.renderEdge, o.flags, o.gCurve3d),
event = new math.Vector3(o.renderEdge + debugWarn.renderEdge, o.flags + debugWarn.flags, o.gCurve3d),
elementEvent = new math.Vector3(o.renderEdge, o.flags + debugWarn.flags, o.gCurve3d),
elementIdEvent = new math.Vector3(o.renderEdge, o.flags, o.gCurve3d + debugWarn.gCurve3d),
selectionEvent = new math.Vector3(o.renderEdge + debugWarn.renderEdge, o.flags, o.gCurve3d + debugWarn.gCurve3d),
snappeddEvent = new math.Vector3(o.renderEdge + debugWarn.renderEdge, o.flags + debugWarn.flags, o.gCurve3d + debugWarn.gCurve3d),
messageEvent = new math.Vector3(o.renderEdge, o.flags + debugWarn.flags, o.gCurve3d + debugWarn.gCurve3d),
Q = [];
[
    [o, eventManagerGeneric],
    [eventManagerGeneric, event],
    [event, elementEvent],
    [elementEvent, o],
    [elementIdEvent, selectionEvent],
    [selectionEvent, snappeddEvent],
    [snappeddEvent, messageEvent],
    [messageEvent, elementIdEvent],
    [event, snappeddEvent],
    [selectionEvent, eventManagerGeneric],
    [elementEvent, messageEvent],
    [elementIdEvent, o]
].forEach((([A, t]) => {

A.equals(t, .01)  ||  Q.push(new math.Line3d(A, t))
})), Q.forEach((t => {

const elementId = A.addCurve3d(t);
elementId.canGpuPick = !1, e ? elementId.setStyle(e) : elementId.setStyle({

    line: {

        dotted: !0,
        dashSize: 6,
        gapSize: 6
    }
})
}))
}
}
class categoryForm extends category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 2,
                color: 0
            },
        face: {

            color: 16777215
        }
}
}
}
const categoryForm = new categoryForm;
var qe = e("Xjow"),
He = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};
class pmMetaMgr {

    static buildProductMetaById(A, t) {

        return He(this, void 0, void 0, (function*() {

            const e = yield qe.Manager.instance().getProductBySeekId(A);
            if (e  &&  !(null  ==  t ? void 0 : t.dontLoadContent)) return yield this._asyncLoadContentMesh(e), e
        }))
}
static getProductsBySeekIds(A, t) {

    return He(this, void 0, void 0, (function*() {

        yield qe.Manager.instance().getProductsBySeekIds(A, null  ==  t ? void 0 : t.acceptPartial, void 0, t), (null  ==  t ? void 0 : t.dontLoadContent)  ||  (yield Promise.all(A.map((A => {

            const t = qe.MetaManager.instance().getBuildingProductMeta(A);
            if (t) return this._asyncLoadContentMesh(t)
        }))))
}))
}
static _parse(A) {

    if (!A) return [];
    const t = new DataView(A);
    let e = 0;
    const elementId = t.getUint32(e, !0);
    e  +=  4;
    const eN_EVENT_TYPE = [];
    for (let debugWarn = 0; debugWarn < elementId; ++debugWarn) {

        const elementId = t.getUint32(e, !0);
        e  +=  4;
        const debugWarn = new Uint8Array(A, e, elementId),
        o = String.fromCharCode.apply(null, Array.from(debugWarn));
        e  +=  elementId, e  +=  4 - elementId % 4;
        const eventManagerGeneric = t.getUint32(e, !0);
        e  +=  4;
        const event = t.getUint16(e, !0);
        e  +=  2;
        const elementEvent = t.getUint16(e, !0);
        e  +=  2;
        const elementIdEvent = {
        };
    elementIdEvent.vertices = new Float32Array(A, e, 3 * eventManagerGeneric), e  +=  3 * eventManagerGeneric * 4, event  &&  (elementIdEvent.normals = new Float32Array(A, e, 3 * eventManagerGeneric), e  +=  3 * eventManagerGeneric * 4), elementEvent  &&  (elementIdEvent.uvs = new Float32Array(A, e, 2 * eventManagerGeneric), e  +=  2 * eventManagerGeneric * 4);
    const selectionEvent = elementIdEvent.vertices.length / 3;
    elementIdEvent.indices = new Uint32Array(selectionEvent);
    for (let A = 0; A < selectionEvent; A++) elementIdEvent.indices[A] = A;
    elementIdEvent.name = o, eN_EVENT_TYPE.push(elementIdEvent)
}
return eN_EVENT_TYPE
}
static _getTransformMatrix(A) {

    const t = this._getMeshsBounding(A),
    e = t.getSize();
    let elementId = 1,
    eN_EVENT_TYPE = 1,
    debugWarn = 1;
    this._nearlyEquals(e.flags, 0)  ||  (debugWarn = 1 / e.flags), this._nearlyEquals(e.renderEdge, 0)  ||  (elementId = 1 / e.renderEdge), this._nearlyEquals(e.gCurve3d, 0)  ||  (eN_EVENT_TYPE = 1 / e.gCurve3d);
    const o = t.getCenter().multiply(-1),
    eventManagerGeneric = math.Matrix4.makeTranslate(o),
    event = math.Matrix4.makeRotateX(Math.PI / 2),
    elementEvent = math.Matrix4.makeScale(new math.Vector3, new math.Vector3(elementId, eN_EVENT_TYPE, debugWarn)),
    elementIdEvent = math.Matrix4.makeTranslate({

        renderEdge: .5,
        flags: -.5,
        gCurve3d: .5
    });
return eventManagerGeneric.preMultiply(event).preMultiply(elementEvent).preMultiply(elementIdEvent)
}
static _getMeshsBounding(A) {

    const t = new math.Box3,
    e = math.Vector3.tmp();
    for (const elementId of A) {

        const A = elementId.vertices,
        eN_EVENT_TYPE = new math.Box3;
        for (let t = 0; t < A.length; t  +=  3) e.renderEdge = A[t], e.flags = A[t + 1], e.gCurve3d = A[t + 2], eN_EVENT_TYPE.expandByPoint(e);
        t.expandByPoint(eN_EVENT_TYPE.max), t.expandByPoint(eN_EVENT_TYPE.min)
    }
return t
}
static _nearlyEquals(A, t, e = 1e-6) {

    return Math.abs(A - t)  <=  e
}
static _applyMatrix(A, t, e = !1) {

    for (let elementId = 0; elementId < A.length; elementId  +=  3) {

        const eN_EVENT_TYPE = math.Vector3.tmp(A[elementId], A[elementId + 1], A[elementId + 2]);
        e ? eN_EVENT_TYPE.vecTransform(t) : eN_EVENT_TYPE.transform(t), A[elementId] = eN_EVENT_TYPE.renderEdge, A[elementId + 1] = eN_EVENT_TYPE.flags, A[elementId + 2] = eN_EVENT_TYPE.gCurve3d
    }
}
static _asyncLoadContentMesh(A) {

    return He(this, void 0, void 0, (function*() {

        const t = A.model3d;
        if (!t) return;
        yield this._cacheContentMesh(A, t, "_cachedObjData");
        const e = t.lastIndexOf("/");
        if (e < 0) return;
        const elementId = t.substring(0, e) + "/bobj2uv" + t.substring(e);
        yield this._cacheContentMesh(A, elementId, "_cachedObjData2")
    }))
}
static _cacheContentMesh(A, t, e) {

    return He(this, void 0, void 0, (function*() {

        if (!t) return;
        const elementId = yield axios()({

            method: "get",
            url: t,
            responseType: "arraybuffer"
        }).catch((A => console.error(A)));
    if (!elementId) return;
    const eN_EVENT_TYPE = this._parse(null  ==  elementId ? void 0 : elementId.data);
    {

        const A = this._getTransformMatrix(eN_EVENT_TYPE);
        for (const t of eN_EVENT_TYPE) this._applyMatrix(t.vertices, A), this._applyMatrix(t.normals, A, !0)
    }
const debugWarn = {
};
debugWarn[e] = eN_EVENT_TYPE, A.defineExtendedFields(debugWarn)
}))
}
}
var eN_TRANSFORM_TYPE, ze = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};

function getPmFileFromMeta(A) {

    var t, e, elementId, eN_EVENT_TYPE;
    if (null   == =  (t = null  ==  A ? void 0 : A.userFreeData)  ||  void 0   == =  t ? void 0 : t.docUUID) return A.userFreeData;
    if (null   == =  (eN_EVENT_TYPE = null   == =  (elementId = null   == =  (e = A.userFreeData)  ||  void 0   == =  e ? void 0 : e.doc)  ||  void 0   == =  elementId ? void 0 : elementId.includes)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.call(elementId, "docUUID")) return fileUtil.parse(A.userFreeData.doc);
    const debugWarn = A.attributes.find((A => "f2a3114e-400f-4fec-89d7-719e6a228da7"   == =  A.id));
    return debugWarn ? fileUtil.parse(debugWarn.free[0]) : void 0
}

function getOssURLFile(A) {

    return ze(this, void 0, void 0, (function*() {

        const t = yield axios()({

            method: "get",
            url: A
        }).catch((A => console.error(A)));
    if (t) return t.data
}))
}

function getPmFileBySeekIdAsync(A) {

    return ze(this, void 0, void 0, (function*() {

        let t = !1;
        const e = yield qe.MetaManager.instance().buildProductMetaById(A).catch((A => {

            t = !0
        }));
    if (t  ||  !e) return;
    return getPmFileFromMeta(e)
}))
}

function $e(A) {

    const t = qe.MetaManager.instance().getBuildingProductMeta(A);
    if (!t) return;
    return getPmFileFromMeta(t)
}! function(A) {

A.TRANSLATE_X = "translateX", A.TRANSLATE_Y = "translateY", A.TRANSLATE_Z = "translateZ", A.ROTATE_X = "rotateX", A.ROTATE_Y = "rotateY", A.ROTATE_Z = "rotateZ"
}(eN_TRANSFORM_TYPE  ||  (eN_TRANSFORM_TYPE = {
}));
class dBTransformableElement extends dBElement {

    constructor() {

        super(...arguments), this.CALC_originalGRep = $A.empty, this.translateX = 0, this.translateY = 0, this.translateZ = 0, this.rotateX = 0, this.rotateY = 0, this.rotateZ = 0, this.materialId = "", this.textureRotation = 0, this.paveMethod = eNUM_PAVE_METHOD.REPEAT, this.textureTileSizeX = 0, this.textureTileSizeY = 0, this.textureOffsetX = 0, this.textureOffsetY = 0, this.INVISIBLE_condition = !1
    }
}
class dBContent extends dBTransformableElement {

    constructor() {

        super(...arguments), this.seekId = "", this.xSize = 1, this.ySize = 1, this.zSize = 1, this.compMaterialMap = new Map([
            ["", ""]
        ]), this.compMaterialAngleMap = new Map([
        ["", 0]
    ]), this.compMaterialTypeMap = new Map([
    ["", 0]
]), this.CALC_AllName = []
}
}
let transformableElement = class extends element {

    getPaveMethod() {

        return this._db.paveMethod
    }
getOriginalGRep() {

    return this._db.CALC_originalGRep
}
markGRepDirty() {

    this._db.CALC_originalGRep = new $A
}
getTransformParam(A) {

    const t = this.db[A];
    return debugWarn.assert(void 0  ! ==   t, "未支持的类型", "zhouyang", "2020-05-19"), t
}
getPosition() {

    return new math.Vector3(this._db.translateX, this._db.translateY, this._db.translateZ)
}
getRotation() {

    return new math.Vector3(this._db.rotateX, this._db.rotateY, this._db.rotateZ)
}
setTransformParam(A, t) {

    this.getTransformParam(A), this.db[A] = t
}
getTransformMatrix() {

    return math.Matrix4.makeRotateX(math.MathUtil.degreeToRadius(this._db.rotateX)).applyRotate(new math.Vector3, math.Vector3.eN_RNODE_TYPE(), math.MathUtil.degreeToRadius(this._db.rotateY)).applyRotate(new math.Vector3, math.Vector3.intToCssColor(), math.MathUtil.degreeToRadius(this._db.rotateZ)).applyTranslate({

        renderEdge: this._db.translateX,
        flags: this._db.translateY,
        gCurve3d: this._db.translateZ
    })
}
translate(A) {

    return this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X, A.renderEdge + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X)), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y, A.flags + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y)), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z, A.gCurve3d + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z)), !0
}
get invisiableCondition() {

    return this._db.INVISIBLE_condition
}
};
transformableElement = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("TransformableElement", dBTransformableElement)], transformableElement);
let content = class extends transformableElement {

    init(A, t) {

        return this._db.seekId = A, this._db.xSize = t.renderEdge, this._db.ySize = t.flags, this._db.zSize = t.gCurve3d, this
    }
canBeMoved() {

    return !0
}
getDependentSeekIds() {

    return [this._db.seekId, ...this._db.compMaterialMap.values()]
}
isToponameValid() {

    return !0
}
get category() {

    return categoryForm
}
clone() {

    return super.clone()
}
getGNodesWhenSelected() {

    const A = new math.Vector3(this._db.xSize, 0, this._db.zSize),
    t = new math.Vector3(0, -this._db.ySize, 0),
    e = new math.Box3([t, A]).getCornerPts().map((A => A.transform(this.getTransformMatrix()))),
    elementId = [];
    for (let A = 0; A < 4; A++) elementId.push(new math.Line3d(e[A], e[(A + 1) % 4])), elementId.push(new math.Line3d(e[A + 4], e[(A + 1) % 4 + 4])), elementId.push(new math.Line3d(e[A], e[A + 4]));
    return [new gCurves(elementId)]
}
getXYZSize() {

    return new math.Vector3(this._db.xSize, this._db.ySize, this._db.zSize)
}
setXYZSize(A, t, e) {

    A  &&  (this._db.xSize = A), t  &&  (this._db.ySize = t), e  &&  (this._db.zSize = e)
}
getxSize() {

    return this._db.xSize
}
getySize() {

    return this._db.ySize
}
getzSize() {

    return this._db.zSize
}
getSeekId() {

    return this._db.seekId
}
getCompMaterialMap() {

    return this._db.compMaterialMap
}
setCompMaterialMap(A) {

    this._db.compMaterialMap = A
}
getCompMaterialAngleMap() {

    return this._db.compMaterialAngleMap
}
getCompMaterialTypeMap() {

    return this._db.compMaterialTypeMap
}
};
content = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("Content", dBContent)], content);
const Ig = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.INSTANCE), this.defaultStyle = {

            line: {

                width: 2,
                color: 0
            },
        face: {

            color: 16711935,
            texture: ""
        }
}
}
},
globalModelConfig = {

    instanceReplace: !1
};
class transformedGRepCalculator extends baseCalculator {

    getOutputProperty() {

        return "CALC_GRep"
    }
getInputPropertyIds() {

    return [this._db.genPropertyId("translateX"), this._db.genPropertyId("translateY"), this._db.genPropertyId("translateZ"), this._db.genPropertyId("rotateX"), this._db.genPropertyId("rotateY"), this._db.genPropertyId("rotateZ"), this._db.genPropertyId("materialId"), this._db.genPropertyId("textureRotation"), this._db.genPropertyId("textureTileSizeX"), this._db.genPropertyId("textureTileSizeY"), this._db.genPropertyId("textureOffsetX"), this._db.genPropertyId("textureOffsetY"), this._db.genPropertyId("CALC_originalGRep")]
}
execute() {

    const A = this._db.getDoc().getElementById(this._db.id),
    t = A.getTransformMatrix(),
    e = this._getStyle();
    {

        const elementId = new $A,
        eN_EVENT_TYPE = gRepRef.create(A.getOriginalGRep(), A.id, {

            matrix: t,
            overriddenStyle: e
        });
    elementId.addNode(eN_EVENT_TYPE), this._db.CALC_GRep = elementId
}
if (globalModelConfig.instanceReplace  &&  A.category   == =  Ig) {

    const elementId = new $A,
    eN_EVENT_TYPE = gRepRef.create(A.db.CALC_OriginReplacedGRep, A.id, {

        matrix: t,
        overriddenStyle: e
    });
elementId.addNode(eN_EVENT_TYPE), this._db.CALC_ReplacedGRep = elementId
}
return !0
}
_getStyle() {

    if (!this._db.materialId) return;
    const A = cataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId);
    if (!A) return;
    const t = A.getJsonData("textureUrl"),
    e = A.getJsonData("tileSize"),
    elementId = this._db.textureTileSizeX  ||  e.renderEdge,
    eN_EVENT_TYPE = this._db.textureTileSizeY  ||  e.flags;
    return {

        face: {

            color: 16777215,
            texture: t,
            rotation: this._db.textureRotation,
            tileSizeX: elementId,
            tileSizeY: eN_EVENT_TYPE,
            offsetX: this._db.textureOffsetX,
            offsetY: this._db.textureOffsetY
        }
}
}
}

function rg(A, t, e) {

    var elementId, eN_EVENT_TYPE;
    if (! function(A) {

        var t;
        const e = null   == =  (t = null  ==  A ? void 0 : A.attributes)  ||  void 0   == =  t ? void 0 : t.find((A => "attr-order-customize-size"   == =  A.id)),
        elementId = null  ==  e ? void 0 : e.free[0];
        return elementId ? JSON.parse(elementId) : elementId
    }(A)) return {

    uSize: t.tileSize_x,
    vSize: t.tileSize_y
};
const debugWarn = ((null   == =  (eN_EVENT_TYPE = null   == =  (elementId = A.extension)  ||  void 0   == =  elementId ? void 0 : elementId.objInfo)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.bounding)  ||  []).find((A => A.obj_name   == =  e))  ||  {
};
let {

    uSize: o,
    vSize: eventManagerGeneric
} = debugWarn;
return o  ||  (o = 1), eventManagerGeneric  ||  (eventManagerGeneric = 1), {

    uSize: o,
    vSize: eventManagerGeneric
}
}
calculatorMgr.getInstance().registerElementCalculator(transformableElement, new transformedGRepCalculator);
class contentGRepCalculator extends baseCalculator {

    getOutputProperty() {

        return "CALC_originalGRep"
    }
getInputPropertyIds() {

    return [this._db.genPropertyId("seekId"), this._db.genPropertyId("xSize"), this._db.genPropertyId("ySize"), this._db.genPropertyId("zSize"), this._db.genPropertyId("compMaterialMap")]
}
execute() {

    const A = qe.MetaManager.instance().getBuildingProductMeta(this._db.seekId),
    t = null  ==  A ? void 0 : A._cachedObjData,
    e = null  ==  A ? void 0 : A._cachedObjData2,
    elementId = this._createGrep(t, null  ==  A ? void 0 : A.modelTexture, e); {

        const A = new math.Vector2(this._db.xSize, -this._db.ySize),
        e = math.Loop.createByRectangle(math.Vector2.O(), A),
        eN_EVENT_TYPE = [],
        debugWarn = brep.alg.BodyBuilder.extrude(math.Coordinate3.XOY(), new math.Polygon(e), math.Vector3.intToCssColor(), 0, this._db.zSize, !1, eN_EVENT_TYPE),
        o = new Map;
        [eN_EVENT_TYPE[0].bottomFace, eN_EVENT_TYPE[0].topFace, ...eN_EVENT_TYPE[0].sideFaces.flat()].forEach(((A, t) => {

            taggedGNodeIdToGeo(A, t), taggedTopoNameToGeo(A, {

                idx: t
            }), o.set(A.tag, t)
    })), [eN_EVENT_TYPE[0].bottomEdges, eN_EVENT_TYPE[0].topEdges, eN_EVENT_TYPE[0].sideEdges].flat(100).forEach(((A, t) => {

    const e = t + 10;
    taggedGNodeIdToGeo(A, e), taggedTopoNameToGeo(A, {

        idx: e
    }), o.set(A.tag, e)
}));
const eventManagerGeneric = new gBody(debugWarn, o);
elementId.addNode(eventManagerGeneric), [eventManagerGeneric.faceList, eventManagerGeneric.edgeList].flat().forEach((A => {

    A.setStyle({

        face: {

            color: 5592405
        }
}), A.visible = !t
}))
}
return this._db.CALC_originalGRep = elementId, !0
}
_createGrep(A, t, e) {

    var elementId;
    const eN_EVENT_TYPE = new $A;
    if (!(null  ==  A ? void 0 : A.length)) return eN_EVENT_TYPE;
    const debugWarn = qe.MetaManager.instance().getBuildingProductMeta(this._db.seekId),
    o = new Map;
    for (const [A, t] of this._db.compMaterialMap) {

        if (!t) continue;
        const e = qe.MetaManager.instance().getBuildingProductMeta(t);
        (null  ==  e ? void 0 : e.textureUrl)  &&  o.set(A, e.textureUrl)
    }
const eventManagerGeneric = [];
for (let event = 0; event < A.length; event++) {

    const elementEvent = null  ! ==   (elementId = o.get(A[event].name)  &&  (null  ==  e ? void 0 : e[event]))  &&  void 0  ! ==   elementId ? elementId : A[event],
    elementIdEvent = Float32Array.from(elementEvent.vertices),
    selectionEvent = Float32Array.from(elementEvent.normals),
    snappeddEvent = Float32Array.from(elementEvent.uvs),
    messageEvent = Uint32Array.from(elementEvent.indices),
    Q = new gMesh(elementIdEvent, messageEvent, selectionEvent, snappeddEvent);
    Q.isContent = !0, Q.name = elementEvent.name, Q.id = elementEvent.name, eventManagerGeneric.push(elementEvent.name);
    let familyLoadEvent = {

        uSize: 1,
        vSize: 1
    };
if (o.get(A[event].name)) {

    const A = this._db.compMaterialMap.get(elementEvent.name);
    if (A) {

        const t = qe.MetaManager.instance().getBuildingProductMeta(A);
        familyLoadEvent = rg(debugWarn, t, elementEvent.name), familyLoadEvent.uSize = t.tileSize_x / familyLoadEvent.uSize, familyLoadEvent.vSize = t.tileSize_y / familyLoadEvent.vSize
    }
}
Q.setStyle({

    face: {

        texture: o.get(Q.name)  ||  t,
        tileSizeX: familyLoadEvent.uSize,
        tileSizeY: familyLoadEvent.vSize
    }
}), Q.canGpuPick = !1, Q.userData = {

edgeInvisible: !0
}, eN_EVENT_TYPE.addNode(Q)
}
return this._db.CALC_AllName = eventManagerGeneric, eN_EVENT_TYPE.transform(math.Matrix4.makeScale(math.Vector3.O(), {

    renderEdge: this._db.xSize,
    flags: this._db.ySize,
    gCurve3d: this._db.zSize
})), eN_EVENT_TYPE
}
}

function getGrepFromGltf(A, t, e) {

    var elementId;
    const eN_EVENT_TYPE = new $A;
    if (!A  ||  !t  ||  !(null   == =  (elementId = A.meshes)  ||  void 0   == =  elementId ? void 0 : elementId.length)) return eN_EVENT_TYPE;
    const debugWarn = [];
    for (const e of A.meshes) {

        const elementId = e.primitives[0].attributes.POSITION;
        if (5126  !=  A.accessors[elementId].componentType) return eN_EVENT_TYPE;
        const o = A.accessors[elementId].bufferView,
        eventManagerGeneric = new Float32Array(t, A.bufferViews[o].byteOffset, A.bufferViews[o].byteLength / Float32Array.BYTES_PER_ELEMENT),
        event = e.primitives[0].indices,
        elementEvent = A.accessors[event].bufferView,
        elementIdEvent = new Uint16Array(t, A.bufferViews[elementEvent].byteOffset, A.bufferViews[elementEvent].byteLength / Uint16Array.BYTES_PER_ELEMENT),
        selectionEvent = Uint32Array.from(elementIdEvent),
        snappeddEvent = e.primitives[0].attributes.NORMAL,
        messageEvent = A.accessors[snappeddEvent].bufferView,
        Q = new Float32Array(t, A.bufferViews[messageEvent].byteOffset, A.bufferViews[messageEvent].byteLength / Float32Array.BYTES_PER_ELEMENT),
        familyLoadEvent = e.primitives[0].attributes.TEXCOORD_0,
        familyDeleteEvent = A.accessors[familyLoadEvent].bufferView,
        l = new Float32Array(t, A.bufferViews[familyDeleteEvent].byteOffset, A.bufferViews[familyDeleteEvent].byteLength / Float32Array.BYTES_PER_ELEMENT),
        u = e.primitives[0].material,
        D = A.materials[u].emissiveTexture.index,
        d = A.textures[D].source,
        f = A.images[d].uri,
        cmdFinishedEvent = new gMesh(eventManagerGeneric, selectionEvent, Q, l);
        cmdFinishedEvent.name = e.name, cmdFinishedEvent.id = e.name, debugWarn.push(e.name), cmdFinishedEvent.setStyle({

            face: {

                texture: f
            }
    }), cmdFinishedEvent.canGpuPick = !1, cmdFinishedEvent.userData = {

    edgeInvisible: !0
}, eN_EVENT_TYPE.addNode(cmdFinishedEvent)
}
return e.CALC_AllName = debugWarn, eN_EVENT_TYPE.transform(math.Matrix4.makeScale(math.Vector3.O(), {

    renderEdge: e.xSize,
    flags: e.ySize,
    gCurve3d: e.zSize
})), e.CALC_originalGRep = eN_EVENT_TYPE, eN_EVENT_TYPE
}
calculatorMgr.getInstance().registerElementCalculator(content, new contentGRepCalculator);
const sg = new class extends categoryUniqueElement {

    constructor() {

        super(eN_CATEGORY_IDS.USER_DATA_UE)
    }
};
var ag;
let dataStoreElement = ag = class extends element {

    static getDataStoreElementByUUID(A, t) {

        return A.getAllElementsByCtor(ag).find((A => A.getUUID()   == =  t))
    }
get category() {

    return sg
}
init(A) {

    return this._db.uuid = A, this
}
getUUID() {

    return this._db.uuid
}
shouldShowInViewStatic() {

    return !1
}
shouldShowInPropertyGraphStatic() {

    return !1
}
};
dataStoreElement = ag = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("ebf13c03-8379-49ca-9179-c18e9754ebd1", class extends dBElement {

    constructor() {

        super(...arguments), this.uuid = ""
    }
}, !0)], dataStoreElement);
const Eg = new class extends categoryUniqueElement {

    constructor() {

        super(eN_CATEGORY_IDS.WORK_PLANE_UE)
    }
};
let workPlaneUE = class extends uniqueElement {

    constructor() {

        super(), this._workPlane = new workPlane
    }
isTemporary() {

    return !0
}
setWorkPlane(A) {

    this._workPlane = A, this.updateGRep()
}
getWorkPlane() {

    return this._workPlane
}
getText() {

    return this._workPlane.name
}
setText(A) {

    this._workPlane.name = A, this.updateGRep()
}
updateGRep() {

    this.setGRep(this.createGRep3d())
}
shouldShowInPropertyGraphStatic() {

    return !1
}
createGRep3d() {

    const A = new $A;
    return A.canGpuPick = !1, A.canSnap = !1, A
}
get category() {

    return Eg
}
};
workPlaneUE = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("WorkPlaneUE", dBElement, !1)], workPlaneUE);
const categoryGrepKeepElement = new class extends category {
};
let grepKeepElement = class extends element {

    constructor() {

        super(...arguments), this._canBeDelete = !1, this._canBeCopied = !1, this._canBeMoved = !1, this._canBeRotated = !1
    }
init(A) {

    return A  &&  (this._customized = A, this._customized.init(this.getDoc(), this.id)), this
}
get category() {

    return categoryGrepKeepElement
}
canBeMoved() {

    return this._canBeMoved
}
setCanBeMoved(A) {

    this._canBeMoved = A
}
canBeRotated() {

    return this._canBeRotated
}
setCanBeRotated(A) {

    this._canBeRotated = A
}
canBeDeleted() {

    return this._canBeDelete
}
setCanDeleted(A) {

    this._canBeDelete = A
}
canBeCopied() {

    return this._canBeCopied
}
setCanBeCopied(A) {

    this._canBeCopied = A
}
getCustomized() {

    return this._customized
}
getGNodesWhenSelected() {

    const A = [];
    return this._customized ? (A.push(...this._customized.getGNodesWhenSelected()), A) : (A.push(...super.getGNodesWhenSelected()), A)
}
};
grepKeepElement = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("GrepKeepElement", dBElement, !1)], grepKeepElement);
class elementCustomizedBase {

    init(A, t) {

        return this._doc = A, this._hostElementId = t, this
    }
regenerateGRep() {

    return $A.empty
}
getGNodesWhenSelected() {

    return []
}
getHostElement() {

    const A = this._doc.getElementById(this._hostElementId);
    return debugWarn.assert(A, "ele为空", "zhouyang", "2020-11-04"), A
}
get category() {

    return categoryInvalid
}
}
var ug;
let familyService = ug = class extends uniqueElement {

    hasFile({

        seekId: A,
        uuid: t
    }) {

    return this._db.nestedDocUUIDToDocFiles.has(A)  ||  this._db.nestedDocUUIDToDocFiles.has(t)
}
onLoadInstance(A, t) {

    const e = `${
        A
    }.${
    t
}`,
elementId = this.getDocFile(A);
if (!elementId) return;
const eN_EVENT_TYPE = new tDocument("l", eN_DOCUMENT_TYPE.FAMILY_DOC, null  ==  elementId ? void 0 : elementId.docUUID);
if (!new docSaver(eN_EVENT_TYPE).fillDocAndOnLoad(elementId)) throw new Error("load error");
this._db.CALC_Cache.set(e, eN_EVENT_TYPE)
}
onLoad() {

    this.getDoc().filterElements((A => A.category   == =  Ig)).forEach((A => this.onLoadInstance(A.getSeekId(), A.id.asInt())))
}
addFamilyFile(A, t) {

    const e = fileUtil.parse(A);
    if (!e  ||  !e.docUUID) return;
    const elementId = new Map;
    for (const [A, t] of this._db.nestedDocUUIDToDocFiles) A  &&  elementId.set(A, t);
    return elementId.set(t  ||  e.docUUID, JSON.stringify(e)), this._db.nestedDocUUIDToDocFiles = elementId, e.docUUID
}
deleteFamilyFile({

    seekId: A,
    uuid: t
}) {

return this._db.nestedDocUUIDToDocFiles = new Map(this._db.nestedDocUUIDToDocFiles), this._db.nestedDocUUIDToDocFiles.delete(A)  ||  this._db.nestedDocUUIDToDocFiles.delete(t)
}
getDocFile(A) {

    let t = this._db.CALC_DocFile.get(A);
    if (t) return t;
    const e = this._db.nestedDocUUIDToDocFiles.get(A);
    return e ? (t = fileUtil.parse(e), t  &&  this._db.CALC_DocFile.set(A, t)) : t = $e(A), t
}
modifyInstanceDoc(A, t, e) {

    const elementId = A.seekId,
    eN_EVENT_TYPE = A.uuid,
    debugWarn = `${
        elementId || eN_EVENT_TYPE
    }.${
    t
}`;
let o = this._db.CALC_Cache.get(debugWarn);
if (!o) {

    const A = this.getDocFile(elementId  ||  eN_EVENT_TYPE)  ||  $e(elementId);
    if (!A) return !1;
    o = new tDocument("l", eN_DOCUMENT_TYPE.FAMILY_DOC, eN_EVENT_TYPE), new docSaver(o).fillDocAndOnLoad(A), this._db.CALC_Cache.set(`${
        elementId || eN_EVENT_TYPE
    }.${
    t
}`, o)
}
if (!o) return !1;
let eventManagerGeneric = o.transactionMgr.getCurrentTransaction();
if (eventManagerGeneric  ||  (eventManagerGeneric = new transaction(o, "更新族文档变量")), null  ==  e ? void 0 : e.size) {

    const A = new Set([...e.keys()]),
    t = o.filterElements((t => "VariableElement"   == =  t.getSerialId()  &&  "EXPRESSION"  ! ==   t.limitType  &&  ("SYSTEM_VARIABLE"   == =  t.variableType  ||  "CUSTOM_VAIABLE"   == =  t.variableType)  &&  A.has(t.name)));
    e.forEach(((A, e) => {

        const elementId = t.find((A => A.name   == =  e));
        if (!elementId) return;
        try {

            if (void 0   == =  A  ||  A   == =  elementId.statementValue) return
        } catch (A) {
    }
const eN_EVENT_TYPE = "number"  ==  typeof A ? A.toFixed(8) : "" + A;
elementId.edit({

    expression: eN_EVENT_TYPE
})
}))
}
return o.syncRegenerate(), eventManagerGeneric.commit(), o.updateView(), o.transactionMgr.clear(), !0
}
getInstanceDoc(A, t) {

    return this._db.CALC_Cache.get(`${
        A.seekId || A.uuid
    }.${
    t
}`)
}
getInstanceGRep(A, t, e) {

    const elementId = this.getInstanceDoc(A, t);
    if (!elementId) return;
    const eN_EVENT_TYPE = elementId.filterElements((A => !A.isTemporary()  &&  A.isVisibleAsInstance()  &&  A.shouldShowInViewStatic()  &&  A.isElementVisible()  &&  A.getGRep().children.length > 0  &&  (void 0   == =  A.db.INVISIBLE_condition  ||  !A.db.INVISIBLE_condition))),
    debugWarn = new $A;
    for (const A of eN_EVENT_TYPE) {

        let t;
        t = A.category   == =  Ig  &&  e ? A.getReplacedGRep() : A.getGRep(), t.isEmpty()  ||  (1   == =  t.children.length  &&  t.children[0].isGRepRef()  &&  t.children[0].getCurPath()   == =  A.id.asInt() ? debugWarn.addNode(t.children[0].clone()) : debugWarn.addNode(gRepRef.create(t, A.id)))
    }
return debugWarn
}
getDocParamIdToStatement(A, t) {

    const e = this.getInstanceDoc(A, t);
    debugWarn.assert(e, "familyDoc为空!", "zhouyang", "2020-05-13");
    const elementId = new Map,
    eN_EVENT_TYPE = e.filterElements((A => A.expressionStatement));
    for (const A of eN_EVENT_TYPE) "EXPRESSION"  ! ==   A.limitType  &&  "MIDDLE_VARIABLE"  ! ==   A.variableType  &&  "MESURE_VARIABLE"  ! ==   A.variableType  &&  elementId.set(A.name, A.statementValue);
    return elementId
}
static setCachedElementDataFunc(A) {

    this._cachedElementDataFunc = A
}
static callCachedElementDataFunc(A, t) {

    ug._cachedElementDataFunc  &&  ug._cachedElementDataFunc(A, t)
}
};
familyService = ug = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("FamilyService", class extends dBElement {

    constructor() {

        super(...arguments), this.nestedDocUUIDToDocFiles = new Map([
            ["", ""]
        ]), this.CALC_Cache = new Map, this.CALC_DocFile = new Map
}
})], familyService);
class dBInstance extends dBTransformableElement {

    constructor() {

        super(...arguments), this.paramIdToStatement = new Map([
            ["", ""]
        ]), this.familyDocUUID = "", this.seekId = "", this.CALC_ReplacedSeekId = "", this.CALC_OriginReplacedGRep = null, this.CALC_ReplacedGRep = null, this.CALC_InheritParams = [], this.CALC_ReplacedParam = {
    }, this.version = 0
}
}
let instance = class extends transformableElement {

    instanceInit(A) {

        return A.uuid  &&  (this._db.familyDocUUID = A.uuid), A.seekId  &&  (this._db.seekId = A.seekId), this._db.version = 1, this
    }
getUUID() {

    return this._db.familyDocUUID
}
setSeekId(A) {

    this._db.seekId = A
}
getSeekId() {

    return this._db.CALC_ReplacedSeekId ? this._db.CALC_ReplacedSeekId : this._db.seekId
}
replaceSeekId(A, t) {

    this._db.CALC_ReplacedSeekId = A, this._db.CALC_InheritParams = t;
    const e = new Map;
    t.forEach((A => {

        const t = e.set(A, this._db.paramIdToStatement.get(A));
        void 0  ! ==   t  &&  e.set(A, t)
    })), this._getFamilyService().onLoadInstance(A, this.id.asInt()), this.markGRepDirty()
}
getReplacedGRep() {

    if (!this._db.CALC_ReplacedGRep) return this.getGRep();
    const A = this._db.CALC_ReplacedGRep;
    if (!A.elementId) {

        A.elementId = this.id, A.doc = this.getDoc(), A.category = this.category;
        const t = A.getStyle();
        A.setStyle(this.category.getStyle()), A.setStyle(t)
    }
return A
}
getUuidOrSeekId() {

    return this._db.seekId ? {

        seekId: this._db.seekId
    } : {

    uuid: this._db.familyDocUUID
}
}
updateInstanceDoc() {

    if (this._getFamilyService().modifyInstanceDoc(this.getUuidOrSeekId(), "" + this.id, this._db.paramIdToStatement), globalModelConfig.instanceReplace  &&  this._db.CALC_ReplacedSeekId) {

        const A = this.getInstanceParams(),
        t = new Map;
        Object.keys(A).forEach((e => t.set(e, A[e]))), this._getFamilyService().modifyInstanceDoc({

            seekId: this._db.CALC_ReplacedSeekId
        }, "" + this.id, t)
}
}
getInstanceDoc() {

    const A = this._getFamilyService();
    let t = this.getUuidOrSeekId();
    return globalModelConfig.instanceReplace  &&  this._db.CALC_ReplacedSeekId  &&  (t = {

        seekId: this._db.CALC_ReplacedSeekId
    }), A.getInstanceDoc(t, "" + this.id)
}
getDependentSeekIds() {

    const A = [];
    return this._db.materialId  &&  A.push(this._db.materialId), [...this._db.paramIdToStatement.values()].forEach((t => {

        "string"  ==  typeof t  &&  36   == =  t.length  &&  A.push(t)
    })), A.length ? A : void 0
}
getSubpartSeekIds() {

    return this._db.seekId ? [this._db.seekId] : void 0
}
get category() {

    return Ig
}
getParameterInfoByName(A) {

    const t = this.getInstanceDoc();
    debugWarn.assert(t, "famDoc为空!", "zhouyang", "2020-05-13");
    const e = t.filterElements((t => t.expressionStatement  &&  t.name   == =  A))[0];
    return debugWarn.assert(e, "ele为空!", "zhouyang", "2020-05-13"), {

        name: e.name,
        friendlyName: e.friendlyName,
        expressionName: e.expressionName,
        valueType: e.valueType
    }
}
getParamIdToStatement() {

    const A = uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id);
    for (const [t, e] of this._db.paramIdToStatement) void 0  ! ==   A.get(t)  &&  A.set(t, e);
    return A
}
getDocFile() {

    return this._getFamilyService().getDocFile(this.getSeekId()  ||  this.getUUID())
}
getInstanceParams(A = !1) {

    const t = {
    };
if (!A) {

    uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id).forEach(((A, e) => {

        t[e] = A
    }))
}
for (const [A, e] of this._db.paramIdToStatement) ""  ! ==   A  &&  (t[A] = e);
return t
}
setParams(A) {

    const t = new Map(this._db.paramIdToStatement);
    let e = !1;
    for (const elementId of Object.keys(A)) this._db.paramIdToStatement.get(elementId)  ! ==   A[elementId]  &&  (t.set(elementId, A[elementId]), e = !0);
    if (e) return this._db.paramIdToStatement = t, !0
}
setParamStatementByName(A, t) {

    if (this._db.paramIdToStatement.get(A)   == =  t) return !1;
    debugWarn.assert(A, "name无效", "zhouyang", "2020-05-11");
    const e = new Map(this._db.paramIdToStatement.entries());
    return e.set(A, t), this._db.paramIdToStatement = e, !0
}
canBeMoved() {

    return !0
}
isToponameValid() {

    return !0
}
translate(A) {

    const t = this.getGRep();
    return !(!this.canBeMoved()  ||  !t  ||  (this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X) + A.renderEdge), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y) + A.flags), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z) + A.gCurve3d), 0))
}
updateParamNameToStatement() {

    const A = uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id),
    t = new Map(this._db.paramIdToStatement.entries());
    for (const [e] of t) A.has(e)  ||  t.delete(e);
    this._db.paramIdToStatement = t
}
_getFamilyService() {

    const A = uniqueElementUtil.getUniqueElement(this.getDoc(), familyService);
    return debugWarn.assert(A, "fcc不应该为空", "zhouyang", "2020-05-11"), A
}
};
instance = function(A, t, e, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    o = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, e) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) o = Reflect.decorate(A, t, e, elementId);
    else
    for (var eventManagerGeneric = A.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = A[eventManagerGeneric])  &&  (o = (debugWarn < 3 ? eN_EVENT_TYPE(o) : debugWarn > 3 ? eN_EVENT_TYPE(t, e, o) : eN_EVENT_TYPE(t, e))  ||  o);
    return debugWarn > 3  &&  o  &&  Object.defineProperty(t, e, o), o
}([elementMeta("Instance", dBInstance)], instance);
var pg = function(A, t, e, elementId) {

    function eN_EVENT_TYPE(A) {

        return A instanceof e ? A : new e((function(t) {

            t(A)
        }))
}
return new(e  ||  (e = Promise))((function(e, debugWarn) {

    function o(A) {

        try {

            event(elementId.next(A))
        } catch (A) {

        debugWarn(A)
    }
}

function eventManagerGeneric(A) {

    try {

        event(elementId.throw(A))
    } catch (A) {

    debugWarn(A)
}
}

function event(A) {

    A.done ? e(A.value) : eN_EVENT_TYPE(A.value).then(o, eventManagerGeneric)
}
event((elementId = elementId.apply(A, t  ||  [])).next())
}))
};

function isFamilyServiceNeedUpdate(A, t) {

    var e;
    return pg(this, void 0, void 0, (function*() {

        const elementId = unzipDocFile(A);
        if (!(null  ==  elementId ? void 0 : elementId.doc)) return !1;
        const eN_EVENT_TYPE = null  ==  elementId ? void 0 : elementId.doc.find((A => "FamilyService"   == =  A._ctor_));
        if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.nestedDocUUIDToDocFiles)) return !1;
        const debugWarn = eN_EVENT_TYPE;
        for (const [A, elementId] of debugWarn.nestedDocUUIDToDocFiles) {

            const eN_EVENT_TYPE = null  ! ==   (e = yield null  ==  t ? void 0 : t(A))  &&  void 0  ! ==   e ? e : A,
            debugWarn = fileUtil.parse(elementId),
            o = yield getPmFileBySeekIdAsync(eN_EVENT_TYPE);
            if ((null  ==  debugWarn ? void 0 : debugWarn.docUUID)  &&  (null  ==  o ? void 0 : o.docUUID)  &&  debugWarn.docUUID  ! ==   o.docUUID) return console.error("needUpdate ", `${
                A
            } -> ${
            eN_EVENT_TYPE
        }`), !0
}
return !1
}))
}

function updateFamilyService(A, t) {

    var e;
    return pg(this, void 0, void 0, (function*() {

        const elementId = unzipDocFile(A),
        eN_EVENT_TYPE = elementId.doc.find((A => "FamilyService"   == =  A._ctor_));
        if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.nestedDocUUIDToDocFiles)) return;
        const debugWarn = eN_EVENT_TYPE;
        for (const A of debugWarn.nestedDocUUIDToDocFiles) {

            const [elementId, eN_EVENT_TYPE] = A, debugWarn = null  ! ==   (e = yield null  ==  t ? void 0 : t(elementId))  &&  void 0  ! ==   e ? e : elementId, o = fileUtil.parse(eN_EVENT_TYPE), eventManagerGeneric = yield getPmFileBySeekIdAsync(debugWarn);
            if (!o  ||  !eventManagerGeneric) return;
            updateFamilyService(eventManagerGeneric), A[1] = JSON.stringify(eventManagerGeneric)
        }
    A.doc = elementId.doc
}))
}
class instanceGRepCalculator extends baseCalculator {

    getOutputProperty() {

        return "CALC_originalGRep"
    }
getInputPropertyIds() {

    return [this._db.genPropertyId("paramIdToStatement")]
}
execute() {

    const A = this._db.getDoc().getElementById(this._db.id),
    t = uniqueElementUtil.getOrCreateUniqueElement(this._db.getDoc(), familyService);
    debugWarn.assert(t, "familyService不应该为空", "zhouyang", "2020-05-11"), A.updateInstanceDoc();
    const e = t.getInstanceGRep(A.getUuidOrSeekId(), "" + A.id);
    if (this._db.CALC_originalGRep = e  ||  new $A, globalModelConfig.instanceReplace) {

        let e = A.getUuidOrSeekId();
        this._db.CALC_ReplacedSeekId  &&  (e = {

            seekId: this._db.CALC_ReplacedSeekId
        });
    const elementId = t.getInstanceGRep(e, "" + A.id, !0);
    this._db.CALC_OriginReplacedGRep = elementId  ||  new $A
}
return !0
}
}
calculatorMgr.getInstance().registerElementCalculator(instance, new instanceGRepCalculator)
},
0: function(A, t, e) {

    A.exports = e("/7QA")
},
"rayToCurve3dDistance/MM": function(A, t) {

    A.exports = e(815362)
},
IC1n: function(A, t, e) {

    var elementId = e("fjNU"),
    eN_EVENT_TYPE = e("isNumber/SR");
    A.exports = function(A, t, e) {

        var debugWarn = t  &&  e  ||  0;
        "string"  ==  typeof A  &&  (t = "binary"   == =  A ? new Array(16) : null, A = null);
        var o = (A = A  ||  {
        }).random  ||  (A.rng  ||  elementId)();
    if (o[6] = 15 & o[6] | 64, o[8] = 63 & o[8] | 128, t)
    for (var eventManagerGeneric = 0; eventManagerGeneric < 16; ++eventManagerGeneric) t[debugWarn + eventManagerGeneric] = o[eventManagerGeneric];
    return t  ||  eN_EVENT_TYPE(o)
}
},
IU0J: function(A, t) {

    A.exports = function() {

        throw new Error("define cannot globalURLTranformer used indirect")
    }
},
KZCZ: function(A, t, e) {

    var elementId, eN_EVENT_TYPE = e("ftH2"),
    debugWarn = e("IC1n"),
    o = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";

    function eventManagerGeneric(A, t) {

        return t(A.toLowerCase().replace(/-/elementId, ""))
    }
A.exports = function() {

    function A(A) {

        var t = A  ||  o,
        e = eN_EVENT_TYPE(eN_EVENT_TYPE.HEX, t),
        elementId = eN_EVENT_TYPE(t, eN_EVENT_TYPE.HEX),
        event = function() {

            return eventManagerGeneric(debugWarn(), e)
        };
    return {

        new: event,
        generate: event,
        uuid: debugWarn,
        fromUUID: function(A) {

            return eventManagerGeneric(A, e)
        },
    toUUID: function(A) {

        return function(A, t) {

            for (var e, elementId = t(A), eN_EVENT_TYPE = "", debugWarn = 0, o = 32 - elementId.length; debugWarn < o; ++debugWarn) eN_EVENT_TYPE  +=  "0";
            return [(e = (eN_EVENT_TYPE + elementId).match(/(\eventManager{
                    8
                })(\eventManager{
                4
            })(\eventManager{
            4
        })(\eventManager{
        4
    })(\eventManager{
    12
})/))[1], e[2], e[3], e[4], e[5]].join("-")
}(A, elementId)
},
alphabet: t
}
}
return A.constants = {

    flickrBase58: o,
    cookieBase90: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+-./: <= >?@[]^highLight`{
        |
    }~"
}, A.uuid = debugWarn, A.generate = function() {

return elementId  ||  (elementId = eN_EVENT_TYPE(eN_EVENT_TYPE.HEX, o)), eventManagerGeneric(debugWarn(), elementId)
}, A
}()
},
RaNV: function(A, t, e) {

    var elementId;
    e("IU0J"), elementId = function() {

        var A = function(A) {

            return "string"  !=  typeof A ? A : A.replace(/[\+ \|\^\%]/elementId, (function(A) {

                return {

                    " ": "+",
                    "+": "%2B",
                    "|": "%7C",
                    "^": "%5E",
                    "%": "%25"
                }[A]
        }))
},
t = function(A) {

    return "string"  !=  typeof A ? A : A.replace(/\+|%2B|%7C|%5E|%25/elementId, (function(A) {

        return {

            "+": " ",
            "%2B": "+",
            "%7C": "|",
            "%5E": "^",
            "%25": "%"
        }[A]
}))
},
e = function(A) {

    return Number.prototype.toString.call(A, 36).toUpperCase()
},
elementId = function(A) {

    return parseInt(A, 36)
},
eN_EVENT_TYPE = Array.prototype.indexOf  ||  function(A, t) {

    for (var e = t  ||  0, elementId = this.length; e < elementId; e++)
    if (this[e]   == =  A) return e;
    return -1
};
return {

    JSON,
    pack: function(t, elementId) {

        var debugWarn = (elementId = elementId  ||  {
        }).verbose  ||  !1;
    t = "string"  ==  typeof t ? this.JSON.parse(t) : t;
    var o = {

        strings: [],
        integers: [],
        floats: []
    },
eventManagerGeneric = function t(elementId) {

    debugWarn  &&  this.JSON.stringify(elementId);
    var eventManagerGeneric = typeof elementId;
    if (null   == =  elementId) return {

        type: "null",
        index: -3
    };
if (void 0   == =  elementId) return {

    type: "undefined",
    index: -5
};
if (elementId instanceof Array) {

    var event = ["@"];
    for (var elementEvent in elementId) elementId.hasOwnProperty(elementEvent)  &&  event.push(t(elementId[elementEvent]));
    return event
}
if ("object"   == =  eventManagerGeneric) {

    for (var elementIdEvent in event = ["$"], elementId) elementId.hasOwnProperty(elementIdEvent)  &&  (event.push(t(elementIdEvent)), event.push(t(elementId[elementIdEvent])));
    return event
}
if (""   == =  elementId) return {

    type: "empty",
    index: -4
};
if ("string"   == =  eventManagerGeneric) {

    var selectionEvent = eN_EVENT_TYPE.call(o.strings, elementId);
    return -1  ==  selectionEvent  &&  (o.strings.push(A(elementId)), selectionEvent = o.strings.length - 1), {

        type: "strings",
        index: selectionEvent
    }
}
if ("number"   == =  eventManagerGeneric  &&  elementId % 1  ==  0) return -1  ==  (selectionEvent = eN_EVENT_TYPE.call(o.integers, elementId))  &&  (o.integers.push(e(elementId)), selectionEvent = o.integers.length - 1), {

    type: "integers",
    index: selectionEvent
};
if ("number"   == =  eventManagerGeneric) return -1  ==  (selectionEvent = eN_EVENT_TYPE.call(o.floats, elementId))  &&  (o.floats.push(elementId), selectionEvent = o.floats.length - 1), {

    type: "floats",
    index: selectionEvent
};
if ("boolean"   == =  eventManagerGeneric) return {

    type: "boolean",
    index: elementId ? -1 : -2
};
throw new Error("Unexpected argument of type " + typeof elementId)
}(t),
event = o.strings.length,
elementEvent = o.integers.length;
o.floats.length;
var elementIdEvent = o.strings.join("|");
return elementIdEvent  +=  "^" + o.integers.join("|"), elementIdEvent  +=  "^" + o.floats.join("|"), elementIdEvent  +=  "^" + function A(t) {

    if (debugWarn  &&  this.JSON.stringify(t), t instanceof Array) {

        var elementId = t.shift();
        for (var eN_EVENT_TYPE in t) t.hasOwnProperty(eN_EVENT_TYPE)  &&  (elementId  +=  A(t[eN_EVENT_TYPE]) + "|");
        return ("|"   == =  elementId[elementId.length - 1] ? elementId.slice(0, -1) : elementId) + "]"
}
var o = t.type,
eventManagerGeneric = t.index;
if ("strings"   == =  o) return e(eventManagerGeneric);
if ("integers"   == =  o) return e(event + eventManagerGeneric);
if ("floats"   == =  o) return e(event + elementEvent + eventManagerGeneric);
if ("boolean"   == =  o) return t.index;
if ("null"   == =  o) return -3;
if ("undefined"   == =  o) return -5;
if ("empty"   == =  o) return -4;
throw new TypeError("The item is alien!")
}(eventManagerGeneric), elementId.debug ? {

dictionary: o,
ast: eventManagerGeneric,
packed: elementIdEvent
} : elementIdEvent
},
unpack: function(A, e) {

    e = e  ||  {
    };
var eN_EVENT_TYPE = A.split("^");
e.verbose;
var debugWarn = [],
o = eN_EVENT_TYPE[0];
if (""  ! ==   o) {

    o = o.split("|"), e.verbose;
    for (var eventManagerGeneric = 0, event = o.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(t(o[eventManagerGeneric]))
}
if (""  ! ==   (o = eN_EVENT_TYPE[1]))
for (o = o.split("|"), e.verbose, eventManagerGeneric = 0, event = o.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(elementId(o[eventManagerGeneric]));
if (""  ! ==   (o = eN_EVENT_TYPE[2]))
for (o = o.split("|"), e.verbose, eventManagerGeneric = 0, event = o.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(parseFloat(o[eventManagerGeneric]));
o = null, e.verbose;
var elementEvent = "",
elementIdEvent = [],
selectionEvent = eN_EVENT_TYPE[3].length;
for (eventManagerGeneric = 0; eventManagerGeneric < selectionEvent; eventManagerGeneric++) {

    var snappeddEvent = eN_EVENT_TYPE[3].charAt(eventManagerGeneric);
    "|"   == =  snappeddEvent  ||  "$"   == =  snappeddEvent  ||  "@"   == =  snappeddEvent  ||  "]"   == =  snappeddEvent ? (elementEvent  &&  (elementIdEvent.push(elementId(elementEvent)), elementEvent = ""), "|"  ! ==   snappeddEvent  &&  elementIdEvent.push(snappeddEvent)) : elementEvent  +=  snappeddEvent
}
var messageEvent = elementIdEvent.length,
Q = 0;
return e.verbose,
function A() {

    var t = elementIdEvent[Q++];
    if (e.verbose, "@"   == =  t) {

        for (var elementId = []; Q < messageEvent; Q++) {

            var eN_EVENT_TYPE = elementIdEvent[Q];
            if (e.verbose, "]"   == =  eN_EVENT_TYPE) return elementId;
        if ("@"   == =  eN_EVENT_TYPE  ||  "$"   == =  eN_EVENT_TYPE) elementId.push(A());
        else switch (eN_EVENT_TYPE) {

            case -1:
            elementId.push(!0);
            break;
            case -2:
            elementId.push(!1);
            break;
            case -3:
            elementId.push(null);
            break;
            case -5:
            elementId.push(void 0);
            break;
            case -4:
            elementId.push("");
            break;
            default:
            elementId.push(debugWarn[eN_EVENT_TYPE])
        }
}
return e.verbose  &&  this.JSON.stringify(elementId), elementId
}
if ("$"   == =  t) {

    for (elementId = {
    }; Q < messageEvent; Q++) {

    var o = elementIdEvent[Q];
    if ("]"   == =  o) return elementId;
if (o = -4   == =  o ? "" : debugWarn[o], "@"   == =  (eN_EVENT_TYPE = elementIdEvent[++Q])  ||  "$"   == =  eN_EVENT_TYPE) elementId[o] = A();
else switch (eN_EVENT_TYPE) {

    case -1:
    elementId[o] = !0;
    break;
    case -2:
    elementId[o] = !1;
    break;
    case -3:
    elementId[o] = null;
    break;
    case -5:
    elementId[o] = void 0;
    break;
    case -4:
    elementId[o] = "";
    break;
    default:
    elementId[o] = debugWarn[eN_EVENT_TYPE]
}
}
return e.verbose  &&  this.JSON.stringify(elementId), elementId
}
throw new TypeError("Bad token " + t + " isn't selectionEvent type")
}()
}
}
}.apply(t, []), void 0   == =  elementId  ||  (A.exports = elementId)
},
"isNumber/SR": function(A, t) {

    for (var e = [], elementId = 0; elementId < 256; ++elementId) e[elementId] = (elementId + 256).toString(16).substr(1);
    A.exports = function(A, t) {

        var elementId = t  ||  0,
        eN_EVENT_TYPE = e;
        return [eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], "-", eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], "-", eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], "-", eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], "-", eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]], eN_EVENT_TYPE[A[elementId++]]].join("")
    }
},
Xjow: function(A, t) {

    A.exports = e(223720)
},
fjNU: function(A, t) {

    var e = "undefined"  !=  typeof crypto  &&  crypto.getRandomValues  &&  crypto.getRandomValues.bind(crypto)  ||  "undefined"  !=  typeof msCrypto  &&  "function"  ==  typeof window.msCrypto.getRandomValues  &&  msCrypto.getRandomValues.bind(msCrypto);
    if (e) {

        var elementId = new Uint8Array(16);
        A.exports = function() {

            return e(elementId), elementId
        }
} else {

var eN_EVENT_TYPE = new Array(16);
A.exports = function() {

    for (var A, t = 0; t < 16; t++) 0  ==  (3 & t)  &&  (A = 4294967296 * Math.random()), eN_EVENT_TYPE[t] = A >>> ((3 & t) << 3) & 255;
    return eN_EVENT_TYPE
}
}
},
ftH2: function(A, t, e) {

    var elementId = e("mLkD");

    function eN_EVENT_TYPE(A, t) {

        var e = new elementId(A, t);
        return function(A) {

            return e.convert(A)
        }
}
eN_EVENT_TYPE.BIN = "01", eN_EVENT_TYPE.OCT = "01234567", eN_EVENT_TYPE.DEC = "0123456789", eN_EVENT_TYPE.HEX = "0123456789abcdef", A.exports = eN_EVENT_TYPE
},
mLkD: function(A, t, e) {

    "use strict";

    function elementId(A, t) {

        if (!(A  &&  t  &&  A.length  &&  t.length)) throw new Error("Bad alphabet");
        this.srcAlphabet = A, this.dstAlphabet = t
    }
elementId.prototype.convert = function(A) {

    var t, e, elementId, eN_EVENT_TYPE = {
    },
debugWarn = this.srcAlphabet.length,
o = this.dstAlphabet.length,
eventManagerGeneric = A.length,
event = "string"  ==  typeof A ? "" : [];
if (!this.isValid(A)) throw new Error('Number "' + A + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return A;
for (t = 0; t < eventManagerGeneric; t++) eN_EVENT_TYPE[t] = this.srcAlphabet.indexOf(A[t]);
do {

    for (e = 0, elementId = 0, t = 0; t < eventManagerGeneric; t++)(e = e * debugWarn + eN_EVENT_TYPE[t])  >=  o ? (eN_EVENT_TYPE[elementId++] = parseInt(e / o, 10), e %= o) : elementId > 0  &&  (eN_EVENT_TYPE[elementId++] = 0);
    eventManagerGeneric = elementId, event = this.dstAlphabet.slice(e, e + 1).concat(event)
} while (0  ! ==   elementId);
return event
}, elementId.prototype.isValid = function(A) {

for (var t = 0; t < A.length; ++t)
if (-1   == =  this.srcAlphabet.indexOf(A[t])) return !1;
return !0
}, A.exports = elementId
},
poG8: function(A, t) {

    A.exports = e(819043)
},
zr5I: function(A, t) {

    A.exports = e(91422)
},
zyDN: function(A, t) {

    A.exports = e(561315)
}
}))
}
