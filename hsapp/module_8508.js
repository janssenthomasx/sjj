/**
 * Module: module_8508
 * Original ID: 8508
 */

(e, t, i) => {

    ! function(e, t) {

        for (var i in t) e[i] = t[i]
    }(t, function(e) {

    var t = {
    };

function i(elementId) {

    if (t[elementId]) return t[elementId].exports;
    var eN_EVENT_TYPE = t[elementId] = {

        i: elementId,
        event: !1,
        exports: {
        }
};
return e[elementId].call(eN_EVENT_TYPE.exports, eN_EVENT_TYPE, eN_EVENT_TYPE.exports, i), eN_EVENT_TYPE.event = !0, eN_EVENT_TYPE.exports
}
return i.familyLoadEvent = e, i.elementEvent = t, i.selectionEvent = function(e, t, elementId) {

    i.debugWarn(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: elementId
    })
}, i.r = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, i.t = function(e, t) {

if (1 & t  &&  (e = i(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var elementId = Object.create(null);
if (i.r(elementId), Object.defineProperty(elementId, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var eN_EVENT_TYPE in e) i.selectionEvent(elementId, eN_EVENT_TYPE, function(t) {

    return e[t]
}.bind(null, eN_EVENT_TYPE));
return elementId
}, i.elementId = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return i.selectionEvent(t, "eventManagerGeneric", t), t
}, i.debugWarn = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, i.messageEvent = "", i(i.eN_EVENT_TYPE = 0)
}({

"/7QA": function(e, t, i) {

    "use strict";
    i.r(t), i.selectionEvent(t, "axios", (function() {

        return axios.eventManagerGeneric
    })), i.selectionEvent(t, "graphlib", (function() {

    return graphlib
})), i.selectionEvent(t, "math", (function() {

return math
})), i.selectionEvent(t, "brep", (function() {

return brep
})), i.selectionEvent(t, "Short", (function() {

return short
})), i.selectionEvent(t, "colorStr2Hex", (function() {

return colorStr2Hex
})), i.selectionEvent(t, "intToCssColor", (function() {

return intToCssColor
})), i.selectionEvent(t, "isNumber", (function() {

return isNumber
})), i.selectionEvent(t, "rgbToHex", (function() {

return $
})), i.selectionEvent(t, "AddGridHelper", (function() {

return addGridHelper
})), i.selectionEvent(t, "addAxis", (function() {

return addAxis
})), i.selectionEvent(t, "setUVToRenderMesh", (function() {

return setUVToRenderMesh
})), i.selectionEvent(t, "applyContentMaterialToUV", (function() {

return applyContentMaterialToUV
})), i.selectionEvent(t, "JsonData", (function() {

return jsonData
})), i.selectionEvent(t, "DBElement", (function() {

return dBElement
})), i.selectionEvent(t, "ITopoNameAndGNodeId", (function() {
})), i.selectionEvent(t, "IDBPropertyGeneric", (function() {
})), i.selectionEvent(t, "MathCommonObj", (function() {

return mathCommonObj
})), i.selectionEvent(t, "IElement", (function() {
})), i.selectionEvent(t, "IElementRelationship", (function() {
})), i.selectionEvent(t, "Element", (function() {

return element
})), i.selectionEvent(t, "getElementSerialId", (function() {

return getElementSerialId
})), i.selectionEvent(t, "elementMeta", (function() {

return elementMeta
})), i.selectionEvent(t, "Category", (function() {

return category
})), i.selectionEvent(t, "CategoryUniqueElement", (function() {

return categoryUniqueElement
})), i.selectionEvent(t, "ElementId", (function() {

return elementId
})), i.selectionEvent(t, "TDocument", (function() {

return tDocument
})), i.selectionEvent(t, "IDocument", (function() {
})), i.selectionEvent(t, "ElementClass", (function() {
})), i.selectionEvent(t, "DocSaver", (function() {

return docSaver
})), i.selectionEvent(t, "FileUtil", (function() {

return fileUtil
})), i.selectionEvent(t, "JsonUtil", (function() {

return jsonUtil
})), i.selectionEvent(t, "TmpElement", (function() {

return tmpElement
})), i.selectionEvent(t, "Transaction", (function() {

return transaction
})), i.selectionEvent(t, "TransactionGroup", (function() {

return transactionGroup
})), i.selectionEvent(t, "ModelView", (function() {

return modelView
})), i.selectionEvent(t, "GNode", (function() {

return gNode
})), i.selectionEvent(t, "GNode3d", (function() {

return gNode3d
})), i.selectionEvent(t, "GGeoNode2d", (function() {

return gGeoNode2d
})), i.selectionEvent(t, "GGroup3d", (function() {

return gGroup3d
})), i.selectionEvent(t, "GRep", (function() {

return gRep
})), i.selectionEvent(t, "GNODE_TYPE", (function() {

return gNODE_TYPE
})), i.selectionEvent(t, "GNodeKey", (function() {

return gNodeKey
})), i.selectionEvent(t, "IPointStyle", (function() {
})), i.selectionEvent(t, "ILineStyle", (function() {
})), i.selectionEvent(t, "IStyle", (function() {
})), i.selectionEvent(t, "getFaceStyle", (function() {

return getFaceStyle
})), i.selectionEvent(t, "IFaceStyle", (function() {
})), i.selectionEvent(t, "IFatLineStyle", (function() {
})), i.selectionEvent(t, "GPoint2d", (function() {

return gPoint2d
})), i.selectionEvent(t, "GPoint3d", (function() {

return gPoint3d
})), i.selectionEvent(t, "symbolTopoName", (function() {

return symbolTopoName
})), i.selectionEvent(t, "isTopoNameValid", (function() {

return isTopoNameValid
})), i.selectionEvent(t, "ITopoName", (function() {
})), i.selectionEvent(t, "symbolGNodeId", (function() {

return $t
})), i.selectionEvent(t, "ITopoNameArrField", (function() {
})), i.selectionEvent(t, "taggedGNodeIdToGeo", (function() {

return taggedGNodeIdToGeo
})), i.selectionEvent(t, "taggedTopoNameToGeo", (function() {

return taggedTopoNameToGeo
})), i.selectionEvent(t, "getGNodeIdFromGeo", (function() {

return getGNodeIdFromGeo
})), i.selectionEvent(t, "getTopoNameFromGeo", (function() {

return getTopoNameFromGeo
})), i.selectionEvent(t, "defaultTopoFind", (function() {

return defaultTopoFind
})), i.selectionEvent(t, "makeDefaultTopoFindFunc", (function() {

return makeDefaultTopoFindFunc
})), i.selectionEvent(t, "askForGNodeId", (function() {

return askForGNodeId
})), i.selectionEvent(t, "resetDBProperties", (function() {

return resetDBProperties
})), i.selectionEvent(t, "GCurve2d", (function() {

return gCurve2d
})), i.selectionEvent(t, "GCurve3d", (function() {

return gCurve3d
})), i.selectionEvent(t, "GCurves", (function() {

return gCurves
})), i.selectionEvent(t, "GEdge", (function() {

return gEdge
})), i.selectionEvent(t, "GFace", (function() {

return gFace
})), i.selectionEvent(t, "GSurface", (function() {

return gSurface
})), i.selectionEvent(t, "GBody", (function() {

return gBody
})), i.selectionEvent(t, "IGFace", (function() {
})), i.selectionEvent(t, "GMesh", (function() {

return gMesh
})), i.selectionEvent(t, "GText3d", (function() {

return gText3d
})), i.selectionEvent(t, "GRepRef", (function() {

return gRepRef
})), i.selectionEvent(t, "GEmptyNodeRef", (function() {

return $e
})), i.selectionEvent(t, "getLowLevelGnodeId", (function() {

return getLowLevelGnodeId
})), i.selectionEvent(t, "RenderGroup", (function() {

return renderGroup
})), i.selectionEvent(t, "RenderMesh", (function() {

return renderMesh
})), i.selectionEvent(t, "RenderNode", (function() {

return renderNode
})), i.selectionEvent(t, "RenderPoint", (function() {

return renderPoint
})), i.selectionEvent(t, "RenderEdge", (function() {

return renderEdge
})), i.selectionEvent(t, "EN_RNODE_TYPE", (function() {

return eN_RNODE_TYPE
})), i.selectionEvent(t, "RenderText", (function() {

return renderText
})), i.selectionEvent(t, "CameraInfo", (function() {

return cameraInfo
})), i.selectionEvent(t, "IRender", (function() {

return iRender
})), i.selectionEvent(t, "IRenderFeatures", (function() {
})), i.selectionEvent(t, "EN_RENDER_AREA", (function() {

return eN_RENDER_AREA
})), i.selectionEvent(t, "Event", (function() {

return event
})), i.selectionEvent(t, "EventManager", (function() {

return eventManager
})), i.selectionEvent(t, "EventManagerGeneric", (function() {

return eventManagerGeneric
})), i.selectionEvent(t, "IEventHandler", (function() {
})), i.selectionEvent(t, "CmdFinishedEvent", (function() {

return cmdFinishedEvent
})), i.selectionEvent(t, "ElementEvent", (function() {

return elementEvent
})), i.selectionEvent(t, "SelectionEvent", (function() {

return selectionEvent
})), i.selectionEvent(t, "MessageEvent", (function() {

return messageEvent
})), i.selectionEvent(t, "SnappeddEvent", (function() {

return snappeddEvent
})), i.selectionEvent(t, "eventManager", (function() {

return eventManager
})), i.selectionEvent(t, "HighLight", (function() {

return highLight
})), i.selectionEvent(t, "Selection", (function() {

return selection
})), i.selectionEvent(t, "EN_EVENT_TYPE", (function() {

return eN_EVENT_TYPE
})), i.selectionEvent(t, "DebugWarn", (function() {

return debugWarn
})), i.selectionEvent(t, "RayToCurve3dDistance", (function() {

return rayToCurve3dDistance
})), i.selectionEvent(t, "EN_CATEGORY_IDS", (function() {

return eN_CATEGORY_IDS
})), i.selectionEvent(t, "IFlags", (function() {
})), i.selectionEvent(t, "Flags", (function() {

return flags
})), i.selectionEvent(t, "FlagTester", (function() {

return flagTester
})), i.selectionEvent(t, "UniqueElementUtil", (function() {

return uniqueElementUtil
})), i.selectionEvent(t, "UniqueElement", (function() {

return uniqueElement
})), i.selectionEvent(t, "WorkPlane", (function() {

return workPlane
})), i.selectionEvent(t, "transact", (function() {

return transact
})), i.selectionEvent(t, "syncTransact", (function() {

return syncTransact
})), i.selectionEvent(t, "categoryInvalid", (function() {

return categoryInvalid
})), i.selectionEvent(t, "categoryModelLine", (function() {

return categoryModelLine
})), i.selectionEvent(t, "categoryModelView", (function() {

return categoryModelView
})), i.selectionEvent(t, "categoryTmpElement", (function() {

return categoryTmpElement
})), i.selectionEvent(t, "IUIView", (function() {
})), i.selectionEvent(t, "ICamera", (function() {
})), i.selectionEvent(t, "IRenderPicker", (function() {
})), i.selectionEvent(t, "IRayPickResult", (function() {
})), i.selectionEvent(t, "createModelViewGrepFunc", (function() {
})), i.selectionEvent(t, "CalculatorMgr", (function() {

return calculatorMgr
})), i.selectionEvent(t, "EN_SIMPLE_CALC_OPERATION", (function() {

return eN_SIMPLE_CALC_OPERATION
})), i.selectionEvent(t, "ISimpleCalculatorConfig", (function() {
})), i.selectionEvent(t, "SimpleCalculator", (function() {

return simpleCalculator
})), i.selectionEvent(t, "ICalculator", (function() {
})), i.selectionEvent(t, "ICalcConfig", (function() {
})), i.selectionEvent(t, "BaseCalculator", (function() {

return baseCalculator
})), i.selectionEvent(t, "PropertyId", (function() {

return propertyId
})), i.selectionEvent(t, "PropertyIdUtil", (function() {

return propertyIdUtil
})), i.selectionEvent(t, "TmpElementPainter", (function() {

return tmpElementPainter
})), i.selectionEvent(t, "IDumpLoad", (function() {
})), i.selectionEvent(t, "IJSON", (function() {
})), i.selectionEvent(t, "keyOf", (function() {

return keyOf
})), i.selectionEvent(t, "Class", (function() {
})), i.selectionEvent(t, "DocumentManager", (function() {

return documentManager
})), i.selectionEvent(t, "IDocFile", (function() {
})), i.selectionEvent(t, "unzipDocFile", (function() {

return unzipDocFile
})), i.selectionEvent(t, "ResourceCache", (function() {

return resourceCache
})), i.selectionEvent(t, "Loader", (function() {

return loader
})), i.selectionEvent(t, "Cmd", (function() {

return cmd
})), i.selectionEvent(t, "CmdManager", (function() {

return cmdManager
})), i.selectionEvent(t, "registerCmd", (function() {

return registerCmd
})), i.selectionEvent(t, "ModelCmdIds", (function() {

return modelCmdIds
})), i.selectionEvent(t, "CataLogManager", (function() {

return cataLogManager
})), i.selectionEvent(t, "ProductMeta", (function() {

return productMeta
})), i.selectionEvent(t, "globalURLTranformer", (function() {

return globalURLTranformer
})), i.selectionEvent(t, "Catalog", (function() {

return catalog
})), i.selectionEvent(t, "FamilyLoadEvent", (function() {

return familyLoadEvent
})), i.selectionEvent(t, "IDocData", (function() {
})), i.selectionEvent(t, "Unit", (function() {

return unit
})), i.selectionEvent(t, "FamilyDeleteEvent", (function() {

return familyDeleteEvent
})), i.selectionEvent(t, "ElementIdEvent", (function() {

return elementIdEvent
})), i.selectionEvent(t, "GBodyUtil", (function() {

return gBodyUtil
})), i.selectionEvent(t, "categoryForm", (function() {

return categoryForm
})), i.selectionEvent(t, "CategoryForm", (function() {

return categoryForm
})), i.selectionEvent(t, "UndoCmd", (function() {

return undoCmd
})), i.selectionEvent(t, "RedoCmd", (function() {

return redoCmd
})), i.selectionEvent(t, "ENUM_PAVE_METHOD", (function() {

return eNUM_PAVE_METHOD
})), i.selectionEvent(t, "ENUM_COLOR_MODE", (function() {

return eNUM_COLOR_MODE
})), i.selectionEvent(t, "symbolOriginUVBox", (function() {

return symbolOriginUVBox
})), i.selectionEvent(t, "EN_DOCUMENT_TYPE", (function() {

return eN_DOCUMENT_TYPE
})), i.selectionEvent(t, "sleep", (function() {

return sleep
})), i.selectionEvent(t, "doNothing", (function() {

return doNothing
})), i.selectionEvent(t, "traverseTree", (function() {

return traverseTree
})), i.selectionEvent(t, "PmMetaMgr", (function() {

return pmMetaMgr
})), i.selectionEvent(t, "getPmFileBySeekIdAsync", (function() {

return $i
})), i.selectionEvent(t, "getPmFileBySeekIdSync", (function() {

return getPmFileBySeekIdSync
})), i.selectionEvent(t, "getOssURLFile", (function() {

return getOssURLFile
})), i.selectionEvent(t, "getPmFileFromMeta", (function() {

return getPmFileFromMeta
})), i.selectionEvent(t, "EN_TRANSFORM_TYPE", (function() {

return eN_TRANSFORM_TYPE
})), i.selectionEvent(t, "Content", (function() {

return content
})), i.selectionEvent(t, "DBContent", (function() {

return dBContent
})), i.selectionEvent(t, "TransformableElement", (function() {

return transformableElement
})), i.selectionEvent(t, "DBTransformableElement", (function() {

return dBTransformableElement
})), i.selectionEvent(t, "TransformedGRepCalculator", (function() {

return transformedGRepCalculator
})), i.selectionEvent(t, "ContentGRepCalculator", (function() {

return contentGRepCalculator
})), i.selectionEvent(t, "getGrepFromGltf", (function() {

return getGrepFromGltf
})), i.selectionEvent(t, "DataStoreElement", (function() {

return dataStoreElement
})), i.selectionEvent(t, "WorkPlaneUE", (function() {

return workPlaneUE
})), i.selectionEvent(t, "GrepKeepElement", (function() {

return grepKeepElement
})), i.selectionEvent(t, "ElementCustomizedBase", (function() {

return elementCustomizedBase
})), i.selectionEvent(t, "categoryGrepKeepElement", (function() {

return categoryGrepKeepElement
})), i.selectionEvent(t, "Instance", (function() {

return instance
})), i.selectionEvent(t, "DBInstance", (function() {

return dBInstance
})), i.selectionEvent(t, "FamilyService", (function() {

return familyService
})), i.selectionEvent(t, "isFamilyServiceNeedUpdate", (function() {

return isFamilyServiceNeedUpdate
})), i.selectionEvent(t, "updateFamilyService", (function() {

return updateFamilyService
})), i.selectionEvent(t, "InstanceGRepCalculator", (function() {

return instanceGRepCalculator
})), i.selectionEvent(t, "globalModelConfig", (function() {

return globalModelConfig
}));
class elementId {

    static get INVALID() {

        return new elementId(-1)
    }
constructor(e) {

    this._id = -1, this._id = e
}
asInt() {

    return this._id
}
equals(e) {

    return !!e  &&  this._id   == =  e.asInt()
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
load(e) {

    this._id = e.id
}
}
var eN_EVENT_TYPE;
! function(e) {

    e.ELEMENT_CREATE = "element_create", e.ELEMENT_DID_UPDATE = "element_did_update", e.ELEMENT_DID_DELETE = "element_did_delete", e.ELEMENT_CLONE = "element_clone", e.SELECTION_CHANGE = "selection_change", e.SNAPPED_EVENT = "SNAPPED_EVENT", e.CAMERA_CHANGE = "camera_change", e.CAMERA_SWITCH = "camera_switch", e.CAMERA_MOVE = "camera_move", e.MESSAGE_STAUS_BAR_INFO = "message_staus_bar_info", e.MESSAGE_TOAST = "message_toast", e.MESSAGE_TOAST_URL = "message_toast_url", e.MESSAGE_NOTICE = "message_notice", e.MESSAGE_LOADING = "message_loading", e.MESSAGE_SUCCEESS = "message_success", e.MESSAGE_ERROR = "message_error", e.MESSAGE_MOUSE_TEXT1 = "message_mouse_text1", e.MESSAGE_MOUSE_TEXT2 = "message_mouse_text2", e.MESSAGE_EDIT_MODE_ENTER = "message_edit_mode_enter", e.MESSAGE_EDIT_MODE_EXIT = "message_edit_mode_exit", e.MESSAGE_POPIMG = "message_pop_img", e.DOCUMENT_CREATED = "document_created", e.DOCUMENT_OPENED = "document_opened", e.DOCUMENT_SAVED = "document_saved", e.DOCUMENT_CLOSED = "document_closed", e.FAMILY_LOAD = "family_load", e.FAMILY_DELETE = "family_delete", e.INVALID = "invalid", e.TRANSACT_COMMIT = "transact_commit", e.TRANSACT_ROLLBACK = "transact_rollback", e.PRE_SEND_CMD = "pre.send.cmd", e.POLYCURVE_EDITING = "polycurve_editing", e.CMD_FINISHED = "cmd.finished", e.CMD_ERROR = "cmd.error", e.DEBUG_WARN = "debug.warn"
}(eN_EVENT_TYPE  ||  (eN_EVENT_TYPE = {
}));
class debugWarn {

    static assert(e, t = "assert", i, elementId) {

        if (!e) {

            const e = `${
                t
            }\elementId报告人:${
            i
        }\elementId报告时间：${
        elementId
    }\elementId点击确定可debug`;
throw eventManager.dispatchEvent(new _(!0, e)), new Error(e)
}
}
static warn(e, t = "warn", i, elementId, ...eN_EVENT_TYPE) {

    if (!e) {

        const e = `${
            t
        }\elementId报告人:${
        i
    }\elementId报告时间：${
    elementId
}\elementId点击确定可debug`;
eventManager.dispatchEvent(new _(!1, e))
}
}
}
var r = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};
class eventManagerGeneric {

    constructor() {

        this._listenerMap = new Map, this._delayedEventParam = new Map
    }
globalModelConfig(e, t) {

    this._checkName(e), this._checkListener(t);
    const i = this._listenerMap.get(e);
    i ? i.includes(t) ? console.warn(`Add listener failed, listener ${
        i
    } already attached to ${
    e
}`) : i.push(t) : this._listenerMap.set(e, [t])
}
off(e, t) {

    this._checkName(e), this._checkListener(t);
    const i = this._listenerMap.get(e);
    if (i) {

        const elementId = i.findIndex((e => e   == =  t));
        if (elementId  >=  0) return i.splice(elementId, 1), void(i.length  ||  this._listenerMap.delete(e))
    }
console.warn(`Remove listener failed, listener ${
    t
} is not attached to ${
e
}`)
}
clear() {

    this._listenerMap.clear()
}
emit(e, t) {

    return r(this, void 0, void 0, (function*() {

        this._checkName(e);
        const i = this._listenerMap.get(e);
        if (i)
        for (const e of i) {

            const i = e(t);
            i instanceof Promise  &&  (yield i)
        }
}))
}
emitDelay(e, t, i = 0) {

    return r(this, void 0, void 0, (function*() {

        if (!this._delayedEventParam.has(e)) return this._delayedEventParam.set(e, t), new Promise((t => {

            setTimeout((() => r(this, void 0, void 0, (function*() {

                debugWarn.assert(this._delayedEventParam.has(e), "出错", "tiansk", "2020-11-23");
                const i = this._delayedEventParam.get(e);
                this._delayedEventParam.delete(e), yield this.emit(e, i), t()
            }))), i)
    }));
this._delayedEventParam.set(e, t)
}))
}
isListenerEmpty(e) {

    this._checkName(e);
    const t = this._listenerMap.get(e);
    return void 0   == =  t  ||  0   == =  t.length
}
_checkName(e) {

    if (!e  ||  "string"  !=  typeof e) throw new Error("Illegal event name: " + e)
}
_checkListener(e) {

    if (!(e  &&  e instanceof Function)) throw new Error("Illegal event listener: " + e)
}
}
class event {

    constructor(e, t) {

        this.eventType = e, this.data = t
    }
}
class elementEvent extends event {

    constructor(e, t) {

        super(e, t);
        const i = this.data;
        (!i  ||  i.length < 1)  &&  (this.eventType = eN_EVENT_TYPE.INVALID)
    }
}
class elementIdEvent extends event {
}
class selectionEvent extends event {

    constructor(e) {

        super(eN_EVENT_TYPE.SELECTION_CHANGE), this.data = e
    }
}
class snappeddEvent extends event {

    constructor(e) {

        super(eN_EVENT_TYPE.SNAPPED_EVENT), this.data = e
    }
}
class messageEvent extends event {
}
class g extends event {
}
class familyLoadEvent extends event {
}
class familyDeleteEvent extends event {
}
class y extends event {
}
class C extends event {

    constructor(e) {

        super(eN_EVENT_TYPE.TRANSACT_ROLLBACK, e)
    }
}
class S extends event {

    constructor(e, t) {

        super(eN_EVENT_TYPE.PRE_SEND_CMD, {

            cmdId: e,
            param: t
        })
}
}
class _ extends event {

    constructor(e, t) {

        super(eN_EVENT_TYPE.DEBUG_WARN, {

            isAssert: e,
            msg: t
        })
}
}
class M extends event {

    constructor(e, t, i) {

        super(eN_EVENT_TYPE.CMD_ERROR, {

            cmdId: t,
            param: i,
            error: e
        })
}
}
class cmdFinishedEvent extends event {

    constructor(e) {

        super(eN_EVENT_TYPE.CMD_FINISHED, {

            cmdId: e
        })
}
}
class eventManager extends eventManagerGeneric {

    addEventListener(e, t) {

        this.globalModelConfig(e, t)
    }
removeEventListener(e, t) {

    this.off(e, t)
}
dispatchEvent(e) {

    return r(this, void 0, void 0, (function*() {

        e.eventType  ! ==   eN_EVENT_TYPE.INVALID  &&  (yield this.emit(e.eventType, e.data))
    }))
}
dispatchEventDelay(e, t = 0) {

    return r(this, void 0, void 0, (function*() {

        e.eventType  ! ==   eN_EVENT_TYPE.INVALID  &&  (yield this.emitDelay(e.eventType, e.data, t))
    }))
}
}
const eventManager = new eventManager;
class flags {
}
flags.None = 0, flags.RENDER = 1, flags.GPU_SELECT = 2, flags.SNAP = 4, flags.PICK = 8, flags.FROZEN = 16, flags.EDITABLE = flags.RENDER | flags.GPU_SELECT | flags.SNAP | flags.PICK, flags.DYNAMIC = 32;
class flagTester {

    static renderable(e) {

        return (e & flags.RENDER)   == =  flags.RENDER
    }
static gpuSelectable(e) {

    return (e & flags.GPU_SELECT)   == =  flags.GPU_SELECT
}
static pickable(e) {

    return (e & flags.PICK)   == =  flags.PICK
}
static snapable(e) {

    return (e & flags.SNAP)   == =  flags.SNAP
}
static editable(e) {

    return flagTester.renderable(e)  &&  flagTester.gpuSelectable(e)
}
static frozen(e) {

    return (e & flags.FROZEN)   == =  flags.FROZEN
}
static clearFlag(e, t) {

    return e & ~t
}
static isDynamic(e) {

    return (e & flags.DYNAMIC)   == =  flags.DYNAMIC
}
static setFlag(e, t) {

    return e | t
}
static toggleFlag(e, t) {

    return e ^ t
}
static apply(e, t) {

    let i = e & t;
    return flagTester.frozen(t)  &&  (i = flagTester.setFlag(i, flags.FROZEN)), i
}
}
var gNODE_TYPE;
! function(e) {

    e[e.INVALID = -1] = "INVALID", e[e.GPoint2d = 1] = "GPoint2d", e[e.GCurve2d = 2] = "GCurve2d", e[e.GPoint3d = 3] = "GPoint3d", e[e.GCurve3d = 4] = "GCurve3d", e[e.GEdge = 5] = "GEdge", e[e.GFace = 6] = "GFace", e[e.GBody = 7] = "GBody", e[e.GGroup3d = 8] = "GGroup3d", e[e.GRep = 9] = "GRep", e[e.GMesh = 10] = "GMesh", e[e.GText3d = 11] = "GText3d", e[e.GNodeRef = 12] = "GNodeRef", e[e.GRepRef = 13] = "GRepRef", e[e.GSurface = 14] = "GSurface", e[e.GCurves = 16] = "GCurves"
}(gNODE_TYPE  ||  (gNODE_TYPE = {
}));
class gNode {

    constructor() {

        this.oldFlags = flags.EDITABLE, this.flags = flags.EDITABLE, this._style = {
        }, gNode._gID++, this.globalID = gNode._gID
}
toRenderNodeForActive(e) {

    return this.toRenderNode(e)
}
getType() {

    return debugWarn.assert(!1, "GNode应该有合法的Type！", "zhouyang", "2020-04-20"), gNODE_TYPE.INVALID
}
get canPick() {

    return (!this.parent  ||  this.parent.canPick)  &&  flagTester.pickable(this.flags)
}
set canPick(e) {

    this.flags = e ? flagTester.setFlag(this.flags, flags.PICK) : flagTester.clearFlag(this.flags, flags.PICK)
}
get canGpuPick() {

    return (!this.parent  ||  this.parent.canGpuPick)  &&  flagTester.gpuSelectable(this.flags)
}
set canGpuPick(e) {

    this.flags = e ? flagTester.setFlag(this.flags, flags.GPU_SELECT) : flagTester.clearFlag(this.flags, flags.GPU_SELECT)
}
get canSnap() {

    return (!this.parent  ||  this.parent.canSnap)  &&  flagTester.snapable(this.flags)
}
set canSnap(e) {

    this.flags = e ? flagTester.setFlag(this.flags, flags.SNAP) : flagTester.clearFlag(this.flags, flags.SNAP)
}
get visible() {

    return flagTester.renderable(this.flags)
}
set visible(e) {

    this.flags = e ? flagTester.setFlag(this.flags, flags.RENDER) : flagTester.clearFlag(this.flags, flags.RENDER)
}
get elementId() {

    let e = this;
    for (; e.parent;) e = e.parent;
    return e._refElementId
}
get doc() {

    let e = this;
    for (; e.parent;) e = e.parent;
    return null  ==  e ? void 0 : e._doc
}
get grepRenderArea() {

    return this.category.getRenderArea()
}
get category() {

    let e = this;
    for (; e.parent;) e = e.parent;
    return e.category
}
setStyle(e) {

    return Object.assign(this._style, e), this
}
getStyle() {

    const e = this._style,
    t = this.parent ? this.parent.getStyle() : {
    };
return Object.assign(t, e)
}
getFinalFlag() {

    let e = this.flags;
    if (this.parent) {

        const t = this.parent.getFinalFlag();
        e = e & ~flags.GPU_SELECT | e & t & flags.GPU_SELECT, e = e & ~flags.RENDER | e & t & flags.RENDER
    }
return e
}
toRenderNode(e) {

    if (this._renderNode) return this._renderNode;
    const t = this.discreteParams  ||  e;
    return this._renderNode = this._toRenderNodeImpl(t), this._renderNode.flags = this.getFinalFlag(), this._renderNode.setID(this.globalID), this._renderNode.gnode = this, void 0  ! ==   this.onBeforeRender  &&  (this._renderNode.onBeforeRender = this.onBeforeRender), this._renderNode.userData = this.userData, this._renderNode
}
traverse(e) {

    var t;
    e(this), null   == =  (t = this.getTraverseChildren())  ||  void 0   == =  t  ||  t.forEach((t => t.traverse(e)))
}
getTraverseChildren() {
}
find(e) {

    const t = {

        result: void 0
    };
return this._find(e, t), t.result
}
asString() {

    return this.geo  &&  this.geo.dump() ? "" + this.geo : ""
}
copyFlagsAndStyle(e) {

    return this.canGpuPick = e.canGpuPick, this.canSnap = e.canSnap, this.visible = e.visible, this._style = Object.assign({
    }, e._style), this.id = e.id, this.name = e.name, this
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
_copy(e) {

    return this.copyFlagsAndStyle(e), this
}
_find(e, t) {

    if (t.result) return;
    if (e(this)) return void(t.result = this);
    const i = this.getTraverseChildren();
    if (null  ==  i ? void 0 : i.length)
    for (const elementId of i) {

        if (t.result) return;
        elementId._find(e, t)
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

    const e = this.getSelectedElementIds();
    return this._doc.getElementsByIds(e)
}
getSelectedElementIds() {

    const e = this._selectedIds,
    t = new Set(e);
    return this._selectedGNodes.forEach((e => {

        t.add(e.elementId.asInt())
    })), [...t]
}
getActiveIds() {

    const e = this._selectedIds;
    return e.length ? e.map((e => new elementId(e))) : []
}
getActiveElements() {

    return this.getDoc().getElementsByIds(this.getActiveIds())
}
clear(e = !0) {

    if ((this._selectedIds.length  ||  this._selectedGNodes.length)  &&  (this._selectedIds.splice(0), this._selectedGNodes.splice(0), this._doc.cacheForView.cacheSelection(this), e)) {

        const e = new selectionEvent;
        eventManager.dispatchEvent(e)
    }
}
add(e, t) {

    let i = [],
    elementId = [];
    if (e.length  &&  "number"  ==  typeof e[0] ? i = [...new Set(e)].filter((e => !this._selectedIds.find((t => t   == =  e)))) : e.length  &&  e[0] instanceof gNode  &&  (elementId = [...new Set(e)].filter((e => !this._selectedGNodes.find((t => t   == =  e))))), !i.length  &&  !elementId.length) return;
    this._selectedIds.push(...i), this._selectedGNodes.push(...elementId), this._doc.cacheForView.cacheSelection(this);
    const eN_EVENT_TYPE = new selectionEvent(t);
    eventManager.dispatchEvent(eN_EVENT_TYPE)
}
delete(e, t) {

    let i = !1;
    if (e.length  &&  "number"  ==  typeof e[0])
    for (const t of e) {

        const e = this._selectedIds.indexOf(t);
        e > -1  &&  (this._selectedIds.splice(e, 1), i = !0)
    } else if (e.length  &&  e[0] instanceof gNode)
for (const t of e) {

    const e = this._selectedGNodes.indexOf(t);
    e > -1  &&  (this._selectedGNodes.splice(e, 1), i = !0)
}
if (i) {

    this._doc.cacheForView.cacheSelection(this);
    const e = new selectionEvent(t);
    eventManager.dispatchEvent(e)
}
}
reset(e, t) {

    this._doc.cacheForView.cacheSelection(this), this._selectedIds.splice(0), this._selectedGNodes.splice(0), e.length  &&  "number"  ==  typeof e[0] ? this._selectedIds.push(...new Set(e)) : e.length  &&  e[0] instanceof gNode  &&  this._selectedGNodes.push(...new Set(e)), this._doc.debugMode.logSelectedElement  &&  this.getSelectedElements()[0];
    const i = new selectionEvent(t);
    eventManager.dispatchEvent(i)
}
_onDocumentCreatedOrOpened(e) {

    selection.getInstance()._doc = e, selection.getInstance().clear()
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

    const e = [];
    return this._selectedIds.forEach((t => {

        "number"  !=  typeof t  &&  e.push(t)
    })), e
}
getActiveElementIds() {

    const e = [];
    return this._selectedIds.forEach((t => {

        "number"  ==  typeof t  &&  e.push(t)
    })), e
}
getActiveElement() {

    const e = this.getActiveElementIds()[0];
    if (void 0  ! ==   e) return this._doc.getElementById(e)
}
clear() {

    var e;
    this._selectedIds.size  &&  (this._selectedIds.clear(), null   == =  (e = this._doc)  ||  void 0   == =  e  ||  e.cacheForView.cacheHighlight(this))
}
reset(...e) {

    const t = new Set(e);
    ([...this._selectedIds].find((e => !t.has(e)))  ||  e.find((e => !this._selectedIds.has(e))))  &&  (this._selectedIds.clear(), e.forEach((e => {

        this._selectedIds.add(e)
    })), this._doc.cacheForView.cacheHighlight(this))
}
_onDocumentCreatedOrOpened(e) {

    highLight.getInstance()._doc = e, highLight.getInstance().clear()
}
_onDocumentClosed() {

    highLight.getInstance()._doc = void 0, highLight.getInstance().clear()
}
}
var eN_RNODE_TYPE, math = i("renderEdge/MM");
class rayToCurve3dDistance {

    static excute(e, t) {

        if (!(t instanceof math.Line3d)) return console.error("请添加该曲线类型"), {

            distance: Number.MAX_VALUE
        };
    const i = t;
    if (e.isParallelTo(i)) return {

        distance: Number.MAX_VALUE
    };
const elementId = e.getDirection().cross(i.getDirection()).normalize(),
eN_EVENT_TYPE = new math.Plane(math.Vector3.math(), elementId),
debugWarn = eN_EVENT_TYPE.getLine2D(e).extend(math.CONST.MODEL_MAX_LENGTH, !0).extend(math.CONST.MODEL_MAX_LENGTH, !1),
r = eN_EVENT_TYPE.getLine2D(i);
if (0   == =  math.MathAlg.PositionJudge.curveToCurve(debugWarn, r)) return {

    distance: Number.MAX_VALUE
};
const eventManagerGeneric = e.getDirection().cross(elementId),
event = new math.Plane(e.getPtAt(0), eventManagerGeneric),
elementEvent = math.MathAlg.CalculateIntersect.curveSurface(i, event),
elementIdEvent = i.getPtAt(0).subtract(e.getPtAt(0));
return {

    distance: Math.abs(elementIdEvent.dot(elementId)),
    calculatorMgr: elementEvent[0]
}
}
}! function(e) {

e[e.UNKOWN = 0] = "UNKOWN", e[e.POINT = 1] = "POINT", e[e.EDGE = 2] = "EDGE", e[e.FACE = 3] = "FACE", e[e.MESH = 4] = "MESH", e[e.GROUP = 5] = "GROUP", e[e.TEXT = 6] = "TEXT", e[e.SPRITE = 7] = "SPRITE", e[e.MODEL = 8] = "MODEL"
}(eN_RNODE_TYPE  ||  (eN_RNODE_TYPE = {
}));
class renderNode {

    constructor() {

        this.type = eN_RNODE_TYPE.UNKOWN
    }
get globalID() {

    return this._globalID
}
set globalID(e) {

    this._globalID = e
}
setVisible(e) {

    e ? this.flags = flagTester.setFlag(this.flags, flags.RENDER) : flagTester.clearFlag(this.flags, flags.RENDER)
}
setID(e) {

    this._globalID = e
}
isVisible() {

    return flagTester.renderable(this.flags)
}
canPick() {

    return flagTester.gpuSelectable(this.flags)
}
copyWorldMatrix(e) {

    this.globalMatrix = void 0, e  &&  !e.isIdentity()  &&  (this.globalMatrix = e)
}
transform(e) {

    this.globalMatrix ? this.globalMatrix = this.globalMatrix.preMultiplied(e) : this.globalMatrix = e
}
dump() {

    return {
    }
}
traverse(e) {

    e(this), this instanceof renderGroup  &&  this.children.forEach((t => {

        t.traverse(e)
    }))
}
_cloneByCtor(e) {

    const t = new e;
    return this._copyDataTo(t)
}
_copyDataTo(e) {

    const t = "style";
    for (const i of Reflect.ownKeys(this)) i   == =  t ? e[t] = Object.assign({
    }, this[t]) : "globalMatrix"   == =  i ? this.globalMatrix ? e.globalMatrix = this.globalMatrix.clone() : e.globalMatrix = void 0 : e[i] = this[i];
return e
}
}
class renderPoint extends renderNode {

    constructor() {

        super(...arguments), this.type = eN_RNODE_TYPE.POINT
    }
setColor(e) {

    this.style  &&  this.style.point  &&  (this.style.point.color = e)
}
clone() {

    return this._cloneByCtor(renderPoint)
}
dump() {

    return {

        type: this.type,
        style: this.style,
        point: {

            eventManager: this.point.eventManager,
            y: this.point.y,
            z: this.point.z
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
        points: this.points.map((e => e.map((e => ({

            eventManager: e.eventManager,
            y: e.y,
            z: e.z
        }))))),
    style: this.style
}
}
}
class renderMesh extends renderNode {

    constructor() {

        super(...arguments), this.type = eN_RNODE_TYPE.MESH
    }
setVerts(e) {

    if (e instanceof Float32Array) this._verts = e;
    else {

        this._verts = new Float32Array(3 * e.length);
        for (let t = 0; t < e.length; t++) this._verts[3 * t] = e[t].eventManager, this._verts[3 * t + 1] = e[t].y, this._verts[3 * t + 2] = e[t].z
    }
}
setIndices(e) {

    if (e instanceof Uint32Array) this._indices = e;
    else {

        this._indices = new Uint32Array(3 * e.length);
        for (let t = 0; t < e.length; t++) this._indices[3 * t] = e[t][0], this._indices[3 * t + 1] = e[t][1], this._indices[3 * t + 2] = e[t][2]
    }
}
setNormals(e) {

    if (e instanceof Float32Array) this._normals = e;
    else {

        this._normals = new Float32Array(3 * e.length);
        for (let t = 0; t < e.length; t++) this._normals[3 * t] = e[t].eventManager, this._normals[3 * t + 1] = e[t].y, this._normals[3 * t + 2] = e[t].z
    }
}
setUVs(e) {

    if (e instanceof Float32Array) this._uvs = e;
    else {

        this._uvs = new Float32Array(2 * e.length);
        for (let t = 0; t < e.length; t++) this._uvs[2 * t] = e[t].eventManager, this._uvs[2 * t + 1] = e[t].y
    }
}
getVertexes() {

    if (!this._verts) return [];
    const e = [];
    for (let t = 0; t < this._verts.length / 3; t++) e.push(new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]));
    return e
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
setColor(e) {

    this.style.face  &&  (this.style.face.color = e)
}
clone() {

    return this._cloneByCtor(renderMesh)
}
cloneDeep() {

    const e = this._cloneByCtor(renderMesh);
    return e.setVerts(Float32Array.from(this._verts  ||  [])), e.setNormals(Float32Array.from(this._normals  ||  [])), e.setUVs(Float32Array.from(this._uvs  ||  [])), e.setIndices(Uint32Array.from(this._indices  ||  [])), e
}
merge(e) {

    if (!e.getVerts().length) return;
    const t = Array.from(this._verts  ||  []),
    i = t.length / 3,
    elementId = Array.from(e.getVerts());
    t.push(...elementId);
    const eN_EVENT_TYPE = Array.from(this._normals  ||  []),
    debugWarn = Array.from(e.getNormals());
    eN_EVENT_TYPE.push(...debugWarn);
    const r = Array.from(this._uvs  ||  []),
    eventManagerGeneric = Array.from(e.getUVs());
    r.push(...eventManagerGeneric);
    const event = Array.from(this._indices  ||  []);
    let elementEvent = Array.from(e.getIndices());
    elementEvent = elementEvent.map((e => e + i)), event.push(...elementEvent), this._verts = new Float32Array(t), this._normals = new Float32Array(eN_EVENT_TYPE), this._uvs = new Float32Array(r), this._indices = new Uint32Array(event)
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
setColor(e) {

    this.style.text  &&  (this.style.text.color = e)
}
clone() {

    return this._cloneByCtor(renderText)
}
}
class renderGroup extends renderNode {

    constructor() {

        super(...arguments), this.children = [], this.type = eN_RNODE_TYPE.GROUP
    }
add(e) {

    this.children.push(e)
}
setVisible(e) {

    super.setVisible(e), this.children.forEach((t => t.setVisible(e)))
}
transform(e) {

    this.children.forEach((t => t.transform(e)))
}
dump() {

    return {

        elementId: this.elementId,
        type: this.type,
        children: this.children.map((e => e.dump()))
    }
}
clone() {

    const e = new renderGroup;
    return e.elementId = this.elementId, this.globalMatrix  &&  (e.globalMatrix = this.globalMatrix.clone()), e.setID(this.globalID), this.children.forEach((t => {

        e.add(t.clone())
    })), e
}
removeAll(e) {

    for (let t = 0; t < this.children.length; t++) this.children[t] instanceof renderGroup ? this.children[t].removeAll(e) : this.children[t] instanceof e  &&  (this.children.splice(t, 1), t--)
}
getAll(e) {

    const t = [];
    for (const i of this.children) i instanceof renderGroup ? t.push(...i.getAll(e)) : i instanceof e  &&  t.push(i);
    return t
}
}

function z(e, t) {

    return new math.Line3d(e, t, [0, 100 * math.CONST.MODEL_MAX_LENGTH])
}

function B(e, t, i) {

    if (!t.isValid()) return !1;
    const elementId = t.getCenter(),
    eN_EVENT_TYPE = t.getSize().getLength() / 2,
    debugWarn = e.getProjectedPtBy(elementId).distanceTo(elementId);
    return math.MathUtil.isNearlySmaller(debugWarn, eN_EVENT_TYPE, i)
}

function G(e, t, i) {

    const elementId = z(e, t),
    eN_EVENT_TYPE = math.MathAlg.MeshUtil.intersectLine(i, elementId);
    if (eN_EVENT_TYPE.length) return elementId.getPtAt(eN_EVENT_TYPE[0])
}
const W = {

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

function j(e = {
}) {

return e.text ? {

    text: {

        opacity: isNumber(e.text.opacity) ? e.text.opacity : W.default_style_opacity,
        size: isNumber(e.text.size) ? e.text.size : W.default_style_text_size,
        color: isNumber(e.text.color) ? e.text.color : W.default_style_text_color,
        nostroke: e.text.nostroke
    }
} : {

text: {

    opacity: W.default_style_opacity,
    size: W.default_style_text_size,
    color: W.default_style_text_color
}
}
}

function q(e = {
}) {

return e.point ? {

    point: {

        opacity: isNumber(e.point.opacity) ? e.point.opacity : W.default_style_opacity,
        size: isNumber(e.point.size) ? e.point.size : W.default_style_point_size,
        color: isNumber(e.point.color) ? e.point.color : W.default_style_point_color
    }
} : {

point: {

    opacity: W.default_style_opacity,
    size: W.default_style_point_size,
    color: W.default_style_point_color
}
}
}

function K(e = {
}) {

return e.line ? {

    line: {

        opacity: isNumber(e.line.opacity) ? e.line.opacity : W.default_style_opacity,
        color: isNumber(e.line.color) ? e.line.color : W.default_style_line_color,
        width: e.line.width ? e.line.width : W.default_style_line_width,
        dotted: !!e.line.dotted  &&  e.line.dotted,
        dashSize: e.line.dashSize ? e.line.dashSize : W.default_style_dashed_line_dash_size,
        gapSize: e.line.gapSize ? e.line.gapSize : W.default_style_dashed_line_gap_size,
        depthWrite: e.line.depthWrite,
        fatLineStyle: e.line.fatLineStyle
    }
} : {

line: {

    opacity: W.default_style_opacity,
    color: W.default_style_line_color,
    width: W.default_style_line_width,
    dotted: !1,
    dashSize: W.default_style_dashed_line_dash_size,
    gapSize: W.default_style_dashed_line_gap_size
}
}
}

function getFaceStyle(e = {
}) {

var t;
const i = Object.assign({
}, e.face);
return i  &&  (i.opacity = isNumber(i.opacity) ? i.opacity : W.default_style_opacity, i.color = null  ! ==   (t = i.color)  &&  void 0  ! ==   t ? t : W.default_style_face_color, i.texture = i.texture  ||  W.default_style_face_texture, i.depthWrite = !1  ! ==   i.depthWrite, i.doubleSide = !(!1   == =  i.doubleSide)), {

    face: i
}
}
class gCurve3d extends gNode3d {

    constructor(e) {

        super(), this.geo = e
    }
getType() {

    return gNODE_TYPE.GCurve3d
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(e) {

    return !!this.geo.transform(e)
}
intersected(e, t, i) {

    const elementId = this.geo.clone();
    if (i) {

        if (e instanceof math.Vector3) {

            const eN_EVENT_TYPE = z(e, i),
            debugWarn = rayToCurve3dDistance.excute(eN_EVENT_TYPE, elementId);
            if (debugWarn.distance < t  &&  debugWarn.calculatorMgr) return debugWarn.calculatorMgr
        }
} else if (math.MathAlg.CalculateDistance.pointToCurve3d(e, elementId) < t) {

const t = elementId.getParamAt(e);
return elementId.getPtAt(t)
}
}
clone(e) {

    return new gCurve3d(e ? this.geo.clone() : this.geo)._copy(this)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = K(this.getStyle())), this
}
getStartPt() {

    return this.geo.getStartPt()
}
getEndPt() {

    return this.geo.getEndPt()
}
_toRenderNodeImpl(e) {

    const t = this.geo.discrete(e),
    i = new renderEdge;
    return i.points = [t], i.style = K(this.getStyle()), i
}
}

function isNumber(e) {

    return e   == =  +e
}

function $([e, t, i]) {

    return (1 << 24) + (e << 16) + (t << 8) + i
}

function intToCssColor(e) {

    const t = e.toString(16);
    return `#${
        new Array(6-t.length+1).join("0")
    }${
    t
}`
}

function colorStr2Hex(e) {

    let t = e.match(/^#([0-9a-fA-renderEdge]{
        6
    })$/);
return t ? parseInt(t[1], 16) : (t = e.match(/^#([0-9a-fA-renderEdge]{
    3
})$/), t ? parseInt(t[1].split("").map((e => `${
e
}${
e
}`)).join(""), 16) : (debugWarn.warn(!1, `[pm]: parse color str ${
e
} to hex value failed`, "larry", "2020-04-13"), 16777215))
}

function addGridHelper(e, t = 10, i = 10, elementId = 4473924, eN_EVENT_TYPE = 8947848, debugWarn, r) {

    const eventManagerGeneric = [],
    event = i / 2,
    elementEvent = t / i,
    elementIdEvent = t / 2;
    for (let e = 0, t = -elementIdEvent; e  <=  i; e++, t  +=  elementEvent) {

        const i = new math.Line3d(r ? r.getPtAt(new math.Vector3(-elementIdEvent, t, 0)) : new math.Vector3(-elementIdEvent, t, 0), r ? r.getPtAt(new math.Vector3(elementIdEvent, t, 0)) : new math.Vector3(elementIdEvent, t, 0)),
        debugWarn = new math.Line3d(r ? r.getPtAt(new math.Vector3(t, -elementIdEvent, 0)) : new math.Vector3(t, -elementIdEvent, 0), r ? r.getPtAt(new math.Vector3(t, elementIdEvent, 0)) : new math.Vector3(t, elementIdEvent, 0)),
        elementEvent = e   == =  event ? elementId : eN_EVENT_TYPE;
        eventManagerGeneric.push(new gCurve3d(i).setStyle({

            line: {

                color: elementEvent
            }
    })), eventManagerGeneric.push(new gCurve3d(debugWarn).setStyle({

    line: {

        color: elementEvent
    }
}))
}
for (const t of eventManagerGeneric) t.canGpuPick = !1, t.visible = debugWarn, e.addNode(t)
}

function addAxis(e, t, i, elementId) {

    if (!t) return;
    const eN_EVENT_TYPE = [],
    debugWarn = 2e4,
    r = new math.Line3d(i ? i.getPtAt(math.Vector3.math()) : math.Vector3.math(), i ? i.getPtAt(math.Vector3.getFaceStyle(debugWarn)) : math.Vector3.getFaceStyle(debugWarn)),
    eventManagerGeneric = new math.Line3d(i ? i.getPtAt(math.Vector3.math()) : math.Vector3.math(), i ? i.getPtAt(math.Vector3.gCurve3d(debugWarn)) : math.Vector3.gCurve3d(debugWarn)),
    event = new math.Line3d(i ? i.getPtAt(math.Vector3.math()) : math.Vector3.math(), i ? i.getPtAt(math.Vector3.isNumber(debugWarn)) : math.Vector3.isNumber(debugWarn));
    if (eN_EVENT_TYPE.push(new gCurve3d(r).setStyle({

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

const e = new math.Line3d(new math.Vector3, new math.Vector3(0, -debugWarn, 0));
eN_EVENT_TYPE.push(new gCurve3d(e).setStyle({

    line: {

        color: 65280,
        dotted: !0
    }
}))
}
for (const t of eN_EVENT_TYPE) t.canGpuPick = !1, e.addNode(t)
}
const ie = 11184810;

function ne(e, t, i) {

    addGridHelper(e, 1e4, 100, ie, ie, t), addAxis(e, i)
}
const sleep = e => new Promise((t => setTimeout(t, e)));

function doNothing(...e) {
}

function traverseTree(e, t, i) {

    var elementId;
    i(e), null   == =  (elementId = t(e))  ||  void 0   == =  elementId  ||  elementId.forEach((e => traverseTree(e, t, i)))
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
registerCmd(e, t) {

    const {

        _registeredCmds: i
    } = cmdManager.getInstance();
return debugWarn.warn(void 0   == =  i.get(e), e + " have been registered!", "tiansk", "2020-04-13"), i.set(e, t), !0
}
sendCmd(e, t, i) {

    var elementId, eN_EVENT_TYPE;
    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

const {

    _registeredCmds: r
} = cmdManager.getInstance(), eventManagerGeneric = r.get(t);
if (debugWarn.assert(eventManagerGeneric, "cant find command:" + t, "tiansk", "2020-04-13"), debugWarn.assert(e.getMainDoc(), "cant getDoc", "tiansk", "2020-04-13"), !eventManagerGeneric) return !1;
if (null   == =  (elementId = this._disableCmds)  ||  void 0   == =  elementId ? void 0 : elementId.has(eventManagerGeneric.getCmdId())) return !1;
for (eventManager.dispatchEvent(new S(t, i)); this._busy;) e.actionMgr.resetAllActions(!1), yield sleep(50);
return eventManagerGeneric.clearSelection()  &&  (selection.getInstance().clear(), highLight.getInstance().clear(), null   == =  (eN_EVENT_TYPE = e.getMainDoc())  ||  void 0   == =  eN_EVENT_TYPE  ||  eN_EVENT_TYPE.updateView()), eventManagerGeneric._app = e, this._currentCmd = eventManagerGeneric, this._busy = !0, yield eventManagerGeneric.execute(i).catch((e => {

    eventManager.dispatchEvent(new M(e, t, i)), console.error(e)
})), eventManagerGeneric.onDestroy(), delete eventManagerGeneric._app, delete this._currentCmd, eventManager.dispatchEvent(new cmdFinishedEvent(t)), this._busy = !1, !0
}))
}
addDisableCmds(e) {

    this._disableCmds  ||  (this._disableCmds = new Set), e.forEach((e => this._disableCmds.add(e)))
}
clearDisableCmds(e) {

    this._disableCmds  &&  (e ? e.forEach((e => this._disableCmds.delete(e))) : this._disableCmds.clear(), 0   == =  this._disableCmds.size  &&  delete this._disableCmds)
}
}

function registerCmd(e) {

    return t => {

        const i = new t;
        i._cmdId = e, cmdManager.getInstance().registerCmd(e, i)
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
execute(e) {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

this.executeSync(e)
}))
}
executeSync(e) {
}
onDestroy() {
}
}
var de = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
};
let undoCmd = class extends cmd {

    executeSync() {

        this.getCurrentDoc().transactionMgr.undo(), this.getCurrentDoc().updateView()
    }
};
undoCmd = de([registerCmd(modelCmdIds.CMD_UNDO)], undoCmd);
let redoCmd = class extends cmd {

    executeSync() {

        this.getCurrentDoc().transactionMgr.redo(), this.getCurrentDoc().updateView()
    }
};

function ge(e, t) {

    return !("CALC_GRep"  ! ==   t  &&  "visible"  ! ==   t  &&  "internalVisible"  ! ==   t  &&  "CALC_INVISIBLE"  ! ==   t  ||  !e.shouldShowInViewStatic())
}
redoCmd = de([registerCmd(modelCmdIds.CMD_REDO)], redoCmd);
class me {

    constructor(e) {

        this._doc = e, this._added = new Set, this._deleted = new Set, this._modified = new Set, this._modifiedProperties = new Map
    }
onElementsAdded(e) {

    e.forEach((e => this._added.add(e)))
}
onElementsUpdated(e) {

    e.forEach((e => this._modified.add(e.id.asInt())))
}
onElementsDeleted(e) {

    e.forEach((e => this._deleted.add(e)))
}
clear() {

    this._added.clear(), this._modified.clear(), this._modifiedProperties.clear(), this._deleted.clear()
}
collectUsedIds(e) {

    [...this._added, ...this._deleted].forEach((t => e.add(t.id.asInt()))), [...this._modifiedProperties.keys()].forEach((t => e.add(t)))
}
getModifiedElements() {

    const e = new Set;
    return this._added.forEach((t => e.add(t.id.asInt()))), this._modified.forEach((t => e.add(t))), e
}
getModifiedDatasToRegenerate() {

    const e = new Map;
    this._added.forEach((t => {

        if (!t.shouldShowInPropertyGraphStatic()) return;
        const i = t.db.ownKeys();
        let elementId = e.get(t.id.asInt());
        elementId  ||  (elementId = [], e.set(t.id.asInt(), elementId)), i.forEach((e => elementId.push(e)))
    })), this._modified.forEach((t => {

    const i = this._doc.getElementById(t);
    if (debugWarn.assert(i, "ele为空？", "tiansk", "2020-04-13"), !i.shouldShowInPropertyGraphStatic()) return;
    const elementId = Object.keys(i.db._cachedNewData);
    if (elementId.length) {

        let t = e.get(i.id.asInt());
        t  ||  (t = [], e.set(i.id.asInt(), t)), elementId.forEach((e => t.push(e)))
    }
}));
const t = [];
for (const [i, eN_EVENT_TYPE] of e) t.push({

    id: new elementId(i),
    modifiedKeys: eN_EVENT_TYPE
});
return t
}
commit() {

    if (this._compress(), this.isEmpty()) return !1;
    const e = [];
    return this._modifiedProperties.clear(), this._modified.forEach((t => {

        const i = this._doc.getElementById(t);
        debugWarn.assert(i, "修改的Element为空", "tiansk", "2020-04-13");
        const elementId = i.db.getModified();
        !i.isTemporary()  &&  elementId  &&  elementId.length  &&  (this._modifiedProperties.set(t, elementId), e.push({

            element: i,
            modifiedKeys: elementId.map((e => e.propertyName))
        })), i.db.commit()
})), this._added.forEach((e => e.db.commit())), this.updateDependencyGraph(), this._updateViewCache(), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added].map((e => ({

element: e
}))))), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, e)), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted].map((e => ({

element: e
}))))), !0
}
merge(e) {

    const t = new Set([...e._added]),
    i = new Set([...e._deleted]),
    elementId = new Map;
    e._modifiedProperties.forEach(((e, t) => elementId.set(t, e)));
    for (const e of [...this._added]) debugWarn.assert(!t.has(e), "不可能发生", "tiansk", "2020-04-24"), i.has(e) ? (this._added.delete(e), i.delete(e)) : elementId.delete(e.id.asInt());
    for (const e of [...this._deleted]) debugWarn.assert(!t.has(e)  &&  !i.has(e)  &&  !elementId.has(e.id.asInt()), "不可能发生", "tiansk", "2020-04-24");
    for (const [e, eN_EVENT_TYPE] of this._modifiedProperties)
    if ([...t].find((t => t.id.asInt()   == =  e))) debugWarn.assert(!1, "不可能发生", "tiansk", "2020-04-24");
    else if (elementId.has(e)) elementId.get(e).forEach((e => {

        const t = eN_EVENT_TYPE.find((t => t.propertyName   == =  e.propertyName));
        t ? t.newValue = e.newValue : eN_EVENT_TYPE.push(e)
    })), elementId.delete(e);
else if ([...i].find((t => t.id.asInt()   == =  e))) {

    this._modifiedProperties.delete(e);
    const t = [...i].find((t => t.id.asInt()   == =  e));
    eN_EVENT_TYPE.forEach((({

        propertyName: e,
        oldValue: i
    }) => {

    t.db._db[e] = i
}))
}
t.forEach((e => this._added.add(e))), i.forEach((e => this._deleted.add(e))), elementId.forEach(((e, t) => {

    this._modifiedProperties.set(t, e)
})), this._modified.clear(), this._modifiedProperties.forEach(((e, t) => this._modified.add(t)))
}
updateDependencyGraph() {

    this._compress();
    const e = [...this._added].filter((e => !!this._doc.getElementById(e.id))),
    t = [];
    this._modified.forEach((e => {

        const i = this._doc.getElementById(e);
        debugWarn.assert(i, "修改的Element为空?", "tiansk", "2020-04-13"), t.push(i)
    })), this._doc.cacheForElementsGraph.onElementsAdded(e), this._doc.cacheForElementsGraph.onElementsUpdated(t), this._doc.cacheForElementsGraph.onElementsDeleted([...this._deleted])
}
rollback() {

    return this._handleElementsFromDB("delete", ...this._added), this._handleElementsFromDB("add", ...this._deleted), this._modified.forEach((e => {

        const t = this._doc.getElementById(e);
        t  &&  t.db.rollBack()
    })), !0
}
reverseAndExcute(e = !0) {

    this._reverse(), this._execute(e)
}
revert() {

    const e = this._doc.elementMgr;
    this._deleted.forEach((t => e.add(t))), this._doc.transactionMgr.getTransactionCache().onElementsAdded([...this._deleted]), this._doc.deleteElementsById(...[...this._added].map((e => e.id)));
    for (const [e, t] of this._modifiedProperties) {

        const i = this._doc.getElementById(e);
        debugWarn.assert(i, "element为空？", "tiansk", "2020-04-13");
        for (const {

            oldValue: e,
            propertyName: elementId
        } of t) i.db[elementId] = e
}
}
isEmpty() {

    return !this._added.size  &&  !this._deleted.size  &&  !this._modified.size
}
_compress() {

    for (const e of this._added) this._modified.has(e.id.asInt())  &&  (e.db.commit(), this._modified.delete(e.id.asInt()));
    for (const e of this._deleted) this._modified.has(e.id.asInt())  &&  (e.db.rollBack(), this._modified.delete(e.id.asInt()));
    this._deleted.forEach((e => {

        this._added.has(e)  &&  (this._deleted.delete(e), this._added.delete(e))
    }))
}
_updateViewCache() {

    const e = new Set;
    for (const [t, i] of this._modifiedProperties) {

        const elementId = this._doc.getElementById(t);
        debugWarn.assert(elementId, "element为空？", "tiansk", "2020-04-13"), i.find((({

            propertyName: e
        }) => ge(elementId, e)))  &&  e.add(elementId)
}
this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, [...e]), this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added]), this._doc.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted])
}
_execute(e = !0) {

    this._handleElementsFromDB("add", ...this._added);
    const t = [];
    for (const [e, i] of this._modifiedProperties) {

        const elementId = this._doc.getElementById(e);
        debugWarn.assert(elementId, "element为空？", "tiansk", "2020-04-13"), t.push({

            element: elementId,
            modifiedKeys: i.map((e => e.propertyName))
        });
    for (const e of i) debugWarn.assert(void 0   == =  elementId.db._cachedNewData[e.propertyName], "数据没有提交？", "tiansk", "2020-04-13"), elementId.db._db[e.propertyName] = e.newValue
}
this._handleElementsFromDB("delete", ...this._deleted), this.updateDependencyGraph(), this._updateViewCache(), e  &&  (eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CREATE, [...this._added].map((e => ({

    element: e
}))))), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, t)), eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_DID_DELETE, [...this._deleted].map((e => ({

element: e
}))))))
}
_reverse() {

    const e = [...this._added],
    t = [...this._deleted];
    this._added.clear(), this._deleted.clear(), e.forEach((e => this._deleted.add(e))), t.forEach((e => this._added.add(e)));
    for (const [e, t] of this._modifiedProperties) {

        const i = this._doc.getElementById(e);
        debugWarn.assert(i, "element为空？", "tiansk", "2020-04-13");
        for (const e of t)[e.oldValue, e.newValue] = [e.newValue, e.oldValue]
    }
}
_handleElementsFromDB(e, ...t) {

    const i = this._doc.elementMgr;
    t.forEach((t => {

        debugWarn.warn(!t.db.isTransient(), "数据没有入库？", "tiansk", "2020-04-13"), "add"   == =  e ? i.add(t) : i.delete(t)
    }))
}
}
var fe;
! function(e) {

    e.EN_NOT_STARTED = "not-started", e.EN_STARTED = "started", e.EN_COMMITTED = "committed", e.EN_ROLLED_BACK = "rolled_back"
}(fe  ||  (fe = {
}));
class ye {

    constructor(e, t) {

        this.doc = e, this._status = fe.EN_NOT_STARTED, this.doc = e, this.name = t, this.start()
    }
start() {

    var e;
    return this._status = fe.EN_STARTED, "__root__"   == =  this.name  ||  (null   == =  (e = this.doc.transactionMgr.getLastLeafTranGroup(!0))  ||  void 0   == =  e  ||  e.clearRedoList(), this.parent = this.doc.transactionMgr.getCurrentTransactionGroup(), debugWarn.assert(this.parent, "没有找到transactionGroup", "tiansk", "202-04-29"), this.parent.startTransaction(this)), !0
}
getStatus() {

    return this._status
}
isGroup() {

    return !1
}
commit() {

    return this._status = fe.EN_COMMITTED, !0
}
rollBack() {

    return this._status = fe.EN_ROLLED_BACK, !0
}
}
class transaction extends ye {

    constructor(e, t) {

        super(e, t), this.doc = e, this.canUndo = !0, this.undoRedoEntity = new me(e)
    }
commit() {

    return this.dontSendCommitEvent  ||  eventManager.dispatchEvent(new y(eN_EVENT_TYPE.TRANSACT_COMMIT, this.name)), this.undoRedoEntity.commit()  ||  this.parent.popTransaction(this), super.commit(), !0
}
rollBack() {

    return this.undoRedoEntity.rollback(), this.parent.popTransaction(this), super.rollBack(), !0
}
reverseAndExcute() {

    this.undoRedoEntity.reverseAndExcute()
}
merge(e) {

    return this.undoRedoEntity.merge(e.undoRedoEntity), this
}
isGroup() {

    return !1
}
collectUsedIds(e) {

    this.undoRedoEntity.collectUsedIds(e)
}
}

function Se(e) {

    debugWarn.assert(!(e instanceof Promise), "只能调同步方法", "tiansk", "2021-06-01")
}
var _e = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};

function Me(e, t) {

    const i = selection.getInstance().getSelectedElementIds();
    if (i.length) {

        const elementId = e.undoRedoEntity.getModifiedElements();
        i.find((e => elementId.has(e)))  &&  selection.getInstance().reset(i, null  ==  t ? void 0 : t.selectionEventParam)
    }
if ((null  ==  t ? void 0 : t.dontUpdateView)  ||  e.doc.updateView(), null  ==  t ? void 0 : t.mergeToLastTransaction) {

    const t = e.parent;
    debugWarn.assert(t, "事务没有parant?", "tiansk", "2020-08-03");
    const i = t.undoList.length,
    elementId = t.undoList[i - 2],
    eN_EVENT_TYPE = t.undoList[i - 1];
    elementId instanceof transaction  &&  eN_EVENT_TYPE   == =  e  &&  (elementId.merge(eN_EVENT_TYPE), t.undoList.splice(i - 1, 1))
}
}

function ve(e, t, i) {

    (null  ==  i ? void 0 : i.dontConsoleError)  ||  console.error(e), t.rollBack(), (null  ==  i ? void 0 : i.dontUpdateView)  ||  t.doc.updateView(), t.doc.cacheForElementsGraph.clear(), t.doc.cacheForElementsGraph.onElementsAdded(t.doc.filterElements()), eventManager.dispatchEvent(new C(e.message  ||  "错误"))
}

function Ee(e, t, i) {

    let elementId;
    e.debugMode.showTransactionTime  &&  (elementId = Date.now());
    const eN_EVENT_TYPE = new transaction(e, t);
    return eN_EVENT_TYPE.canUndo = !(null  ==  i ? void 0 : i.cantUndo), [elementId, eN_EVENT_TYPE]
}

function transact(e, t, i, elementId) {

    return _e(this, void 0, void 0, (function*() {

        const [eN_EVENT_TYPE, debugWarn] = Ee(e, t, elementId);
        try {

            let t;
            const eN_EVENT_TYPE = i();
            if (eN_EVENT_TYPE instanceof Promise  &&  (yield eN_EVENT_TYPE.catch((e => {

                (null  ==  elementId ? void 0 : elementId.dontConsoleError)  ||  console.error(e), t = e.message
            }))), t) throw new Error(t);
        if ((null  ==  elementId ? void 0 : elementId.notRegenerate)  ||  (yield e.regenerate(!(null  ==  elementId ? void 0 : elementId.dontConsoleError)).catch((e => {

            (null  ==  elementId ? void 0 : elementId.dontConsoleError)  ||  console.error(e), t = e.message
        }))), t) throw new Error(t);
    return debugWarn.dontSendCommitEvent = null  ==  elementId ? void 0 : elementId.dontLogToTranscription, debugWarn.commit(), Me(debugWarn, elementId), !0
} catch (e) {

ve(e, debugWarn, elementId)
} finally {

e.debugMode.showTransactionTime  &&  eN_EVENT_TYPE  &&  Date.now()
}
return !1
}))
}

function syncTransact(e, t, i, elementId) {

    const [eN_EVENT_TYPE, debugWarn] = Ee(e, t, elementId);
    try {

        return Se(i()), (null  ==  elementId ? void 0 : elementId.notRegenerate)  ||  Se(e.syncRegenerate(!(null  ==  elementId ? void 0 : elementId.dontConsoleError))), debugWarn.commit(), Me(debugWarn, elementId), !0
    } catch (e) {

    ve(e, debugWarn, elementId)
} finally {

e.debugMode.showTransactionTime  &&  eN_EVENT_TYPE  &&  Date.now()
}
return !1
}
var we = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};
let Pe = class extends cmd {

    clearSelection() {

        return !1
    }
execute(e) {

    return we(this, void 0, void 0, (function*() {

        if (void 0   == =  e) yield this._deleteSelection();
        else {

            const t = this.getCurrentDoc();
            yield transact(t, "delete element", (() => {

                t.deleteElementsById(e)
            }))
    }
}))
}
_deleteSelection() {

    return we(this, void 0, void 0, (function*() {

        const e = selection.getInstance().getSelectedElementIds();
        if (!e.length) return;
        const t = this.getCurrentDoc(),
        i = [];
        let elementId = !0;
        t.getElementsByIds(e).forEach((e => {

            e.canBeDeleted() ? i.push(e.id) : elementId = !1
        })), i.length  &&  (selection.getInstance().clear(), highLight.getInstance().clear(), yield transact(t, "删除", (() => {

        this.getCurrentDoc().deleteElementsById(...i)
    })))
}))
}
};

function resetDBProperties(e, t) {

    for (const i of t) {

        const t = e.getElementById(i.elementId);
        if (i.propertyName.startsWith("CALC_")) t.db[i.propertyName] = i.dumpedProperty;
        else {

            const e = t.newEmptyDB();
            e.commit();
            const elementId = {
            };
        elementId[i.propertyName] = i.dumpedProperty, e.load(elementId);
        const eN_EVENT_TYPE = e[i.propertyName];
        debugWarn.assert(void 0  ! ==   eN_EVENT_TYPE, "找不到修改的值", "tiansk", "2020-05-20"), t.db[i.propertyName] = eN_EVENT_TYPE
    }
}
}
Pe = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([registerCmd(modelCmdIds.CMD_DELETE_ELEMENT)], Pe);
let be = class extends cmd {

    clearSelection() {

        return !1
    }
execute(e) {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

const t = selection.getInstance().getSelectedElementIds()[0];
if (void 0   == =  e[0].elementId  &&  void 0   == =  t) return;
const i = this.getCurrentDoc();
yield transact(i, "create variable element", (() => {

    resetDBProperties(i, e.map((e => ({

        elementId: e.elementId  ||  t,
        propertyName: e.propertyName,
        dumpedProperty: e.dumpedProperty
    }))))
}))
}))
}
};
be = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([registerCmd(modelCmdIds.CMD_RESET_DB_PROPERTY)], be);
let Ae = class extends cmd {

    executeSync() {

        return function(e, t, i, elementId) {

            function eN_EVENT_TYPE(e) {

                return e instanceof i ? e : new i((function(t) {

                    t(e)
                }))
        }
    return new(i  ||  (i = Promise))((function(t, i) {

        function debugWarn(e) {

            try {

                eventManagerGeneric(elementId.next(e))
            } catch (e) {

            i(e)
        }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {
}))
}
};
Ae = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([registerCmd(modelCmdIds.CMD_CANCLE_CURRENT_CMD)], Ae);
var eNUM_PAVE_METHOD, eNUM_COLOR_MODE, brep = i("poG8"),
short = i("KZCZ"),
graphlib = i("zyDN"),
Re = i("zr5I"),
axios = i.elementId(Re);
(function(e) {

    e.REPEAT = "repeat", e.STRETCH = "stretch"
})(eNUM_PAVE_METHOD  ||  (eNUM_PAVE_METHOD = {
})),
function(e) {

    e.texture = "texture", e.color = "color", e.blend = "blend"
}(eNUM_COLOR_MODE  ||  (eNUM_COLOR_MODE = {
}));
const symbolOriginUVBox = Symbol("symbolOriginUVBox");
class Ne {

    toMaterialObjByFaceStyle(e) {

        var t, i, elementId, eN_EVENT_TYPE, debugWarn, r;
        return {

            seekId: "",
            version: e.version,
            align: e.align,
            tileSize_x: e.tileSizeX  ||  1,
            tileSize_y: e.tileSizeY  ||  1,
            colorMode: null  ! ==   (t = e.colorMode)  &&  void 0  ! ==   t ? t : "color",
            color: null  ! ==   (i = e.color)  &&  void 0  ! ==   i ? i : 16777215,
            textureUrl: null  ! ==   (elementId = e.texture)  &&  void 0  ! ==   elementId ? elementId : "",
            offsetX: null  ! ==   (eN_EVENT_TYPE = e.offsetX)  &&  void 0  ! ==   eN_EVENT_TYPE ? eN_EVENT_TYPE : 0,
            offsetY: -(null  ! ==   (debugWarn = e.offsetY)  &&  void 0  ! ==   debugWarn ? debugWarn : 0),
            rotation: null  ! ==   (r = e.rotation)  &&  void 0  ! ==   r ? r : 0,
            scaleX: e.scaleX  ||  1,
            scaleY: e.scaleY  ||  1,
            normalParams: e.normalMap ? [{

                    textureUrl: e.normalMap
                }] : void 0,
        fit: "stretch"   == =  e.paveMethod  ||  void 0,
        isTransparent: !1
    }
}
getUvTransformByFaceStyle(e, t) {

    const i = this.toMaterialObjByFaceStyle(t);
    return this._getUvTransformByMaterialObj(e, i)
}
getLocalToWorldUVTransformRTS(e) {

    var t;
    const {

        rotation: i,
        offsetX: elementId,
        offsetY: eN_EVENT_TYPE,
        tileSize_x: debugWarn,
        tileSize_y: r,
        scaleX: eventManagerGeneric,
        scaleY: event,
        flipX: elementEvent,
        flipY: elementIdEvent
    } = e, selectionEvent = 1 / (debugWarn * eventManagerGeneric) * (elementEvent ? -1 : 1), snappeddEvent = 1 / (r * event) * (elementIdEvent ? -1 : 1), messageEvent = new math.Matrix3;
return (null   == =  (t = e.version)  ||  void 0   == =  t ? void 0 : t.includes("diy")) ? (messageEvent.applyTranslate({

    eventManager: -elementId,
    y: -eN_EVENT_TYPE
}), messageEvent.applyRotate(math.Vector2.math(), -i * Math.PI / 180), messageEvent.applyScale(math.Vector2.math(), {

eventManager: selectionEvent,
y: snappeddEvent
})) : (messageEvent.applyRotate(math.Vector2.math(), -i * Math.PI / 180), messageEvent.applyTranslate({

eventManager: -elementId,
y: -eN_EVENT_TYPE
}), messageEvent.applyScale(math.Vector2.math(), {

eventManager: selectionEvent,
y: snappeddEvent
})), messageEvent
}
_getUvTransformByMaterialObj(e, t) {

    const {

        srcUvBox: i,
        alignType: elementId
    } = e, eN_EVENT_TYPE = i.max.eventManager - i.min.eventManager, debugWarn = i.max.y - i.min.y, r = {

    eventManager: 0,
    y: 0
};
"topLeft"   == =  elementId ? (r.eventManager = -i.min.eventManager, r.y = -i.max.y) : (r.eventManager = -i.min.eventManager, r.y = -i.min.y);
const eventManagerGeneric = math.Matrix3.makeTranslate(r),
{

    rotation: event,
    tileSize_x: elementEvent,
    tileSize_y: elementIdEvent,
    fit: selectionEvent
} = t;
return t.rotation = -event, selectionEvent  &&  (t.scaleX = eN_EVENT_TYPE / elementEvent, t.scaleY = debugWarn / elementIdEvent), this.getLocalToWorldUVTransformRTS(t).multiply(eventManagerGeneric)
}
}

function setUVToRenderMesh(e, t, i, elementId, eN_EVENT_TYPE = !1, debugWarn = !0) {

    const r = e  &&  e.getBirthVersion()  ||  0,
    eventManagerGeneric = [];
    if (t instanceof Float32Array)
    for (let e = 0; e < t.length; e  +=  2) eventManagerGeneric.push({

        eventManager: t[e],
        y: t[e + 1]
    });
else t.forEach((([e, t]) => eventManagerGeneric.push({

    eventManager: e,
    y: t
})));
elementId[symbolOriginUVBox] = new math.Box2(eventManagerGeneric), eN_EVENT_TYPE  ||  function(e, t, i = !0, elementId = 1) {

    if (null  ==  t ? void 0 : t.version) {

        const i = new math.Box2(e),
        elementId = (new Ne).getUvTransformByFaceStyle({

            srcUvBox: i,
            alignType: t.align
        }, t);
    return e.forEach((e => {

        const t = new math.Vector2(e).transform(elementId);
        e.eventManager = t.eventManager, e.y = t.y
    })), !0
}
const eN_EVENT_TYPE = (null  ==  t ? void 0 : t.rotation)  ||  0,
debugWarn = (null  ==  t ? void 0 : t.tileSizeX)  ||  1,
r = (null  ==  t ? void 0 : t.tileSizeY)  ||  1,
eventManagerGeneric = (null  ==  t ? void 0 : t.paveMethod)  ||  eNUM_PAVE_METHOD.REPEAT,
event = (null  ==  t ? void 0 : t.offsetX)  ||  0,
elementEvent = (null  ==  t ? void 0 : t.offsetY)  ||  0,
elementIdEvent = (null  ==  t ? void 0 : t.scaleX)  ||  1,
selectionEvent = (null  ==  t ? void 0 : t.scaleY)  ||  1,
snappeddEvent = new math.Box2(e);
let messageEvent = debugWarn,
g = r;
const familyLoadEvent = snappeddEvent.getSize();
eventManagerGeneric   == =  eNUM_PAVE_METHOD.STRETCH  &&  (messageEvent = familyLoadEvent.eventManager, g = familyLoadEvent.y);
const familyDeleteEvent = new math.Matrix3;
i  &&  familyDeleteEvent.applyTranslate(snappeddEvent.min.reverse()), familyDeleteEvent.applyScale(math.Vector2.math(), {

    eventManager: 1 / (elementIdEvent * messageEvent),
    y: 1 / (selectionEvent * g)
});
let y = new math.Vector2(event / (elementIdEvent * messageEvent), elementEvent / (selectionEvent * g));
if (0   == =  elementId  &&  (y = new math.Vector2(elementIdEvent * messageEvent, selectionEvent * g)), eN_EVENT_TYPE % 360) {

    const e = math.MathUtil.degreeToRadius(eN_EVENT_TYPE);
    familyDeleteEvent.applyRotate(math.Vector2.math(), e), y.rotate(math.Vector2.math(), e)
}(event  ||  elementEvent)  &&  (0   == =  elementId ? familyDeleteEvent.applyTranslate({

eventManager: event / y.eventManager,
y: elementEvent / y.y
}) : familyDeleteEvent.applyTranslate(y)), !familyDeleteEvent.isIdentity()  &&  e.forEach((e => {

const t = new math.Vector2(e).transform(familyDeleteEvent);
e.eventManager = t.eventManager, e.y = t.y
}))
}(eventManagerGeneric, i, debugWarn, r), elementId.setUVs(eventManagerGeneric)
}
const applyContentMaterialToUV = (e, t = 0, i = 1, elementId = 1, eN_EVENT_TYPE = eNUM_PAVE_METHOD.REPEAT, debugWarn = 0, r = 0) => {

    const eventManagerGeneric = (() => {

        const t = new math.Box2;
        for (const i of e) t.expandByPoint(new math.Vector2(i[0], i[1]));
        return t
    })();
let event = i,
elementEvent = elementId;
if (eN_EVENT_TYPE   == =  eNUM_PAVE_METHOD.STRETCH) {

    const e = eventManagerGeneric.getSize();
    event = e.eventManager, elementEvent = e.y
}
const elementIdEvent = {

    eventManager: (eventManagerGeneric.min.eventManager + eventManagerGeneric.max.eventManager) / 2,
    y: (eventManagerGeneric.min.y + eventManagerGeneric.max.y) / 2
},
selectionEvent = t * Math.PI / 180;
for (const t of e) {

    const e = new math.Vector2(t[0], t[1]);
    e.eventManager  -=  debugWarn, e.y  -=  r;
    const i = math.Matrix3.makeRotate(elementIdEvent, selectionEvent);
    e.transform(i), e.eventManager  /=  event, e.y  /=  elementEvent, t[0] = e.eventManager, t[1] = e.y
}
return e
};
class jsonData {

    constructor() {

        this.json = {
        }
}
dump() {

    return this.json
}
load(e) {

    return this.json = Object.assign({
    }, e), this
}
set(e, t) {

    this.json[e] = t
}
get(e) {

    return this.json[e]
}
delete(e) {

    delete this.json[e]
}
clone() {

    const e = Object.assign({
    }, this.json),
t = new jsonData;
return t.json = e, t
}
}
class propertyId {

    constructor(e, t) {

        this.eleId = e, this.propertyName = t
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

    static genId(e, t, i) {

        const elementId = e.getElementById(t);
        return debugWarn.assert(elementId, "element不存在", "tiansk", "2020-04-13"), debugWarn.assert(i in elementId.db, "属性不存在", "tiansk", "2020-04-13"), new propertyId(elementId.id, i)
    }
static addIdToArrIfExist(e, t, i, elementId) {

    const eN_EVENT_TYPE = e.getElementById(t);
    return !(!eN_EVENT_TYPE  ||  !eN_EVENT_TYPE.db  ||  (elementId.push(new propertyId(eN_EVENT_TYPE.id, i)), 0))
}
}
class gPoint3d extends gNode3d {

    constructor(e) {

        super(), this.geo = e
    }
getType() {

    return gNODE_TYPE.GPoint3d
}
getBoundingBox() {

    const e = this.geo.clone();
    return new math.Box3([e])
}
transform(e) {

    return !!this.geo.transform(e)
}
clone(e) {

    return new gPoint3d(e ? this.geo.clone() : this.geo)._copy(this)
}
intersected(e, t, i) {

    const elementId = this.geo.clone();
    if (!i) return e.sqDistanceTo(elementId) < 5 * t ? elementId : void 0;
    if (e instanceof math.Vector3) {

        const eN_EVENT_TYPE = z(e, i);
        return math.MathAlg.CalculateDistance.pointToCurve3d(elementId, eN_EVENT_TYPE) < t ? elementId : void 0
    }
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = q(this.getStyle())), this
}
_toRenderNodeImpl() {

    const e = new renderPoint;
    return e.point = this.geo, e.style = q(this.getStyle()), e
}
}
class gCurves extends gNode3d {

    constructor(e, t) {

        super(), this.geo = e, this.edges = t
    }
getType() {

    return gNODE_TYPE.GCurves
}
getBoundingBox() {

    const e = new math.Box3;
    return this.geo.forEach((t => e.union(t.getBoundingBox()))), e
}
transform(e) {

    return this.geo.forEach((t => t.transform(e))), !0
}
intersected(e, t, i) {
}
clone(e) {

    return new gCurves(this.geo.map((t => e ? t.clone() : t)), this.edges)._copy(this)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = K(this.getStyle())), this
}
_toRenderNodeImpl(e) {

    const t = new renderEdge;
    return t.points = this.geo.map((t => t.discrete(e))), t.style = K(this.getStyle()), t
}
}
class gFace extends gNode3d {

    constructor(e, t) {

        super(), this.geo = e, this.gbody = t, this.parent = t
    }
getType() {

    return gNODE_TYPE.GFace
}
setInternalGRep(e) {

    this._internalGRep = e
}
getTopoGEdges() {

    return this.gbody ? this.gbody.edgeList.filter((e => !!e.geo.getFaces().find((e => e.tag   == =  this.geo.tag)))) : []
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(e) {

    const t = this.geo;
    return t.setSurface(t.getSurface().transform(e)), !!t
}
getFinalPlane() {

    const e = this.geo.getSurface().clone();
    if (e.isPlane()) return this.geo.getSameDirWithSurface()  ||  e.reverse(), e
}
intersected(e, t, i) {

    const elementId = this.geo;
    if (!i) return brep.alg.BrepPositionJudge.isPtInFace(e, elementId, t) ? e : void 0;
    const eN_EVENT_TYPE = z(e, i);
    if (B(eN_EVENT_TYPE, this.getBoundingBox(), t)) try {

        const e = elementId.getSurface(),
        i = math.MathAlg.CalculateIntersect.curveSurface(eN_EVENT_TYPE, e);
        if (!i.length) return;
        return i.find((e => brep.alg.BrepPositionJudge.isPtInFace(e, elementId, t)  &&  eN_EVENT_TYPE.containsProjectedPt(e)))
    } catch (t) {

    const elementId = this.toRenderNode();
    if (!(elementId instanceof renderMesh)) return;
    return G(e, i, {

        vertices: [...elementId.getVerts()],
        faces: [...elementId.getIndices()],
        normals: [...elementId.getNormals()],
        uvs: [...elementId.getUVs()]
    })
}
}
clone() {

    if (!this.gbody) {

        const e = new gFace(this.geo);
        return e._copy(this), e
    }
throw new Error("cant implement")
}
toRenderNodeForActive(e) {

    if (this._renderNode  &&  this._renderNode instanceof renderMesh) return this._renderNode.cloneDeep();
    const t = new renderMesh;
    try {

        const i = this.geo.tessellate(!1, e),
        {

            vertices: elementId,
            faces: eN_EVENT_TYPE,
            normals: debugWarn,
            uvs: r
        } = i.mesh;
    if (t.setVerts(elementId.map((([e, t, i]) => ({

        eventManager: e,
        y: t,
        z: i
    })))), eN_EVENT_TYPE  &&  t.setIndices(eN_EVENT_TYPE), debugWarn  &&  t.setNormals(debugWarn.map((([e, t, i]) => ({

    eventManager: e,
    y: t,
    z: i
})))), r) {

const e = this.getStyle().face;
setUVToRenderMesh(this.doc, r, e, t)
}
} catch (e) {

console.error(e), debugWarn.warn(!1, "invalid gface", "", "")
}
return t.style = getFaceStyle(this.getStyle()), t.userData = this.userData, t
}
setStyle(e) {

    var t, i, elementId, eN_EVENT_TYPE;
    if (super.setStyle(e), this._renderNode) {

        const e = null   == =  (t = this._renderNode.style.face)  ||  void 0   == =  t ? void 0 : t.tileSizeX,
        debugWarn = null   == =  (i = this._renderNode.style.face)  ||  void 0   == =  i ? void 0 : i.tileSizeY;
        if (e  ||  debugWarn) this.clearRenderNode();
        else {

            const t = this.getStyle(),
            i = null   == =  (elementId = t.face)  ||  void 0   == =  elementId ? void 0 : elementId.tileSizeX,
            r = null   == =  (eN_EVENT_TYPE = t.face)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.tileSizeY;
            e   == =  i  &&  debugWarn   == =  r  ||  this._renderNode.traverse((e => {

                e instanceof renderMesh  &&  setUVToRenderMesh(this.doc, e.getUVs(), t.face, e)
            })), this._renderNode.style = getFaceStyle(t)
    }
}
return this
}
_toRenderNodeImpl(e) {

    if (this._internalGRep) {

        this._internalGRep.elementId = this.elementId;
        const e = this._internalGRep.toRenderNode();
        return e.traverse((e => {

            if (e instanceof renderGroup) return;
            const t = ++gNode._gID;
            e.setID(t), e.gnode = this
        })), e
}
return this.toRenderNodeForActive(e)
}
}
class gEdge extends gNode3d {

    constructor(e, t) {

        super(), this.geo = e, this.gbody = t, this.parent = t
    }
getType() {

    return gNODE_TYPE.GEdge
}
getTopoFaces() {

    return this.gbody ? this.gbody.faceList.filter((e => !!e.geo.getEdges().find((e => e.tag   == =  this.geo.tag)))) : []
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(e) {

    const t = this.geo;
    return t.setCurve(t.getCurve().transform(e)), !!t
}
intersected(e, t, i) {

    const elementId = this.geo.getCurve().clone();
    if (i) {

        if (e instanceof math.Vector3) {

            const eN_EVENT_TYPE = z(e, i),
            debugWarn = rayToCurve3dDistance.excute(eN_EVENT_TYPE, elementId);
            if (debugWarn.distance < t  &&  debugWarn.calculatorMgr) return debugWarn.calculatorMgr
        }
} else if (math.MathAlg.CalculateDistance.pointToCurve3d(e, elementId) < t) return e
}
clone() {

    if (!this.gbody) {

        const e = new gEdge(this.geo);
        return e._copy(this), e
    }
throw new Error("cant implement")
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = K(this.getStyle())), this
}
getStartPt() {

    return this.geo.getStartVertex().getPoint().clone()
}
getEndPt() {

    return this.geo.getEndVertex().getPoint().clone()
}
_toRenderNodeImpl(e) {

    const t = this.geo.getCurve().discrete(e),
    i = new renderEdge;
    return i.points = [t], i.style = K(this.getStyle()), i
}
}
class gGroup3d extends gNode3d {

    constructor() {

        super(...arguments), this._children = []
    }
getType() {

    return gNODE_TYPE.GGroup3d
}
addNode(e) {

    e.parent = this, this._children.push(e)
}
transform(e) {

    for (const t of this._children)
    if (!t.transform(e)) return !1;
    return !0
}
removeNodeByglobalID(e) {

    for (let t = 0; t < this._children.length; t++) {

        if (this._children[t].globalID   == =  e) return this._children.splice(t, 1), !0;
        if (this.children[t] instanceof gGroup3d  &&  this.children[t].removeNodeByglobalID(e)) return !0
    }
return !1
}
addNodes(...e) {

    e.forEach((e => this.addNode(e)))
}
addPoint3d(e) {

    const t = new gPoint3d(e);
    return this.addNode(t), t
}
addCurve3d(e) {

    const t = new gCurve3d(e);
    return this.addNode(t), t
}
addGFace(e, t) {

    const i = new gFace(e);
    return void 0  ! ==   t  &&  (i.id = t), this.addNode(i), i
}
addGEdge(e, t) {

    const i = new gEdge(e);
    return void 0  ! ==   t  &&  (i.id = t), this.addNode(i), i
}
addGCurves(e) {

    const t = new gCurves(e);
    return this.addNode(t), t
}
isEmpty() {

    return this._children.length < 1
}
getBoundingBox() {

    const e = new math.Box3;
    return this._children.forEach((t => {

        const i = t.getBoundingBox();
        i.isValid()  &&  e.union(i)
    })), e
}
intersected(e, t, i) {

    for (const elementId of this._children) {

        const eN_EVENT_TYPE = elementId.intersected(e, t, i);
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

    let e = "";
    return this._children.forEach((t => {

        e  +=  t.asString() + "\elementId"
    })), e
}
clone() {

    return (new gGroup3d)._copy(this)
}
clearRenderNode() {

    this.children.forEach((e => e.clearRenderNode())), this._renderNode = void 0
}
_toRenderNodeImpl(e) {

    const t = new renderGroup;
    return this.elementId  &&  (t.elementId = this.elementId.asInt()), this._children.forEach((i => {

        const elementId = i.toRenderNode(e);
        t.add(elementId)
    })), t.setID(this.globalID), t
}
_copy(e, t) {

    return super._copy(e), e._children.forEach((e => this.addNode(e.clone(t)))), this
}
get children() {

    return this._children
}
}

function getLowLevelGnodeId(e) {

    if (e.includes("|")) {

        const t = e.indexOf("|"),
        i = e.substring(t + 1);
        return debugWarn.assert(t > -1, "gnode id error", "tiansk", "2022-06-01"), "~" + i
    }
if (e.includes(".")) {

    const t = e.indexOf("."),
    i = e.substring(t + 1);
    return debugWarn.assert(t > -1, "gnode id error", "tiansk", "2022-06-01"), Number.parseInt(i, 10)
}
}
class $e extends gNode {

    constructor(e, t) {

        super(), this._gnode = e, this._matrix = t, this._path = [], this.visible = e.visible, this.disableGNodeRenderFeature = e.disableGNodeRenderFeature, this.userData = e.userData, this.flags = e.flags
    }
getPath() {

    return this._path
}
getElementPath() {

    return this._path.map((e => Number.parseInt(e.split("@")[0], 10)))
}
setPath(e) {

    this._path = e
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
transform(e) {

    return !0
}
getBoundingBox() {

    return new math.Box3
}
intersected(e, t, i) {

    let elementId, eN_EVENT_TYPE;
    if (this._matrix) {

        const t = this._matrix.inversed();
        debugWarn.assert(t, "矩阵无法求逆?", "tiansk", "2020-08-20"), elementId = e.transformed(t), eN_EVENT_TYPE = i.vecTransformed(t)
    } else elementId = e, eN_EVENT_TYPE = i;
const r = this._gnode.intersected(elementId, t, eN_EVENT_TYPE);
return this._matrix ? null  ==  r ? void 0 : r.transform(this._matrix) : r
}
clone() {

    throw new Error("cant clone")
}
getCurve3ds(e = !1) {

    const t = [],
    i = this._gnode;
    return i.getType()   == =  gNODE_TYPE.GCurve3d ? t.push(i.geo) : i.getType()   == =  gNODE_TYPE.GEdge ? t.push(i.geo.getCurve()) : e  ||  i.getType()  ! ==   gNODE_TYPE.GCurves  ||  t.push(...i.geo), this._matrix  &&  !this._matrix.isIdentity() ? t.map((e => e.transformed(this._matrix))) : t
}
getFinalPlane() {

    const e = this.getOriginGNode();
    if (!e.isGFace()) return;
    const t = e.getFinalPlane();
    return this._matrix ? null  ==  t ? void 0 : t.transform(this._matrix) : t
}
getSurface() {

    let e;
    const t = this._gnode;
    return t.getType()   == =  gNODE_TYPE.GFace ? e = t.geo.getSurface() : t.getType()   == =  gNODE_TYPE.GSurface  &&  (e = t.geo), e  &&  this._matrix  &&  !this._matrix.isIdentity() ? e.transformed(this._matrix) : e
}
_toRenderNodeImpl(e) {

    const t = this.getOriginGNode().toRenderNode(e);
    if (!this._matrix) return t;
    const i = t.clone();
    return i.transform(this._matrix), i
}
}
class gRepRef extends gNode3d {

    static makeGNodeToGRepRef(e, t) {

        const i = new gRep;
        return i.addNode(e), new gRepRef(i, t)
    }
static create(e, t, i) {

    const elementId = new gRepRef(e, null  ==  i ? void 0 : i.matrix, null  ==  i ? void 0 : i.gemptyNodeFilter, null  ==  i ? void 0 : i.overriddenStyle);
    return elementId._curPathId = t.asInt(), (null  ==  i ? void 0 : i.key)  &&  (elementId._key = i.key), elementId
}
constructor(e, t, i, elementId) {

    super(), this._grep = e, this._matrix = t, this._gemptyNodeFilter = i, this._overriddenStyle = elementId, this._curPathId = -1, this._key = "0", this._emptyNodes = new Map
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

    const e = this._grep.getBoundingBox();
    if (!this._matrix  ||  this._matrix.isIdentity()) return e;
    const t = e.getCornerPts().map((e => e.transform(this._matrix)));
    return new math.Box3(t)
}
transform(e) {

    return this._matrix ? this._matrix.preMultiply(e) : this._matrix = e, !0
}
intersected(e, t, i) {

    for (const elementId of this.getTraverseChildren()) {

        const eN_EVENT_TYPE = elementId.intersected(e, t, i);
        if (eN_EVENT_TYPE) return eN_EVENT_TYPE
    }
}
clone() {

    const e = new gRepRef(this._grep, this._matrix);
    return e._curPathId = this._curPathId, e._key = this._key, e
}
_toRenderNodeImpl() {

    const e = new renderGroup;
    this._emptyNodes.clear();
    const t = this._grep.toRenderNode();
    return t.traverse((i => {

        var elementId, eN_EVENT_TYPE, r, eventManagerGeneric, event, elementEvent, elementIdEvent;
        if (i instanceof renderGroup) return;
        let selectionEvent = this._matrix,
        snappeddEvent = i.gnode;
        debugWarn.assert(snappeddEvent, "没有找到gnode", "tiansk", "2020-08-19");
        const messageEvent = [`${
                this._curPathId>-1?this._curPathId:null  == = (elementId=this.elementId) || void 0  == = elementId?void 0:elementId.asInt()
            }@${
            this._key
        }`];
if (snappeddEvent instanceof $e) {

    messageEvent.push(...snappeddEvent.getPath());
    const e = snappeddEvent.getMatrix();
    e  &&  (selectionEvent = selectionEvent ? selectionEvent.multiplied(e) : e), snappeddEvent = snappeddEvent.getOriginGNode()
}
const g = new $e(snappeddEvent, selectionEvent);
if (g.id = `~${
    messageEvent.join("|")
}.${
snappeddEvent.id
}`, g.setPath(messageEvent), g.parent = this, this._gemptyNodeFilter  &&  !this._gemptyNodeFilter(g)) return;
this._emptyNodes.set(g.globalID, g), g.parent = this;
const familyLoadEvent = i.clone();
if (familyLoadEvent.setID(g.globalID), familyLoadEvent.gnode = g, t.userData = i.userData, this._matrix  &&  familyLoadEvent.transform(this._matrix), this._overriddenStyle) try {

    const e = JSON.parse(JSON.stringify(familyLoadEvent.style));
    (null   == =  (eN_EVENT_TYPE = this._overriddenStyle)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.point)  &&  (e.point = e.point  ||  {
    }, Object.assign(e.point, null   == =  (r = this._overriddenStyle)  ||  void 0   == =  r ? void 0 : r.point)), (null   == =  (eventManagerGeneric = this._overriddenStyle)  ||  void 0   == =  eventManagerGeneric ? void 0 : eventManagerGeneric.line)  &&  (e.line = e.line  ||  {
}, Object.assign(e.line, null   == =  (event = this._overriddenStyle)  ||  void 0   == =  event ? void 0 : event.line)), (null   == =  (elementEvent = this._overriddenStyle)  ||  void 0   == =  elementEvent ? void 0 : elementEvent.face)  &&  (e.face = e.face  ||  {
}, Object.assign(e.face, null   == =  (elementIdEvent = this._overriddenStyle)  ||  void 0   == =  elementIdEvent ? void 0 : elementIdEvent.face)), familyLoadEvent.style = e
} catch (e) {
}
e.add(familyLoadEvent)
})), e.setID(this.globalID), e
}
}
class gRep extends gGroup3d {

    constructor() {

        super(...arguments), this.enableRenderFeature = !0, this.wireOnlySameAsWhite = !1
    }
static get empty() {

    return new gRep
}
get grepRenderArea() {

    var e;
    return null  ! ==   (e = this._selfRenderArea)  &&  void 0  ! ==   e ? e : super.grepRenderArea
}
set grepRenderArea(e) {

    this._selfRenderArea = e
}
getType() {

    return gNODE_TYPE.GRep
}
set elementId(e) {

    this._refElementId = e
}
get elementId() {

    return this._refElementId
}
set doc(e) {

    this._doc = e
}
get doc() {

    return this._doc
}
set category(e) {

    this._category = e
}
get category() {

    return this._category
}
set wireframeStyle(e) {

    this._wireframeStyle = e
}
get wireframeStyle() {

    return this._wireframeStyle
}
getGNodeById(e, t) {

    var i;
    if ("string"  !=  typeof e  ||  !e.startsWith("~")  ||  !t) return this.find((t => t.id   == =  e));
    const elementId = e.substring(1),
    [eN_EVENT_TYPE, debugWarn] = elementId.split(".");
    if (!eN_EVENT_TYPE  ||  !debugWarn) return;
    const r = Number.parseInt(debugWarn, 10),
    eventManagerGeneric = eN_EVENT_TYPE.split("|").map((e => {

        const [t, i] = e.split("@");
        return {

            id: Number.parseInt(t, 10),
            key: i
        }
}));
if (Number.isNaN(r)  ||  !eventManagerGeneric.length) return;
let event, elementEvent = this;
for (; elementEvent  &&  eventManagerGeneric.length;) {

    const e = elementEvent.children.find((e => e.getType()   == =  gNODE_TYPE.GRepRef  &&  e.getCurPath()   == =  eventManagerGeneric[0].id  &&  e.getKey()   == =  eventManagerGeneric[0].key));
    e ? (elementEvent = e.getOriginGRep(), event = (null  ! ==   (i = e.getMatrix())  &&  void 0  ! ==   i ? i : new math.Matrix4).multiplied(event  ||  new math.Matrix4), eventManagerGeneric.shift()) : elementEvent = void 0
}
const elementIdEvent = null  ==  elementEvent ? void 0 : elementEvent.find((e => e.id   == =  r));
if (!elementIdEvent) return;
const selectionEvent = new $e(elementIdEvent, event);
selectionEvent.id = e;
const snappeddEvent = elementId.split("|");
return selectionEvent.setPath(snappeddEvent), selectionEvent
}
clone(e) {

    return (new gRep)._copy(this, e)
}
getBoundingBox() {

    return this._cachedBbx  ||  (this._cachedBbx = super.getBoundingBox()), this._cachedBbx
}
_copy(e, t) {

    return super._copy(e, t), this.elementId = e.elementId, this.category = e.category, this
}
}

function et(e) {

    return e  &&  e.dump instanceof Function  &&  e.load instanceof Function
}

function tt(e) {

    const t = typeof e;
    return "number"   == =  t  ||  "string"   == =  t  ||  "boolean"   == =  t ? e : et(e) ? e.dump() : ((Array.isArray(e)  ||  e instanceof Map  ||  e instanceof Set  ||  !e)  &&  (console.error("未支持的BD数据类型", e), debugWarn.assert(!1, "未支持的BD数据类型", "zhouyag", "2020-05-14")), e)
}
var it;
! function(e) {

    e[e.INVALID = 0] = "INVALID", e[e.NUMBER = 1] = "NUMBER", e[e.STRING = 2] = "STRING", e[e.BOOLEAN = 3] = "BOOLEAN", e[e.I_DUMP_LOAD = 4] = "I_DUMP_LOAD", e[e.ARRAY = 5] = "ARRAY"
}(it  ||  (it = {
}));
const mathCommonObj = Symbol("MathCommonObj");
class st {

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

    Object.keys(this._cachedNewData).forEach((e => {

        this[e] = this._db[e]
    })), this.commit()
}
isTransient() {

    return !!Object.keys(this._cachedNewData).length
}
commit() {

    Object.keys(this._cachedNewData).forEach((e => {

        this._db[e] = this._cachedNewData[e]
    })), this._clearCache()
}
getModified() {

    const e = [];
    return Object.keys(this._cachedNewData).forEach((t => {

        const i = {
        };
    i.propertyName = t, i.oldValue = this._db[t], i.newValue = this._cachedNewData[t], e.push(i)
})), e
}
dump() {

    return this._dumpData(this._db)
}
load(e) {

    const t = this;
    for (const i of this.ownKeys())
    if (!i.startsWith("_")  &&  !i.startsWith("CALC_")  &&  void 0  ! ==   e[i]  &&  null  ! ==   e[i])
    if (Array.isArray(this[i])) t[i] = this._loadArray(e, i);
    else if (this[i] instanceof Map) t[i] = this._loadMap(e, i);
    else if (this[i] instanceof Set) t[i] = this._loadSet(e, i);
    else if (et(this[i])) {

        const elementId = new this[i].constructor;
        elementId.load(e[i]), t[i] = elementId
    } else {

    if (this[i]   == =  mathCommonObj) {

        const elementId = math.Loader.load(e[i]);
        t[i] = elementId;
        continue
    }
t[i] = e[i]
}
}
dumpWithCache() {

    const e = this._dumpData(this._db),
    t = this._dumpData(this._cachedNewData);
    return Object.assign(e, t)
}
clone() {

    const e = new this.constructor;
    return e.load(this.dump()), e
}
_dumpData(e = {
}) {

const t = new this.constructor,
i = {
};
for (const elementId of Object.keys(e))
if (!elementId.startsWith("_")  &&  !elementId.startsWith("CALC_"))
if (Array.isArray(e[elementId])) {

    const eN_EVENT_TYPE = this._dumpArray(e[elementId]),
    debugWarn = this._dumpArray(t[elementId]);
    if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
    i[elementId] = eN_EVENT_TYPE
} else if (e[elementId] instanceof Map) {

const eN_EVENT_TYPE = this._dumpMap(e[elementId]),
debugWarn = this._dumpMap(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
i[elementId] = eN_EVENT_TYPE
} else if (e[elementId] instanceof Set) {

const eN_EVENT_TYPE = this._dumpSet(e[elementId]),
debugWarn = this._dumpSet(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
i[elementId] = eN_EVENT_TYPE
} else {

const eN_EVENT_TYPE = tt(e[elementId]),
debugWarn = tt(t[elementId]);
if (JSON.stringify(eN_EVENT_TYPE)   == =  JSON.stringify(debugWarn)) continue;
i[elementId] = eN_EVENT_TYPE
}
return i
}
_dumpArray(e) {

    const t = [...e];
    for (let e = 0; e < t.length; ++e) {

        const i = t[e];
        t[e] = i instanceof Array ? this._dumpArray(i) : tt(i)
    }
return t
}
_loadArray(e, t) {

    if (0   == =  e[t].length) return [];
    const i = this._db[t][0].constructor,
    elementId = this._db[t][0],
    eN_EVENT_TYPE = et(this._db[t][0]),
    debugWarn = e[t].map((e => {

        if (eN_EVENT_TYPE) {

            const t = new i;
            return t.load(e), t
        }
    return elementId   == =  mathCommonObj ? math.Loader.load(e) : e
}));
return debugWarn
}
_dumpMap(e) {

    const t = [...e];
    for (let e = 0; e < t.length; ++e) {

        const i = this._dumpArray(t[e]);
        t[e] = i
    }
return this._dumpArray(t)
}
_loadMap(e, t) {

    let i, elementId;
    debugWarn.assert(this._db[t].size > 0, "DB数据需要提供初始值", "zhouyang", "2020-05-14");
    for (const e of this._db[t].values()) {

        i = e.constructor, elementId = et(e);
        break
    }
const eN_EVENT_TYPE = new Map;
for (const r of e[t]) {

    r instanceof Array  ||  (console.error("未支持的BD数据类型", r), debugWarn.assert(!1, "未支持的BD数据类型", "zhouyang", "2020-05-14"));
    const e = r[0];
    let t = r[1];
    if (elementId) {

        const e = new i;
        e.load(t), t = e
    }
eN_EVENT_TYPE.set(e, t)
}
return eN_EVENT_TYPE
}
_dumpSet(e) {

    const t = [...e];
    return this._dumpArray(t)
}
_loadSet(e, t) {

    let i, elementId;
    debugWarn.assert(this._db[t].size > 0, "DB数据需要提供初始值", "zhouyang", "2020-05-14");
    for (const e of this._db[t].values()) {

        i = e.constructor, elementId = et(e);
        break
    }
const eN_EVENT_TYPE = new Set;
for (let debugWarn of e[t]) {

    if (elementId) {

        const e = new i;
        e.load(debugWarn), debugWarn = e
    }
eN_EVENT_TYPE.add(debugWarn)
}
return eN_EVENT_TYPE
}
_clearCache() {

    Object.keys(this._cachedNewData).forEach((e => {

        delete this._cachedNewData[e]
    })), this._cachedNewData = {
}
}
}
class dBElement extends st {

    constructor() {

        super(...arguments), this.id = elementId.INVALID, this.name = "", this.invalidInfo = "", this.jsonData = new jsonData, this.CALC_CachedData = null, this.CALC_GRep = gRep.empty, this.CALC_BodiesForToponame = null, this.topoNameToGNodeIdMap = new Map([
            ["", ""]
        ]), this.CALC_RegisteredCalculators = void 0, this.visible = !0, this.internalVisible = !0, this.CALC_INVISIBLE = new Set
}
setJsonData(e, t) {

    const i = this.jsonData.clone();
    i.set(e, t), this.jsonData = i
}
deleteJsonData(e) {

    const t = this.jsonData.clone();
    t.delete(e), this.jsonData = t
}
getJsonData(e) {

    return this.jsonData.get(e)
}
genPropertyId(e) {

    return debugWarn.assert(e in this  &&  "string"  ==  typeof e, "属性不存在 -- " + e, "tiansk", "2020-04-13"), propertyIdUtil.genId(this.getDoc(), this.id, e)
}
}
var eN_RENDER_AREA, eN_CATEGORY_IDS;
(function(e) {

    e[e.BASE = 0] = "BASE", e[e.MODEL = 1] = "MODEL", e[e.ACTIVE = 2] = "ACTIVE", e[e.SELECTION = 3] = "SELECTION", e[e.OVERLAY = 4] = "OVERLAY", e[e.___COUNT = 5] = "___COUNT"
})(eN_RENDER_AREA  ||  (eN_RENDER_AREA = {
})),
function(e) {

    e.INVALID = "invalid", e.MODEL_LINE = "MODEL_LINE", e.INSTANCE = "INSTANCE", e.TMP = "TMP", e.WORK_PLANE_UE = "work_plane_ue", e.USER_DATA_UE = "user_dta_ue", e.MODEL_VIEW = "model_view", e.UNIQUE_ELEMENT = "unique_element"
}(eN_CATEGORY_IDS  ||  (eN_CATEGORY_IDS = {
}));
const lt = new Map;
class category {

    constructor(e = eN_CATEGORY_IDS.INVALID) {

        this.id = e, this._defaultStyle = {
        }, lt.set(e, this)
}
setStyle(e = {
}) {

Object.assign(this._defaultStyle, e)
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
class dt {
}

function getElementSerialId(e) {

    return e._meta_.ctor
}
dt.canCreate = !1;
class calculatorMgr {

    constructor() {

        this._registeredCalculators = new Map
    }
static getInstance() {

    return calculatorMgr.instance  ||  (calculatorMgr.instance = new calculatorMgr), calculatorMgr.instance
}
collectCalculators(e) {

    return this._getCalculators(e)
}
registerElementCalculator(e, t) {

    let i = this._getCalculators(e);
    i  ||  (i = new Map, this._registeredCalculators.set(getElementSerialId(e), i));
    const elementId = t.getOutputProperty(),
    eN_EVENT_TYPE = i.get(elementId);
    return debugWarn.warn(void 0   == =  eN_EVENT_TYPE, `${
        e.name
    }.${
    elementId
} will overwite eventManagerGeneric existing calculator`, "tiansk", "2020-04-13"), i.set(elementId, t), !0
}
unregisterElementCalculator(e, t) {

    const i = this._getCalculators(e);
    if (!i) return !1;
    const elementId = t.getOutputProperty(),
    eN_EVENT_TYPE = i.get(elementId);
    return debugWarn.assert(eN_EVENT_TYPE   == =  t, `${
        e.name
    }.${
    elementId
} unregister failed!`, "tiansk", "2020-04-13"), i.delete(elementId), !0
}
_getCalculators(e) {

    return this._registeredCalculators.get(getElementSerialId(e))
}
}
class element {

    constructor() {

        debugWarn.assert(dt.canCreate, `请使用pm.app.document.create(${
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
set id(e) {

    this._db.id = e
}
get name() {

    return this._db.name
}
set name(e) {

    this._db.name = e
}
get visible() {

    return this._db.visible
}
set visible(e) {

    this._db.visible = e
}
get internalVisible() {

    return this._db.internalVisible
}
set internalVisible(e) {

    this._db.internalVisible = e
}
set invalidInfo(e) {

    this._db.invalidInfo = e
}
get invalidInfo() {

    return this._db.invalidInfo
}
isElementVisible(e) {

    return void 0  ! ==   e ? !this._db.CALC_INVISIBLE.has(e) : this.visible  &&  this.internalVisible  &&  0   == =  this._db.CALC_INVISIBLE.size
}
isElementCustomizedVisible(e) {

    return void 0  ! ==   e ? !this._db.CALC_INVISIBLE.has(e) : 0   == =  this._db.CALC_INVISIBLE.size
}
setCustomizedVisible(e, t) {

    if (t) {

        if (this.db.CALC_INVISIBLE.has(e)) {

            const t = new Set(this.db.CALC_INVISIBLE);
            t.delete(e), this._db.CALC_INVISIBLE = t
        }
} else if (!this.db.CALC_INVISIBLE.has(e)) {

const t = new Set(this.db.CALC_INVISIBLE);
t.add(e), this._db.CALC_INVISIBLE = t
}
}
isTemporary() {

    return !1
}
isVisibleAsInstance() {

    return !0
}
asyncOnLoad() {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

this.onLoad()
}))
}
getGNodesWhenSelected() {

    const e = [],
    t = this.getGRep();
    return null  ==  t  ||  t.traverse((t => {

        let i, elementId = t;
        t.getType()   == =  gNODE_TYPE.GNodeRef  &&  (elementId = t.getOriginGNode(), i = t.getMatrix());
        const eN_EVENT_TYPE = [];
        elementId.getType()   == =  gNODE_TYPE.GCurve3d ? eN_EVENT_TYPE.push(elementId.geo) : elementId.getType()   == =  gNODE_TYPE.GEdge ? eN_EVENT_TYPE.push(elementId.geo.getCurve()) : elementId.getType()   == =  gNODE_TYPE.GCurves ? eN_EVENT_TYPE.push(...elementId.geo) : elementId.getType()   == =  gNODE_TYPE.GSurface  &&  elementId.geo.getLoops().forEach((e => e.forEach((e => eN_EVENT_TYPE.push(e))))), i ? eN_EVENT_TYPE.forEach((t => e.push(t.transformed(i)))) : e.push(...eN_EVENT_TYPE)
    })), [new gCurves(e)]
}
getGNodesWhenActive() {

    return this.getGNodesWhenSelected()
}
onLoad() {
}
newEmptyDB() {

    const e = this.__createElementDB();
    return e.commit(), e
}
registerCalculator(...e) {

    if (!e.length) return !1;
    let t;
    return t = this._db.CALC_RegisteredCalculators ? new Map(this._db.CALC_RegisteredCalculators.entries()) : new Map, e.forEach((e => t.set(e.getOutputProperty(), e))), this._db.CALC_RegisteredCalculators = t, !0
}
getRegisteredCalculator(e) {

    var t;
    return null   == =  (t = this._db.CALC_RegisteredCalculators)  ||  void 0   == =  t ? void 0 : t.get(e)
}
unRegisterCalculator(e) {

    if (!this._db.CALC_RegisteredCalculators) return !0;
    const t = new Map(this._db.CALC_RegisteredCalculators);
    return t.delete(e), this._db.CALC_RegisteredCalculators = t, !0
}
getCalculatorInstances() {

    const e = this._collectClassCalculators(),
    t = new Map,
    i = e.map((e => e.clone()));
    this._db.CALC_RegisteredCalculators  &&  i.push(...this._db.CALC_RegisteredCalculators.values());
    for (const e of i) e.init(this.db), t.set(e.getOutputProperty(), e);
    return [...t.values()]
}
markDirty() {

    const e = this._db.dump();
    this._db.load(e)
}
markGRepDirty() {

    this._db.CALC_GRep = new gRep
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

    var e;
    return !this.isTemporary()  &&  !!(null   == =  (e = this.constructor._meta_)  ||  void 0   == =  e ? void 0 : e.save)
}
reportDependency() {

    return [void 0, void 0]
}
updateForWeakParentDeletion(e) {
}
getGRep() {

    const e = this.db.CALC_GRep;
    if (!e.elementId) {

        e.elementId = this.id, e.doc = this.getDoc(), e.category = this.category;
        const t = e.getStyle();
        e.setStyle(this.category.getStyle()), e.setStyle(t)
    }
return e
}
setGRep(e) {

    return e.elementId = this.id, e.doc = this.getDoc(), e.category = this.category, e.isEmpty()  ||  e.setStyle(this.category.getStyle()), this.db.CALC_GRep   == =  e  &&  e.clearRenderNode(), this.db.CALC_GRep = e, this.db.CALC_GRep.category = this.category, !0
}
canBeMoved() {

    return !1
}
canBeRotated() {

    return !1
}
translate(e) {

    return !1
}
transform(e) {

    return !1
}
rotate(e, t, i) {

    const elementId = math.Matrix4.makeRotate(e, t, i);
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
    const e = this.getDoc().create(this.constructor);
    eventManager.dispatchEvent(new elementEvent(eN_EVENT_TYPE.ELEMENT_CLONE, [{

            element: e,
            srcElement: this
        }]));
const t = this._db.dumpWithCache(),
i = this.reportAttributesToIgnoreOnCopy();
debugWarn.assert(i.has(element._reportCopyFunctionCalledSymbol), "reportRelatedElementsToIgnore中未调用父类此方法！", "zhouyang", "2020-04-23"), i.delete(element._reportCopyFunctionCalledSymbol);
for (const e of i) debugWarn.assert(t[e], "Element不存在此属性", "zhouyang", "2020-04-23"), delete t[e];
return e.db.load(t), e
}
reportAttributesToIgnoreOnCopy() {

    const e = new Set;
    return e.add(element._reportCopyFunctionCalledSymbol), e.add("id"), e
}
getCachedData() {

    return this._db.CALC_CachedData
}
setCachedData(e) {

    this._db.CALC_CachedData = e
}
getSerialId() {

    return getElementSerialId(this.constructor)
}
_collectClassCalculators() {

    const e = [];
    let t = this.__proto__;
    for (; e.push(t.constructor), t.constructor  ! ==   element;) t = t.__proto__;
    e.reverse();
    const i = new Map;
    for (const t of e) {

        const e = calculatorMgr.getInstance().collectCalculators(t);
        if (e)
        for (const [t, elementId] of e) i.set(t, elementId)
    }
return [...i.values()]
}
}
element._reportCopyFunctionCalledSymbol = Symbol("reportCopyFunctionCalledSymbol"), element._meta_ = {

    ctor: ""
};
const mt = new Map;

function elementMeta(e, t, i = !0) {

    return function(e) {

        const t = new e,
        i = Object.keys(t).filter((e => !e.startsWith("_")));
        i.forEach((t => {

            Object.defineProperty(e.prototype, t, {

                set(e) {

                    const i = this._doc;
                    if (this.id  &&  this.id.isValid()) {

                        const e = i.getElementById(this.id);
                        e  &&  (e.isTemporary()  ||  (i.checkIfCanModifyDoc(), i.transactionMgr.getTransactionCache().onElementsUpdated([e])), ge(e, t)  &&  i.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_UPDATE, [e]))
                    }
                this._cachedNewData[t] = e
            },
        get() {

            return void 0  ! ==   this._cachedNewData[t] ? this._cachedNewData[t] : this._db[t]
        }
})
}))
}(t), elementId => {

debugWarn.assert(!mt.has(e), e + " already registered", "tiansk", "2020-06-01"), elementId.prototype.__createElementDB = () => new t, mt.set(e, elementId), elementId._meta_ = {

    save: i,
    ctor: e
}
}
}
class categoryUniqueElement extends category {

    constructor(e) {

        super(e  ||  eN_CATEGORY_IDS.UNIQUE_ELEMENT)
    }
}
const Ct = new categoryUniqueElement;
var St, _t = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};

function Mt(e, t, i) {

    e.getElementById(t)  ||  debugWarn.assert(!1, `${
        t.toString()
    }已被删除，其属性${
    i
}依在更新？`, "tiansk", "2020-04-13")
}
class vt {

    constructor(e, t = !0) {

        this._doc = e, this._consoleError = t
    }
regenerateAll() {

    return _t(this, void 0, void 0, (function*() {

        const e = this._getPpIdsToRegenerateAll();
        for (const t of e) yield this.regeneratePropery(t);
        this._postRegenerateAll()
    }))
}
syncRegenerateAll() {

    const e = this._getPpIdsToRegenerateAll();
    for (const t of e) this.syncRegeneratePropery(t);
    this._postRegenerateAll()
}
regenerate() {

    return _t(this, void 0, void 0, (function*() {

        const e = this._getPropertyIdsToRegenerate();
        for (const t of e) {

            let e;
            if (yield this.regeneratePropery(t).catch((t => {

                e = t.message
            })), e) throw new Error(e)
    }
return this._doc._isRegenerating = !1, !0
}))
}
syncRegenerate() {

    const e = this._getPropertyIdsToRegenerate();
    for (const t of e) this.syncRegeneratePropery(t);
    return this._doc._isRegenerating = !1, !0
}
regeneratePropery({

    eleId: e,
    propertyName: t
}) {

return _t(this, void 0, void 0, (function*() {

    Mt(this._doc, e, t);
    const i = this._doc.cacheForElementsGraph.propertyGraph.getCachedCalculator(e, t);
    if (!i) return;
    let elementId;
    try {

        const e = i.execute();
        e instanceof Promise  &&  (yield e.catch((e => {

            this._consoleError  &&  console.error(e), elementId = e.message
        })))
} catch (e) {

this._consoleError  &&  console.error(e), elementId = e.message
}
if (elementId) throw this._doc._isRegenerating = !1, new Error(elementId)
}))
}
syncRegeneratePropery({

    eleId: e,
    propertyName: t
}) {

Mt(this._doc, e, t);
const i = this._doc.cacheForElementsGraph.propertyGraph.getCachedCalculator(e, t);
if (i) try {

    Se(i.execute())
} catch (e) {

throw this._doc._isRegenerating = !1, this._consoleError  &&  console.error(e), new Error(e.message)
}
}
_getPropertyIdsToRegenerate() {

    if (!this._doc.transactionMgr.getCurrentTransaction()) return debugWarn.assert(!1, "没有起事务，为什么调关联更新?", "tiansk", "2020-04-13"), [];
    const e = this._doc.transactionMgr.getCurrentTransaction();
    if (e  &&  e.undoRedoEntity.updateDependencyGraph(), !this._doc.cacheForElementsGraph.propertyGraph.hasNoCircle()) throw new Error("错误，该操作会导致依赖成环");
    const t = this._doc.transactionMgr.getTransactionCache().getModifiedDatasToRegenerate(),
    i = [];
    for (const {

        id: e,
        modifiedKeys: elementId
    } of t) elementId.forEach((t => i.push(new propertyId(e, t))));
return this._doc.cacheForElementsGraph.getPropertyIdsToRegenerate(i)
}
_getPpIdsToRegenerateAll() {

    return this._doc.cacheForElementsGraph.clear(), this._doc.cacheForElementsGraph.onElementsAdded(this._doc.filterElements()), this._doc.cacheForElementsGraph.propertyTopoSort()
}
_postRegenerateAll() {

    var e, t;
    this._doc.cacheForView.clear(), null   == =  (e = this._doc.transactionMgr.getCurrentTransaction())  ||  void 0   == =  e  ||  e.undoRedoEntity.clear(), null   == =  (t = this._doc.transactionMgr.getCurrentTransaction())  ||  void 0   == =  t  ||  t.undoRedoEntity.onElementsAdded(this._doc.filterElements())
}
}
class Et {

    constructor() {

        this.logSelectedElement = !1, this.showGNodeId = !1, this.showTopoName = !1, this.showTransactionTime = !1, this.vUseV0 = !1, this.sdkHasNoView = !0, this.sketchCvAux = !1, this.dontThrowErrorInSolver = !1
    }
}! function(e) {

e[e.ELEMENTS_ADDED = 0] = "ELEMENTS_ADDED", e[e.ELEMENTS_MODIFIED = 1] = "ELEMENTS_MODIFIED", e[e.ELEMENTS_DELETED = 2] = "ELEMENTS_DELETED", e[e.__COUNT = 3] = "__COUNT"
}(St  ||  (St = {
}));
class xt {

    constructor() {

        this.container = [];
        for (let e = 0; e < St.__COUNT; e++) this.container.push(new Set)
    }
isChanged() {

    for (const e of this.container)
    if (e.size) return !0;
    return this.selection  ||  this.highLight
}
clear() {

    for (const e of this.container) e.clear();
    delete this.selection, delete this.highLight
}
cacheHighlight(e) {

    this.highLight = e
}
cacheSelection(e) {

    this.selection = e
}
cacheElementChanged(e, t) {

    const i = t.filter((e => e.shouldShowInViewStatic())),
    elementId = this.container[St.ELEMENTS_MODIFIED],
    debugWarn = this.container[St.ELEMENTS_DELETED];
    eN_EVENT_TYPE.ELEMENT_DID_UPDATE   == =  e  ||  eN_EVENT_TYPE.ELEMENT_CREATE   == =  e ? i.forEach((e => {

        debugWarn.has(e.id.asInt())  &&  debugWarn.delete(e.id.asInt()), elementId.add(e.id.asInt())
    })) : eN_EVENT_TYPE.ELEMENT_DID_DELETE   == =  e  &&  i.forEach((e => {

    elementId.has(e.id.asInt())  &&  elementId.delete(e.id.asInt()), debugWarn.add(e.id.asInt())
}))
}
}
class Tt {

    constructor() {

        this.clear()
    }
clear() {

    this._graph = new graphlib.Graph
}
getAllDownStreamSortedNodes(e) {

    const t = {
    };
return this._cachedTopoSorts.forEach(((e, i) => {

    t[e] = i
})), this.getAllDownStreamNodes(e).sort(((e, i) => {

var elementId, eN_EVENT_TYPE;
return (null  ! ==   (elementId = t[e])  &&  void 0  ! ==   elementId ? elementId : 0) - (null  ! ==   (eN_EVENT_TYPE = t[i])  &&  void 0  ! ==   eN_EVENT_TYPE ? eN_EVENT_TYPE : 0)
}))
}
getAllDownStreamNodes(e) {

    const t = this._graph,
    i = [],
    elementId = [];
    e.forEach((e => {

        t.hasNode(e) ? elementId.push(e) : i.push(e)
    }));
const eN_EVENT_TYPE = graphlib.alg.preorder(t, elementId);
return i.push(...eN_EVENT_TYPE), i
}
getDownStreamNodes(e) {

    const t = this._graph,
    i = new Set;
    return e.forEach((e => {

        if (!t.hasNode(e)) return;
        const elementId = t.successors(e);
        elementId  &&  elementId.forEach((e => i.add(e)))
    })), [...i]
}
toString() {

    const e = this._graph.edges().map((({

        cmdFinishedEvent: e,
        flagTester: t
    }) => [this._convertNodeToReadble(e), this._convertNodeToReadble(t)]));
return JSON.stringify(e)
}
hasNoCircle() {

    try {

        return this._cachedTopoSorts = graphlib.alg.topsort(this._graph), !0
    } catch (e) {

    return !1
}
}
onElementsAdded(e) {

    e.forEach((e => {

        this._convertToEdge(e).forEach((({

            cmdFinishedEvent: e,
            flagTester: t
        }) => {

        void 0  ! ==   e ? (debugWarn.assert(e.includes(propertyId.CONNECTOR)  &&  t.includes(propertyId.CONNECTOR), "数据格式不正确", "tiansk", "2020-04-17"), this._graph.setEdge(e, t)) : this._graph.setNode(t)
    }))
}))
}
onElementsDeleted(e) {

    if (!e.length) return;
    const t = e[0].getDoc(),
    i = this._graph,
    elementId = new Set;
    for (const t of e) elementId.add(t.id.toString());
    const eN_EVENT_TYPE = i.edges(),
    debugWarn = [];
    for (const e of eN_EVENT_TYPE) {

        const t = e.flagTester.split("."),
        i = t.length ? t[0] : "";
        elementId.has(i)  &&  debugWarn.push(e)
    }
debugWarn.forEach((e => i.removeEdge(e)));
const r = i.nodes().filter((e => {

    const t = i.nodeEdges(e);
    return !t  ||  !t.length
}));
r.forEach((e => {

    const elementId = Number.parseInt(e, 10);
    t.getElementById(elementId)  ||  i.removeNode(e)
}))
}
onElementsUpdated(e) {

    this.onElementsDeleted(e), this.onElementsAdded(e)
}
}
class wt extends Tt {

    constructor(e, t) {

        if (super(), this._doc = e, this._convertNodeToReadble = e => {

            var t;
            const i = Number.parseInt(e, 10);
            return "" + (null   == =  (t = this._doc.getElementById(i))  ||  void 0   == =  t ? void 0 : t.constructor.name) + i
        }, this._convertToEdge = e => {

        const t = e.reportDependency()[this._strongOrWeak];
        if (!t) return [];
        const i = this._idToNode(e.id);
        return t.filter((e => e  &&  e.isValid())).map((e => ({

            cmdFinishedEvent: this._idToNode(e),
            flagTester: i
        })))
}, "strong"   == =  t) this._strongOrWeak = 0;
else {

    if ("weak"  ! ==   t) throw new Error("bad param");
    this._strongOrWeak = 1
}
}
_idToNode(e) {

    return new propertyId(e, "").toString()
}
}
class Pt extends wt {

    constructor(e) {

        super(e, "strong")
    }
getStrongToDelete(e) {

    if (!e.length) return [];
    const t = e.map((e => this._idToNode(e)));
    return this.getAllDownStreamNodes(t).map((e => Number.parseInt(e, 10)))
}
}
class Ht extends wt {

    constructor(e) {

        super(e, "weak")
    }
getWeakToNotify(e) {

    if (!e.length) return [];
    const t = e.map((e => this._idToNode(e)));
    return this.getDownStreamNodes(t).map((e => new elementId(Number.parseInt(e, 10))))
}
}
class bt extends Tt {

    constructor(e) {

        super(), this._doc = e, this._cachedCalculators = new Map, this._convertToEdge = e => {

            debugWarn.assert(e.id.isValid(), "ID不合法", "tiansk", "2020-04-13");
            let t = this._cachedCalculators.get(e.id.asInt());
            t  ||  (t = new Map, this._cachedCalculators.set(e.id.asInt(), t));
            const i = [],
            elementId = e.getCalculatorInstances();
            for (const eN_EVENT_TYPE of elementId) {

                let elementId;
                const debugWarn = eN_EVENT_TYPE.getOutputProperty();
                elementId = debugWarn.includes(".") ? `${
                    e.db.id.asInt()
                }.${
                debugWarn
            }` : e.db.genPropertyId(debugWarn).toString(), t.set(debugWarn, eN_EVENT_TYPE);
        const r = eN_EVENT_TYPE.getInputPropertyIds(),
        eventManagerGeneric = [];
        r.filter((e => e.eleId.isValid())).forEach((e => {

            eventManagerGeneric.push({

                cmdFinishedEvent: e.toString(),
                flagTester: elementId
            })
    })), eventManagerGeneric.length  ||  eventManagerGeneric.push({

    cmdFinishedEvent: void 0,
    flagTester: elementId
}), eventManagerGeneric.forEach((e => i.push(e)))
}
return i
}, this._convertNodeToReadble = e => {

const t = this._doc.getElementById(Number.parseInt(e, 10));
return t ? (t.name  ||  t.constructor.name) + e : e
}
}
getCalcDataCount() {

    return this._graph.nodes().length
}
topoSort() {

    const e = graphlib.alg.topsort(this._graph);
    return this._cachedTopoSorts = e, e.map((e => this._nodeToPropertyId(e)))
}
getPropertiesToUpdate(e) {

    const t = e.map((e => e.toString()));
    return this.getAllDownStreamSortedNodes(t).map((e => {

        const t = e.indexOf(propertyId.CONNECTOR),
        i = e.substring(0, t),
        eN_EVENT_TYPE = e.substring(t + 1);
        return new propertyId(new elementId(Number.parseInt(i, 10)), eN_EVENT_TYPE)
    }))
}
getInfluencedElements(e) {

    const t = e.map((e => e.toString())),
    i = this.getAllDownStreamSortedNodes(t).map((e => {

        const t = e.indexOf(propertyId.CONNECTOR),
        i = e.substring(0, t);
        return Number.parseInt(i, 10)
    }));
return [...new Set(i)].map((e => new elementId(e)))
}
getCachedCalculator(e, t) {

    var i;
    return null   == =  (i = this._cachedCalculators.get(e.asInt()))  ||  void 0   == =  i ? void 0 : i.get(t)
}
onElementsDeleted(e) {

    super.onElementsDeleted(e), e.forEach((e => this._cachedCalculators.delete(e.id.asInt())))
}
onElementsUpdated(e) {

    if (!e.length) return;
    const t = e[0].getDoc(),
    i = this._graph,
    elementId = new Set(e.map((e => e.id.toString()))),
    eN_EVENT_TYPE = i.edges(),
    debugWarn = new Map;
    for (const e of eN_EVENT_TYPE) {

        const t = e.flagTester.split("."),
        i = t.length ? t[0] : "";
        elementId.has(i)  &&  debugWarn.set(`${
            e.cmdFinishedEvent
        }=${
        e.flagTester
    }`, e)
}
if (e.forEach((e => this._cachedCalculators.delete(e.id.asInt()))), e.forEach((e => {

    this._convertToEdge(e).forEach((({

        cmdFinishedEvent: e,
        flagTester: t
    }) => {

    void 0  ! ==   e ? debugWarn.delete(`${
        e
    }=${
    t
}`)  ||  this._graph.setEdge(e, t) : this._graph.setNode(t)
}))
})), !debugWarn.size) return;
debugWarn.forEach((e => i.removeEdge(e)));
const r = i.nodes().filter((e => {

    const t = i.nodeEdges(e);
    return !t  ||  !t.length
}));
r.forEach((e => {

    const elementId = Number.parseInt(e, 10);
    t.getElementById(elementId)  ||  i.removeNode(e)
}))
}
_nodeToPropertyId(e) {

    const t = e.indexOf(propertyId.CONNECTOR);
    let i, eN_EVENT_TYPE;
    if (!(t > -1)) throw new Error("node is invalid");
    return i = e.substring(0, t), eN_EVENT_TYPE = e.substring(t + 1), new propertyId(new elementId(Number.parseInt(i, 10)), eN_EVENT_TYPE)
}
}
class At {

    constructor(e) {

        this.onElementsAdded = e => {

            const t = this._getInternalGraphes(),
            i = this._getFilteredElements(e);
            for (let e = 0; e < 3; e++) t[e].onElementsAdded(i[e])
        }, this.onElementsDeleted = e => {

        const t = this._getInternalGraphes(),
        i = this._getFilteredElements(e);
        for (let e = 0; e < 3; e++) t[e].onElementsDeleted(i[e])
    }, this.onElementsUpdated = e => {

    const t = this._getInternalGraphes(),
    i = this._getFilteredElements(e);
    for (let e = 0; e < 3; e++) t[e].onElementsUpdated(i[e])
}, this.strong = new Pt(e), this.weak = new Ht(e), this.propertyGraph = new bt(e)
}
getStrongDescendantsToDelete(e) {

    return this.strong.getStrongToDelete([e])
}
getWeaksToNotify(e) {

    return this.weak.getWeakToNotify([e])
}
getPropertyIdsToRegenerate(e) {

    return this.propertyGraph.getPropertiesToUpdate(e)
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
_getFilteredElements(e) {

    const t = e.filter((e => e.shouldShowInDeletionGraphStatic())),
    i = e.filter((e => e.shouldShowInPropertyGraphStatic()));
    return [t, t, i]
}
}
class Dt {

    constructor() {

        this._unstablePool = [], this._tmpPool = [], this._currentStableIndex = 0, this.reset()
    }
reset(e) {

    this._unstablePool.splice(0);
    for (let t = 0; t < Dt.MAX_UNSTABLE_NUM; t++) {

        const i = Dt.MAX_UNSTABLE_OFFSET + t;
        if (!(null  ==  e ? void 0 : e.has(i))  &&  (this._unstablePool.push(i), this._unstablePool.length  >=  1e3)) break
    }
this._tmpPool.splice(0);
for (let t = 0; t < Dt.MAX_TMP_NUM; t++) {

    const i = Dt.MAX_TMP_OFFSET + t;
    (null  ==  e ? void 0 : e.has(i))  ||  this._tmpPool.push(i)
}
}
genId(e) {

    return e.isTemporary() ? this.genTmpId() : e.constructor._meta_  &&  e.constructor._meta_.save ? this.genStableId() : this.genUnstableId()
}
genTmpId() {

    const e = this._tmpPool.pop();
    if (void 0  ! ==   e) return new elementId(e)
}
genUnstableId() {

    const e = this._unstablePool.pop();
    if (void 0  ! ==   e) return new elementId(e)
}
genStableId() {

    const e = ++this._currentStableIndex;
    return debugWarn.assert(e < Dt.MAX_UNSTABLE_OFFSET, "stable id资源已耗尽", "tiansk", "2020-08-03"), new elementId(e)
}
clearStableId(e) {

    this._currentStableIndex = e
}
isStableId(e) {

    return e < Dt.MAX_UNSTABLE_OFFSET
}
}
Dt.MAX_TMP_NUM = 1e3, Dt.MAX_TMP_OFFSET = Math.pow(2, 32) - Dt.MAX_TMP_NUM, Dt.MAX_UNSTABLE_NUM = 1e6, Dt.MAX_UNSTABLE_OFFSET = Math.pow(2, 32) - Dt.MAX_UNSTABLE_NUM - Dt.MAX_TMP_NUM;
const categoryTmpElement = new class extends category {

    constructor() {

        super(eN_CATEGORY_IDS.TMP)
    }
getRenderArea() {

    return eN_RENDER_AREA.OVERLAY
}
};

function unzipDocFile(e) {

    var t, i;
    if (null   == =  (t = null  ==  e ? void 0 : e.doc)  ||  void 0   == =  t ? void 0 : t.length) return e;
    if (!(null   == =  (i = null  ==  e ? void 0 : e.zippedDoc)  ||  void 0   == =  i ? void 0 : i.length)) return e;
    const elementId = Object.assign({
    }, e);
return elementId.doc = e.zippedDoc.map((([e, t, i]) => i.map((i => {

    const elementId = {

        _ctor_: e
    };
return i.forEach((([e, i]) => {

    elementId[t[e]] = i
})), elementId
})))).flat(), elementId
}
var Lt = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};
class docSaver {

    static dumpEmptyDoc() {

        return {

            versionCode: 0,
            birthVersion: Wt,
            fileExtension: "pm",
            documentName: "new-doc",
            docUUID: "rayToCurve3dDistance" + short.uuid(),
            documentType: 0,
            doc: []
        }
}
constructor(e) {

    this._doc = e
}
reflect(e) {

    return Lt(this, void 0, void 0, (function*() {

        try {

            const t = JSON.parse(e);
            if (!t.fileExtension) throw new Error("cant recognize this file");
            yield this.load(t)
        } catch (e) {

        console.error("file format error", e)
    }
}))
}
dump(e = !1) {

    const t = this._doc.getAllElementsByCtor(),
    i = t.map((e => {

        var t;
        return null   == =  (t = e.getDependentSeekIds)  ||  void 0   == =  t ? void 0 : t.call(e)
    })).flat().filter((e => e)),
elementId = t.map((e => {

    var t;
    return null   == =  (t = e.getSubpartSeekIds)  ||  void 0   == =  t ? void 0 : t.call(e)
})).flat().filter((e => e)),
eN_EVENT_TYPE = {

    versionCode: this._doc.getVersion(),
    birthVersion: this._doc.getBirthVersion(),
    fileExtension: this._doc.fileExtension,
    documentName: this._doc.getName(),
    docUUID: this._doc.getUUID(),
    documentType: this._doc.getDocumentType()
};
return e ? eN_EVENT_TYPE.zippedDoc = this._zipDump() : eN_EVENT_TYPE.doc = this._dump(), (null  ==  i ? void 0 : i.length)  &&  (eN_EVENT_TYPE.dependentSeekIds = [...new Set(i)]), (null  ==  elementId ? void 0 : elementId.length)  &&  (eN_EVENT_TYPE.subpartSeekIds = [...new Set(elementId)]), eN_EVENT_TYPE
}
import (e) {

    let t = [];
    const i = syncTransact(this._doc, "导入Elements", (() => {

        t = this._fillQDocument(e, !1);
        for (const e of t) try {

            e.onLoad()
        } catch (e) {

        console.error(e)
    }
}));
return i ? t : []
}
load(e) {

    return Lt(this, void 0, void 0, (function*() {

        try {

            const t = new transaction(this._doc, "打开文件");
            t.canUndo = !1, this._clearQDocument(), this._fillQDocument(e);
            for (const e of this._doc.filterElements()) yield e.asyncOnLoad().catch((e => {

                console.error(e)
            }));
        return yield this._doc.regenerateAll().catch((e => {

            console.error("regenerateAll error", e)
        })), t.commit(), this._doc.updateView(!0), !0
} catch (e) {

console.error(e), debugWarn.warn(!1, "parsing saved doc failed -- " + e, "", "")
}
return !1
}))
}
syncLoad(e) {

    try {

        const t = new transaction(this._doc, "打开文件");
        t.canUndo = !1, this._clearQDocument(), this._fillQDocument(e);
        for (const e of this._doc.filterElements()) e.onLoad();
        return this._doc.syncRegenerateAll(), t.commit(), this._doc.updateView(!0), !0
    } catch (e) {

    console.error(e), debugWarn.warn(!1, "parsing saved doc failed -- " + e, "", "")
}
return !1
}
fillDocAndOnLoad(e) {

    try {

        const t = new transaction(this._doc, "填充db，并执行onload，但不执行关联更新");
        t.canUndo = !1, this._clearQDocument(), this._fillQDocument(e);
        for (const e of this._doc.filterElements()) e.onLoad();
        return t
    } catch (e) {

    console.error(e), debugWarn.warn(!1, "parsing saved doc failed -- " + e, "", "")
}
}
_clearQDocument() {

    this._doc.filterElements((e => e.category   == =  categoryTmpElement  ||  e.constructor._meta_  &&  e.constructor._meta_.save)).map((e => e.id)).forEach((e => this._doc.elementMgr.delete(this._doc.getElementById(e))))
}
_fillQDocument(e, t = !0) {

    const i = [],
    elementId = unzipDocFile(e);
    elementId.doc.forEach((e => {

        try {

            const t = mt.get(e._ctor_);
            if (!t) return void console.error(`cant find element ctor ${
                e._ctor_
            } laod element failed!!`);
        dt.canCreate = !0;
        const elementId = new t;
        elementId._db._doc = this._doc, elementId.db.load(e), i.push(elementId)
    } catch (t) {

    console.error(t), debugWarn.warn(!1, `load element ${
        e
    } failed`, "tiansk", "2020-04-10")
} finally {

dt.canCreate = !1
}
}));
for (const e of i) {

    const i = this._doc.elementMgr.add(e, t);
    debugWarn.assert(i, "elementId重复", "tiansk", "2020-04-09")
}
if (this._doc.transactionMgr.getTransactionCache().onElementsAdded(i), i.length) {

    const e = Math.max(...i.map((e => e.id.asInt())));
    this._doc.idPool.clearStableId(e)
}
return t  &&  (this._doc.setName(elementId.documentName), this._doc.setVersion(elementId.versionCode), this._doc._birthVersionCode = elementId.birthVersion  ||  0, this._doc.fileExtension = elementId.fileExtension, debugWarn.assert(void 0  ! ==   this._doc._docUUID, "", "", ""), this._doc._docUUID = elementId.docUUID), i
}
_dump() {

    return this._doc.filterElements().filter((e => !e.isTemporary()  &&  e.constructor._meta_  &&  e.constructor._meta_.save)).map((e => Object.assign({

        _ctor_: e.constructor._meta_.ctor
    }, e.db.dump())))
}
_zipDump() {

    const e = [],
    t = this._doc.elementMgr.getElementsMapDbg();
    for (const [, i] of t) {

        const t = new Set,
        elementId = i.filter((e => !e.isTemporary()  &&  e.constructor._meta_  &&  e.constructor._meta_.save)).map((e => {

            const i = e.db.dump();
            return Object.keys(i).forEach((e => t.add(e))), i
        }));
    if (!elementId.length) continue;
    const eN_EVENT_TYPE = [...t],
    debugWarn = new Map(eN_EVENT_TYPE.map(((e, t) => [e, t]))),
    r = [];
    elementId.forEach((e => {

        const t = [];
        Object.keys(e).forEach((i => {

            const elementId = debugWarn.get(i);
            t.push([elementId, e[i]])
        })), r.push(t)
})), e.push([i[0].getSerialId(), eN_EVENT_TYPE, r])
}
return e
}
}
class transactionGroup extends ye {

    constructor(e, t) {

        super(e, t), this.undoList = [], this.redoList = [], "__root__"  ! ==   t  &&  (this._timeStart = Date.now())
    }
startTransaction(e) {

    var t;
    debugWarn.assert(this.getStatus()   == =  fe.EN_STARTED, "事务组已完成，不能再启动事务", "tiansk", "2020-04-26");
    const i = null   == =  (t = this.getCurrentTransaction())  ||  void 0   == =  t ? void 0 : t.name,
    elementId = e.name;
    debugWarn.assert(this.getStatus()   == =  fe.EN_STARTED  &&  !this.getCurrentTransaction(), `事务不能嵌套, 新事务${
        elementId
    }, 未完成的事务${
    i
}`, "tiansk", "2020-04-26"), this.undoList.push(e), this.redoList.splice(0);
const eN_EVENT_TYPE = Math.max(this._getMaxUndoStackSize(), 4);
if (this.undoList.length  <=  eN_EVENT_TYPE) return;
const r = this.undoList.shift();
if (r  &&  this.parent) {

    const e = this._toTransaction(r),
    t = this._toTransaction(this.undoList[0]);
    this.undoList[0] = e.merge(t)
}
}
popTransaction(e) {

    return debugWarn.assert(this.undoList.pop()   == =  e, "只能pop栈顶事务", "tiansk", "2020-04-26"), !0
}
getCurrentTransaction() {

    const e = this.undoList[this.undoList.length - 1];
    if (e  &&  !e.isGroup()  &&  e.getStatus()   == =  fe.EN_STARTED) return e
}
getLastLeafTranGroup(e) {

    let t;
    if (this.undoList[this.undoList.length - 1]) t = this.undoList[this.undoList.length - 1];
    else {

        const i = e ? this.undoList : this.redoList;
        t = i[i.length - 1]
    }
return t ? t.isGroup() ? t.getLastLeafTranGroup(e) : t.parent : this
}
getCurrentTransactionGroup() {

    const e = this.undoList.slice(0).reverse().find((e => e.isGroup()  &&  e.getStatus()   == =  fe.EN_STARTED));
    return e ? e.getCurrentTransactionGroup() : this.getStatus()   == =  fe.EN_STARTED ? this : void 0
}
commit() {

    var e;
    return super.commit(), this.undoList.length  ||  null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.popTransaction(this), this.doc.updateView(), !0
}
rollBack() {

    var e;
    if (super.rollBack(), this._showTime(!1), !this.undoList.length) return null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.undoList.pop(), !0;
    const t = this._compressToTransaction(),
    i = this.parent;
    return i._replaceTailTransaction(this, t), i._undoWithoutRedo(t), !0
}
assimilate() {

    var e, t;
    if (super.commit(), this._showTime(!0), !this.undoList.length) return null   == =  (e = this.parent)  ||  void 0   == =  e  ||  e.undoList.pop(), !0;
    const i = this._compressToTransaction();
    return null   == =  (t = this.parent)  ||  void 0   == =  t  ||  t._replaceTailTransaction(this, i), this.doc.updateView(), !0
}
collectUsedIds(e) {

    this.undoList.concat(this.redoList).forEach((t => t.collectUsedIds(e)))
}
revert() {

    const e = this.undoList.pop();
    e  &&  !e.isGroup()  &&  e.undoRedoEntity.reverseAndExcute(!1)
}
undo() {

    const e = this.undoList[this.undoList.length - 1];
    if (!e) return !1;
    if (e.isGroup()) {

        const t = e;
        return !!t._undoListNotEmpty()  &&  t.undo()
    }
return !!e.canUndo  &&  (e.reverseAndExcute(), this.undoList.pop(), this.redoList.push(e), !0)
}
redo() {

    const e = this.redoList[this.redoList.length - 1];
    if (!e) return !1;
    if (e.isGroup()) {

        const t = e;
        return !!t._redoListNotEmpty()  &&  t.redo()
    }
return e.reverseAndExcute(), this.redoList.pop(), this.undoList.push(e), !0
}
canUndo() {

    const e = this.undoList[this.undoList.length - 1];
    if (!e) return !1;
    if (e.isGroup()) {

        const t = e;
        return !!t._undoListNotEmpty()  &&  t.canUndo()
    }
return !!e.canUndo
}
canRedo() {

    const e = this.redoList[this.redoList.length - 1];
    if (!e) return !1;
    if (e.isGroup()) {

        const t = e;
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
setMaxUndoStackSize(e) {

    this._maxUndoStackSize = e
}
_getMaxUndoStackSize() {

    var e;
    return this._maxUndoStackSize  ||  (null   == =  (e = this.parent)  ||  void 0   == =  e ? void 0 : e._getMaxUndoStackSize())  ||  30
}
_replaceTailTransaction(e, t) {

    return debugWarn.assert(this.undoList[this.undoList.length - 1]   == =  e, "只能替换栈顶事务", "tiansk", "2020-04-26"), this.undoList[this.undoList.length - 1] = t, t.parent = this, !0
}
_undoWithoutRedo(e) {

    return e.reverseAndExcute(), this.undoList.pop(), !0
}
_toTransaction(e) {

    return e.isGroup() ? e._compressToTransaction() : e
}
_compressToTransaction() {

    if (!this.undoList.length) {

        const e = new transaction(this.doc, "empty");
        return e._status = fe.EN_COMMITTED, e
    }
const e = this.undoList[0].name + "->" + this.undoList[this.undoList.length - 1].name;
for (; this.undoList.length > 1;) {

    const e = this._toTransaction(this.undoList.pop()),
    t = this._toTransaction(this.undoList[this.undoList.length - 1]);
    this.undoList[this.undoList.length - 1] = t, t.merge(e)
}
const t = this.undoList[0];
return t.name = e, t.canUndo = !0, t
}
_undoListNotEmpty() {

    return !!this.undoList.length
}
_redoListNotEmpty() {

    return !!this.redoList.length
}
_showTime(e) {
}
}
class Ft {

    init(e) {

        this._rootNode = new transactionGroup(e, "__root__"), this.setMaxUndoStackSize(30)
    }
clear() {

    this._rootNode.undoList.splice(0), this._rootNode.clearRedoList()
}
setMaxUndoStackSize(e) {

    this._rootNode.setMaxUndoStackSize(e)
}
getCurrentTransaction() {

    const e = this._rootNode.getCurrentTransactionGroup();
    if (e) return e.getCurrentTransaction()
}
getCurrentTransactionGroup() {

    return this._rootNode.getCurrentTransactionGroup()
}
getLastLeafTranGroup(e) {

    return this._rootNode.getLastLeafTranGroup(e)
}
getLastTransactNodeName() {

    let e = this._rootNode;
    for (;;) {

        if (!e.isGroup()) return e.name;
        {

            const t = e;
            if (!t.undoList.length) return e.name;
            e = t.undoList[t.undoList.length - 1]
        }
}
}
getTransactionCache() {

    return debugWarn.assert(this.getCurrentTransaction(), "没有事务", "tiansk", "2020-04-24"), this.getCurrentTransaction().undoRedoEntity
}
undo() {

    var e;
    return !!(null   == =  (e = this.getLastLeafTranGroup(!0))  ||  void 0   == =  e ? void 0 : e.undo())
}
redo() {

    var e;
    return !!(null   == =  (e = this.getLastLeafTranGroup(!1))  ||  void 0   == =  e ? void 0 : e.redo())
}
canUndo() {

    var e;
    return !!(null   == =  (e = this.getLastLeafTranGroup(!0))  ||  void 0   == =  e ? void 0 : e.canUndo())
}
canRedo() {

    var e;
    return !!(null   == =  (e = this.getLastLeafTranGroup(!0))  ||  void 0   == =  e ? void 0 : e.canRedo())
}
idPoolGC() {

    const e = new Set;
    return this._rootNode.collectUsedIds(e), e
}
}
var Vt = i("RaNV");
class jsonUtil {

    static pack(e) {

        const t = Vt.pack(e);
        let i = e;
        "object"  ==  typeof e  &&  (i = JSON.stringify(e));
        const elementId = i.length;
        let eN_EVENT_TYPE = t.length / elementId * 100;
        return eN_EVENT_TYPE = Number(eN_EVENT_TYPE.toFixed(2)), t
    }
static unpack(e) {

    return e.startsWith("{
        ")  ||  e.startsWith("[") ? JSON.parse(e) : Vt.unpack(e)
        }
    static parse(e) {

        let t = {
        };
    try {

        t = jsonUtil.unpack(e)
    } catch (i) {

    try {

        t = JSON.parse(e)
    } catch (e) {

    return t
}
}
return t
}
static stringify(e) {

    let t = "";
    try {

        t = JSON.stringify(e)
    } catch (e) {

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

    const e = new Map;
    for (const t of this._ctorToElements.values()) t.size  &&  e.set(t.values().next().value, [...t]);
    return e
}
getElementById(e) {

    return this._allElements.get(e)
}
getElementByCtor(e) {

    const t = this._ctorToElements.get(e);
    return t ? [...t] : []
}
add(e, t = !0) {

    if (!t  &&  this._allElements.get(e.id.asInt())) return !1;
    this._allElements.set(e.id.asInt(), e);
    const i = this._ctorToElements.get(e.getSerialId());
    return i ? i.add(e) : this._ctorToElements.set(e.getSerialId(), new Set([e])), !0
}
delete(e) {

    this._allElements.delete(e.id.asInt());
    const t = this._ctorToElements.get(e.getSerialId());
    t  &&  t.delete(e)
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

        super(...arguments), this._idToGRepMap = new Map, this._renderDirty = !0, this._showGrid = !0, this._showAxis = !0, this._createModelViewGrepFunc = ne
    }
isTemporary() {

    return !0
}
modelViewInit(e) {

    return e  &&  (this._createModelViewGrepFunc = e), this.setGRep(this.createGRep()), this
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

    return [...this._idToGRepMap.values()].filter((e => void 0   == =  e.grepRenderArea  ||  e.grepRenderArea   == =  eN_RENDER_AREA.MODEL))
}
generateAll() {

    this._idToGRepMap.clear(), this.iRender.clearScene();
    const e = this.getDoc();
    for (const t of e.filterElements()) {

        if (!this._isElementValid(t)) continue;
        const e = t.getGRep();
        e  &&  this._addGRep(e)
    }
}
shouldShowInPropertyGraphStatic() {

    return !1
}
createGRep() {

    const e = new gRep;
    return this._createModelViewGrepFunc(e, this._showGrid, this._showAxis), e
}
get showGrid() {

    return this._showGrid
}
set showGrid(e) {

    this._showGrid  ! ==   e  &&  (this._showGrid = e, this.setGRep(this.createGRep()))
}
get showAxis() {

    return this._showAxis
}
set showAxis(e) {

    this._showAxis  ! ==   e  &&  (this._showAxis = e, this.setGRep(this.createGRep()))
}
updateView(e = !1) {

    if (e) return this.generateAll(), void this.iRender.updateView();
    this.getDoc().cacheForView.isChanged()  &&  (this._renderDirty = !1, this._updateElements(), this._updateSelection(), this._updateHighlight(), this._renderDirty  &&  this.iRender.updateView())
}
asString() {

    let e = "";
    for (const [, t] of this._idToGRepMap) e  +=  t.asString() + "\elementId";
    return e
}
_updateElements() {

    const {

        container: e
    } = this.getDoc().cacheForView, t = e[St.ELEMENTS_ADDED].keys(), i = e[St.ELEMENTS_MODIFIED].keys(), elementId = e[St.ELEMENTS_DELETED].keys();
for (const e of t) {

    const t = this.getDoc().getElementById(e);
    if (!t) continue;
    const i = t.getGRep();
    i  &&  this._isElementValid(t)  &&  this._addGRep(i)
}
for (const e of i) {

    const t = this.getDoc().getElementById(e);
    if (!t) continue;
    const i = t.getGRep();
    this._isElementValid(t) ? this._updateGRep(i) : this._removeGRep(e)
}
for (const e of elementId) this._removeGRep(e)
}
_isElementValid(e) {

    if (!e.shouldShowInViewStatic()) return !1;
    const t = e.getGRep();
    return t  &&  !t.isEmpty()  &&  e.isElementVisible()
}
_updateSelection() {

    const {

        selection: e
    } = this.getDoc().cacheForView;
if (!e) return;
const t = e.getActiveElements(),
i = e.getSelectedGNodes();
this.iRender.clearSelection(), this._renderDirty = !0;
const elementId = [],
eN_EVENT_TYPE = [],
debugWarn = [],
r = [];
i.forEach((e => {

    if (e.getType()   == =  gNODE_TYPE.GEdge) elementId.push(e.geo.getCurve());
    else if (e.getType()   == =  gNODE_TYPE.GCurve3d) elementId.push(e.geo);
    else if (e.getType()   == =  gNODE_TYPE.GCurves) elementId.push(...e.geo);
    else if (e.getType()   == =  gNODE_TYPE.GPoint3d) eN_EVENT_TYPE.push(e.toRenderNode());
    else {

        const t = e.toRenderNodeForActive();
        t instanceof renderMesh ? debugWarn.push(t) : t instanceof renderEdge  &&  r.push(t)
    }
}));
const eventManagerGeneric = [];
if (t.forEach((e => {

    e.getGNodesWhenSelected().forEach((e => {

        e instanceof renderMesh ? debugWarn.push(e) : e instanceof gCurves ? eventManagerGeneric.push(e) : e instanceof renderPoint  &&  eN_EVENT_TYPE.push(e)
    }))
})), eventManagerGeneric.forEach((e => {

e.drawOverlay ? this.iRender.drawSelections(e) : elementId.push(...e.geo)
})), elementId.length) {

const e = new gCurves(elementId);
this.iRender.drawSelections(e)
}
if (eN_EVENT_TYPE.forEach((e => this.iRender.drawSelections(e))), debugWarn.length  &&  this.iRender.drawSelections(debugWarn), r.length > 1) {

    const e = new renderEdge;
    e.points = [], r.forEach((t => {

        t.points.forEach((i => {

            const elementId = i.map((e => t.globalMatrix ? new math.Vector3(e).transform(t.globalMatrix) : new math.Vector3(e)));
            e.points.push(elementId)
        }))
})), this.iRender.drawSelections(e)
} else 1   == =  r.length  &&  this.iRender.drawSelections(r[0])
}
_updateHighlight() {

    const {

        highLight: e
    } = this.getDoc().cacheForView;
if (!e) return;
const t = e.getActiveObjects();
this.iRender.clearHighlight(), this._renderDirty = !0;
const i = [],
elementId = [],
eN_EVENT_TYPE = [],
debugWarn = [],
r = [];
t.forEach((e => {

    if ("number"  ==  typeof e) i.push(e);
    else if (e) {

        const t = e;
        if (t.getType()   == =  gNODE_TYPE.GEdge) elementId.push(t.geo.getCurve().clone());
        else if (t.getType()   == =  gNODE_TYPE.GCurve3d) elementId.push(t.geo);
        else if (t.getType()   == =  gNODE_TYPE.GCurves) t.geo.forEach((e => elementId.push(e)));
        else if (t.getType()   == =  gNODE_TYPE.GPoint3d) eN_EVENT_TYPE.push(t.toRenderNode());
        else {

            const e = t.toRenderNodeForActive();
            e instanceof renderMesh ? debugWarn.push(e) : e instanceof renderEdge  &&  r.push(e)
        }
}
}));
const eventManagerGeneric = [];
let event;
if (i.forEach((e => {

    const t = this.getDoc().getElementById(e);
    t.category.activeFaceStyle  &&  (event = t.category.activeFaceStyle), t.getGNodesWhenActive().forEach((e => {

        e instanceof renderMesh ? debugWarn.push(e) : e instanceof gCurves ? eventManagerGeneric.push(e) : e instanceof renderPoint  &&  eN_EVENT_TYPE.push(e)
    }))
})), eventManagerGeneric.forEach((e => {

e.drawOverlay ? this.iRender.drawActives(e) : e.geo.forEach((e => elementId.push(e)))
})), elementId.length) {

const e = new gCurves(elementId);
this.iRender.drawActives(e)
}
if (eN_EVENT_TYPE.forEach((e => this.iRender.drawActives(e))), debugWarn.length  &&  this.iRender.drawActives(debugWarn, event), r.length > 1) {

    const e = new renderEdge;
    e.points = [], r.forEach((t => {

        t.points.forEach((i => {

            const elementId = i.map((e => t.globalMatrix ? new math.Vector3(e).transform(t.globalMatrix) : new math.Vector3(e)));
            e.points.push(elementId)
        }))
})), this.iRender.drawActives(e)
} else 1   == =  r.length  &&  this.iRender.drawActives(r[0]);
this._renderDirty = !0
}
_addGRep(e) {

    if (!e) return;
    const t = e.elementId.asInt();
    e.isEmpty() ? this._removeGRep(t) : (this._idToGRepMap.set(t, e), this.iRender.addGrep(e), this._renderDirty = !0)
}
_removeGRep(e) {

    const t = this.iRender.removeObject(e);
    this._idToGRepMap.delete(e), t  &&  (this._renderDirty = !0)
}
_updateGRep(e) {

    const t = e.elementId.asInt();
    e.isEmpty()  &&  this._removeGRep(t), this._idToGRepMap.set(t, e), this.iRender.removeObject(t), this.iRender.addGrep(e), this._renderDirty = !0
}
};
modelView = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("ModelView", dBElement, !1)], modelView);
var Gt = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};
const Wt = 2;
class tDocument {

    constructor(e, t, i) {

        this.cacheForView = new xt, this.cacheForElementsGraph = new At(this), this.debugMode = new Et, this.idPool = new Dt, this.fileExtension = "pm", this._versionCode = 0, this._birthVersionCode = Wt, this._isRegenerating = !1, this._name = e, this._documentType = t, this.elementMgr = new Ut, this.transactionMgr = new Ft, this.transactionMgr.init(this), this._docUUID = i  ||  "rayToCurve3dDistance" + short.uuid()
    }
getName() {

    return this._name
}
setName(e) {

    return this._name = e, this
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
setVersion(e) {

    this._versionCode = e
}
getBirthVersion() {

    return this._birthVersionCode
}
create(e) {

    dt.canCreate = !0;
    const t = new e;
    t._db._doc = this;
    let i = this.idPool.genId(t);
    if (!i) {

        const e = this.transactionMgr.idPoolGC();
        [...this.elementMgr.getElementsMap().keys()].forEach((t => e.add(t))), this.idPool.reset(e), i = this.idPool.genId(t)
    }
return debugWarn.assert(i, "Id资源已耗尽", "tiansk", "2020-04-13"), t.id = i, dt.canCreate = !1, debugWarn.assert(!this.getElementById(t.id), "该Id已存在", "tiansk", "2020-04-13"), t.isTemporary()  ||  this.checkIfCanModifyDoc(), debugWarn.assert(e._meta_  &&  e._meta_.ctor, "Element未注册meta", "zhouyang", "2020-08-20"), this.elementMgr.add(t), t.isTemporary()  ||  this.transactionMgr.getTransactionCache().onElementsAdded([t]), t
}
regenerateAll() {

    return Gt(this, void 0, void 0, (function*() {

        const e = new vt(this);
        return yield e.regenerateAll(), !0
    }))
}
syncRegenerateAll() {

    return new vt(this).syncRegenerateAll(), !0
}
regenerate(e = !0) {

    return Gt(this, void 0, void 0, (function*() {

        return this._isRegenerating = !0, new vt(this, e).regenerate()
    }))
}
syncRegenerate(e = !0) {

    return this._isRegenerating = !0, new vt(this, e).syncRegenerate()
}
getElementById(e) {

    let t;
    return t = e instanceof elementId ? e.asInt() : e, this.elementMgr.getElementById(t)
}
getElementsByIds(e) {

    const t = [];
    return e.forEach((e => {

        const i = this.getElementById(e);
        i  &&  t.push(i)
    })), t
}
filterElements(e) {

    return e ? this.elementMgr.getAllElements().filter(e) : this.elementMgr.getAllElements()
}
getAllElementsByCtor(e) {

    return e ? this.elementMgr.getElementByCtor(e._meta_.ctor) : this.filterElements()
}
deleteElementsById(...e) {

    const t = this.getElementsByIds(e);
    if (!t.length) return !1;
    const i = new Set;
    t.forEach((e => {

        i.add(e.id.asInt()), this.cacheForElementsGraph.getStrongDescendantsToDelete(e.id).forEach((e => i.add(e)))
    }));
const r = [];
let eventManagerGeneric = !0;
const event = [];
return i.forEach((e => {

    const t = this.getElementById(e);
    if (!t) return;
    let eN_EVENT_TYPE = this.cacheForElementsGraph.getWeaksToNotify(new elementId(e));
    eN_EVENT_TYPE = eN_EVENT_TYPE.filter((e => !i.has(e.asInt()))), this.getElementsByIds(eN_EVENT_TYPE).forEach((e => {

        event.push({

            child: e,
            parent: t
        })
})), t.isTemporary()  ||  (eventManagerGeneric = !1), r.push(t)
})), event.forEach((({

child: e,
parent: t
}) => {

this.getElementById(e.id)  &&  e.updateForWeakParentDeletion(t)
})), eventManagerGeneric  ||  (this.checkIfCanModifyDoc(), debugWarn.assert(!this._isRegenerating, "关联更新的过程中不能执行删除", "tiansk", "2020-04-13"), this.transactionMgr.getTransactionCache().onElementsDeleted(r)), r.forEach((e => {

this.elementMgr.delete(e)
})), this.cacheForElementsGraph.onElementsDeleted(r), this.cacheForView.cacheElementChanged(eN_EVENT_TYPE.ELEMENT_DID_DELETE, r), !0
}
updateView(e = !1) {

    return this.getAllElementsByCtor(modelView).forEach((t => t.updateView(e))), this.cacheForView.clear(), !0
}
checkIfCanModifyDoc() {

    debugWarn.assert(this.transactionMgr.getCurrentTransaction(), "事务外不可修改文档", "tiansk", "2020-04-13")
}
save(e = !1) {

    return new docSaver(this).dump(e)
}
saveAsCrypto() {

    const e = this.save();
    return {

        data: jsonUtil.pack(e)
    }
}
}
var eN_DOCUMENT_TYPE;
! function(e) {

    e[e.PROJECT_DOC = 0] = "PROJECT_DOC", e[e.FAMILY_DOC = 1] = "FAMILY_DOC"
}(eN_DOCUMENT_TYPE  ||  (eN_DOCUMENT_TYPE = {
}));
class fileUtil {

    static parse(e) {

        try {

            const t = jsonUtil.parse(e.trim());
            if (!t.fileExtension) throw new Error("cant recognize this file");
            return t
        } catch (e) {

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
tmpElement = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("TmpElement", dBElement, !1)], tmpElement);
class gGeoNode2d extends gNode {

    constructor(e, t) {

        super(), this.plane = e.clone(), this.geo = t
    }
performTranslate(e) {

    const t = math.Matrix4.makeTranslate(e);
    this.transform(t)
}
transform(e) {

    return !!this.plane.transform(e)
}
get grepRenderArea() {

    return this.category.getRenderArea()
}
getBoundingBox() {

    return new math.Box3
}
_copy(e) {

    return super._copy(e), this
}
}
const symbolTopoName = Symbol("toponame"),
$t = Symbol("gnodeId");

function taggedGNodeIdToGeo(e, t) {

    e[$t] = t
}

function getGNodeIdFromGeo(e, t = !0) {

    return t  &&  "number"  !=  typeof e[$t]  &&  debugWarn.assert(!1, "无法获取gnodeId", "tiansk", "2021-08-06"), e[$t]
}

function taggedTopoNameToGeo(e, t) {

    e[symbolTopoName] = t
}

function getTopoNameFromGeo(e, t = !0) {

    return t  &&  debugWarn.assert("object"  ==  typeof(null  ==  e ? void 0 : e[symbolTopoName]), "无法获取toponame", "tiansk", "2021-08-06"), null  ==  e ? void 0 : e[symbolTopoName]
}

function ii(e) {

    return "string"  ==  typeof e  ||  "boolean"  ==  typeof e  ||  "number"  ==  typeof e
}

function isTopoNameValid(e) {

    if ("object"  !=  typeof e  ||  null   == =  e) return !1;
    let t = !1;
    try {

        const i = JSON.stringify(e);
        if (t = JSON.parse(i), e.constructor  ! ==   t.constructor) return !1
    } catch (e) {

    return !1
}
let i = !1;
for (const t of Object.keys(e)) {

    const elementId = e[t];
    if (Array.isArray(elementId)) {

        if (elementId.some((e => !ii(e)))) return !1
    } else {

    if (!ii(elementId)) return !1;
    i = !0
}
}
return !!i  &&  t
}
class gNodeKey {

    constructor(e, t, i) {

        this.eleId = null  !=  e ? e : elementId.INVALID, "number"  !=  typeof t  &&  "string"  !=  typeof t  ||  (this.id = t), this.type = i
    }
clone() {

    return (new gNodeKey).load(this.dump())
}
isValid() {

    var e;
    return !!(null   == =  (e = this.eleId)  ||  void 0   == =  e ? void 0 : e.isValid())
}
getElement(e) {

    return e.getElementById(this.eleId)
}
getGNode(e) {

    const t = this.getElement(e);
    if (t) return t.getGRep().getGNodeById(this.id, !0)
}
getFace(e, t) {

    do {

        const i = this.getElement(e);
        let elementId = t  ||  (null  ==  i ? void 0 : i.db.CALC_BodiesForToponame);
        if ((null  ==  elementId ? void 0 : elementId.length)  ||  (elementId = [], null  ==  i  ||  i.getGRep().traverse((e => {

            if (e.getType()   == =  gNODE_TYPE.GFace) {

                const t = e.geo.getParent();
                null  ==  elementId  ||  elementId.push(t)
            }
    }))), !elementId.length) break;
for (const e of [...new Set(elementId)])
if (e.getType()   == =  math.EN_GEO_ELEMENT_TYPE.EN_BREP_SHELL  ||  e.getType()   == =  math.EN_GEO_ELEMENT_TYPE.EN_BREP_BODY) {

    const t = e.getFaces().find((e => getGNodeIdFromGeo(e, !1)   == =  this.id));
    if (t) return {

        familyDeleteEvent: t
    }
}
} while (0);
const i = this.getGNode(e);
return (null  ==  i ? void 0 : i.isGFace()) ? {

    familyDeleteEvent: i.geo
} : (null  ==  i ? void 0 : i.isGEmptyNodeRef())  &&  i.getOriginGNode().isGFace() ? {

familyDeleteEvent: i.getOriginGNode().geo,
familyLoadEvent: i.getMatrix().clone()
} : void 0
}
getSurface(e) {

    const t = this.getFace(e);
    if (t) return {

        surface: t.familyDeleteEvent.getSurface().clone(),
        reverse: !t.familyDeleteEvent.getSameDirWithSurface(),
        familyLoadEvent: t.familyLoadEvent
    }
}
getFinalPlane(e) {

    const t = this.getSurface(e);
    if (!(null  ==  t ? void 0 : t.surface.isPlane())) return;
    const {

        surface: i,
        reverse: elementId,
        familyLoadEvent: eN_EVENT_TYPE
    } = t;
return elementId  &&  i.reverse(), eN_EVENT_TYPE  &&  !eN_EVENT_TYPE.isIdentity()  &&  i.transform(eN_EVENT_TYPE), i
}
dump() {

    return {

        eleId: this.eleId.asInt(),
        gnodeId: this.id,
        type: this.type
    }
}
load(e) {

    return this.id = e.gnodeId, this.eleId = new elementId(e.eleId), this.type = e.type, this
}
}
class gPoint2d extends gGeoNode2d {

    constructor(e, t) {

        super(e, t)
    }
getType() {

    return gNODE_TYPE.GPoint2d
}
getBoundingBox() {

    return new math.Box3
}
intersected(e, t, i) {

    const elementId = this.plane.getPtAt(this.geo);
    if (e.sqDistanceTo(elementId) < 5 * t) return elementId
}
clone(e) {

    return new gPoint2d(this.plane, e ? this.geo.clone() : this.geo)._copy(this)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = q(this.getStyle())), this
}
_toRenderNodeImpl() {

    const e = new renderPoint;
    return e.point = this.plane.getPtAt(this.geo), e.style = q(this.getStyle()), e
}
}

function defaultTopoFind(e, t, i) {

    let elementId = t.slice(0);
    for (const t of i) {

        const i = new Set(e[t]);
        let eN_EVENT_TYPE = elementId.map((e => {

            var elementId;
            const eN_EVENT_TYPE = null   == =  (elementId = e.topoName)  ||  void 0   == =  elementId ? void 0 : elementId[t];
            if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.length)) return;
            const debugWarn = eN_EVENT_TYPE.filter((e => i.has(e))).length;
            return {

                candidate: e,
                ratio: debugWarn / eN_EVENT_TYPE.length
            }
    })).filter((e => null  ==  e ? void 0 : e.ratio)).sort(((e, t) => t.ratio - e.ratio));
if (!eN_EVENT_TYPE.length) return;
if (eN_EVENT_TYPE = eN_EVENT_TYPE.filter((e => math.MathUtil.isNearlyEqual(e.ratio, eN_EVENT_TYPE[0].ratio))), 1   == =  eN_EVENT_TYPE.length) return eN_EVENT_TYPE[0].candidate;
elementId = eN_EVENT_TYPE.map((e => e.candidate))
}
return elementId[0]
}

function makeDefaultTopoFindFunc(e) {

    return (t, i) => defaultTopoFind(t, i, e)
}

function askForGNodeId(e, t, i, elementId) {

    taggedGNodeIdToGeo(i, function(e, t, i) {

        e.topoNameToGNodeIdMap.delete("");
        const {

            key: elementId,
            arrayFields: eN_EVENT_TYPE
        } = function(e) {

        const t = isTopoNameValid(e);
        debugWarn.assert(t, "拓扑命名不合法", "tiansk", "2021-08-05");
        const i = Object.keys(e).filter((i => {

            const elementId = ii(e[i]);
            return elementId  &&  delete t[i], elementId
        }));
    if (!i.length) throw new Error("拓扑命名非法");
    i.sort();
    const elementId = i.map((t => {

        const i = e[t];
        ("" + i).includes("=")  &&  debugWarn.assert(!1, "拓扑命名不能存在“=”", "tiansk", "2021-08-05");
        let elementId = t + ".";
        return elementId  +=  "number"  ==  typeof i ? i.toFixed(0) : e[t], elementId
    })).join("=");
return {

    key: elementId,
    arrayFields: Object.keys(t).length ? t : void 0
}
}(t), r = e.topoNameToGNodeIdMap.get(elementId);
if (null  ==  r ? void 0 : r.length) {

    if (!i) return debugWarn.assert(1   == =  r.length, "命名错误", "tiansk", "2021-08-06"), r[0].id;
    const e = i(t, r);
    if (e) return e.id
}
const eventManagerGeneric = JSON.stringify([...e.topoNameToGNodeIdMap]),
event = JSON.parse(eventManagerGeneric),
elementEvent = new Map(event);
let elementIdEvent;
if (e.topoNameToGNodeIdMap = elementEvent, e.topoNameToGNodeIdMap.size) {

    const t = [...e.topoNameToGNodeIdMap.values()].flat(100).map((e => e.id));
    elementIdEvent = Math.max(...t)
} else elementIdEvent = 0;
elementIdEvent++;
let selectionEvent = elementEvent.get(elementId);
return selectionEvent  ||  (selectionEvent = [], elementEvent.set(elementId, selectionEvent)), selectionEvent.push({

    id: elementIdEvent,
    topoName: eN_EVENT_TYPE
}), elementIdEvent
}(e, t, elementId)), taggedTopoNameToGeo(i, t)
}
class gCurve2d extends gGeoNode2d {

    constructor(e, t) {

        super(e, t)
    }
getType() {

    return gNODE_TYPE.GCurve2d
}
intersected(e, t, i) {

    const elementId = new math.Vector2,
    eN_EVENT_TYPE = this.plane.getUVAt(e);
    if (math.MathAlg.CalculateDistance.pointToCurve2d(eN_EVENT_TYPE, this.geo, elementId) < t) return this.plane.getPtAt(elementId)
}
clone() {

    return new gCurve2d(this.plane, this.geo.clone())._copy(this)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = K(this.getStyle())), this
}
_toRenderNodeImpl(e) {

    const t = this.geo.discrete(e),
    i = new renderEdge;
    return i.points = [t.map((e => this.plane.getPtAt(e)))], i.style = K(this.getStyle()), i
}
}
class gSurface extends gNode3d {

    constructor(e) {

        super(), this.geo = e
    }
getType() {

    return gNODE_TYPE.GSurface
}
getBoundingBox() {

    return this.geo.getBoundingBox()
}
transform(e) {

    return !!this.geo.transform(e)
}
intersected(e, t, i) {

    const elementId = this.geo.clone();
    if (i) {

        const t = z(e, i),
        eN_EVENT_TYPE = math.MathAlg.CalculateIntersect.curveSurface(t, elementId);
        if (eN_EVENT_TYPE.length > 0) {

            const i = eN_EVENT_TYPE[0];
            try {

                if (elementId.containsPoint(i)  &&  t.containsProjectedPt(i)) return i
            } catch (e) {

            console.error(e), math.Log.e([elementId], "face 不合法")
        }
}
} else if (math.MathAlg.CalculateDistance.pointToSurface(e, elementId) < t) return e
}
clone(e) {

    return new gSurface(e ? this.geo.clone() : this.geo)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = getFaceStyle(this.getStyle())), this
}
_toRenderNodeImpl(e) {

    const t = new renderMesh;
    try {

        const i = this.geo.tessellate(!1, e),
        {

            vertices: elementId,
            faces: eN_EVENT_TYPE,
            normals: debugWarn,
            uvs: r
        } = i.mesh;
    t.setVerts(elementId.map((([e, t, i]) => ({

        eventManager: e,
        y: t,
        z: i
    })))), eN_EVENT_TYPE  &&  t.setIndices(eN_EVENT_TYPE), debugWarn  &&  t.setNormals(debugWarn.map((([e, t, i]) => ({

    eventManager: e,
    y: t,
    z: i
})))), r  &&  setUVToRenderMesh(this.doc, r, this.getStyle().face, t)
} catch (e) {

console.error(e), debugWarn.warn(!1, "invalid GSurface", "", "")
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
constructor(e, t, i = !0) {

    super(), this._gfaceList = [], this._gedgeList = [], this.resetBody(e, t, i)
}
resetBody(e, t, i) {

    if (this._geo = e, this._gfaceList.splice(0), this._gedgeList.splice(0), e.getFaces().forEach((e => {

        var i;
        const elementId = new gFace(e, this);
        elementId.id = null  ! ==   (i = null  ==  t ? void 0 : t.get(e.tag))  &&  void 0  ! ==   i ? i : elementId.globalID, this._gfaceList.push(elementId)
    })), i)
for (const i of e.getEdges()) {

    if (i.getSmooth()) continue;
    if (0   == =  i.getCurve().getLength()) continue;
    const e = new gEdge(i, this);
    e.id = (null  ==  t ? void 0 : t.get(i.tag))  ||  e.globalID, this._gedgeList.push(e)
}
}
transform(e) {

    return !!this._geo.transform(e)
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
clone(e) {

    return new gBody(e ? this._geo.clone() : this._geo)._copy(this)
}
intersected(e, t, i) {

    return this._toGGroup().intersected(e, t, i)
}
getBoundingBox() {

    return this._toGGroup().getBoundingBox()
}
_toGGroup() {

    const e = new gGroup3d;
    return e.addNodes(...this._gfaceList, ...this._gedgeList), e.parent = this, e
}
_toRenderNodeImpl(e) {

    return gGroup3d.prototype._toRenderNodeImpl.call(this._toGGroup(), e)
}
_copy(e) {

    super._copy(e);
    const t = e.getBodyChildren(),
    i = this.getBodyChildren();
    for (let e = 0; e < t.length; e++) i[e].copyFlagsAndStyle(t[e]);
    return this
}
}
class gMesh extends gNode3d {

    constructor(e, t, i, elementId) {

        super(), this._verts = e, this._indices = t, this._normals = i, this._uvs = elementId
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
transform(e) {

    if (this._verts)
    for (let t = 0; t < this._verts.length / 3; t++) {

        const i = new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]);
        i.transform(e), this._verts[3 * t] = i.eventManager, this._verts[3 * t + 1] = i.y, this._verts[3 * t + 2] = i.z
    }
if (this._normals)
for (let t = 0; t < this._normals.length / 3; t++) {

    const i = new math.Vector3(this._normals[3 * t], this._normals[3 * t + 1], this._normals[3 * t + 2]);
    i.vecTransform(e), this._normals[3 * t] = i.eventManager, this._normals[3 * t + 1] = i.y, this._normals[3 * t + 2] = i.z
}
return !0
}
clone() {

    const e = new gMesh(Float32Array.from(this._verts), Uint32Array.from(this._indices), Float32Array.from(this._normals), Float32Array.from(this._uvs));
    return e._copy(this), e
}
getBoundingBox() {

    const e = new math.Box3;
    for (let t = 0; t < this._verts.length / 3; t++) {

        const i = new math.Vector3(this._verts[3 * t], this._verts[3 * t + 1], this._verts[3 * t + 2]);
        e.expandByPoint(i)
    }
return e
}
toIFlatMesh() {

    return {

        vertices: [...this._verts],
        faces: [...this._indices],
        normals: [...this._normals],
        uvs: [...this._uvs]
    }
}
intersected(e, t, i) {

    if (B(z(e, i), this.getBoundingBox(), t)) return G(e, i, this.toIFlatMesh())
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = getFaceStyle(this.getStyle())), this
}
_toRenderNodeImpl(e) {

    const t = new renderMesh;
    t.setVerts(this._verts), t.setIndices(this._indices), t.setNormals(this._normals);
    const i = this.getStyle();
    if (this.isContent) {

        const e = [];
        for (let t = 0; t < this._uvs.length; t  +=  2) e.push([this._uvs[t], this._uvs[t + 1]]);
        const elementId = i.face;
        elementId  &&  applyContentMaterialToUV(e, elementId.rotation, elementId.tileSizeX, elementId.tileSizeY, elementId.paveMethod, elementId.offsetX, elementId.offsetY), t.setUVs(e.map((([e, t]) => ({

            eventManager: e,
            y: t
        }))))
} else setUVToRenderMesh(this.doc, this._uvs, i.face, t, this.keepUV);
return t.style = i, t.userData = this.userData, t
}
}
class gText3d extends gNode3d {

    constructor(e, t) {

        super(), this.text = e, this.position = math.Vector3.math(), t  &&  (this.position = t)
    }
getType() {

    return gNODE_TYPE.GText3d
}
getBoundingBox() {

    return new math.Box3
}
transform(e) {

    return !!this.position.transform(e)
}
intersected(e, t, i) {
}
clone() {

    return new gText3d(this.text)._copy(this)
}
setStyle(e) {

    return super.setStyle(e), this._renderNode  &&  (this._renderNode.style = j(this.getStyle())), this
}
_toRenderNodeImpl() {

    const e = new renderText;
    return e.text = this.text, e.style = j(this.getStyle()), e.position = this.position.toXYZ(), e
}
_copy(e) {

    return super._copy(e), this.position = e.position.clone(), this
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
set renderFeature(e) {

    this.renderFeature.geometry  ! ==   e.geometry  &&  (this._renderFeature = {

        geometry: e.geometry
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
updateElementTransformationDynamic(e, t) {
}
updateElementVisible(e, t) {
}
render() {
}
isSync() {

    return !0
}
set camera(e) {

    this._viewCamera = e
}
get camera() {

    return this._viewCamera
}
}
iRender._idTotal = 0;
class uniqueElementUtil {

    static getOrCreateUniqueElement(e, t) {

        const i = e.getAllElementsByCtor(t);
        return debugWarn.assert(i.length < 2, "该Element不是唯一的?", "tiansk", "2020-04-13"), 1   == =  i.length ? i[0] : e.create(t)
    }
static getUniqueElement(e, t) {

    const i = e.getAllElementsByCtor(t);
    return debugWarn.assert(i.length < 2, "该Element不是唯一的?", "tiansk", "2020-04-13"), i[0]
}
}
class uniqueElement extends element {

    get category() {

        return Ct
    }
}
class workPlane {

    constructor(e, t) {

        this._name = "工作平面", this._gnodeElementID = elementId.INVALID, e instanceof math.Plane ? this._ctorByPlane(e) : function(e) {

            if (e  &&  "number"  ==  typeof e.id  &&  e.elementId instanceof elementId  &&  e.geo instanceof brep.Face) return e
        }(e) ? this._ctorByGFace(e, t) : this._ctorByPlane(math.Plane.XOY())
}
clone() {

    const e = new workPlane;
    return e._plane = this._plane, e._gnodeElementID = this._gnodeElementID, e
}
get plane() {

    return this._plane
}
set plane(e) {

    this._plane = e
}
get name() {

    return this._name
}
set name(e) {

    this._name = e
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
load(e) {

    return this._plane = math.Plane.XOY().load(e.plane), this._gnodeElementID = new elementId(e.gnodeElementID), this._name = e.name, this
}
_ctorByPlane(e) {

    this._plane = e
}
_ctorByGFace(e, t) {

    debugWarn.warn(t, "doc为空", "zhouyang", "2020-04-29"), this._gnodeElementID = e.elementId, t.getElementById(e.elementId)  ||  debugWarn.warn(!1, `can not find associate element by element id [${
            e.elementId
        }]`, "", "");
const i = e.geo.getSurface();
i instanceof math.Plane ? this._plane = i.clone() : (debugWarn.warn(!1, "workingplane picking eventManagerGeneric non-plane surface, use XOY plane instead", "", ""), this._plane = math.Plane.XOY())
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

    constructor(e) {

        this._config = e
    }
init(e) {

    this._db = e
}
clone() {

    return new this.constructor(this._config)
}
}
var eN_SIMPLE_CALC_OPERATION;
! function(e) {

    e[e.EN_ASSIGN = 0] = "EN_ASSIGN", e[e.EN_ADD = 1] = "EN_ADD", e[e.EN_SUB = 2] = "EN_SUB", e[e.EN_MULTI = 3] = "EN_MULTI", e[e.EN_DIV = 4] = "EN_DIV"
}(eN_SIMPLE_CALC_OPERATION  ||  (eN_SIMPLE_CALC_OPERATION = {
}));
class simpleCalculator extends baseCalculator {

    constructor(e) {

        super(e)
    }
getOutputProperty() {

    return this._config.outPropertyName
}
getInputPropertyIds() {

    const e = [this._db.genPropertyId(this._config.inputPropertyName1)];
    return this._config.inputPropertyName2  &&  e.push(this._db.genPropertyId(this._config.inputPropertyName2)), e
}
execute() {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

const {

    outPropertyName: e,
    inputPropertyName1: t,
    inputPropertyName2: i
} = this._config;
if (debugWarn.assert(t, "操作符1不能为空", "tiansk", "2020-04-13"), this._config.operation   == =  eN_SIMPLE_CALC_OPERATION.EN_ASSIGN) return debugWarn.assert(!i, "赋值操作不需要操作符2", "tiansk", "2020-04-13"), this._db[this._config.outPropertyName] = this._db[this._config.inputPropertyName1], !0;
switch (debugWarn.assert(i, "操作符2不能为空", "tiansk", "2020-04-13"), this._config.operation) {

    case eN_SIMPLE_CALC_OPERATION.EN_ADD:
    return this._db[e] = this._db[t] + this._db[i], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_SUB:
    return this._db[e] = this._db[t] - this._db[i], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_MULTI:
    return this._db[e] = this._db[t] * this._db[i], !0;
    case eN_SIMPLE_CALC_OPERATION.EN_DIV:
    return this._db[e] = this._db[t] / this._db[i], !0
}
throw new Error("not support this operation")
}))
}
}
class tmpElementPainter {

    constructor(e) {

        this._tmpGRepRemoved = !1, this._doc = e, this._tmpElementId = e.create(tmpElement).init().id
    }
get tmpElement() {

    const e = this._doc.getElementById(this._tmpElementId);
    return debugWarn.assert(e, "ele为空", "zhouyang", ""), e
}
drawTmpCurve(e, t) {

    const i = new gRep,
    elementId = i.addCurve3d(e);
    void 0  ! ==   t  &&  elementId.setStyle({

        line: {

            color: t
        }
}), this.drawTmpGRep(i)
}
drawTmpLine(e, t, i) {

    if (e.equals(t)) return;
    const elementId = new gRep,
    eN_EVENT_TYPE = elementId.addCurve3d(new math.Line3d(e, t));
    void 0  ! ==   i  &&  eN_EVENT_TYPE.setStyle({

        line: {

            color: i
        }
}), this.drawTmpGRep(elementId)
}
drawTmpRect(e, t, i) {

    const elementId = Math.min(e.eventManager, t.eventManager);
    let eN_EVENT_TYPE = Math.min(e.y, t.y);
    const debugWarn = Math.max(e.eventManager, t.eventManager);
    let r = Math.max(e.y, t.y);
    e.y > t.y ? (eN_EVENT_TYPE = t.y, r = e.y) : (eN_EVENT_TYPE = e.y, r = t.y);
    const eventManagerGeneric = [new math.Vector2(elementId, eN_EVENT_TYPE), new math.Vector2(debugWarn, eN_EVENT_TYPE), new math.Vector2(debugWarn, r), new math.Vector2(elementId, r)],
    event = new gRep,
    {

        length: elementEvent
    } = eventManagerGeneric;
for (let e = 0; e < elementEvent; e++) {

    const t = new gCurve3d(new math.Line3d(eventManagerGeneric[e].toXYZ(), eventManagerGeneric[(e + 1) % elementEvent].toXYZ()));
    event.addNode(t)
}
this.drawTmpGRep(event, i)
}
drawTmpTriangle(e, t, i) {

    const elementId = new gRep;
    elementId.addCurve3d(new math.Line3d(e, t)), elementId.addCurve3d(new math.Line3d(e, i)), elementId.addCurve3d(new math.Line3d(i, t)), this.drawTmpGRep(elementId)
}
drawTmpGRep(e, t = 8947848, i = !1) {

    e.enableRenderFeature = i, e.canGpuPick = !1, e.elementId = this._tmpElementId, e.setStyle({

        line: {

            color: t,
            width: 1
        }
}), this.tmpElement.setGRep(e), this._tmpGRepRemoved = !1
}
clearTmp() {

    this._tmpGRepRemoved  ||  this._doc.getElementById(this._tmpElementId)  &&  (this.drawTmpGRep(gRep.empty), this._tmpGRepRemoved = !0, highLight.getInstance().getSelectedGNodes().length  &&  highLight.getInstance().clear(), this._doc.updateView())
}
destroy() {

    this.clearTmp(), this._doc.deleteElementsById(this._tmpElementId), delete this._tmpElement
}
}

function keyOf(e) {

    return e
}
class documentManager {

    constructor() {

        this._uuidToDocuments = new Map, this._shouleSendEvent = !1
    }
static getInstance() {

    return documentManager._instance  ||  (documentManager._instance = new documentManager, documentManager._instance._shouleSendEvent = !0), documentManager._instance
}
getDocumentByUUID(e) {

    const t = this._uuidToDocuments.get(e);
    if (t) return t
}
getDocumentCount() {

    return this._uuidToDocuments.size
}
openDocument(e) {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

debugWarn.assert(void 0  ! ==   e.documentName  &&  void 0  ! ==   e.docUUID, "不存在此runtimeId的document!", "zhouyang", "2020-04-20");
const t = this.createMainDocument(e.documentName, e.docUUID),
i = new docSaver(t);
if (yield i.load(e)) return this._shouleSendEvent  &&  eventManager.dispatchEvent(new messageEvent(eN_EVENT_TYPE.DOCUMENT_OPENED, t)), t
}))
}
createMainDocument(e, t) {

    const i = new tDocument(e, eN_DOCUMENT_TYPE.PROJECT_DOC, t);
    return debugWarn.assert(!this._uuidToDocuments.get(i.getUUID()), "uuid重复", "tiansk", "2020-09-15"), this._uuidToDocuments.set(i.getUUID(), i), this._shouleSendEvent  &&  eventManager.dispatchEvent(new g(eN_EVENT_TYPE.DOCUMENT_OPENED, i)), i
}
closeDocument(e) {

    const t = this._uuidToDocuments.get(e);
    return t  &&  t.elementMgr.clear(), this._uuidToDocuments.delete(e)  &&  this._shouleSendEvent  &&  eventManager.dispatchEvent(new g(eN_EVENT_TYPE.DOCUMENT_CLOSED)), !0
}
}
class resourceCache {

    constructor() {

        this._elementId2Key = new Map
    }
deleteCacheByElementId(e) {

    const t = this._elementId2Key.get(e);
    t  &&  (this._elementId2Key.delete(e), Array.from(this._elementId2Key.values()).includes(t)  ||  t  &&  this._deleteCache(t))
}
get(e, t) {

    const i = this._getCacheKey(e, t);
    if (i) return this._doGet(i, t)
}
set(e, t, i) {

    const elementId = this._getCacheKey(e, i);
    elementId  &&  this._doSet(elementId, t, i)
}
_doSet(e, t, i) {

    i  &&  i.elementId  &&  this._elementId2Key.set(i.elementId, e)
}
_doGet(e, t) {

    t  &&  t.elementId  &&  !this._elementId2Key.has(t.elementId)  &&  this._elementId2Key.set(t.elementId, e)
}
_getCacheKey(e, t = {
}) {

if (!t.skipCache) return t.cacheKey ? t.cacheKey : this._doGenerateCacheKey(e)
}
_doGenerateCacheKey(e) {

    return e
}
}
class loader {

    constructor(e) {

        this._cache = e
    }
load(e, t) {

    const i = this.getFromCache(e, t);
    if (i) return i;
    const elementId = this.doLoad(e, t).then((e => e));
    return this._cache.set(e, elementId, t), elementId
}
getFromCache(e, t) {

    return this._cache.get(e, t)
}
clearCache() {

    this._cache.clear()
}
}
class catalog {

    static get mtop() {

        return this._mtop  ||  (debugWarn.assert(this._registerMtopFunc, "请注册mtop", "tiansk", "2002-10-12"), this._mtop = this._registerMtopFunc()), this._mtop
    }
static getProductById(e) {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

if (this._getProductById) return this._getProductById(e);
const t = {

    tenant: this.config.tenant,
    lang: this.config.language,
    branch: this.config.region,
    id: e,
    disablecache: !1,
    timestamp: 0
};
return this.mtop.Catalog.getProductById({

    data: t
}).then((e => {

const t = e.data;
return t  &&  t.result  &&  t.result.item  &&  t.code  &&  "SUCCESS"   == =  t.code ? t.result.item : Promise.reject(t)
})).catch((e => Promise.reject(e)))
}))
}
static setMtopRegisterFunc(e) {

    this._registerMtopFunc = e
}
static regiterGetProductById(e) {

    this._getProductById = e
}
}

function bi(e) {

    return !!e.attributes.find((e => {

        var t, i;
        return "ContentType"   == =  e.name  &&  (null   == =  (i = null   == =  (t = e.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  i ? void 0 : i.includes("/paint"))
    }))
}

function Ai(e) {

    return !!e.attributes.find((e => {

        var t, i;
        return "ContentType"   == =  e.name  &&  (null   == =  (i = null   == =  (t = e.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  i ? void 0 : i.includes("material/wallwrap"))
    }))
}

function Di(e) {

    var t;
    const i = null   == =  (t = e.attributes.find((e => "attr-is-transparent"   == =  e.id)))  ||  void 0   == =  t ? void 0 : t.values[0];
    return !!i  &&  "true"   == =  i.value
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
static create(e) {

    const t = new productMeta;
    return t.jsonData.load(productMeta.getMetaProps(e)), t
}
static getMetaProps(e) {

    var t;
    const i = e => e  &&  e.thumbnail ? e.thumbnail : e.model ? e.model  &&  e.model.textureUrl  &&  !e.model.textureUrl.includes("data:image") ? e.model.textureUrl.indexOf("?") > 0 ? e.model.textureUrl + "&type=icon" : e.model.textureUrl + "?type=icon" : e.model.textureUrl : "",
    elementId = (e => {

        let t = Fi.Unknown;
        switch (e.productType) {

            case "Wallpapers":
            case "FloorTiles":
            t = Fi.Material;
            break;
            case "3D":
            t = Fi.Model;
            break;
            default:
            bi(e) ? t = Fi.Material : e.productType  &&  (t = e.productType)
        }
    return t
})(e);
return {

    id: e.id,
    name: e.name  ||  "",
    unit: e.unit  ||  "cm",
    productType: elementId,
    imageResized: e.imagesResize  &&  e.imagesResize[0] ? e.imagesResize[0] : i(e),
    image: e.images  &&  e.images[0] ? e.images[0] : i(e),
    vendor: e.vendor  ||  "",
    boundingBox: e.boundingBox,
    categoryId: (null   == =  (t = e.categories)  ||  void 0   == =  t ? void 0 : t.length) ? e.categories[0] : ""
}
}
setJsonData(e, t) {

    const i = this.jsonData.clone();
    i.set(e, t), this.jsonData = i
}
deleteJsonData(e) {

    const t = this.jsonData.clone();
    t.delete(e), this.jsonData = t
}
getJsonData(e) {

    return this.jsonData.get(e)
}
clone() {

    const e = new productMeta;
    return e.jsonData = this.jsonData.clone(), e
}
}
class unit {

    static ConvertToMeter(e, t) {

        return Number(t) * unit.ConvertToMeterFactor[e.toLowerCase()]
    }
static ConvertToMilliMeter(e, t) {

    return Number(t) * unit.ConvertToMeterFactor[e.toLowerCase()] * 1e3
}
}
unit.ConvertToMeterFactor = {

    feet: .3048,
    elementMeta: .3048,
    inches: .0254,
    in: .0254,
    cm: .01,
    dm: .1,
    familyLoadEvent: 1,
    km: 1e3,
    mm: .001,
    meters: 1,
    centimeters: .01,
    kilometers: 1e3,
    millimeters: .001
};
class Li {

    static updateMeta(e, t) {

        const i = t.boundingBox ? t.boundingBox : {

            xLen: 100,
            yLen: 100,
            zLen: 100
        },
    elementId = t.model ? t.model : {

        modelUrl: "",
        textureUrl: ""
    },
eN_EVENT_TYPE = {

    XLength: unit.ConvertToMeter(e.getJsonData("unit"), i.xLen),
    YLength: unit.ConvertToMeter(e.getJsonData("unit"), i.yLen),
    ZLength: unit.ConvertToMeter(e.getJsonData("unit"), i.zLen),
    modelTexture: elementId.textureUrl,
    model3d: elementId.modelBinaryUrl  ||  elementId.modelNormalizedUrl  ||  elementId.modelUrl
};
return e.jsonData.load(Object.assign(Object.assign({
}, e.jsonData.json), eN_EVENT_TYPE)), e
}
}
class ki {

    static updateMeta(e, t) {

        var i;
        let elementId = 100,
        eN_EVENT_TYPE = 100;
        if (t.tileSize) {

            const e = t.tileSize;
            if (e.includes(", ")) {

                const t = e.split(", "),
                i = Number(t[0]),
                debugWarn = Number(t[1]);
                i > 0  &&  debugWarn > 0  &&  (elementId = i, eN_EVENT_TYPE = debugWarn)
            } else {

            const t = Number(e);
            t > 0  &&  (elementId = t, eN_EVENT_TYPE = t)
        }
}
const debugWarn = bi(t),
r = function(e) {

    var t;
    const i = null   == =  (t = e.attributes.find((e => "AssetType"   == =  e.name)))  ||  void 0   == =  t ? void 0 : t.free[0];
    if (!i) return;
    const elementId = Number.parseInt(i, 10);
    return Number.isNaN(elementId) ? void 0 : elementId
}(t);
let eventManagerGeneric = t.model  &&  (t.model.textureUrlLow  ||  t.model.textureUrl)  ||  "";
t.attributes.find((e => "AssetType"   == =  e.name))  &&  debugWarn  &&  void 0  ! ==   r  &&  (eventManagerGeneric = "");
const event = {

    tileSize: {

        eventManager: unit.ConvertToMilliMeter(e.getJsonData("unit"), elementId),
        y: unit.ConvertToMilliMeter(e.getJsonData("unit"), eN_EVENT_TYPE)
    },
textureUrl: eventManagerGeneric,
color: r,
colorName: debugWarn ? null   == =  (i = t.color)  ||  void 0   == =  i ? void 0 : i.displayName : "",
normalTextureUrl: "",
normalTileSizeX: 0,
normalTileSizeY: 0,
paveMethod: Ai(t) ? "stretch" : "repeat",
isTransparent: Di(t)
};
return t.model  &&  t.model.normalTextureUrl  &&  (event.normalTextureUrl = t.model.normalTextureUrl, event.normalTileSizeX = event.tileSize.eventManager, event.normalTileSizeY = event.tileSize.y), e.jsonData.load(Object.assign(Object.assign({
}, e.jsonData.json), event)), e
}
}
class Ri {

    static updateMeta(e, t) {

        let i = "";
        t.profile  &&  (i = t.profile);
        const elementId = {

            profileSize: t.profileSize,
            proprofileSvg: i
        };
    return e.jsonData.load(Object.assign(Object.assign({
    }, e.jsonData.json), elementId)), e
}
}
const Fi = {

    Unknown: "unknown",
    Model: "3D",
    Material: "Wallpapers",
    ProfileSvg: "Profile"
};
class Vi {

    static build(e) {

        debugWarn.assert(e, "failed to build product meta: missing data", "luting", "2020-05-11");
        const t = productMeta.create(e);
        switch ((bi(e)  ||  "ParamPaintTemplate"   == =  t.getJsonData("productType"))  &&  t.setJsonData("productType", Fi.Material), t.getJsonData("productType")) {

            case Fi.Model:
            return Li.updateMeta(t, e);
            case Fi.Material:
            return ki.updateMeta(t, e);
            case Fi.ProfileSvg:
            return Ri.updateMeta(t, e)
        }
    return e
}
}
class cataLogManager {

    constructor() {

        this._buildingPromiseBySeekId = new Map
    }
static getInstance() {

    return cataLogManager._instance  ||  (cataLogManager._instance = new cataLogManager), cataLogManager._instance
}
getProductBySeekId(e, t) {

    return function(e, t, i, elementId) {

        function eN_EVENT_TYPE(e) {

            return e instanceof i ? e : new i((function(t) {

                t(e)
            }))
    }
return new(i  ||  (i = Promise))((function(t, i) {

    function debugWarn(e) {

        try {

            eventManagerGeneric(elementId.next(e))
        } catch (e) {

        i(e)
    }
}

function r(e) {

    try {

        eventManagerGeneric(elementId.throw(e))
    } catch (e) {

    i(e)
}
}

function eventManagerGeneric(e) {

    e.done ? t(e.value) : eN_EVENT_TYPE(e.value).then(debugWarn, r)
}
eventManagerGeneric((elementId = elementId.apply(e, [])).next())
}))
}(this, 0, void 0, (function*() {

debugWarn.assert(e, "invalid seekId", "luting", "2020-05-11");
const i = t ? void 0 : this._buildingPromiseBySeekId.get(e);
if (i) return i;
let elementId = !1;
const eN_EVENT_TYPE = yield catalog.getProductById(e).catch((e => {

    elementId = !0
}));
if (elementId) return;
const r = Vi.build(eN_EVENT_TYPE.item  ||  eN_EVENT_TYPE);
return this._buildingPromiseBySeekId.set(e, r), r
}))
}
getProductBySeekIdFromCache(e) {

    return debugWarn.assert(e, "invalid seekId", "luting", "2020-05-11"), this._buildingPromiseBySeekId.get(e)
}
deleteCacheBySeekId(e) {

    return this._buildingPromiseBySeekId.delete(e)
}
}
const globalURLTranformer = new class {

    transform(e) {

        var t;
        return (null   == =  (t = this._transformFunc)  ||  void 0   == =  t ? void 0 : t.call(this, e))  ||  e
    }
setTransformFunc(e) {

    this._transformFunc = e
}
};
class gBodyUtil {

    static drawBoxGCurves(e, t, i = {

        line: {

            dotted: !0,
            dashSize: 6,
            gapSize: 6
        }
}, elementId = 1) {

const eN_EVENT_TYPE = t.clone();
if (!eN_EVENT_TYPE.isValid()) return;
if (!math.MathUtil.isNearlyEqual(1, elementId)) {

    const e = eN_EVENT_TYPE.getSize().multiply(elementId);
    eN_EVENT_TYPE.setFromCenterAndSize(eN_EVENT_TYPE.getCenter(), e)
}
const debugWarn = eN_EVENT_TYPE.getSize(),
r = new math.Vector3(eN_EVENT_TYPE.min.eventManager, eN_EVENT_TYPE.min.y, eN_EVENT_TYPE.min.z),
eventManagerGeneric = new math.Vector3(r.eventManager + debugWarn.eventManager, r.y, r.z),
event = new math.Vector3(r.eventManager + debugWarn.eventManager, r.y + debugWarn.y, r.z),
elementEvent = new math.Vector3(r.eventManager, r.y + debugWarn.y, r.z),
elementIdEvent = new math.Vector3(r.eventManager, r.y, r.z + debugWarn.z),
selectionEvent = new math.Vector3(r.eventManager + debugWarn.eventManager, r.y, r.z + debugWarn.z),
snappeddEvent = new math.Vector3(r.eventManager + debugWarn.eventManager, r.y + debugWarn.y, r.z + debugWarn.z),
messageEvent = new math.Vector3(r.eventManager, r.y + debugWarn.y, r.z + debugWarn.z),
g = [];
[
    [r, eventManagerGeneric],
    [eventManagerGeneric, event],
    [event, elementEvent],
    [elementEvent, r],
    [elementIdEvent, selectionEvent],
    [selectionEvent, snappeddEvent],
    [snappeddEvent, messageEvent],
    [messageEvent, elementIdEvent],
    [event, snappeddEvent],
    [selectionEvent, eventManagerGeneric],
    [elementEvent, messageEvent],
    [elementIdEvent, r]
].forEach((([e, t]) => {

e.equals(t, .01)  ||  g.push(new math.Line3d(e, t))
})), g.forEach((t => {

const elementId = e.addCurve3d(t);
elementId.canGpuPick = !1, i ? elementId.setStyle(i) : elementId.setStyle({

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
var Wi = i("Xjow"),
ji = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};
class pmMetaMgr {

    static buildProductMetaById(e, t) {

        return ji(this, void 0, void 0, (function*() {

            const i = yield Wi.Manager.instance().getProductBySeekId(e);
            if (i  &&  !(null  ==  t ? void 0 : t.dontLoadContent)) return yield this._asyncLoadContentMesh(i), i
        }))
}
static getProductsBySeekIds(e, t) {

    return ji(this, void 0, void 0, (function*() {

        yield Wi.Manager.instance().getProductsBySeekIds(e, null  ==  t ? void 0 : t.acceptPartial, void 0, t), (null  ==  t ? void 0 : t.dontLoadContent)  ||  (yield Promise.all(e.map((e => {

            const t = Wi.MetaManager.instance().getBuildingProductMeta(e);
            if (t) return this._asyncLoadContentMesh(t)
        }))))
}))
}
static _parse(e) {

    if (!e) return [];
    const t = new DataView(e);
    let i = 0;
    const elementId = t.getUint32(i, !0);
    i  +=  4;
    const eN_EVENT_TYPE = [];
    for (let debugWarn = 0; debugWarn < elementId; ++debugWarn) {

        const elementId = t.getUint32(i, !0);
        i  +=  4;
        const debugWarn = new Uint8Array(e, i, elementId),
        r = String.fromCharCode.apply(null, Array.from(debugWarn));
        i  +=  elementId, i  +=  4 - elementId % 4;
        const eventManagerGeneric = t.getUint32(i, !0);
        i  +=  4;
        const event = t.getUint16(i, !0);
        i  +=  2;
        const elementEvent = t.getUint16(i, !0);
        i  +=  2;
        const elementIdEvent = {
        };
    elementIdEvent.vertices = new Float32Array(e, i, 3 * eventManagerGeneric), i  +=  3 * eventManagerGeneric * 4, event  &&  (elementIdEvent.normals = new Float32Array(e, i, 3 * eventManagerGeneric), i  +=  3 * eventManagerGeneric * 4), elementEvent  &&  (elementIdEvent.uvs = new Float32Array(e, i, 2 * eventManagerGeneric), i  +=  2 * eventManagerGeneric * 4);
    const selectionEvent = elementIdEvent.vertices.length / 3;
    elementIdEvent.indices = new Uint32Array(selectionEvent);
    for (let e = 0; e < selectionEvent; e++) elementIdEvent.indices[e] = e;
    elementIdEvent.name = r, eN_EVENT_TYPE.push(elementIdEvent)
}
return eN_EVENT_TYPE
}
static _getTransformMatrix(e) {

    const t = this._getMeshsBounding(e),
    i = t.getSize();
    let elementId = 1,
    eN_EVENT_TYPE = 1,
    debugWarn = 1;
    this._nearlyEquals(i.y, 0)  ||  (debugWarn = 1 / i.y), this._nearlyEquals(i.eventManager, 0)  ||  (elementId = 1 / i.eventManager), this._nearlyEquals(i.z, 0)  ||  (eN_EVENT_TYPE = 1 / i.z);
    const r = t.getCenter().multiply(-1),
    eventManagerGeneric = math.Matrix4.makeTranslate(r),
    event = math.Matrix4.makeRotateX(Math.PI / 2),
    elementEvent = math.Matrix4.makeScale(new math.Vector3, new math.Vector3(elementId, eN_EVENT_TYPE, debugWarn)),
    elementIdEvent = math.Matrix4.makeTranslate({

        eventManager: .5,
        y: -.5,
        z: .5
    });
return eventManagerGeneric.preMultiply(event).preMultiply(elementEvent).preMultiply(elementIdEvent)
}
static _getMeshsBounding(e) {

    const t = new math.Box3,
    i = math.Vector3.tmp();
    for (const elementId of e) {

        const e = elementId.vertices,
        eN_EVENT_TYPE = new math.Box3;
        for (let t = 0; t < e.length; t  +=  3) i.eventManager = e[t], i.y = e[t + 1], i.z = e[t + 2], eN_EVENT_TYPE.expandByPoint(i);
        t.expandByPoint(eN_EVENT_TYPE.max), t.expandByPoint(eN_EVENT_TYPE.min)
    }
return t
}
static _nearlyEquals(e, t, i = 1e-6) {

    return Math.abs(e - t)  <=  i
}
static _applyMatrix(e, t, i = !1) {

    for (let elementId = 0; elementId < e.length; elementId  +=  3) {

        const eN_EVENT_TYPE = math.Vector3.tmp(e[elementId], e[elementId + 1], e[elementId + 2]);
        i ? eN_EVENT_TYPE.vecTransform(t) : eN_EVENT_TYPE.transform(t), e[elementId] = eN_EVENT_TYPE.eventManager, e[elementId + 1] = eN_EVENT_TYPE.y, e[elementId + 2] = eN_EVENT_TYPE.z
    }
}
static _asyncLoadContentMesh(e) {

    return ji(this, void 0, void 0, (function*() {

        const t = e.model3d;
        if (!t) return;
        yield this._cacheContentMesh(e, t, "_cachedObjData");
        const i = t.lastIndexOf("/");
        if (i < 0) return;
        const elementId = t.substring(0, i) + "/bobj2uv" + t.substring(i);
        yield this._cacheContentMesh(e, elementId, "_cachedObjData2")
    }))
}
static _cacheContentMesh(e, t, i) {

    return ji(this, void 0, void 0, (function*() {

        if (!t) return;
        const elementId = yield axios()({

            method: "get",
            url: t,
            responseType: "arraybuffer"
        }).catch((e => console.error(e)));
    if (!elementId) return;
    const eN_EVENT_TYPE = this._parse(null  ==  elementId ? void 0 : elementId.data);
    {

        const e = this._getTransformMatrix(eN_EVENT_TYPE);
        for (const t of eN_EVENT_TYPE) this._applyMatrix(t.vertices, e), this._applyMatrix(t.normals, e, !0)
    }
const debugWarn = {
};
debugWarn[i] = eN_EVENT_TYPE, e.defineExtendedFields(debugWarn)
}))
}
}
var eN_TRANSFORM_TYPE, Xi = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};

function getPmFileFromMeta(e) {

    var t, i, elementId, eN_EVENT_TYPE;
    if (null   == =  (t = null  ==  e ? void 0 : e.userFreeData)  ||  void 0   == =  t ? void 0 : t.docUUID) return e.userFreeData;
    if (null   == =  (eN_EVENT_TYPE = null   == =  (elementId = null   == =  (i = e.userFreeData)  ||  void 0   == =  i ? void 0 : i.doc)  ||  void 0   == =  elementId ? void 0 : elementId.includes)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.call(elementId, "docUUID")) return fileUtil.parse(e.userFreeData.doc);
    const debugWarn = e.attributes.find((e => "f2a3114e-400f-4fec-89d7-719e6a228da7"   == =  e.id));
    return debugWarn ? fileUtil.parse(debugWarn.free[0]) : void 0
}

function getOssURLFile(e) {

    return Xi(this, void 0, void 0, (function*() {

        const t = yield axios()({

            method: "get",
            url: e
        }).catch((e => console.error(e)));
    if (t) return t.data
}))
}

function $i(e) {

    return Xi(this, void 0, void 0, (function*() {

        let t = !1;
        const i = yield Wi.MetaManager.instance().buildProductMetaById(e).catch((e => {

            t = !0
        }));
    if (!t  &&  i) return getPmFileFromMeta(i)
}))
}

function getPmFileBySeekIdSync(e) {

    const t = Wi.MetaManager.instance().getBuildingProductMeta(e);
    if (t) return getPmFileFromMeta(t)
}! function(e) {

e.TRANSLATE_X = "translateX", e.TRANSLATE_Y = "translateY", e.TRANSLATE_Z = "translateZ", e.ROTATE_X = "rotateX", e.ROTATE_Y = "rotateY", e.ROTATE_Z = "rotateZ"
}(eN_TRANSFORM_TYPE  ||  (eN_TRANSFORM_TYPE = {
}));
class dBTransformableElement extends dBElement {

    constructor() {

        super(...arguments), this.CALC_originalGRep = gRep.empty, this.translateX = 0, this.translateY = 0, this.translateZ = 0, this.rotateX = 0, this.rotateY = 0, this.rotateZ = 0, this.materialId = "", this.textureRotation = 0, this.paveMethod = eNUM_PAVE_METHOD.REPEAT, this.textureTileSizeX = 0, this.textureTileSizeY = 0, this.textureOffsetX = 0, this.textureOffsetY = 0, this.INVISIBLE_condition = !1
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

    this._db.CALC_originalGRep = new gRep
}
getTransformParam(e) {

    const t = this.db[e];
    return debugWarn.assert(void 0  ! ==   t, "未支持的类型", "zhouyang", "2020-05-19"), t
}
getPosition() {

    return new math.Vector3(this._db.translateX, this._db.translateY, this._db.translateZ)
}
getRotation() {

    return new math.Vector3(this._db.rotateX, this._db.rotateY, this._db.rotateZ)
}
setTransformParam(e, t) {

    this.getTransformParam(e), this.db[e] = t
}
getTransformMatrix() {

    return math.Matrix4.makeRotateX(math.MathUtil.degreeToRadius(this._db.rotateX)).applyRotate(new math.Vector3, math.Vector3.gCurve3d(), math.MathUtil.degreeToRadius(this._db.rotateY)).applyRotate(new math.Vector3, math.Vector3.isNumber(), math.MathUtil.degreeToRadius(this._db.rotateZ)).applyTranslate({

        eventManager: this._db.translateX,
        y: this._db.translateY,
        z: this._db.translateZ
    })
}
translate(e) {

    return this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X, e.eventManager + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X)), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y, e.y + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y)), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z, e.z + this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z)), !0
}
get invisiableCondition() {

    return this._db.INVISIBLE_condition
}
};
transformableElement = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("TransformableElement", dBTransformableElement)], transformableElement);
let content = class extends transformableElement {

    init(e, t) {

        return this._db.seekId = e, this._db.xSize = t.eventManager, this._db.ySize = t.y, this._db.zSize = t.z, this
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

    const e = new math.Vector3(this._db.xSize, 0, this._db.zSize),
    t = new math.Vector3(0, -this._db.ySize, 0),
    i = new math.Box3([t, e]).getCornerPts().map((e => e.transform(this.getTransformMatrix()))),
    elementId = [];
    for (let e = 0; e < 4; e++) elementId.push(new math.Line3d(i[e], i[(e + 1) % 4])), elementId.push(new math.Line3d(i[e + 4], i[(e + 1) % 4 + 4])), elementId.push(new math.Line3d(i[e], i[e + 4]));
    return [new gCurves(elementId)]
}
getXYZSize() {

    return new math.Vector3(this._db.xSize, this._db.ySize, this._db.zSize)
}
setXYZSize(e, t, i) {

    e  &&  (this._db.xSize = e), t  &&  (this._db.ySize = t), i  &&  (this._db.zSize = i)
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
setCompMaterialMap(e) {

    this._db.compMaterialMap = e
}
getCompMaterialAngleMap() {

    return this._db.compMaterialAngleMap
}
getCompMaterialTypeMap() {

    return this._db.compMaterialTypeMap
}
};
content = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("Content", dBContent)], content);
const sn = new class extends category {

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

    const e = this._db.getDoc().getElementById(this._db.id),
    t = e.getTransformMatrix(),
    i = this._getStyle();
    {

        const elementId = new gRep,
        eN_EVENT_TYPE = gRepRef.create(e.getOriginalGRep(), e.id, {

            matrix: t,
            overriddenStyle: i
        });
    elementId.addNode(eN_EVENT_TYPE), this._db.CALC_GRep = elementId
}
if (globalModelConfig.instanceReplace  &&  e.category   == =  sn) {

    const elementId = new gRep,
    eN_EVENT_TYPE = gRepRef.create(e.db.CALC_OriginReplacedGRep, e.id, {

        matrix: t,
        overriddenStyle: i
    });
elementId.addNode(eN_EVENT_TYPE), this._db.CALC_ReplacedGRep = elementId
}
return !0
}
_getStyle() {

    if (!this._db.materialId) return;
    const e = cataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId);
    if (!e) return;
    const t = e.getJsonData("textureUrl"),
    i = e.getJsonData("tileSize"),
    elementId = this._db.textureTileSizeX  ||  i.eventManager,
    eN_EVENT_TYPE = this._db.textureTileSizeY  ||  i.y;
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

function an(e, t, i) {

    var elementId, eN_EVENT_TYPE;
    if (! function(e) {

        var t;
        const i = null   == =  (t = null  ==  e ? void 0 : e.attributes)  ||  void 0   == =  t ? void 0 : t.find((e => "attr-order-customize-size"   == =  e.id)),
        elementId = null  ==  i ? void 0 : i.free[0];
        return elementId ? JSON.parse(elementId) : elementId
    }(e)) return {

    uSize: t.tileSize_x,
    vSize: t.tileSize_y
};
const debugWarn = ((null   == =  (eN_EVENT_TYPE = null   == =  (elementId = e.extension)  ||  void 0   == =  elementId ? void 0 : elementId.objInfo)  ||  void 0   == =  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.bounding)  ||  []).find((e => e.obj_name   == =  i))  ||  {
};
let {

    uSize: r,
    vSize: eventManagerGeneric
} = debugWarn;
return r  ||  (r = 1), eventManagerGeneric  ||  (eventManagerGeneric = 1), {

    uSize: r,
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

    const e = Wi.MetaManager.instance().getBuildingProductMeta(this._db.seekId),
    t = null  ==  e ? void 0 : e._cachedObjData,
    i = null  ==  e ? void 0 : e._cachedObjData2,
    elementId = this._createGrep(t, null  ==  e ? void 0 : e.modelTexture, i); {

        const e = new math.Vector2(this._db.xSize, -this._db.ySize),
        i = math.Loop.createByRectangle(math.Vector2.math(), e),
        eN_EVENT_TYPE = [],
        debugWarn = brep.alg.BodyBuilder.extrude(math.Coordinate3.XOY(), new math.Polygon(i), math.Vector3.isNumber(), 0, this._db.zSize, !1, eN_EVENT_TYPE),
        r = new Map;
        [eN_EVENT_TYPE[0].bottomFace, eN_EVENT_TYPE[0].topFace, ...eN_EVENT_TYPE[0].sideFaces.flat()].forEach(((e, t) => {

            taggedGNodeIdToGeo(e, t), taggedTopoNameToGeo(e, {

                idx: t
            }), r.set(e.tag, t)
    })), [eN_EVENT_TYPE[0].bottomEdges, eN_EVENT_TYPE[0].topEdges, eN_EVENT_TYPE[0].sideEdges].flat(100).forEach(((e, t) => {

    const i = t + 10;
    taggedGNodeIdToGeo(e, i), taggedTopoNameToGeo(e, {

        idx: i
    }), r.set(e.tag, i)
}));
const eventManagerGeneric = new gBody(debugWarn, r);
elementId.addNode(eventManagerGeneric), [eventManagerGeneric.faceList, eventManagerGeneric.edgeList].flat().forEach((e => {

    e.setStyle({

        face: {

            color: 5592405
        }
}), e.visible = !t
}))
}
return this._db.CALC_originalGRep = elementId, !0
}
_createGrep(e, t, i) {

    var elementId;
    const eN_EVENT_TYPE = new gRep;
    if (!(null  ==  e ? void 0 : e.length)) return eN_EVENT_TYPE;
    const debugWarn = Wi.MetaManager.instance().getBuildingProductMeta(this._db.seekId),
    r = new Map;
    for (const [e, t] of this._db.compMaterialMap) {

        if (!t) continue;
        const i = Wi.MetaManager.instance().getBuildingProductMeta(t);
        (null  ==  i ? void 0 : i.textureUrl)  &&  r.set(e, i.textureUrl)
    }
const eventManagerGeneric = [];
for (let event = 0; event < e.length; event++) {

    const elementEvent = null  ! ==   (elementId = r.get(e[event].name)  &&  (null  ==  i ? void 0 : i[event]))  &&  void 0  ! ==   elementId ? elementId : e[event],
    elementIdEvent = Float32Array.from(elementEvent.vertices),
    selectionEvent = Float32Array.from(elementEvent.normals),
    snappeddEvent = Float32Array.from(elementEvent.uvs),
    messageEvent = Uint32Array.from(elementEvent.indices),
    g = new gMesh(elementIdEvent, messageEvent, selectionEvent, snappeddEvent);
    g.isContent = !0, g.name = elementEvent.name, g.id = elementEvent.name, eventManagerGeneric.push(elementEvent.name);
    let familyLoadEvent = {

        uSize: 1,
        vSize: 1
    };
if (r.get(e[event].name)) {

    const e = this._db.compMaterialMap.get(elementEvent.name);
    if (e) {

        const t = Wi.MetaManager.instance().getBuildingProductMeta(e);
        familyLoadEvent = an(debugWarn, t, elementEvent.name), familyLoadEvent.uSize = t.tileSize_x / familyLoadEvent.uSize, familyLoadEvent.vSize = t.tileSize_y / familyLoadEvent.vSize
    }
}
g.setStyle({

    face: {

        texture: r.get(g.name)  ||  t,
        tileSizeX: familyLoadEvent.uSize,
        tileSizeY: familyLoadEvent.vSize
    }
}), g.canGpuPick = !1, g.userData = {

edgeInvisible: !0
}, eN_EVENT_TYPE.addNode(g)
}
return this._db.CALC_AllName = eventManagerGeneric, eN_EVENT_TYPE.transform(math.Matrix4.makeScale(math.Vector3.math(), {

    eventManager: this._db.xSize,
    y: this._db.ySize,
    z: this._db.zSize
})), eN_EVENT_TYPE
}
}

function getGrepFromGltf(e, t, i) {

    var elementId;
    const eN_EVENT_TYPE = new gRep;
    if (!e  ||  !t  ||  !(null   == =  (elementId = e.meshes)  ||  void 0   == =  elementId ? void 0 : elementId.length)) return eN_EVENT_TYPE;
    const debugWarn = [];
    for (const i of e.meshes) {

        const elementId = i.primitives[0].attributes.POSITION;
        if (5126  !=  e.accessors[elementId].componentType) return eN_EVENT_TYPE;
        const r = e.accessors[elementId].bufferView,
        eventManagerGeneric = new Float32Array(t, e.bufferViews[r].byteOffset, e.bufferViews[r].byteLength / Float32Array.BYTES_PER_ELEMENT),
        event = i.primitives[0].indices,
        elementEvent = e.accessors[event].bufferView,
        elementIdEvent = new Uint16Array(t, e.bufferViews[elementEvent].byteOffset, e.bufferViews[elementEvent].byteLength / Uint16Array.BYTES_PER_ELEMENT),
        selectionEvent = Uint32Array.from(elementIdEvent),
        snappeddEvent = i.primitives[0].attributes.NORMAL,
        messageEvent = e.accessors[snappeddEvent].bufferView,
        g = new Float32Array(t, e.bufferViews[messageEvent].byteOffset, e.bufferViews[messageEvent].byteLength / Float32Array.BYTES_PER_ELEMENT),
        familyLoadEvent = i.primitives[0].attributes.TEXCOORD_0,
        familyDeleteEvent = e.accessors[familyLoadEvent].bufferView,
        y = new Float32Array(t, e.bufferViews[familyDeleteEvent].byteOffset, e.bufferViews[familyDeleteEvent].byteLength / Float32Array.BYTES_PER_ELEMENT),
        C = i.primitives[0].material,
        S = e.materials[C].emissiveTexture.index,
        _ = e.textures[S].source,
        M = e.images[_].uri,
        cmdFinishedEvent = new gMesh(eventManagerGeneric, selectionEvent, g, y);
        cmdFinishedEvent.name = i.name, cmdFinishedEvent.id = i.name, debugWarn.push(i.name), cmdFinishedEvent.setStyle({

            face: {

                texture: M
            }
    }), cmdFinishedEvent.canGpuPick = !1, cmdFinishedEvent.userData = {

    edgeInvisible: !0
}, eN_EVENT_TYPE.addNode(cmdFinishedEvent)
}
return i.CALC_AllName = debugWarn, eN_EVENT_TYPE.transform(math.Matrix4.makeScale(math.Vector3.math(), {

    eventManager: i.xSize,
    y: i.ySize,
    z: i.zSize
})), i.CALC_originalGRep = eN_EVENT_TYPE, eN_EVENT_TYPE
}
calculatorMgr.getInstance().registerElementCalculator(content, new contentGRepCalculator);
const hn = new class extends categoryUniqueElement {

    constructor() {

        super(eN_CATEGORY_IDS.USER_DATA_UE)
    }
};
var dn;
let dataStoreElement = dn = class extends element {

    static getDataStoreElementByUUID(e, t) {

        return e.getAllElementsByCtor(dn).find((e => e.getUUID()   == =  t))
    }
get category() {

    return hn
}
init(e) {

    return this._db.uuid = e, this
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
dataStoreElement = dn = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("ebf13c03-8379-49ca-9179-c18e9754ebd1", class extends dBElement {

    constructor() {

        super(...arguments), this.uuid = ""
    }
}, !0)], dataStoreElement);
const pn = new class extends categoryUniqueElement {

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
setWorkPlane(e) {

    this._workPlane = e, this.updateGRep()
}
getWorkPlane() {

    return this._workPlane
}
getText() {

    return this._workPlane.name
}
setText(e) {

    this._workPlane.name = e, this.updateGRep()
}
updateGRep() {

    this.setGRep(this.createGRep3d())
}
shouldShowInPropertyGraphStatic() {

    return !1
}
createGRep3d() {

    const e = new gRep;
    return e.canGpuPick = !1, e.canSnap = !1, e
}
get category() {

    return pn
}
};
workPlaneUE = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("WorkPlaneUE", dBElement, !1)], workPlaneUE);
const categoryGrepKeepElement = new class extends category {
};
let grepKeepElement = class extends element {

    constructor() {

        super(...arguments), this._canBeDelete = !1, this._canBeCopied = !1, this._canBeMoved = !1, this._canBeRotated = !1
    }
init(e) {

    return e  &&  (this._customized = e, this._customized.init(this.getDoc(), this.id)), this
}
get category() {

    return categoryGrepKeepElement
}
canBeMoved() {

    return this._canBeMoved
}
setCanBeMoved(e) {

    this._canBeMoved = e
}
canBeRotated() {

    return this._canBeRotated
}
setCanBeRotated(e) {

    this._canBeRotated = e
}
canBeDeleted() {

    return this._canBeDelete
}
setCanDeleted(e) {

    this._canBeDelete = e
}
canBeCopied() {

    return this._canBeCopied
}
setCanBeCopied(e) {

    this._canBeCopied = e
}
getCustomized() {

    return this._customized
}
getGNodesWhenSelected() {

    const e = [];
    return this._customized ? (e.push(...this._customized.getGNodesWhenSelected()), e) : (e.push(...super.getGNodesWhenSelected()), e)
}
};
grepKeepElement = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("GrepKeepElement", dBElement, !1)], grepKeepElement);
class elementCustomizedBase {

    init(e, t) {

        return this._doc = e, this._hostElementId = t, this
    }
regenerateGRep() {

    return gRep.empty
}
getGNodesWhenSelected() {

    return []
}
getHostElement() {

    const e = this._doc.getElementById(this._hostElementId);
    return debugWarn.assert(e, "ele为空", "zhouyang", "2020-11-04"), e
}
get category() {

    return categoryInvalid
}
}
var Cn;
let familyService = Cn = class extends uniqueElement {

    hasFile({

        seekId: e,
        uuid: t
    }) {

    return this._db.nestedDocUUIDToDocFiles.has(e)  ||  this._db.nestedDocUUIDToDocFiles.has(t)
}
onLoadInstance(e, t) {

    const i = `${
        e
    }.${
    t
}`,
elementId = this.getDocFile(e);
if (!elementId) return;
const eN_EVENT_TYPE = new tDocument("event", eN_DOCUMENT_TYPE.FAMILY_DOC, null  ==  elementId ? void 0 : elementId.docUUID);
if (!new docSaver(eN_EVENT_TYPE).fillDocAndOnLoad(elementId)) throw new Error("load error");
this._db.CALC_Cache.set(i, eN_EVENT_TYPE)
}
onLoad() {

    this.getDoc().filterElements((e => e.category   == =  sn)).forEach((e => this.onLoadInstance(e.getSeekId(), e.id.asInt())))
}
addFamilyFile(e, t) {

    const i = fileUtil.parse(e);
    if (!i  ||  !i.docUUID) return;
    const elementId = new Map;
    for (const [e, t] of this._db.nestedDocUUIDToDocFiles) e  &&  elementId.set(e, t);
    return elementId.set(t  ||  i.docUUID, JSON.stringify(i)), this._db.nestedDocUUIDToDocFiles = elementId, i.docUUID
}
deleteFamilyFile({

    seekId: e,
    uuid: t
}) {

return this._db.nestedDocUUIDToDocFiles = new Map(this._db.nestedDocUUIDToDocFiles), this._db.nestedDocUUIDToDocFiles.delete(e)  ||  this._db.nestedDocUUIDToDocFiles.delete(t)
}
getDocFile(e) {

    let t = this._db.CALC_DocFile.get(e);
    if (t) return t;
    const i = this._db.nestedDocUUIDToDocFiles.get(e);
    return i ? (t = fileUtil.parse(i), t  &&  this._db.CALC_DocFile.set(e, t)) : t = getPmFileBySeekIdSync(e), t
}
modifyInstanceDoc(e, t, i) {

    const elementId = e.seekId,
    eN_EVENT_TYPE = e.uuid,
    debugWarn = `${
        elementId || eN_EVENT_TYPE
    }.${
    t
}`;
let r = this._db.CALC_Cache.get(debugWarn);
if (!r) {

    const e = this.getDocFile(elementId  ||  eN_EVENT_TYPE)  ||  getPmFileBySeekIdSync(elementId);
    if (!e) return !1;
    r = new tDocument("event", eN_DOCUMENT_TYPE.FAMILY_DOC, eN_EVENT_TYPE), new docSaver(r).fillDocAndOnLoad(e), this._db.CALC_Cache.set(`${
        elementId || eN_EVENT_TYPE
    }.${
    t
}`, r)
}
if (!r) return !1;
let eventManagerGeneric = r.transactionMgr.getCurrentTransaction();
if (eventManagerGeneric  ||  (eventManagerGeneric = new transaction(r, "更新族文档变量")), null  ==  i ? void 0 : i.size) {

    const e = new Set([...i.keys()]),
    t = r.filterElements((t => "VariableElement"   == =  t.getSerialId()  &&  "EXPRESSION"  ! ==   t.limitType  &&  ("SYSTEM_VARIABLE"   == =  t.variableType  ||  "CUSTOM_VAIABLE"   == =  t.variableType)  &&  e.has(t.name)));
    i.forEach(((e, i) => {

        const elementId = t.find((e => e.name   == =  i));
        if (!elementId) return;
        try {

            if (void 0   == =  e  ||  e   == =  elementId.statementValue) return
        } catch (e) {
    }
const eN_EVENT_TYPE = "number"  ==  typeof e ? e.toFixed(8) : "" + e;
elementId.edit({

    expression: eN_EVENT_TYPE
})
}))
}
return r.syncRegenerate(), eventManagerGeneric.commit(), r.updateView(), r.transactionMgr.clear(), !0
}
getInstanceDoc(e, t) {

    return this._db.CALC_Cache.get(`${
        e.seekId || e.uuid
    }.${
    t
}`)
}
getInstanceGRep(e, t, i) {

    const elementId = this.getInstanceDoc(e, t);
    if (!elementId) return;
    const eN_EVENT_TYPE = elementId.filterElements((e => !e.isTemporary()  &&  e.isVisibleAsInstance()  &&  e.shouldShowInViewStatic()  &&  e.isElementVisible()  &&  e.getGRep().children.length > 0  &&  (void 0   == =  e.db.INVISIBLE_condition  ||  !e.db.INVISIBLE_condition))),
    debugWarn = new gRep;
    for (const e of eN_EVENT_TYPE) {

        let t;
        t = e.category   == =  sn  &&  i ? e.getReplacedGRep() : e.getGRep(), t.isEmpty()  ||  (1   == =  t.children.length  &&  t.children[0].isGRepRef()  &&  t.children[0].getCurPath()   == =  e.id.asInt() ? debugWarn.addNode(t.children[0].clone()) : debugWarn.addNode(gRepRef.create(t, e.id)))
    }
return debugWarn
}
getDocParamIdToStatement(e, t) {

    const i = this.getInstanceDoc(e, t);
    debugWarn.assert(i, "familyDoc为空!", "zhouyang", "2020-05-13");
    const elementId = new Map,
    eN_EVENT_TYPE = i.filterElements((e => e.expressionStatement));
    for (const e of eN_EVENT_TYPE) "EXPRESSION"  ! ==   e.limitType  &&  "MIDDLE_VARIABLE"  ! ==   e.variableType  &&  "MESURE_VARIABLE"  ! ==   e.variableType  &&  elementId.set(e.name, e.statementValue);
    return elementId
}
static setCachedElementDataFunc(e) {

    this._cachedElementDataFunc = e
}
static callCachedElementDataFunc(e, t) {

    Cn._cachedElementDataFunc  &&  Cn._cachedElementDataFunc(e, t)
}
};
familyService = Cn = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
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

    instanceInit(e) {

        return e.uuid  &&  (this._db.familyDocUUID = e.uuid), e.seekId  &&  (this._db.seekId = e.seekId), this._db.version = 1, this
    }
getUUID() {

    return this._db.familyDocUUID
}
setSeekId(e) {

    this._db.seekId = e
}
getSeekId() {

    return this._db.CALC_ReplacedSeekId ? this._db.CALC_ReplacedSeekId : this._db.seekId
}
replaceSeekId(e, t) {

    this._db.CALC_ReplacedSeekId = e, this._db.CALC_InheritParams = t;
    const i = new Map;
    t.forEach((e => {

        const t = i.set(e, this._db.paramIdToStatement.get(e));
        void 0  ! ==   t  &&  i.set(e, t)
    })), this._getFamilyService().onLoadInstance(e, this.id.asInt()), this.markGRepDirty()
}
getReplacedGRep() {

    if (!this._db.CALC_ReplacedGRep) return this.getGRep();
    const e = this._db.CALC_ReplacedGRep;
    if (!e.elementId) {

        e.elementId = this.id, e.doc = this.getDoc(), e.category = this.category;
        const t = e.getStyle();
        e.setStyle(this.category.getStyle()), e.setStyle(t)
    }
return e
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

        const e = this.getInstanceParams(),
        t = new Map;
        Object.keys(e).forEach((i => t.set(i, e[i]))), this._getFamilyService().modifyInstanceDoc({

            seekId: this._db.CALC_ReplacedSeekId
        }, "" + this.id, t)
}
}
getInstanceDoc() {

    const e = this._getFamilyService();
    let t = this.getUuidOrSeekId();
    return globalModelConfig.instanceReplace  &&  this._db.CALC_ReplacedSeekId  &&  (t = {

        seekId: this._db.CALC_ReplacedSeekId
    }), e.getInstanceDoc(t, "" + this.id)
}
getDependentSeekIds() {

    const e = [];
    return this._db.materialId  &&  e.push(this._db.materialId), [...this._db.paramIdToStatement.values()].forEach((t => {

        "string"  ==  typeof t  &&  36   == =  t.length  &&  e.push(t)
    })), e.length ? e : void 0
}
getSubpartSeekIds() {

    return this._db.seekId ? [this._db.seekId] : void 0
}
get category() {

    return sn
}
getParameterInfoByName(e) {

    const t = this.getInstanceDoc();
    debugWarn.assert(t, "famDoc为空!", "zhouyang", "2020-05-13");
    const i = t.filterElements((t => t.expressionStatement  &&  t.name   == =  e))[0];
    return debugWarn.assert(i, "ele为空!", "zhouyang", "2020-05-13"), {

        name: i.name,
        friendlyName: i.friendlyName,
        expressionName: i.expressionName,
        valueType: i.valueType
    }
}
getParamIdToStatement() {

    const e = uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id);
    for (const [t, i] of this._db.paramIdToStatement) void 0  ! ==   e.get(t)  &&  e.set(t, i);
    return e
}
getDocFile() {

    return this._getFamilyService().getDocFile(this.getSeekId()  ||  this.getUUID())
}
getInstanceParams(e = !1) {

    const t = {
    };
e  ||  uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id).forEach(((e, i) => {

    t[i] = e
}));
for (const [e, i] of this._db.paramIdToStatement) ""  ! ==   e  &&  (t[e] = i);
return t
}
setParams(e) {

    const t = new Map(this._db.paramIdToStatement);
    let i = !1;
    for (const elementId of Object.keys(e)) this._db.paramIdToStatement.get(elementId)  ! ==   e[elementId]  &&  (t.set(elementId, e[elementId]), i = !0);
    if (i) return this._db.paramIdToStatement = t, !0
}
setParamStatementByName(e, t) {

    if (this._db.paramIdToStatement.get(e)   == =  t) return !1;
    debugWarn.assert(e, "name无效", "zhouyang", "2020-05-11");
    const i = new Map(this._db.paramIdToStatement.entries());
    return i.set(e, t), this._db.paramIdToStatement = i, !0
}
canBeMoved() {

    return !0
}
isToponameValid() {

    return !0
}
translate(e) {

    const t = this.getGRep();
    return !(!this.canBeMoved()  ||  !t  ||  (this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_X) + e.eventManager), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Y) + e.y), this.setTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z, this.getTransformParam(eN_TRANSFORM_TYPE.TRANSLATE_Z) + e.z), 0))
}
updateParamNameToStatement() {

    const e = uniqueElementUtil.getOrCreateUniqueElement(this.getDoc(), familyService).getDocParamIdToStatement(this.getUuidOrSeekId(), "" + this.id),
    t = new Map(this._db.paramIdToStatement.entries());
    for (const [i] of t) e.has(i)  ||  t.delete(i);
    this._db.paramIdToStatement = t
}
_getFamilyService() {

    const e = uniqueElementUtil.getUniqueElement(this.getDoc(), familyService);
    return debugWarn.assert(e, "fcc不应该为空", "zhouyang", "2020-05-11"), e
}
};
instance = function(e, t, i, elementId) {

    var eN_EVENT_TYPE, debugWarn = arguments.length,
    r = debugWarn < 3 ? t : null   == =  elementId ? elementId = Object.getOwnPropertyDescriptor(t, i) : elementId;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) r = Reflect.decorate(e, t, i, elementId);
    else
    for (var eventManagerGeneric = e.length - 1; eventManagerGeneric  >=  0; eventManagerGeneric--)(eN_EVENT_TYPE = e[eventManagerGeneric])  &&  (r = (debugWarn < 3 ? eN_EVENT_TYPE(r) : debugWarn > 3 ? eN_EVENT_TYPE(t, i, r) : eN_EVENT_TYPE(t, i))  ||  r);
    return debugWarn > 3  &&  r  &&  Object.defineProperty(t, i, r), r
}([elementMeta("Instance", dBInstance)], instance);
var vn = function(e, t, i, elementId) {

    function eN_EVENT_TYPE(e) {

        return e instanceof i ? e : new i((function(t) {

            t(e)
        }))
}
return new(i  ||  (i = Promise))((function(i, debugWarn) {

    function r(e) {

        try {

            event(elementId.next(e))
        } catch (e) {

        debugWarn(e)
    }
}

function eventManagerGeneric(e) {

    try {

        event(elementId.throw(e))
    } catch (e) {

    debugWarn(e)
}
}

function event(e) {

    e.done ? i(e.value) : eN_EVENT_TYPE(e.value).then(r, eventManagerGeneric)
}
event((elementId = elementId.apply(e, t  ||  [])).next())
}))
};

function isFamilyServiceNeedUpdate(e, t) {

    var i;
    return vn(this, void 0, void 0, (function*() {

        const elementId = unzipDocFile(e);
        if (!(null  ==  elementId ? void 0 : elementId.doc)) return !1;
        const eN_EVENT_TYPE = null  ==  elementId ? void 0 : elementId.doc.find((e => "FamilyService"   == =  e._ctor_));
        if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.nestedDocUUIDToDocFiles)) return !1;
        const debugWarn = eN_EVENT_TYPE;
        for (const [e, elementId] of debugWarn.nestedDocUUIDToDocFiles) {

            const eN_EVENT_TYPE = null  ! ==   (i = yield null  ==  t ? void 0 : t(e))  &&  void 0  ! ==   i ? i : e,
            debugWarn = fileUtil.parse(elementId),
            r = yield $i(eN_EVENT_TYPE);
            if ((null  ==  debugWarn ? void 0 : debugWarn.docUUID)  &&  (null  ==  r ? void 0 : r.docUUID)  &&  debugWarn.docUUID  ! ==   r.docUUID) return console.error("needUpdate ", `${
                e
            } -> ${
            eN_EVENT_TYPE
        }`), !0
}
return !1
}))
}

function updateFamilyService(e, t) {

    var i;
    return vn(this, void 0, void 0, (function*() {

        const elementId = unzipDocFile(e),
        eN_EVENT_TYPE = elementId.doc.find((e => "FamilyService"   == =  e._ctor_));
        if (!(null  ==  eN_EVENT_TYPE ? void 0 : eN_EVENT_TYPE.nestedDocUUIDToDocFiles)) return;
        const debugWarn = eN_EVENT_TYPE;
        for (const e of debugWarn.nestedDocUUIDToDocFiles) {

            const [elementId, eN_EVENT_TYPE] = e, debugWarn = null  ! ==   (i = yield null  ==  t ? void 0 : t(elementId))  &&  void 0  ! ==   i ? i : elementId, r = fileUtil.parse(eN_EVENT_TYPE), eventManagerGeneric = yield $i(debugWarn);
            if (!r  ||  !eventManagerGeneric) return;
            updateFamilyService(eventManagerGeneric), e[1] = JSON.stringify(eventManagerGeneric)
        }
    e.doc = elementId.doc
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

    const e = this._db.getDoc().getElementById(this._db.id),
    t = uniqueElementUtil.getOrCreateUniqueElement(this._db.getDoc(), familyService);
    debugWarn.assert(t, "familyService不应该为空", "zhouyang", "2020-05-11"), e.updateInstanceDoc();
    const i = t.getInstanceGRep(e.getUuidOrSeekId(), "" + e.id);
    if (this._db.CALC_originalGRep = i  ||  new gRep, globalModelConfig.instanceReplace) {

        let i = e.getUuidOrSeekId();
        this._db.CALC_ReplacedSeekId  &&  (i = {

            seekId: this._db.CALC_ReplacedSeekId
        });
    const elementId = t.getInstanceGRep(i, "" + e.id, !0);
    this._db.CALC_OriginReplacedGRep = elementId  ||  new gRep
}
return !0
}
}
calculatorMgr.getInstance().registerElementCalculator(instance, new instanceGRepCalculator)
},
0: function(e, t, i) {

    e.exports = i("/7QA")
},
"renderEdge/MM": function(e, t) {

    e.exports = i(5256)
},
IC1n: function(e, t, i) {

    var elementId = i("fjNU"),
    eN_EVENT_TYPE = i("getFaceStyle/SR");
    e.exports = function(e, t, i) {

        var debugWarn = t  &&  i  ||  0;
        "string"  ==  typeof e  &&  (t = "binary"   == =  e ? new Array(16) : null, e = null);
        var r = (e = e  ||  {
        }).random  ||  (e.rng  ||  elementId)();
    if (r[6] = 15 & r[6] | 64, r[8] = 63 & r[8] | 128, t)
    for (var eventManagerGeneric = 0; eventManagerGeneric < 16; ++eventManagerGeneric) t[debugWarn + eventManagerGeneric] = r[eventManagerGeneric];
    return t  ||  eN_EVENT_TYPE(r)
}
},
IU0J: function(e, t) {

    e.exports = function() {

        throw new Error("define cannot be used indirect")
    }
},
KZCZ: function(e, t, i) {

    var elementId, eN_EVENT_TYPE = i("ftH2"),
    debugWarn = i("IC1n"),
    r = "123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";

    function eventManagerGeneric(e, t) {

        return t(e.toLowerCase().replace(/-/g, ""))
    }
e.exports = function() {

    function e(e) {

        var t = e  ||  r,
        i = eN_EVENT_TYPE(eN_EVENT_TYPE.HEX, t),
        elementId = eN_EVENT_TYPE(t, eN_EVENT_TYPE.HEX),
        event = function() {

            return eventManagerGeneric(debugWarn(), i)
        };
    return {

        new: event,
        generate: event,
        uuid: debugWarn,
        fromUUID: function(e) {

            return eventManagerGeneric(e, i)
        },
    toUUID: function(e) {

        return function(e, t) {

            for (var i, elementId = t(e), eN_EVENT_TYPE = "", debugWarn = 0, r = 32 - elementId.length; debugWarn < r; ++debugWarn) eN_EVENT_TYPE  +=  "0";
            return [(i = (eN_EVENT_TYPE + elementId).match(/(\flagTester{
                    8
                })(\flagTester{
                4
            })(\flagTester{
            4
        })(\flagTester{
        4
    })(\flagTester{
    12
})/))[1], i[2], i[3], i[4], i[5]].join("-")
}(e, elementId)
},
alphabet: t
}
}
return e.constants = {

    flickrBase58: r,
    cookieBase90: "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!#$%&'()*+-./: <= >?@[]^_`{
        |
    }~"
}, e.uuid = debugWarn, e.generate = function() {

return elementId  ||  (elementId = eN_EVENT_TYPE(eN_EVENT_TYPE.HEX, r)), eventManagerGeneric(debugWarn(), elementId)
}, e
}()
},
RaNV: function(e, t, i) {

    var elementId;
    i("IU0J"), elementId = function() {

        var e = function(e) {

            return "string"  !=  typeof e ? e : e.replace(/\+|%2B|%7C|%5E|%25/g, (function(e) {

                return {

                    "+": " ",
                    "%2B": "+",
                    "%7C": "|",
                    "%5E": "^",
                    "%25": "%"
                }[e]
        }))
},
t = function(e) {

    return Number.prototype.toString.call(e, 36).toUpperCase()
},
i = function(e) {

    return parseInt(e, 36)
},
elementId = Array.prototype.indexOf  ||  function(e, t) {

    for (var i = t  ||  0, elementId = this.length; i < elementId; i++)
    if (this[i]   == =  e) return i;
    return -1
};
return {

    JSON,
    pack: function(e, i) {

        var eN_EVENT_TYPE = (i = i  ||  {
        }).verbose  ||  !1;
    e = "string"  ==  typeof e ? this.JSON.parse(e) : e;
    var debugWarn = {

        strings: [],
        integers: [],
        floats: []
    },
r = function e(i) {

    eN_EVENT_TYPE  &&  this.JSON.stringify(i);
    var r = typeof i;
    if (null   == =  i) return {

        type: "null",
        index: -3
    };
if (void 0   == =  i) return {

    type: "undefined",
    index: -5
};
if (i instanceof Array) {

    var eventManagerGeneric = ["@"];
    for (var event in i) i.hasOwnProperty(event)  &&  eventManagerGeneric.push(e(i[event]));
    return eventManagerGeneric
}
if ("object"   == =  r) {

    for (var elementEvent in eventManagerGeneric = ["$"], i) i.hasOwnProperty(elementEvent)  &&  (eventManagerGeneric.push(e(elementEvent)), eventManagerGeneric.push(e(i[elementEvent])));
    return eventManagerGeneric
}
if (""   == =  i) return {

    type: "empty",
    index: -4
};
if ("string"   == =  r) {

    var elementIdEvent = elementId.call(debugWarn.strings, i);
    return -1  ==  elementIdEvent  &&  (debugWarn.strings.push(function(e) {

        return "string"  !=  typeof e ? e : e.replace(/[\+ \|\^\%]/g, (function(e) {

            return {

                " ": "+",
                "+": "%2B",
                "|": "%7C",
                "^": "%5E",
                "%": "%25"
            }[e]
    }))
}(i)), elementIdEvent = debugWarn.strings.length - 1), {

type: "strings",
index: elementIdEvent
}
}
if ("number"   == =  r  &&  i % 1  ==  0) return -1  ==  (elementIdEvent = elementId.call(debugWarn.integers, i))  &&  (debugWarn.integers.push(t(i)), elementIdEvent = debugWarn.integers.length - 1), {

    type: "integers",
    index: elementIdEvent
};
if ("number"   == =  r) return -1  ==  (elementIdEvent = elementId.call(debugWarn.floats, i))  &&  (debugWarn.floats.push(i), elementIdEvent = debugWarn.floats.length - 1), {

    type: "floats",
    index: elementIdEvent
};
if ("boolean"   == =  r) return {

    type: "boolean",
    index: i ? -1 : -2
};
throw new Error("Unexpected argument of type " + typeof i)
}(e),
eventManagerGeneric = debugWarn.strings.length,
event = debugWarn.integers.length;
debugWarn.floats.length;
var elementEvent = debugWarn.strings.join("|");
return elementEvent  +=  "^" + debugWarn.integers.join("|"), elementEvent  +=  "^" + debugWarn.floats.join("|"), elementEvent  +=  "^" + function e(i) {

    if (eN_EVENT_TYPE  &&  this.JSON.stringify(i), i instanceof Array) {

        var elementId = i.shift();
        for (var debugWarn in i) i.hasOwnProperty(debugWarn)  &&  (elementId  +=  e(i[debugWarn]) + "|");
        return ("|"   == =  elementId[elementId.length - 1] ? elementId.slice(0, -1) : elementId) + "]"
}
var r = i.type,
elementEvent = i.index;
if ("strings"   == =  r) return t(elementEvent);
if ("integers"   == =  r) return t(eventManagerGeneric + elementEvent);
if ("floats"   == =  r) return t(eventManagerGeneric + event + elementEvent);
if ("boolean"   == =  r) return i.index;
if ("null"   == =  r) return -3;
if ("undefined"   == =  r) return -5;
if ("empty"   == =  r) return -4;
throw new TypeError("The item is alien!")
}(r), i.debug ? {

dictionary: debugWarn,
ast: r,
packed: elementEvent
} : elementEvent
},
unpack: function(t, elementId) {

    elementId = elementId  ||  {
    };
var eN_EVENT_TYPE = t.split("^");
elementId.verbose;
var debugWarn = [],
r = eN_EVENT_TYPE[0];
if (""  ! ==   r) {

    r = r.split("|"), elementId.verbose;
    for (var eventManagerGeneric = 0, event = r.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(e(r[eventManagerGeneric]))
}
if (""  ! ==   (r = eN_EVENT_TYPE[1]))
for (r = r.split("|"), elementId.verbose, eventManagerGeneric = 0, event = r.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(i(r[eventManagerGeneric]));
if (""  ! ==   (r = eN_EVENT_TYPE[2]))
for (r = r.split("|"), elementId.verbose, eventManagerGeneric = 0, event = r.length; eventManagerGeneric < event; eventManagerGeneric++) debugWarn.push(parseFloat(r[eventManagerGeneric]));
r = null, elementId.verbose;
var elementEvent = "",
elementIdEvent = [],
selectionEvent = eN_EVENT_TYPE[3].length;
for (eventManagerGeneric = 0; eventManagerGeneric < selectionEvent; eventManagerGeneric++) {

    var snappeddEvent = eN_EVENT_TYPE[3].charAt(eventManagerGeneric);
    "|"   == =  snappeddEvent  ||  "$"   == =  snappeddEvent  ||  "@"   == =  snappeddEvent  ||  "]"   == =  snappeddEvent ? (elementEvent  &&  (elementIdEvent.push(i(elementEvent)), elementEvent = ""), "|"  ! ==   snappeddEvent  &&  elementIdEvent.push(snappeddEvent)) : elementEvent  +=  snappeddEvent
}
var messageEvent = elementIdEvent.length,
g = 0;
return elementId.verbose,
function e() {

    var t = elementIdEvent[g++];
    if (elementId.verbose, "@"   == =  t) {

        for (var i = []; g < messageEvent; g++) {

            var eN_EVENT_TYPE = elementIdEvent[g];
            if (elementId.verbose, "]"   == =  eN_EVENT_TYPE) return i;
        if ("@"   == =  eN_EVENT_TYPE  ||  "$"   == =  eN_EVENT_TYPE) i.push(e());
        else switch (eN_EVENT_TYPE) {

            case -1:
            i.push(!0);
            break;
            case -2:
            i.push(!1);
            break;
            case -3:
            i.push(null);
            break;
            case -5:
            i.push(void 0);
            break;
            case -4:
            i.push("");
            break;
            default:
            i.push(debugWarn[eN_EVENT_TYPE])
        }
}
return elementId.verbose  &&  this.JSON.stringify(i), i
}
if ("$"   == =  t) {

    for (i = {
    }; g < messageEvent; g++) {

    var r = elementIdEvent[g];
    if ("]"   == =  r) return i;
if (r = -4   == =  r ? "" : debugWarn[r], "@"   == =  (eN_EVENT_TYPE = elementIdEvent[++g])  ||  "$"   == =  eN_EVENT_TYPE) i[r] = e();
else switch (eN_EVENT_TYPE) {

    case -1:
    i[r] = !0;
    break;
    case -2:
    i[r] = !1;
    break;
    case -3:
    i[r] = null;
    break;
    case -5:
    i[r] = void 0;
    break;
    case -4:
    i[r] = "";
    break;
    default:
    i[r] = debugWarn[eN_EVENT_TYPE]
}
}
return elementId.verbose  &&  this.JSON.stringify(i), i
}
throw new TypeError("Bad token " + t + " isn't eventManagerGeneric type")
}()
}
}
}.apply(t, []), void 0   == =  elementId  ||  (e.exports = elementId)
},
"getFaceStyle/SR": function(e, t) {

    for (var i = [], elementId = 0; elementId < 256; ++elementId) i[elementId] = (elementId + 256).toString(16).substr(1);
    e.exports = function(e, t) {

        var elementId = t  ||  0,
        eN_EVENT_TYPE = i;
        return [eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], "-", eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], "-", eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], "-", eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], "-", eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]], eN_EVENT_TYPE[e[elementId++]]].join("")
    }
},
Xjow: function(e, t) {

    e.exports = i(7099)
},
fjNU: function(e, t) {

    var i = "undefined"  !=  typeof crypto  &&  crypto.getRandomValues  &&  crypto.getRandomValues.bind(crypto)  ||  "undefined"  !=  typeof msCrypto  &&  "function"  ==  typeof window.msCrypto.getRandomValues  &&  msCrypto.getRandomValues.bind(msCrypto);
    if (i) {

        var elementId = new Uint8Array(16);
        e.exports = function() {

            return i(elementId), elementId
        }
} else {

var eN_EVENT_TYPE = new Array(16);
e.exports = function() {

    for (var e, t = 0; t < 16; t++) 0  ==  (3 & t)  &&  (e = 4294967296 * Math.random()), eN_EVENT_TYPE[t] = e >>> ((3 & t) << 3) & 255;
    return eN_EVENT_TYPE
}
}
},
ftH2: function(e, t, i) {

    var elementId = i("mLkD");

    function eN_EVENT_TYPE(e, t) {

        var i = new elementId(e, t);
        return function(e) {

            return i.convert(e)
        }
}
eN_EVENT_TYPE.BIN = "01", eN_EVENT_TYPE.OCT = "01234567", eN_EVENT_TYPE.DEC = "0123456789", eN_EVENT_TYPE.HEX = "0123456789abcdef", e.exports = eN_EVENT_TYPE
},
mLkD: function(e, t, i) {

    "use strict";

    function elementId(e, t) {

        if (!(e  &&  t  &&  e.length  &&  t.length)) throw new Error("Bad alphabet");
        this.srcAlphabet = e, this.dstAlphabet = t
    }
elementId.prototype.convert = function(e) {

    var t, i, elementId, eN_EVENT_TYPE = {
    },
debugWarn = this.srcAlphabet.length,
r = this.dstAlphabet.length,
eventManagerGeneric = e.length,
event = "string"  ==  typeof e ? "" : [];
if (!this.isValid(e)) throw new Error('Number "' + e + '" contains of non-alphabetic digits (' + this.srcAlphabet + ")");
if (this.srcAlphabet   == =  this.dstAlphabet) return e;
for (t = 0; t < eventManagerGeneric; t++) eN_EVENT_TYPE[t] = this.srcAlphabet.indexOf(e[t]);
do {

    for (i = 0, elementId = 0, t = 0; t < eventManagerGeneric; t++)(i = i * debugWarn + eN_EVENT_TYPE[t])  >=  r ? (eN_EVENT_TYPE[elementId++] = parseInt(i / r, 10), i %= r) : elementId > 0  &&  (eN_EVENT_TYPE[elementId++] = 0);
    eventManagerGeneric = elementId, event = this.dstAlphabet.slice(i, i + 1).concat(event)
} while (0  ! ==   elementId);
return event
}, elementId.prototype.isValid = function(e) {

for (var t = 0; t < e.length; ++t)
if (-1   == =  this.srcAlphabet.indexOf(e[t])) return !1;
return !0
}, e.exports = elementId
},
poG8: function(e, t) {

    e.exports = i(1711)
},
zr5I: function(e, t) {

    e.exports = i(7562)
},
zyDN: function(e, t) {

    e.exports = i(8039)
}
}))
}
