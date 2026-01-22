/**
 * Module: a
 * Original ID: 116689
 * Exports: a, math, symbolDecoratorInfo, symbolFaceTag, INVALID_FILE, UserDataUE, InteractiveBrepElement, FaceElement, EdgeElement, ContinuousEdgeElement, ContinuousFaceElement, DIYElement, ShellElement, DiyComponent, DiyComponentNode, DiyInstance, DIY_INSTANCE_TYPE, symbolVisibleInEditor, symbolVisibleInstanceEditorRef, DiyMaterilFaceDecorator, DiyFaceDecoratorMgr, IFaceDecorator, DiyPaveFaceDecorator, DBTextElement, TextElement, DBDiyMaterilFaceDecorator, ParametricElement, MoldingElement, DBMoldingElement, LightSlotElement, LightBandElement, DBLightBandElement, MoldingElementBase, ParametricShape, DBParametricShape, PARAMETRIC_SHAPE_TYPE, coneRadiusAB_max, defaultConeRadiusAB, coneHeight_min, coneHeight_max, defaultConeHeight, coneClipHeight_min, coneClipHeight_max, defaultconeClipHeight, sphereRadiusABC_min, sphereRadiusABC_max, torusPathRadiusAB_min, torusPathRadiusAB_max, torusProfileRadiusAB_min, torusProfileRadiusAB_max, defaultSphereRadiusABC, defaultTorusPathRadiusAB, defaultTorusProfileRadiusAB, DBLightSlotElement, createLightSlotPreviewGNode, createLightBandPreviewGNode, LightSlotPreviewStyle, LightBandPreviewStyle, MoldingPreviewStyle, createMoldingPreviewGNode, IProfileInfo, cloneProfileInfo, IMoldingStyle, IMoldingCatalogInfo, IPathInfo, MOLDING_PROFILE_UNIT_SIZE, LIGHT_SLOT_ORIGIN_HEIGHT, LIGHT_SLOT_ORIGIN_WIDTH, GuidelineElement, castIMaterialElement, ICanBeDecoratedElement, getRoomFaceOnGRepKeepElement, RoomFaceCustomized, ROOM_FACE_TYPE, countFaces, ComponentUtil, DiyDeleteUtil, DIYModelingUtil, MaterialContinuousUtil, IRoomInfo, UNIT_CONVERT_WITH_3D_TOOL, UNIT_CONVERT_WITH_DIY_1, ImportRoomInfoUtil, IRoomContent, IOldDIYFile, IWebCAD, ImportOldFileUtil, ShellElementUtil, TextProfile, TextProfileUtil, DrawFaceUtils, PaveInfoUtil, suckPaveFromGNode, attachMaterialToGNode, categoryDiyElement, categoryGroupElement, categoryShellElement, categoryFaceElement, categoryEdgeElement, categoryContinuousFaceElement, categoryContinuousEdgeElement, categoryDiyInstance, categoryDiyComponent, categoryDiyComponentNode, categoryGuidelineElement, categoryTextElement, categoryRoomElement, CategoryComponentNode, categoryContentElement, categoryMoldingElement, categoryLightSlotElement, categoryLightBandElement, categoryParametricShape, categoryScaleGripElement, categorySplineGripElement, DIY_FACE_COLOR, categoryBoxlineGripElement, categoryMoveEdgePreview, categoryMoveXGizmoGripElement, categoryMoveYGizmoGripElement, categoryMoveZGizmoGripElement, categoryRotateGripElement, categoryLoftArrowGripElement, categoryCenterGripElement, DmDiyApi, IElementGraphicsData, isValidSeekId, BuildingInfo, WallFaceType, OutWallInfo, ContentElement, ImportRoomContentUtil, getRectangleProps, dumpDIYDoc, mergePath, removeCurveBurr, loadMaterial, numberArrayToTypedArray, roomNavigatorVisible, contentsVisible, projectionStateVisible, wallFacesVisible, guidelinesVisible, getContinousFaceGNode, Buffer, SlowBuffer, INSPECT_MAX_BYTES
 * Dependencies: Ctxw, sRU7, F/MM, KJDk, /7QA, dEMF, 1TxV, 4EFQ, fRV1
 */

(e, t, n) => {

    /*! For license information please see index.js.LICENSE.txt */
    ! function(e, t) {

        for (var n in t) e[n] = t[n]
    }(t, function(e) {

    var t = {
    };

function n(math) {

    if (t[math]) return t[math].exports;
    var dIY_FACE_COLOR = t[math] = {

        i: math,
        l: !1,
        exports: {
        }
};
return e[math].call(dIY_FACE_COLOR.exports, dIY_FACE_COLOR, dIY_FACE_COLOR.exports, n), dIY_FACE_COLOR.l = !0, dIY_FACE_COLOR.exports
}
return n.m = e, n.categoryComponentNode = t, n.d = function(e, t, math) {

    n.math(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: math
    })
}, n.dIY_FACE_COLOR = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, n.t = function(e, t) {

if (1 & t  &&  (e = n(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var math = Object.create(null);
if (n.dIY_FACE_COLOR(math), Object.defineProperty(math, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var dIY_FACE_COLOR in e) n.d(math, dIY_FACE_COLOR, function(t) {

    return e[t]
}.bind(null, dIY_FACE_COLOR));
return math
}, n.n = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return n.d(t, "a", t), t
}, n.math = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, n.p = "", n(n.s = 1)
}({

"/7QA": function(e, t, n) {

    "use strict";
    n.dIY_FACE_COLOR(t), n.d(t, "math", (function() {

        return math.math
    })), n.d(t, "symbolDecoratorInfo", (function() {

    return symbolDecoratorInfo
})), n.d(t, "symbolFaceTag", (function() {

return symbolFaceTag
})), n.d(t, "INVALID_FILE", (function() {

return iNVALID_FILE
})), n.d(t, "UserDataUE", (function() {

return userDataUE
})), n.d(t, "InteractiveBrepElement", (function() {

return interactiveBrepElement
})), n.d(t, "FaceElement", (function() {

return faceElement
})), n.d(t, "EdgeElement", (function() {

return edgeElement
})), n.d(t, "ContinuousEdgeElement", (function() {

return continuousEdgeElement
})), n.d(t, "ContinuousFaceElement", (function() {

return continuousFaceElement
})), n.d(t, "DIYElement", (function() {

return dIYElement
})), n.d(t, "ShellElement", (function() {

return $e
})), n.d(t, "DiyComponent", (function() {

return diyComponent
})), n.d(t, "DiyComponentNode", (function() {

return diyComponentNode
})), n.d(t, "DiyInstance", (function() {

return diyInstance
})), n.d(t, "DIY_INSTANCE_TYPE", (function() {

return dIY_INSTANCE_TYPE
})), n.d(t, "symbolVisibleInEditor", (function() {

return symbolVisibleInEditor
})), n.d(t, "symbolVisibleInstanceEditorRef", (function() {

return symbolVisibleInstanceEditorRef
})), n.d(t, "DiyMaterilFaceDecorator", (function() {

return diyMaterilFaceDecorator
})), n.d(t, "DiyFaceDecoratorMgr", (function() {

return diyFaceDecoratorMgr
})), n.d(t, "IFaceDecorator", (function() {

return iFaceDecorator
})), n.d(t, "DiyPaveFaceDecorator", (function() {

return diyPaveFaceDecorator
})), n.d(t, "DBTextElement", (function() {

return dBTextElement
})), n.d(t, "TextElement", (function() {

return textElement
})), n.d(t, "DBDiyMaterilFaceDecorator", (function() {

return dBDiyMaterilFaceDecorator
})), n.d(t, "ParametricElement", (function() {

return parametricElement
})), n.d(t, "MoldingElement", (function() {

return moldingElement
})), n.d(t, "DBMoldingElement", (function() {

return dBMoldingElement
})), n.d(t, "LightSlotElement", (function() {

return lightSlotElement
})), n.d(t, "LightBandElement", (function() {

return lightBandElement
})), n.d(t, "DBLightBandElement", (function() {

return dBLightBandElement
})), n.d(t, "MoldingElementBase", (function() {

return moldingElementBase
})), n.d(t, "ParametricShape", (function() {

return parametricShape
})), n.d(t, "DBParametricShape", (function() {

return dBParametricShape
})), n.d(t, "PARAMETRIC_SHAPE_TYPE", (function() {

return pARAMETRIC_SHAPE_TYPE
})), n.d(t, "coneRadiusAB_max", (function() {

return coneRadiusAB_max
})), n.d(t, "defaultConeRadiusAB", (function() {

return defaultConeRadiusAB
})), n.d(t, "coneHeight_min", (function() {

return coneHeight_min
})), n.d(t, "coneHeight_max", (function() {

return coneHeight_max
})), n.d(t, "defaultConeHeight", (function() {

return defaultConeHeight
})), n.d(t, "coneClipHeight_min", (function() {

return coneClipHeight_min
})), n.d(t, "coneClipHeight_max", (function() {

return coneClipHeight_max
})), n.d(t, "defaultconeClipHeight", (function() {

return defaultconeClipHeight
})), n.d(t, "sphereRadiusABC_min", (function() {

return sphereRadiusABC_min
})), n.d(t, "sphereRadiusABC_max", (function() {

return sphereRadiusABC_max
})), n.d(t, "torusPathRadiusAB_min", (function() {

return torusPathRadiusAB_min
})), n.d(t, "torusPathRadiusAB_max", (function() {

return torusPathRadiusAB_max
})), n.d(t, "torusProfileRadiusAB_min", (function() {

return torusProfileRadiusAB_min
})), n.d(t, "torusProfileRadiusAB_max", (function() {

return torusProfileRadiusAB_max
})), n.d(t, "defaultSphereRadiusABC", (function() {

return defaultSphereRadiusABC
})), n.d(t, "defaultTorusPathRadiusAB", (function() {

return defaultTorusPathRadiusAB
})), n.d(t, "defaultTorusProfileRadiusAB", (function() {

return $t
})), n.d(t, "DBLightSlotElement", (function() {

return dBLightSlotElement
})), n.d(t, "createLightSlotPreviewGNode", (function() {

return createLightSlotPreviewGNode
})), n.d(t, "createLightBandPreviewGNode", (function() {

return createLightBandPreviewGNode
})), n.d(t, "LightSlotPreviewStyle", (function() {

return lightSlotPreviewStyle
})), n.d(t, "LightBandPreviewStyle", (function() {

return lightBandPreviewStyle
})), n.d(t, "MoldingPreviewStyle", (function() {

return moldingPreviewStyle
})), n.d(t, "createMoldingPreviewGNode", (function() {

return createMoldingPreviewGNode
})), n.d(t, "IProfileInfo", (function() {
})), n.d(t, "cloneProfileInfo", (function() {

return cloneProfileInfo
})), n.d(t, "IMoldingStyle", (function() {
})), n.d(t, "IMoldingCatalogInfo", (function() {
})), n.d(t, "IPathInfo", (function() {
})), n.d(t, "MOLDING_PROFILE_UNIT_SIZE", (function() {

return mOLDING_PROFILE_UNIT_SIZE
})), n.d(t, "LIGHT_SLOT_ORIGIN_HEIGHT", (function() {

return lIGHT_SLOT_ORIGIN_HEIGHT
})), n.d(t, "LIGHT_SLOT_ORIGIN_WIDTH", (function() {

return lIGHT_SLOT_ORIGIN_WIDTH
})), n.d(t, "GuidelineElement", (function() {

return guidelineElement
})), n.d(t, "castIMaterialElement", (function() {

return castIMaterialElement
})), n.d(t, "ICanBeDecoratedElement", (function() {
})), n.d(t, "getRoomFaceOnGRepKeepElement", (function() {

return getRoomFaceOnGRepKeepElement
})), n.d(t, "RoomFaceCustomized", (function() {

return roomFaceCustomized
})), n.d(t, "ROOM_FACE_TYPE", (function() {

return rOOM_FACE_TYPE
})), n.d(t, "countFaces", (function() {

return countFaces
})), n.d(t, "ComponentUtil", (function() {

return componentUtil
})), n.d(t, "DiyDeleteUtil", (function() {

return diyDeleteUtil
})), n.d(t, "DIYModelingUtil", (function() {

return dIYModelingUtil
})), n.d(t, "MaterialContinuousUtil", (function() {

return materialContinuousUtil
})), n.d(t, "IRoomInfo", (function() {
})), n.d(t, "UNIT_CONVERT_WITH_3D_TOOL", (function() {

return uNIT_CONVERT_WITH_3D_TOOL
})), n.d(t, "UNIT_CONVERT_WITH_DIY_1", (function() {

return uNIT_CONVERT_WITH_DIY_1
})), n.d(t, "ImportRoomInfoUtil", (function() {

return importRoomInfoUtil
})), n.d(t, "IRoomContent", (function() {
})), n.d(t, "IOldDIYFile", (function() {
})), n.d(t, "IWebCAD", (function() {
})), n.d(t, "ImportOldFileUtil", (function() {

return importOldFileUtil
})), n.d(t, "ShellElementUtil", (function() {

return shellElementUtil
})), n.d(t, "TextProfile", (function() {

return textProfile
})), n.d(t, "TextProfileUtil", (function() {

return textProfileUtil
})), n.d(t, "DrawFaceUtils", (function() {

return drawFaceUtils
})), n.d(t, "PaveInfoUtil", (function() {

return paveInfoUtil
})), n.d(t, "suckPaveFromGNode", (function() {

return suckPaveFromGNode
})), n.d(t, "attachMaterialToGNode", (function() {

return attachMaterialToGNode
})), n.d(t, "categoryDiyElement", (function() {

return path
})), n.d(t, "categoryGroupElement", (function() {

return categoryGroupElement
})), n.d(t, "categoryShellElement", (function() {

return categoryShellElement
})), n.d(t, "categoryFaceElement", (function() {

return categoryFaceElement
})), n.d(t, "categoryEdgeElement", (function() {

return categoryEdgeElement
})), n.d(t, "categoryContinuousFaceElement", (function() {

return categoryContinuousFaceElement
})), n.d(t, "categoryContinuousEdgeElement", (function() {

return categoryContinuousEdgeElement
})), n.d(t, "categoryDiyInstance", (function() {

return categoryDiyInstance
})), n.d(t, "categoryDiyComponent", (function() {

return categoryDiyComponent
})), n.d(t, "categoryDiyComponentNode", (function() {

return categoryDiyComponentNode
})), n.d(t, "categoryGuidelineElement", (function() {

return categoryGuidelineElement
})), n.d(t, "categoryTextElement", (function() {

return categoryTextElement
})), n.d(t, "categoryRoomElement", (function() {

return categoryRoomElement
})), n.d(t, "CategoryComponentNode", (function() {

return categoryComponentNode
})), n.d(t, "categoryContentElement", (function() {

return categoryContentElement
})), n.d(t, "categoryMoldingElement", (function() {

return categoryMoldingElement
})), n.d(t, "categoryLightSlotElement", (function() {

return categoryLightSlotElement
})), n.d(t, "categoryLightBandElement", (function() {

return categoryLightBandElement
})), n.d(t, "categoryParametricShape", (function() {

return categoryParametricShape
})), n.d(t, "categoryScaleGripElement", (function() {

return categoryScaleGripElement
})), n.d(t, "categorySplineGripElement", (function() {

return categorySplineGripElement
})), n.d(t, "DIY_FACE_COLOR", (function() {

return dIY_FACE_COLOR
})), n.d(t, "categoryBoxlineGripElement", (function() {

return categoryBoxlineGripElement
})), n.d(t, "categoryMoveEdgePreview", (function() {

return categoryMoveEdgePreview
})), n.d(t, "categoryMoveXGizmoGripElement", (function() {

return categoryMoveXGizmoGripElement
})), n.d(t, "categoryMoveYGizmoGripElement", (function() {

return categoryMoveYGizmoGripElement
})), n.d(t, "categoryMoveZGizmoGripElement", (function() {

return $
})), n.d(t, "categoryRotateGripElement", (function() {

return categoryRotateGripElement
})), n.d(t, "categoryLoftArrowGripElement", (function() {

return categoryLoftArrowGripElement
})), n.d(t, "categoryCenterGripElement", (function() {

return categoryCenterGripElement
})), n.d(t, "DmDiyApi", (function() {

return dmDiyApi
})), n.d(t, "IElementGraphicsData", (function() {
})), n.d(t, "isValidSeekId", (function() {

return isValidSeekId
})), n.d(t, "BuildingInfo", (function() {

return buildingInfo
})), n.d(t, "WallFaceType", (function() {

return wallFaceType
})), n.d(t, "OutWallInfo", (function() {

return outWallInfo
})), n.d(t, "ContentElement", (function() {

return contentElement
})), n.d(t, "ImportRoomContentUtil", (function() {

return importRoomContentUtil
})), n.d(t, "getRectangleProps", (function() {

return getRectangleProps
})), n.d(t, "dumpDIYDoc", (function() {

return dumpDIYDoc
})), n.d(t, "mergePath", (function() {

return mergePath
})), n.d(t, "removeCurveBurr", (function() {

return removeCurveBurr
})), n.d(t, "loadMaterial", (function() {

return loadMaterial
})), n.d(t, "numberArrayToTypedArray", (function() {

return numberArrayToTypedArray
})), n.d(t, "roomNavigatorVisible", (function() {

return roomNavigatorVisible
})), n.d(t, "contentsVisible", (function() {

return contentsVisible
})), n.d(t, "projectionStateVisible", (function() {

return projectionStateVisible
})), n.d(t, "wallFacesVisible", (function() {

return wallFacesVisible
})), n.d(t, "guidelinesVisible", (function() {

return guidelinesVisible
})), n.d(t, "getContinousFaceGNode", (function() {

return getContinousFaceGNode
}));
var math = n("Ctxw");
const dIY_FACE_COLOR = 16777215,
a = 5263453;
class i extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: 0
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class s extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class categoryComponentNode extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class l extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class d extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class u extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class h extends i {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            }
    }
}
}
class f extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                color: 4473924,
                dotted: !0,
                dashSize: 3,
                gapSize: 3
            }
    }
}
}
class g extends math.Category {

    constructor() {

        super(...arguments), this.wireframeStyle = {

            line: {

                width: 1,
                color: 13816535
            },
        face: {

            color: 10526880,
            doubleSide: !1,
            polygonOffsetFactor: 2,
            polygonOffset: !0,
            polygonOffsetUnits: 4
        }
}, this._defaultStyle = {

line: {

    width: 1,
    color: 13816535
},
face: {

    color: 15790320,
    doubleSide: !1,
    polygonOffsetFactor: 2,
    polygonOffset: !0,
    polygonOffsetUnits: 4
}
}
}
}
class p extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            face: {

                color: 15263976
            }
    }
}
}
class y extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: 14323734
            },
        face: {

            color: 16777215
        }
}
}
}
class m extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            face: {

                color: 16771679,
                doubleSide: !0,
                polygonOffset: !0,
                polygonOffsetFactor: -2,
                polygonOffsetUnits: -2
            }
    }
}
}
class b extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                color: 7895160
            },
        face: {

            color: 10526880
        }
}
}
}
class v extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR,
            polygonOffsetFactor: 2,
            polygonOffset: !0,
            polygonOffsetUnits: 4,
            materialType: "MeshPhongMaterial"
        }
}
}
}
class T extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                size: 8,
                color: 2237098
            }
    }
}
getRenderArea() {

    return math.EN_RENDER_AREA.MODEL
}
}
class _ extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
}
class C extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                size: 10,
                color: 0
            }
    }
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
class E extends math.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                color: 0
            }
    }
}
}
class x extends math.Category {

    constructor() {

        super(...arguments), this.activeFaceStyle = {

            color: 3309055
        }, this._defaultStyle = {

        face: {

            color: 3309055,
            opacity: .5
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
class S extends math.Category {

    constructor() {

        super(...arguments), this.activeFaceStyle = {

            color: 5293848
        }, this._defaultStyle = {

        face: {

            color: 5293848,
            opacity: .5
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
class I extends math.Category {

    constructor() {

        super(...arguments), this.activeFaceStyle = {

            color: 16206924
        }, this._defaultStyle = {

        face: {

            color: 16206924,
            opacity: .5
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
class P extends math.Category {

    constructor() {

        super(...arguments), this.activeFaceStyle = {

            color: 3309055
        }, this._defaultStyle = {

        face: {

            color: 3309055,
            opacity: .5
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
class boundingBox extends math.Category {

    constructor() {

        super(...arguments), this.activeFaceStyle = {

            color: 3309055
        }, this._defaultStyle = {

        face: {

            color: 0
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
const path = new i,
categoryGroupElement = new s,
categoryShellElement = new class extends categoryComponentNode {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: a
            },
        face: {

            color: dIY_FACE_COLOR
        }
}
}
},
categoryFaceElement = new u,
categoryEdgeElement = new h,
categoryContinuousFaceElement = new class extends u {
},
categoryContinuousEdgeElement = new class extends h {
},
categoryDiyInstance = new class extends categoryComponentNode {
},
categoryDiyComponent = new l,
categoryDiyComponentNode = new categoryComponentNode,
categoryGuidelineElement = new f,
categoryTextElement = new d,
categoryRoomElement = new g,
categoryMoldingElement = new p,
categoryLightSlotElement = new y,
categoryParametricShape = new v,
categoryLightBandElement = new m,
categoryContentElement = new b,
categoryScaleGripElement = new T,
categoryBoxlineGripElement = new class extends T {
},
categoryCenterGripElement = new C,
categoryMoveEdgePreview = new _,
categorySplineGripElement = new E,
$ = new x,
categoryMoveYGizmoGripElement = new S,
categoryMoveXGizmoGripElement = new I,
categoryRotateGripElement = new P,
categoryLoftArrowGripElement = new boundingBox;
class oe extends math.DBElement {
}
let dIYElement = class extends math.Element {

    constructor() {

        super(...arguments), this.className = ""
    }
get category() {

    return path
}
canBeArray() {

    return !1
}
shouldShowInView() {

    return this.shouldShowInViewStatic()
}
shouldShowInDeletionGraphStatic() {

    return !1
}
collectBrepShells() {

    return []
}
collectPavedBrepShells() {

    return []
}
clone() {

    return super.clone()
}
copy() {

    return this.clone()
}
getDependentEles() {
}
};
dIYElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DIYElement", oe)], dIYElement);
class ae extends oe {

    constructor() {

        super(...arguments), this.parentId = math.ElementId.INVALID
    }
}
var dIY_INSTANCE_TYPE;
! function(e) {

    e.wall = "diy instance model/diy instance model wall", e.ceiling = "diy instance model/diy instance model ceiling", e.platform = "diy instance model/diy instance model platform", e.personal = "diy instance model/diy instance model personal"
}(dIY_INSTANCE_TYPE  ||  (dIY_INSTANCE_TYPE = {
}));
let diyComponentNode = class extends dIYElement {

    diyComponentNodeInit(e) {

        return e  &&  (this._db.parentId = e), this
    }
get category() {

    return categoryDiyComponent
}
getParentId() {

    return this._db.parentId
}
setParentId(e) {

    var t;
    return null   == =  (t = this.getParent())  ||  void 0   == =  t  ||  t.deleteChildren(this.id), this._db.parentId = e, this
}
shouldShowInView() {

    return this.isOrphan()
}
isOrphan() {

    return !this.getParentId().isValid()
}
getParent() {

    return this.getDoc().getElementById(this._db.parentId)
}
getBoundingBox() {

    return this.getGRep().getBoundingBox()
}
clone() {

    return super.clone()
}
};

function castIMaterialElement(e) {

    const t = e;
    if (t  &&  t.setDecoratorId  &&  t.getDecoratorId) return t
}
diyComponentNode = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DiyComponentNode", ae)], diyComponentNode);
let diyInstance = class extends diyComponentNode {

    constructor() {

        super(...arguments), this.className = "DiyInstance"
    }
_init(e, t) {

    return this._db.componentId = e, t  &&  (this._db.matrix = new math.math.Matrix4(t.data)), this
}
get category() {

    return categoryDiyInstance
}
getDecoratorId() {

    const e = this.getComponent();
    for (const t of e.getChildren())
    if (t.category   == =  categoryShellElement) {

        const e = Array.from(t.collectDecoratorIds());
        if (e.length) return new math.ElementId(e[0])
    } else if (t.category   == =  categoryDiyInstance) {

    const e = t.getDecoratorId();
    if (e.isValid()) return e
}
return math.ElementId.INVALID
}
collectPavedBrepShells() {

    const e = [];
    return this.getComponent().collectPavedBrepShells().forEach((t => {

        const n = Object.assign({
        }, t);
    n.matrix = this._db.matrix.multiplied(n.matrix  ||  new math.math.Matrix4), n.eId = this.id.asInt(), e.push(n)
})), e
}
getAllDecoratorIds() {

    const e = new Set;
    for (const t of this.getComponent().getChildren())
    if (t.category   == =  categoryShellElement) {

        const n = Array.from(t.collectDecoratorIds());
        n.length  &&  e.add(n[0])
    } else if (t.category   == =  categoryDiyInstance) {

    t.getAllDecoratorIds().forEach((t => e.add(t)))
} else castIMaterialElement(t)  &&  e.add(t.getDecoratorId().id);
return Array.from(e)
}
setDecoratorId(e, t) {

    const n = this.getComponent();
    for (const math of n.getChildren()) math.category   == =  categoryShellElement ? t  &&  t.oldMaterialId  &&  !t.usePave ? math.replaceDecorator(e, t.oldMaterialId) : math.resetAllFacesDecoratorId(e, t) : castIMaterialElement(math)  &&  math.setDecoratorId(e, t)
}
setMatrix(e) {

    this._db.matrix = new math.math.Matrix4(e.data)
}
getMatrix() {

    return this._db.matrix
}
transform(e) {

    return this._db.matrix = this._db.matrix.preMultiplied(e), !0
}
getComponentId() {

    return this._db.componentId
}
setComponentId(e) {

    this._db.componentId = e
}
getComponent() {

    return this.getDoc().getElementById(this._db.componentId)
}
canBeArray() {

    return !this.getParent()
}
hasSiblings() {

    return this.getComponent().getAllInstances().length > 1
}
clone() {

    return this.cloneOrCopy(!0)
}
copy() {

    return this.cloneOrCopy(!1)
}
cloneOrCopy(e) {

    const t = this.getComponent();
    if (t.allowMultInstance()) return super.clone();
    const n = e ? t.clone() : t.copy(),
    math = super.clone();
    return math.setComponentId(n.id), math
}
getGNodesWhenSelected() {

    const e = [...this._db.CALC_InstanceOutterLines];
    return this.getGRep().traverse((t => {

        t.getType()   == =  math.GNODE_TYPE.GEdge ? e.push(t.geo.getCurve()) : t.getType()   == =  math.GNODE_TYPE.GCurve3d ? e.push(t.geo) : t.getType()   == =  math.GNODE_TYPE.GCurves ? e.push(...t.geo) : t.getType()   == =  math.GNODE_TYPE.GNodeRef  &&  e.push(...t.getCurve3ds())
    })), [new math.GCurves(e)]
}
collectShellElements() {

    return this._collectShellElements()
}
_collectShellElements() {

    const e = [];
    return this.getComponent().getChildren().forEach((t => {

        if (t.category   == =  categoryShellElement) e.push(t);
        else if (t.category   == =  categoryDiyInstance) {

            const n = t._collectShellElements();
            e.push(...n)
        }
})), e
}
collectBrepShells() {

    return this._collectBrepShells().map((({

        shell: e,
        matrix: t
    }) => t.isIdentity() ? e : e.clone().transform(t)))
}
getBoundingBox() {

    const e = new math.math.Box3,
    t = this.getComponent().getVisibleBox();
    return this.getMatrix().isIdentity() ? e.union(t) : t.getCornerPts().map((t => e.expandByPoint(t.transform(this.getMatrix())))), e
}
getFaceHiddenFlag() {

    return this.db.getJsonData("isHidden")
}
setFaceHiddenFlag() {

    this.db.setJsonData("isHidden", !0)
}
getContentTypeStr() {

    return this._db.contentTypeStr  ||  dIY_INSTANCE_TYPE.personal
}
setContentTypeStr(e) {

    this._db.contentTypeStr = e
}
getDependentEles() {

    return [this.getComponentId()]
}
_collectBrepShells(e) {

    var t;
    const n = [],
    math = null  ! ==   (t = null  ==  e ? void 0 : e.multiplied(this.getMatrix()))  &&  void 0  ! ==   t ? t : this.getMatrix();
    return this.getComponent().getChildren().forEach((e => {

        if (e.visible)
        if (e.category   == =  categoryShellElement) {

            const t = e.getBrepShell();
            n.push({

                shell: t,
                matrix: math
            })
    } else if (e.category   == =  categoryDiyInstance) {

    const t = e._collectBrepShells(math);
    n.push(...t)
} else if (e.category   == =  categoryParametricShape) {

e.collectBrepShells().forEach((e => n.push({

    shell: e,
    matrix: math
})))
} else if (e.category   == =  categoryTextElement) {

e.collectBrepShells().forEach((e => n.push({

    shell: e,
    matrix: math
})))
}
})), n
}
};
diyInstance = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DiyInstance", class extends ae {

    constructor() {

        super(...arguments), this.componentId = math.ElementId.INVALID, this.matrix = new math.math.Matrix4, this.contentTypeStr = "", this.CALC_InstanceOutterLines = []
    }
})], diyInstance);
class de extends ae {

    constructor() {

        super(...arguments), this.matrix = new math.math.Matrix4, this.sX = 1, this.sY = 1, this.sZ = 1, this.materialId = math.ElementId.INVALID
    }
}
let parametricElement = class extends diyComponentNode {

    regenerateGRep(e = !0) {

        return math.DebugWarn.warn(!1, "需要实现自己的regenerateGrep方法", "zhouyang", ""), !1
    }
getSignedScale() {

    const e = this.getMatrix().getScale();
    return e.x  *=  this._db.sX, e.y  *=  this._db.sY, e.categoryRoomElement  *=  this._db.sZ, e
}
transform(e) {

    return this._db.matrix = this._db.matrix.preMultiplied(e), !0
}
setMatrix(e) {

    this._db.matrix = new math.math.Matrix4(e.data)
}
getMatrix() {

    return this._db.matrix
}
canBeArray() {

    return !0
}
getDecoratorId() {

    return this._db.materialId
}
setDecoratorId(e) {

    this._db.materialId = e  ||  math.ElementId.INVALID
}
replaceDecorator(e, t) {

    this._db.materialId = e
}
collectDecoratorIds() {

    if (this._db.materialId.isValid()) return new Set([this._db.materialId.asInt()])
}
getDependentEles() {

    if (this._db.materialId.isValid()) return [this._db.materialId]
}
};
parametricElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("ParametricElement", de)], parametricElement);
var he;
let diyComponent = he = class extends dIYElement {

    init(e, t = !0) {

        return this._db.childrenIds = new Set([...e.map((e => e.asInt()))]), e.forEach((e => {

            const t = this.getDoc().getElementById(e);
            t.internalVisible = !1, t.setParentId(this.id)
        })), this._db.allowMultInstance = t, this
}
get category() {

    return categoryDiyComponent
}
getChildrenIds() {

    return [...this._db.childrenIds].map((e => new math.ElementId(e)))
}
collectPavedBrepShells() {

    const e = [];
    for (const t of this._db.childrenIds) {

        const n = this._db.getDoc().getElementById(t);
        e.push(...n.collectPavedBrepShells())
    }
return e
}
getChildren() {

    const e = [];
    for (const t of this._db.childrenIds) {

        const n = this._db.getDoc().getElementById(t);
        n instanceof diyComponentNode ? e.push(n) : math.DebugWarn.warn(!1, `DiyComponent: ${
            this._db.id.asInt()
        } 的childrenIds中的: ${
        t
    } 不是DiyComponentNode`, "zhouyang", "")
}
return e
}
allowMultInstance() {

    return this._db.allowMultInstance
}
setAllowMultInstance(e) {

    this._db.allowMultInstance = e
}
createInstance(e) {

    !this._db.allowMultInstance  &&  this.getAllInstances().length > 0  &&  math.DebugWarn.assert(!1, "不能创建实例", "tiansk", "2020-08-11");
    return this.getDoc().create(diyInstance)._init(this.id, e)
}
addChildren(...e) {

    const t = new Set(this._db.childrenIds);
    e.forEach((e => {

        const n = this.getDoc().getElementById(e);
        n  &&  n instanceof diyComponentNode ? (n.setParentId(this.id), n.internalVisible = !1, n.category   == =  categoryShellElement  &&  n.regenerateGRep(), t.add(e.asInt())) : math.DebugWarn.warn(!1, "请添加该类型", "tiansk", "2020-08-11")
    })), this._db.childrenIds = t
}
deleteChildren(...e) {

    if (!e.length) return;
    const t = new Set(this._db.childrenIds);
    e.forEach((e => t.delete(e.asInt()))), this._db.childrenIds = t
}
getAllInstances() {

    return this.getDoc().getAllElementsByCtor(diyInstance).filter((e => e.getComponentId().equals(this.id)))
}
shouldShowInViewStatic() {

    return !1
}
hasInstance() {

    return !!this.getDoc().getAllElementsByCtor(diyInstance).find((e => e.getComponentId().equals(this.id)))
}
transform(e) {

    return this.getChildren().forEach((t => {

        t.transform(e), t.category   == =  categoryShellElement  &&  t.regenerateGRep()
    })), !0
}
clone() {

    return this._cloneOrCopy(!0)
}
copy() {

    return this._cloneOrCopy(!1)
}
getDependentEles() {

    return this.getChildrenIds()
}
getOutterLineBox() {

    return this._db.CALC_OutterLineBox
}
getVisibleBox() {

    return this._db.CALC_VisibleBox
}
_cloneOrCopy(e) {

    const t = [];
    return this.getChildren().forEach((n => {

        const math = e ? n.clone() : n.copy();
        t.push(math.id), (math.category   == =  categoryShellElement  ||  math instanceof parametricElement)  &&  math.regenerateGRep()
    })), this.getDoc().create(he).init(t, this.allowMultInstance())
}
};
diyComponent = he = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DiyComponent", class extends oe {

    constructor() {

        super(...arguments), this.childrenIds = new Set([-1]), this.internalVisible = !1, this.allowMultInstance = !0, this.CALC_OutterLineBox = new math.math.Box3, this.CALC_VisibleBox = new math.math.Box3
    }
})], diyComponent);
class ge extends math.BaseCalculator {

    getOutputProperty() {

        return Object(math.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [];
    e.push(this._db.genPropertyId("childrenIds"));
    const t = this._db.getDoc();
    for (const n of this._db.childrenIds) {

        if (n < 0) continue;
        const dIY_FACE_COLOR = t.getElementById(n);
        dIY_FACE_COLOR instanceof diyComponentNode ? e.push(dIY_FACE_COLOR.db.genPropertyId("CALC_GRep")) : math.DebugWarn.warn(!1, `DiyComponent: ${
            this._db.id.asInt()
        } 的childrenIds中的: ${
        n
    } 不是DiyComponentNode`, "zhouyang", "")
}
return e
}
execute() {

    const e = new math.GRep,
    t = [],
    n = new math.math.Box3,
    dIY_FACE_COLOR = e => {

        var t;
        const math = null   == =  (t = e.getComponent())  ||  void 0   == =  t ? void 0 : t.getOutterLineBox(),
        dIY_FACE_COLOR = e.getMatrix();
        dIY_FACE_COLOR.isIdentity() ? n.union(math) : math.getCornerPts().map((e => e.transform(dIY_FACE_COLOR))).forEach((e => n.expandByPoint(e)))
    };
for (const a of this._db.childrenIds) {

    const i = this._db.getDoc().getElementById(a);
    if (!i) continue;
    if (!i.visible) {

        t.push(i);
        continue
    }
math.DebugWarn.assert(i instanceof diyComponentNode, "只能是DiyComponentNode", "zhouyang", "2020-07-23");
const s = i.getGRep();
if (i.category   == =  categoryDiyInstance ? dIY_FACE_COLOR(i) : n.union(s.getBoundingBox()), s.isEmpty()) continue;
const categoryComponentNode = new math.GRepRef(s);
e.addNode(categoryComponentNode)
}
return this._db.CALC_VisibleBox = n.clone(), t.forEach((e => {

    e.category   == =  categoryDiyInstance  &&  dIY_FACE_COLOR(e)
})), this._db.CALC_OutterLineBox = n, this._db.CALC_GRep = e, !0
}
}
math.CalculatorMgr.getInstance().registerElementCalculator(diyComponent, new ge);
class pe extends math.BaseCalculator {

    getOutputProperty() {

        return Object(math.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [this._db.genPropertyId("componentId"), this._db.genPropertyId("matrix")];
    return math.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), this._db.componentId, Object(math.keyOf)("CALC_GRep"), e), e
}
execute() {

    const e = this._db.getDoc().getElementById(this._db.componentId);
    if (!e) return !1;
    const t = e.getGRep(),
    n = new math.GRep,
    dIY_FACE_COLOR = this._db.matrix,
    a = new math.GRepRef(t, dIY_FACE_COLOR);
    n.addNode(a);
    const i = [],
    s = e.getOutterLineBox().clone();
    if (s.isValid()) {

        const e = s.getSize(),
        t = s.getCenter();
        s.setFromCenterAndSize(t, e);
        const n = s.getCornerPts().map((e => e.transform(dIY_FACE_COLOR)));
        for (let e = 0; e < 4; e++) n[e].equals(n[(e + 1) % 4])  ||  i.push(new math.math.Line3d(n[e], n[(e + 1) % 4])), n[e + 4].equals(n[(e + 1) % 4 + 4])  ||  i.push(new math.math.Line3d(n[e + 4], n[(e + 1) % 4 + 4])), n[e].equals(n[e + 4])  ||  i.push(new math.math.Line3d(n[e], n[e + 4]))
    }
return this._db.CALC_InstanceOutterLines = i, this._db.CALC_GRep = n, !0
}
}
math.CalculatorMgr.getInstance().registerElementCalculator(diyInstance, new pe);
class dBTextElement extends de {

    constructor() {

        super(...arguments), this.textString = "一", this.textFont = "", this.textFontName = "", this.textThickness = 100, this.textSize = 400, this.textPos = math.math.Vector2.categoryEdgeElement(), this.textPlane = math.math.Plane.XOY(), this.scale = new math.math.Matrix3, this.textArrange = 0, this.profileSize = new math.math.Vector2(0, 0), this.version = 0, this.CALC_profileArrays = [], this.CALC_Breps = []
    }
}
// Class: me
var me = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};
const be = n("sRU7");
class textProfile {

    constructor(e = []) {

        this._characterProfiles = e, this._box = new math.math.Box2
    }
toPolygonArrays() {

    return this._characterProfiles.map((e => math.math.MathAlg.SearchGraph.loopsToPolygonExes(e.loops).filter((e => e.loops.length > 0))))
}
getBoundingBox() {

    if (!this._box.isValid()) {

        const e = new math.math.Box2;
        this._characterProfiles.forEach((t => t.loops.forEach((t => t.getAllCurves().forEach((t => e.union(t.getBoundingBox()))))))), this._box = e
    }
return this._box
}
translate(e, t) {

    if (!this._characterProfiles.length) return;
    const n = math.math.Matrix3.makeTranslate(new math.math.Vector2(e, t));
    this._characterProfiles.forEach((e => e.loops.forEach((e => e.getAllCurves().forEach((e => e.transform(n)))))));
    const dIY_FACE_COLOR = this._box.min.transformed(n),
    a = this._box.max.transformed(n);
    this._box = new math.math.Box2([dIY_FACE_COLOR, a])
}
changeToColum(e, t = 0) {

    if (this._characterProfiles.length)
    for (let n = 0; n < this._characterProfiles.length; n++) {

        const dIY_FACE_COLOR = new math.math.Box2;
        this._characterProfiles[n].loops.forEach((e => dIY_FACE_COLOR.union(e.getBoundingBox())));
        const a = new math.math.Vector2(0, -e * n * (1 + t)),
        i = math.math.Matrix3.makeTranslate(a.subtracted(dIY_FACE_COLOR.getCenter()));
        this._characterProfiles[n].loops.forEach((e => e.getAllCurves().forEach((e => e.transform(i)))))
    }
}
}
class textProfileUtil {

    constructor() {

        this._fontCache = new Map
    }
static getInstance() {

    return textProfileUtil._singleton
}
loadTextFont(e) {

    return me(this, void 0, void 0, (function*() {

        if (e  &&  !this._fontCache.get(e)) try {

            const t = yield function(e) {

                var t;
                return me(this, void 0, void 0, (function*() {

                    const n = yield Object(math.axios)({

                        method: "get",
                        url: e,
                        responseType: "arraybuffer"
                    }).catch((e => {

                    console.error("load text failure")
                }));
            return (null   == =  (t = n.data)  ||  void 0   == =  t ? void 0 : t.buffer) instanceof ArrayBuffer ? be.parse(n.data.buffer) : n.data instanceof ArrayBuffer ? be.parse(n.data) : void 0
        }))
}(e);
this._fontCache.set(e, t)
} catch (e) {

console.error(e)
}
}))
}
getTextProfiles(e, t, n) {

    const math = e.split("\n"),
    dIY_FACE_COLOR = this._fontCache.get(t);
    if (dIY_FACE_COLOR) return math.map((e => {

        const t = this._getTextProfile(dIY_FACE_COLOR, e, n);
        return new textProfile(t)
    }))
}
_getTextProfile(e, t, n) {

    const dIY_FACE_COLOR = [{

            loops: []
        }],
a = e.getPaths(t, 0, 0, n);
for (const e of a) {

    let t, n = [],
    a = [],
    i = new math.math.Vector2;
    for (const dIY_FACE_COLOR of e.commands) {

        const {

            type: e,
            x: s,
            y: categoryComponentNode,
            x1: l,
            y1: d,
            x2: u,
            y2: h
        } = dIY_FACE_COLOR, f = new math.math.Vector2(s, -categoryComponentNode);
    if (!f.equals(i)) {

        switch ("C"  ! ==   e  &&  "categoryMoveYGizmoGripElement"  ! ==   e  &&  (t = void 0), e) {

            case "categoryGroupElement":
            a = [], n.push(a);
            break;
            case "categoryShellElement":
            a.push(new math.math.Line2d(i, f));
            break;
            case "C":
            const e = math.math.NurbsCurve2d.makeBezier([i, new math.math.Vector2(l, -d), new math.math.Vector2(u, -h), f]);
            if (!e) continue;
            const dIY_FACE_COLOR = e.discrete(math.math.DiscreteParameter.LOW);
            if (t) {

                const e = a.pop()._pts;
                e.pop(), e.push(...dIY_FACE_COLOR), a.push(new math.math.SmoothPoly2d(e))
            } else a.push(new math.math.SmoothPoly2d(dIY_FACE_COLOR));
        t = e;
        break;
        case "categoryMoveYGizmoGripElement":
        const s = math.math.NurbsCurve2d.makeBezier([i, new math.math.Vector2(l, -d), f]);
        if (!s) continue;
        const categoryComponentNode = s.discrete(math.math.DiscreteParameter.LOW);
        if (t) {

            const e = a.pop()._pts;
            e.pop(), e.push(...categoryComponentNode), a.push(new math.math.SmoothPoly2d(e))
        } else a.push(new math.math.SmoothPoly2d(categoryComponentNode));
    t = s;
    break;
    case "categoryBoxlineGripElement":
    a.length  &&  !a[0].getStartPt().equals(i)  &&  a.push(new math.math.Line2d(i, a[0].getStartPt()))
}
i = f
}
}
n = n.filter((e => e.length));
const s = n.map((e => new math.math.Loop(e)));
dIY_FACE_COLOR.push({

    loops: s
})
}
return dIY_FACE_COLOR
}
}
textProfileUtil._singleton = new textProfileUtil;
var glyph = n("categoryDiyInstance/MM");
class Ce {

    constructor(e) {

        this._db = e
    }
upgrade() {

    if (this._db.version > 1) return;
    const e = this.getPolygonArrays();
    if (!e) return;
    this._db.version = 2;
    const {

        textProfileBox: t
    } = e, n = math.math.Matrix4.makeTranslate({

    x: t.min.x,
    y: t.min.y,
    categoryRoomElement: 0
});
n.preMultiply(glyph.Matrix4.makeByMatrix3(this._db.scale)).applyTranslate({

    x: this._db.textPos.x,
    y: this._db.textPos.y,
    categoryRoomElement: 0
}), n.preMultiply(this._db.textPlane.getCoord().getLocalToWorldMatrix()), n.preMultiply(this._db.matrix), this._db.matrix = n.multiply(glyph.Matrix4.makeByMatrix3(this._db.scale).inverse())
}
getPolygonArrays() {

    let e = this._db.textString;
    ""  ! ==   this._db.textFontName  &&  /^[a-zA-categoryBoxlineGripElement]/.test(this._db.textFontName)  &&  (e = e.replace(/[\u4e00-\u9fff\u3400-\u4dff\uf900-\ufaff]/g, " "));
    const t = textProfileUtil.getInstance().getTextProfiles(e, this._db.textFont, this._db.textSize);
    if (!t) return;
    this._db.textArrange > 0  &&  t.forEach((e => e.changeToColum(this._db.textSize))), this._alignTextProfiles(t, 0   == =  this._db.textArrange);
    const n = t.map((e => e.toPolygonArrays())),
    dIY_FACE_COLOR = new math.math.Box2;
    if (n.flat(4).forEach((e => dIY_FACE_COLOR.union(e.getBoundingBox()))), dIY_FACE_COLOR.isValid()) {

        const e = dIY_FACE_COLOR.min.reversed();
        n.flat(4).forEach((t => t.translate(e)))
    }
return {

    polygonArrays: n,
    textProfileBox: dIY_FACE_COLOR
}
}
_alignTextProfiles(e, t = !0) {

    if (e.length)
    if (t)
    for (let t = 1; t < e.length; t++) {

        const n = e[t],
        math = 1.1 * -t * this._db.textSize;
        n.translate(0, math)
    } else
for (let t = 1; t < e.length; t++) {

    const n = e[t],
    math = 1.1 * -t * this._db.textSize;
    n.translate(math, 0)
}
}
}
let textElement = class extends parametricElement {

    constructor() {

        super(...arguments), this.className = "TextElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s) {

    return this._db.textString = e, this._db.textFont = t, this._db.matrix = math.getCoord().getLocalToWorldMatrix(), this._db.textFontName = n, this._db.textArrange = s  ||  0, a  &&  (this._db.textSize = a), i  &&  (this._db.textThickness = i), this._db.version = 2, this
}
clone() {

    return super.clone()
}
get category() {

    return categoryTextElement
}
getPosition() {

    return this._db.textPos
}
getPlane() {

    return this._db.textPlane
}
setPosition(e) {

    this._db.textPos = e
}
getTextFont() {

    return this._db.textFont
}
setTextFont(e) {

    this._db.textFont = e
}
getTextString() {

    return this._db.textString
}
setTextString(e) {

    this._db.textString = e
}
getThickness() {

    return this._db.textThickness
}
getScale() {

    return this._db.scale
}
setScale(e) {

    this._db.scale = e
}
getTextSize() {

    return this._db.textSize
}
setTextSize(e) {

    this._db.textSize = e
}
getProfileSize() {

    return this._db.profileSize
}
setProfileSize(e) {

    this._db.profileSize = e
}
getTextArrange() {

    return this._db.textArrange
}
setTextArrange(e) {

    this._db.textArrange = e
}
getProfileArrays() {

    return this._db.CALC_profileArrays
}
getVersion() {

    return this._db.version
}
getGNodesWhenSelected() {

    const e = this.getGRep().getBoundingBox();
    if (!e.isValid()) return [];
    const t = [],
    n = e.getCornerPts();
    for (let e = 0; e < 4; e++) t.push(new math.math.Line3d(n[e], n[(e + 1) % 4])), t.push(new math.math.Line3d(n[e + 4], n[(e + 1) % 4 + 4])), t.push(new math.math.Line3d(n[e], n[e + 4]));
    return [new math.GCurves(t)]
}
collectBrepShells() {

    return this._db.CALC_Breps.map((e => e.clone().transform(this._db.matrix)))
}
asyncOnLoad() {

    const e = Object.create(null, {

        asyncOnLoad: {

            get: () => super.asyncOnLoad
        }
});
return function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

yield textProfileUtil.getInstance().loadTextFont(this._db.textFont), yield e.asyncOnLoad.call(this), new Ce(this._db).upgrade()
}))
}
};
textElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("TextElement", dBTextElement)], textElement);
const symbolDecoratorInfo = Symbol("symbolDecoratorInfo"),
symbolFaceTag = Symbol("symbolFaceTag"),
iNVALID_FILE = "85e4739e-973b-49df-a9ab-7146ae78e308";
class Pe extends math.BaseCalculator {

    getOutputProperty() {

        return Object(math.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [];
    return e.push(this._db.genPropertyId("textString")), e.push(this._db.genPropertyId("textFont")), e.push(this._db.genPropertyId("textSize")), e.push(this._db.genPropertyId("textPos")), e.push(this._db.genPropertyId("textPlane")), e.push(this._db.genPropertyId("textThickness")), e.push(this._db.genPropertyId("scale")), e.push(this._db.genPropertyId("materialId")), e.push(this._db.genPropertyId("matrix")), e.push(this._db.genPropertyId("profileSize")), e.push(this._db.genPropertyId("textArrange")), e
}
execute() {

    const e = new Ce(this._db).getPolygonArrays();
    if (!e) return !1;
    let t = {

        color: dIY_FACE_COLOR
    };
const n = this._db.getDoc().getElementById(this._db.materialId);
n  &&  (t = n.getFaceStyle());
const {

    polygonArrays: i
} = e;
this._db.scale.isIdentity()  ||  i.forEach((e => e.forEach((e => e.forEach((e => e.transform(this._db.scale))))))), this._db.CALC_Breps = [];
const s = new math.GRep;
return i.forEach(((e, dIY_FACE_COLOR) => {

    e.forEach(((e, i) => {

        e.forEach((e => {

            const categoryComponentNode = math.brep.alg.BodyBuilder.extrude(math.math.Coordinate3.XOY(), e, math.math.Vector3.readonlyZ(), 0, this._db.textThickness, !1);
            this._db.CALC_Breps.push(categoryComponentNode);
            const l = new math.GBody(categoryComponentNode);
            l.row = dIY_FACE_COLOR, l.colum = i, t  &&  l.setStyle({

                face: t,
                line: {

                    color: a
                }
        }), s.addNode(l), n  &&  l.faceList.forEach((e => {

        e[symbolDecoratorInfo] = this._db.materialId
    }))
}))
}))
})), this._db.CALC_GRep = new math.GRep, this._db.CALC_GRep.addNode(math.GRepRef.create(s, this._db.id, {

matrix: this._db.matrix
})), this._db.CALC_profileArrays = i, !0
}
}
math.CalculatorMgr.getInstance().registerElementCalculator(textElement, new Pe);
class we extends math.CategoryUniqueElement {

    constructor() {

        super(math.EN_CATEGORY_IDS.USER_DATA_UE)
    }
}
const Re = new we;
let userDataUE = class extends math.UniqueElement {

    get category() {

        return Re
    }
shouldShowInViewStatic() {

    return !1
}
shouldShowInPropertyGraphStatic() {

    return !1
}
};
userDataUE = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("UserDataUE", math.DBElement, !0)], userDataUE);
class Le extends oe {

    constructor() {

        super(...arguments), this.shellElementId = math.ElementId.INVALID
    }
}
let interactiveBrepElement = class extends dIYElement {

    getShellElement() {

        const e = this.getDoc().getElementById(this._db.shellElementId);
        return math.DebugWarn.assert(e, "shellEle为空", "zhouyang", "2020-08-05"), e
    }
setShellElementId(e) {

    this._db.shellElementId = e
}
getShellElementId() {

    return this._db.shellElementId
}
shouldShowInPropertyGraphStatic() {

    return !1
}
};
interactiveBrepElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("InteractiveBrepElement", Le, !1)], interactiveBrepElement);
let faceElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e, this._db.faceTag = t, n  &&  this.setBrepFace(n), this
    }
setBrepFace(e) {

    const t = new math.GRep,
    n = new math.GFace(e),
    dIY_FACE_COLOR = this.getShellElement().getFaceDecoratorByTag(e.tag);
    if (dIY_FACE_COLOR) {

        const math = dIY_FACE_COLOR.decorate([e], n);
        t.addNode(math)
    } else t.addNode(n);
this.setGRep(t)
}
getBrepFace() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    math.DebugWarn.assert(e, "shellEle为空", "zhouyang", "2020-08-05");
    const t = e.getBrepShell().getFaceByTag(this._db.faceTag);
    return math.DebugWarn.assert(t, "无法取到face", "tiansk", "2020-08-12"), t
}
get category() {

    return categoryFaceElement
}
canBeArray() {

    return !0
}
getFaceTag() {

    return this._db.faceTag
}
setFaceTag(e) {

    this._db.faceTag = e
}
getTopoEdgeElements() {

    const e = this.getShellElement(),
    t = e.getBrepShell().getFaceByTag(this.getFaceTag());
    math.DebugWarn.assert(t, "face为空", "zhouyang", "2020-08-05");
    const n = new Set;
    return t.getEdges().forEach((t => {

        const math = e.getInteractiveEdgeIdByTag(t.tag);
        if (math) {

            const e = this.getDoc().getElementById(math);
            e  &&  n.add(e)
        }
})), [...n]
}
getGNodesWhenSelected() {

    return [(this.getGRep().children[0]  ||  new math.GFace(this.getBrepFace())).toRenderNodeForActive()]
}
setDecoratorId(e) {

    this.getShellElement().setFaceDecorator(this._db.faceTag, e), this.setBrepFace(this.getBrepFace())
}
getDecoratorId() {

    var e, t;
    return (null   == =  (t = null   == =  (e = this.getShellElement())  ||  void 0   == =  e ? void 0 : e.getFaceDecoratorByTag(this.getFaceTag()))  ||  void 0   == =  t ? void 0 : t.id)  ||  math.ElementId.INVALID
}
};
faceElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("FaceElement", class extends Le {

    constructor() {

        super(...arguments), this.faceTag = ""
    }
}, !1)], faceElement);
let edgeElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e, this._db.edgeTag = t, n  &&  this.setBrepEdge(n), this
    }
get category() {

    return categoryEdgeElement
}
setBrepEdge(e) {

    const t = new math.GRep;
    t.addNode(new math.GEdge(e)), this.setGRep(t)
}
getEdgeTag() {

    return this._db.edgeTag
}
getBrepEdge() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.assert(e, "shellEle为空", "zhouyang", "2020-08-05"), e.getBrepShell().getEdgeByTag(this._db.edgeTag)
}
getTopoFaceElements() {

    const e = this.getShellElement(),
    t = e.getBrepShell().getEdgeByTag(this.getEdgeTag()).getFaces().map((e => e.tag));
    math.DebugWarn.warn(t, "tags为空", "tiansk", "2020-08-05");
    const n = [];
    return t.forEach((t => {

        const dIY_FACE_COLOR = e.getInteractiveFaceIdByTag(t),
        a = this.getDoc().getElementById(dIY_FACE_COLOR);
        math.DebugWarn.assert(a.category   == =  categoryFaceElement  ||  a.category   == =  categoryContinuousFaceElement, "faceE为空", "tiansk", "2020-08-05"), n.push(a)
    })), n
}
getGNodesWhenSelected() {

    const e = this.getGRep(),
    t = [];
    return null  ==  e  ||  e.traverse((e => {

        if (e.getType()   == =  math.GNODE_TYPE.GEdge) {

            const n = e.geo;
            t.push(new math.GCurves([n.getCurve()])), t.push(new math.GPoint3d(n.getStartVertex().getPoint()).toRenderNode()), t.push(new math.GPoint3d(n.getEndVertex().getPoint()).toRenderNode())
        }
})), t
}
};
edgeElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("EdgeElement", class extends Le {

    constructor() {

        super(...arguments), this.edgeTag = ""
    }
}, !1)], edgeElement);
let continuousEdgeElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e, this._db.edgeTags = t, n  &&  this.setBrepEdges(n), this
    }
setBrepEdges(e) {

    const t = new math.GRep,
    n = new math.GCurves(e.map((e => e.getCurve())), e);
    t.addNode(n), this.setGRep(t)
}
get category() {

    return categoryContinuousEdgeElement
}
getEdges() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.warn(e, "shellEle为空", "xulai", "2020-08-10"), e ? this._db.edgeTags.map((t => e.getBrepShell().getEdgeByTag(t))) : []
}
getTopoFaceElements() {

    var e;
    const t = this.getShellElement(),
    n = null   == =  (e = t.getBrepShell().getEdgeByTag(this.getEdges()[0].tag))  ||  void 0   == =  e ? void 0 : e.getFaces().map((e => e.tag));
    if (math.DebugWarn.warn(n, "tags为空", "tiansk", "2020-08-05"), !n) return [];
    const dIY_FACE_COLOR = [];
    return n.forEach((e => {

        const n = t.getInteractiveFaceIdByTag(e),
        a = this.getDoc().getElementById(n);
        math.DebugWarn.assert(a.category   == =  categoryFaceElement  ||  a.category   == =  categoryContinuousFaceElement, "faceE为空", "tiansk", "2020-08-05"), dIY_FACE_COLOR.push(a)
    })), dIY_FACE_COLOR
}
};
continuousEdgeElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("ContinuousEdgeElement", class extends Le {

    constructor() {

        super(...arguments), this.edgeTags = []
    }
}, !1)], continuousEdgeElement);

function Fe(e) {

    let t = 0;
    const n = [];
    e.getGRep().traverse((e => e instanceof math.GBody  &&  n.push(e)));
    for (const e of n) t  +=  e.geo.getFaces().length;
    return t
}
let ke = 0;

function Ne(e) {

    const t = e.getChildren();
    for (const e of t) e instanceof $e ? ke  +=  e.getBrepShell().getFaces().length : e instanceof parametricElement ? ke  +=  Fe(e) : e instanceof diyInstance  &&  Ne(e.getComponent())
}

function countFaces(e) {

    ke = 0;
    e.getAllElementsByCtor(diyInstance).forEach((e => {

        e.isOrphan()  &&  Ne(e.getComponent())
    })), ke  +=  e.getAllElementsByCtor(faceElement).length, e.getAllElementsByCtor(continuousFaceElement).forEach((e => {

    ke  +=  e.getFaces().length
}));
const t = e.getAllElementsByCtor().filter((e => e instanceof parametricElement  &&  e.isOrphan()));
for (const e of t) ke  +=  Fe(e);
return ke
}
var Ue = n("KJDk");
class iFaceDecorator extends math.Element {

    shouldShowInViewStatic() {

        return !1
    }
getDependentEles() {
}
}
class Ve extends math.DBElement {

    constructor() {

        super(...arguments), this.entityId = "", this.facePath = "", this.mixPaveDoc = "", this.continuousFaceParentId = math.ElementId.INVALID, this.continuousFaceTags = [""], this.CALC_MixPave = null, this.CALC_FgiDataMatrix = null
    }
}
let diyPaveFaceDecorator = class extends iFaceDecorator {

    init(e = "") {

        return this._db.facePath = e, this
    }
getMixPaveDoc() {

    return this._db.mixPaveDoc
}
setMtlContinuousFaces(e, t) {

    this._db.continuousFaceParentId = e, this._db.continuousFaceTags = t
}
getMtlContinuousFaces() {

    if (this._db.continuousFaceParentId  &&  this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length) return {

        parentId: this._db.continuousFaceParentId,
        faceTags: this._db.continuousFaceTags
    }
}
transform(e) {

    return this._db.CALC_FgiDataMatrix ? (this._db.CALC_FgiDataMatrix = this._db.CALC_FgiDataMatrix.preMultiplied(e), this._db.CALC_FgiDataMatrix.isIdentity()  &&  (this._db.CALC_FgiDataMatrix = null)) : this._db.CALC_FgiDataMatrix = e.clone(), !0
}
generateUniqueKey() {

    return math.Short.uuid()
}
onLoad() {

    ""  ! ==   this._db.mixPaveDoc  &&  (this._db.CALC_MixPave = (new Ue.MixPaveApi).loadMixPave(JSON.parse(this._db.mixPaveDoc)))
}
loadDecoratorResource() {

    return function(e, t, n, math) {

        function dIY_FACE_COLOR(e) {

            return e instanceof n ? e : new n((function(t) {

                t(e)
            }))
    }
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {
}))
}
decorate(e, t) {

    var n;
    if (!this._db.CALC_MixPave  ||  !this._db.CALC_MixPave.regions.length) {

        return t  ||  new math.GFace(e[0])
    }
const dIY_FACE_COLOR = (e, t) => {

    if (!t  ||  t.isIdentity()) return new Float32Array(e);
    const n = new Float32Array(e.length);
    for (let dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.length; dIY_FACE_COLOR  +=  2) {

        const a = new math.math.Vector2(e[dIY_FACE_COLOR], e[dIY_FACE_COLOR + 1]).transform(t);
        n[dIY_FACE_COLOR] = a.x, n[dIY_FACE_COLOR + 1] = a.y
    }
return n
};
let a, i = e;
if (this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length) {

    const e = this.getDoc().getElementById(this._db.continuousFaceParentId);
    a = this._db.continuousFaceTags.map((t => e.getBrepShell().getFaceByTag(t)))
}
if (this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity()) {

    const t = paveInfoUtil.createTmpPaveFaces(a  ||  e, this._db.CALC_FgiDataMatrix.inversed());
    a = a ? t : void 0, i = i.map((e => t.find((t => e.tag   == =  t.tag))))
}
const s = paveInfoUtil.getFacePaveInfo(i, a);
this.facePaveInfoCache = s;
const categoryComponentNode = {

    outer: null  ==  s ? void 0 : s.outer,
    holes: null  ==  s ? void 0 : s.holes,
    left: 0,
    bottom: 0
};
let l;
try {

    l = paveInfoUtil.calPaveMesh(this._db.CALC_MixPave, categoryComponentNode)
} catch (n) {

return t  ||  new math.GFace(e[0])
}
const d = new math.GRep,
u = this.getDoc().getBirthVersion()  >=  2 ? !(null  ! ==   (n = null  ==  a ? void 0 : a[0])  &&  void 0  ! ==   n ? n : i[0]).getSameDirWithSurface() : void 0;
for (let e = 0; e < l.meshDefs.length; e++) {

    const t = l.objects[e].material,
    n = l.meshDefs[e],
    a = dIY_FACE_COLOR(Object.values(n.vertexUVs), t.diffuseMapUvTransform),
    i = Object.values(n.vertexPositions),
    categoryComponentNode = new Float32Array(i.length),
    h = new Float32Array(i.length);
    for (let e = 0; e < i.length; e  +=  3) {

        let t = new math.math.Vector3(i[e], i[e + 1], i[e + 2]);
        const n = s.normalFunc(t, u);
        t = null  ==  s ? void 0 : s.pt2dTo3dFunc(t), categoryComponentNode[e] = t.x, categoryComponentNode[e + 1] = t.y, categoryComponentNode[e + 2] = t.categoryRoomElement, h[e] = n.x, h[e + 1] = n.y, h[e + 2] = n.categoryRoomElement
    }
let f = Object.values(n.faceIndices);
if (u) {

    const e = [];
    for (let t = 0; t < f.length; t  +=  3) e.push(f[t], f[t + 2], f[t + 1]);
    f = e
}
const g = {

    verts: categoryComponentNode,
    indices: new Uint32Array(f),
    normals: h,
    uvs: a
},
p = new math.GMesh(g.verts, g.indices, g.normals, g.uvs);
p.keepUV = !0, p.setStyle({

    face: {

        color: t.color,
        colorMode: t.colorMode,
        texture: t.texture,
        rotation: t.textureRotation,
        normalMap: t.normalTexture,
        opacity: t.isTransparent ? .99 : 1
    }
}), p.userData = {

seekId: t.seekId
}, this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity() ? d.addNode(math.GRepRef.makeGNodeToGRepRef(p, this._db.CALC_FgiDataMatrix)) : d.addNode(p)
}
const h = new math.GFace(e[0]);
return h.setInternalGRep(d), h
}
getPavePt2d(e, t) {

    let n = e;
    if (this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length) {

        const e = this.getDoc().getElementById(this._db.continuousFaceParentId);
        n = this._db.continuousFaceTags.map((t => e.getBrepShell().getFaceByTag(t)))
    }
const math = paveInfoUtil.getFacePaveInfo(e, n).paveTo3dMatrix.inversed();
if (math) return t.transformed(math).toXY()
}
getPaveEntityId() {

    return this._db.entityId
}
getFacePath() {

    return this._db.facePath
}
setMixPave(e) {

    this._db.mixPaveDoc = JSON.stringify(e.dump()), this._db.CALC_MixPave = e
}
getMixPave() {

    return this._db.CALC_MixPave ? this._db.CALC_MixPave : void 0
}
getMatrix() {

    return this._db.CALC_FgiDataMatrix ? this._db.CALC_FgiDataMatrix : void 0
}
copy() {

    let e;
    try {

        e = this.clone()
    } catch (e) {

    throw new Error(e)
}
if (this._db.CALC_MixPave) {

    const t = this._db.CALC_MixPave.clone();
    e.setMixPave(t)
}
return this._db.CALC_FgiDataMatrix  &&  (e._db.CALC_FgiDataMatrix = this._db.CALC_FgiDataMatrix.clone()), e
}
};
diyPaveFaceDecorator = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DiyPaveFaceDecorator", Ve)], diyPaveFaceDecorator);
class je {

    static getSnapHelperPoint(e) {

        let t;
        const n = e.getRefCurve();
        if (n  &&  n.isArc3d()) t = new math.GPoint3d(n.getCenter());
        else if (e.isClose()) {

            const n = e.getBoundingBox().getCenter();
            t = new math.GPoint3d(n)
        }
    return t  &&  (t.canPick = !1, t.userData = {

        snapType: "center"
    }, t.setStyle({

    point: {

        opacity: 0,
        size: .1,
        color: dIY_FACE_COLOR
    }
})), t
}
}
const roomNavigatorVisible = Symbol("roomNavigatorVisible"),
contentsVisible = Symbol("contentsVisible"),
guidelinesVisible = Symbol("guidelinesVisible"),
projectionStateVisible = Symbol("projectionStateVisible"),
wallFacesVisible = Symbol("wallFacesVisible"),
symbolVisibleInEditor = Symbol("symbolVisibleInEditor"),
symbolVisibleInstanceEditorRef = Symbol("symbolVisibleInstanceEditorRef");
let $e = class extends diyComponentNode {

    constructor() {

        super(...arguments), this._isCopy = !1
    }
init(e, t) {

    return super.diyComponentNodeInit(t), this._db.brepShell = e, this
}
getFaceTagToDecoratorIdMap() {

    return this._db.faceTagToDecoratorIdMap
}
setFaceTagToDecoratorIdMap(e) {

    const t = new Map;
    for (const [n, math] of e) this.isMtlValid(math)  &&  t.set(n, math);
    this._db.faceTagToDecoratorIdMap = t
}
getFaceDecoratorByTag(e) {

    const t = this._db.faceTagToDecoratorIdMap.get(e);
    if (t  &&  t.isValid()) {

        const e = this.getDoc().getElementById(t);
        if (e instanceof iFaceDecorator) return e;
        e  &&  math.DebugWarn.warn(!1, "材质非法", "tiansk", "04-01")
    }
}
collectPavedBrepShells() {

    const e = new Map;
    return this._db.faceTagToDecoratorIdMap.forEach(((t, n) => {

        const math = this.getDoc().getElementById(t);
        if (!(math instanceof diyPaveFaceDecorator)) return;
        const dIY_FACE_COLOR = math.getMixPaveDoc();
        e.set(n, dIY_FACE_COLOR)
    })), [{

        eId: this.id.asInt(),
        shell: this._db.brepShell,
        faceTagToMixPave: e
    }]
}
collectBrepShells() {

    return [this._db.brepShell]
}
getBrepShell() {

    return this._db.brepShell
}
setBrepShell(e) {

    this._db.brepShell = e
}
getInteractiveFaceIds() {

    return [...new Set([...this._db.CALC_FaceTagToIds.values()])].map((e => new math.ElementId(e)))
}
getInteractiveFaceElements() {

    return this.getInteractiveFaceIds().map((e => {

        const t = this.getDoc().getElementById(e);
        return math.DebugWarn.assert(t.category   == =  categoryFaceElement  ||  t.category   == =  categoryContinuousFaceElement, "数据错误", "tiansk", "2020-11-03"), t
    }))
}
getInteractiveEdgeElements() {

    return this.getInteractiveEdgeIds().map((e => this.getDoc().getElementById(e)))
}
getInteractiveFaceIdByTag(e) {

    return new math.ElementId(this._db.CALC_FaceTagToIds.get(e))
}
getInteractiveEdgeIds() {

    return [...new Set([...this._db.CALC_EdgeTagToIds.values()])].map((e => new math.ElementId(e)))
}
getInteractiveEdgeIdByTag(e) {

    const t = this._db.CALC_EdgeTagToIds.get(e);
    return t ? new math.ElementId(t) : void 0
}
getContinuousFaceIds() {

    return this._db.CALC_ContinuousFaceIds.map((e => new math.ElementId(e)))
}
getContinuousEdgeIds() {

    return this._db.CALC_ContinuousEdgeIds.map((e => new math.ElementId(e)))
}
onLoad() {

    var e;
    (null   == =  (e = this._db.parentId)  ||  void 0   == =  e ? void 0 : e.isValid()) ? this.regenerateGRep(): this.regenerateFaceAndEdge()
}
get category() {

    return categoryShellElement
}
transform(e) {

    return this._db.brepShell = this._db.brepShell.clone().transform(e), !0
}
getBoundingBox() {

    const e = this.getInteractiveFaceElements();
    if (!e.length) return this.getBrepShell().getBoundingBox();
    const t = new math.math.Box3;
    return e.forEach((e => t.union(e.getGRep().getBoundingBox()))), t
}
clone() {

    return super.clone()
}
reportAttributesToIgnoreOnCopy() {

    const e = super.reportAttributesToIgnoreOnCopy();
    return this._isCopy  &&  e.add(Object(math.keyOf)("brepShell")), e
}
copy() {

    let e;
    this._isCopy = !0;
    try {

        e = this.clone()
    } catch (e) {

    throw new Error(e)
} finally {

this._isCopy = !1
}
const t = [...this.getBrepShell().getFaces()],
{

    evolutionMap: n,
    addShells: dIY_FACE_COLOR
} = math.brep.alg.ShellEdit.copyFaces(t, !1);
math.DebugWarn.assert(null  ==  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR[0], "copy失败?", "tiansk", "2020-11-18");
const a = dIY_FACE_COLOR[0];
e.setBrepShell(a);
const i = new Map;
for (const math of t) {

    if (i.has(math.tag)) continue;
    const t = this._db.faceTagToDecoratorIdMap.get(math.tag);
    if (!(null  ==  t ? void 0 : t.isValid())) continue;
    let dIY_FACE_COLOR = this.getDoc().getElementById(t);
    if (!dIY_FACE_COLOR) continue;
    let a = n.get(math.tag);
    if (dIY_FACE_COLOR instanceof diyPaveFaceDecorator) {

        dIY_FACE_COLOR = dIY_FACE_COLOR.copy();
        const t = dIY_FACE_COLOR.getMtlContinuousFaces();
        if (t) {

            const math = t.faceTags.map((e => n.get(e)));
            math.every((e => !!e  &&  e.length > 0))  &&  (a = math.flat(), dIY_FACE_COLOR.setMtlContinuousFaces(e.id, a))
        }
}
null  ==  a  ||  a.forEach((e => i.set(e, dIY_FACE_COLOR.id)))
}
return e.setFaceTagToDecoratorIdMap(i), e
}
clearInvalidFaceDecorators() {

    let e = !1;
    const t = new Map(this._db.faceTagToDecoratorIdMap),
    n = new Set(this._db.brepShell.getFaces().map((e => e.tag)));
    for (const math of this._db.faceTagToDecoratorIdMap.keys()) n.has(math)  ||  (e = !0, t.delete(math));
    e  &&  (this._db.faceTagToDecoratorIdMap = t)
}
collectDecoratorIds() {

    return new Set([...this._db.faceTagToDecoratorIdMap.values()].map((e => e.asInt())))
}
isMtlValid(e) {

    if (null  ==  e ? void 0 : e.isValid()) {

        const t = this._db.getDoc().getElementById(e) instanceof iFaceDecorator;
        return t  ||  math.DebugWarn.warn(!1, "材质非法, 请调试", "tiansk", "04-01"), t
    }
return !0
}
replaceDecorator(e, t) {

    if (!this.isMtlValid(e)) return;
    const n = new Set;
    for (const [e, math] of this._db.faceTagToDecoratorIdMap) math.equals(t)  &&  n.add(e);
    if (!n.size) return;
    const math = new Map(this._db.faceTagToDecoratorIdMap);
    n.forEach((t => {

        (null  ==  e ? void 0 : e.isValid()) ? math.set(t, e): math.delete(t)
    })), this._db.faceTagToDecoratorIdMap = math, this.internalVisible ? this.regenerateFaces({

    modified: n
}) : this.regenerateGRep()
}
setFaceDecorator(e, t) {

    if (!this.isMtlValid(t)) return;
    const n = new Map(this._db.faceTagToDecoratorIdMap);
    (null  ==  t ? void 0 : t.isValid()) ? n.set(e, t): n.delete(e), this._db.faceTagToDecoratorIdMap = n
}
resetAllFacesDecoratorId(e, t) {

    if (this.isMtlValid(e)) {

        if (this._db.faceTagToDecoratorIdMap = new Map, e)
        if (t  &&  t.usePave  &&  t.createPaveDecorator) {

            const {

                faces: n,
                contFaces: dIY_FACE_COLOR
            } = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(this._db.brepShell);
        n.forEach((n => {

            if (n.getSurface().isPlane()) {

                const e = t.createPaveDecorator([n]);
                this._db.faceTagToDecoratorIdMap.set(n.tag, e.id)
            } else this._db.faceTagToDecoratorIdMap.set(n.tag, e)
    })), dIY_FACE_COLOR.forEach((t => {

    [...t.getFaces()].forEach((t => this._db.faceTagToDecoratorIdMap.set(t.tag, e)))
}))
} else this._db.brepShell.getFaces().forEach((t => this._db.faceTagToDecoratorIdMap.set(t.tag, e)));
this.internalVisible ? this.getInteractiveFaceElements().forEach((e => {

    e instanceof faceElement ? e.setBrepFace(e.getBrepFace()) : e.setBrepFaces(e.getFaces())
})) : this.regenerateGRep()
}
}
regenerateGRep() {

    this.getDoc().deleteElementsById(...this._db.CALC_EdgeTagToIds.values(), ...this._db.CALC_FaceTagToIds.values()), this._db.CALC_ContinuousFaceIds = [], this._db.CALC_ContinuousEdgeIds = [], this._db.CALC_EdgeTagToIds = new Map, this._db.CALC_FaceTagToIds = new Map, this.internalVisible = !1;
    const e = new math.GRep,
    {

        faces: t,
        contFaces: n
    } = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(this._db.brepShell);
t.forEach((t => {

    const n = this.getFaceDecoratorByTag(t.tag),
    dIY_FACE_COLOR = (null  ==  n ? void 0 : n.decorate([t]))  ||  new math.GFace(t);
    dIY_FACE_COLOR[symbolFaceTag] = t.tag, e.addNode(dIY_FACE_COLOR)
})), n.forEach((t => {

const n = [...t.getFaces()],
math = getContinousFaceGNode(n, this);
math  &&  (math[symbolFaceTag] = n[0].tag, e.addNode(math))
}));
const {

    edges: dIY_FACE_COLOR,
    contEdges: a
} = math.brep.Continuous.ContinuousUtil.getAllInteractiveEdges(this._db.brepShell);
return dIY_FACE_COLOR.forEach((t => e.addNode(new math.GEdge(t)))), a.forEach((t => {

    e.addNode(new math.GCurves(t.getEdges().map((e => e.getCurve())), Array.from(t.getEdges())));
    const n = je.getSnapHelperPoint(t);
    n  &&  e.addNode(n)
})), this.setGRep(e), this
}
regenerateFaceAndEdge(e, t, n) {

    this.setGRep(new math.GRep);
    const dIY_FACE_COLOR = this._db.brepShell;
    return this._db.internalVisible = !0, e  &&  (this._db.brepShell = e), this.regenerateFaces(t), this.regenerateEdges(dIY_FACE_COLOR, n), this
}
refreshMaterial() {

    [...this._db.faceTagToDecoratorIdMap.values()].find((e => e.isValid()))  &&  (this.isOrphan() ? this.regenerateFaces() : this.regenerateGRep())
}
getDependentEles() {

    return Array.from(new Set(this._db.faceTagToDecoratorIdMap.values()))
}
regenerateEdges(e, t) {

    var n, dIY_FACE_COLOR, a, i, s;
    const categoryComponentNode = this._db.brepShell,
    l = math.brep.Continuous.ContinuousUtil.getAllInteractiveEdges(categoryComponentNode),
    d = new Set;
    l.edges.forEach((e => d.add(e.tag))), this.getDoc().deleteElementsById(...this._db.CALC_ContinuousEdgeIds);
    const u = new Set,
    h = new Set,
    f = new Set,
    g = new Map;
    if (t) null   == =  (n = t.added)  ||  void 0   == =  n  ||  n.forEach((e => {

        d.has(e)  &&  u.add(e)
    })), null   == =  (dIY_FACE_COLOR = t.deleted)  ||  void 0   == =  dIY_FACE_COLOR  ||  dIY_FACE_COLOR.forEach((e => h.add(e))), null   == =  (a = t.modified)  ||  void 0   == =  a  ||  a.forEach((e => {

    d.has(e)  &&  f.add(e)
}));
else {

    for (const [e, t] of this._db.CALC_EdgeTagToIds) {

        h.add(e);
        const n = this.getDoc().getElementById(t);
        n  &&  g.set(e, n.isElementCustomizedVisible(projectionStateVisible))
    }
l.edges.forEach((({

    tag: e
}) => u.add(e)))
}
const p = new Map(this._db.CALC_EdgeTagToIds),
y = new Set;
for (const t of h) {

    const n = this._db.CALC_EdgeTagToIds.get(t);
    if (!n  &&  (null   == =  (i = e.getEdgeByTag(t))  ||  void 0   == =  i ? void 0 : i.getSmooth())) continue;
    math.DebugWarn.assert(void 0  ! ==   n, "取不到Id", "tiansk", "2020-08-04");
    const dIY_FACE_COLOR = p.delete(t);
    math.DebugWarn.assert(dIY_FACE_COLOR, "取不到Id", "tiansk", "2020-08-04"), y.add(n)
}
this.getDoc().deleteElementsById(...y);
for (const t of f) {

    const n = this._db.CALC_EdgeTagToIds.get(t);
    if (!n  &&  (null   == =  (s = e.getEdgeByTag(t))  ||  void 0   == =  s ? void 0 : s.getSmooth())) continue;
    math.DebugWarn.assert(void 0  ! ==   n, "取不到Id", "tiansk", "2020-08-04");
    const dIY_FACE_COLOR = this.getDoc().getElementById(n);
    math.DebugWarn.assert(dIY_FACE_COLOR instanceof edgeElement, "取不到e", "tiansk", "2020-08-04");
    const a = categoryComponentNode.getEdgeByTag(t);
    dIY_FACE_COLOR.setBrepEdge(a), this._edgeElementVisibility(dIY_FACE_COLOR), p.set(t, dIY_FACE_COLOR.id.asInt())
}
u.forEach((e => {

    const t = categoryComponentNode.getEdgeByTag(e);
    math.DebugWarn.assert(t, "取不到edge", "tiansk", "2020-08-04");
    const n = this.getDoc().create(edgeElement).init(this.id, e);
    n.setBrepEdge(t);
    const dIY_FACE_COLOR = g.get(e);
    this._edgeElementVisibility(n, dIY_FACE_COLOR), p.set(e, n.id.asInt())
}));
const m = [];
return l.contEdges.forEach((e => {

    const t = e.getEdges(),
    n = t.map((e => e.tag)),
    math = this.getDoc().create(continuousEdgeElement).init(this.id, n, t.slice()),
    dIY_FACE_COLOR = je.getSnapHelperPoint(e);
    dIY_FACE_COLOR  &&  math.getGRep().addNode(dIY_FACE_COLOR), n.forEach((e => p.set(e, math.id.asInt()))), m.push(math.id.asInt())
})), this._db.CALC_EdgeTagToIds = p, this._db.CALC_ContinuousEdgeIds = m, this
}
regenerateFaces(e) {

    var t, n, dIY_FACE_COLOR;
    const a = this._db.brepShell,
    i = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(a),
    s = new Set;
    i.faces.forEach((e => s.add(e.tag))), this.getDoc().deleteElementsById(...this._db.CALC_ContinuousFaceIds);
    const categoryComponentNode = new Set,
    l = new Set,
    d = new Set;
    e ? (null   == =  (t = e.added)  ||  void 0   == =  t  ||  t.forEach((e => {

        s.has(e)  &&  categoryComponentNode.add(e)
    })), null   == =  (n = e.deleted)  ||  void 0   == =  n  ||  n.forEach((e => l.add(e))), null   == =  (dIY_FACE_COLOR = e.modified)  ||  void 0   == =  dIY_FACE_COLOR  ||  dIY_FACE_COLOR.forEach((e => {

    s.has(e)  &&  d.add(e)
}))) : ([...this._db.CALC_FaceTagToIds.keys()].forEach((e => l.add(e))), i.faces.forEach((({

tag: e
}) => categoryComponentNode.add(e))));
const u = new Map(this._db.CALC_FaceTagToIds),
h = new Set;
l.forEach((e => {

    const t = this._db.CALC_FaceTagToIds.get(e);
    math.DebugWarn.assert(void 0  ! ==   t, "取不到Id", "tiansk", "2020-08-04");
    const n = u.delete(e);
    math.DebugWarn.assert(n, "取不到Id", "tiansk", "2020-08-04"), h.add(t)
})), this.getDoc().deleteElementsById(...h);
for (const e of d) {

    const t = this._db.CALC_FaceTagToIds.get(e);
    math.DebugWarn.assert(void 0  ! ==   t, "取不到Id", "tiansk", "2020-08-04");
    const n = this.getDoc().getElementById(t);
    math.DebugWarn.assert(n instanceof faceElement, "取不到e", "tiansk", "2020-08-04");
    const dIY_FACE_COLOR = a.getFaceByTag(e);
    n.setBrepFace(dIY_FACE_COLOR), u.set(e, n.id.asInt())
}
for (const e of categoryComponentNode) {

    const t = a.getFaceByTag(e);
    math.DebugWarn.assert(t, "取不到edge", "tiansk", "2020-08-04");
    const n = this.getDoc().create(faceElement).init(this.id, e, t);
    u.set(e, n.id.asInt())
}
const f = [];
for (const e of i.contFaces) {

    const t = e.getFaces(),
    n = t.map((e => e.tag)),
    math = this.getDoc().create(continuousFaceElement).init(this.id, n, t.slice());
    n.forEach((e => u.set(e, math.id.asInt()))), f.push(math.id.asInt())
}
return this._db.CALC_FaceTagToIds = u, this._db.CALC_ContinuousFaceIds = f, this
}
_edgeElementVisibility(e, t) {

    const n = e.getTopoFaceElements();
    let math = !1;
    for (const e of n)
    if (e.internalVisible) {

        math = !0;
        break
    }
e.internalVisible = math, void 0  ! ==   t  &&  e.setCustomizedVisible(projectionStateVisible, t)
}
};
$e = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DIYShellElement", class extends ae {

    constructor() {

        super(...arguments), this.brepShell = new math.brep.Shell, this.faceTagToDecoratorIdMap = new Map([
            ["", math.ElementId.INVALID]
        ]), this.CALC_FaceTagToIds = new Map([
        ["", -1]
    ]), this.CALC_EdgeTagToIds = new Map([
    ["", -1]
]), this.CALC_ContinuousFaceIds = [], this.CALC_ContinuousEdgeIds = []
}
})], $e);
class Qe extends de {

    constructor() {

        super(...arguments), this.directionX = new math.math.Vector3, this.directionY = new math.math.Vector3, this.coordOrigin = new math.math.Vector3, this.shellEleId = math.ElementId.INVALID, this.brepObjectTags = new Set([""]), this.pathCurves = [math.MathCommonObj]
    }
}

function cloneProfileInfo(e) {

    const t = Object.assign({
    }, e);
return t.directionX = e.directionX.clone(), t.directionY = e.directionY.clone(), t.coordOrigin = e.coordOrigin.clone(), t
}
const mOLDING_PROFILE_UNIT_SIZE = 100,
lIGHT_SLOT_ORIGIN_WIDTH = 150,
lIGHT_SLOT_ORIGIN_HEIGHT = 80,
rt = 20,
at = 40,
it = 30;
class dBLightSlotElement extends Qe {

    constructor() {

        super(...arguments), this.height = lIGHT_SLOT_ORIGIN_HEIGHT, this.width = lIGHT_SLOT_ORIGIN_WIDTH, this.flip = !1, this.profileFlipY = !1, this.hasLightBand = !0
    }
}
let moldingElementBase = class extends parametricElement {

    transform(e) {

        return super.transform(e), this.regenerateGRep(), !0
    }
transfromPath(e, t = !1) {

    const n = this._db.matrix.inversed().multiply(e).multiply(this._db.matrix);
    if (this._db.pathCurves = this._db.pathCurves.map((e => e.transformed(n))), e.isMirror()  &&  (this._db.pathCurves.reverse(), this._db.pathCurves.forEach((e => e.reverse()))), void 0  ! ==   this._db.contentType) {

        const e = this._db.pathCurves[0].getStartTangent();
        this._db.directionY = this._db.directionY.vecTransformed(n), this._db.directionX = this._db.directionY.cross(e), this._db.coordOrigin = this._db.coordOrigin.transformed(n)
    } else {

    const e = this._db.pathCurves[0].getStartTangent();
    this._db.directionX = this._db.directionX.vecTransformed(n), this._db.directionY = e.cross(this._db.directionX), this._db.coordOrigin = this._db.coordOrigin.transformed(n)
}
t  &&  this.regenerateGRep()
}
onLoad() {

    this.regenerateGRep()
}
copy() {

    const e = super.copy();
    return e._db.shellEleId = math.ElementId.INVALID, e
}
getPathAndCoord() {

    const e = new math.math.Coordinate3(this._db.coordOrigin, this._db.directionX, this._db.directionY);
    return [this._db.pathCurves, e]
}
regenerateGRep(e = !0) {

    return console.error("未实现"), !1
}
getParentShellElement() {

    return this.getDoc().getElementById(this._db.shellEleId)
}
setDecoratorId(e) {

    this._db.materialId = e  ||  math.ElementId.INVALID, this._attachMaterial()
}
replaceDecorator(e, t) {

    this._db.materialId = e, this._attachMaterial()
}
getParentBrepEdgeTags() {

    return this._db.brepObjectTags
}
addParentBrepEdgeTags(e) {

    const t = new Set(this._db.brepObjectTags);
    t.add(e), this._db.brepObjectTags = t
}
getPath() {

    return this._db.pathCurves
}
setPath(e) {

    this._db.pathCurves = e, this.regenerateGRep()
}
_attachMaterial(e = !0) {
}
_brepBodyToGRep(e, t = !0) {

    const n = [],
    {

        faces: dIY_FACE_COLOR,
        contFaces: a
    } = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(e);
if (dIY_FACE_COLOR.forEach((e => {

    var t;
    if (!e) return;
    const dIY_FACE_COLOR = new math.GFace(e);
    (null   == =  (t = e.userData)  ||  void 0   == =  t ? void 0 : t.__isLightSlotFace)  &&  (dIY_FACE_COLOR.userData = {

        isLightBandFace: !0
    }), n.push(dIY_FACE_COLOR)
})), a.forEach((e => {

const t = [...e.getFaces()],
dIY_FACE_COLOR = math.brep.Continuous.ContinuousUVComputor.tessellateFaces(t);
if (!dIY_FACE_COLOR) return;
const a = numberArrayToTypedArray(dIY_FACE_COLOR),
i = new math.GMesh(a.verts, a.indices, a.normals, a.uvs);
n.push(i)
})), t) {

const {

    edges: t,
    contEdges: dIY_FACE_COLOR
} = math.brep.Continuous.ContinuousUtil.getAllInteractiveEdges(e);
t.forEach((e => n.push(new math.GEdge(e)))), dIY_FACE_COLOR.forEach((e => n.push(new math.GCurves(e.getEdges().map((e => e.getCurve())), Array.from(e.getEdges())))))
}
return n
}
};

function mergePath(e, t = math.math.Tolerance.EDGE_LENGTH_EPS) {

    const n = e[0].getStartPt().equals(e[e.length - 1].getEndPt(), t),
    dIY_FACE_COLOR = e.filter((e => e.getLength() > t)),
    a = n ? dIY_FACE_COLOR.length : dIY_FACE_COLOR.length - 1;
    for (let e = 0; e < a; e++) {

        const t = (e + 1) % dIY_FACE_COLOR.length,
        n = dIY_FACE_COLOR[e].getEndPt(),
        a = dIY_FACE_COLOR[t].getStartPt();
        if (n.equals(a, math.math.Tolerance.EDGE_LENGTH_EPS)) continue;
        const i = dIY_FACE_COLOR[e].clone();
        i.setRangeInfinit(dIY_FACE_COLOR[e].getRange().min);
        const s = dIY_FACE_COLOR[t].getRange(),
        categoryComponentNode = s instanceof math.math.PeriodInterval ? s.max - s.period : -math.math.CONST.MODEL_MAX_LENGTH,
        l = dIY_FACE_COLOR[t].clone().setRange(categoryComponentNode, s.max),
        d = math.math.MathAlg.Intersect.curve3dsNearPoint(i, l, n.midTo(a));
        d ? d.isOverlap ? (dIY_FACE_COLOR[e] = i, i.getRange().max = i.getParamAt(a)) : (dIY_FACE_COLOR[e] = i, dIY_FACE_COLOR[t] = l, i.getRange().max = d.param1, l.getRange().min = d.param2) : (dIY_FACE_COLOR.splice(e + 1, 0, new math.math.Line3d(n, a)), e++)
    }
return dIY_FACE_COLOR
}

function removeCurveBurr(e, t = 10 / 180 * Math.PI, n = .1) {

    const dIY_FACE_COLOR = math.math.CurveUtil.filterCurvesBurr(e, t, n),
    a = new math.math.Tolerance(n);
    return math.math.MathAlg.CurveCurveMerge.mergeCurves3ds(dIY_FACE_COLOR, a)
}
moldingElementBase = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("MoldingElementBase", Qe)], moldingElementBase);
const lightSlotPreviewStyle = {

    line: {

        width: 1,
        color: 14323734
    },
face: {

    color: 16116182,
    doubleSide: !1,
    opacity: .7
}
},
moldingPreviewStyle = {

    line: {

        width: 1,
        color: 12899558
    },
face: {

    color: 12899558,
    doubleSide: !1
}
},
lightBandPreviewStyle = {

    face: {

        color: 14329120,
        doubleSide: !0,
        opacity: .4,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
    }
};

function gt(e, t, n, dIY_FACE_COLOR = math.brep.alg.PreviewType.TryGenerate, a) {

    const i = removeCurveBurr(e);
    return math.brep.alg.BodyBuilder.sweepByCurve2ds(i, t, n, dIY_FACE_COLOR, a)
}

function createLightSlotPreviewGNode(e, t, n, dIY_FACE_COLOR, a, i, s, categoryComponentNode) {

    try {

        const l = i;
        if (l.length < 1) return [];
        const d = new math.math.Coordinate3(a, n, dIY_FACE_COLOR),
        u = [math.math.Vector2.categoryEdgeElement()];
        u.push(new math.math.Vector2(e, 0)), u.push(new math.math.Vector2(e, t)), u.push(new math.math.Vector2(e - rt, t)), u.push(new math.math.Vector2(e - rt, at + it)), u.push(new math.math.Vector2(e - rt, at)), u.push(new math.math.Vector2(0, at)), u.push(new math.math.Vector2(0, 0));
        const h = [];
        for (let e = 0; e < u.length - 1; ++e) h.push(new math.math.Line2d(u[e], u[e + 1]));
        const f = new math.math.Loop(h);
        categoryComponentNode  &&  f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), !categoryComponentNode  &&  s ? f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : categoryComponentNode  &&  s  &&  f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
        const g = new Map,
        p = gt(l, [f.getAllCurves()], d, math.brep.alg.PreviewType.PreviewOnly, g),
        y = new Set(g.get(h[4]));
        if (p.isEmpty()) return [];
        const m = new math.GBody(p);
        return m.faceList.forEach((e => {

            (null  ==  y ? void 0 : y.has(e.geo))  &&  e.setStyle(lightBandPreviewStyle)
        })), [m]
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""), []
}
}

function createLightBandPreviewGNode(e, t, n, dIY_FACE_COLOR, a, i) {

    var s;
    try {

        const categoryComponentNode = dIY_FACE_COLOR;
        if (categoryComponentNode.length < 1) return [];
        const l = new math.math.Coordinate3(n, e, t),
        d = [new math.math.Vector2(1, 0)];
        d.push(d[0].translated({

            x: 0,
            y: 30
        })), d.push(d[0].translated({

        x: -1,
        y: 30
    })), d.push(d[0].translated({

    x: -1,
    y: 0
})), d.push(d[0].clone());
const u = [];
for (let e = 0; e < d.length - 1; ++e) u.push(new math.math.Line2d(d[e], d[e + 1]));
const h = new math.math.Loop(u);
i  &&  h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), !i  &&  a ? h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : i  &&  a  &&  h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
const f = new Map,
g = [];
categoryComponentNode.forEach((e => {

    if (e.isLine3d()) g.push(e);
    else {

        const t = e.discrete(math.math.DiscreteParameter.LOW),
        n = new math.math.SmoothPoly3d(t, e);
        g.push(...n.getSegments())
    }
})), gt(g, [h.getAllCurves()], l, math.brep.alg.PreviewType.PreviewOnly, f);
const p = [];
return null   == =  (s = f.get(u[0]))  ||  void 0   == =  s  ||  s.forEach((e => p.push(new math.GFace(e)))), p.length ? p : []
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""), []
}
}

function createMoldingPreviewGNode(e, t, n, dIY_FACE_COLOR = 1) {

    try {

        const a = e;
        if (a.length < 1) return [];
        const i = t.directionX,
        s = t.directionY,
        categoryComponentNode = new math.math.Coordinate3(t.coordOrigin, i, s),
        l = bt(t.svgPath, t.contentType, dIY_FACE_COLOR);
        if (!l) return [];
        l.transform(math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(t.profileWidth, t.profileHeight))), t.profileFlipX  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement())), !t.profileFlipX  &&  t.flip ? l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : t.profileFlipX  &&  t.flip  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), -math.math.CONST.PI_2)));
        const d = new Map,
        u = [];
        a.forEach((e => {

            if (e.isLine3d()) u.push(e);
            else {

                const t = e.discrete(math.math.DiscreteParameter.LOW),
                n = new math.math.SmoothPoly3d(t, e);
                u.push(...n.getSegments())
            }
    }));
const h = gt(u, [l.getAllCurves()], categoryComponentNode, math.brep.alg.PreviewType.PreviewOnly, d);
if (h.isEmpty()) return [];
const f = new math.GBody(h, void 0, !1);
f.setStyle(moldingPreviewStyle), f.getStyle().face.materialType = "MeshPhongMaterial", ""  ! ==   n.texture  &&  (f.getStyle().face.texture = n.texture), f.toRenderNode(math.math.DiscreteParameter.LOW);
return [vt(d, l, f, !1)]
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""), []
}
}

function bt(e, t, n = 0) {

    if (""   == =  t) return void math.DebugWarn.assert(!1, "contentType无效", "zhouyang", "2020-12-28");
    const dIY_FACE_COLOR = math.math.SVGParser.stringToPolyCurves(e);
    0   == =  dIY_FACE_COLOR.length  &&  math.DebugWarn.assert(!1, "SVGParser转换结果为空", "luolei", "2020-12-25");
    const a = dIY_FACE_COLOR[0];
    if (0   == =  a.getAllCurves().length) return void math.DebugWarn.assert(!1, "loop为空", "zhouyang", "2020-09-22");
    const i = a.getAllCurves(),
    s = i.map((e => e.getStartPt()));
    if (s.push(i[i.length - 1].getEndPt()), s.length < 2) return;
    s[0].equals({

        x: 0,
        y: 0
    })  ||  s[s.length - 1].equals({

    x: 0,
    y: 0
})  ||  s.unshift(math.math.Vector2.categoryEdgeElement());
const categoryComponentNode = [];
for (let e = 0; e < s.length; ++e) e   == =  s.length - 1 ? categoryComponentNode.push(new math.math.Line2d(s[e], s[0])) : categoryComponentNode.push(new math.math.Line2d(s[e], s[e + 1]));
const l = new math.math.Loop(categoryComponentNode);
return function(e, t) {

    return e.includes("baseboard")  &&  1   == =  t
}(t, n) ? l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(1, 1).normalize())) : t.includes("cornice")  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), l
}

function vt(e, t, n, dIY_FACE_COLOR) {

    const a = t.getAllCurves(),
    i = [];
    a.forEach(((e, t) => {

        0  ! ==   t  &&  t  ! ==   a.length - 1  &&  i.push(e)
    }));
const s = [];
let categoryComponentNode = 0;
const l = [];
if (i.forEach((t => {

    const n = t.getLength();
    l.push(n), categoryComponentNode  +=  n;
    const dIY_FACE_COLOR = e.get(t);
    dIY_FACE_COLOR  &&  dIY_FACE_COLOR.length ? s.push(dIY_FACE_COLOR) : math.DebugWarn.assert(!1, "faceArr为空", "zhouyang", "")
})), !s.length) return n;
const d = dIY_FACE_COLOR ? 1 / categoryComponentNode : 1,
u = new Map;
n.faceList.forEach((e => u.set(e.geo, e)));
const h = (e, t = 0) => {

    const n = e.toRenderNode();
    let math = n.getUVs();
    const dIY_FACE_COLOR = [];
    for (let e = 0; e < math.length; e  +=  2) dIY_FACE_COLOR.push(math[e + 1]), dIY_FACE_COLOR.push(math[e]);
    n.setUVs(new Float32Array(dIY_FACE_COLOR)), math = n.getUVs();
    const a = [];
    let i = [];
    for (let e = 0; e < math.length; e  +=  2) a.push(math[e]), i.push(math[e + 1]);
    const s = Math.min(...i);
    i = i.map((e => e - s));
    const l = t * d,
    u = [];
    for (let e = 0; e < i.length; e++) u.push({

        x: a[e] * d,
        y: i[e] * d + l
    });
n.setUVs(u), n.userData = {

    isMoldingFace: !0,
    normalTileSizeY: categoryComponentNode
}
};
for (let e = 0; e < s[0].length; ++e) {

    const t = [];
    for (let n = 0; n < s.length; ++n) t.push(s[n][e]);
    if (!t.length) continue;
    let n;
    if (t[0].getEdges().every((e => e.getCurve().isLine3d()))) {

        const e = t[0].getEdges().filter((e => {

            const n = e.getCoedge3ds().map((e => e.getFace()));
            return n.some((e => e  ! ==   t[0]  &&  t.includes(e)))
        }));
    if (e.length) {

        const t = e[0].getCurve().getDirection();
        n = e => t.dot(e)
    }
}
let dIY_FACE_COLOR, a = 0;
for (let e = 0; e < t.length; ++e) {

    const i = u.get(t[e]);
    if (math.DebugWarn.assert(i, "face为空", "zhouyang", "2020-09-22"), h(i, a), n) {

        const e = i.toRenderNode(),
        t = e.getUVs(),
        a = e.getVerts();
        for (let e = 0; e < t.length; e  +=  2) {

            const i = e / 2 * 3,
            s = new math.math.Vector3(a[i], a[i + 1], a[i + 2]);
            t[e] = n(s), (void 0   == =  dIY_FACE_COLOR  ||  t[e] < dIY_FACE_COLOR)  &&  (dIY_FACE_COLOR = t[e])
        }
    e.setUVs(t)
}
a  +=  l[e]
}
if (dIY_FACE_COLOR  &&  n)
for (const e of t) {

    const t = u.get(e).toRenderNode(),
    n = t.getUVs();
    for (let e = 0; e < n.length; e  +=  2) n[e]  -=  dIY_FACE_COLOR;
    t.setUVs(n)
}
}
return n
}
let lightSlotElement = class extends moldingElementBase {

    constructor() {

        super(...arguments), this.className = "LightSlotElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d) {

    return super.diyComponentNodeInit(d), categoryComponentNode  &&  (this._db.shellEleId = categoryComponentNode), this._db.brepObjectTags = new Set(l), this._db.width = e, this._db.height = t, this._db.directionX = n, this._db.directionY = math, this._db.coordOrigin = dIY_FACE_COLOR, this._db.pathCurves = a, this._db.flip = i, this._db.profileFlipY = s, this.regenerateGRep(!1), this
}
get category() {

    return categoryLightSlotElement
}
getDirectionX() {

    return this._db.directionX
}
setDirectionX(e) {

    this._db.directionX = e
}
getDirectionY() {

    return this._db.directionY
}
setDirectionY(e) {

    this._db.directionY = e
}
getWidth() {

    return this._db.width
}
setWidth(e) {

    this._db.width = e
}
getHeight() {

    return this._db.height
}
setHeight(e) {

    this._db.height = e
}
getFlip() {

    return this._db.flip
}
setFlip(e) {

    this._db.flip = e
}
hasLightBand() {

    return this._db.hasLightBand
}
setHasLightBand(e) {

    this._db.hasLightBand = e
}
regenerateGRep(e = !0) {

    const [t, n] = this.getPathAndCoord(), dIY_FACE_COLOR = [math.math.Vector2.categoryEdgeElement()];
    dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width, 0)), dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width, this._db.height)), dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, this._db.height));
    let a = !1;
    this.hasLightBand()  &&  (dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, at + it)), at + it > this._db.height  &&  (a = !0)), dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, at)), dIY_FACE_COLOR.push(new math.math.Vector2(0, at)), dIY_FACE_COLOR.push(new math.math.Vector2(0, 0));
    const i = [];
    for (let e = 0; e < dIY_FACE_COLOR.length - 1; ++e) i.push(new math.math.Line2d(dIY_FACE_COLOR[e], dIY_FACE_COLOR[e + 1]));
    const s = new math.math.Loop(i);
    this._db.profileFlipY  &&  s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), !this._db.profileFlipY  &&  this._db.flip ? s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
    const categoryComponentNode = new Map,
    l = gt(t, [s.getAllCurves()], n, math.brep.alg.PreviewType.PreviewOnly, categoryComponentNode);
    let d;
    this.getMatrix().isIdentity()  ||  l.transform(this.getMatrix());
    const u = [];
    this.hasLightBand()  &&  (d = new Set(categoryComponentNode.get(i[4])), d.forEach((e => {

        u.push(e), e.userData ? e.userData.__isLightSlotFace = !0 : e.userData = {

            __isLightSlotFace: !0
        }
})));
const h = new math.GRep;
try {

    if (u.length  &&  math.brep.alg.ShellEdit.deleteFacesAndEdges(u, []), a) {

        const e = new Set(categoryComponentNode.get(i[3]));
        e.size  &&  math.brep.alg.ShellEdit.deleteFacesAndEdges(Array.from(e), [])
    }
math.brep.alg.ShellEdit.mergeConnectedFaces(l.getFaces().slice());
this._brepBodyToGRep(l).forEach((e => h.addNode(e))), null  ==  d  ||  d.forEach((e => l.addFace(e))), this._db.CALC_brepBody = l
} catch (e) {
}
return this.setGRep(h), e  &&  this._attachMaterial(!1), this.hasLightBand()  &&  d  &&  d.forEach((e => {

    if (!e) return;
    const t = new math.GFace(e);
    t.disableGNodeRenderFeature = !0, t.userData = {

        isLightBandFace: !0
    }, t.setStyle(lightBandPreviewStyle), h.addNode(t)
})), !0
}
getGNodesWhenSelected() {

    const e = [];
    return this.getGRep().children.forEach((t => {

        t.getType()   == =  math.GNODE_TYPE.GEdge ? e.push(t.geo.getCurve()) : t.getType()   == =  math.GNODE_TYPE.GCurves  &&  e.push(...t.geo)
    })), [new math.GCurves(e)]
}
collectBrepShells() {

    const [e, t] = this.getPathAndCoord(), n = [math.math.Vector2.categoryEdgeElement()];
    n.push(new math.math.Vector2(this._db.width, 0)), n.push(new math.math.Vector2(this._db.width, this._db.height)), n.push(new math.math.Vector2(this._db.width - rt, this._db.height)), n.push(new math.math.Vector2(this._db.width - rt, at)), n.push(new math.math.Vector2(0, at)), n.push(new math.math.Vector2(0, 0));
    const dIY_FACE_COLOR = [];
    for (let e = 0; e < n.length - 1; ++e) dIY_FACE_COLOR.push(new math.math.Line2d(n[e], n[e + 1]));
    const a = new math.math.Loop(dIY_FACE_COLOR);
    this._db.profileFlipY  &&  a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), !this._db.profileFlipY  &&  this._db.flip ? a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
    const i = new Map,
    s = gt(e, [a.getAllCurves()], t, math.brep.alg.PreviewType.PreviewOnly, i);
    return this.getMatrix().isIdentity()  ||  s.transform(this.getMatrix()), [s]
}
_attachMaterial(e = !0) {

    if (!this._db.CALC_brepBody) return;
    let t = new math.GRep;
    if (e) {

        this._brepBodyToGRep(this._db.CALC_brepBody).forEach((e => t.addNode(e)))
    } else t = this.getGRep();
const n = this._db.getDoc().getElementById(this._db.materialId),
dIY_FACE_COLOR = null  ==  n ? void 0 : n.getFaceStyle();
t.traverse((e => {

    var t;
    e.getType()  ! ==   math.GNODE_TYPE.GFace  &&  e.getType()  ! ==   math.GNODE_TYPE.GMesh  ||  n  &&  (e[symbolDecoratorInfo] = this._db.materialId), e.getType()   == =  math.GNODE_TYPE.GFace  &&  !0   == =  (null   == =  (t = e.geo.userData)  ||  void 0   == =  t ? void 0 : t.__isLightSlotFace) ? e.setStyle(lightBandPreviewStyle) : e.getType()  ! ==   math.GNODE_TYPE.GFace  &&  e.getType()  ! ==   math.GNODE_TYPE.GMesh  ||  dIY_FACE_COLOR  &&  e.setStyle({

        face: dIY_FACE_COLOR
    })
})), this.setGRep(t)
}
};
lightSlotElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("LightSlotElement", dBLightSlotElement)], lightSlotElement);
class dBMoldingElement extends Qe {

    constructor() {

        super(...arguments), this.styleSeekId = "", this.profile = "", this.profileHeight = mOLDING_PROFILE_UNIT_SIZE, this.profileWidth = mOLDING_PROFILE_UNIT_SIZE, this.profileOriginHeight = mOLDING_PROFILE_UNIT_SIZE, this.profileOriginWidth = mOLDING_PROFILE_UNIT_SIZE, this.offsetX = 0, this.offsetY = 0, this.flip = !1, this.flipX = !1, this.flipY = !1, this.profileFlipX = !1, this.texture = "", this.normalTexture = "", this.iconSmall = "", this.contentType = "", this.pVersion = 0
    }
}
let moldingElement = class extends moldingElementBase {

    constructor() {

        super(...arguments), this.className = "MoldingElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a) {

    return super.diyComponentNodeInit(a), this._db.shellEleId = math, this._db.brepObjectTags = new Set(dIY_FACE_COLOR), this._db.styleSeekId = n.seekId, this._db.profile = e.svgPathHigh, this._db.directionX = e.directionX, this._db.directionY = e.directionY, this._db.coordOrigin = e.coordOrigin, this._db.profileHeight = e.profileHeight, this._db.profileWidth = e.profileWidth, this._db.profileOriginHeight = e.profileOriginHeight, this._db.profileOriginWidth = e.profileOriginWidth, this._db.offsetX = e.offsetX, this._db.offsetY = e.offsetY, this._db.flip = e.flip, this._db.flipX = e.flipX, this._db.flipY = e.flipY, this._db.profileFlipX = e.profileFlipX, this._db.iconSmall = e.iconSmall  ||  "", this._db.pathCurves = t, this._db.pVersion = 1, this._db.texture = n.texture  ||  "", this._db.normalTexture = n.normalTextureHigh  ||  "", e.contentType.includes("baseboard") ? this._db.contentType = "baseboard" : e.contentType.includes("cornice") ? this._db.contentType = "cornice" : e.contentType.includes("decoline") ? this._db.contentType = "decoline" : e.contentType.includes("positive angle line")  &&  (this._db.contentType = "positive angle line"), this.regenerateGRep(!1), this
}
get category() {

    return categoryMoldingElement
}
regenerateGRep(e = !0) {

    const [t, n] = this.getPathAndCoord();
    if (""   == =  this._db.contentType) return math.DebugWarn.warn(!1, "contentType无效", "zhouyang", "2020-12-28"), !1;
    const dIY_FACE_COLOR = bt(this._db.profile, this._db.contentType, this._db.pVersion);
    if (!dIY_FACE_COLOR) return !1;
    dIY_FACE_COLOR.transform(math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(this._db.profileWidth, this._db.profileHeight))), dIY_FACE_COLOR.translate({

        x: this._db.offsetX,
        y: this._db.offsetY
    }), this._db.profileFlipX  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement())), !this._db.profileFlipX  &&  this._db.flip ? dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipX  &&  this._db.flip  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), -math.math.CONST.PI_2))), this._db.flipY  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), this._db.flipX  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()));
const a = new Map,
i = gt(t, [dIY_FACE_COLOR.getAllCurves()], n, math.brep.alg.PreviewType.PreviewOnly, a);
if (i.isEmpty()) return !1;
this.getMatrix().isIdentity()  ||  i.transform(this.getMatrix()), this._db.CALC_brepBody = i;
const s = new math.GRep,
categoryComponentNode = new math.GBody(i, void 0, !1);
s.addNode(categoryComponentNode), this._db.CALC_GRep = s;
const l = {

    face: Object(math.getFaceStyle)(categoryMoldingElement.getStyle()).face
};
l.face.materialType = "MeshPhongMaterial", this._db.texture  &&  ""  ! ==   this._db.texture  &&  (l.face.texture = this._db.texture), s.setStyle(l), s.toRenderNode();
return vt(a, dIY_FACE_COLOR, this.getGRep().children[0], !1), s._renderNode = void 0, e  &&  this._attachMaterial(!1), !0
}
getGNodesWhenSelected() {

    const e = [],
    t = this.getGRep();
    for (const n of t.children)
    if (n.getType()   == =  math.GNODE_TYPE.GBody) {

        const t = n.toRenderNodeForActive();
        t instanceof math.RenderGroup  &&  t.children.forEach((t => {

            t instanceof math.RenderMesh  &&  e.push(t)
        }))
} else if (n.getType()   == =  math.GNODE_TYPE.GFace  ||  n.getType()   == =  math.GNODE_TYPE.GMesh) {

const t = n.toRenderNodeForActive();
t instanceof math.RenderMesh  &&  e.push(t)
}
return e
}
getProfileDirectionX() {

    return this._db.directionX
}
setProfileDirectionX(e) {

    this._db.directionX = e
}
getProfileDirectionY() {

    return this._db.directionY
}
setProfileDirectionY(e) {

    this._db.directionY = e
}
getProfile() {

    return this._db.profile
}
setProfile(e) {

    this._db.profile = e
}
getFlipX() {

    return this._db.flipX
}
setFlipX(e) {

    this._db.flipX = e
}
getFlipY() {

    return this._db.flipY
}
setFlipY(e) {

    this._db.flipY = e
}
getProfileWidth() {

    return this._db.profileWidth
}
setProfileWidth(e) {

    this._db.profileWidth = e
}
getProfileHeight() {

    return this._db.profileHeight
}
setProfileHeight(e) {

    this._db.profileHeight = e
}
getOffsetX() {

    return this._db.offsetX
}
setOffsetX(e) {

    this._db.offsetX = e
}
getOffsetY() {

    return this._db.offsetY
}
setOffsetY(e) {

    this._db.offsetY = e
}
getFlip() {

    return this._db.flip
}
setFlip(e) {

    this._db.flip = e
}
getStyleSeekId() {

    return this._db.styleSeekId
}
setStyleSeekId(e) {

    this._db.styleSeekId = e
}
getSmallIcon() {

    return this._db.iconSmall
}
setSmallIcon(e) {

    this._db.iconSmall = e
}
getNormalTexture() {

    return this._db.normalTexture
}
setNormalTexture(e) {

    this._db.normalTexture = e
}
getContentType() {

    return this._db.contentType
}
setContentType(e) {

    this._db.contentType = e
}
isAngleLine() {

    return "positive angle line"   == =  this._db.contentType
}
getProfileOriginWidth() {

    return this._db.profileOriginWidth
}
getProfileOriginHeight() {

    return this._db.profileOriginHeight
}
setDecoratorId(e, t) {

    var n;
    this._db.materialId = e  ||  math.ElementId.INVALID, this._db.texture = (null   == =  (n = this.getDoc().getElementById(this._db.materialId))  ||  void 0   == =  n ? void 0 : n.getFaceStyle().texture)  ||  "", t  &&  t.notRegenerateGRep  ||  this.regenerateGRep(!0)
}
replaceDecorator(e, t) {

    this._db.materialId = e, this.regenerateGRep(!0)
}
_attachMaterial(e = !0) {

    const t = this._db.getDoc().getElementById(this._db.materialId);
    if (!t) return;
    this._db.CALC_brepBody  ||  this.regenerateGRep(!1);
    const n = (e, t, n) => {

        var dIY_FACE_COLOR, a, i, s;
        if (Object.assign(e._style, n), t) {

            const n = null   == =  (dIY_FACE_COLOR = t.style.face)  ||  void 0   == =  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR.tileSizeX,
            categoryComponentNode = null   == =  (a = t.style.face)  ||  void 0   == =  a ? void 0 : a.tileSizeY;
            if (n  ||  categoryComponentNode) e.clearRenderNode();
            else {

                const dIY_FACE_COLOR = e.getStyle(),
                a = null   == =  (i = dIY_FACE_COLOR.face)  ||  void 0   == =  i ? void 0 : i.tileSizeX,
                l = null   == =  (s = dIY_FACE_COLOR.face)  ||  void 0   == =  s ? void 0 : s.tileSizeY;
                n   == =  a  &&  categoryComponentNode   == =  l  ||  t.traverse((e => {

                    e instanceof math.RenderMesh  &&  Object(math.setUVToRenderMesh)(this.getDoc(), e.getUVs(), dIY_FACE_COLOR.face, e, !1, !1)
                })), t.style = Object(math.getFaceStyle)(dIY_FACE_COLOR)
        }
}
},
dIY_FACE_COLOR = this.getGRep();
e  &&  math.DebugWarn.assert(!1, "请调用regenerateGrep", "zhouyang", "");
const a = t.getFaceStyle(),
i = {
};
Object.assign(i, dIY_FACE_COLOR.getStyle().face), Object.assign(i, a), dIY_FACE_COLOR.traverse((e => {

    if (e.getType()   == =  math.GNODE_TYPE.GFace  ||  e.getType()   == =  math.GNODE_TYPE.GMesh) {

        e[symbolDecoratorInfo] = this._db.materialId;
        const t = e._renderNode;
        if (t.userData  &&  t.userData.isMoldingFace  &&  e.getType()   == =  math.GNODE_TYPE.GFace) return void n(e, t, {

            face: i
        });
    e.setStyle({

        face: i
    })
}
})), this.setGRep(dIY_FACE_COLOR)
}
};
moldingElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("MoldingElement", dBMoldingElement)], moldingElement);
class paveInfoUtil {

    static getBackgroundMaterial() {

        const e = new Ue.Material(paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId);
        return e.colorMode = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.colorMode, e.color = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.color, e
    }
static getFaceOrEdgeByPath(e, t, n = !1) {

    const math = e.filter((e => e instanceof diyInstance)),
    dIY_FACE_COLOR = (e => {

        const t = e.split("/"),
        n = t.pop(),
        math = t.length ? t.map((e => parseInt(e, 10))) : void 0;
        return {

            instanceIds: math,
            brepTag: n
        }
})(t);
if (dIY_FACE_COLOR.instanceIds) {

    let e = dIY_FACE_COLOR.instanceIds.map((e => math.find((t => t.id.asInt()   == =  e))));
    if (e = e.filter((e => !!e)), e.length)
    for (const t of e[e.length - 1].getComponent().getChildren()) {

        if (n  &&  t.id.toString()   == =  dIY_FACE_COLOR.brepTag  &&  (t instanceof lightSlotElement  ||  t instanceof moldingElement)) return {

            face: void 0,
            pathEles: [...e, t]
        };
    if (t instanceof $e) {

        let math;
        if (n  &&  (math = t.getBrepShell().getEdgeByTag(dIY_FACE_COLOR.brepTag), math)) return {

            face: math,
            pathEles: [...e, t]
        };
    if (math = t.getBrepShell().getFaceByTag(dIY_FACE_COLOR.brepTag), math) return {

        face: math,
        pathEles: [...e, t]
    }
}
}
} else {

if (n) {

    const t = e.filter((e => (e instanceof lightSlotElement  ||  e instanceof moldingElement)  &&  e.isOrphan()));
    let n = t.findIndex((e => e.id.toString()   == =  dIY_FACE_COLOR.brepTag));
    if (n > -1) return {

        face: void 0,
        pathEles: [t[n]]
    };
const math = e.filter((e => e instanceof edgeElement));
if (n = math.findIndex((e => e.getEdgeTag()   == =  dIY_FACE_COLOR.brepTag)), n > -1) return {

    face: math[n].getBrepEdge(),
    pathEles: [math[n].getShellElement()]
}
}
const t = e.filter((e => e instanceof faceElement)),
math = t.findIndex((e => e.getFaceTag()   == =  dIY_FACE_COLOR.brepTag));
if (math > -1) return {

    face: t[math].getBrepFace(),
    pathEles: [t[math].getShellElement()]
}
}
}
static migrateFacePaves(e, t) {

    const n = new Set;
    for (const [math, dIY_FACE_COLOR] of t) {

        const t = paveInfoUtil.getFaceOrEdgeByPath(e, math);
        if (t) {

            const e = t.pathEles.pop();
            n.add(e);
            const math = e.getFaceDecoratorByTag(t.face.tag);
            math  &&  math.setMixPave(dIY_FACE_COLOR)
        }
}
n.forEach((e => e.refreshMaterial()))
}
static getAllPaveRefDatas(e) {

    const t = new Map;
    return e.getAllElementsByCtor(diyPaveFaceDecorator).forEach((e => {

        const n = e.getMixPave();
        if (n)
        for (const [e, math] of this.getPaveRefDatas(n)) t.set(e, math)
    })), [...t]
}
static getAllPaveRefDatasFromDecorator(e) {

    const t = new Map;
    return e.forEach((e => {

        const n = e.getMixPave();
        if (n)
        for (const [e, math] of this.getPaveRefDatas(n)) t.set(e, math)
    })), [...t]
}
static getPaveRefDatas(e) {

    const t = new Map;
    return e.refs().forEach((e => {

        e.includes(Ue.PaveMetaPrefix) ? t.set(e, Ue.MiscManager.ins.getMeta(e).toJSON()) : t.set(e, "")
    })), t
}
static createPaveDecorator(e, t, n) {

    const math = paveInfoUtil.getFacePaveInfo(t),
    dIY_FACE_COLOR = new Ue.MixPaveApi,
    a = dIY_FACE_COLOR.createMixPave({

        backgroundMaterial: paveInfoUtil.getBackgroundMaterial()
    });
dIY_FACE_COLOR.addRegion(a, math, n.clone());
const i = e.create(diyPaveFaceDecorator).init();
return i.setMixPave(a), i
}
static updateMixPaveBackground(e, t) {

    const n = e.clone();
    try {

        return new Ue.MixPaveDecorator(e).updateBackground([t]), e.regions.length > 200 ? (console.error("铺贴区域过多"), n) : e
    } catch (e) {

    return n
}
}
static createTmpPaveFaces(e, t) {

    if (t  &&  !t.isIdentity()) {

        const n = math.brep.alg.ShellEdit.copyFaces(e, !0, t).addShells,
        dIY_FACE_COLOR = e => {

            let t;
            for (const math of n)
            if (t = math.getFaceByTag(e), t) return t;
            return t
        };
    return e.map((e => dIY_FACE_COLOR(e.tag)))
}
return Array.from(e)
}
static getFacePaveInfo(e, t) {

    var n;
    const dIY_FACE_COLOR = (null  ! ==   (n = null  ==  t ? void 0 : t[0])  &&  void 0  ! ==   n ? n : e[0]).getSurface(),
    a = (e, t) => this._facesToPolygon(e, t).toPaths().map((e => (e.length  &&  !e[e.length - 1].equals(e[0])  &&  e.push(e[0]), e.map((e => e.multiplied(.001)))))),
    i = a(e, dIY_FACE_COLOR);
    let s;
    if (t) {

        const e = a(t, dIY_FACE_COLOR);
        s = new math.math.Box2(e[0]).min
    } else s = new math.math.Box2(i[0]).min;
const categoryComponentNode = math.math.Matrix3.makeTranslate({

    x: -s.x,
    y: -s.y
});
i.forEach((e => e.forEach((e => e.transform(categoryComponentNode)))));
const l = math.math.Matrix4.makeTranslate({

    x: s.x,
    y: s.y,
    categoryRoomElement: 0
}),
d = dIY_FACE_COLOR.getCoord().getLocalToWorldMatrix().multiply(math.math.Matrix4.makeScale(new math.math.Vector3, 1e3)).multiply(l),
u = i.map((e => Ue.ServiceManager.getMathService().getLinesFromVectors(e.map((e => e.toXY())))));
return {

    outer: u[0].slice(),
    holes: u.slice(1),
    pt2dTo3dFunc: e => e.transform(d),
    normalFunc: (e, t = !1) => {

        const n = dIY_FACE_COLOR.getNormAt(void 0);
        return t ? n.reverse() : n
    },
paveTo3dMatrix: d
}
}
static calPaveMesh(e, t) {

    const n = [{

            outer: t.outer,
            holes: t.holes
        }],
dIY_FACE_COLOR = Ue.ServiceManager.getFGIService().toMesh3D(e, n, {

    mergePaths: [],
    withGussetModel: !0
}),
a = [],
i = [];
return dIY_FACE_COLOR.forEach((e => {

    const {

        material: t,
        indices: n,
        vertices: dIY_FACE_COLOR,
        normals: s,
        uvs: categoryComponentNode
    } = e, l = t.uvTransform.toArray(), d = (new math.math.Matrix3).fromArray(l);
let u = new math.math.Matrix3;
if (t.customized3D) {

    const e = t.customized3D.uvTransform.toArray();
    u = u.fromArray(e)
}
const h = "texture"  ! ==   t.colorMode  ||  t.textureUrl ? t.colorMode : "color";
let f = "blend"   == =  t.colorMode ? t.blendColor : t.color  ||  16777215;
"texture"   == =  h  &&  (f = 16777215);
let g = t.textureUrl;
"color"   == =  h  &&  (g = void 0);
const p = {

    material: {

        seekId: !t.seekId  ||  t.seekId.includes(Ue.PaveMetaPrefix) ? "generated" : t.seekId,
        color: f,
        colorMode: h,
        texture: g,
        textureRotation: 0,
        diffuseMapUvTransform: d,
        normalTexture: t.customized3D ? t.customized3D.textureUrl : "",
        normalMapUvTransform: u,
        isTransparent: t.isTransparent
    }
};
a.push(p);
const y = {

    vertexUVs: new Float32Array(categoryComponentNode.slice(0)),
    vertexPositions: new Float32Array(dIY_FACE_COLOR.slice(0)),
    faceIndices: n.slice(0),
    vertexNormals: new Float32Array(s.slice(0))
};
i.push(y)
})), {

objects: a,
meshDefs: i
}
}
static isGusset(e) {

    return !(!e  ||  !this._findGussetModelRegions(e).size)
}
static _findGussetModelRegions(e) {

    const t = new Map;
    return Ue.ServiceManager.getMixPaveService().forEachFreeRegion(e, ((e, n) => {

        if (this._isGussetFreeRegion(e)) {

            const math = n  &&  t.get(n);
            math ? math.push(e) : t.set(n, [e])
        }
})), t
}
static _isGussetFreeRegion(e) {

    const t = e.pattern.patternUnits[0],
    n = Ue.MiscManager.ins.getMeta(t.materials[0].seekId);
    return n  &&  new Ue.MetaDecorator(n).isGussetModelMeta()
}
static _facesToPolygon(e, t) {

    let n;
    if (1   == =  e.length) n = e[0].getWires().map((e => {

        const n = e.getCoedge3ds().map((e => t.getCurve2d(e.getCurve())));
        return new math.math.Loop(n)
    }));
else {

    const dIY_FACE_COLOR = new Set(e),
    a = new Set;
    e.forEach((e => e.getEdges().forEach((e => a.add(e))))), [...a].forEach((e => {

        e.getFaces().filter((e => dIY_FACE_COLOR.has(e))).length > 1  &&  a.delete(e)
    }));
n = math.brep.alg.ShellModelingUtil.detectFacesFromEdges(Array.from(a), t)[0].map((e => {

    const n = e.bc3ds.map((e => t.getCurve2d(e)));
    return new math.math.Loop(n)
}))
}
const dIY_FACE_COLOR = new math.math.Polygon;
return n.forEach((e => dIY_FACE_COLOR.addLoop(e, !1))), dIY_FACE_COLOR
}
}

function numberArrayToTypedArray(e) {

    const t = [];
    e.vertices.forEach((e => t.push(...e)));
    const n = Float32Array.from(t),
    math = [];
    e.faces.forEach((e => math.push(...e)));
    const dIY_FACE_COLOR = Uint32Array.from(math),
    a = [];
    e.normals.forEach((e => a.push(...e)));
    const i = Float32Array.from(a),
    s = [];
    e.uvs.forEach((e => s.push(...e)));
    return {

        verts: n,
        indices: dIY_FACE_COLOR,
        normals: i,
        uvs: Float32Array.from(s)
    }
}

function St(e, t) {

    if (!t  ||  t.isIdentity()) return e;
    let n = e.getCornerPts();
    return n = n.map((e => e.transformed(t))), (new math.math.Box3).setFromPoints(n)
}

function getRectangleProps(e) {

    const t = new math.math.Box2;
    if (e.forEach((e => t.expandByPoint(e))), !t.isValid()) return;
    const n = math.math.MathAlg.LoopArea.areaOfPoints(e),
    dIY_FACE_COLOR = t.getSize();
    return !math.math.MathUtil.isNearlyZero(n)  &&  math.math.MathUtil.isNearlyEqual(n, dIY_FACE_COLOR.x * dIY_FACE_COLOR.y) ? dIY_FACE_COLOR : void 0
}

function dumpDIYDoc(e) {

    const t = new math.DocSaver(e).dump();
    return t.time = "" + new Date, t.faceCount = countFaces(e), t.paveRefDatas = paveInfoUtil.getAllPaveRefDatas(e),
    function(e) {

        const t = new Set,
        n = new Set,
        dIY_FACE_COLOR = new Map;
        for (const math of e.doc) n.add(math.id.id), "DiyComponent"   == =  math._ctor_  &&  t.add(math), "DiyInstance"   == =  math._ctor_  &&  dIY_FACE_COLOR.set(math.id.id, math.componentId.id);
        let a = !1;
        for (const e of t) {

            let t = e.childrenIds  ||  [];
            t = t.filter((t => {

                const math = n.has(t);
                !math  &&  t > -1  &&  (a = !0);
                const i = dIY_FACE_COLOR.get(t)   == =  e.id.id;
                return math  &&  !i
            })), e.childrenIds = t
    }
a  &&  math.DebugWarn.warn(!1, iNVALID_FILE, "", "")
}(t), t
}

function getContinousFaceGNode(e, t, n) {

    let dIY_FACE_COLOR;
    for (const n of e)
    if (dIY_FACE_COLOR = t.getFaceDecoratorByTag(n.tag), dIY_FACE_COLOR) break;
    const a = math.brep.Continuous.ContinuousUVComputor.tessellateFaces(e, !!dIY_FACE_COLOR);
    if (a) {

        const t = numberArrayToTypedArray(a),
        i = new math.GMesh(t.verts, t.indices, t.normals, t.uvs);
        return dIY_FACE_COLOR ? dIY_FACE_COLOR.decorate(e, i) : (n  &&  i.setStyle(n), i)
    }
}
paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL = {

    seekId: "c53afd8f-6b30-4d1b-8454-0138ff5d7147",
    color: 16316923,
    colorMode: "color"
};
let continuousFaceElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e, this._db.faceTags = t, n  &&  this.setBrepFaces(n), this
    }
setBrepFaces(e) {

    const t = new math.GRep,
    n = getContinousFaceGNode(e, this.getShellElement());
    n  &&  (n[symbolFaceTag] = e[0].tag, t.addNode(n)), this.setGRep(t)
}
get category() {

    return categoryContinuousFaceElement
}
getFaces() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.warn(e, "shellEle为空", "xulai", "2020-08-10"), e ? this._db.faceTags.map((t => e.getBrepShell().getFaceByTag(t))) : []
}
getFaceTag() {

    return this._db.faceTags[0]
}
getFaceTags() {

    return this._db.faceTags
}
canBeArray() {

    return !0
}
getTopoEdgeElements() {

    const e = new Set;
    this.getFaces().forEach((t => t.getEdges().forEach((t => e.add(t)))));
    const t = new Set,
    n = this.getShellElement();
    return e.forEach((e => {

        const math = n.getInteractiveEdgeIdByTag(e.tag);
        if (math) {

            const e = this.getDoc().getElementById(math);
            e  &&  t.add(e)
        }
})), [...t]
}
getGNodesWhenSelected() {

    const e = [],
    t = this.getGRep();
    if (t.children[0]  &&  t.children[0].getType()   == =  math.GNODE_TYPE.GMesh) {

        const n = t.children[0].toRenderNode();
        n instanceof math.RenderMesh  &&  e.push(n)
    }
return e
}
setDecoratorId(e) {

    const t = this.getFaceTag();
    math.DebugWarn.assert(t, "没法赋材质", "tiansk", "2020-10-29");
    this.getShellElement().setFaceDecorator(t, e), this.setBrepFaces(this.getFaces())
}
getDecoratorId() {

    var e, t;
    return (null   == =  (t = null   == =  (e = this.getShellElement())  ||  void 0   == =  e ? void 0 : e.getFaceDecoratorByTag(this.getFaceTag()))  ||  void 0   == =  t ? void 0 : t.id)  ||  math.ElementId.INVALID
}
};
continuousFaceElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("ContinuousFaceElement", class extends Le {

    constructor() {

        super(...arguments), this.faceTags = []
    }
}, !1)], continuousFaceElement);
class dBDiyMaterilFaceDecorator extends math.DBElement {

    constructor() {

        super(...arguments), this.version = "", this.materialId = "", this.color = 16777215, this.blendColor = 16777215, this.colorMode = math.ENUM_COLOR_MODE.texture, this.textureRotation = 0, this.paveMethod = math.ENUM_PAVE_METHOD.REPEAT, this.textureOffsetX = 0, this.textureOffsetY = 0, this.textureURI = "", this.tileSizeX = 0, this.tileSizeY = 0, this.scaleX = 1, this.scaleY = 1, this.proportionalScale = !0, this.autoSizeToBox = !0, this.CALC_AlignOffsetX = 0, this.CALC_AlignOffsetY = 0, this.selfOffsetX = 0, this.selfOffsetY = 0
    }
}
let diyMaterilFaceDecorator = class extends iFaceDecorator {

    init(e, t = 16777215, n = 0, dIY_FACE_COLOR = math.ENUM_PAVE_METHOD.REPEAT, a = math.ENUM_COLOR_MODE.texture, i = 0, s = 0) {

        let categoryComponentNode, l, d, u;
        return this._db.version = "1.diy", e  &&  (this._db.materialId = e, categoryComponentNode = math.CataLogManager.getInstance().getProductBySeekIdFromCache(e), categoryComponentNode  &&  categoryComponentNode.getJsonData  &&  (l = categoryComponentNode.getJsonData("color"), d = categoryComponentNode.getJsonData("paveMethod"), u = categoryComponentNode.getJsonData("colorMode"))), this._db.color = void 0  ! ==   l ? l : t, this._db.textureRotation = n, this._db.paveMethod = void 0  ! ==   d ? d : dIY_FACE_COLOR, this._db.colorMode = void 0  ! ==   u ? u : a, this._db.textureOffsetX = i, this._db.textureOffsetY = s, this
    }
initTexture(e) {

    const t = Object.assign({
    }, e);
"blend"   == =  t.colorMode  &&  (t.blendColor = t.color, delete t.color), t.id  &&  delete t.id, t.seekId  &&  (t.materialId = t.seekId), t.tileSize_x  &&  t.tileSize_y  &&  (t.tileSizeX = t.tileSize_x, t.tileSizeY = t.tileSize_y);
for (const e of Object.keys(t)) void 0  ! ==   t[e]  &&  null  ! ==   t[e]  ||  delete t[e];
this._db.load(t)
}
getMaterialId() {

    return this._db.materialId
}
getDistColor() {

    return this._useBlendColor() ? this._db.blendColor : this._db.color
}
generateUniqueKey() {

    return this._db.materialId  ||  this._db.textureURI ? JSON.stringify({

        id: this._db.materialId  ||  this._db.textureURI,
        color: this._db.color,
        blendColor: this._db.blendColor,
        colorMode: this._db.colorMode,
        dIY_FACE_COLOR: this._db.textureRotation,
        p: this._db.paveMethod,
        ox: this._db.textureOffsetX,
        oy: this._db.textureOffsetY,
        sx: this._db.scaleX,
        sy: this._db.scaleY,
        astb: this._db.autoSizeToBox,
        ps: this._db.proportionalScale
    }) : this._db.colorMode   == =  math.ENUM_COLOR_MODE.blend ? `${
    this._db.colorMode
}-${
this._db.blendColor
}` : "" + this._db.color
}
getFaceStyle() {

    if (this._db.materialId) {

        const e = math.CataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId);
        if (!e  ||  !e.getJsonData) return {
        };
    const t = e.getJsonData("textureUrl"),
    n = e.getJsonData("tileSize"),
    dIY_FACE_COLOR = e.getJsonData("color");
    if (!t  &&  void 0  ! ==   dIY_FACE_COLOR) return {

        color: this._db.colorMode   == =  math.ENUM_COLOR_MODE.blend ? this._db.blendColor : dIY_FACE_COLOR,
        colorMode: "color"
    };
const a = e.getJsonData("paveMethod")  ||  this._db.paveMethod;
return {

    version: this._db.version,
    align: this._db.version ? "topLeft" : void 0,
    color: this.getDistColor(),
    colorMode: this._db.colorMode,
    texture: t,
    rotation: this._db.textureRotation,
    tileSizeX: n.x,
    tileSizeY: n.y,
    paveMethod: a,
    offsetX: this._db.textureOffsetX,
    offsetY: this._db.textureOffsetY,
    scaleX: this._db.scaleX,
    scaleY: this._db.scaleY,
    opacity: e.getJsonData("isTransparent") ? .99 : 1
}
}
return this._db.textureURI ? {

    color: this.getDistColor(),
    texture: this._db.textureURI,
    rotation: this._db.textureRotation,
    tileSizeX: this._db.tileSizeX,
    tileSizeY: this._db.tileSizeY,
    offsetX: this._db.textureOffsetX,
    offsetY: this._db.textureOffsetY,
    scaleX: this._db.scaleX,
    scaleY: this._db.scaleY,
    colorMode: this._db.colorMode
} : {

color: this.getDistColor(),
colorMode: this._db.colorMode
}
}
loadDecoratorResource() {

    return function(e, t, n, math) {

        function dIY_FACE_COLOR(e) {

            return e instanceof n ? e : new n((function(t) {

                t(e)
            }))
    }
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

this._db.materialId  &&  (yield math.CataLogManager.getInstance().getProductBySeekId(this._db.materialId))
}))
}
decorate(e, t) {

    const n = t  ||  new math.GFace(e[0]);
    return n[symbolDecoratorInfo] = this.id, n.setStyle({

        face: this.getFaceStyle()
    }), n
}
getTextureOffsetX() {

    return this._db.textureOffsetX
}
getTextureOffsetY() {

    return this._db.textureOffsetY
}
getProportionalScale() {

    return this._db.proportionalScale
}
getAutoResizeToBox() {

    return this._db.autoSizeToBox
}
getTextureTileSize() {

    if (this._db.materialId) {

        const e = math.CataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId);
        if (e  &&  e.getJsonData("tileSize")) {

            const t = e.getJsonData("tileSize");
            return new math.math.Vector2(t.x, t.y)
        }
}
return new math.math.Vector2(this._db.tileSizeX, this._db.tileSizeY)
}
setRotation(e) {

    this._db.textureRotation = e
}
getScaleX() {

    return this._db.scaleX
}
getScaleY() {

    return this._db.scaleY
}
getRotation() {

    return this._db.textureRotation
}
getPaveMethod() {

    if (!this._db.materialId) return this._db.paveMethod;
    const e = math.CataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId);
    return e  &&  e.getJsonData  &&  e.getJsonData("paveMethod")  ||  this._db.paveMethod
}
setPaveMethod(e) {

    this._db.paveMethod = e
}
clone() {

    const e = super.clone();
    return e._db.CALC_AlignOffsetX = this._db.CALC_AlignOffsetX, e._db.CALC_AlignOffsetY = this._db.CALC_AlignOffsetY, e
}
getIconURL() {

    var e;
    const t = (null   == =  (e = this.getMaterialMeta())  ||  void 0   == =  e ? void 0 : e.iconUrl)  ||  this._db.textureURI;
    if (t) return t
}
getMaterialMeta() {

    let e;
    if (this._db.materialId) {

        e = math.CataLogManager.getInstance().getProductBySeekIdFromCache(this._db.materialId)
    }
const t = null  ==  e ? void 0 : e.getJsonData("tileSize");
return {

    name: (null  ==  e ? void 0 : e.getJsonData("name"))  ||  this._db.name,
    iconUrl: (null  ==  e ? void 0 : e.getJsonData("imageResized"))  ||  this._db.textureURI,
    useColor: this._useBlendColor(),
    blendColor: this._db.blendColor,
    color: this._db.color,
    colorName: (null  ==  e ? void 0 : e.getJsonData("colorName"))  ||  "",
    rotation: this._db.textureRotation,
    selfOffsetX: this._db.selfOffsetX,
    selfOffsetY: this._db.selfOffsetY,
    scaleX: this._db.scaleX,
    scaleY: this._db.scaleY,
    tileSizeX: (null  ==  t ? void 0 : t.x)  ||  this._db.tileSizeX,
    tileSizeY: (null  ==  t ? void 0 : t.y)  ||  this._db.tileSizeY,
    categoryId: (null  ==  e ? void 0 : e.getJsonData("categoryId"))  ||  "",
    seekId: this._db.materialId,
    textureURI: (null  ==  e ? void 0 : e.getJsonData("textureUrl"))  ||  this._db.textureURI
}
}
shouldShowInViewStatic() {

    return !1
}
getBlendColor() {

    if (this._useBlendColor()) return this._db.blendColor
}
_useBlendColor() {

    return this._db.colorMode   == =  math.ENUM_COLOR_MODE.blend
}
};
diyMaterilFaceDecorator = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("DiyMaterilFaceDecorator", dBDiyMaterilFaceDecorator)], diyMaterilFaceDecorator);
class diyFaceDecoratorMgr {

    static getCachedDecorator(e, t, n) {

        var math;
        return null   == =  (math = e.filterElements((e => !e.id.equals(n)  &&  e instanceof iFaceDecorator  &&  e.generateUniqueKey()   == =  t))[0])  ||  void 0   == =  math ? void 0 : math.id
    }
static getAllUsedDecorators(e) {

    const t = [],
    n = [];
    e.filterElements((e => (e instanceof iFaceDecorator ? n.push(e) : e.collectDecoratorIds  &&  e.replaceDecorator  &&  t.push(e), !1)));
    const math = [];
    for (const e of n) {

        const n = t.filter((t => {

            var n;
            return null   == =  (n = t.collectDecoratorIds())  ||  void 0   == =  n ? void 0 : n.has(e.id.asInt())
        }));
    n.length  &&  math.push(e)
}
return math
}
static compressDecorators(e) {

    const t = [],
    n = [];
    e.filterElements((e => (e instanceof iFaceDecorator ? n.push(e) : e.collectDecoratorIds  &&  e.replaceDecorator  &&  t.push(e), !1)));
    const math = [],
    dIY_FACE_COLOR = new Map;
    for (const e of n) {

        const n = t.filter((t => {

            var n;
            return null   == =  (n = t.collectDecoratorIds())  ||  void 0   == =  n ? void 0 : n.has(e.id.asInt())
        }));
    if (!n.length) {

        math.push(e.id);
        continue
    }
const a = e.generateUniqueKey(),
i = dIY_FACE_COLOR.get(a);
if (i) {

    math.push(e.id);
    for (const t of n) t.replaceDecorator(i.id, e.id)
} else dIY_FACE_COLOR.set(a, e)
}
e.deleteElementsById(...math)
}
}
class dBLightBandElement extends Qe {

    constructor() {

        super(...arguments), this.width = it, this.flip = !1, this.profileFlipY = !1
    }
}
let lightBandElement = class extends moldingElementBase {

    constructor() {

        super(...arguments), this.className = "LightBandElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s, categoryComponentNode) {

    return super.diyComponentNodeInit(categoryComponentNode), this._db.directionX = e, this._db.directionY = t, this._db.coordOrigin = n, this._db.pathCurves = math, this._db.flip = dIY_FACE_COLOR, this._db.profileFlipY = a, i  &&  (this._db.shellEleId = i), this._db.brepObjectTags = new Set(s), this._db.pathCurves = math, this.regenerateGRep(), this
}
get category() {

    return categoryLightBandElement
}
getFlip() {

    return this._db.flip
}
setFlip(e) {

    this._db.flip = e, this.regenerateGRep()
}
getWidth() {

    return this._db.width
}
setWidth(e) {

    this._db.width = e, this.regenerateGRep()
}
onLoad() {

    this.regenerateGRep()
}
regenerateGRep(e = !0, t) {

    var n;
    const [dIY_FACE_COLOR, a] = this.getPathAndCoord(), i = [new math.math.Vector2(2, 0)];
    i.push(i[0].translated({

        x: 0,
        y: this._db.width
    })), i.push(i[0].translated({

    x: -2,
    y: this._db.width
})), i.push(i[0].translated({

x: -2,
y: 0
})), i.push(i[0].clone());
const s = [];
for (let e = 0; e < i.length - 1; ++e) s.push(new math.math.Line2d(i[e], i[e + 1]));
const categoryComponentNode = new math.math.Loop(s);
this._db.profileFlipY  &&  categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())), !this._db.profileFlipY  &&  this._db.flip ? categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
const l = new Map,
d = [];
t  &&  t   == =  math.math.DiscreteParameter.LOW  &&  dIY_FACE_COLOR.forEach((e => {

    if (e.isLine3d()) d.push(e);
    else {

        const t = e.discrete(math.math.DiscreteParameter.LOW),
        n = new math.math.SmoothPoly3d(t, e);
        d.push(...n.getSegments())
    }
}));
const u = gt(d.length ? d : dIY_FACE_COLOR, [categoryComponentNode.getAllCurves()], a, math.brep.alg.PreviewType.PreviewOnly, l);
this.getMatrix().isIdentity()  ||  u.transform(this.getMatrix());
const h = new math.GRep;
return null   == =  (n = l.get(s[0]))  ||  void 0   == =  n  ||  n.forEach((e => {

    if (!e) return;
    const t = new math.GFace(e);
    t.discreteParams = math.math.DiscreteParameter.HIGH, t.userData = {

        isLightBandFace: !0
    }, h.addNode(t)
})), h.enableRenderFeature = !1, this.setGRep(h), !0
}
getGNodesWhenSelected() {

    const e = [];
    return this.getGRep().traverse((t => {

        if (t.getType()   == =  math.GNODE_TYPE.GFace  ||  t.getType()   == =  math.GNODE_TYPE.GMesh) {

            const n = t.toRenderNodeForActive();
            n instanceof math.RenderMesh  &&  e.push(n)
        }
})), e
}
};
var pARAMETRIC_SHAPE_TYPE;
lightBandElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("LightBandElement", dBLightBandElement)], lightBandElement),
function(e) {

    e.UNKNOWN = "unknown", e.CONE = "cone", e.SPHERE = "sphere", e.TORUS = "torus"
}(pARAMETRIC_SHAPE_TYPE  ||  (pARAMETRIC_SHAPE_TYPE = {
}));
const coneRadiusAB_max = {

    x: 5e3,
    y: 5e3
},
defaultConeRadiusAB = {

    x: 500,
    y: 500
},
coneHeight_min = 50,
coneHeight_max = 5e3,
defaultConeHeight = 800,
coneClipHeight_min = 50,
coneClipHeight_max = 5e3,
defaultconeClipHeight = 800,
sphereRadiusABC_min = {

    x: 10,
    y: 10,
    categoryRoomElement: 10
},
sphereRadiusABC_max = {

    x: 5e3,
    y: 5e3,
    categoryRoomElement: 5e3
},
defaultSphereRadiusABC = {

    x: 500,
    y: 500,
    categoryRoomElement: 500
},
torusPathRadiusAB_min = {

    x: 50,
    y: 50
},
torusPathRadiusAB_max = {

    x: 5e3,
    y: 5e3
},
defaultTorusPathRadiusAB = {

    x: 500,
    y: 500
},
torusProfileRadiusAB_min = {

    x: 10,
    y: 10
},
torusProfileRadiusAB_max = {

    x: 2e3,
    y: 2e3
},
$t = {

    x: 100,
    y: 100
};
class dBParametricShape extends de {

    constructor() {

        super(...arguments), this.version = 0, this.CALC_brepBody = null, this.parametricShapeType = pARAMETRIC_SHAPE_TYPE.UNKNOWN, this.hostPlane = math.math.Plane.XOY(), this.coneRadiusAB = new math.math.Vector2(defaultConeRadiusAB.x, defaultConeRadiusAB.y), this.coneHeight = defaultConeHeight, this.coneClipHeight = defaultconeClipHeight, this.coneAngleRange = new math.math.Vector2(0, math.math.CONST.PI2), this.coneHasBottomFace = !0, this.sphereRadiusABC = new math.math.Vector3(defaultSphereRadiusABC.x, defaultSphereRadiusABC.y, defaultSphereRadiusABC.categoryRoomElement), this.sphereAngleRangeU = new math.math.Vector2(0, math.math.CONST.PI2), this.sphereAngleRangeV = new math.math.Vector2(-math.math.CONST.PI_2, math.math.CONST.PI_2), this.torusPathRadiusAB = new math.math.Vector2(defaultTorusPathRadiusAB.x, defaultTorusPathRadiusAB.y), this.torusProfileRadiusAB = new math.math.Vector2($t.x, $t.x), this.torusPathAngleRange = new math.math.Vector2(0, math.math.CONST.PI2), this.torusProfileAngleRange = new math.math.Vector2(0, math.math.CONST.PI2)
    }
}
let parametricShape = class extends parametricElement {

    constructor() {

        super(...arguments), this.className = "ParametricShape"
    }
init(e, t) {

    return this._db.parametricShapeType = e, this._db.hostPlane = t, this._db.version = 1, this._db.matrix = t.getCoord().getLocalToWorldMatrix(), this.regenerateGRep(!1), this
}
get category() {

    return categoryParametricShape
}
transform(e) {

    return super.transform(e), this.regenerateGRep(), !0
}
_updateGradeMatrix() {

    if (this._db.version < 1) {

        let e = glyph.Vector3.categoryEdgeElement();
        this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.CONE ? e = new math.math.Vector3(this._db.coneRadiusAB.x, this._db.coneRadiusAB.y, 0) : this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.SPHERE ? e = new math.math.Vector3(this._db.sphereRadiusABC.x, this._db.sphereRadiusABC.y, this._db.sphereRadiusABC.categoryRoomElement) : this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.TORUS  &&  (e = new math.math.Vector3(this._db.torusPathRadiusAB.x + this._db.torusProfileRadiusAB.x, this._db.torusPathRadiusAB.y + this._db.torusProfileRadiusAB.y, this._db.torusProfileRadiusAB.y)), e.reverse();
        const t = this._db.hostPlane.getCoord();
        this._db.matrix = math.math.Matrix4.makeTranslate(e).preMultiply(t.getLocalToWorldMatrix()).preMultiplied(this._db.matrix), this._db.version = 1
    }
}
onLoad() {

    this._updateGradeMatrix(), this.regenerateGRep()
}
regenerateGRep(e = !0, t) {

    let n;
    if (this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.CONE) {

        const e = new math.math.Coordinate3(new math.math.Vector3(this._db.coneRadiusAB.x, this._db.coneRadiusAB.y, 0), math.math.Vector3.categoryLightBandElement(), math.math.Vector3.categoryLightSlotElement());
        n = math.brep.alg.BasicBodyBuilder.makeCone(e, this._db.coneRadiusAB.x, this._db.coneRadiusAB.y, this._db.coneHeight, this._db.coneClipHeight, [this._db.coneAngleRange.x, this._db.coneAngleRange.y])
    } else if (this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.SPHERE) {

    const e = new math.math.Coordinate3(new math.math.Vector3(this._db.sphereRadiusABC.x, this._db.sphereRadiusABC.y, this._db.sphereRadiusABC.categoryRoomElement), math.math.Vector3.categoryLightBandElement(), math.math.Vector3.categoryLightSlotElement());
    n = math.brep.alg.BasicBodyBuilder.makeSphere(e, this._db.sphereRadiusABC.x, this._db.sphereRadiusABC.y, this._db.sphereRadiusABC.categoryRoomElement, [this._db.sphereAngleRangeU.x, this._db.sphereAngleRangeU.y], [this._db.sphereAngleRangeV.x, this._db.sphereAngleRangeV.y])
} else if (this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.TORUS) {

const e = new math.math.Coordinate3(new math.math.Vector3(this._db.torusPathRadiusAB.x + this._db.torusProfileRadiusAB.x, this._db.torusPathRadiusAB.y + this._db.torusProfileRadiusAB.y, this._db.torusProfileRadiusAB.y), math.math.Vector3.categoryLightBandElement(), math.math.Vector3.categoryLightSlotElement());
n = math.brep.alg.BasicBodyBuilder.makeTorus(e, this._db.torusPathRadiusAB.x, this._db.torusPathRadiusAB.y, this._db.torusProfileRadiusAB.x, this._db.torusProfileRadiusAB.y)
}
if (!n) return !1;
this._db.CALC_brepBody = n;
const dIY_FACE_COLOR = new math.GRep,
a = new math.GBody(n);
return dIY_FACE_COLOR.addNode(a), a.getBodyChildren().forEach((e => {

    e.canGpuPick = !1, e.canSnap = !1
})), dIY_FACE_COLOR.setStyle(this.category.getStyle()), dIY_FACE_COLOR.elementId = this.id, this.setGRep(dIY_FACE_COLOR), dIY_FACE_COLOR.toRenderNode(t), e  &&  this._attachMaterial(!1), this._db.CALC_GRep = new math.GRep, this._db.CALC_GRep.addNode(math.GRepRef.create(dIY_FACE_COLOR, this._db.id, {

matrix: this.getMatrix()
})), this._createBoxGNodes(), !0
}
getShapeBody() {

    return this._db.CALC_brepBody
}
getBoxBody() {

    const e = this.getGRep().children;
    if (e.length > 1  &&  e[e.length - 1].getType()   == =  math.GNODE_TYPE.GBody) return e[1]
}
getShapeType() {

    return this._db.parametricShapeType
}
setDecoratorId(e) {

    this._db.materialId = e  ||  math.ElementId.INVALID, this.regenerateGRep()
}
replaceDecorator(e, t) {

    this._db.materialId = e, this.regenerateGRep()
}
getGNodesWhenSelected() {

    var e, t;
    if ((null   == =  (e = this.getGRep().children[1])  ||  void 0   == =  e ? void 0 : e.getType())  ! ==   math.GNODE_TYPE.GBody) return [];
    const n = [],
    dIY_FACE_COLOR = [];
    return null   == =  (t = this.getGRep().children[1])  ||  void 0   == =  t  ||  t.getBodyChildren().forEach((e => {

        var t, a;
        e.getType()   == =  math.GNODE_TYPE.GFace  &&  (null   == =  (t = e.userData)  ||  void 0   == =  t ? void 0 : t.isBoxGNode) ? n.push(e.toRenderNodeForActive()) : e.getType()   == =  math.GNODE_TYPE.GEdge  &&  (null   == =  (a = e.userData)  ||  void 0   == =  a ? void 0 : a.isBoxGNode)  &&  dIY_FACE_COLOR.push(e.geo.getCurve())
    })), n.push(new math.GCurves(dIY_FACE_COLOR)), n
}
collectBrepShells() {

    return this._db.CALC_brepBody ? [this._db.CALC_brepBody.clone().transform(this._db.matrix)] : []
}
_attachMaterial(e = !0) {

    const t = this._db.getDoc().getElementById(this._db.materialId);
    if (!t  ||  !this._db.CALC_brepBody) return;
    let n = new math.GRep;
    e ? n.addNode(new math.GBody(this._db.CALC_brepBody)) : n = this.getGRep();
    const dIY_FACE_COLOR = t.getFaceStyle();
    n.traverse((e => {

        var n;
        e.getType()  ! ==   math.GNODE_TYPE.GFace  &&  e.getType()  ! ==   math.GNODE_TYPE.GMesh  ||  (null   == =  (n = e.userData)  ||  void 0   == =  n ? void 0 : n.isBoxGNode)  ||  (e.setStyle({

            face: dIY_FACE_COLOR
        }), e[symbolDecoratorInfo] = t.id)
})), this.setGRep(n), e  &&  this._createBoxGNodes()
}
_createBoxGNodes() {

    const e = this.getGRep(),
    t = e.getBoundingBox(),
    n = new math.GBody(this._boxToBody(t));
    n.getBodyChildren().forEach((e => {

        e.userData = {

            isBoxGNode: !0
        }, e.visible = !1, e[symbolDecoratorInfo] = this._db.materialId
})), e.addNode(n)
}
_boxToBody(e) {

    const t = e.getCornerPts(),
    n = new math.math.Coordinate3(e.getCenter().translated({

        x: 0,
        y: 0,
        categoryRoomElement: -e.getSize().categoryRoomElement / 2
    }), math.math.Vector3.categoryBoxlineGripElement()),
dIY_FACE_COLOR = math.math.Polygon.createByRectangle(n.getLocalPtAt(t[0]), n.getLocalPtAt(t[2]));
return math.brep.alg.BodyBuilder.extrude(n, dIY_FACE_COLOR, math.math.Vector3.categoryBoxlineGripElement(), 0, e.getSize().categoryRoomElement)
}
};
parametricShape = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("ParametricShape", dBParametricShape)], parametricShape);
let guidelineElement = class extends dIYElement {

    init(e, t, n = !0) {

        return this._db.guideline = n ? new math.math.Line3d(e, t).extendDouble(math.math.CONST.MODEL_MAX_LENGTH / 10) : new math.math.Line3d(e, t), this.onLoad(), this
    }
clone() {

    return super.clone()
}
get category() {

    return categoryGuidelineElement
}
onLoad() {

    const e = new math.GRep,
    t = new math.GCurve3d(this._db.guideline);
    this._db.guideline.userData = {

        disableMidPtSnap: !0
    }, e.addNode(t), this.setGRep(e)
}
getGeometryLine() {

    return this._db.guideline
}
canBeCopied() {

    return !1
}
};
var rOOM_FACE_TYPE;
guidelineElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("GuidelineElement", class extends oe {

    constructor() {

        super(...arguments), this.guideline = new math.math.Line3d
    }
}, !0)], guidelineElement),
function(e) {

    e.WALL_FACE = "wall_face", e.FLOOR_FACE = "floor_face", e.CEILING_FACE = "ceiling_face"
}(rOOM_FACE_TYPE  ||  (rOOM_FACE_TYPE = {
}));
class roomFaceCustomized extends math.ElementCustomizedBase {

    constructor(e) {

        super(), this._faceType = e
    }
getGNodesWhenSelected() {

    const e = [],
    t = this.getHostElement().getGRep();
    if (t.children[0]  &&  t.children[0].getType()   == =  math.GNODE_TYPE.GFace) {

        const n = t.children[0].toRenderNodeForActive();
        n instanceof math.RenderMesh  &&  e.push(n)
    }
return e
}
getFaceType() {

    return this._faceType
}
}

function getRoomFaceOnGRepKeepElement(e) {

    if (!e.__isRoomFace) return;
    let t;
    for (const n of e.getGRep().children)
    if (n.getType()   == =  math.GNODE_TYPE.GFace) {

        t = n;
        break
    }
return (null  ==  t ? void 0 : t.geo.getSurface().isPlane()) ? null  ==  t ? void 0 : t.geo : void 0
}
class shellElementUtil {

    static getMergeContextShellEles(e) {

        const t = new Set(e.filterElements((e => e instanceof interactiveBrepElement)).filter((e => e.isElementCustomizedVisible(symbolVisibleInEditor))).map((e => e.getShellElementId().asInt())));
        return e.getElementsByIds([...t])
    }
}
class dIYModelingUtil {

    static transformElements(e, t, n, dIY_FACE_COLOR = !1) {

        const a = t.filter((e => e instanceof $e)),
        i = t.filter((e => !(e instanceof $e)));
        if (i.forEach((e => {

            e.transform(n)
        })), !a.length) return;
    const s = [],
    categoryComponentNode = [];
    a.forEach((e => {

        const t = e.getBrepShell().clone();
        s.push(t), categoryComponentNode.push(t)
    }));
let l = math.brep.alg.ShellEdit.transformShells(s, n);
if (dIY_FACE_COLOR) {

    const t = [];
    s.forEach((e => t.push(...e.getFaces())));
    const n = new math.math.Box3;
    t.forEach((e => n.union(e.getBoundingBox())));
    const dIY_FACE_COLOR = shellElementUtil.getMergeContextShellEles(e);
    for (const e of dIY_FACE_COLOR) {

        if (a.indexOf(e) > -1) continue;
        if (!dIYModelingUtil.isShellElementIntersectBox(e, n)) continue;
        const t = e.getBrepShell().clone();
        categoryComponentNode.push(t)
    }
l = math.brep.alg.ShellEdit.facesAndShellsMerge(t, categoryComponentNode, !1, l)
}
dIYModelingUtil.regenerateFaceAndEdges(e, l)
}
static copyElements(e, t, n = new math.math.Matrix4, dIY_FACE_COLOR = !1) {

    const a = [],
    i = [],
    s = new Set,
    categoryComponentNode = new Map,
    l = e => {

        e.getDecoratorId().isValid()  &&  categoryComponentNode.set(e.getFaceTag(), e.getDecoratorId())
    };
for (const e of t) e.category   == =  categoryFaceElement ? (i.push(e.getBrepFace()), l(e)) : e.category   == =  categoryDiyInstance  ||  e instanceof parametricElement ? s.add(e) : e.category   == =  categoryContinuousFaceElement  &&  (i.push(...e.getFaces()), l(e));
for (const e of s) {

    const t = e.copy();
    t.transform(n), a.push(t)
}
if (!i.length) return a;
let d = math.brep.alg.ShellEdit.copyFaces(i, !1, n);
if (dIY_FACE_COLOR) {

    const t = [];
    d.addShells  &&  d.addShells.forEach((e => t.push(...e.getFaces())));
    const n = new math.math.Box3;
    t.forEach((e => n.union(e.getBoundingBox())));
    const dIY_FACE_COLOR = shellElementUtil.getMergeContextShellEles(e),
    a = [];
    for (const e of dIY_FACE_COLOR) {

        if (!dIYModelingUtil.isShellElementIntersectBox(e, n)) continue;
        const t = e.getBrepShell().clone();
        a.push(t)
    }
d = math.brep.alg.ShellEdit.facesAndShellsMerge(t, a, !1, d)
}
const u = dIYModelingUtil.regenerateFaceAndEdges(e, d, void 0, categoryComponentNode);
return a.concat(u)
}
static explodeText(e, t) {

    const n = t.getDecoratorId(),
    dIY_FACE_COLOR = t.collectBrepShells(),
    a = [];
    for (const t of dIY_FACE_COLOR) {

        if (math.brep.alg.DiagnoseShell.execute(t).length) continue;
        const dIY_FACE_COLOR = e.create($e).init(t);
        n.isValid() ? (dIY_FACE_COLOR.internalVisible = !1, dIY_FACE_COLOR.resetAllFacesDecoratorId(n)) : dIY_FACE_COLOR.regenerateGRep(), a.push(dIY_FACE_COLOR.id)
    }
return e.create(diyComponent).init(a, !1).createInstance()
}
static explodeInstance(e, t) {

    const n = t.getComponent(),
    dIY_FACE_COLOR = !n.allowMultInstance(),
    a = t.getMatrix(),
    i = new Set,
    s = new Set;
    for (const e of n.getChildren()) e.category   == =  categoryShellElement ? i.add(e) : e.category   == =  categoryDiyInstance  ||  e instanceof parametricElement ? s.add(e) : math.DebugWarn.assert(!1, "请添加该类型", "tiansk", "2020-08-11");
    s.forEach((e => {

        const t = dIY_FACE_COLOR ? e : e.copy();
        t.setParentId(math.ElementId.INVALID), t.transform(a), t.internalVisible = !0
    }));
const categoryComponentNode = [],
l = new Map;
i.forEach((t => {

    categoryComponentNode.push(...t.getBrepShell().getFaces()), t.getFaceTagToDecoratorIdMap().forEach(((t, n) => {

        e.getElementById(t)  &&  l.set(n, t)
    }))
}));
let d = math.brep.alg.ShellEdit.copyFaces(categoryComponentNode, !1, a);
const u = [];
d.addShells  &&  d.addShells.forEach((e => u.push(...e.getFaces())));
const h = new math.math.Box3;
u.forEach((e => h.union(e.getBoundingBox())));
const f = shellElementUtil.getMergeContextShellEles(e),
g = [];
for (const e of f) {

    if (!dIYModelingUtil.isShellElementIntersectBox(e, h)) continue;
    const t = e.getBrepShell().clone();
    g.push(t)
}
const p = d.addShells ? [...d.addShells, ...g] : [...g];
d = math.brep.alg.ShellEdit.facesAndShellsMerge(u, p, !1, d), dIYModelingUtil.regenerateFaceAndEdges(e, d, void 0, l)
}
static regenerateFaceAndEdges(e, t, n, math) {

    var dIY_FACE_COLOR, a, i;
    const s = n  ||  shellElementUtil.getMergeContextShellEles(e),
    categoryComponentNode = [];
    t.deleteShells  &&  categoryComponentNode.push(...t.deleteShells), t.modifiedShellsMap  &&  categoryComponentNode.push(...Array.from(t.modifiedShellsMap.keys()));
    const l = new Map,
    d = math  ||  new Map;
    for (const e of categoryComponentNode)
    for (const t of s)
    if (t.getBrepShell().tag   == =  e.tag) {

        l.set(e.tag, t);
        for (const [e, n] of t.getFaceTagToDecoratorIdMap()) d.set(e, n);
        break
    }
if (t.evolutionMap)
for (const [e, n] of t.evolutionMap) {

    const t = d.get(e);
    t  &&  n.forEach((e => d.set(e, t)))
}
const u = t.addShells,
h = [];
if (u)
for (const n of u) {

    const math = e.create($e).init(n);
    this.decoratorEvolution(e, math, n.getFaces().slice(), [], [], d, t.evolutionMap  ||  new Map), math.regenerateFaceAndEdge(), h.push(math)
}
if (t.deleteShells) {

    const n = t.deleteShells.map((e => l.get(e.tag))).filter((e => !!e));
    n.length  &&  diyDeleteUtil.deleteDiyElements(e, ...n.map((e => e.id)))
}
if (t.modifiedShellsMap)
for (const [n, math] of t.modifiedShellsMap) {

    const s = l.get(n.tag);
    if (s) {

        const categoryComponentNode = new Set(null   == =  (dIY_FACE_COLOR = math.modifiedFaces)  ||  void 0   == =  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR.map((e => e.tag))),
        l = new Set(null   == =  (a = math.addFaces)  ||  void 0   == =  a ? void 0 : a.map((e => e.tag))),
        u = new Set(null   == =  (i = math.deleteFaces)  ||  void 0   == =  i ? void 0 : i.map((e => e.tag)));
        this.decoratorEvolution(e, s, math.addFaces  ||  [], math.modifiedFaces  ||  [], math.deleteFaces  ||  [], d, t.evolutionMap  ||  new Map), s.init(n).regenerateFaceAndEdge(n, {

            modified: categoryComponentNode,
            added: l,
            deleted: u
        })
}
}
return h
}
static regenerateComponentShells(e, t, n, math, dIY_FACE_COLOR) {

    const a = math,
    i = [];
    n.deleteShells  &&  i.push(...n.deleteShells), n.modifiedShellsMap  &&  i.push(...Array.from(n.modifiedShellsMap.keys()));
    const s = new Map,
    categoryComponentNode = dIY_FACE_COLOR  ||  new Map;
    for (const e of i)
    for (const t of a)
    if (t.getBrepShell().tag   == =  e.tag) {

        s.set(e.tag, t);
        for (const [e, n] of t.getFaceTagToDecoratorIdMap()) categoryComponentNode.set(e, n);
        break
    }
if (n.evolutionMap)
for (const [e, t] of n.evolutionMap) {

    const n = categoryComponentNode.get(e);
    n  &&  t.forEach((e => categoryComponentNode.set(e, n)))
}
const l = n.addShells;
if (l)
for (const math of l) {

    const dIY_FACE_COLOR = e.create($e).init(math);
    this.decoratorEvolution(e, dIY_FACE_COLOR, math.getFaces().slice(), [], [], categoryComponentNode, n.evolutionMap  ||  new Map), dIY_FACE_COLOR.regenerateGRep(), t.addChildren(dIY_FACE_COLOR.id)
}
if (n.deleteShells) {

    const math = n.deleteShells.map((e => s.get(e.tag))).filter((e => !!e));
    if (math.length) {

        const n = math.map((e => e.id));
        t.deleteChildren(...n), e.deleteElementsById(...n)
    }
}
if (n.modifiedShellsMap)
for (const [t, math] of n.modifiedShellsMap) {

    const dIY_FACE_COLOR = s.get(t.tag);
    dIY_FACE_COLOR  &&  (this.decoratorEvolution(e, dIY_FACE_COLOR, math.addFaces  ||  [], math.modifiedFaces  ||  [], math.deleteFaces  ||  [], categoryComponentNode, n.evolutionMap  ||  new Map), dIY_FACE_COLOR.init(t).regenerateGRep())
}
}
static isShellElementIntersectBox(e, t) {

    const n = e.getInteractiveFaceIds();
    n.push(...e.getInteractiveEdgeIds());
    const dIY_FACE_COLOR = e.getDoc().getElementsByIds(n),
    a = new math.math.Box3;
    return dIY_FACE_COLOR.length ? dIY_FACE_COLOR.forEach((e => a.union(e.db.CALC_GRep.getBoundingBox()))) : e.db.CALC_GRep  &&  a.union(e.db.CALC_GRep.getBoundingBox()), a.intersectsBox(t)
}
static decoratorEvolution(e, t, n, dIY_FACE_COLOR, a, i, s = new Map) {

    var categoryComponentNode;
    const l = new Set(a.map((e => e.tag))),
    d = t.getFaceTagToDecoratorIdMap(),
    u = new Map(d),
    h = (n, dIY_FACE_COLOR = !1) => {

        var a;
        const categoryComponentNode = new Map;
        for (const t of n) {

            const n = t.tag,
            math = i.get(n);
            if (math) {

                const dIY_FACE_COLOR = e.getElementById(math);
                if (dIY_FACE_COLOR  &&  dIY_FACE_COLOR instanceof diyMaterilFaceDecorator) u.set(n, math);
                else if (dIY_FACE_COLOR  &&  dIY_FACE_COLOR instanceof diyPaveFaceDecorator)
                if (dIY_FACE_COLOR.getMtlContinuousFaces()) {

                    const e = categoryComponentNode.get(dIY_FACE_COLOR)  ||  [];
                    e.push(t), categoryComponentNode.set(dIY_FACE_COLOR, e)
                } else {

                u.delete(n);
                const math = dIY_FACE_COLOR.getMatrix(),
                a = paveInfoUtil.createTmpPaveFaces([t], null  ==  math ? void 0 : math.inversed()),
                i = paveInfoUtil.getFacePaveInfo(a);
                let s = dIY_FACE_COLOR.getMixPave().clone();
                s = paveInfoUtil.updateMixPaveBackground(s, i);
                const categoryComponentNode = e.create(diyPaveFaceDecorator).init();
                categoryComponentNode.setMixPave(s), math  &&  categoryComponentNode.transform(math), u.set(n, categoryComponentNode.id)
            }
    }
}
for (const [n, i] of categoryComponentNode) {

    const categoryComponentNode = n.getMtlContinuousFaces().faceTags.map((e => s.get(e)  ||  [e])).filter((e => !!e)).flat(),
    l = math.brep.alg.ShellModelingUtil.divideFacesIntoConnectGroups(i);
    let d = categoryComponentNode.map((e => i.find((t => t.tag   == =  e))));
    const h = i.map((e => e.tag));
    if (h.sort(), categoryComponentNode.sort(), h.length   == =  categoryComponentNode.length  &&  h.every(((e, t) => e   == =  categoryComponentNode[t]))  &&  1   == =  l.length) {

        const math = n.getMatrix();
        d = paveInfoUtil.createTmpPaveFaces(d, null  ==  math ? void 0 : math.inversed());
        const dIY_FACE_COLOR = paveInfoUtil.getFacePaveInfo(d);
        let a = n.getMixPave().clone();
        a = paveInfoUtil.updateMixPaveBackground(a, dIY_FACE_COLOR);
        const i = e.create(diyPaveFaceDecorator).init();
        i.setMixPave(a), math  &&  i.transform(math), i.setMtlContinuousFaces(t.id, d.map((e => e.tag))), h.forEach((e => u.set(e, i.id)))
    } else dIY_FACE_COLOR  &&  (h.forEach((e => u.delete(e))), null   == =  (a = n.getMtlContinuousFaces())  ||  void 0   == =  a  ||  a.faceTags.forEach((e => {

    u.delete(e)
})))
}
};
h(n), h(dIY_FACE_COLOR, !0);
for (const t of l) {

    const n = u.get(t);
    if (u.delete(t), n) {

        const t = e.getElementById(n);
        t instanceof diyPaveFaceDecorator  &&  t.getMtlContinuousFaces()  &&  (null   == =  (categoryComponentNode = t.getMtlContinuousFaces())  ||  void 0   == =  categoryComponentNode  ||  categoryComponentNode.faceTags.forEach((e => {

            u.delete(e)
        })))
}
}
t.setFaceTagToDecoratorIdMap(u)
}
}
class diyDeleteUtil {

    static deleteInstances(e, ...t) {

        t.length  &&  (e.deleteElementsById(...t), this.clearEmptyComponents(e))
    }
static deleteDiyElements(e, ...t) {

    if (!t.length) return;
    const n = [],
    dIY_FACE_COLOR = [],
    a = [],
    i = [],
    s = [];
    e.getElementsByIds(t).forEach((e => {

        e.category   == =  categoryShellElement ? n.push(e.id, ...e.getInteractiveFaceIds(), ...e.getInteractiveEdgeIds()) : e.category   == =  categoryFaceElement ? i.push(e.getBrepFace()) : e.category   == =  categoryContinuousFaceElement ? i.push(...e.getFaces()) : e.category   == =  categoryEdgeElement ? s.push(e.getBrepEdge()) : e.category   == =  categoryContinuousEdgeElement ? s.push(...e.getEdges()) : e.category   == =  categoryDiyInstance ? dIY_FACE_COLOR.push(e.id) : (e instanceof parametricElement  ||  math.DebugWarn.warn(!1, "删除" + e.constructor.name, "", ""), a.push(e.id))
    })), e.deleteElementsById(...n), this.deleteInstances(e, ...dIY_FACE_COLOR), e.deleteElementsById(...a);
const categoryComponentNode = new Map,
l = new Map,
d = new Map,
u = [],
h = [],
f = new Set(i);
for (const e of f) {

    const t = l.get(e.getShell().tag);
    t ? t.push(e.tag) : (l.set(e.getShell().tag, [e.tag]), categoryComponentNode.set(e.getShell().tag, e.getShell().clone()))
}
const g = new Set(s);
for (const e of g) {

    const t = d.get(e.getShell().tag);
    t ? t.push(e.tag) : (d.set(e.getShell().tag, [e.tag]), categoryComponentNode.has(e.getShell().tag)  ||  categoryComponentNode.set(e.getShell().tag, e.getShell().clone()))
}
for (const [e, t] of l) {

    const n = categoryComponentNode.get(e);
    t.forEach((e => u.push(n.getFaceByTag(e))))
}
for (const [e, t] of d) {

    const n = categoryComponentNode.get(e);
    t.forEach((e => h.push(n.getEdgeByTag(e))))
}
if (u.length  ||  h.length) {

    const t = math.brep.alg.ShellEdit.deleteFacesAndEdges(u, h, !0);
    if (t.errorStr) return void console.error(t.errorStr);
    dIYModelingUtil.regenerateFaceAndEdges(e, t)
}
}
static deleteDiyComponentNodes(e, t) {

    const n = [],
    dIY_FACE_COLOR = [],
    a = [];
    t.forEach((e => {

        e.category   == =  categoryShellElement ? n.push(e.id, ...e.getInteractiveFaceIds(), ...e.getInteractiveEdgeIds()) : e.category   == =  categoryDiyInstance ? dIY_FACE_COLOR.push(e.id) : (e instanceof parametricElement  ||  math.DebugWarn.warn(!1, "删除" + e.constructor.name, "", ""), a.push(e.id))
    })), e.deleteElementsById(...n), this.deleteInstances(e, ...dIY_FACE_COLOR), e.deleteElementsById(...a)
}
static clearEmptyComponents(e) {

    for (; this._clearEmptyComponents(e););
}
static _clearEmptyComponents(e) {

    const t = e.getAllElementsByCtor(diyComponent).filter((e => !e.hasInstance())),
    n = new Set;
    return t.forEach((e => {

        n.add(e.id.asInt()), e.getChildrenIds().forEach((e => n.add(e.asInt())))
    })), !!n.size  &&  (e.deleteElementsById(...n), !0)
}
}
var wallFaceType, dn = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};
class componentUtil {

    static makeSelectionToComponent(e, t = !0) {

        return dn(this, void 0, void 0, (function*() {

            const n = math.Selection.getInstance().getSelectedElementIds();
            if (!n.length) return;
            const dIY_FACE_COLOR = n.map((e => new math.ElementId(e)));
            return yield componentUtil.makeElementsToComponent(e, dIY_FACE_COLOR, t, !1)
        }))
}
static makeElementsToComponent(e, t, n = !0, dIY_FACE_COLOR = !1) {

    return dn(this, void 0, void 0, (function*() {

        let a;
        if (yield Object(math.transact)(e, "make component", (() => dn(this, void 0, void 0, (function*() {

            a = this.makeElementsToComponentWithoutTransact(e, t, n, dIY_FACE_COLOR)
        }))))) return a
}))
}
static createEmptyInstance(e, t = dIY_INSTANCE_TYPE.personal) {

    const n = e.create(diyComponent).init([], !1).createInstance();
    return n.setContentTypeStr(t), n
}
static copyElementsToComponentWithoutTransact(e, t, n = !0) {

    const math = t.map((t => e.getElementById(t))).filter((e => !!e)),
    dIY_FACE_COLOR = dIYModelingUtil.copyElements(e, math);
    dIY_FACE_COLOR.forEach((e => {

        e instanceof $e  &&  e.regenerateGRep()
    }));
const a = dIY_FACE_COLOR.map((e => e.id));
return e.create(diyComponent).init(a, n).createInstance()
}
static makeElementsToComponentWithoutTransact(e, t, n = !0, dIY_FACE_COLOR = !1) {

    var a;
    if (!dIY_FACE_COLOR  &&  1   == =  t.length  &&  (null   == =  (a = e.getElementById(t[0]))  ||  void 0   == =  a ? void 0 : a.category)   == =  categoryDiyInstance) return;
    const i = new Map,
    s = [];
    t.forEach((t => {

        const n = e.getElementById(t);
        if (n instanceof diyComponentNode) return void s.push(t);
        if (!(n instanceof faceElement  ||  n instanceof continuousFaceElement)) return;
        const math = n.getShellElement();
        let dIY_FACE_COLOR = i.get(math);
        dIY_FACE_COLOR  ||  (dIY_FACE_COLOR = [], i.set(math, dIY_FACE_COLOR)), n instanceof faceElement ? dIY_FACE_COLOR.push(n.getFaceTag()) : n instanceof continuousFaceElement  &&  dIY_FACE_COLOR.push(...n.getFaceTags())
    }));
for (const [t, n] of i) {

    const dIY_FACE_COLOR = t.getBrepShell().clone(),
    a = n.map((e => {

        const t = dIY_FACE_COLOR.getFaceByTag(e);
        return math.DebugWarn.assert(t, "找不到face?", "", ""), t
    })),
i = new Map;
for (const e of n) {

    const n = t.getFaceTagToDecoratorIdMap().get(e);
    n  &&  n.isValid()  &&  i.set(e, n)
}
const {

    newShell: categoryComponentNode,
    edgesDelete: l
} = math.brep.alg.ShellEdit.isolateFaces(dIY_FACE_COLOR, new Set(a));
dIY_FACE_COLOR.getVertexs().length ? (dIYModelingUtil.decoratorEvolution(e, t, [], [], a.slice(), i), t.regenerateFaceAndEdge(dIY_FACE_COLOR, {

    deleted: new Set(n)
}, {

deleted: new Set(l)
})) : diyDeleteUtil.deleteDiyElements(e, t.id);
const d = e.create($e).init(categoryComponentNode);
dIYModelingUtil.decoratorEvolution(e, d, categoryComponentNode.getFaces().slice(), [], [], i), d.regenerateGRep(), s.push(d.id)
}
if (!s.length) return;
return e.create(diyComponent).init(s, n).createInstance()
}
static makeElementsToInstance(e, t, n) {

    return dn(this, void 0, void 0, (function*() {

        yield Object(math.transact)(e, "make elemens to instance", (() => dn(this, void 0, void 0, (function*() {

            this.makeElementsToInstanceWithoutTransact(e, t, n)
        }))))
}))
}
static makeElementsToInstanceWithoutTransact(e, t, n) {

    const dIY_FACE_COLOR = new Map,
    a = [];
    for (const [e, n] of t) {

        if (n.length) continue;
        if (e instanceof diyComponentNode) {

            a.push(e);
            continue
        }
    if (!(e instanceof faceElement  ||  e instanceof continuousFaceElement)) continue;
    const t = e.getShellElement();
    let math = dIY_FACE_COLOR.get(t);
    math  ||  (math = [], dIY_FACE_COLOR.set(t, math)), e instanceof faceElement ? math.push(e.getFaceTag()) : e instanceof continuousFaceElement  &&  math.push(...e.getFaceTags())
}
if (!dIY_FACE_COLOR.size  &&  !a.length) return;
const i = n.getMatrix().inversed(),
s = n.getComponent();
s.addChildren(...a.map((e => e.id))), a.forEach((e => {

    e.transform(i)
}));
const categoryComponentNode = new Map,
l = [],
d = new math.math.Box3;
for (const [t, n] of dIY_FACE_COLOR) {

    const dIY_FACE_COLOR = t.getBrepShell().clone(),
    a = n.map((e => {

        const t = dIY_FACE_COLOR.getFaceByTag(e);
        return math.DebugWarn.assert(t, "找不到face?", "", ""), t
    })),
s = new Map;
for (const e of n) {

    const n = t.getFaceTagToDecoratorIdMap().get(e);
    n  &&  n.isValid()  &&  s.set(e, n)
}
const {

    newShell: u,
    edgesDelete: h
} = math.brep.alg.ShellEdit.isolateFaces(dIY_FACE_COLOR, new Set(a));
dIY_FACE_COLOR.getVertexs().length ? (dIYModelingUtil.decoratorEvolution(e, t, [], [], a.slice(), s), t.regenerateFaceAndEdge(dIY_FACE_COLOR, {

    deleted: new Set(n)
}, {

deleted: new Set(h)
})) : diyDeleteUtil.deleteDiyElements(e, t.id), u.transform(i), d.union(u.getBoundingBox()), l.push(u);
for (const [e, t] of s) categoryComponentNode.set(e, t)
}
const u = [];
for (const e of s.getChildren()) e instanceof $e  &&  dIYModelingUtil.isShellElementIntersectBox(e, d)  &&  u.push(e);
const h = u.map((e => e.getBrepShell().clone())),
f = l.map((e => e.getFaces().slice())).flat(),
g = math.brep.alg.ShellEdit.facesAndShellsMerge(f, [...h, ...l], !1, {

    addShells: l
});
dIYModelingUtil.regenerateComponentShells(e, s, g, u, categoryComponentNode)
}
}
class materialContinuousUtil {

    static getFacesToContinuous() {

        const e = math.Selection.getInstance().getSelectedElements().filter((e => !(e instanceof edgeElement)));
        if (e.length < 2  ||  !e.every((e => e instanceof faceElement  &&  e.getBrepFace().getSurface().isPlane()))) return;
        const t = e[0].getBrepFace().getCenterNorm();
        if (!e.every((e => e.getBrepFace().getCenterNorm().isParallel(t)))) return;
        const n = math.brep.alg.ShellModelingUtil.divideFacesIntoConnectGroups(e.map((e => e.getBrepFace())), !1);
        if (1  ! ==   n.length) return;
        const dIY_FACE_COLOR = new Set(n[0]),
        a = new Set;
        n[0].forEach((e => e.getEdges().forEach((e => a.add(e))))), [...a].forEach((e => {

            e.getFaces().filter((e => dIY_FACE_COLOR.has(e))).length > 1  &&  a.delete(e)
        }));
    const i = new Set;
    return a.forEach((e => {

        i.add(e.getStartVertex()), i.add(e.getEndVertex())
    })), [...i].some((e => e.getEdges().filter((e => a.has(e))).length > 2)) ? void 0 : e
}
static getMaterialContinuousFaceGroups(e, t) {

    const n = [],
    math = e => n.some((t => t.some((t => t   == =  e))));
    for (const dIY_FACE_COLOR of t) {

        if (!(dIY_FACE_COLOR instanceof faceElement)) continue;
        if (math(dIY_FACE_COLOR)) continue;
        const t = materialContinuousUtil.getMaterialContinuousFaceEles(e, dIY_FACE_COLOR.id);
        if (!(t.length > 1)) continue;
        const a = e.getElementsByIds(t);
        n.push(a)
    }
return n
}
static getMaterialContinuousFaceEles(e, t) {

    let n = [t];
    const math = e.getElementById(t);
    if (!(math  &&  math instanceof faceElement)) return n;
    const dIY_FACE_COLOR = math.getDecoratorId(),
    a = e.getElementById(dIY_FACE_COLOR);
    if (!(a  &&  a instanceof diyPaveFaceDecorator)) return n;
    const i = a.getMtlContinuousFaces();
    if (!i) return n;
    const s = e.getElementById(i.parentId);
    if (!(s  &&  s instanceof $e)) return n;
    const categoryComponentNode = s.getInteractiveFaceElements();
    return n = [], i.faceTags.forEach((e => {

        const t = categoryComponentNode.find((t => t instanceof faceElement  &&  t.getFaceTag()   == =  e));
        t  &&  n.push(t.id)
    })), n
}
}
class buildingInfo {

    static getInstance() {

        return buildingInfo._instance  ||  (buildingInfo._instance = new buildingInfo), buildingInfo._instance
    }
constructor() {

    this._layerInfos = new Map, this._currentLayerIndex = 1
}
getCurrentLayerInfo() {

    return this.getLayerInfoByLeval(this.getCurrentLayerIndex())
}
getLayerInfoByLeval(e) {

    return this._layerInfos.get(e)
}
getLayerInfos() {

    return this._layerInfos
}
addLayerInfo(e, t) {

    this._layerInfos.set(e, t)
}
deleteLayerInfo(e) {

    this._layerInfos.delete(e)
}
clearLayerInfo() {

    this._layerInfos.clear()
}
getCurrentLayerIndex() {

    return this._currentLayerIndex
}
setCurrentLayerIndex(e) {

    this._currentLayerIndex = e
}
}
class gn {

    constructor(e, t, n) {

        this.allContentDataMap = new Map, this._roomInfos = [], this._celingFaces = [], this._roomInfos = e, this._elevation = t, this._layerHeight = n
    }
setContentDatas(e) {

    this.allContentDataMap.clear(), e.forEach((e => this.allContentDataMap.set(e.entityId, e)))
}
getRoomInfos() {

    return this._roomInfos
}
getElevation() {

    return this._elevation
}
getLayerHeight() {

    return this._layerHeight
}
addRoomInfo(e) {

    this._roomInfos.push(e)
}
getActiveRoomInfo() {

    const e = this._roomInfos.filter((e => e.isActived()));
    return e.length ? e[0] : void 0
}
setOutWallInfos(e) {

    this._outWallInfos = e
}
getOutWallInfos() {

    return this._outWallInfos
}
getCelingFaces() {

    return this._celingFaces
}
setCelingFaces(e) {

    this._celingFaces = e
}
}
class pn {

    constructor(e, t = !1) {

        this.faceElements = [], this._actived = !1, this._floorPolygon = e, this._actived = t
    }
getFloorLoop() {

    return this._floorPolygon.getLoops()[0]
}
getFloorPolygon() {

    return this._floorPolygon
}
isActived() {

    return this._actived
}
setIsActived(e) {

    this._actived = e
}
setRoomContents(e) {

    this._roomContents = e
}
getRoomContents() {

    return this._roomContents
}
}! function(e) {

e.left = "left", e.right = "right", e.top = "top", e.bottom = "bottom", e.front = "front", e.back = "back"
}(wallFaceType  ||  (wallFaceType = {
}));
class outWallInfo {

    constructor(e, t, n, math, dIY_FACE_COLOR, a) {

        this.faceElements = [], this.auxElements = [], this.openingFaceElements = [], this.middle = e, this.direction = t, this.outerWallSide = n, this.faceElements = math, this.auxElements = dIY_FACE_COLOR, this.openingFaceElements = a
    }
}
const uNIT_CONVERT_WITH_3D_TOOL = 1e3,
uNIT_CONVERT_WITH_DIY_1 = 100;

function vn(e, t) {

    const n = math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), uNIT_CONVERT_WITH_3D_TOOL),
    dIY_FACE_COLOR = e.map((e => math.math.Loader.load(e).transform(n))),
    a = t.map((e => e.map((e => math.math.Loader.load(e).transform(n))))),
    i = new math.math.Polygon;
    return i.addLoop(new math.math.Loop(dIY_FACE_COLOR), !1), a.forEach((e => i.addLoop(new math.math.Loop(e), !1))), i
}
class importRoomInfoUtil {

    static createLayerInfoElements(e, t) {

        var n;
        const math = new Map;
        t.openingPocketInfos.forEach((e => {

            let t = math.get(e.faceId);
            t  ||  (t = [], math.set(e.faceId, t)), t.push(e)
        }));
    const dIY_FACE_COLOR = new Map;
    for (const a of t.allFaceDatas) {

        let t = !1;
        math.get(a.entityId)  &&  (a.pocketInfos = null   == =  (n = math.get(a.entityId))  ||  void 0   == =  n ? void 0 : n.map((e => e.pocketInfo)), t = !0);
        const i = importRoomInfoUtil._createFaceElement(e, a, t);
        dIY_FACE_COLOR.set(a.entityId, i)
    }
const a = [];
for (const e of t.roomDatas) {

    const t = vn(e.contour.outer, e.contour.holes),
    n = new pn(t, e.actived);
    n.setRoomContents(e.roomContents);
    const math = e.roomFaces.map((e => dIY_FACE_COLOR.get(e))).filter((e => !!e));
    n.faceElements = math, a.push(n)
}
const i = [];
for (const e of t.layerOutWallData) {

    const t = e.faceIds.map((e => dIY_FACE_COLOR.get(e))).filter((e => !!e)),
    n = e.auxFacesIds.map((e => dIY_FACE_COLOR.get(e))).filter((e => !!e)),
    math = e.openingFaceIds.map((e => dIY_FACE_COLOR.get(e))).filter((e => !!e)),
    a = new outWallInfo(e.middle, e.direction, e.outerWallSide, t, n, math);
    i.push(a)
}
const s = t.layerCeilingFace.map((e => dIY_FACE_COLOR.get(e))).filter((e => !!e)),
categoryComponentNode = buildingInfo.getInstance(),
l = t.activeLayerIdx  ||  1;
categoryComponentNode.setCurrentLayerIndex(l);
let d = categoryComponentNode.getLayerInfoByLeval(l);
const u = (t.altitude  ||  0) * uNIT_CONVERT_WITH_3D_TOOL,
h = (t.height  ||  2.8) * uNIT_CONVERT_WITH_3D_TOOL;
d ? a.forEach((e => d.addRoomInfo(e))) : (d = new gn(a, u, h), d.setContentDatas(t.allContentDatas), categoryComponentNode.addLayerInfo(l, d)), d.setOutWallInfos(i), d.setCelingFaces(s)
}
static _createRoomInfoElement(e, t, n, dIY_FACE_COLOR) {

    dIY_FACE_COLOR  &&  dIY_FACE_COLOR.textureURI  &&  "texture"   == =  dIY_FACE_COLOR.colorMode  &&  "c53afd8f-6b30-4d1b-8454-0138ff5d7147"   == =  dIY_FACE_COLOR.seekId  &&  delete dIY_FACE_COLOR.seekId;
    const a = dIY_FACE_COLOR ? function(e) {

        if (void 0  ! ==   (null  ==  e ? void 0 : e.color)  ||  void 0  ! ==   (null  ==  e ? void 0 : e.textureURI)) return 16316923   == =  e.color  &&  (e.color = 15790320), e.scaled  ||  (e.tileSize_x  *=  1e3, e.tileSize_y  *=  1e3, e.offsetX  *=  1e3, e.offsetY  *=  1e3, e.scaled = !0), {

            color: e.color,
            texture: e.textureURI,
            rotation: e.rotation,
            tileSizeX: e.tileSize_x,
            tileSizeY: e.tileSize_y,
            offsetX: e.offsetX,
            offsetY: e.offsetY,
            doubleSide: !1,
            polygonOffsetFactor: 2,
            polygonOffset: !0,
            polygonOffsetUnits: 4,
            colorMode: e.colorMode,
            opacity: e.isTransparent ? .99 : 1
        }
}(dIY_FACE_COLOR) : void 0,
i = e.create(math.GrepKeepElement).init(new roomFaceCustomized(n)),
s = dIY_FACE_COLOR;
return s  &&  t.traverse((e => {

    e instanceof math.GFace  &&  (e[symbolDecoratorInfo] = s)
})), i.__isRoomFace = !0, t.enableRenderFeature = !0, i.setGRep(t), i.getGRep().category = categoryRoomElement, a ? i.getGRep().setStyle({

face: a,
line: categoryRoomElement.getStyle().line
}) : i.getGRep().setStyle(categoryRoomElement.getStyle()), t.wireOnlySameAsWhite = !0, t.wireframeStyle = categoryRoomElement.wireframeStyle, i
}
static _addPocketGrep(e, t, n) {

    for (const dIY_FACE_COLOR of e) {

        const e = {

            x: dIY_FACE_COLOR.position.x * uNIT_CONVERT_WITH_3D_TOOL,
            y: dIY_FACE_COLOR.position.y * uNIT_CONVERT_WITH_3D_TOOL,
            categoryRoomElement: dIY_FACE_COLOR.position.categoryRoomElement * uNIT_CONVERT_WITH_3D_TOOL
        },
    a = dIY_FACE_COLOR.loop.map((e => ({

        x: e.x * uNIT_CONVERT_WITH_3D_TOOL,
        y: e.y * uNIT_CONVERT_WITH_3D_TOOL
    }))),
i = t.getProjectedPtBy(new math.math.Vector3(e)),
s = dIY_FACE_COLOR.dx ? new math.math.Vector3(dIY_FACE_COLOR.dx) : t.getUDir(),
categoryComponentNode = dIY_FACE_COLOR.dy ? new math.math.Vector3(dIY_FACE_COLOR.dy) : t.getVDir(),
l = new math.math.Plane(i, s, categoryComponentNode),
d = [];
for (let e = 0; e < a.length; ++e) {

    let t, n;
    e  ! ==   a.length - 1 ? (t = l.getPtAt(a[e]), n = l.getPtAt(a[e + 1]), d.push(new math.math.Line3d(t, n))) : (t = l.getPtAt(a[e]), n = l.getPtAt(a[0]), d.push(new math.math.Line3d(t, n)))
}
d.forEach((e => {

    const t = n.addCurve3d(e);
    t.canPick = !1, t.setStyle({

        line: {

            color: 8947848,
            dotted: !0,
            dashSize: 6,
            gapSize: 6
        }
})
}))
}
}
static _createFaceElement(e, t, n) {

    var dIY_FACE_COLOR;
    const a = new math.GRep,
    i = math.math.Matrix4.makeScale(math.math.Vector3.categoryEdgeElement(), uNIT_CONVERT_WITH_3D_TOOL),
    s = e => {

        const t = e.map((e => math.math.Loader.load(e).transform(i))).map((e => e instanceof math.math.SmoothPoly3d ? e.getSegments() : [e])).flat();
        return t
    },
categoryComponentNode = s(t.contour.outer),
l = t.contour.holes.map((e => s(e)));
l.unshift(categoryComponentNode);
const d = (e => math.math.Loader.load(e).transform(i))(t.surf),
u = new math.math.Tolerance(.001),
h = null   == =  (dIY_FACE_COLOR = math.brep.alg.ShellBuilder.createShell(d, l, u).addShells)  ||  void 0   == =  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR[0].getFaces()[0];
return h  &&  (h.setSameDirWithSurface(t.sameDirWithSurf), a.addNode(new math.GFace(h))), n  &&  t.pocketInfos  &&  d.isPlane()  &&  this._addPocketGrep(t.pocketInfos, d, a), l.forEach((e => {

    e.forEach((e => a.addCurve3d(e).canPick = !1))
})), this._createRoomInfoElement(e, a, rOOM_FACE_TYPE.FLOOR_FACE, t.fpMaterialData)
}
}
class _n extends math.Loader {

    doLoad(e, t) {

        return function(e, t, n, math) {

            function dIY_FACE_COLOR(e) {

                return e instanceof n ? e : new n((function(t) {

                    t(e)
                }))
        }
    return new(n  ||  (n = Promise))((function(n, a) {

        function i(e) {

            try {

                categoryComponentNode(math.next(e))
            } catch (e) {

            a(e)
        }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

let n = e;
n.startsWith("http:")  &&  (n = n.replace("http", "https"));
const dIY_FACE_COLOR = yield Object(math.axios)({

    method: "get",
    url: n,
    responseType: "arraybuffer"
}).catch((e => console.error(e)));
if (!dIY_FACE_COLOR) throw new Error("doLoad error");
const a = this.parse(null  ==  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR.data);
if (t  &&  t.meta) {

    const e = this._getTransformMatrix(a, t.meta);
    for (const t of a) this._applyMatrix(t.vertices, e)
}
return a
}))
}
parse(e) {

    if (!e) return [];
    const t = new DataView(e);
    let n = 0;
    const math = t.getUint32(n, !0);
    n  +=  4;
    const dIY_FACE_COLOR = [];
    for (let a = 0; a < math; ++a) {

        const math = t.getUint32(n, !0);
        n  +=  4;
        const a = new Uint8Array(e, n, math),
        i = String.fromCharCode.apply(null, Array.from(a));
        n  +=  math, n  +=  4 - math % 4;
        const s = t.getUint32(n, !0);
        n  +=  4;
        const categoryComponentNode = t.getUint16(n, !0);
        n  +=  2;
        const l = t.getUint16(n, !0);
        n  +=  2;
        const d = {
        };
    d.vertices = new Float32Array(e, n, 3 * s), n  +=  3 * s * 4, categoryComponentNode  &&  (d.normals = new Float32Array(e, n, 3 * s), n  +=  3 * s * 4), l  &&  (d.uvs = new Float32Array(e, n, 2 * s), n  +=  2 * s * 4);
    const u = d.vertices.length / 3;
    d.indices = new Uint32Array(u);
    for (let e = 0; e < u; e++) d.indices[e] = e;
    d.name = i, dIY_FACE_COLOR.push(d)
}
return dIY_FACE_COLOR
}
_getTransformMatrix(e, t) {

    const n = this._getMeshsBounding(e);
    t.setJsonData("bounding", n);
    const dIY_FACE_COLOR = t.getJsonData("XLength"),
    a = t.getJsonData("YLength"),
    i = t.getJsonData("ZLength"),
    s = n.getSize();
    let categoryComponentNode = 1;
    this._nearlyEquals(s.y, 0) ? this._nearlyEquals(s.x, 0) ? this._nearlyEquals(s.categoryRoomElement, 0)  ||  (categoryComponentNode = a / s.categoryRoomElement) : categoryComponentNode = dIY_FACE_COLOR / s.x : categoryComponentNode = i / s.y, n.min.multiply(categoryComponentNode), n.max.multiply(categoryComponentNode);
    const l = n.getCenter().multiply(-1),
    d = math.math.Matrix4.makeTranslate({

        x: l.x,
        y: l.y,
        categoryRoomElement: l.categoryRoomElement
    }),
u = (new math.math.Matrix4).multiplyScalar(categoryComponentNode),
h = math.math.Matrix4.makeRotate(math.math.Vector3.categoryEdgeElement(), math.math.Vector3.categoryLightBandElement(1), Math.PI / 2);
return h.preMultiply(d).preMultiply(u), h
}
_getMeshsBounding(e) {

    const t = new math.math.Box3;
    for (const n of e) {

        const e = n.vertices,
        dIY_FACE_COLOR = new math.math.Box3;
        for (let t = 0; t < e.length; t  +=  3) dIY_FACE_COLOR.expandByPoint(new math.math.Vector3(e[t], e[t + 1], e[t + 2]));
        t.expandByPoint(dIY_FACE_COLOR.max), t.expandByPoint(dIY_FACE_COLOR.min)
    }
return t
}
_nearlyEquals(e, t, n = 1e-6) {

    return Math.abs(e - t)  <=  n
}
_applyMatrix(e, t) {

    for (let n = 0; n < e.length; n  +=  3) {

        const dIY_FACE_COLOR = new math.math.Vector3(e[n], e[n + 1], e[n + 2]);
        dIY_FACE_COLOR.transform(t), e[n] = dIY_FACE_COLOR.x, e[n + 1] = dIY_FACE_COLOR.y, e[n + 2] = dIY_FACE_COLOR.categoryRoomElement
    }
}
}
class Cn extends math.ResourceCache {

    constructor() {

        super(...arguments), this._meshDataByKey = new Map
    }
clear() {

    this._meshDataByKey.clear()
}
_doSet(e, t, n) {

    this._meshDataByKey.set(e, t), super._doSet(e, t, n)
}
_doGet(e, t) {

    const n = this._meshDataByKey.get(e);
    return n  &&  super._doGet(e, t), n
}
_deleteCache(e) {

    this._meshDataByKey.delete(e)
}
}
var En = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};
let contentElement = class extends math.GrepKeepElement {

    contentElementInit(e) {

        return this._entityId = e, this
    }
getGNodesWhenSelected() {

    const e = new math.GRep;
    math.GBodyUtil.drawBoxGCurves(e, this.getGRep().getBoundingBox());
    const t = [...e.children.map((e => e.geo))];
    return [new math.GCurves(t)]
}
getEntityId() {

    return this._entityId
}
get category() {

    return categoryContentElement
}
};
contentElement = function(e, t, n, math) {

    var dIY_FACE_COLOR, a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i), i
}([Object(math.elementMeta)("ContentElement", math.DBElement, !1)], contentElement);
class importRoomContentUtil {

    static createRoomContentInfoElements(e, t) {

        return En(this, void 0, void 0, (function*() {

            const n = new Set;
            t.forEach((e => {

                const t = {
                };
            e.graphicsData.meshDefs.forEach((e => {

                t[e.meshKey] = e
            })), e.graphicsData.objects.filter((e => (!e.mesh  ||  !t[e.mesh])  &&  e.model)).forEach((e => {

            e.model.startsWith("http:") ? n.add(e.model.replace("http", "https")) : n.add(e.model)
        }))
})), yield Promise.all([...n].map((e => this._getLoader().load(e))));
const math = t.map((t => {

    const n = e.create(contentElement).contentElementInit(t.entityId);
    return this._createContentGRep(t).then((e => n.setGRep(e)))
}));
yield Promise.all(math)
}))
}
static _createContentGRep(e) {

    return En(this, void 0, void 0, (function*() {

        const t = {
        };
    e.graphicsData.meshDefs.forEach((e => {

        t[e.meshKey] = e
    }));
const n = new math.GRep;
return yield Promise.all(e.graphicsData.objects.map((math => this._roomObjectToGRep(math, t, e).then((e => {

    e.isEmpty()  ||  n.addNode(e)
}))))), n
}))
}
static _roomObjectToGRep(e, t, n) {

    return En(this, void 0, void 0, (function*() {

        const dIY_FACE_COLOR = new math.GRep;
        if (e.material  &&  (e.material.opacity = e.material.isTransparent ? .99 : e.material.opacity), e.mesh  &&  t[e.mesh]) {

            const a = t[e.mesh],
            i = Float32Array.from(this._objectToArray(a.vertexPositions, 3 * a.vertexCount)),
            s = Float32Array.from(this._objectToArray(a.vertexNormals, 3 * a.vertexCount)),
            categoryComponentNode = Float32Array.from(this._objectToArray(a.vertexUVs, 2 * a.vertexCount));
            let l = a.indexCount;
            a.meshKey.includes("customized_feature_model")  &&  (l = Object.values(a.faceIndices).length);
            const d = Uint32Array.from(this._objectToArray(a.faceIndices, l)),
            u = this._createGMesh(e.mesh, e.material, i, s, categoryComponentNode, d, 10, n);
            !u[symbolDecoratorInfo]  &&  e.material  &&  (u[symbolDecoratorInfo] = e.material);
            const h = this._getContentMatrix(!1, e.matrixWorld, e.matrixLocal, e.position, e.rotation, e.scale);
            if (h.isIdentity()) dIY_FACE_COLOR.addNode(u);
            else {

                const e = new math.GRep;
                e.addNode(u);
                const t = new math.GRepRef(e, h);
                dIY_FACE_COLOR.addNode(t)
            }
    } else if (e.model) {

    const t = [],
    a = e.model,
    i = yield this._getLoader().load(a, {
    });
for (const math of i)
if ("shadow"  ! ==   math.name  &&  math.vertices  &&  math.normals  &&  math.indices) try {

    const dIY_FACE_COLOR = Float32Array.from(math.vertices),
    a = Float32Array.from(math.normals),
    i = Float32Array.from(math.uvs),
    s = Uint32Array.from(math.indices),
    categoryComponentNode = this._createGMesh(math.name, e.material, dIY_FACE_COLOR, a, i, s, 10, n);
    t.push(categoryComponentNode)
} catch (e) {

console.error("load mesh error", math)
}
const s = this._getContentMatrix(!0, e.matrixWorld, e.matrixLocal, e.position, e.rotation, e.scale);
if (s.isIdentity()) t.forEach((e => dIY_FACE_COLOR.addNode(e)));
else {

    const e = new math.GRep;
    t.forEach((t => e.addNode(t)));
    const n = new math.GRepRef(e, s);
    dIY_FACE_COLOR.addNode(n)
}
}
return dIY_FACE_COLOR
}))
}
static _createGMesh(e, t, n, dIY_FACE_COLOR, a, i, s, categoryComponentNode) {

    var l, d;
    const u = [];
    for (const e of n) u.push(e * s);
    const h = new math.math.Matrix3;
    if (t.diffuseMapUvTransform  &&  h.fromArray(t.diffuseMapUvTransform.elements), !h.isIdentity()) {

        const e = [];
        for (let t = 0; t < a.length; t  +=  2) {

            const n = new math.math.Vector2(a[t], a[t + 1]).transform(h);
            e.push(n.x), e.push(n.y)
        }
    a = Float32Array.from(e)
}
const f = new math.GMesh(Float32Array.from(u), i, dIY_FACE_COLOR, a);
f.keepUV = !0, f.name = e, f.setStyle({

    face: {

        texture: t.texture,
        color: t.color,
        opacity: t.isTransparent ? .99 : t.opacity
    }
});
const g = null   == =  (d = null   == =  (l = categoryComponentNode.meshMaterials)  ||  void 0   == =  l ? void 0 : l[e])  ||  void 0   == =  d ? void 0 : d[0];
return g  &&  (g.scaled  ||  (g.scaled = !0, g.tileSize_x  *=  1e3, g.tileSize_y  *=  1e3), f[symbolDecoratorInfo] = g), f.userData = {

    edgeInvisible: !0
}, f
}
static _objectToArray(e, t) {

    const n = [];
    let math = 0;
    for (; math < t; math++) n.push(e[math]);
    return n
}
static _getContentMatrix(e, t, n, dIY_FACE_COLOR, a, i, s = 10) {

    const categoryComponentNode = new math.math.Matrix4;
    if (t) {

        categoryComponentNode.fromArray(t.elements), n  &&  categoryComponentNode.multiply((new math.math.Matrix4).fromArray(n.elements));
        const e = categoryComponentNode.getTranslation();
        categoryComponentNode.setTranslation(e.multiply(s))
    } else {

    let e = new math.math.Vector3;
    if (dIY_FACE_COLOR  &&  (e = new math.math.Vector3(dIY_FACE_COLOR)), a) {

        const e = math.math.Matrix4.makeRotateFromQuaternion(new math.math.Quaternion(a[0], a[1], a[2], a[3]));
        categoryComponentNode.multiply(e)
    }
if (i) {

    const e = math.math.Matrix4.makeScale(new math.math.Vector3, new math.math.Vector3(i));
    categoryComponentNode.multiply(e)
}
categoryComponentNode.setTranslation(e.multiply(s))
}
if (e) {

    const e = math.math.Matrix4.makeRotateX(math.math.CONST.PI_2);
    categoryComponentNode.multiply(e)
}
return categoryComponentNode
}
static _getLoader() {

    if (!this._contentModelLoader) {

        const e = new Cn;
        this._contentModelLoader = new _n(e)
    }
return this._contentModelLoader
}
}
class importOldFileUtil {

    static importOldFile(e, t) {

        var n;
        return function(e, t, n, math) {

            function dIY_FACE_COLOR(e) {

                return e instanceof n ? e : new n((function(t) {

                    t(e)
                }))
        }
    return new(n  ||  (n = Promise))((function(n, a) {

        function i(e) {

            try {

                categoryComponentNode(math.next(e))
            } catch (e) {

            a(e)
        }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

let dIY_FACE_COLOR;
this._doc = e;
try {

    if (dIY_FACE_COLOR = math.JsonUtil.parse(t), "HswSketchDocument"  ! ==   dIY_FACE_COLOR.Class  &&  "HswSketchDocument"  ! ==   dIY_FACE_COLOR.webCAD.Class) throw new Error("不是老DIY的文档")
} catch (e) {

return void console.error("file format error")
}
if (!dIY_FACE_COLOR) return;
const a = dIY_FACE_COLOR.webCAD  ||  dIY_FACE_COLOR,
i = a.customData.exportTransformMatrix;
if (i) {

    const e = [];
    for (let t = 0; t < i.length; t  +=  4) e.push(i.slice(t, t + 4));
    this._matrix = new math.math.Matrix4(e).inverse(), null   == =  (n = this._matrix)  ||  void 0   == =  n  ||  n.applyScale(math.math.Vector3.categoryEdgeElement(), 10)
} else this._matrix = math.math.Matrix4.makeScale(math.math.Vector3.categoryEdgeElement(), uNIT_CONVERT_WITH_3D_TOOL);
yield Object(math.transact)(e, "解析老文档", (() => {

    this._ParsingDoc(a)
}))
}))
}
static _ParsingDoc(e, t = !1) {

    const n = [];
    if (e) {

        const math = Object.values(e.children);
        for (const e of math) {

            if ("HswSketchGroupDocument"  ! ==   e.Class) continue;
            const math = this._ParsingDoc(e, !0);
            t  &&  n.push(...math)
        }
    for (const e of math) "HswTextDocument"   == =  e.Class ? this._ParsingText(e) : "HswLightSlotDocument"   == =  e.Class ? this._ParsingLightSlots(e) : "HswMoldingDocument"   == =  e.Class  &&  this._ParsingMoldings(e)
}
t  ||  this._ParsingGuideLines(e.guideLines);
const math = this._ParsingFaces(e);
if (t) {

    const e = [];
    for (const t of math) {

        const n = this._doc.create($e).init(t);
        n.regenerateGRep(), e.push(n.id)
    }
e.push(...n), n.push(this._doc.create(diyComponent).init(e, !1).createInstance().id)
} else
for (const e of math) {

    this._doc.create($e).init(e).regenerateFaceAndEdge(e)
}
return n
}
static _ParsingFaces(e) {

    const t = e.vertices,
    n = [],
    dIY_FACE_COLOR = [];
    for (const e of t) {

        const t = new math.math.Vector3({

            x: e[0],
            y: e[1],
            categoryRoomElement: e[2]
        }).transformed(this._matrix);
    n.push(t), dIY_FACE_COLOR.push(new math.brep.Vertex(t))
}
const a = e.polyPlanes,
i = [],
s = [],
categoryComponentNode = [];
for (const e of a) {

    const t = math.math.Vector3.categoryEdgeElement().translated(new math.math.Vector3(e.plane.normal).multiply(-e.plane.constant)).transformed(this._matrix);
    for (const a of e.paths) {

        const e = [],
        l = new math.math.Vector3(a.targetNormal[0], a.targetNormal[1], a.targetNormal[2]).normalize(),
        d = new math.brep.Shell;
        s.push(d);
        for (const t of a.subPaths) {

            for (const e of t.indices) d.addVertex(dIY_FACE_COLOR[e]);
            if (t.smoothMap) {

                const e = new Map;
                Object.keys(t.smoothMap).forEach((n => {

                    const math = n.lastIndexOf(", ");
                    if (math > -1) {

                        const dIY_FACE_COLOR = n.slice(0, math),
                        a = n.slice(math + 1, n.length),
                        i = parseInt(dIY_FACE_COLOR, void 0),
                        s = parseInt(a, void 0),
                        categoryComponentNode = t.smoothMap[n];
                        if (categoryComponentNode.smooth) {

                            let t = e.get(i);
                            t  ||  (t = [], e.set(i, t)), t.push(categoryComponentNode.smoothSegmentInfo.segmentId), t = e.get(s), t  ||  (t = [], e.set(s, t)), t.push(categoryComponentNode.smoothSegmentInfo.segmentId)
                        }
                }
        }));
    for (const [t, n] of e) 2   == =  n.length  &&  n[0]   == =  n[1]  &&  dIY_FACE_COLOR[t].setSmooth(!0)
}
const a = [];
for (let e = 0; e < t.indices.length - 1; ++e) {

    const i = dIY_FACE_COLOR[t.indices[e]],
    s = dIY_FACE_COLOR[t.indices[e + 1]];
    if (!i  ||  !s) continue;
    let categoryComponentNode = !0;
    const l = i.getEdges(),
    u = s.getEdges();
    for (const e of l)
    if (u.some((t => e   == =  t))) {

        const t = new math.brep.Coedge3d(e, i   == =  e.getStartVertex());
        d.addEdge(e), a.push(t), categoryComponentNode = !1;
        break
    }
if (categoryComponentNode) {

    const dIY_FACE_COLOR = new math.math.Line3d(n[t.indices[e]], n[t.indices[e + 1]]),
    categoryComponentNode = new math.brep.Edge(dIY_FACE_COLOR, i, s);
    d.addEdge(categoryComponentNode);
    const l = new math.brep.Coedge3d(categoryComponentNode, !0);
    a.push(l)
}
}
const i = new math.brep.Wire(a);
e.push(i)
}
const u = new math.brep.Face(new math.math.Plane(t, l), !0, e);
d.addFace(u), i.push(u), a.customData.isSmoothFace  &&  categoryComponentNode.push({

    f: u,
    diyComponentNode: a.customData.smoothEdge
})
}
}
const l = new Set;
for (let e = 0; e < categoryComponentNode.length; e++)
if (!l.has(categoryComponentNode[e].diyComponentNode[0]))
for (let t = 0; t < categoryComponentNode.length; t++)
if (t  ! ==   e  &&  categoryComponentNode[e].diyComponentNode[0]   == =  categoryComponentNode[t].diyComponentNode[1]) {

    const n = categoryComponentNode[e].f.getEdges(),
    math = categoryComponentNode[t].f.getEdges(),
    dIY_FACE_COLOR = n.filter((e => math.findIndex((t => t   == =  e)) > -1));
    1   == =  dIY_FACE_COLOR.length  &&  (dIY_FACE_COLOR[0].setSmooth(!0), l.add(categoryComponentNode[t].diyComponentNode[1]));
    break
}
const d = math.brep.alg.mergeShells(i, void 0, !0),
u = new Set(d.deleteShell);
for (let e = s.length - 1; e  >=  0; --e) u.has(s[e])  &&  s.splice(e, 1);
return s
}
static _ParsingText(e) {

    const t = e,
    n = new math.math.Vector3(t.position.x, t.position.y, t.position.categoryRoomElement).transform(this._matrix),
    dIY_FACE_COLOR = new math.math.Vector3(t.textXRay.x, t.textXRay.y, t.textXRay.categoryRoomElement).vecTransform(this._matrix),
    a = new math.math.Vector3(t.textPlane.normal.x, t.textPlane.normal.y, t.textPlane.normal.categoryRoomElement).normalize(),
    i = new math.math.Plane(new math.math.Coordinate3(n, dIY_FACE_COLOR, a.cross(dIY_FACE_COLOR))),
    s = t.textThickness * uNIT_CONVERT_WITH_3D_TOOL,
    categoryComponentNode = new math.math.Vector3(t.boundingPoints.boundLeftTop.x * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundLeftTop.y * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundLeftTop.categoryRoomElement * uNIT_CONVERT_WITH_3D_TOOL),
    l = new math.math.Vector3(t.boundingPoints.boundLeftBottom.x * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundLeftBottom.y * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundLeftBottom.categoryRoomElement * uNIT_CONVERT_WITH_3D_TOOL),
    d = new math.math.Vector3(t.boundingPoints.boundRightTop.x * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundRightTop.y * uNIT_CONVERT_WITH_3D_TOOL, t.boundingPoints.boundRightTop.categoryRoomElement * uNIT_CONVERT_WITH_3D_TOOL);
    this._doc.create(textElement).init(t.textString, "https://3d-resource.oss-diyDeleteUtil-beijing.aliyuncs.com/font/Alibaba-PuHuiTi-Regular.ttf", "阿里巴巴普惠体", i, i.getUVAt(n), 330, s).setProfileSize(new math.math.Vector2(categoryComponentNode.distanceTo(d), l.distanceTo(categoryComponentNode)))
}
static _ParsingGuideLines(e) {

    if (e  &&  e.length)
    for (const t of e) {

        const e = new math.math.Vector3(t.direction).normalize(),
        n = new math.math.Vector3(10 * t.point.x, 10 * t.point.y, 10 * t.point.categoryRoomElement).add(e.multiplied(-10)),
        dIY_FACE_COLOR = new math.math.Vector3(10 * t.point.x, 10 * t.point.y, 10 * t.point.categoryRoomElement).add(e.multiplied(10));
        this._doc.create(guidelineElement).init(n, dIY_FACE_COLOR)
    }
}
static _ParsingLightSlots(e) {

    this._ParsingDoc(e)
}
static _ParsingMoldings(e) {

    this._ParsingDoc(e)
}
}
class drawFaceUtils {

    static drawFace(e, t, n = "") {

        return function(e, t, n, math) {

            function dIY_FACE_COLOR(e) {

                return e instanceof n ? e : new n((function(t) {

                    t(e)
                }))
        }
    return new(n  ||  (n = Promise))((function(n, a) {

        function i(e) {

            try {

                categoryComponentNode(math.next(e))
            } catch (e) {

            a(e)
        }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

const dIY_FACE_COLOR = new math.math.Box3;
t.forEach((e => dIY_FACE_COLOR.union(e.getBoundingBox())));
const a = shellElementUtil.getMergeContextShellEles(e),
i = [];
for (const e of a) dIYModelingUtil.isShellElementIntersectBox(e, dIY_FACE_COLOR)  &&  i.push(e.getBrepShell().clone());
let s;
const categoryComponentNode = yield Object(math.transact)(e, n, (() => {

    const n = math.brep.alg.ShellEdit.addEdges(t, i);
    s = n, s  &&  ((null  ==  s ? void 0 : s.faceSplitMap.size)  ||  (null  ==  s ? void 0 : s.newOuterFaces.length))  &&  dIYModelingUtil.regenerateFaceAndEdges(e, s)
}));
if (categoryComponentNode) return s
}))
}
}
var wn = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};

function Rn(e, t, n, dIY_FACE_COLOR = !1, a, i) {

    const s = [];
    n.forEach((e => {

        const t = e.getGRep();
        (function(e) {

            let t = !1;
            e.traverse((e => {

                t  ||  (t = e.getType()   == =  math.GNODE_TYPE.GRepRef)
            })), e.toRenderNode()
    })(t), t.traverse((e => {

    var t, n, a, i, categoryComponentNode, l, d;
    e.canGpuPick  &&  e.canPick  &&  (e.getType()   == =  math.GNODE_TYPE.GFace  ||  (null   == =  (n = (t = e).getOriginGNode)  ||  void 0   == =  n ? void 0 : n.call(t).getType())   == =  math.GNODE_TYPE.GFace  ||  e[symbolFaceTag]  ||  (null   == =  (categoryComponentNode = null   == =  (i = (a = e).getOriginGNode)  ||  void 0   == =  i ? void 0 : i.call(a))  ||  void 0   == =  categoryComponentNode ? void 0 : categoryComponentNode[symbolFaceTag]) ? s.push(e) : !dIY_FACE_COLOR  ||  e.getType()  ! ==   math.GNODE_TYPE.GEdge  &&  (null   == =  (d = (l = e).getOriginGNode)  ||  void 0   == =  d ? void 0 : d.call(l).getType())  ! ==   math.GNODE_TYPE.GEdge  ||  s.push(e))
}))
}));
const categoryComponentNode = new math.math.Vector3(e),
l = new math.math.Vector3(t),
d = new math.math.Line3d(categoryComponentNode, l, [0, 1]);
let u;
a  &&  !a.isIdentity()  &&  (u = a.inversed());
let h, f, g, p, y = Number.POSITIVE_INFINITY,
m = Number.POSITIVE_INFINITY;
return s.forEach((e => {

    var t, n;
    const a = u ? categoryComponentNode.transformed(u) : categoryComponentNode,
    s = u ? l.vecTransformed(u) : l,
    b = e.getType()   == =  math.GNODE_TYPE.GEdge  ||  (null   == =  (n = (t = e).getOriginGNode)  ||  void 0   == =  n ? void 0 : n.call(t).getType())   == =  math.GNODE_TYPE.GEdge,
    v = b  &&  i ? i : math.math.Tolerance.LENGTH_EPS,
    T = e.intersected(a, v, s);
    if (!T) return;
    const _ = d.getParamAt(T);
    _ < y  &&  (y = _, g = e, p = T), dIY_FACE_COLOR  &&  b  &&  _ < m  &&  (m = _, h = e, f = T)
})), dIY_FACE_COLOR  &&  h  &&  g  &&  h  ! ==   g  &&  m < y + 10 ? {

node: h,
createLightSlotPreviewGNode: f
} : {

node: g,
createLightSlotPreviewGNode: p
}
}

function suckPaveFromGNode(e, t, n) {

    let dIY_FACE_COLOR, a, i;
    if (t.getType()   == =  math.GNODE_TYPE.GNodeRef) {

        const s = t,
        categoryComponentNode = s.getOriginGNode(),
        l = categoryComponentNode.elementId,
        d = e.getElementById(l);
        if (d  &&  d instanceof $e) {

            const e = categoryComponentNode[symbolFaceTag];
            if (!e) return;
            math.DebugWarn.assert("string"  ==  typeof e, "faceTag", "tiansk", "2021-01-05");
            const t = d.getFaceDecoratorByTag(e);
            if (t instanceof diyPaveFaceDecorator) {

                dIY_FACE_COLOR = t;
                const math = d.getBrepShell().getFaceByTag(e);
                if (math  &&  n) {

                    const e = s.getMatrix() ? n.transformed(s.getMatrix().inversed()) : n;
                    i = dIY_FACE_COLOR.getPavePt2d([math], e)
                }
        }
} else a = d
} else a = e.getElementById(t.elementId);
if (!dIY_FACE_COLOR  &&  a  &&  castIMaterialElement(a)) {

    const t = e.getElementById(a.getDecoratorId());
    t instanceof diyPaveFaceDecorator  &&  (dIY_FACE_COLOR = t, a instanceof faceElement  &&  n  &&  (i = dIY_FACE_COLOR.getPavePt2d([a.getBrepFace()], n)))
}
if (dIY_FACE_COLOR  &&  dIY_FACE_COLOR.getMixPave()) return {

    paveDecorator: dIY_FACE_COLOR,
    mixPave: dIY_FACE_COLOR.getMixPave(),
    pos: i  ||  dIY_FACE_COLOR.getMixPave().BBox.getCenter().toXY()
}
}

function attachMaterialToGNode(e, t, n, dIY_FACE_COLOR) {

    return wn(this, void 0, void 0, (function*() {

        let a, i, s;
        if (t.getType()   == =  math.GNODE_TYPE.GNodeRef) {

            const n = t.getOriginGNode(),
            dIY_FACE_COLOR = n.elementId,
            i = e.getElementById(dIY_FACE_COLOR);
            if (i instanceof $e) {

                const e = n[symbolFaceTag];
                math.DebugWarn.assert("string"  ==  typeof e, "faceTag", "tiansk", "2021-01-05"), a = [i, e]
            } else s = i
    } else s = e.getElementById(t.elementId);
return math.Selection.getInstance().clear(), !(s  &&  !castIMaterialElement(s))  &&  (dIY_FACE_COLOR  &&  dIY_FACE_COLOR.patternObj  &&  (i = (new Ue.PatternLoader).load(dIY_FACE_COLOR.patternObj)), "string"  ==  typeof n ? yield math.CataLogManager.getInstance().getProductBySeekId(n): n instanceof math.ElementId  ||  !n.seekId  ||  (yield math.CataLogManager.getInstance().getProductBySeekId(n.seekId).catch((e => {
}))), Object(math.syncTransact)(e, "给gnode赋材质", (() => {

var t;
let dIY_FACE_COLOR;
if (n instanceof math.ElementId) {

    if (dIY_FACE_COLOR = n, !(e.getElementById(n) instanceof iFaceDecorator)) return
} else if ("string"  ==  typeof n) dIY_FACE_COLOR = null   == =  (t = e.getAllElementsByCtor(diyMaterilFaceDecorator).find((e => e.getMaterialId()   == =  n)))  ||  void 0   == =  t ? void 0 : t.id, dIY_FACE_COLOR  ||  (dIY_FACE_COLOR = e.create(diyMaterilFaceDecorator).init(n).id);
else {

    const t = e.create(diyMaterilFaceDecorator);
    t.initTexture(n), dIY_FACE_COLOR = t.id
}
if (a  ||  s  &&  s instanceof faceElement) {

    let t, n, categoryComponentNode;
    if (a) {

        t = [a[0].getBrepShell().getFaceByTag(a[1])];
        const e = a[0].getFaceDecoratorByTag(a[1]);
        e  &&  e instanceof diyPaveFaceDecorator  &&  e.getMtlContinuousFaces()  &&  (t = e.getMtlContinuousFaces().faceTags.map((e => a[0].getBrepShell().getFaceByTag(e))), categoryComponentNode = e)
    } else {

    const math = materialContinuousUtil.getMaterialContinuousFaceEles(e, s.id);
    math.length > 1  &&  (categoryComponentNode = e.getElementById(s.getDecoratorId())), n = e.getElementsByIds(math), t = n.map((e => e.getBrepFace()))
}
if (i  &&  t.every((e => e.getSurface().isPlane()  &&  e.getEdges().every((e => !math.brep.Continuous.ContinuousUtil.isValidSmoothEdge(e)))))) {

    const n = paveInfoUtil.getFacePaveInfo(t),
    math = new Ue.MixPaveApi,
    a = math.createMixPave({

        backgroundMaterial: paveInfoUtil.getBackgroundMaterial()
    });
math.addRegion(a, n, i.clone());
const s = categoryComponentNode  ||  e.create(diyPaveFaceDecorator).init();
s.setMixPave(a), dIY_FACE_COLOR = s.id
}
a ? (t.forEach((e => a[0].setFaceDecorator(e.tag, dIY_FACE_COLOR))), a[0].regenerateGRep()) : n.forEach((e => e.setDecoratorId(dIY_FACE_COLOR)))
} else {

s.setDecoratorId(dIY_FACE_COLOR)
}
diyFaceDecoratorMgr.compressDecorators(e)
})))
}))
}
class Dn {

    static export2DProjection(e, t, n) {

        if (!math.DocumentManager.getInstance().getDocumentByUUID(e)) return;
        const dIY_FACE_COLOR = [];
        n.filter((e => e instanceof dIYElement)).forEach((e => {

            const t = e.collectBrepShells();
            dIY_FACE_COLOR.push(...t)
        }));
    const a = [];
    dIY_FACE_COLOR.forEach((n => {

        const {

            faces: dIY_FACE_COLOR,
            contFaces: i
        } = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(n);
    dIY_FACE_COLOR.forEach((n => {

        if (n.getSurface().isPlane()) {

            if (t.getNorm().isPerpendicular(n.getSurface().getNorm())) return;
            const math = this._calcFace(e, n, t);
            math  &&  a.push(math)
        } else {

        const math = this._calcNonPlaneFace(e, n, t);
        math.length  &&  a.push(...math)
    }
})), i.forEach((n => {

const math = this._calcCFace(e, n, t);
math  &&  a.push(math)
}))
}));
const i = [];
a.forEach((e => {

    e.paths.forEach((({

        paths: e
    }) => {

    i.push(new math.math.Polygon(e))
}))
}));
let s = [];
i.length  &&  (s = math.math.MathAlg.BoolOperateClipper.boolOperateEx(i, 0, []));
const categoryComponentNode = s.map((e => {

    const t = e.getLoops();
    return t.length ? [t[0].toPath()] : []
}));
return {

    items: a,
    unioned: categoryComponentNode
}
}
static _calcFace(e, t, n) {

    const dIY_FACE_COLOR = math.brep.alg.BRepCalculateProject.faceToDiscretePolygons(t, n.getCoord());
    if (0   == =  dIY_FACE_COLOR.length  ||  dIY_FACE_COLOR.length > 1) return;
    const a = dIY_FACE_COLOR[0],
    i = new math.math.Vector3;
    t.getVertexes().forEach((e => i.add(e.getPoint()))), i.multiply(1 / t.getVertexes().length);
    const s = math.math.MathAlg.CalculateDistance.pointToSurfaceSigned(i, n);
    return {

        distance: Math.abs(s),
        area: a.calcArea(),
        normalPathBounds: {

            left: 0,
            top: 0,
            right: 0,
            bottom: 0
        },
    normalPathPerimeter: 0,
    holePathBounds: {

        left: 0,
        top: 0,
        right: 0,
        bottom: 0
    },
holePathPerimeter: 0,
isMolding: !1,
isLightSlot: !1,
isLightBand: !1,
docId: e,
distanceWithDirection: s,
paths: [{

        graphicsPath: "",
        isCopyPath: !1,
        paths: a.toPaths(),
        smoothEdgeSet: []
    }]
}
}
static _calcCFace(e, t, n) {

    const dIY_FACE_COLOR = [],
    a = new Set;
    t.getFaces().forEach((e => {

        e.getVertexes().forEach((e => a.add(e)));
        const t = math.brep.alg.BRepCalculateProject.face(e, n.getCoord());
        Array.isArray(t)  ||  dIY_FACE_COLOR.push(t)
    }));
const i = math.math.MathAlg.BoolOperate2d.union(dIY_FACE_COLOR),
s = new math.math.Vector3;
a.forEach((e => s.add(e.getPoint()))), s.multiply(1 / a.size);
const categoryComponentNode = math.math.MathAlg.CalculateDistance.pointToSurfaceSigned(s, n);
return {

    distance: Math.abs(categoryComponentNode),
    area: i.calcArea(),
    normalPathBounds: {

        left: 0,
        top: 0,
        right: 0,
        bottom: 0
    },
normalPathPerimeter: 0,
holePathBounds: {

    left: 0,
    top: 0,
    right: 0,
    bottom: 0
},
holePathPerimeter: 0,
isMolding: !1,
isLightSlot: !1,
isLightBand: !1,
docId: e,
distanceWithDirection: categoryComponentNode,
paths: [{

        graphicsPath: "",
        isCopyPath: !1,
        paths: i.toPaths(),
        smoothEdgeSet: []
    }]
}
}
static _calcNonPlaneFace(e, t, n) {

    if (t.getSurface().isPlane()  ||  !n.isParellel(math.math.Plane.XOY())) return [];
    const dIY_FACE_COLOR = math.brep.alg.BRepCalculateProject.faceToDiscretePolygons(t, n.getCoord()),
    a = new math.math.Vector3;
    t.getVertexes().forEach((e => a.add(e.getPoint()))), a.multiply(1 / t.getVertexes().length);
    const i = [];
    return dIY_FACE_COLOR.forEach((t => {

        i.push({

            distance: math.math.MathAlg.CalculateDistance.pointToSurface(a, n),
            area: t.calcArea(),
            normalPathBounds: {

                left: 0,
                top: 0,
                right: 0,
                bottom: 0
            },
        normalPathPerimeter: 0,
        holePathBounds: {

            left: 0,
            top: 0,
            right: 0,
            bottom: 0
        },
    holePathPerimeter: 0,
    isMolding: !1,
    isLightSlot: !1,
    isLightBand: !1,
    docId: e,
    distanceWithDirection: math.math.MathAlg.CalculateDistance.pointToSurfaceSigned(a, n),
    paths: [{

            graphicsPath: "",
            isCopyPath: !1,
            paths: t.toPaths(),
            smoothEdgeSet: []
        }]
})
})), i
}
}
var On = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};

function loadMaterial(e) {

    return On(this, void 0, void 0, (function*() {

        const t = [];
        e.doc.sort(((e, t) => ("DiyPaveFaceDecorator"   == =  e._ctor_ ? 0 : 1) - ("DiyPaveFaceDecorator"   == =  t._ctor_ ? 0 : 1)));
        for (const n of e.doc) "DiyMaterilFaceDecorator"   == =  n._ctor_  &&  n.materialId  &&  t.push(math.CataLogManager.getInstance().getProductBySeekId(n.materialId));
        yield Promise.all(t)
    }))
}

function Bn(e, t, n, dIY_FACE_COLOR) {

    var a;
    const i = [],
    s = e.getBrepShell();
    let categoryComponentNode = 1;
    if (!n.isIdentity()) {

        const e = n.decomposeTRS();
        e.length  &&  !math.math.MathUtil.isNearlyEqual(e[2].getScale().x, 1)  &&  (categoryComponentNode = e[2].getScale().x)
    }
s.getEdges().forEach((e => i.push({

    path: dIY_FACE_COLOR + e.tag,
    type: "edge",
    length: e.getCurve().getLength() * t * categoryComponentNode
})));
for (const math of s.getFaces()) {

    const s = e.getFaceDecoratorByTag(math.tag);
    let l, d;
    if (s  &&  s instanceof diyPaveFaceDecorator) l = {

        mixPave: s.getMixPave(),
        outline: s.facePaveInfoCache ? {

            outer: s.facePaveInfoCache.outer,
            holes: s.facePaveInfoCache.holes
        } : void 0,
    continuousFaceTags: null   == =  (a = s.getMtlContinuousFaces())  ||  void 0   == =  a ? void 0 : a.faceTags
};
else if (s  &&  s instanceof diyMaterilFaceDecorator) {

    const e = s.getMaterialMeta();
    e  &&  (l = {

        seekId: e.seekId,
        categoryType: e.categoryId,
        disPlayName: e.name,
        textureUrl: e.textureURI,
        color: e.useColor ? e.blendColor : e.color,
        size: e.tileSizeX  &&  e.tileSizeY ? [e.tileSizeX, e.tileSizeY] : void 0
    })
}
const u = math.getSurface();
if (u.isPlane()) {

    d = {

        math: u.getOrigin().transformed(n).multiply(t).toXYZ(),
        n: u.getNorm().vecTransformed(n).normalize().toXYZ()
    }
}
i.push({

    path: dIY_FACE_COLOR + math.tag,
    type: "face",
    facePlane: d,
    fullArea: math.calcArea() * t * t * categoryComponentNode * categoryComponentNode,
    validArea: math.calcAreaForOutWire() * t * t * categoryComponentNode * categoryComponentNode,
    decoratorInfo: l
})
}
return i
}

function Fn(e, t, n, dIY_FACE_COLOR) {

    let a = 1;
    if (!n.isIdentity()) {

        const e = n.decomposeTRS();
        e.length  &&  !math.math.MathUtil.isNearlyEqual(e[2].getScale().x, 1)  &&  (a = e[2].getScale().x)
    }
const i = e.getBoundingBox(),
s = e.getPath().map((e => e.transformed(n))),
categoryComponentNode = s.map((e => {

    const t = e.discrete();
    return t.pop(), t
})).flat();
categoryComponentNode.push(s[s.length - 1].getEndPt()), categoryComponentNode.map((e => e.multiply(t)));
const l = s.reduce(((e, n) => e + n.getLength() * t), 0);
let d, u = 0,
h = 0,
f = "molding";
e instanceof lightSlotElement  &&  (u = e.getWidth(), h = e.getHeight(), f = "lightslot"), e instanceof moldingElement  &&  (u = e.getProfileWidth(), h = e.getProfileHeight(), f = "molding"), e instanceof lightBandElement  &&  (u = e.getWidth(), f = "lightband"), u  *=  t * a, h  *=  t * a;
const g = e.getDoc().getElementById(e.getDecoratorId());
if (g  &&  g instanceof diyMaterilFaceDecorator) {

    const e = g.getMaterialMeta();
    e  &&  (d = {

        seekId: e.seekId,
        categoryType: e.categoryId,
        disPlayName: e.name,
        textureUrl: e.textureURI,
        color: e.useColor ? e.blendColor : e.color,
        size: e.tileSizeX  &&  e.tileSizeY ? [e.tileSizeX, e.tileSizeY] : void 0
    })
}
return {

    path: dIY_FACE_COLOR + e.id.toString(),
    type: f,
    height: h,
    width: u,
    length: l,
    size: i.getSize().multiply(t * a).toArray3(),
    seekId: e instanceof moldingElement ? e.getStyleSeekId() : void 0,
    decoratorInfo: d,
    pathPts: categoryComponentNode
}
}

function kn(e, t, n, math) {

    const dIY_FACE_COLOR = e.filter((e => !(e instanceof diyInstance))),
    a = e.filter((e => e instanceof diyInstance)),
    i = function(e, t, n, math) {

        const dIY_FACE_COLOR = [],
        a = e.filter((e => e instanceof $e));
        for (const e of a) Bn(e, t, n, math).forEach((e => dIY_FACE_COLOR.push(e)));
        const i = e.filter((e => e instanceof moldingElementBase));
        for (const e of i) dIY_FACE_COLOR.push(Fn(e, t, n, math));
        return dIY_FACE_COLOR
    }(dIY_FACE_COLOR, t, n, math);
for (const e of a) {

    kn(e.getComponent().getChildren(), t, n.multiplied(e.getMatrix()), math + e.id.toString() + "/").forEach((e => i.push(e)))
}
return i
}
var Nn = function(e, t, n, math) {

    function dIY_FACE_COLOR(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, a) {

    function i(e) {

        try {

            categoryComponentNode(math.next(e))
        } catch (e) {

        a(e)
    }
}

function s(e) {

    try {

        categoryComponentNode(math.throw(e))
    } catch (e) {

    a(e)
}
}

function categoryComponentNode(e) {

    e.done ? n(e.value) : dIY_FACE_COLOR(e.value).then(i, s)
}
categoryComponentNode((math = math.apply(e, t  ||  [])).next())
}))
};
class dmDiyApi {

    static init(e, t, n) {

        this._initialized  ||  (math.Catalog.setMtopRegisterFunc(e), t  &&  (math.Catalog.config.tenant = t), n  &&  (math.Catalog.config.language = n), this._initialized = !0)
    }
static registerGetProductById(e) {

    math.Catalog.regiterGetProductById(e)
}
static existDocument(e) {

    return !!math.DocumentManager.getInstance().getDocumentByUUID(e)
}
static openDocument(e, t, n = !1) {

    return Nn(this, void 0, void 0, (function*() {

        const dIY_FACE_COLOR = "string"  ==  typeof e ? math.JsonUtil.parse(e) : e,
        a = dIY_FACE_COLOR.docUUID,
        i = math.DocumentManager.getInstance().getDocumentByUUID(a);
        if (i) {

            if (!n) return i.getUUID();
            this.closeDocument(a)
        }
    yield loadMaterial(dIY_FACE_COLOR).catch((e => console.error(e)));
    const s = yield math.DocumentManager.getInstance().openDocument(dIY_FACE_COLOR).catch((e => console.error(e)));
    if (s) return t  &&  (s._unitConvert = t), null  ==  s  ||  s.transactionMgr.setMaxUndoStackSize(3), this.clearTransaction(s), t  &&  (s._unitConvert = t), null  ==  s ? void 0 : s.getUUID()
}))
}
static openDocumentSync(e, t, n = !1) {

    const dIY_FACE_COLOR = "string"  ==  typeof e ? math.JsonUtil.parse(e) : e,
    a = dIY_FACE_COLOR.docUUID,
    i = math.DocumentManager.getInstance().getDocumentByUUID(a);
    if (i) {

        if (!n) return i.getUUID();
        this.closeDocument(a)
    }
const s = math.DocumentManager.getInstance().createMainDocument(dIY_FACE_COLOR.documentName, dIY_FACE_COLOR.docUUID);
if (new math.DocSaver(s).syncLoad(dIY_FACE_COLOR)) return t  &&  (s._unitConvert = t), null  ==  s ? void 0 : s.getUUID()
}
static closeDocument(e) {

    return math.DocumentManager.getInstance().closeDocument(e)
}
static dumpDocument(e) {

    const t = math.DocumentManager.getInstance().getDocumentByUUID(e);
    return JSON.stringify(dumpDIYDoc(t))
}
static createDocument(e = "new-doc") {

    const t = math.DocumentManager.getInstance().createMainDocument(e);
    return JSON.stringify(new math.DocSaver(t).dump())
}
static clearTransaction(e) {

    const t = e.transactionMgr._rootNode;
    t.undoList = [], t.redoList = []
}
static getFirstLevelInstanceMetaData(e, t = 1) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"), [];
    const dIY_FACE_COLOR = n._unitConvert  ||  t,
    a = n.getAllElementsByCtor().filter((e => e.visible  &&  e.internalVisible)),
    i = a.filter((e => e instanceof diyInstance  &&  !e.getParent())),
    s = a.filter((e => this._isFirstLevelElement(e))),
    categoryComponentNode = i.map((e => this._getInstanceMeta(e, e.getGRep().getBoundingBox(), e.getContentTypeStr(), dIY_FACE_COLOR)));
    if (s.length) {

        const e = new math.math.Box3;
        s.forEach((t => e.union(t.getGRep().getBoundingBox())));
        const t = n.getAllElementsByCtor(userDataUE);
        let a = "";
        t.length  &&  (a = t[0].db.getJsonData("defaultContentTypeStr")  ||  ""), categoryComponentNode.push(this._getInstanceMeta(void 0, e, a, dIY_FACE_COLOR))
    }
return categoryComponentNode
}
static getGussetMaterials(e) {

    const t = new Map,
    n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"), t;
    const dIY_FACE_COLOR = n.getAllElementsByCtor().filter((e => e.isElementVisible())),
    a = dIY_FACE_COLOR.filter((e => e instanceof diyInstance  &&  !e.getParent())),
    i = dIY_FACE_COLOR.filter((e => e instanceof faceElement)),
    s = (e, t, n, dIY_FACE_COLOR) => {

        if (!t  ||  !(t instanceof diyPaveFaceDecorator)  ||  !paveInfoUtil.isGusset(t.getMixPave())  ||  t.getMtlContinuousFaces()) return;
        const a = paveInfoUtil.getFacePaveInfo([e]),
        i = math.math.Matrix4.makeScale(new math.math.Vector3, .001).multiply(dIY_FACE_COLOR  ||  new math.math.Matrix4).multiply(a.paveTo3dMatrix);
        return {

            mixpaint: {

                faceId: n ? `${
                    n.join("/")
                }/${
                e.tag
            }` : e.tag,
        mixPave: t.getMixPave()
    },
paveTo3dMatrix: i.toArray()
}
},
categoryComponentNode = (e, n, math) => {

    const dIY_FACE_COLOR = math.multiplied(e.getMatrix()),
    a = n.concat([e.id.asInt()]),
    i = e.getComponent();
    for (const e of i.getChildren())
    if (e.category   == =  categoryShellElement)
    for (const n of e.getBrepShell().getFaces()) {

        const math = e.getFaceDecoratorByTag(n.tag),
        i = s(n, math, a, dIY_FACE_COLOR);
        i  &&  t.set(i.mixpaint.faceId, i)
    } else e.category   == =  categoryDiyInstance  &&  categoryComponentNode(e, a, dIY_FACE_COLOR)
};
for (const e of i) {

    const math = n.getElementById(e.getDecoratorId()),
    dIY_FACE_COLOR = s(e.getBrepFace(), math);
    dIY_FACE_COLOR  &&  t.set(dIY_FACE_COLOR.mixpaint.faceId, dIY_FACE_COLOR)
}
for (const e of a) categoryComponentNode(e, [], new math.math.Matrix4);
return t
}
static savePaveInfo(e, t, n) {

    const math = JSON.parse(e),
    dIY_FACE_COLOR = math.doc.find((e => "DiyPaveFaceDecorator"   == =  e._ctor_  &&  e.id.id   == =  t));
    if (dIY_FACE_COLOR) {

        dIY_FACE_COLOR.mixPaveDoc = JSON.stringify(n.dump());
        for (const [e, t] of paveInfoUtil.getPaveRefDatas(n)) math.paveRefDatas.findIndex((t => t[0]   == =  e)) < 0  &&  math.paveRefDatas.push([e, t]);
        return JSON.stringify(math)
    }
}
static updatePaveInfo(e, t) {

    return Nn(this, void 0, void 0, (function*() {

        const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
        n ? yield Object(math.transact)(n, "铺贴信息迁移", (() => {

            paveInfoUtil.migrateFacePaves(n.getAllElementsByCtor(), t)
        })): console.warn("文档未打开")
}))
}
static getGraphicsData(e, t, n) {

    const dIY_FACE_COLOR = [],
    a = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!a) return console.warn("文档未打开"), dIY_FACE_COLOR;
    const i = a._unitConvert  ||  1;
    let s = [];
    return s = n ? a.filterElements((e => e instanceof dIYElement)) : t ? a.getElementsByIds(t) : a.filterElements((e => this._isFirstLevelElement(e))), s = s.filter((e => e.isElementVisible())), s.forEach((e => {

        const t = e.getGRep().toRenderNode(),
        n = {

            meshInfo: [],
            matInfo: [],
            edgeInfo: []
        };
    t.traverse((e => {

        var t, dIY_FACE_COLOR, s, categoryComponentNode, l, d, u, h, f, g, p, y, m;
        if (e.type   == =  math.EN_RNODE_TYPE.MESH) {

            if (!(null   == =  (t = e.gnode)  ||  void 0   == =  t ? void 0 : t.visible)) return;
            const m = e.globalMatrix,
            b = e.gnode;
            let v, T = e.globalID.toString();
            if (b  &&  b.getType()   == =  math.GNODE_TYPE.GFace) T = b.geo.tag, v = b[symbolDecoratorInfo];
            else if (b  &&  b.getType()   == =  math.GNODE_TYPE.GMesh) T = b[symbolFaceTag]  ||  T, v = b[symbolDecoratorInfo];
            else if (b  &&  b.getType()   == =  math.GNODE_TYPE.GNodeRef) {

                const e = b.getOriginGNode();
                v = e[symbolDecoratorInfo];
                let t = b.getElementPath();
                t = t.filter((e => {

                    var t;
                    return (null   == =  (t = a.getElementById(e))  ||  void 0   == =  t ? void 0 : t.category)   == =  categoryDiyInstance
                })), e.getType()   == =  math.GNODE_TYPE.GFace  &&  (T = `${
                t.join("/")
            }/${
            e.geo.tag
        }`)
}
let _ = e.getVerts();
m  &&  (_ = this._transformArrays(_, m)), _ = _.map((e => e * i));
const C = new Uint32Array(e.getIndices());
let E = e.getNormals();
if (m  &&  (E = this._transformArrays(E, m, !0, !0), m.isMirror()  &&  C.length  >=  3  &&  E.length  >=  3  &&  this._needChangeMeshIndex(_, C, E)))
for (let e = 0; e < C.length; e  +=  3) {

    const t = C[e + 1];
    C[e + 1] = C[e + 2], C[e + 2] = t
}
const x = e.getUVs(),
S = {

    type: math.EN_RNODE_TYPE.MESH,
    verts: _,
    indices: C,
    normals: E,
    uvs: x,
    id: T
};
(null   == =  (dIY_FACE_COLOR = e.userData)  ||  void 0   == =  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR.isLightBandFace)  &&  (S.isLightBandFace = !0, b  &&  b.getType()   == =  math.GNODE_TYPE.GNodeRef ? S.eleId = b.getOriginGNode().elementId.asInt() : S.eleId = b.elementId.asInt());
let I, P = 0;
(null   == =  (s = e.userData)  ||  void 0   == =  s ? void 0 : s.isMoldingFace)  &&  (P = (null   == =  (categoryComponentNode = e.userData)  ||  void 0   == =  categoryComponentNode ? void 0 : categoryComponentNode.normalTileSizeY) * i  ||  1), n.meshInfo.push(S), e.style.face  &&  (I = {

    seekId: (null   == =  (l = e.userData)  ||  void 0   == =  l ? void 0 : l.seekId)  ||  this._getDecoratorId(a, v),
    color: e.style.face.color,
    colorMode: e.style.face.colorMode,
    textureURI: e.style.face.texture,
    rotation: e.style.face.rotation,
    tileSize_x: (null  ! ==   (d = e.style.face.tileSizeX)  &&  void 0  ! ==   d ? d : 0) * i  ||  void 0,
    tileSize_y: (null  ! ==   (u = e.style.face.tileSizeY)  &&  void 0  ! ==   u ? u : 0) * i  ||  void 0,
    normalTileSizeY: P,
    paveMethod: null   == =  (h = e.style.face)  ||  void 0   == =  h ? void 0 : h.paveMethod,
    offsetX: (null  ! ==   (f = e.style.face.offsetX)  &&  void 0  ! ==   f ? f : 0) * i,
    offsetY: (null  ! ==   (g = e.style.face.offsetY)  &&  void 0  ! ==   g ? g : 0) * i,
    scaleX: null  ! ==   (p = e.style.face.scaleX)  &&  void 0  ! ==   p ? p : 1,
    scaleY: null  ! ==   (y = e.style.face.scaleY)  &&  void 0  ! ==   y ? y : 1,
    normalTexture: e.style.face.normalMap,
    isTransparent: !!(e.style.face.opacity  &&  e.style.face.opacity < 1)
}), n.matInfo.push(I)
} else if (e.type   == =  math.EN_RNODE_TYPE.EDGE) {

if (!(null   == =  (m = e.gnode)  ||  void 0   == =  m ? void 0 : m.visible)) return;
const t = e.globalMatrix,
dIY_FACE_COLOR = e.points;
let a = [],
s = e.gnode;
if (s.getType()   == =  math.GNODE_TYPE.GNodeRef  &&  (s = s.getOriginGNode()), s  &&  s.getType()   == =  math.GNODE_TYPE.GEdge  &&  s.geo.getCurve().getType()  ! ==   math.math.EN_GEO_ELEMENT_TYPE.EN_LINE_3D)
for (const e of dIY_FACE_COLOR) {

    const t = [];
    e.forEach(((n, math) => {

        t.push(n), 0  ! ==   math  &&  math  ! ==   e.length - 1  &&  t.push(n)
    })), a.push(t)
} else a = dIY_FACE_COLOR;
a = a.map((e => e.map((e => {

    const n = e.clone();
    return t  &&  n.transform(t), n.x  *=  i, n.y  *=  i, n.categoryRoomElement  *=  i, n
})))), n.edgeInfo.push({

points: a,
id: e.globalID.toString()
})
}
})), (n.meshInfo  ||  n.edgeInfo)  &&  dIY_FACE_COLOR.push(n)
})), dIY_FACE_COLOR
}
static getBreps(e, t, n, dIY_FACE_COLOR) {

    const a = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!a) return void console.warn("文档未打开");
    let i = [];
    i = t ? a.filterElements((e => e instanceof dIYElement)) : n ? a.getElementsByIds(n) : a.filterElements((e => this._isFirstLevelElement(e))), i = i.filter((e => e.isElementVisible()  &&  e instanceof dIYElement));
    const s = new Set;
    i.forEach((e => {

        e instanceof interactiveBrepElement ? s.add(e.getShellElement()) : s.add(e)
    }));
const categoryComponentNode = math.math.Matrix4.makeScale(math.math.Vector3.categoryEdgeElement(), dIY_FACE_COLOR  ||  1);
return [...s].map((e => {

    try {

        let t = e.collectBrepShells();
        return t = t.map((e => e.clone().transform(categoryComponentNode))), {

            shells: t,
            eId: e.id.asInt()
        }
} catch (t) {

return {

    shells: [],
    eId: e.id.asInt()
}
}
})).filter((e => e.shells.length))
}
static getBrepsWithPave(e, t, n) {

    const dIY_FACE_COLOR = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!dIY_FACE_COLOR) return void console.warn("文档未打开");
    let a = [];
    a = t ? dIY_FACE_COLOR.filterElements((e => e instanceof dIYElement)) : n ? dIY_FACE_COLOR.getElementsByIds(n) : dIY_FACE_COLOR.filterElements((e => this._isFirstLevelElement(e))), a = a.filter((e => e.isElementVisible()  &&  e instanceof dIYElement));
    const i = new Set;
    return a.forEach((e => {

        e instanceof interactiveBrepElement ? i.add(e.getShellElement()) : i.add(e)
    })), [...i].map((e => {

    try {

        return e.collectPavedBrepShells()
    } catch (e) {

    return []
}
})).flat()
}
static export2DProjection(e, t, n) {

    const dIY_FACE_COLOR = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!dIY_FACE_COLOR) return void console.warn("文档未打开");
    let a = [];
    a = n ? dIY_FACE_COLOR.getElementsByIds(n) : dIY_FACE_COLOR.filterElements((e => e instanceof diyComponentNode  &&  !(e instanceof diyInstance)  &&  e.isOrphan())), a = a.filter((e => e.isElementVisible()));
    const i = dIY_FACE_COLOR._unitConvert  ||  1,
    s = new math.math.Plane(t.getOrigin().multiply(1 / i), t.getUDir(), t.getVDir()),
    categoryComponentNode = Dn.export2DProjection(e, s, a);
    if (i) {

        const e = [];
        null  ==  categoryComponentNode  ||  categoryComponentNode.unioned.forEach((t => t.forEach((t => e.push(...t))))), null  ==  categoryComponentNode  ||  categoryComponentNode.items.forEach((({

            paths: t
        }) => {

        t.forEach((({

            paths: t
        }) => e.push(...t.flat())))
})), e.forEach((e => {

e.x  *=  i, e.y  *=  i
}))
}
return categoryComponentNode
}
static deleteFirstLevelInstance(e, t) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return void console.warn("文档未打开");
    const dIY_FACE_COLOR = n.getAllElementsByCtor().filter((e => e instanceof diyComponentNode  &&  !e.getParent())),
    a = dIY_FACE_COLOR.filter((e => e instanceof diyInstance)),
    i = dIY_FACE_COLOR.filter((e => !(e instanceof diyInstance))),
    s = new Set;
    for (const e of t)
    if (e) {

        const t = a.findIndex((t => t.id.asInt()   == =  e));
        t > -1  &&  s.add(a[t])
    } else i.forEach((e => s.add(e)));
Object(math.syncTransact)(n, "删除组合", (() => {

    diyDeleteUtil.deleteDiyComponentNodes(n, Array.from(s))
}))
}
static dumpFirstLevelInstance(e, t) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"), "";
    const dIY_FACE_COLOR = n.getAllElementsByCtor().filter((e => e instanceof diyComponentNode  &&  !e.getParent())),
    a = dIY_FACE_COLOR.filter((e => e instanceof diyInstance)),
    i = dIY_FACE_COLOR.filter((e => !(e instanceof diyInstance))),
    s = new Set;
    if (t) {

        const e = a.findIndex((e => e.id.asInt()   == =  t));
        e > -1  &&  (s.add(a[e]), this._getAllDependentEles(n, a[e]).forEach((e => s.add(e))))
    } else i.forEach((e => {

    s.add(e), this._getAllDependentEles(n, e).forEach((e => s.add(e)))
}));
const categoryComponentNode = math.DocSaver.dumpEmptyDoc();
return categoryComponentNode.birthVersion = n.getBirthVersion(), categoryComponentNode.doc = Array.from(s).filter((e => e.shouldSave())).map((e => Object.assign({

    _ctor_: e.constructor._meta_.ctor
}, e.db.dump()))), categoryComponentNode.paveRefDatas = paveInfoUtil.getAllPaveRefDatasFromDecorator(Array.from(s).filter((e => e instanceof diyPaveFaceDecorator))), JSON.stringify(categoryComponentNode)
}
static dumpInstanceData(e, t) {

    const n = t.getBoundingBox(),
    dIY_FACE_COLOR = t.getContentTypeStr(),
    a = this._getInstanceMeta(t, n, dIY_FACE_COLOR, .001),
    i = {

        model3d: (() => {

            const n = new Set;
            n.add(t), this._getAllDependentEles(e, t).forEach((e => n.add(e)));
            const dIY_FACE_COLOR = math.DocSaver.dumpEmptyDoc();
            return dIY_FACE_COLOR.birthVersion = e.getBirthVersion(), dIY_FACE_COLOR.doc = Array.from(n).filter((e => e.shouldSave())).map((e => Object.assign({

                _ctor_: e.constructor._meta_.ctor
            }, e.db.dump()))), dIY_FACE_COLOR.paveRefDatas = paveInfoUtil.getAllPaveRefDatasFromDecorator(Array.from(n).filter((e => e instanceof diyPaveFaceDecorator))), JSON.stringify(dIY_FACE_COLOR)
    })(),
modelInfo: {

    unit: "mm",
    XLength: a.xLength,
    YLength: a.yLength,
    ZLength: a.zLength,
    scale: [1, 1, 1],
    rotation: [0, 0, 0],
    pos: a.originPos
}
};
return {

    box: n,
    contentTypeStr: dIY_FACE_COLOR,
    freeData: i,
    isComponentIns: t.getComponent().allowMultInstance()
}
}
static loadResource(e) {

    var t;
    return Nn(this, void 0, void 0, (function*() {

        const n = math.JsonUtil.parse(e);
        if (!(null   == =  (t = n.doc)  ||  void 0   == =  t ? void 0 : t.length)) return;
        const dIY_FACE_COLOR = [],
        a = new Set;
        for (const e of n.doc) "DiyMaterilFaceDecorator"   == =  e._ctor_ ? e.materialId  &&  dIY_FACE_COLOR.push(math.CataLogManager.getInstance().getProductBySeekId(e.materialId)) : "TextElement"   == =  e._ctor_  &&  a.add(e.textFont);
        a.forEach((e => dIY_FACE_COLOR.push(textProfileUtil.getInstance().loadTextFont(e)))), yield Promise.all(dIY_FACE_COLOR)
    }))
}
static importDocSync(e, t, n) {

    var dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d;
    const u = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!u) return void console.warn("文档未打开");
    const h = math.JsonUtil.parse(t);
    if (!(null   == =  (dIY_FACE_COLOR = h.doc)  ||  void 0   == =  dIY_FACE_COLOR ? void 0 : dIY_FACE_COLOR.length)) return;
    {

        const e = u.idPool.genStableId().asInt(),
        t = h.doc.map((e => e.id.id)),
        n = {
        };
    let math = 1;
    t.sort(((e, t) => e - t)).forEach((t => {

        n[t]  ||  (n[t] = e + math, math++)
    }));
for (const e of h.doc) e.id.id = null  ! ==   (a = n[e.id.id])  &&  void 0  ! ==   a ? a : 0, e.parentId  &&  (e.parentId.id = null  ! ==   (i = n[e.parentId.id])  &&  void 0  ! ==   i ? i : 0), "DIYShellElement"   == =  e._ctor_ ? null   == =  (s = e.faceTagToDecoratorIdMap)  ||  void 0   == =  s  ||  s.forEach((e => {

    var t;
    e[1].id  >=  0  &&  (e[1].id = null  ! ==   (t = n[e[1].id])  &&  void 0  ! ==   t ? t : 0)
})) : "DiyInstance"   == =  e._ctor_ ? e.componentId.id = null  ! ==   (categoryComponentNode = n[e.componentId.id])  &&  void 0  ! ==   categoryComponentNode ? categoryComponentNode : 0 : "ParametricShape"   == =  e._ctor_  ||  "TextElement"   == =  e._ctor_  ||  "LightSlotElement"   == =  e._ctor_  ||  "LightBandElement"   == =  e._ctor_  ||  "MoldingElement"   == =  e._ctor_ ? e.materialId  &&  (e.materialId.id = null  ! ==   (l = n[e.materialId.id])  &&  void 0  ! ==   l ? l : 0) : "DiyComponent"   == =  e._ctor_ ? e.childrenIds = e.childrenIds.filter((e => e  >=  0)).map((e => {

var t;
return null  ! ==   (t = n[e])  &&  void 0  ! ==   t ? t : 0
})) : "DiyMaterilFaceDecorator"   == =  e._ctor_  ||  "DiyPaveFaceDecorator"   == =  e._ctor_  &&  e.continuousFaceParentId  &&  (e.continuousFaceParentId.id = null  ! ==   (d = n[e.continuousFaceParentId.id])  &&  void 0  ! ==   d ? d : 0)
}
const f = new math.DocSaver(u).import(h);
if (!f.length) return;
const g = f.filter((e => e instanceof diyPaveFaceDecorator)),
p = f.filter((e => e instanceof $e));
n ? g.length  &&  Object(math.syncTransact)(u, "update pave", (() => {

    p.forEach((e => {

        e.refreshMaterial()
    }))
})) : Object(math.syncTransact)(u, "clear pave", (() => {

u.deleteElementsById(...g.map((e => e.id))), p.forEach((e => {

    e.setFaceTagToDecoratorIdMap(e.getFaceTagToDecoratorIdMap()), e.regenerateGRep()
}))
}));
const y = f.filter((e => e instanceof diyComponentNode  &&  !e.getParent())),
m = y.filter((e => e instanceof diyInstance)),
b = y.filter((e => !(e instanceof diyInstance)));
let v;
return Object(math.syncTransact)(u, "copy and delete instance", (() => {

    let e;
    if (m.length) e = m[0];
    else if (b.length) {

        e = u.create(diyComponent).init(b.map((e => e.id)), !1).createInstance();
        const t = [];
        b.filter((e => e instanceof $e)).forEach((e => t.push(...e.getInteractiveFaceIds(), ...e.getInteractiveEdgeIds()))), u.deleteElementsById(...t)
    }
e  &&  (v = e.copy(), diyDeleteUtil.deleteInstances(u, e.id))
})), null  ==  v ? void 0 : v.id.asInt()
}
static importDoc(e, t, n) {

    return Nn(this, void 0, void 0, (function*() {

        if (math.DocumentManager.getInstance().getDocumentByUUID(e)) return yield this.loadResource(t), this.importDocSync(e, t, n);
        console.warn("文档未打开")
    }))
}
static copyFirstLevelInstances(e, t) {

    return Nn(this, void 0, void 0, (function*() {

        const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
        if (!n) return console.warn("文档未打开"), [];
        const dIY_FACE_COLOR = [];
        return yield Object(math.transact)(n, "复制一级组合", (() => {

            for (let e = 0; e < t.length; e++) {

                const math = t[e];
                if (math) {

                    const e = n.getElementById(math);
                    dIY_FACE_COLOR.push(null  ==  e ? void 0 : e.copy())
                } else {

                const e = n.filterElements((e => this._isFirstLevelElement(e))).map((e => e.id)),
                t = componentUtil.copyElementsToComponentWithoutTransact(n, e, !1);
                dIY_FACE_COLOR.push(t)
            }
    }
})), dIY_FACE_COLOR.map((e => null  ==  e ? void 0 : e.id.asInt()))
}))
}
static transformInstances(e, t) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    return n ? (Object(math.syncTransact)(n, "api 变换", (() => {

        for (const e of t) {

            const t = e.matrix;
            if (t.isIdentity()) continue;
            const dIY_FACE_COLOR = math.math.Matrix4.makeScale(new math.math.Vector3, 1e3),
            a = math.math.Matrix4.makeScale(new math.math.Vector3, .001);
            let i = [];
            i = e.id ? n.getElementsByIds([e.id]) : n.filterElements((e => e instanceof diyComponentNode  &&  !(e instanceof diyInstance)  &&  e.isOrphan())), i = i.filter((e => e.isElementVisible())), dIYModelingUtil.transformElements(n, i, dIY_FACE_COLOR.multiply(t).multiply(a), !1)
        }
})), !0) : (console.warn("文档未打开"), !1)
}
static isComponentInstance(e, t) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"), !1;
    if (void 0  ! ==   t) {

        const e = n.getElementById(t);
        return !!e  &&  e.getComponent().allowMultInstance()
    }
return !1
}
static suckPaveInfo(e, t, n, dIY_FACE_COLOR, a) {

    const i = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!i) return void console.warn("文档未打开");
    let s;
    s = void 0   == =  t ? i.filterElements((e => this._isFirstLevelElement(e)  &&  !!castIMaterialElement(e))) : i.getElementsByIds([t]);
    const categoryComponentNode = Rn(n, dIY_FACE_COLOR, s, !1, a);
    if (!categoryComponentNode.node) return;
    const l = suckPaveFromGNode(i, categoryComponentNode.node, categoryComponentNode.createLightSlotPreviewGNode);
    return l ? {

        mixPaveObj: l.mixPave.dump(),
        pos: l.pos
    } : void 0
}
static attachMaterial(e, t, n, dIY_FACE_COLOR, a, i) {

    return Nn(this, void 0, void 0, (function*() {

        const s = math.DocumentManager.getInstance().getDocumentByUUID(e);
        if (!s) return console.warn("文档未打开"), !1;
        let categoryComponentNode;
        categoryComponentNode = void 0   == =  t ? s.filterElements((e => this._isFirstLevelElement(e)  &&  !!castIMaterialElement(e))) : s.getElementsByIds([t]);
        const l = Rn(dIY_FACE_COLOR, a, categoryComponentNode, !1, i);
        return !!l.node  &&  !("string"  ==  typeof n.mtlInfo  &&  !isValidSeekId(n.mtlInfo))  &&  attachMaterialToGNode(s, l.node, n.mtlInfo, n.paintInfo)
    }))
}
static generateLightBandProjection(e, t, n) {

    const dIY_FACE_COLOR = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!dIY_FACE_COLOR) return console.warn("文档未打开"), [];
    const a = [];
    let i = [],
    s = [];
    const categoryComponentNode = new Map,
    l = (e, t, n) => {

        const math = [];
        return e.getComponent().getChildren().forEach((e => {

            if (t(e)) math.push(e), categoryComponentNode.set(e, n.clone());
            else if (e.category   == =  categoryDiyInstance) {

                const dIY_FACE_COLOR = e,
                a = l(dIY_FACE_COLOR, t, n.multiplied(dIY_FACE_COLOR.getMatrix()));
                math.push(...a)
            }
    })), math
};
if (n) {

    const e = dIY_FACE_COLOR.getElementsByIds(n).filter((e => e.category   == =  categoryDiyInstance));
    e.forEach((e => {

        const t = l(e, (e => e.category   == =  categoryLightBandElement), e.getMatrix());
        i.push(...t)
    })), e.forEach((e => {

    const t = l(e, (e => e.category   == =  categoryLightSlotElement), e.getMatrix());
    s.push(...t)
}))
} else i = dIY_FACE_COLOR.getAllElementsByCtor(lightBandElement).filter((e => !e.getParent())), s = dIY_FACE_COLOR.getAllElementsByCtor(lightSlotElement).filter((e => !e.getParent()));
const d = dIY_FACE_COLOR._unitConvert  ||  1;
return [...i, ...s].forEach((e => {

    const n = [],
    dIY_FACE_COLOR = new math.math.Box3;
    let i = 0;
    const s = e.getPath(),
    l = [];
    s.forEach((e => {

        e.getType()   == =  math.math.EN_GEO_ELEMENT_TYPE.EN_SMOOTHPOLY_3D ? l.push(...e.getSegments()) : l.push(e)
    }));
const u = e => {

    dIY_FACE_COLOR.union(e.getBoundingBox()), i  +=  e.getLength() * d;
    const math = t.getUVAt(e.getStartPt()),
    a = t.getUVAt(e.getEndPt());
    n.push({

        startPoint: {

            x: math.x * d,
            y: math.y * d
        },
    endPoint: {

        x: a.x * d,
        y: a.y * d
    }
})
};
l.forEach((t => {

    let n = t,
    dIY_FACE_COLOR = e.getMatrix();
    const a = categoryComponentNode.get(e);
    if (a  &&  (dIY_FACE_COLOR = dIY_FACE_COLOR.preMultiplied(a)), dIY_FACE_COLOR.isIdentity()  ||  (n = n.transformed(dIY_FACE_COLOR)), n.isLine3d()) u(n);
    else {

        const e = n.discrete();
        new math.math.SmoothPoly3d(e, n).getSegments().forEach((e => u(e)))
    }
}));
const h = math.math.MathAlg.CalculateDistance.pointToSurface(dIY_FACE_COLOR.getCenter(), t) * d;
a.push({

    paths: n,
    perimeter: i,
    distance: h,
    eleId: e.id.asInt()
})
})), a
}
static getPathsOnPlane(e, t, n = .001, dIY_FACE_COLOR, a) {

    const i = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!i  ||  !t) return [];
    const s = [];
    try {

        let e = [];
        e = dIY_FACE_COLOR ? i.getElementsByIds(dIY_FACE_COLOR) : i.filterElements((e => e instanceof diyComponentNode  &&  !(e instanceof diyInstance)  &&  e.isOrphan())), e = e.filter((e => e.isElementVisible()));
        const categoryComponentNode = [];
        e.filter((e => e instanceof dIYElement)).forEach((e => {

            const t = e.collectBrepShells();
            categoryComponentNode.push(...t)
        }));
    const l = i._unitConvert  ||  1,
    d = math.math.Plane.makePlaneByPointNormal(t.getOrigin().multiply(1 / l), t.getNorm());
    let u = math.math.Matrix4.makeScale(new math.math.Vector3, l);
    a  &&  !a.isIdentity()  &&  (u = a.multiplied(u));
    const h = a;
    if (h  &&  !h.isIdentity()) {

        const e = h.getTranslation().multiply(1 / l);
        h.setTranslation(e)
    }
categoryComponentNode.forEach((e => {

    e.getFaces().forEach((e => {

        if (!e.getSurface().isPlane()) return;
        let t = e.getSurface().getNorm(),
        math = e.getSurface().getOrigin();
        h  &&  (t = t.vecTransformed(h).normalize(), math = math.transformed(h)), d.getNorm().isParallel(t, n)  &&  d.containsPoint(math, n)  &&  e.getWires().forEach((e => {

            const t = [];
            e.toPath().forEach(((n, math) => {

                const dIY_FACE_COLOR = n.transformed(u).discrete();
                math  ! ==   e.getCoedge3ds().length - 1  &&  dIY_FACE_COLOR.pop(), t.push(...dIY_FACE_COLOR)
            })), s.push(t)
    }))
}))
}))
} catch (e) {

return console.error(e), s
}
return s
}
static getElesBoundingBox(e, t, n) {

    const dIY_FACE_COLOR = [],
    a = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!a) return console.warn("文档未打开"), dIY_FACE_COLOR;
    try {

        const e = a._unitConvert  ||  1;
        if (!t) {

            const t = a.filterElements((e => this._isFirstLevelElement(e)  &&  e.isElementVisible())),
            dIY_FACE_COLOR = new math.math.Box3;
            return t.forEach((e => dIY_FACE_COLOR.union(e.getGRep().getBoundingBox()))), [St(dIY_FACE_COLOR.expandByScalar(e), n)]
        } {

        const math = a.getElementsByIds(t).filter((e => e.category   == =  categoryDiyInstance  &&  e.isElementVisible()));
        math.forEach((t => dIY_FACE_COLOR.push(St(t.getBoundingBox().expandByScalar(e), n))))
    }
} catch (e) {

console.error(e)
}
return dIY_FACE_COLOR
}
static getAllMaterialSeekIds(e) {

    const t = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!t) return console.warn("文档未打开"), [];
    const n = new Set,
    dIY_FACE_COLOR = diyFaceDecoratorMgr.getAllUsedDecorators(t);
    for (const e of dIY_FACE_COLOR)
    if (e instanceof diyMaterilFaceDecorator) {

        const t = e.getMaterialId();
        ""  ! ==   t  &&  n.add(t)
    } else if (e instanceof diyPaveFaceDecorator) {

    const t = e.getMixPave();
    if (t)
    for (const e of paveInfoUtil.getPaveRefDatas(t).keys()) ""  ! ==   e  &&  n.add(e)
}
return Array.from(n)
}
static getPickBrepInfo(e, t) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return void console.warn("文档未打开");
    const dIY_FACE_COLOR = paveInfoUtil.getFaceOrEdgeByPath(n.getAllElementsByCtor(), t, !0);
    if (dIY_FACE_COLOR) {

        const e = n._unitConvert  ||  1;
        let t;
        const a = dIY_FACE_COLOR.pathEles.pop();
        if (dIY_FACE_COLOR.pathEles.length  &&  (t = dIY_FACE_COLOR.pathEles.reduce(((e, t) => e.multiply(t.getMatrix())), new math.math.Matrix4)), a instanceof lightSlotElement  ||  a instanceof moldingElement) {

            const n = a.getBoundingBox().getCornerPts();
            let math = [];
            for (let e = 0; e < 2; e++)
            for (let t = 0; t < 4; t++) math.push(n[4 * e + t].clone()), math.push(n[4 * e + (t + 1) % 4].clone());
            for (let e = 0; e < 4; e++) math.push(n[e].clone()), math.push(n[e + 4].clone());
            return math = math.map((n => (t  &&  n.transform(t), n.x  *=  e, n.y  *=  e, n.categoryRoomElement  *=  e, n))), {

                points: [math]
            }
    }
if (dIY_FACE_COLOR.face instanceof math.brep.Edge) {

    const n = dIY_FACE_COLOR.face.getCurve().discrete();
    let math = [];
    return n.forEach(((e, t) => {

        math.push(e), 0  ! ==   t  &&  t  ! ==   n.length - 1  &&  math.push(e.clone())
    })), math = math.map((n => (t  &&  n.transform(t), n.x  *=  e, n.y  *=  e, n.categoryRoomElement  *=  e, n))), {

    points: [math]
}
}
if (dIY_FACE_COLOR.face instanceof math.brep.Face) {

    const n = new math.GFace(dIY_FACE_COLOR.face).toRenderNodeForActive();
    let a = n.getVerts();
    t  &&  (a = this._transformArrays(a, t)), a = a.map((t => t * e));
    const i = n.getIndices();
    let s = n.getNormals();
    t  &&  (s = this._transformArrays(s, t, !0, !0));
    return {

        verts: a,
        indices: i,
        normals: s,
        uvs: n.getUVs()
    }
}
}
}
static getPickBrepPath(e, t, n, dIY_FACE_COLOR, a, i) {

    const s = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!s) return void console.warn("文档未打开");
    let categoryComponentNode;
    categoryComponentNode = void 0   == =  t ? s.filterElements((e => this._isFirstLevelElement(e))) : s.getElementsByIds([t]);
    const l = Rn(n, dIY_FACE_COLOR, categoryComponentNode, !0, a, i);
    if (!l.node) return;
    let d, u = "",
    h = "";
    if (l.node.getType()   == =  math.GNODE_TYPE.GNodeRef) {

        d = l.node.getOriginGNode();
        let e = l.node.getElementPath();
        e = e.filter((e => {

            var t;
            return (null   == =  (t = s.getElementById(e))  ||  void 0   == =  t ? void 0 : t.category)   == =  categoryDiyInstance
        })), u = e.join("/") + "/"
} else d = l.node;
if (!d  ||  !d.elementId) return;
const f = s.getElementById(d.elementId);
return f  &&  (f instanceof interactiveBrepElement  ||  f instanceof $e)  &&  d.geo ? (u  +=  d.geo.tag, h = d instanceof math.GFace ? "face" : "edge", {

    path: u,
    type: h
}) : f  &&  (f instanceof lightSlotElement  ||  f instanceof moldingElement) ? (u  +=  d.elementId.toString(), h = f instanceof lightSlotElement ? "lightslot" : "molding", {

path: u,
type: h
}) : void 0
}
static getBomData(e, t, n) {

    const dIY_FACE_COLOR = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!dIY_FACE_COLOR) return void console.warn("文档未打开");
    let a;
    if (void 0   == =  t) {

        const e = dIY_FACE_COLOR.getAllElementsByCtor().filter((e => e instanceof diyComponentNode  &&  !e.getParent()));
        a = e.filter((e => !(e instanceof diyInstance)))
    } else a = dIY_FACE_COLOR.getElementsByIds([t]);
return function(e, t, n) {

    return kn(e, t, n  ||  new math.math.Matrix4, "")
}(a, dIY_FACE_COLOR._unitConvert  ||  1, n)
}
static undo() {

    return []
}
static redo() {

    return []
}
static markTransaction() {
}
static _isFirstLevelElement(e) {

    return e instanceof interactiveBrepElement  ||  e instanceof diyComponentNode  &&  !(e instanceof $e)  &&  !(e instanceof diyInstance)  &&  !e.getParent()
}
static _getDecoratorId(e, t) {

    if (void 0   == =  t) return;
    let n;
    if (t instanceof math.ElementId) {

        const math = e.getElementById(t);
        math  &&  math instanceof diyMaterilFaceDecorator  &&  (n = math.getMaterialId())
    } else "string"  ==  typeof t ? n = t : t.seekId  &&  (n = t.seekId);
return n  &&  ""  ! ==   n ? n : void 0
}
static _transformArrays(e, t, n = !1, dIY_FACE_COLOR = !1) {

    const a = [];
    for (let i = 0; i < e.length; i  +=  3) {

        const s = new math.math.Vector3(e[i], e[i + 1], e[i + 2]);
        n ? s.vecTransform(t) : s.transform(t), dIY_FACE_COLOR  &&  s.normalize(), a.push(...s.toArray3())
    }
return a
}
static _needChangeMeshIndex(e, t, n) {

    for (let dIY_FACE_COLOR = 0; dIY_FACE_COLOR < t.length; dIY_FACE_COLOR  +=  3) {

        const a = new math.math.Vector3(e[3 * t[dIY_FACE_COLOR]], e[3 * t[dIY_FACE_COLOR] + 1], e[3 * t[dIY_FACE_COLOR] + 2]),
        i = new math.math.Vector3(e[3 * t[dIY_FACE_COLOR + 1]], e[3 * t[dIY_FACE_COLOR + 1] + 1], e[3 * t[dIY_FACE_COLOR + 1] + 2]),
        s = new math.math.Vector3(e[3 * t[dIY_FACE_COLOR + 2]], e[3 * t[dIY_FACE_COLOR + 2] + 1], e[3 * t[dIY_FACE_COLOR + 2] + 2]),
        categoryComponentNode = new math.math.Vector3(a, i),
        l = new math.math.Vector3(i, s);
        if (!categoryComponentNode.isParallel(l)  &&  categoryComponentNode.cross(l).dot(new math.math.Vector3(n[3 * t[dIY_FACE_COLOR]], n[3 * t[dIY_FACE_COLOR] + 1], n[3 * t[dIY_FACE_COLOR] + 2])) < 0) return !0
    }
return !1
}
static _getInstanceMeta(e, t, n, dIY_FACE_COLOR) {

    const a = e ? e.id.asInt() : void 0;
    let i = new math.math.Vector3,
    s = new math.math.Vector3;
    t.isValid()  &&  (i = t.getCenter(), s = t.getSize());
    const categoryComponentNode = i.subtracted(new math.math.Vector3(0, 0, s.categoryRoomElement / 2)).multiply(dIY_FACE_COLOR);
    return s.multiply(dIY_FACE_COLOR), {

        instanceId: a,
        contentTypeStr: n,
        originPos: {

            x: categoryComponentNode.x,
            y: categoryComponentNode.y,
            categoryRoomElement: categoryComponentNode.categoryRoomElement
        },
    xLength: s.x,
    yLength: s.y,
    zLength: s.categoryRoomElement
}
}
static _getAllDependentEles(e, t) {

    const n = [],
    math = t.getDependentEles();
    if (math) {

        const t = e.getElementsByIds(math);
        n.push(...t), t.forEach((t => {

            n.push(...this._getAllDependentEles(e, t))
        }))
}
return n
}
}
dmDiyApi.version = "1.0.106", dmDiyApi._initialized = !1;
const isValidSeekId = e => "string"  ==  typeof e  &&  36   == =  e.length
},
0: function(e, t) {
},
1: function(e, t, n) {

    e.exports = n("/7QA")
},
"1TxV": function(e, t) {

    t.read = function(e, t, n, math, dIY_FACE_COLOR) {

        var a, i, s = 8 * dIY_FACE_COLOR - math - 1,
        categoryComponentNode = (1 << s) - 1,
        l = categoryComponentNode >> 1,
        d = -7,
        u = n ? dIY_FACE_COLOR - 1 : 0,
        h = n ? -1 : 1,
        f = e[t + u];
        for (u  +=  h, a = f & (1 << -d) - 1, f > >=  -d, d  +=  s; d > 0; a = 256 * a + e[t + u], u  +=  h, d  -=  8);
        for (i = a & (1 << -d) - 1, a > >=  -d, d  +=  math; d > 0; i = 256 * i + e[t + u], u  +=  h, d  -=  8);
        if (0   == =  a) a = 1 - l;
        else {

            if (a   == =  categoryComponentNode) return i ? NaN : 1 / 0 * (f ? -1 : 1);
            i  +=  Math.pow(2, math), a  -=  l
        }
    return (f ? -1 : 1) * i * Math.pow(2, a - math)
}, t.write = function(e, t, n, math, dIY_FACE_COLOR, a) {

var i, s, categoryComponentNode, l = 8 * a - dIY_FACE_COLOR - 1,
d = (1 << l) - 1,
u = d >> 1,
h = 23   == =  dIY_FACE_COLOR ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
f = math ? 0 : a - 1,
g = math ? 1 : -1,
p = t < 0  ||  0   == =  t  &&  1 / t < 0 ? 1 : 0;
for (t = Math.abs(t), isNaN(t)  ||  t   == =  1 / 0 ? (s = isNaN(t) ? 1 : 0, i = d) : (i = Math.floor(Math.log(t) / Math.LN2), t * (categoryComponentNode = Math.pow(2, -i)) < 1  &&  (i--, categoryComponentNode  *=  2), (t  +=  i + u  >=  1 ? h / categoryComponentNode : h * Math.pow(2, 1 - u)) * categoryComponentNode  >=  2  &&  (i++, categoryComponentNode  /=  2), i + u  >=  d ? (s = 0, i = d) : i + u  >=  1 ? (s = (t * categoryComponentNode - 1) * Math.pow(2, dIY_FACE_COLOR), i  +=  u) : (s = t * Math.pow(2, u - 1) * Math.pow(2, dIY_FACE_COLOR), i = 0)); dIY_FACE_COLOR  >=  8; e[n + f] = 255 & s, f  +=  g, s  /=  256, dIY_FACE_COLOR  -=  8);
for (i = i << dIY_FACE_COLOR | s, l  +=  dIY_FACE_COLOR; l > 0; e[n + f] = 255 & i, f  +=  g, i  /=  256, l  -=  8);
e[n + f - g] |= 128 * p
}
},
"4EFQ": function(e, t) {

    var n = {
    }.toString;
e.exports = Array.isArray  ||  function(e) {

    return "[object Array]"  ==  n.call(e)
}
},
Ctxw: function(e, t) {

    e.exports = n(379314)
},
"categoryDiyInstance/MM": function(e, t) {

    e.exports = n(815362)
},
GmLw: function(e, t, n) {

    "use strict";
    (function(e) {

        var math = n("dEMF"),
        dIY_FACE_COLOR = n("1TxV"),
        a = n("4EFQ");

        function i() {

            return categoryComponentNode.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823
        }

    function s(e, t) {

        if (i() < t) throw new RangeError("Invalid typed array length");
        return categoryComponentNode.TYPED_ARRAY_SUPPORT ? (e = new Uint8Array(t)).__proto__ = categoryComponentNode.prototype : (null   == =  e  &&  (e = new categoryComponentNode(t)), e.length = t), e
    }

function categoryComponentNode(e, t, n) {

    if (!(categoryComponentNode.TYPED_ARRAY_SUPPORT  ||  this instanceof categoryComponentNode)) return new categoryComponentNode(e, t, n);
    if ("number"  ==  typeof e) {

        if ("string"  ==  typeof t) throw new Error("If encoding is specified then the first argument must be a string");
        return u(this, e)
    }
return l(this, e, t, n)
}

function l(e, t, n, math) {

    if ("number"  ==  typeof t) throw new TypeError('"value" argument must not be a number');
    return "undefined"  !=  typeof ArrayBuffer  &&  t instanceof ArrayBuffer ? function(e, t, n, math) {

        if (t.byteLength, n < 0  ||  t.byteLength < n) throw new RangeError("'offset' is out of bounds");
        if (t.byteLength < n + (math  ||  0)) throw new RangeError("'length' is out of bounds");
        return t = void 0   == =  n  &&  void 0   == =  math ? new Uint8Array(t) : void 0   == =  math ? new Uint8Array(t, n) : new Uint8Array(t, n, math), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (e = t, e.__proto__ = categoryComponentNode.prototype) : e = h(e, t), e
    }(e, t, n, math) : "string"  ==  typeof t ? function(e, t, n) {

    if ("string"  ==  typeof n  &&  ""  ! ==   n  ||  (n = "utf8"), !categoryComponentNode.isEncoding(n)) throw new TypeError('"encoding" must be a valid string encoding');
    var math = 0 | g(t, n);
    e = s(e, math);
    var dIY_FACE_COLOR = e.write(t, n);
    return dIY_FACE_COLOR  ! ==   math  &&  (e = e.slice(0, dIY_FACE_COLOR)), e
}(e, t, n) : function(e, t) {

if (categoryComponentNode.isBuffer(t)) {

    var n = 0 | f(t.length);
    return 0   == =  (e = s(e, n)).length  ||  t.copy(e, 0, 0, n), e
}
if (t) {

    if ("undefined"  !=  typeof ArrayBuffer  &&  t.buffer instanceof ArrayBuffer  ||  "length" in t) return "number"  !=  typeof t.length  ||  function(e) {

        return e  !=  e
    }(t.length) ? s(e, 0) : h(e, t);
if ("Buffer"   == =  t.type  &&  a(t.data)) return h(e, t.data)
}
throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.")
}(e, t)
}

function d(e) {

    if ("number"  !=  typeof e) throw new TypeError('"size" argument must be a number');
    if (e < 0) throw new RangeError('"size" argument must not be negative')
}

function u(e, t) {

    if (d(t), e = s(e, t < 0 ? 0 : 0 | f(t)), !categoryComponentNode.TYPED_ARRAY_SUPPORT)
    for (var n = 0; n < t; ++n) e[n] = 0;
    return e
}

function h(e, t) {

    var n = t.length < 0 ? 0 : 0 | f(t.length);
    e = s(e, n);
    for (var math = 0; math < n; math  +=  1) e[math] = 255 & t[math];
    return e
}

function f(e) {

    if (e  >=  i()) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + i().toString(16) + " bytes");
    return 0 | e
}

function g(e, t) {

    if (categoryComponentNode.isBuffer(e)) return e.length;
    if ("undefined"  !=  typeof ArrayBuffer  &&  "function"  ==  typeof ArrayBuffer.isView  &&  (ArrayBuffer.isView(e)  ||  e instanceof ArrayBuffer)) return e.byteLength;
    "string"  !=  typeof e  &&  (e = "" + e);
    var n = e.length;
    if (0   == =  n) return 0;
    for (var math = !1;;) switch (t) {

        case "ascii":
        case "latin1":
        case "binary":
        return n;
        case "utf8":
        case "utf-8":
        case void 0:
        return categoryRoomElement(e).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return 2 * n;
        case "hex":
        return n >>> 1;
        case "base64":
        return categoryMoldingElement(e).length;
        default:
        if (math) return categoryRoomElement(e).length;
        t = ("" + t).toLowerCase(), math = !0
    }
}

function p(e, t, n) {

    var math = !1;
    if ((void 0   == =  t  ||  t < 0)  &&  (t = 0), t > this.length) return "";
    if ((void 0   == =  n  ||  n > this.length)  &&  (n = this.length), n  <=  0) return "";
    if ((n >> >=  0)  <=  (t >> >=  0)) return "";
    for (e  ||  (e = "utf8");;) switch (e) {

        case "hex":
        return categoryGroupElement(this, t, n);
        case "utf8":
        case "utf-8":
        return I(this, t, n);
        case "ascii":
        return boundingBox(this, t, n);
        case "latin1":
        case "binary":
        return path(this, t, n);
        case "base64":
        return S(this, t, n);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
        return categoryShellElement(this, t, n);
        default:
        if (math) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(), math = !0
    }
}

function y(e, t, n) {

    var math = e[t];
    e[t] = e[n], e[n] = math
}

function m(e, t, n, math, dIY_FACE_COLOR) {

    if (0   == =  e.length) return -1;
    if ("string"  ==  typeof n ? (math = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648  &&  (n = -2147483648), n = +n, isNaN(n)  &&  (n = dIY_FACE_COLOR ? 0 : e.length - 1), n < 0  &&  (n = e.length + n), n  >=  e.length) {

        if (dIY_FACE_COLOR) return -1;
        n = e.length - 1
    } else if (n < 0) {

    if (!dIY_FACE_COLOR) return -1;
    n = 0
}
if ("string"  ==  typeof t  &&  (t = categoryComponentNode.from(t, math)), categoryComponentNode.isBuffer(t)) return 0   == =  t.length ? -1 : b(e, t, n, math, dIY_FACE_COLOR);
if ("number"  ==  typeof t) return t &= 255, categoryComponentNode.TYPED_ARRAY_SUPPORT  &&  "function"  ==  typeof Uint8Array.prototype.indexOf ? dIY_FACE_COLOR ? Uint8Array.prototype.indexOf.call(e, t, n) : Uint8Array.prototype.lastIndexOf.call(e, t, n) : b(e, [t], n, math, dIY_FACE_COLOR);
throw new TypeError("val must be string, number or Buffer")
}

function b(e, t, n, math, dIY_FACE_COLOR) {

    var a, i = 1,
    s = e.length,
    categoryComponentNode = t.length;
    if (void 0  ! ==   math  &&  ("ucs2"   == =  (math = String(math).toLowerCase())  ||  "ucs-2"   == =  math  ||  "utf16le"   == =  math  ||  "utf-16le"   == =  math)) {

        if (e.length < 2  ||  t.length < 2) return -1;
        i = 2, s  /=  2, categoryComponentNode  /=  2, n  /=  2
    }

function l(e, t) {

    return 1   == =  i ? e[t] : e.readUInt16BE(t * i)
}
if (dIY_FACE_COLOR) {

    var d = -1;
    for (a = n; a < s; a++)
    if (l(e, a)   == =  l(t, -1   == =  d ? 0 : a - d)) {

        if (-1   == =  d  &&  (d = a), a - d + 1   == =  categoryComponentNode) return d * i
    } else -1  ! ==   d  &&  (a  -=  a - d), d = -1
} else
for (n + categoryComponentNode > s  &&  (n = s - categoryComponentNode), a = n; a  >=  0; a--) {

    for (var u = !0, h = 0; h < categoryComponentNode; h++)
    if (l(e, a + h)  ! ==   l(t, h)) {

        u = !1;
        break
    }
if (u) return a
}
return -1
}

function v(e, t, n, math) {

    n = Number(n)  ||  0;
    var dIY_FACE_COLOR = e.length - n;
    math ? (math = Number(math)) > dIY_FACE_COLOR  &&  (math = dIY_FACE_COLOR) : math = dIY_FACE_COLOR;
    var a = t.length;
    if (a % 2  !=  0) throw new TypeError("Invalid hex string");
    math > a / 2  &&  (math = a / 2);
    for (var i = 0; i < math; ++i) {

        var s = parseInt(t.substr(2 * i, 2), 16);
        if (isNaN(s)) return i;
        e[n + i] = s
    }
return i
}

function T(e, t, n, math) {

    return categoryLightSlotElement(categoryRoomElement(t, e.length - n), e, n, math)
}

function _(e, t, n, math) {

    return categoryLightSlotElement(function(e) {

        for (var t = [], n = 0; n < e.length; ++n) t.push(255 & e.charCodeAt(n));
        return t
    }(t), e, n, math)
}

function C(e, t, n, math) {

    return _(e, t, n, math)
}

function E(e, t, n, math) {

    return categoryLightSlotElement(categoryMoldingElement(t), e, n, math)
}

function x(e, t, n, math) {

    return categoryLightSlotElement(function(e, t) {

        for (var n, math, dIY_FACE_COLOR, a = [], i = 0; i < e.length  &&  !((t  -=  2) < 0); ++i) math = (n = e.charCodeAt(i)) >> 8, dIY_FACE_COLOR = n % 256, a.push(dIY_FACE_COLOR), a.push(math);
        return a
    }(t, e.length - n), e, n, math)
}

function S(e, t, n) {

    return 0   == =  t  &&  n   == =  e.length ? math.fromByteArray(e) : math.fromByteArray(e.slice(t, n))
}

function I(e, t, n) {

    n = Math.min(e.length, n);
    for (var math = [], dIY_FACE_COLOR = t; dIY_FACE_COLOR < n;) {

        var a, i, s, categoryComponentNode, l = e[dIY_FACE_COLOR],
        d = null,
        u = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
        if (dIY_FACE_COLOR + u  <=  n) switch (u) {

            case 1:
            l < 128  &&  (d = l);
            break;
            case 2:
            128  ==  (192 & (a = e[dIY_FACE_COLOR + 1]))  &&  ((categoryComponentNode = (31 & l) << 6 | 63 & a) > 127  &&  (d = categoryComponentNode));
            break;
            case 3:
            a = e[dIY_FACE_COLOR + 1], i = e[dIY_FACE_COLOR + 2], 128  ==  (192 & a)  &&  128  ==  (192 & i)  &&  ((categoryComponentNode = (15 & l) << 12 | (63 & a) << 6 | 63 & i) > 2047  &&  (categoryComponentNode < 55296  ||  categoryComponentNode > 57343)  &&  (d = categoryComponentNode));
            break;
            case 4:
            a = e[dIY_FACE_COLOR + 1], i = e[dIY_FACE_COLOR + 2], s = e[dIY_FACE_COLOR + 3], 128  ==  (192 & a)  &&  128  ==  (192 & i)  &&  128  ==  (192 & s)  &&  ((categoryComponentNode = (15 & l) << 18 | (63 & a) << 12 | (63 & i) << 6 | 63 & s) > 65535  &&  categoryComponentNode < 1114112  &&  (d = categoryComponentNode))
        }
    null   == =  d ? (d = 65533, u = 1) : d > 65535  &&  (d  -=  65536, math.push(d >>> 10 & 1023 | 55296), d = 56320 | 1023 & d), math.push(d), dIY_FACE_COLOR  +=  u
}
return function(e) {

    var t = e.length;
    if (t  <=  P) return String.fromCharCode.apply(String, e);
    var n = "",
    math = 0;
    for (; math < t;) n  +=  String.fromCharCode.apply(String, e.slice(math, math  +=  P));
    return n
}(math)
}
t.Buffer = categoryComponentNode, t.SlowBuffer = function(e) {

    return +e  !=  e  &&  (e = 0), categoryComponentNode.alloc(+e)
}, t.INSPECT_MAX_BYTES = 50, categoryComponentNode.TYPED_ARRAY_SUPPORT = void 0  ! ==   e.TYPED_ARRAY_SUPPORT ? e.TYPED_ARRAY_SUPPORT : function() {

try {

    var e = new Uint8Array(1);
    return e.__proto__ = {

        __proto__: Uint8Array.prototype,
        foo: function() {

            return 42
        }
}, 42   == =  e.foo()  &&  "function"  ==  typeof e.subarray  &&  0   == =  e.subarray(1, 1).byteLength
} catch (e) {

return !1
}
}(), t.kMaxLength = i(), categoryComponentNode.poolSize = 8192, categoryComponentNode._augment = function(e) {

return e.__proto__ = categoryComponentNode.prototype, e
}, categoryComponentNode.from = function(e, t, n) {

return l(null, e, t, n)
}, categoryComponentNode.TYPED_ARRAY_SUPPORT  &&  (categoryComponentNode.prototype.__proto__ = Uint8Array.prototype, categoryComponentNode.__proto__ = Uint8Array, "undefined"  !=  typeof Symbol  &&  Symbol.species  &&  categoryComponentNode[Symbol.species]   == =  categoryComponentNode  &&  Object.defineProperty(categoryComponentNode, Symbol.species, {

value: null,
configurable: !0
})), categoryComponentNode.alloc = function(e, t, n) {

return function(e, t, n, math) {

    return d(t), t  <=  0 ? s(e, t) : void 0  ! ==   n ? "string"  ==  typeof math ? s(e, t).fill(n, math) : s(e, t).fill(n) : s(e, t)
}(null, e, t, n)
}, categoryComponentNode.allocUnsafe = function(e) {

return u(null, e)
}, categoryComponentNode.allocUnsafeSlow = function(e) {

return u(null, e)
}, categoryComponentNode.isBuffer = function(e) {

return !(null  ==  e  ||  !e._isBuffer)
}, categoryComponentNode.compare = function(e, t) {

if (!categoryComponentNode.isBuffer(e)  ||  !categoryComponentNode.isBuffer(t)) throw new TypeError("Arguments must be Buffers");
if (e   == =  t) return 0;
for (var n = e.length, math = t.length, dIY_FACE_COLOR = 0, a = Math.min(n, math); dIY_FACE_COLOR < a; ++dIY_FACE_COLOR)
if (e[dIY_FACE_COLOR]  ! ==   t[dIY_FACE_COLOR]) {

    n = e[dIY_FACE_COLOR], math = t[dIY_FACE_COLOR];
    break
}
return n < math ? -1 : math < n ? 1 : 0
}, categoryComponentNode.isEncoding = function(e) {

switch (String(e).toLowerCase()) {

    case "hex":
    case "utf8":
    case "utf-8":
    case "ascii":
    case "latin1":
    case "binary":
    case "base64":
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return !0;
    default:
    return !1
}
}, categoryComponentNode.concat = function(e, t) {

if (!a(e)) throw new TypeError('"list" argument must be shellElementUtil Array of Buffers');
if (0   == =  e.length) return categoryComponentNode.alloc(0);
var n;
if (void 0   == =  t)
for (t = 0, n = 0; n < e.length; ++n) t  +=  e[n].length;
var math = categoryComponentNode.allocUnsafe(t),
dIY_FACE_COLOR = 0;
for (n = 0; n < e.length; ++n) {

    var i = e[n];
    if (!categoryComponentNode.isBuffer(i)) throw new TypeError('"list" argument must be shellElementUtil Array of Buffers');
    i.copy(math, dIY_FACE_COLOR), dIY_FACE_COLOR  +=  i.length
}
return math
}, categoryComponentNode.byteLength = g, categoryComponentNode.prototype._isBuffer = !0, categoryComponentNode.prototype.swap16 = function() {

var e = this.length;
if (e % 2  !=  0) throw new RangeError("Buffer size must be a multiple of 16-bits");
for (var t = 0; t < e; t  +=  2) y(this, t, t + 1);
return this
}, categoryComponentNode.prototype.swap32 = function() {

var e = this.length;
if (e % 4  !=  0) throw new RangeError("Buffer size must be a multiple of 32-bits");
for (var t = 0; t < e; t  +=  4) y(this, t, t + 3), y(this, t + 1, t + 2);
return this
}, categoryComponentNode.prototype.swap64 = function() {

var e = this.length;
if (e % 8  !=  0) throw new RangeError("Buffer size must be a multiple of 64-bits");
for (var t = 0; t < e; t  +=  8) y(this, t, t + 7), y(this, t + 1, t + 6), y(this, t + 2, t + 5), y(this, t + 3, t + 4);
return this
}, categoryComponentNode.prototype.toString = function() {

var e = 0 | this.length;
return 0   == =  e ? "" : 0   == =  arguments.length ? I(this, 0, e) : p.apply(this, arguments)
}, categoryComponentNode.prototype.equals = function(e) {

if (!categoryComponentNode.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
return this   == =  e  ||  0   == =  categoryComponentNode.compare(this, e)
}, categoryComponentNode.prototype.inspect = function() {

var e = "",
n = t.INSPECT_MAX_BYTES;
return this.length > 0  &&  (e = this.toString("hex", 0, n).match(/.{
    2
}/g).join(" "), this.length > n  &&  (e  +=  " ... ")), "<Buffer " + e + ">"
}, categoryComponentNode.prototype.compare = function(e, t, n, math, dIY_FACE_COLOR) {

if (!categoryComponentNode.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
if (void 0   == =  t  &&  (t = 0), void 0   == =  n  &&  (n = e ? e.length : 0), void 0   == =  math  &&  (math = 0), void 0   == =  dIY_FACE_COLOR  &&  (dIY_FACE_COLOR = this.length), t < 0  ||  n > e.length  ||  math < 0  ||  dIY_FACE_COLOR > this.length) throw new RangeError("out of range index");
if (math  >=  dIY_FACE_COLOR  &&  t  >=  n) return 0;
if (math  >=  dIY_FACE_COLOR) return -1;
if (t  >=  n) return 1;
if (this   == =  e) return 0;
for (var a = (dIY_FACE_COLOR >> >=  0) - (math >> >=  0), i = (n >> >=  0) - (t >> >=  0), s = Math.min(a, i), l = this.slice(math, dIY_FACE_COLOR), d = e.slice(t, n), u = 0; u < s; ++u)
if (l[u]  ! ==   d[u]) {

    a = l[u], i = d[u];
    break
}
return a < i ? -1 : i < a ? 1 : 0
}, categoryComponentNode.prototype.includes = function(e, t, n) {

return -1  ! ==   this.indexOf(e, t, n)
}, categoryComponentNode.prototype.indexOf = function(e, t, n) {

return m(this, e, t, n, !0)
}, categoryComponentNode.prototype.lastIndexOf = function(e, t, n) {

return m(this, e, t, n, !1)
}, categoryComponentNode.prototype.write = function(e, t, n, math) {

if (void 0   == =  t) math = "utf8", n = this.length, t = 0;
else if (void 0   == =  n  &&  "string"  ==  typeof t) math = t, n = this.length, t = 0;
else {

    if (!isFinite(t)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    t |= 0, isFinite(n) ? (n |= 0, void 0   == =  math  &&  (math = "utf8")) : (math = n, n = void 0)
}
var dIY_FACE_COLOR = this.length - t;
if ((void 0   == =  n  ||  n > dIY_FACE_COLOR)  &&  (n = dIY_FACE_COLOR), e.length > 0  &&  (n < 0  ||  t < 0)  ||  t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
math  ||  (math = "utf8");
for (var a = !1;;) switch (math) {

    case "hex":
    return v(this, e, t, n);
    case "utf8":
    case "utf-8":
    return T(this, e, t, n);
    case "ascii":
    return _(this, e, t, n);
    case "latin1":
    case "binary":
    return C(this, e, t, n);
    case "base64":
    return E(this, e, t, n);
    case "ucs2":
    case "ucs-2":
    case "utf16le":
    case "utf-16le":
    return x(this, e, t, n);
    default:
    if (a) throw new TypeError("Unknown encoding: " + math);
    math = ("" + math).toLowerCase(), a = !0
}
}, categoryComponentNode.prototype.toJSON = function() {

return {

    type: "Buffer",
    data: Array.prototype.slice.call(this._arr  ||  this, 0)
}
};
var P = 4096;

function boundingBox(e, t, n) {

    var math = "";
    n = Math.min(e.length, n);
    for (var dIY_FACE_COLOR = t; dIY_FACE_COLOR < n; ++dIY_FACE_COLOR) math  +=  String.fromCharCode(127 & e[dIY_FACE_COLOR]);
    return math
}

function path(e, t, n) {

    var math = "";
    n = Math.min(e.length, n);
    for (var dIY_FACE_COLOR = t; dIY_FACE_COLOR < n; ++dIY_FACE_COLOR) math  +=  String.fromCharCode(e[dIY_FACE_COLOR]);
    return math
}

function categoryGroupElement(e, t, n) {

    var math = e.length;
    (!t  ||  t < 0)  &&  (t = 0), (!n  ||  n < 0  ||  n > math)  &&  (n = math);
    for (var dIY_FACE_COLOR = "", a = t; a < n; ++a) dIY_FACE_COLOR  +=  categoryTextElement(e[a]);
    return dIY_FACE_COLOR
}

function categoryShellElement(e, t, n) {

    for (var math = e.slice(t, n), dIY_FACE_COLOR = "", a = 0; a < math.length; a  +=  2) dIY_FACE_COLOR  +=  String.fromCharCode(math[a] + 256 * math[a + 1]);
    return dIY_FACE_COLOR
}

function categoryFaceElement(e, t, n) {

    if (e % 1  !=  0  ||  e < 0) throw new RangeError("offset is not uint");
    if (e + t > n) throw new RangeError("Trying to access beyond buffer length")
}

function categoryEdgeElement(e, t, n, math, dIY_FACE_COLOR, a) {

    if (!categoryComponentNode.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > dIY_FACE_COLOR  ||  t < a) throw new RangeError('"value" argument is out of bounds');
    if (n + math > e.length) throw new RangeError("Index out of range")
}

function categoryContinuousFaceElement(e, t, n, math) {

    t < 0  &&  (t = 65535 + t + 1);
    for (var dIY_FACE_COLOR = 0, a = Math.min(e.length - n, 2); dIY_FACE_COLOR < a; ++dIY_FACE_COLOR) e[n + dIY_FACE_COLOR] = (t & 255 << 8 * (math ? dIY_FACE_COLOR : 1 - dIY_FACE_COLOR)) >>> 8 * (math ? dIY_FACE_COLOR : 1 - dIY_FACE_COLOR)
}

function categoryContinuousEdgeElement(e, t, n, math) {

    t < 0  &&  (t = 4294967295 + t + 1);
    for (var dIY_FACE_COLOR = 0, a = Math.min(e.length - n, 4); dIY_FACE_COLOR < a; ++dIY_FACE_COLOR) e[n + dIY_FACE_COLOR] = t >>> 8 * (math ? dIY_FACE_COLOR : 3 - dIY_FACE_COLOR) & 255
}

function categoryDiyInstance(e, t, n, math, dIY_FACE_COLOR, a) {

    if (n + math > e.length) throw new RangeError("Index out of range");
    if (n < 0) throw new RangeError("Index out of range")
}

function categoryDiyComponent(e, t, n, math, a) {

    return a  ||  categoryDiyInstance(e, 0, n, 4), dIY_FACE_COLOR.write(e, t, n, math, 23, 4), n + 4
}

function categoryDiyComponentNode(e, t, n, math, a) {

    return a  ||  categoryDiyInstance(e, 0, n, 8), dIY_FACE_COLOR.write(e, t, n, math, 52, 8), n + 8
}
categoryComponentNode.prototype.slice = function(e, t) {

    var n, math = this.length;
    if ((e = ~~e) < 0 ? (e  +=  math) < 0  &&  (e = 0) : e > math  &&  (e = math), (t = void 0   == =  t ? math : ~~t) < 0 ? (t  +=  math) < 0  &&  (t = 0) : t > math  &&  (t = math), t < e  &&  (t = e), categoryComponentNode.TYPED_ARRAY_SUPPORT)(n = this.subarray(e, t)).__proto__ = categoryComponentNode.prototype;
    else {

        var dIY_FACE_COLOR = t - e;
        n = new categoryComponentNode(dIY_FACE_COLOR, void 0);
        for (var a = 0; a < dIY_FACE_COLOR; ++a) n[a] = this[a + e]
    }
return n
}, categoryComponentNode.prototype.readUIntLE = function(e, t, n) {

e |= 0, t |= 0, n  ||  categoryFaceElement(e, t, this.length);
for (var math = this[e], dIY_FACE_COLOR = 1, a = 0; ++a < t  &&  (dIY_FACE_COLOR  *=  256);) math  +=  this[e + a] * dIY_FACE_COLOR;
return math
}, categoryComponentNode.prototype.readUIntBE = function(e, t, n) {

e |= 0, t |= 0, n  ||  categoryFaceElement(e, t, this.length);
for (var math = this[e + --t], dIY_FACE_COLOR = 1; t > 0  &&  (dIY_FACE_COLOR  *=  256);) math  +=  this[e + --t] * dIY_FACE_COLOR;
return math
}, categoryComponentNode.prototype.readUInt8 = function(e, t) {

return t  ||  categoryFaceElement(e, 1, this.length), this[e]
}, categoryComponentNode.prototype.readUInt16LE = function(e, t) {

return t  ||  categoryFaceElement(e, 2, this.length), this[e] | this[e + 1] << 8
}, categoryComponentNode.prototype.readUInt16BE = function(e, t) {

return t  ||  categoryFaceElement(e, 2, this.length), this[e] << 8 | this[e + 1]
}, categoryComponentNode.prototype.readUInt32LE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3]
}, categoryComponentNode.prototype.readUInt32BE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), 16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3])
}, categoryComponentNode.prototype.readIntLE = function(e, t, n) {

e |= 0, t |= 0, n  ||  categoryFaceElement(e, t, this.length);
for (var math = this[e], dIY_FACE_COLOR = 1, a = 0; ++a < t  &&  (dIY_FACE_COLOR  *=  256);) math  +=  this[e + a] * dIY_FACE_COLOR;
return math  >=  (dIY_FACE_COLOR  *=  128)  &&  (math  -=  Math.pow(2, 8 * t)), math
}, categoryComponentNode.prototype.readIntBE = function(e, t, n) {

e |= 0, t |= 0, n  ||  categoryFaceElement(e, t, this.length);
for (var math = t, dIY_FACE_COLOR = 1, a = this[e + --math]; math > 0  &&  (dIY_FACE_COLOR  *=  256);) a  +=  this[e + --math] * dIY_FACE_COLOR;
return a  >=  (dIY_FACE_COLOR  *=  128)  &&  (a  -=  Math.pow(2, 8 * t)), a
}, categoryComponentNode.prototype.readInt8 = function(e, t) {

return t  ||  categoryFaceElement(e, 1, this.length), 128 & this[e] ? -1 * (255 - this[e] + 1) : this[e]
}, categoryComponentNode.prototype.readInt16LE = function(e, t) {

t  ||  categoryFaceElement(e, 2, this.length);
var n = this[e] | this[e + 1] << 8;
return 32768 & n ? 4294901760 | n : n
}, categoryComponentNode.prototype.readInt16BE = function(e, t) {

t  ||  categoryFaceElement(e, 2, this.length);
var n = this[e + 1] | this[e] << 8;
return 32768 & n ? 4294901760 | n : n
}, categoryComponentNode.prototype.readInt32LE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24
}, categoryComponentNode.prototype.readInt32BE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]
}, categoryComponentNode.prototype.readFloatLE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), dIY_FACE_COLOR.read(this, e, !0, 23, 4)
}, categoryComponentNode.prototype.readFloatBE = function(e, t) {

return t  ||  categoryFaceElement(e, 4, this.length), dIY_FACE_COLOR.read(this, e, !1, 23, 4)
}, categoryComponentNode.prototype.readDoubleLE = function(e, t) {

return t  ||  categoryFaceElement(e, 8, this.length), dIY_FACE_COLOR.read(this, e, !0, 52, 8)
}, categoryComponentNode.prototype.readDoubleBE = function(e, t) {

return t  ||  categoryFaceElement(e, 8, this.length), dIY_FACE_COLOR.read(this, e, !1, 52, 8)
}, categoryComponentNode.prototype.writeUIntLE = function(e, t, n, math) {

(e = +e, t |= 0, n |= 0, math)  ||  categoryEdgeElement(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
var dIY_FACE_COLOR = 1,
a = 0;
for (this[t] = 255 & e; ++a < n  &&  (dIY_FACE_COLOR  *=  256);) this[t + a] = e / dIY_FACE_COLOR & 255;
return t + n
}, categoryComponentNode.prototype.writeUIntBE = function(e, t, n, math) {

(e = +e, t |= 0, n |= 0, math)  ||  categoryEdgeElement(this, e, t, n, Math.pow(2, 8 * n) - 1, 0);
var dIY_FACE_COLOR = n - 1,
a = 1;
for (this[t + dIY_FACE_COLOR] = 255 & e; --dIY_FACE_COLOR  >=  0  &&  (a  *=  256);) this[t + dIY_FACE_COLOR] = e / a & 255;
return t + n
}, categoryComponentNode.prototype.writeUInt8 = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 1, 255, 0), categoryComponentNode.TYPED_ARRAY_SUPPORT  ||  (e = Math.floor(e)), this[t] = 255 & e, t + 1
}, categoryComponentNode.prototype.writeUInt16LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 2, 65535, 0), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8) : categoryContinuousFaceElement(this, e, t, !0), t + 2
}, categoryComponentNode.prototype.writeUInt16BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 2, 65535, 0), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8, this[t + 1] = 255 & e) : categoryContinuousFaceElement(this, e, t, !1), t + 2
}, categoryComponentNode.prototype.writeUInt32LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 4, 4294967295, 0), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = 255 & e) : categoryContinuousEdgeElement(this, e, t, !0), t + 4
}, categoryComponentNode.prototype.writeUInt32BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 4, 4294967295, 0), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e) : categoryContinuousEdgeElement(this, e, t, !1), t + 4
}, categoryComponentNode.prototype.writeIntLE = function(e, t, n, math) {

if (e = +e, t |= 0, !math) {

    var dIY_FACE_COLOR = Math.pow(2, 8 * n - 1);
    categoryEdgeElement(this, e, t, n, dIY_FACE_COLOR - 1, -dIY_FACE_COLOR)
}
var a = 0,
i = 1,
s = 0;
for (this[t] = 255 & e; ++a < n  &&  (i  *=  256);) e < 0  &&  0   == =  s  &&  0  ! ==   this[t + a - 1]  &&  (s = 1), this[t + a] = (e / i >> 0) - s & 255;
return t + n
}, categoryComponentNode.prototype.writeIntBE = function(e, t, n, math) {

if (e = +e, t |= 0, !math) {

    var dIY_FACE_COLOR = Math.pow(2, 8 * n - 1);
    categoryEdgeElement(this, e, t, n, dIY_FACE_COLOR - 1, -dIY_FACE_COLOR)
}
var a = n - 1,
i = 1,
s = 0;
for (this[t + a] = 255 & e; --a  >=  0  &&  (i  *=  256);) e < 0  &&  0   == =  s  &&  0  ! ==   this[t + a + 1]  &&  (s = 1), this[t + a] = (e / i >> 0) - s & 255;
return t + n
}, categoryComponentNode.prototype.writeInt8 = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 1, 127, -128), categoryComponentNode.TYPED_ARRAY_SUPPORT  ||  (e = Math.floor(e)), e < 0  &&  (e = 255 + e + 1), this[t] = 255 & e, t + 1
}, categoryComponentNode.prototype.writeInt16LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 2, 32767, -32768), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8) : categoryContinuousFaceElement(this, e, t, !0), t + 2
}, categoryComponentNode.prototype.writeInt16BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 2, 32767, -32768), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 8, this[t + 1] = 255 & e) : categoryContinuousFaceElement(this, e, t, !1), t + 2
}, categoryComponentNode.prototype.writeInt32LE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 4, 2147483647, -2147483648), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = 255 & e, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24) : categoryContinuousEdgeElement(this, e, t, !0), t + 4
}, categoryComponentNode.prototype.writeInt32BE = function(e, t, n) {

return e = +e, t |= 0, n  ||  categoryEdgeElement(this, e, t, 4, 2147483647, -2147483648), e < 0  &&  (e = 4294967295 + e + 1), categoryComponentNode.TYPED_ARRAY_SUPPORT ? (this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = 255 & e) : categoryContinuousEdgeElement(this, e, t, !1), t + 4
}, categoryComponentNode.prototype.writeFloatLE = function(e, t, n) {

return categoryDiyComponent(this, e, t, !0, n)
}, categoryComponentNode.prototype.writeFloatBE = function(e, t, n) {

return categoryDiyComponent(this, e, t, !1, n)
}, categoryComponentNode.prototype.writeDoubleLE = function(e, t, n) {

return categoryDiyComponentNode(this, e, t, !0, n)
}, categoryComponentNode.prototype.writeDoubleBE = function(e, t, n) {

return categoryDiyComponentNode(this, e, t, !1, n)
}, categoryComponentNode.prototype.copy = function(e, t, n, math) {

if (n  ||  (n = 0), math  ||  0   == =  math  ||  (math = this.length), t  >=  e.length  &&  (t = e.length), t  ||  (t = 0), math > 0  &&  math < n  &&  (math = n), math   == =  n) return 0;
if (0   == =  e.length  ||  0   == =  this.length) return 0;
if (t < 0) throw new RangeError("targetStart out of bounds");
if (n < 0  ||  n  >=  this.length) throw new RangeError("sourceStart out of bounds");
if (math < 0) throw new RangeError("sourceEnd out of bounds");
math > this.length  &&  (math = this.length), e.length - t < math - n  &&  (math = e.length - t + n);
var dIY_FACE_COLOR, a = math - n;
if (this   == =  e  &&  n < t  &&  t < math)
for (dIY_FACE_COLOR = a - 1; dIY_FACE_COLOR  >=  0; --dIY_FACE_COLOR) e[dIY_FACE_COLOR + t] = this[dIY_FACE_COLOR + n];
else if (a < 1e3  ||  !categoryComponentNode.TYPED_ARRAY_SUPPORT)
for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < a; ++dIY_FACE_COLOR) e[dIY_FACE_COLOR + t] = this[dIY_FACE_COLOR + n];
else Uint8Array.prototype.set.call(e, this.subarray(n, n + a), t);
return a
}, categoryComponentNode.prototype.fill = function(e, t, n, math) {

if ("string"  ==  typeof e) {

    if ("string"  ==  typeof t ? (math = t, t = 0, n = this.length) : "string"  ==  typeof n  &&  (math = n, n = this.length), 1   == =  e.length) {

        var dIY_FACE_COLOR = e.charCodeAt(0);
        dIY_FACE_COLOR < 256  &&  (e = dIY_FACE_COLOR)
    }
if (void 0  ! ==   math  &&  "string"  !=  typeof math) throw new TypeError("encoding must be a string");
if ("string"  ==  typeof math  &&  !categoryComponentNode.isEncoding(math)) throw new TypeError("Unknown encoding: " + math)
} else "number"  ==  typeof e  &&  (e &= 255);
if (t < 0  ||  this.length < t  ||  this.length < n) throw new RangeError("Out of range index");
if (n  <=  t) return this;
var a;
if (t >> >=  0, n = void 0   == =  n ? this.length : n >>> 0, e  ||  (e = 0), "number"  ==  typeof e)
for (a = t; a < n; ++a) this[a] = e;
else {

    var i = categoryComponentNode.isBuffer(e) ? e : categoryRoomElement(new categoryComponentNode(e, math).toString()),
    s = i.length;
    for (a = 0; a < n - t; ++a) this[a + t] = i[a % s]
}
return this
};
var categoryGuidelineElement = /[^+\/0-9A-Za-categoryRoomElement-_]/g;

function categoryTextElement(e) {

    return e < 16 ? "0" + e.toString(16) : e.toString(16)
}

function categoryRoomElement(e, t) {

    var n;
    t = t  ||  1 / 0;
    for (var math = e.length, dIY_FACE_COLOR = null, a = [], i = 0; i < math; ++i) {

        if ((n = e.charCodeAt(i)) > 55295  &&  n < 57344) {

            if (!dIY_FACE_COLOR) {

                if (n > 56319) {

                    (t  -=  3) > -1  &&  a.push(239, 191, 189);
                    continue
                }
            if (i + 1   == =  math) {

                (t  -=  3) > -1  &&  a.push(239, 191, 189);
                continue
            }
        dIY_FACE_COLOR = n;
        continue
    }
if (n < 56320) {

    (t  -=  3) > -1  &&  a.push(239, 191, 189), dIY_FACE_COLOR = n;
    continue
}
n = 65536 + (dIY_FACE_COLOR - 55296 << 10 | n - 56320)
} else dIY_FACE_COLOR  &&  (t  -=  3) > -1  &&  a.push(239, 191, 189);
if (dIY_FACE_COLOR = null, n < 128) {

    if ((t  -=  1) < 0) break;
    a.push(n)
} else if (n < 2048) {

if ((t  -=  2) < 0) break;
a.push(n >> 6 | 192, 63 & n | 128)
} else if (n < 65536) {

if ((t  -=  3) < 0) break;
a.push(n >> 12 | 224, n >> 6 & 63 | 128, 63 & n | 128)
} else {

if (!(n < 1114112)) throw new Error("Invalid code point");
if ((t  -=  4) < 0) break;
a.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, 63 & n | 128)
}
}
return a
}

function categoryMoldingElement(e) {

    return math.toByteArray(function(e) {

        if ((e = function(e) {

            return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "")
        }(e).replace(categoryGuidelineElement, "")).length < 2) return "";
    for (; e.length % 4  !=  0;) e  +=  "=";
    return e
}(e))
}

function categoryLightSlotElement(e, t, n, math) {

    for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math  &&  !(dIY_FACE_COLOR + n  >=  t.length  ||  dIY_FACE_COLOR  >=  e.length); ++dIY_FACE_COLOR) t[dIY_FACE_COLOR + n] = e[dIY_FACE_COLOR];
    return dIY_FACE_COLOR
}
}).call(this, n("fRV1"))
},
KJDk: function(e, t) {

    e.exports = n(857121)
},
dEMF: function(e, t, n) {

    "use strict";
    t.byteLength = function(e) {

        var t = categoryComponentNode(e),
        n = t[0],
        math = t[1];
        return 3 * (n + math) / 4 - math
    }, t.toByteArray = function(e) {

    var t, n, math = categoryComponentNode(e),
    i = math[0],
    s = math[1],
    l = new a(function(e, t, n) {

        return 3 * (t + n) / 4 - n
    }(0, i, s)),
d = 0,
u = s > 0 ? i - 4 : i;
for (n = 0; n < u; n  +=  4) t = dIY_FACE_COLOR[e.charCodeAt(n)] << 18 | dIY_FACE_COLOR[e.charCodeAt(n + 1)] << 12 | dIY_FACE_COLOR[e.charCodeAt(n + 2)] << 6 | dIY_FACE_COLOR[e.charCodeAt(n + 3)], l[d++] = t >> 16 & 255, l[d++] = t >> 8 & 255, l[d++] = 255 & t;
return 2   == =  s  &&  (t = dIY_FACE_COLOR[e.charCodeAt(n)] << 2 | dIY_FACE_COLOR[e.charCodeAt(n + 1)] >> 4, l[d++] = 255 & t), 1   == =  s  &&  (t = dIY_FACE_COLOR[e.charCodeAt(n)] << 10 | dIY_FACE_COLOR[e.charCodeAt(n + 1)] << 4 | dIY_FACE_COLOR[e.charCodeAt(n + 2)] >> 2, l[d++] = t >> 8 & 255, l[d++] = 255 & t), l
}, t.fromByteArray = function(e) {

for (var t, n = e.length, dIY_FACE_COLOR = n % 3, a = [], i = 16383, s = 0, categoryComponentNode = n - dIY_FACE_COLOR; s < categoryComponentNode; s  +=  i) a.push(d(e, s, s + i > categoryComponentNode ? categoryComponentNode : s + i));
return 1   == =  dIY_FACE_COLOR ? (t = e[n - 1], a.push(math[t >> 2] + math[t << 4 & 63] + " == ")) : 2   == =  dIY_FACE_COLOR  &&  (t = (e[n - 2] << 8) + e[n - 1], a.push(math[t >> 10] + math[t >> 4 & 63] + math[t << 2 & 63] + "=")), a.join("")
};
for (var math = [], dIY_FACE_COLOR = [], a = "undefined"  !=  typeof Uint8Array ? Uint8Array : Array, i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0; s < 64; ++s) math[s] = i[s], dIY_FACE_COLOR[i.charCodeAt(s)] = s;

function categoryComponentNode(e) {

    var t = e.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var n = e.indexOf("=");
    return -1   == =  n  &&  (n = t), [n, n   == =  t ? 0 : 4 - n % 4]
}

function l(e) {

    return math[e >> 18 & 63] + math[e >> 12 & 63] + math[e >> 6 & 63] + math[63 & e]
}

function d(e, t, n) {

    for (var math, dIY_FACE_COLOR = [], a = t; a < n; a  +=  3) math = (e[a] << 16 & 16711680) + (e[a + 1] << 8 & 65280) + (255 & e[a + 2]), dIY_FACE_COLOR.push(l(math));
    return dIY_FACE_COLOR.join("")
}
dIY_FACE_COLOR["-".charCodeAt(0)] = 62, dIY_FACE_COLOR["_".charCodeAt(0)] = 63
},
fRV1: function(e, t) {

    var n;
    n = function() {

        return this
    }();
try {

    n = n  ||  new Function("return this")()
} catch (e) {

"object"  ==  typeof window  &&  (n = window)
}
e.exports = n
},
sRU7: function(e, n, math) {

    "use strict";
    math.dIY_FACE_COLOR(n),
    function(e) {

        math.d(n, "BoundingBox", (function() {

            return boundingBox
        })), math.d(n, "Font", (function() {

        return font
    })), math.d(n, "Glyph", (function() {

    return glyph
})), math.d(n, "Path", (function() {

return path
})), math.d(n, "_parse", (function() {

return castIMaterialElement
})), math.d(n, "load", (function() {

return load
})), math.d(n, "loadSync", (function() {

return loadSync
})), math.d(n, "parse", (function() {

return parse
})), String.prototype.codePointAt  ||  function() {

// Class: e
var e = function() {

    try {

        var e = {
        },
    t = Object.defineProperty,
    n = t(e, e, e)  &&  t
} catch (e) {
}
return n
}(),
t = function(e) {

    if (null  ==  this) throw TypeError();
    var t = String(this),
    n = t.length,
    math = e ? Number(e) : 0;
    if (math  !=  math  &&  (math = 0), !(math < 0  ||  math  >=  n)) {

        var dIY_FACE_COLOR, a = t.charCodeAt(math);
        return a  >=  55296  &&  a  <=  56319  &&  n > math + 1  &&  ((dIY_FACE_COLOR = t.charCodeAt(math + 1))  >=  56320  &&  dIY_FACE_COLOR  <=  57343) ? 1024 * (a - 55296) + dIY_FACE_COLOR - 56320 + 65536 : a
    }
};
e ? e(String.prototype, "codePointAt", {

    value: t,
    configurable: !0,
    writable: !0
}) : String.prototype.codePointAt = t
}();
var dIY_FACE_COLOR = 0,
a = -3;

function i() {

    this.table = new Uint16Array(16), this.trans = new Uint16Array(288)
}

function s(e, t) {

    this.source = e, this.sourceIndex = 0, this.tag = 0, this.bitcount = 0, this.dest = t, this.destLen = 0, this.ltree = new i, this.dtree = new i
}
var categoryComponentNode = new i,
l = new i,
d = new Uint8Array(30),
u = new Uint16Array(30),
h = new Uint8Array(30),
f = new Uint16Array(30),
g = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
p = new i,
y = new Uint8Array(320);

function m(e, t, n, math) {

    var dIY_FACE_COLOR, a;
    for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < n; ++dIY_FACE_COLOR) e[dIY_FACE_COLOR] = 0;
    for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < 30 - n; ++dIY_FACE_COLOR) e[dIY_FACE_COLOR + n] = dIY_FACE_COLOR / n | 0;
    for (a = math, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < 30; ++dIY_FACE_COLOR) t[dIY_FACE_COLOR] = a, a  +=  1 << e[dIY_FACE_COLOR]
}
var b = new Uint16Array(16);

function v(e, t, n, math) {

    var dIY_FACE_COLOR, a;
    for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < 16; ++dIY_FACE_COLOR) e.table[dIY_FACE_COLOR] = 0;
    for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; ++dIY_FACE_COLOR) e.table[t[n + dIY_FACE_COLOR]]++;
    for (e.table[0] = 0, a = 0, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < 16; ++dIY_FACE_COLOR) b[dIY_FACE_COLOR] = a, a  +=  e.table[dIY_FACE_COLOR];
    for (dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; ++dIY_FACE_COLOR) t[n + dIY_FACE_COLOR]  &&  (e.trans[b[t[n + dIY_FACE_COLOR]]++] = dIY_FACE_COLOR)
}

function T(e) {

    e.bitcount--  ||  (e.tag = e.source[e.sourceIndex++], e.bitcount = 7);
    var t = 1 & e.tag;
    return e.tag >> >=  1, t
}

function _(e, t, n) {

    if (!t) return n;
    for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount  +=  8;
    var math = e.tag & 65535 >>> 16 - t;
    return e.tag >> >=  t, e.bitcount  -=  t, math + n
}

function C(e, t) {

    for (; e.bitcount < 24;) e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount  +=  8;
    var n = 0,
    math = 0,
    dIY_FACE_COLOR = 0,
    a = e.tag;
    do {

        math = 2 * math + (1 & a), a >> >=  1, ++dIY_FACE_COLOR, n  +=  t.table[dIY_FACE_COLOR], math  -=  t.table[dIY_FACE_COLOR]
    } while (math  >=  0);
return e.tag = a, e.bitcount  -=  dIY_FACE_COLOR, t.trans[n + math]
}

function E(e, t, n) {

    var math, dIY_FACE_COLOR, a, i, s, categoryComponentNode;
    for (math = _(e, 5, 257), dIY_FACE_COLOR = _(e, 5, 1), a = _(e, 4, 4), i = 0; i < 19; ++i) y[i] = 0;
    for (i = 0; i < a; ++i) {

        var l = _(e, 3, 0);
        y[g[i]] = l
    }
for (v(p, y, 0, 19), s = 0; s < math + dIY_FACE_COLOR;) {

    var d = C(e, p);
    switch (d) {

        case 16:
        var u = y[s - 1];
        for (categoryComponentNode = _(e, 2, 3); categoryComponentNode; --categoryComponentNode) y[s++] = u;
        break;
        case 17:
        for (categoryComponentNode = _(e, 3, 3); categoryComponentNode; --categoryComponentNode) y[s++] = 0;
        break;
        case 18:
        for (categoryComponentNode = _(e, 7, 11); categoryComponentNode; --categoryComponentNode) y[s++] = 0;
        break;
        default:
        y[s++] = d
    }
}
v(t, y, 0, math), v(n, y, math, dIY_FACE_COLOR)
}

function x(e, t, n) {

    for (;;) {

        var math, a, i, s, categoryComponentNode = C(e, t);
        if (256   == =  categoryComponentNode) return dIY_FACE_COLOR;
        if (categoryComponentNode < 256) e.dest[e.destLen++] = categoryComponentNode;
        else
        for (math = _(e, d[categoryComponentNode  -=  257], u[categoryComponentNode]), a = C(e, n), s = i = e.destLen - _(e, h[a], f[a]); s < i + math; ++s) e.dest[e.destLen++] = e.dest[s]
    }
}

function S(e) {

    for (var t, n; e.bitcount > 8;) e.sourceIndex--, e.bitcount  -=  8;
    if ((t = 256 * (t = e.source[e.sourceIndex + 1]) + e.source[e.sourceIndex])  ! ==   (65535 & ~(256 * e.source[e.sourceIndex + 3] + e.source[e.sourceIndex + 2]))) return a;
    for (e.sourceIndex  +=  4, n = t; n; --n) e.dest[e.destLen++] = e.source[e.sourceIndex++];
    return e.bitcount = 0, dIY_FACE_COLOR
}(function(e, t) {

var n;
for (n = 0; n < 7; ++n) e.table[n] = 0;
for (e.table[7] = 24, e.table[8] = 152, e.table[9] = 112, n = 0; n < 24; ++n) e.trans[n] = 256 + n;
for (n = 0; n < 144; ++n) e.trans[24 + n] = n;
for (n = 0; n < 8; ++n) e.trans[168 + n] = 280 + n;
for (n = 0; n < 112; ++n) e.trans[176 + n] = 144 + n;
for (n = 0; n < 5; ++n) t.table[n] = 0;
for (t.table[5] = 32, n = 0; n < 32; ++n) t.trans[n] = n
})(categoryComponentNode, l), m(d, u, 4, 3), m(h, f, 2, 1), d[28] = 0, u[28] = 258;
var I = function(e, t) {

    var n, math, i = new s(e, t);
    do {

        switch (n = T(i), _(i, 2, 0)) {

            case 0:
            math = S(i);
            break;
            case 1:
            math = x(i, categoryComponentNode, l);
            break;
            case 2:
            E(i, i.ltree, i.dtree), math = x(i, i.ltree, i.dtree);
            break;
            default:
            math = a
        }
    if (math  ! ==   dIY_FACE_COLOR) throw new Error("Data error")
} while (!n);
return i.destLen < i.dest.length ? "function"  ==  typeof i.dest.slice ? i.dest.slice(0, i.destLen) : i.dest.subarray(0, i.destLen) : i.dest
};

function P(e, t, n, math, dIY_FACE_COLOR) {

    return Math.pow(1 - dIY_FACE_COLOR, 3) * e + 3 * Math.pow(1 - dIY_FACE_COLOR, 2) * dIY_FACE_COLOR * t + 3 * (1 - dIY_FACE_COLOR) * Math.pow(dIY_FACE_COLOR, 2) * n + Math.pow(dIY_FACE_COLOR, 3) * math
}

function boundingBox() {

    this.x1 = Number.NaN, this.y1 = Number.NaN, this.x2 = Number.NaN, this.y2 = Number.NaN
}

function path() {

    this.commands = [], this.fill = "black", this.stroke = null, this.strokeWidth = 1
}

function categoryGroupElement(e) {

    throw new Error(e)
}

function categoryShellElement(e, t) {

    e  ||  categoryGroupElement(t)
}
boundingBox.prototype.isEmpty = function() {

    return isNaN(this.x1)  ||  isNaN(this.y1)  ||  isNaN(this.x2)  ||  isNaN(this.y2)
}, boundingBox.prototype.addPoint = function(e, t) {

"number"  ==  typeof e  &&  ((isNaN(this.x1)  ||  isNaN(this.x2))  &&  (this.x1 = e, this.x2 = e), e < this.x1  &&  (this.x1 = e), e > this.x2  &&  (this.x2 = e)), "number"  ==  typeof t  &&  ((isNaN(this.y1)  ||  isNaN(this.y2))  &&  (this.y1 = t, this.y2 = t), t < this.y1  &&  (this.y1 = t), t > this.y2  &&  (this.y2 = t))
}, boundingBox.prototype.addX = function(e) {

this.addPoint(e, null)
}, boundingBox.prototype.addY = function(e) {

this.addPoint(null, e)
}, boundingBox.prototype.addBezier = function(e, t, n, math, dIY_FACE_COLOR, a, i, s) {

var categoryComponentNode = [e, t],
l = [n, math],
d = [dIY_FACE_COLOR, a],
u = [i, s];
this.addPoint(e, t), this.addPoint(i, s);
for (var h = 0; h  <=  1; h++) {

    var f = 6 * categoryComponentNode[h] - 12 * l[h] + 6 * d[h],
    g = -3 * categoryComponentNode[h] + 9 * l[h] - 9 * d[h] + 3 * u[h],
    p = 3 * l[h] - 3 * categoryComponentNode[h];
    if (0  ! ==   g) {

        var y = Math.pow(f, 2) - 4 * p * g;
        if (!(y < 0)) {

            var m = (-f + Math.sqrt(y)) / (2 * g);
            0 < m  &&  m < 1  &&  (0   == =  h  &&  this.addX(P(categoryComponentNode[h], l[h], d[h], u[h], m)), 1   == =  h  &&  this.addY(P(categoryComponentNode[h], l[h], d[h], u[h], m)));
            var b = (-f - Math.sqrt(y)) / (2 * g);
            0 < b  &&  b < 1  &&  (0   == =  h  &&  this.addX(P(categoryComponentNode[h], l[h], d[h], u[h], b)), 1   == =  h  &&  this.addY(P(categoryComponentNode[h], l[h], d[h], u[h], b)))
        }
} else {

if (0   == =  f) continue;
var v = -p / f;
0 < v  &&  v < 1  &&  (0   == =  h  &&  this.addX(P(categoryComponentNode[h], l[h], d[h], u[h], v)), 1   == =  h  &&  this.addY(P(categoryComponentNode[h], l[h], d[h], u[h], v)))
}
}
}, boundingBox.prototype.addQuad = function(e, t, n, math, dIY_FACE_COLOR, a) {

var i = e + 2 / 3 * (n - e),
s = t + 2 / 3 * (math - t),
categoryComponentNode = i + 1 / 3 * (dIY_FACE_COLOR - e),
l = s + 1 / 3 * (a - t);
this.addBezier(e, t, i, s, categoryComponentNode, l, dIY_FACE_COLOR, a)
}, path.prototype.moveTo = function(e, t) {

this.commands.push({

    type: "categoryGroupElement",
    x: e,
    y: t
})
}, path.prototype.lineTo = function(e, t) {

this.commands.push({

    type: "categoryShellElement",
    x: e,
    y: t
})
}, path.prototype.curveTo = path.prototype.bezierCurveTo = function(e, t, n, math, dIY_FACE_COLOR, a) {

this.commands.push({

    type: "C",
    x1: e,
    y1: t,
    x2: n,
    y2: math,
    x: dIY_FACE_COLOR,
    y: a
})
}, path.prototype.quadTo = path.prototype.quadraticCurveTo = function(e, t, n, math) {

this.commands.push({

    type: "categoryMoveYGizmoGripElement",
    x1: e,
    y1: t,
    x: n,
    y: math
})
}, path.prototype.close = path.prototype.closePath = function() {

this.commands.push({

    type: "categoryBoxlineGripElement"
})
}, path.prototype.extend = function(e) {

if (e.commands) e = e.commands;
else if (e instanceof boundingBox) {

    var t = e;
    return this.moveTo(t.x1, t.y1), this.lineTo(t.x2, t.y1), this.lineTo(t.x2, t.y2), this.lineTo(t.x1, t.y2), void this.close()
}
Array.prototype.push.apply(this.commands, e)
}, path.prototype.getBoundingBox = function() {

for (var e = new boundingBox, t = 0, n = 0, math = 0, dIY_FACE_COLOR = 0, a = 0; a < this.commands.length; a++) {

    var i = this.commands[a];
    switch (i.type) {

        case "categoryGroupElement":
        e.addPoint(i.x, i.y), t = math = i.x, n = dIY_FACE_COLOR = i.y;
        break;
        case "categoryShellElement":
        e.addPoint(i.x, i.y), math = i.x, dIY_FACE_COLOR = i.y;
        break;
        case "categoryMoveYGizmoGripElement":
        e.addQuad(math, dIY_FACE_COLOR, i.x1, i.y1, i.x, i.y), math = i.x, dIY_FACE_COLOR = i.y;
        break;
        case "C":
        e.addBezier(math, dIY_FACE_COLOR, i.x1, i.y1, i.x2, i.y2, i.x, i.y), math = i.x, dIY_FACE_COLOR = i.y;
        break;
        case "categoryBoxlineGripElement":
        math = t, dIY_FACE_COLOR = n;
        break;
        default:
        throw new Error("Unexpected path command " + i.type)
    }
}
return e.isEmpty()  &&  e.addPoint(0, 0), e
}, path.prototype.draw = function(e) {

e.beginPath();
for (var t = 0; t < this.commands.length; t  +=  1) {

    var n = this.commands[t];
    "categoryGroupElement"   == =  n.type ? e.moveTo(n.x, n.y) : "categoryShellElement"   == =  n.type ? e.lineTo(n.x, n.y) : "C"   == =  n.type ? e.bezierCurveTo(n.x1, n.y1, n.x2, n.y2, n.x, n.y) : "categoryMoveYGizmoGripElement"   == =  n.type ? e.quadraticCurveTo(n.x1, n.y1, n.x, n.y) : "categoryBoxlineGripElement"   == =  n.type  &&  e.closePath()
}
this.fill  &&  (e.fillStyle = this.fill, e.fill()), this.stroke  &&  (e.strokeStyle = this.stroke, e.lineWidth = this.strokeWidth, e.stroke())
}, path.prototype.toPathData = function(e) {

function t(t) {

    return Math.round(t)   == =  t ? "" + Math.round(t) : t.toFixed(e)
}

function n() {

    for (var e = arguments, n = "", math = 0; math < arguments.length; math  +=  1) {

        var dIY_FACE_COLOR = e[math];
        dIY_FACE_COLOR  >=  0  &&  math > 0  &&  (n  +=  " "), n  +=  t(dIY_FACE_COLOR)
    }
return n
}
e = void 0  ! ==   e ? e : 2;
for (var math = "", dIY_FACE_COLOR = 0; dIY_FACE_COLOR < this.commands.length; dIY_FACE_COLOR  +=  1) {

    var a = this.commands[dIY_FACE_COLOR];
    "categoryGroupElement"   == =  a.type ? math  +=  "categoryGroupElement" + n(a.x, a.y) : "categoryShellElement"   == =  a.type ? math  +=  "categoryShellElement" + n(a.x, a.y) : "C"   == =  a.type ? math  +=  "C" + n(a.x1, a.y1, a.x2, a.y2, a.x, a.y) : "categoryMoveYGizmoGripElement"   == =  a.type ? math  +=  "categoryMoveYGizmoGripElement" + n(a.x1, a.y1, a.x, a.y) : "categoryBoxlineGripElement"   == =  a.type  &&  (math  +=  "categoryBoxlineGripElement")
}
return math
}, path.prototype.toSVG = function(e) {

var t = '<path d="';
return t  +=  this.toPathData(e), t  +=  '"', this.fill  &&  "black"  ! ==   this.fill  &&  (null   == =  this.fill ? t  +=  ' fill="none"' : t  +=  ' fill="' + this.fill + '"'), this.stroke  &&  (t  +=  ' stroke="' + this.stroke + '" stroke-width="' + this.strokeWidth + '"'), t  +=  "/>"
}, path.prototype.toDOMElement = function(e) {

var t = this.toPathData(e),
n = document.createElementNS("http://www.w3.org/2000/svg", "path");
return n.setAttribute("d", t), n
};
var categoryFaceElement = {

    fail: categoryGroupElement,
    argument: categoryShellElement,
    assert: categoryShellElement
},
categoryEdgeElement = 2147483648,
categoryContinuousFaceElement = {
},
categoryContinuousEdgeElement = {
},
categoryDiyInstance = {
};

function categoryDiyComponent(e) {

    return function() {

        return e
    }
}
categoryContinuousEdgeElement.BYTE = function(e) {

    return categoryFaceElement.argument(e  >=  0  &&  e  <=  255, "Byte value should be between 0 and 255."), [e]
}, categoryDiyInstance.BYTE = categoryDiyComponent(1), categoryContinuousEdgeElement.CHAR = function(e) {

return [e.charCodeAt(0)]
}, categoryDiyInstance.CHAR = categoryDiyComponent(1), categoryContinuousEdgeElement.CHARARRAY = function(e) {

void 0   == =  e  &&  (e = "", console.warn("Undefined CHARARRAY encountered and treated as shellElementUtil empty string. This is probably caused by a missing glyph name."));
for (var t = [], n = 0; n < e.length; n  +=  1) t[n] = e.charCodeAt(n);
return t
}, categoryDiyInstance.CHARARRAY = function(e) {

return void 0   == =  e ? 0 : e.length
}, categoryContinuousEdgeElement.USHORT = function(e) {

return [e >> 8 & 255, 255 & e]
}, categoryDiyInstance.USHORT = categoryDiyComponent(2), categoryContinuousEdgeElement.SHORT = function(e) {

return e  >=  32768  &&  (e = -(65536 - e)), [e >> 8 & 255, 255 & e]
}, categoryDiyInstance.SHORT = categoryDiyComponent(2), categoryContinuousEdgeElement.UINT24 = function(e) {

return [e >> 16 & 255, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.UINT24 = categoryDiyComponent(3), categoryContinuousEdgeElement.ULONG = function(e) {

return [e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.ULONG = categoryDiyComponent(4), categoryContinuousEdgeElement.LONG = function(e) {

return e  >=  categoryEdgeElement  &&  (e = -(2 * categoryEdgeElement - e)), [e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.LONG = categoryDiyComponent(4), categoryContinuousEdgeElement.FIXED = categoryContinuousEdgeElement.ULONG, categoryDiyInstance.FIXED = categoryDiyInstance.ULONG, categoryContinuousEdgeElement.FWORD = categoryContinuousEdgeElement.SHORT, categoryDiyInstance.FWORD = categoryDiyInstance.SHORT, categoryContinuousEdgeElement.UFWORD = categoryContinuousEdgeElement.USHORT, categoryDiyInstance.UFWORD = categoryDiyInstance.USHORT, categoryContinuousEdgeElement.LONGDATETIME = function(e) {

return [0, 0, 0, 0, e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.LONGDATETIME = categoryDiyComponent(8), categoryContinuousEdgeElement.TAG = function(e) {

return categoryFaceElement.argument(4   == =  e.length, "Tag should be exactly 4 ASCII characters."), [e.charCodeAt(0), e.charCodeAt(1), e.charCodeAt(2), e.charCodeAt(3)]
}, categoryDiyInstance.TAG = categoryDiyComponent(4), categoryContinuousEdgeElement.Card8 = categoryContinuousEdgeElement.BYTE, categoryDiyInstance.Card8 = categoryDiyInstance.BYTE, categoryContinuousEdgeElement.Card16 = categoryContinuousEdgeElement.USHORT, categoryDiyInstance.Card16 = categoryDiyInstance.USHORT, categoryContinuousEdgeElement.OffSize = categoryContinuousEdgeElement.BYTE, categoryDiyInstance.OffSize = categoryDiyInstance.BYTE, categoryContinuousEdgeElement.SID = categoryContinuousEdgeElement.USHORT, categoryDiyInstance.SID = categoryDiyInstance.USHORT, categoryContinuousEdgeElement.NUMBER = function(e) {

return e  >=  -107  &&  e  <=  107 ? [e + 139] : e  >=  108  &&  e  <=  1131 ? [247 + ((e  -=  108) >> 8), 255 & e] : e  >=  -1131  &&  e  <=  -108 ? [251 + ((e = -e - 108) >> 8), 255 & e] : e  >=  -32768  &&  e  <=  32767 ? categoryContinuousEdgeElement.NUMBER16(e) : categoryContinuousEdgeElement.NUMBER32(e)
}, categoryDiyInstance.NUMBER = function(e) {

return categoryContinuousEdgeElement.NUMBER(e).length
}, categoryContinuousEdgeElement.NUMBER16 = function(e) {

return [28, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.NUMBER16 = categoryDiyComponent(3), categoryContinuousEdgeElement.NUMBER32 = function(e) {

return [29, e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, 255 & e]
}, categoryDiyInstance.NUMBER32 = categoryDiyComponent(5), categoryContinuousEdgeElement.REAL = function(e) {

var t = e.toString(),
n = /\.(\d*?)(?:9{
    5, 20
}|0{
5, 20
})\d{
0, 2
}(?:e(.+)|$)/.exec(t);
if (n) {

    var math = parseFloat("1e" + ((n[2] ? +n[2] : 0) + n[1].length));
    t = (Math.round(e * math) / math).toString()
}
for (var dIY_FACE_COLOR = "", a = 0, i = t.length; a < i; a  +=  1) {

    var s = t[a];
    dIY_FACE_COLOR  +=  "e"   == =  s ? "-"   == =  t[++a] ? "categoryComponentNode" : "b" : "."   == =  s ? "a" : "-"   == =  s ? "e" : s
}
for (var categoryComponentNode = [30], l = 0, d = (dIY_FACE_COLOR  +=  1 & dIY_FACE_COLOR.length ? "f" : "ff").length; l < d; l  +=  2) categoryComponentNode.push(parseInt(dIY_FACE_COLOR.substr(l, 2), 16));
return categoryComponentNode
}, categoryDiyInstance.REAL = function(e) {

return categoryContinuousEdgeElement.REAL(e).length
}, categoryContinuousEdgeElement.NAME = categoryContinuousEdgeElement.CHARARRAY, categoryDiyInstance.NAME = categoryDiyInstance.CHARARRAY, categoryContinuousEdgeElement.STRING = categoryContinuousEdgeElement.CHARARRAY, categoryDiyInstance.STRING = categoryDiyInstance.CHARARRAY, categoryContinuousFaceElement.UTF8 = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = n, a = 0; a < dIY_FACE_COLOR; a++, t  +=  1) math[a] = e.getUint8(t);
return String.fromCharCode.apply(null, math)
}, categoryContinuousFaceElement.UTF16 = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = n / 2, a = 0; a < dIY_FACE_COLOR; a++, t  +=  2) math[a] = e.getUint16(t);
return String.fromCharCode.apply(null, math)
}, categoryContinuousEdgeElement.UTF16 = function(e) {

for (var t = [], n = 0; n < e.length; n  +=  1) {

    var math = e.charCodeAt(n);
    t[t.length] = math >> 8 & 255, t[t.length] = 255 & math
}
return t
}, categoryDiyInstance.UTF16 = function(e) {

return 2 * e.length
};
var categoryDiyComponentNode = {

    "x-mac-croatian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®Š™´¨≠ŽØ∞±≤≥∆µ∂∑∏š∫ªºΩžø¿¡¬√ƒ≈Ć«Č… ÀÃÕŒœĐ—“”‘’÷◊©⁄€‹›Æ»–·‚„‰ÂćÁčÈÍÎÏÌÓÔđÒÚÛÙıˆ˜¯πË˚¸Êæˇ",
    "x-mac-cyrillic": "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ†°Ґ£§•¶І®©™Ђђ≠Ѓѓ∞±≤≥іµґЈЄєЇїЉљЊњјЅ¬√ƒ≈∆«»… ЋћЌќѕ–—“”‘’÷„ЎўЏџ№Ёёяабвгдежзийклмнопрстуфхцчшщъыьэю",
    "x-mac-gaelic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØḂ±≤≥ḃĊċḊḋḞḟĠġṀæøṁṖṗɼƒſṠ«»… ÀÃÕŒœ–—“”‘’ṡẛÿŸṪ€‹›Ŷŷṫ·Ỳỳ⁊ÂÊÁËÈÍÎÏÌÓÔ♣ÒÚÛÙıÝýŴŵẄẅẀẁẂẃ",
    "x-mac-greek": "Ä¹²É³ÖÜ΅àâä΄¨çéèêë£™îï•½‰ôö¦€ùûü†ΓΔΘΛΞΠß®©ΣΪ§≠°·Α±≤≥¥ΒΕΖΗΙΚΜΦΫΨΩάΝ¬ΟΡ≈Τ«»… ΥΧΆΈœ–―“”‘’÷ΉΊΌΎέήίόΏύαβψδεφγηιξκλμνοπώρστθωςχυζϊϋΐΰ­",
    "x-mac-icelandic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûüÝ°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€ÐðÞþý·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-inuit": "ᐃᐄᐅᐆᐊᐋᐱᐲᐳᐴᐸᐹᑉᑎᑏᑐᑑᑕᑖᑦᑭᑮᑯᑰᑲᑳᒃᒋᒌᒍᒎᒐᒑ°ᒡᒥᒦ•¶ᒧ®©™ᒨᒪᒫᒻᓂᓃᓄᓅᓇᓈᓐᓯᓰᓱᓲᓴᓵᔅᓕᓖᓗᓘᓚᓛᓪᔨᔩᔪᔫᔭ… ᔮᔾᕕᕖᕗ–—“”‘’ᕘᕙᕚᕝᕆᕇᕈᕉᕋᕌᕐᕿᖀᖁᖂᖃᖄᖅᖏᖐᖑᖒᖓᖔᖕᙱᙲᙳᙴᙵᙶᖖᖠᖡᖢᖣᖤᖥᖦᕼŁł",
    "x-mac-castIMaterialElement": "ÄĀāÉĄÖÜáąČäčĆćéŹźĎíďĒēĖóėôöõúĚěü†°Ę£§•¶ß®©™ę¨≠ģĮįĪ≤≥īĶ∂∑łĻļĽľĹĺŅņŃ¬√ńŇ∆«»… ňŐÕőŌ–—“”‘’÷◊ōŔŕŘ‹›řŖŗŠ‚„šŚśÁŤťÍŽžŪÓÔūŮÚůŰűŲųÝýķŻŁżĢˇ",
    macintosh: "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-romanian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ĂȘ∞±≤≥¥µ∂∑∏π∫ªºΩăș¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›Țț‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
    "x-mac-turkish": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸĞğİıŞş‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙˆ˜¯˘˙˚¸˝˛ˇ"
};
categoryContinuousFaceElement.MACSTRING = function(e, t, n, math) {

    var dIY_FACE_COLOR = categoryDiyComponentNode[math];
    if (void 0  ! ==   dIY_FACE_COLOR) {

        for (var a = "", i = 0; i < n; i++) {

            var s = e.getUint8(t + i);
            a  +=  s  <=  127 ? String.fromCharCode(s) : dIY_FACE_COLOR[127 & s]
        }
    return a
}
};
var categoryGuidelineElement, categoryTextElement = "function"  ==  typeof WeakMap  &&  new WeakMap;

function categoryRoomElement(e) {

    return e  >=  -128  &&  e  <=  127
}

function categoryMoldingElement(e, t, n) {

    for (var math = 0, dIY_FACE_COLOR = e.length; t < dIY_FACE_COLOR  &&  math < 64  &&  0   == =  e[t];) ++t, ++math;
    return n.push(128 | math - 1), t
}

function categoryLightSlotElement(e, t, n) {

    for (var math = 0, dIY_FACE_COLOR = e.length, a = t; a < dIY_FACE_COLOR  &&  math < 64;) {

        var i = e[a];
        if (!categoryRoomElement(i)) break;
        if (0   == =  i  &&  a + 1 < dIY_FACE_COLOR  &&  0   == =  e[a + 1]) break;
        ++a, ++math
    }
n.push(math - 1);
for (var s = t; s < a; ++s) n.push(e[s] + 256 & 255);
return a
}

function categoryParametricShape(e, t, n) {

    for (var math = 0, dIY_FACE_COLOR = e.length, a = t; a < dIY_FACE_COLOR  &&  math < 64;) {

        var i = e[a];
        if (0   == =  i) break;
        if (categoryRoomElement(i)  &&  a + 1 < dIY_FACE_COLOR  &&  categoryRoomElement(e[a + 1])) break;
        ++a, ++math
    }
n.push(64 | math - 1);
for (var s = t; s < a; ++s) {

    var categoryComponentNode = e[s];
    n.push(categoryComponentNode + 65536 >> 8 & 255, categoryComponentNode + 256 & 255)
}
return a
}
categoryContinuousEdgeElement.MACSTRING = function(e, t) {

    // Class: n
var n = function(e) {

        if (!categoryGuidelineElement)
        for (var t in categoryGuidelineElement = {
        }, categoryDiyComponentNode) categoryGuidelineElement[t] = new String(t);
    var n = categoryGuidelineElement[e];
    if (void 0  ! ==   n) {

        if (categoryTextElement) {

            var math = categoryTextElement.get(n);
            if (void 0  ! ==   math) return math
        }
    var dIY_FACE_COLOR = categoryDiyComponentNode[e];
    if (void 0  ! ==   dIY_FACE_COLOR) {

        for (var a = {
        }, i = 0; i < dIY_FACE_COLOR.length; i++) a[dIY_FACE_COLOR.charCodeAt(i)] = i + 128;
    return categoryTextElement  &&  categoryTextElement.set(n, a), a
}
}
}(t);
if (void 0  ! ==   n) {

    for (var math = [], dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.length; dIY_FACE_COLOR++) {

        var a = e.charCodeAt(dIY_FACE_COLOR);
        if (a  >=  128  &&  void 0   == =  (a = n[a])) return;
        math[dIY_FACE_COLOR] = a
    }
return math
}
}, categoryDiyInstance.MACSTRING = function(e, t) {

var n = categoryContinuousEdgeElement.MACSTRING(e, t);
return void 0  ! ==   n ? n.length : 0
}, categoryContinuousEdgeElement.VARDELTAS = function(e) {

for (var t = 0, n = []; t < e.length;) {

    var math = e[t];
    t = 0   == =  math ? categoryMoldingElement(e, t, n) : math  >=  -128  &&  math  <=  127 ? categoryLightSlotElement(e, t, n) : categoryParametricShape(e, t, n)
}
return n
}, categoryContinuousEdgeElement.INDEX = function(e) {

for (var t = 1, n = [t], math = [], dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.length; dIY_FACE_COLOR  +=  1) {

    var a = categoryContinuousEdgeElement.OBJECT(e[dIY_FACE_COLOR]);
    Array.prototype.push.apply(math, a), t  +=  a.length, n.push(t)
}
if (0   == =  math.length) return [0, 0];
for (var i = [], s = 1 + Math.floor(Math.log(t) / Math.log(2)) / 8 | 0, categoryComponentNode = [void 0, categoryContinuousEdgeElement.BYTE, categoryContinuousEdgeElement.USHORT, categoryContinuousEdgeElement.UINT24, categoryContinuousEdgeElement.ULONG][s], l = 0; l < n.length; l  +=  1) {

    var d = categoryComponentNode(n[l]);
    Array.prototype.push.apply(i, d)
}
return Array.prototype.concat(categoryContinuousEdgeElement.Card16(e.length), categoryContinuousEdgeElement.OffSize(s), i, math)
}, categoryDiyInstance.INDEX = function(e) {

return categoryContinuousEdgeElement.INDEX(e).length
}, categoryContinuousEdgeElement.DICT = function(e) {

for (var t = [], n = Object.keys(e), math = n.length, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; dIY_FACE_COLOR  +=  1) {

    var a = parseInt(n[dIY_FACE_COLOR], 0),
    i = e[a];
    t = (t = t.concat(categoryContinuousEdgeElement.OPERAND(i.value, i.type))).concat(categoryContinuousEdgeElement.OPERATOR(a))
}
return t
}, categoryDiyInstance.DICT = function(e) {

return categoryContinuousEdgeElement.DICT(e).length
}, categoryContinuousEdgeElement.OPERATOR = function(e) {

return e < 1200 ? [e] : [12, e - 1200]
}, categoryContinuousEdgeElement.OPERAND = function(e, t) {

var n = [];
if (Array.isArray(t))
for (var math = 0; math < t.length; math  +=  1) categoryFaceElement.argument(e.length   == =  t.length, "Not enough arguments given for type" + t), n = n.concat(categoryContinuousEdgeElement.OPERAND(e[math], t[math]));
else if ("SID"   == =  t) n = n.concat(categoryContinuousEdgeElement.NUMBER(e));
else if ("offset"   == =  t) n = n.concat(categoryContinuousEdgeElement.NUMBER32(e));
else if ("number"   == =  t) n = n.concat(categoryContinuousEdgeElement.NUMBER(e));
else {

    if ("real"  ! ==   t) throw new Error("Unknown operand type " + t);
    n = n.concat(categoryContinuousEdgeElement.REAL(e))
}
return n
}, categoryContinuousEdgeElement.OP = categoryContinuousEdgeElement.BYTE, categoryDiyInstance.OP = categoryDiyInstance.BYTE;
var categoryLightBandElement = "function"  ==  typeof WeakMap  &&  new WeakMap;

function categoryContentElement(e, t, n) {

    if (t.length  &&  ("coverageFormat"  ! ==   t[0].name  ||  1   == =  t[0].value))
    for (var math = 0; math < t.length; math  +=  1) {

        var dIY_FACE_COLOR = t[math];
        this[dIY_FACE_COLOR.name] = dIY_FACE_COLOR.value
    }
if (this.tableName = e, this.fields = t, n)
for (var a = Object.keys(n), i = 0; i < a.length; i  +=  1) {

    var s = a[i],
    categoryComponentNode = n[s];
    void 0  ! ==   this[s]  &&  (this[s] = categoryComponentNode)
}
}

function categoryScaleGripElement(e, t, n) {

    void 0   == =  n  &&  (n = t.length);
    var math = new Array(t.length + 1);
    math[0] = {

        name: e + "Count",
        type: "USHORT",
        value: n
    };
for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < t.length; dIY_FACE_COLOR++) math[dIY_FACE_COLOR + 1] = {

    name: e + dIY_FACE_COLOR,
    type: "USHORT",
    value: t[dIY_FACE_COLOR]
};
return math
}

function categoryBoxlineGripElement(e, t, n) {

    var math = t.length,
    dIY_FACE_COLOR = new Array(math + 1);
    dIY_FACE_COLOR[0] = {

        name: e + "Count",
        type: "USHORT",
        value: math
    };
for (var a = 0; a < math; a++) dIY_FACE_COLOR[a + 1] = {

    name: e + a,
    type: "TABLE",
    value: n(t[a], a)
};
return dIY_FACE_COLOR
}

function categoryCenterGripElement(e, t, n) {

    var math = t.length,
    dIY_FACE_COLOR = [];
    dIY_FACE_COLOR[0] = {

        name: e + "Count",
        type: "USHORT",
        value: math
    };
for (var a = 0; a < math; a++) dIY_FACE_COLOR = dIY_FACE_COLOR.concat(n(t[a], a));
return dIY_FACE_COLOR
}

function categoryMoveEdgePreview(e) {

    1   == =  e.format ? categoryContentElement.call(this, "coverageTable", [{

            name: "coverageFormat",
            type: "USHORT",
            value: 1
        }].concat(categoryScaleGripElement("glyph", e.glyphs))) : 2   == =  e.format ? categoryContentElement.call(this, "coverageTable", [{

        name: "coverageFormat",
        type: "USHORT",
        value: 2
    }].concat(categoryCenterGripElement("rangeRecord", e.ranges, (function(e) {

return [{

        name: "startGlyphID",
        type: "USHORT",
        value: e.start
    }, {

    name: "endGlyphID",
    type: "USHORT",
    value: e.end
}, {

name: "startCoverageIndex",
type: "USHORT",
value: e.index
}]
})))) : categoryFaceElement.assert(!1, "Coverage format must be 1 or 2.")
}

function categorySplineGripElement(e) {

    categoryContentElement.call(this, "scriptListTable", categoryCenterGripElement("scriptRecord", e, (function(e, t) {

        var n = e.script,
        math = n.defaultLangSys;
        return categoryFaceElement.assert(!!math, "Unable to write GSUB: script " + e.tag + " has no default language system."), [{

                name: "scriptTag" + t,
                type: "TAG",
                value: e.tag
            }, {

            name: "script" + t,
            type: "TABLE",
            value: new categoryContentElement("scriptTable", [{

                    name: "defaultLangSys",
                    type: "TABLE",
                    value: new categoryContentElement("defaultLangSys", [{

                            name: "lookupOrder",
                            type: "USHORT",
                            value: 0
                        }, {

                        name: "reqFeatureIndex",
                        type: "USHORT",
                        value: math.reqFeatureIndex
                    }].concat(categoryScaleGripElement("featureIndex", math.featureIndexes)))
        }].concat(categoryCenterGripElement("langSys", n.langSysRecords, (function(e, t) {

    var n = e.langSys;
    return [{

            name: "langSysTag" + t,
            type: "TAG",
            value: e.tag
        }, {

        name: "langSys" + t,
        type: "TABLE",
        value: new categoryContentElement("langSys", [{

                name: "lookupOrder",
                type: "USHORT",
                value: 0
            }, {

            name: "reqFeatureIndex",
            type: "USHORT",
            value: n.reqFeatureIndex
        }].concat(categoryScaleGripElement("featureIndex", n.featureIndexes)))
}]
}))))
}]
})))
}

function $(e) {

    categoryContentElement.call(this, "featureListTable", categoryCenterGripElement("featureRecord", e, (function(e, t) {

        var n = e.feature;
        return [{

                name: "featureTag" + t,
                type: "TAG",
                value: e.tag
            }, {

            name: "feature" + t,
            type: "TABLE",
            value: new categoryContentElement("featureTable", [{

                    name: "featureParams",
                    type: "USHORT",
                    value: n.featureParams
                }].concat(categoryScaleGripElement("lookupListIndex", n.lookupListIndexes)))
    }]
})))
}

function categoryMoveYGizmoGripElement(e, t) {

    categoryContentElement.call(this, "lookupListTable", categoryBoxlineGripElement("lookup", e, (function(e) {

        var n = t[e.lookupType];
        return categoryFaceElement.assert(!!n, "Unable to write GSUB lookup type " + e.lookupType + " tables."), new categoryContentElement("lookupTable", [{

                name: "lookupType",
                type: "USHORT",
                value: e.lookupType
            }, {

            name: "lookupFlag",
            type: "USHORT",
            value: e.lookupFlag
        }].concat(categoryBoxlineGripElement("subtable", e.subtables, n)))
})))
}
categoryContinuousEdgeElement.CHARSTRING = function(e) {

    if (categoryLightBandElement) {

        var t = categoryLightBandElement.get(e);
        if (void 0  ! ==   t) return t
    }
for (var n = [], math = e.length, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; dIY_FACE_COLOR  +=  1) {

    var a = e[dIY_FACE_COLOR];
    n = n.concat(categoryContinuousEdgeElement[a.type](a.value))
}
return categoryLightBandElement  &&  categoryLightBandElement.set(e, n), n
}, categoryDiyInstance.CHARSTRING = function(e) {

return categoryContinuousEdgeElement.CHARSTRING(e).length
}, categoryContinuousEdgeElement.OBJECT = function(e) {

var t = categoryContinuousEdgeElement[e.type];
return categoryFaceElement.argument(void 0  ! ==   t, "parse encoding function for type " + e.type), t(e.value)
}, categoryDiyInstance.OBJECT = function(e) {

var t = categoryDiyInstance[e.type];
return categoryFaceElement.argument(void 0  ! ==   t, "parse sizeOf function for type " + e.type), t(e.value)
}, categoryContinuousEdgeElement.TABLE = function(e) {

for (var t = [], n = e.fields.length, math = [], dIY_FACE_COLOR = [], a = 0; a < n; a  +=  1) {

    var i = e.fields[a],
    s = categoryContinuousEdgeElement[i.type];
    categoryFaceElement.argument(void 0  ! ==   s, "parse encoding function for field type " + i.type + " (" + i.name + ")");
    var categoryComponentNode = e[i.name];
    void 0   == =  categoryComponentNode  &&  (categoryComponentNode = i.value);
    var l = s(categoryComponentNode);
    "TABLE"   == =  i.type ? (dIY_FACE_COLOR.push(t.length), t = t.concat([0, 0]), math.push(l)) : t = t.concat(l)
}
for (var d = 0; d < math.length; d  +=  1) {

    var u = dIY_FACE_COLOR[d],
    h = t.length;
    categoryFaceElement.argument(h < 65536, "Table " + e.tableName + " too big."), t[u] = h >> 8, t[u + 1] = 255 & h, t = t.concat(math[d])
}
return t
}, categoryDiyInstance.TABLE = function(e) {

for (var t = 0, n = e.fields.length, math = 0; math < n; math  +=  1) {

    var dIY_FACE_COLOR = e.fields[math],
    a = categoryDiyInstance[dIY_FACE_COLOR.type];
    categoryFaceElement.argument(void 0  ! ==   a, "parse sizeOf function for field type " + dIY_FACE_COLOR.type + " (" + dIY_FACE_COLOR.name + ")");
    var i = e[dIY_FACE_COLOR.name];
    void 0   == =  i  &&  (i = dIY_FACE_COLOR.value), t  +=  a(i), "TABLE"   == =  dIY_FACE_COLOR.type  &&  (t  +=  2)
}
return t
}, categoryContinuousEdgeElement.RECORD = categoryContinuousEdgeElement.TABLE, categoryDiyInstance.RECORD = categoryDiyInstance.TABLE, categoryContinuousEdgeElement.LITERAL = function(e) {

return e
}, categoryDiyInstance.LITERAL = function(e) {

return e.length
}, categoryContentElement.prototype.encode = function() {

return categoryContinuousEdgeElement.TABLE(this)
}, categoryContentElement.prototype.sizeOf = function() {

return categoryDiyInstance.TABLE(this)
}, categoryMoveEdgePreview.prototype = Object.create(categoryContentElement.prototype), categoryMoveEdgePreview.prototype.constructor = categoryMoveEdgePreview, categorySplineGripElement.prototype = Object.create(categoryContentElement.prototype), categorySplineGripElement.prototype.constructor = categorySplineGripElement, $.prototype = Object.create(categoryContentElement.prototype), $.prototype.constructor = $, categoryMoveYGizmoGripElement.prototype = Object.create(categoryContentElement.prototype), categoryMoveYGizmoGripElement.prototype.constructor = categoryMoveYGizmoGripElement;
var categoryMoveXGizmoGripElement = {

    Table: categoryContentElement,
    Record: categoryContentElement,
    Coverage: categoryMoveEdgePreview,
    ScriptList: categorySplineGripElement,
    FeatureList: $,
    LookupList: categoryMoveYGizmoGripElement,
    ushortList: categoryScaleGripElement,
    tableList: categoryBoxlineGripElement,
    recordList: categoryCenterGripElement
};

function categoryRotateGripElement(e, t) {

    return e.getUint8(t)
}

function categoryLoftArrowGripElement(e, t) {

    return e.getUint16(t, !1)
}

function oe(e, t) {

    return e.getUint32(t, !1)
}

function dIYElement(e, t) {

    return e.getInt16(t, !1) + e.getUint16(t + 2, !1) / 65535
}
var ae = {

    byte: 1,
    uShort: 2,
    short: 2,
    uLong: 4,
    fixed: 4,
    longDateTime: 8,
    tag: 4
};

function dIY_INSTANCE_TYPE(e, t) {

    this.data = e, this.offset = t, this.relativeOffset = 0
}
dIY_INSTANCE_TYPE.prototype.parseByte = function() {

    var e = this.data.getUint8(this.offset + this.relativeOffset);
    return this.relativeOffset  +=  1, e
}, dIY_INSTANCE_TYPE.prototype.parseChar = function() {

var e = this.data.getInt8(this.offset + this.relativeOffset);
return this.relativeOffset  +=  1, e
}, dIY_INSTANCE_TYPE.prototype.parseCard8 = dIY_INSTANCE_TYPE.prototype.parseByte, dIY_INSTANCE_TYPE.prototype.parseUShort = function() {

var e = this.data.getUint16(this.offset + this.relativeOffset);
return this.relativeOffset  +=  2, e
}, dIY_INSTANCE_TYPE.prototype.parseCard16 = dIY_INSTANCE_TYPE.prototype.parseUShort, dIY_INSTANCE_TYPE.prototype.parseSID = dIY_INSTANCE_TYPE.prototype.parseUShort, dIY_INSTANCE_TYPE.prototype.parseOffset16 = dIY_INSTANCE_TYPE.prototype.parseUShort, dIY_INSTANCE_TYPE.prototype.parseShort = function() {

var e = this.data.getInt16(this.offset + this.relativeOffset);
return this.relativeOffset  +=  2, e
}, dIY_INSTANCE_TYPE.prototype.parseF2Dot14 = function() {

var e = this.data.getInt16(this.offset + this.relativeOffset) / 16384;
return this.relativeOffset  +=  2, e
}, dIY_INSTANCE_TYPE.prototype.parseULong = function() {

var e = oe(this.data, this.offset + this.relativeOffset);
return this.relativeOffset  +=  4, e
}, dIY_INSTANCE_TYPE.prototype.parseOffset32 = dIY_INSTANCE_TYPE.prototype.parseULong, dIY_INSTANCE_TYPE.prototype.parseFixed = function() {

var e = dIYElement(this.data, this.offset + this.relativeOffset);
return this.relativeOffset  +=  4, e
}, dIY_INSTANCE_TYPE.prototype.parseString = function(e) {

var t = this.data,
n = this.offset + this.relativeOffset,
math = "";
this.relativeOffset  +=  e;
for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) math  +=  String.fromCharCode(t.getUint8(n + dIY_FACE_COLOR));
return math
}, dIY_INSTANCE_TYPE.prototype.parseTag = function() {

return this.parseString(4)
}, dIY_INSTANCE_TYPE.prototype.parseLongDateTime = function() {

var e = oe(this.data, this.offset + this.relativeOffset + 4);
return e  -=  2082844800, this.relativeOffset  +=  8, e
}, dIY_INSTANCE_TYPE.prototype.parseVersion = function(e) {

var t = categoryLoftArrowGripElement(this.data, this.offset + this.relativeOffset),
n = categoryLoftArrowGripElement(this.data, this.offset + this.relativeOffset + 2);
return this.relativeOffset  +=  4, void 0   == =  e  &&  (e = 4096), t + n / e / 10
}, dIY_INSTANCE_TYPE.prototype.skip = function(e, t) {

void 0   == =  t  &&  (t = 1), this.relativeOffset  +=  ae[e] * t
}, dIY_INSTANCE_TYPE.prototype.parseULongList = function(e) {

void 0   == =  e  &&  (e = this.parseULong());
for (var t = new Array(e), n = this.data, math = this.offset + this.relativeOffset, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) t[dIY_FACE_COLOR] = n.getUint32(math), math  +=  4;
return this.relativeOffset  +=  4 * e, t
}, dIY_INSTANCE_TYPE.prototype.parseOffset16List = dIY_INSTANCE_TYPE.prototype.parseUShortList = function(e) {

void 0   == =  e  &&  (e = this.parseUShort());
for (var t = new Array(e), n = this.data, math = this.offset + this.relativeOffset, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) t[dIY_FACE_COLOR] = n.getUint16(math), math  +=  2;
return this.relativeOffset  +=  2 * e, t
}, dIY_INSTANCE_TYPE.prototype.parseShortList = function(e) {

for (var t = new Array(e), n = this.data, math = this.offset + this.relativeOffset, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) t[dIY_FACE_COLOR] = n.getInt16(math), math  +=  2;
return this.relativeOffset  +=  2 * e, t
}, dIY_INSTANCE_TYPE.prototype.parseByteList = function(e) {

for (var t = new Array(e), n = this.data, math = this.offset + this.relativeOffset, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) t[dIY_FACE_COLOR] = n.getUint8(math++);
return this.relativeOffset  +=  e, t
}, dIY_INSTANCE_TYPE.prototype.parseList = function(e, t) {

t  ||  (t = e, e = this.parseUShort());
for (var n = new Array(e), math = 0; math < e; math++) n[math] = t.call(this);
return n
}, dIY_INSTANCE_TYPE.prototype.parseList32 = function(e, t) {

t  ||  (t = e, e = this.parseULong());
for (var n = new Array(e), math = 0; math < e; math++) n[math] = t.call(this);
return n
}, dIY_INSTANCE_TYPE.prototype.parseRecordList = function(e, t) {

t  ||  (t = e, e = this.parseUShort());
for (var n = new Array(e), math = Object.keys(t), dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) {

    for (var a = {
    }, i = 0; i < math.length; i++) {

    var s = math[i],
    categoryComponentNode = t[s];
    a[s] = categoryComponentNode.call(this)
}
n[dIY_FACE_COLOR] = a
}
return n
}, dIY_INSTANCE_TYPE.prototype.parseRecordList32 = function(e, t) {

t  ||  (t = e, e = this.parseULong());
for (var n = new Array(e), math = Object.keys(t), dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e; dIY_FACE_COLOR++) {

    for (var a = {
    }, i = 0; i < math.length; i++) {

    var s = math[i],
    categoryComponentNode = t[s];
    a[s] = categoryComponentNode.call(this)
}
n[dIY_FACE_COLOR] = a
}
return n
}, dIY_INSTANCE_TYPE.prototype.parseStruct = function(e) {

if ("function"  ==  typeof e) return e.call(this);
for (var t = Object.keys(e), n = {
}, math = 0; math < t.length; math++) {

var dIY_FACE_COLOR = t[math],
a = e[dIY_FACE_COLOR];
n[dIY_FACE_COLOR] = a.call(this)
}
return n
}, dIY_INSTANCE_TYPE.prototype.parseValueRecord = function(e) {

if (void 0   == =  e  &&  (e = this.parseUShort()), 0  ! ==   e) {

    var t = {
    };
return 1 & e  &&  (t.xPlacement = this.parseShort()), 2 & e  &&  (t.yPlacement = this.parseShort()), 4 & e  &&  (t.xAdvance = this.parseShort()), 8 & e  &&  (t.yAdvance = this.parseShort()), 16 & e  &&  (t.xPlaDevice = void 0, this.parseShort()), 32 & e  &&  (t.yPlaDevice = void 0, this.parseShort()), 64 & e  &&  (t.xAdvDevice = void 0, this.parseShort()), 128 & e  &&  (t.yAdvDevice = void 0, this.parseShort()), t
}
}, dIY_INSTANCE_TYPE.prototype.parseValueRecordList = function() {

for (var e = this.parseUShort(), t = this.parseUShort(), n = new Array(t), math = 0; math < t; math++) n[math] = this.parseValueRecord(e);
return n
}, dIY_INSTANCE_TYPE.prototype.parsePointer = function(e) {

var t = this.parseOffset16();
if (t > 0) return new dIY_INSTANCE_TYPE(this.data, this.offset + t).parseStruct(e)
}, dIY_INSTANCE_TYPE.prototype.parsePointer32 = function(e) {

var t = this.parseOffset32();
if (t > 0) return new dIY_INSTANCE_TYPE(this.data, this.offset + t).parseStruct(e)
}, dIY_INSTANCE_TYPE.prototype.parseListOfLists = function(e) {

for (var t = this.parseOffset16List(), n = t.length, math = this.relativeOffset, dIY_FACE_COLOR = new Array(n), a = 0; a < n; a++) {

    var i = t[a];
    if (0  ! ==   i)
    if (this.relativeOffset = i, e) {

        for (var s = this.parseOffset16List(), categoryComponentNode = new Array(s.length), l = 0; l < s.length; l++) this.relativeOffset = i + s[l], categoryComponentNode[l] = e.call(this);
        dIY_FACE_COLOR[a] = categoryComponentNode
    } else dIY_FACE_COLOR[a] = this.parseUShortList();
else dIY_FACE_COLOR[a] = void 0
}
return this.relativeOffset = math, dIY_FACE_COLOR
}, dIY_INSTANCE_TYPE.prototype.parseCoverage = function() {

var e = this.offset + this.relativeOffset,
t = this.parseUShort(),
n = this.parseUShort();
if (1   == =  t) return {

    format: 1,
    glyphs: this.parseUShortList(n)
};
if (2   == =  t) {

    for (var math = new Array(n), dIY_FACE_COLOR = 0; dIY_FACE_COLOR < n; dIY_FACE_COLOR++) math[dIY_FACE_COLOR] = {

        start: this.parseUShort(),
        end: this.parseUShort(),
        index: this.parseUShort()
    };
return {

    format: 2,
    ranges: math
}
}
throw new Error("0x" + e.toString(16) + ": Coverage format must be 1 or 2.")
}, dIY_INSTANCE_TYPE.prototype.parseClassDef = function() {

var e = this.offset + this.relativeOffset,
t = this.parseUShort();
if (1   == =  t) return {

    format: 1,
    startGlyph: this.parseUShort(),
    classes: this.parseUShortList()
};
if (2   == =  t) return {

    format: 2,
    ranges: this.parseRecordList({

        start: dIY_INSTANCE_TYPE.uShort,
        end: dIY_INSTANCE_TYPE.uShort,
        classId: dIY_INSTANCE_TYPE.uShort
    })
};
throw new Error("0x" + e.toString(16) + ": ClassDef format must be 1 or 2.")
}, dIY_INSTANCE_TYPE.list = function(e, t) {

return function() {

    return this.parseList(e, t)
}
}, dIY_INSTANCE_TYPE.list32 = function(e, t) {

return function() {

    return this.parseList32(e, t)
}
}, dIY_INSTANCE_TYPE.recordList = function(e, t) {

return function() {

    return this.parseRecordList(e, t)
}
}, dIY_INSTANCE_TYPE.recordList32 = function(e, t) {

return function() {

    return this.parseRecordList32(e, t)
}
}, dIY_INSTANCE_TYPE.pointer = function(e) {

return function() {

    return this.parsePointer(e)
}
}, dIY_INSTANCE_TYPE.pointer32 = function(e) {

return function() {

    return this.parsePointer32(e)
}
}, dIY_INSTANCE_TYPE.tag = dIY_INSTANCE_TYPE.prototype.parseTag, dIY_INSTANCE_TYPE.byte = dIY_INSTANCE_TYPE.prototype.parseByte, dIY_INSTANCE_TYPE.uShort = dIY_INSTANCE_TYPE.offset16 = dIY_INSTANCE_TYPE.prototype.parseUShort, dIY_INSTANCE_TYPE.uShortList = dIY_INSTANCE_TYPE.prototype.parseUShortList, dIY_INSTANCE_TYPE.uLong = dIY_INSTANCE_TYPE.offset32 = dIY_INSTANCE_TYPE.prototype.parseULong, dIY_INSTANCE_TYPE.uLongList = dIY_INSTANCE_TYPE.prototype.parseULongList, dIY_INSTANCE_TYPE.struct = dIY_INSTANCE_TYPE.prototype.parseStruct, dIY_INSTANCE_TYPE.coverage = dIY_INSTANCE_TYPE.prototype.parseCoverage, dIY_INSTANCE_TYPE.classDef = dIY_INSTANCE_TYPE.prototype.parseClassDef;
var diyComponentNode = {

    reserved: dIY_INSTANCE_TYPE.uShort,
    reqFeatureIndex: dIY_INSTANCE_TYPE.uShort,
    featureIndexes: dIY_INSTANCE_TYPE.uShortList
};
dIY_INSTANCE_TYPE.prototype.parseScriptList = function() {

    return this.parsePointer(dIY_INSTANCE_TYPE.recordList({

        tag: dIY_INSTANCE_TYPE.tag,
        script: dIY_INSTANCE_TYPE.pointer({

            defaultLangSys: dIY_INSTANCE_TYPE.pointer(diyComponentNode),
            langSysRecords: dIY_INSTANCE_TYPE.recordList({

                tag: dIY_INSTANCE_TYPE.tag,
                langSys: dIY_INSTANCE_TYPE.pointer(diyComponentNode)
            })
    })
}))  ||  []
}, dIY_INSTANCE_TYPE.prototype.parseFeatureList = function() {

return this.parsePointer(dIY_INSTANCE_TYPE.recordList({

    tag: dIY_INSTANCE_TYPE.tag,
    feature: dIY_INSTANCE_TYPE.pointer({

        featureParams: dIY_INSTANCE_TYPE.offset16,
        lookupListIndexes: dIY_INSTANCE_TYPE.uShortList
    })
}))  ||  []
}, dIY_INSTANCE_TYPE.prototype.parseLookupList = function(e) {

return this.parsePointer(dIY_INSTANCE_TYPE.list(dIY_INSTANCE_TYPE.pointer((function() {

    var t = this.parseUShort();
    categoryFaceElement.argument(1  <=  t  &&  t  <=  9, "GPOS/GSUB lookup type " + t + " unknown.");
    var n = this.parseUShort(),
    math = 16 & n;
    return {

        lookupType: t,
        lookupFlag: n,
        subtables: this.parseList(dIY_INSTANCE_TYPE.pointer(e[t])),
        markFilteringSet: math ? this.parseUShort() : void 0
    }
}))))  ||  []
}, dIY_INSTANCE_TYPE.prototype.parseFeatureVariationsList = function() {

return this.parsePointer32((function() {

    var e = this.parseUShort(),
    t = this.parseUShort();
    return categoryFaceElement.argument(1   == =  e  &&  t < 1, "GPOS/GSUB feature variations table unknown."), this.parseRecordList32({

        conditionSetOffset: dIY_INSTANCE_TYPE.offset32,
        featureTableSubstitutionOffset: dIY_INSTANCE_TYPE.offset32
    })
}))  ||  []
};
var castIMaterialElement = {

    getByte: categoryRotateGripElement,
    getCard8: categoryRotateGripElement,
    getUShort: categoryLoftArrowGripElement,
    getCard16: categoryLoftArrowGripElement,
    getShort: function(e, t) {

        return e.getInt16(t, !1)
    },
getULong: oe,
getFixed: dIYElement,
getTag: function(e, t) {

    for (var n = "", math = t; math < t + 4; math  +=  1) n  +=  String.fromCharCode(e.getInt8(math));
    return n
},
getOffset: function(e, t, n) {

    for (var math = 0, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < n; dIY_FACE_COLOR  +=  1) math < <=  8, math  +=  e.getUint8(t + dIY_FACE_COLOR);
    return math
},
getBytes: function(e, t, n) {

    for (var math = [], dIY_FACE_COLOR = t; dIY_FACE_COLOR < n; dIY_FACE_COLOR  +=  1) math.push(e.getUint8(dIY_FACE_COLOR));
    return math
},
bytesToString: function(e) {

    for (var t = "", n = 0; n < e.length; n  +=  1) t  +=  String.fromCharCode(e[n]);
    return t
},
Parser: dIY_INSTANCE_TYPE
};

function diyInstance(e, t, n) {

    e.segments.push({

        end: t,
        start: t,
        delta: -(t - n),
        offset: 0,
        glyphIndex: n
    })
}
var de = {

    parse: function(e, t) {

        var n = {
        };
    n.version = castIMaterialElement.getUShort(e, t), categoryFaceElement.argument(0   == =  n.version, "cmap table version should be 0."), n.numTables = castIMaterialElement.getUShort(e, t + 2);
    for (var math = -1, dIY_FACE_COLOR = n.numTables - 1; dIY_FACE_COLOR  >=  0; dIY_FACE_COLOR  -=  1) {

        var a = castIMaterialElement.getUShort(e, t + 4 + 8 * dIY_FACE_COLOR),
        i = castIMaterialElement.getUShort(e, t + 4 + 8 * dIY_FACE_COLOR + 2);
        if (3   == =  a  &&  (0   == =  i  ||  1   == =  i  ||  10   == =  i)  ||  0   == =  a  &&  (0   == =  i  ||  1   == =  i  ||  2   == =  i  ||  3   == =  i  ||  4   == =  i)) {

            math = castIMaterialElement.getULong(e, t + 4 + 8 * dIY_FACE_COLOR + 4);
            break
        }
}
if (-1   == =  math) throw new Error("parse valid cmap sub-tables found.");
var s = new castIMaterialElement.Parser(e, t + math);
if (n.format = s.parseUShort(), 12   == =  n.format) ! function(e, t) {

    var n;
    t.parseUShort(), e.length = t.parseULong(), e.language = t.parseULong(), e.groupCount = n = t.parseULong(), e.glyphIndexMap = {
    };
for (var math = 0; math < n; math  +=  1)
for (var dIY_FACE_COLOR = t.parseULong(), a = t.parseULong(), i = t.parseULong(), s = dIY_FACE_COLOR;
s  <=  a;
s  +=  1) e.glyphIndexMap[s] = i, i++
}(n, s);
else {

    if (4  ! ==   n.format) throw new Error("Only format 4 and 12 cmap tables are supported (found format " + n.format + ").");
    ! function(e, t, n, math, dIY_FACE_COLOR) {

        var a;
        e.length = t.parseUShort(), e.language = t.parseUShort(), e.segCount = a = t.parseUShort() >> 1, t.skip("uShort", 3), e.glyphIndexMap = {
        };
    for (var i = new castIMaterialElement.Parser(n, math + dIY_FACE_COLOR + 14), s = new castIMaterialElement.Parser(n, math + dIY_FACE_COLOR + 16 + 2 * a), categoryComponentNode = new castIMaterialElement.Parser(n, math + dIY_FACE_COLOR + 16 + 4 * a), l = new castIMaterialElement.Parser(n, math + dIY_FACE_COLOR + 16 + 6 * a), d = math + dIY_FACE_COLOR + 16 + 8 * a, u = 0; u < a - 1; u  +=  1)
    for (var h = void 0, f = i.parseUShort(), g = s.parseUShort(), p = categoryComponentNode.parseShort(), y = l.parseUShort(), m = g; m  <=  f; m  +=  1) 0  ! ==   y ? (d = l.offset + l.relativeOffset - 2, d  +=  y, d  +=  2 * (m - g), 0  ! ==   (h = castIMaterialElement.getUShort(n, d))  &&  (h = h + p & 65535)) : h = m + p & 65535, e.glyphIndexMap[m] = h
}(n, s, e, t, math)
}
return n
},
make: function(e) {

    var t, n = !0;
    for (t = e.length - 1; t > 0; t  -=  1) {

        if (e.get(t).unicode > 65535) {

            n = !1;
            break
        }
}
var math = [{

        name: "version",
        type: "USHORT",
        value: 0
    }, {

    name: "numTables",
    type: "USHORT",
    value: n ? 1 : 2
}, {

name: "platformID",
type: "USHORT",
value: 3
}, {

name: "encodingID",
type: "USHORT",
value: 1
}, {

name: "offset",
type: "ULONG",
value: n ? 12 : 20
}];
n  ||  (math = math.concat([{

        name: "cmap12PlatformID",
        type: "USHORT",
        value: 3
    }, {

    name: "cmap12EncodingID",
    type: "USHORT",
    value: 10
}, {

name: "cmap12Offset",
type: "ULONG",
value: 0
}])), math = math.concat([{

name: "format",
type: "USHORT",
value: 4
}, {

name: "cmap4Length",
type: "USHORT",
value: 0
}, {

name: "language",
type: "USHORT",
value: 0
}, {

name: "segCountX2",
type: "USHORT",
value: 0
}, {

name: "searchRange",
type: "USHORT",
value: 0
}, {

name: "entrySelector",
type: "USHORT",
value: 0
}, {

name: "rangeShift",
type: "USHORT",
value: 0
}]);
var dIY_FACE_COLOR = new categoryMoveXGizmoGripElement.Table("cmap", math);
for (dIY_FACE_COLOR.segments = [], t = 0; t < e.length; t  +=  1) {

    for (var a = e.get(t), i = 0;
    i < a.unicodes.length;
    i  +=  1) diyInstance(dIY_FACE_COLOR, a.unicodes[i], t);
    dIY_FACE_COLOR.segments = dIY_FACE_COLOR.segments.sort((function(e, t) {

        return e.start - t.start
    }))
}! function(e) {

e.segments.push({

    end: 65535,
    start: 65535,
    delta: 1,
    offset: 0
})
}(dIY_FACE_COLOR);
var s = dIY_FACE_COLOR.segments.length,
categoryComponentNode = 0,
l = [],
d = [],
u = [],
h = [],
f = [],
g = [];
for (t = 0; t < s; t  +=  1) {

    var p = dIY_FACE_COLOR.segments[t];
    p.end  <=  65535  &&  p.start  <=  65535 ? (l = l.concat({

        name: "end_" + t,
        type: "USHORT",
        value: p.end
    }), d = d.concat({

    name: "start_" + t,
    type: "USHORT",
    value: p.start
}), u = u.concat({

name: "idDelta_" + t,
type: "SHORT",
value: p.delta
}), h = h.concat({

name: "idRangeOffset_" + t,
type: "USHORT",
value: p.offset
}), void 0  ! ==   p.glyphId  &&  (f = f.concat({

name: "glyph_" + t,
type: "USHORT",
value: p.glyphId
}))) : categoryComponentNode  +=  1, n  ||  void 0   == =  p.glyphIndex  ||  (g = (g = (g = g.concat({

name: "cmap12Start_" + t,
type: "ULONG",
value: p.start
})).concat({

name: "cmap12End_" + t,
type: "ULONG",
value: p.end
})).concat({

name: "cmap12Glyph_" + t,
type: "ULONG",
value: p.glyphIndex
}))
}
if (dIY_FACE_COLOR.segCountX2 = 2 * (s - categoryComponentNode), dIY_FACE_COLOR.searchRange = 2 * Math.pow(2, Math.floor(Math.log(s - categoryComponentNode) / Math.log(2))), dIY_FACE_COLOR.entrySelector = Math.log(dIY_FACE_COLOR.searchRange / 2) / Math.log(2), dIY_FACE_COLOR.rangeShift = dIY_FACE_COLOR.segCountX2 - dIY_FACE_COLOR.searchRange, dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(l), dIY_FACE_COLOR.fields.push({

    name: "reservedPad",
    type: "USHORT",
    value: 0
}), dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(d), dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(u), dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(h), dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(f), dIY_FACE_COLOR.cmap4Length = 14 + 2 * l.length + 2 + 2 * d.length + 2 * u.length + 2 * h.length + 2 * f.length, !n) {

var y = 16 + 4 * g.length;
dIY_FACE_COLOR.cmap12Offset = 20 + dIY_FACE_COLOR.cmap4Length, dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat([{

        name: "cmap12Format",
        type: "USHORT",
        value: 12
    }, {

    name: "cmap12Reserved",
    type: "USHORT",
    value: 0
}, {

name: "cmap12Length",
type: "ULONG",
value: y
}, {

name: "cmap12Language",
type: "ULONG",
value: 0
}, {

name: "cmap12nGroups",
type: "ULONG",
value: g.length / 3
}]), dIY_FACE_COLOR.fields = dIY_FACE_COLOR.fields.concat(g)
}
return dIY_FACE_COLOR
}
},
parametricElement = [".notdef", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "categoryContinuousFaceElement", "categoryContinuousEdgeElement", "C", "categoryFaceElement", "E", "categoryDiyInstance", "categoryGuidelineElement", "categoryContentElement", "I", "categorySplineGripElement", "categoryCenterGripElement", "categoryShellElement", "categoryGroupElement", "categoryDiyComponentNode", "categoryEdgeElement", "P", "categoryMoveYGizmoGripElement", "path", "S", "T", "categoryTextElement", "categoryMoldingElement", "categoryScaleGripElement", "categoryLightBandElement", "categoryLightSlotElement", "categoryBoxlineGripElement", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "categoryComponentNode", "d", "e", "f", "g", "h", "i", "categoryParametricShape", "categoryDiyComponent", "l", "m", "n", "math", "p", "categoryMoveEdgePreview", "dIY_FACE_COLOR", "s", "t", "u", "v", "boundingBox", "x", "y", "categoryRoomElement", "braceleft", "bar", "braceright", "asciitilde", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "endash", "dagger", "daggerdbl", "periodcentered", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "questiondown", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "emdash", "AE", "ordfeminine", "Lslash", "Oslash", "OE", "ordmasculine", "ae", "dotlessi", "lslash", "oslash", "oe", "germandbls", "onesuperior", "logicalnot", "mu", "trademark", "Eth", "onehalf", "plusminus", "Thorn", "onequarter", "divide", "brokenbar", "degree", "thorn", "threequarters", "twosuperior", "registered", "minus", "eth", "multiply", "threesuperior", "copyright", "Aacute", "Acircumflex", "Adieresis", "Agrave", "Aring", "Atilde", "Ccedilla", "Eacute", "Ecircumflex", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Ntilde", "Oacute", "Ocircumflex", "Odieresis", "Ograve", "Otilde", "Scaron", "Uacute", "Ucircumflex", "Udieresis", "Ugrave", "Yacute", "Ydieresis", "Zcaron", "aacute", "acircumflex", "adieresis", "agrave", "aring", "atilde", "ccedilla", "eacute", "ecircumflex", "edieresis", "egrave", "iacute", "icircumflex", "idieresis", "igrave", "ntilde", "oacute", "ocircumflex", "odieresis", "ograve", "otilde", "scaron", "uacute", "ucircumflex", "udieresis", "ugrave", "yacute", "ydieresis", "zcaron", "exclamsmall", "Hungarumlautsmall", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "266 ff", "onedotenleader", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "isuperior", "lsuperior", "msuperior", "nsuperior", "osuperior", "rsuperior", "ssuperior", "tsuperior", "ff", "ffi", "ffl", "parenleftinferior", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "exclamdownsmall", "centoldstyle", "Lslashsmall", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "Dotaccentsmall", "Macronsmall", "figuredash", "hypheninferior", "Ogoneksmall", "Ringsmall", "Cedillasmall", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "zerosuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall", "001.000", "001.001", "001.002", "001.003", "Black", "Bold", "Book", "Light", "Medium", "Regular", "Roman", "Semibold"],
he = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quoteright", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "categoryContinuousFaceElement", "categoryContinuousEdgeElement", "C", "categoryFaceElement", "E", "categoryDiyInstance", "categoryGuidelineElement", "categoryContentElement", "I", "categorySplineGripElement", "categoryCenterGripElement", "categoryShellElement", "categoryGroupElement", "categoryDiyComponentNode", "categoryEdgeElement", "P", "categoryMoveYGizmoGripElement", "path", "S", "T", "categoryTextElement", "categoryMoldingElement", "categoryScaleGripElement", "categoryLightBandElement", "categoryLightSlotElement", "categoryBoxlineGripElement", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "quoteleft", "a", "b", "categoryComponentNode", "d", "e", "f", "g", "h", "i", "categoryParametricShape", "categoryDiyComponent", "l", "m", "n", "math", "p", "categoryMoveEdgePreview", "dIY_FACE_COLOR", "s", "t", "u", "v", "boundingBox", "x", "y", "categoryRoomElement", "braceleft", "bar", "braceright", "asciitilde", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "exclamdown", "cent", "sterling", "fraction", "yen", "florin", "section", "currency", "quotesingle", "quotedblleft", "guillemotleft", "guilsinglleft", "guilsinglright", "fi", "fl", "", "endash", "dagger", "daggerdbl", "periodcentered", "", "paragraph", "bullet", "quotesinglbase", "quotedblbase", "quotedblright", "guillemotright", "ellipsis", "perthousand", "", "questiondown", "", "grave", "acute", "circumflex", "tilde", "macron", "breve", "dotaccent", "dieresis", "", "ring", "cedilla", "", "hungarumlaut", "ogonek", "caron", "emdash", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "AE", "", "ordfeminine", "", "", "", "", "Lslash", "Oslash", "OE", "ordmasculine", "", "", "", "", "", "ae", "", "", "", "dotlessi", "", "", "lslash", "oslash", "oe", "germandbls"],
diyComponent = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "space", "exclamsmall", "Hungarumlautsmall", "", "dollaroldstyle", "dollarsuperior", "ampersandsmall", "Acutesmall", "parenleftsuperior", "parenrightsuperior", "twodotenleader", "onedotenleader", "comma", "hyphen", "period", "fraction", "zerooldstyle", "oneoldstyle", "twooldstyle", "threeoldstyle", "fouroldstyle", "fiveoldstyle", "sixoldstyle", "sevenoldstyle", "eightoldstyle", "nineoldstyle", "colon", "semicolon", "commasuperior", "threequartersemdash", "periodsuperior", "questionsmall", "", "asuperior", "bsuperior", "centsuperior", "dsuperior", "esuperior", "", "", "isuperior", "", "", "lsuperior", "msuperior", "nsuperior", "osuperior", "", "", "rsuperior", "ssuperior", "tsuperior", "", "ff", "fi", "fl", "ffi", "ffl", "parenleftinferior", "", "parenrightinferior", "Circumflexsmall", "hyphensuperior", "Gravesmall", "Asmall", "Bsmall", "Csmall", "Dsmall", "Esmall", "Fsmall", "Gsmall", "Hsmall", "Ismall", "Jsmall", "Ksmall", "Lsmall", "Msmall", "Nsmall", "Osmall", "Psmall", "Qsmall", "Rsmall", "Ssmall", "Tsmall", "Usmall", "Vsmall", "Wsmall", "Xsmall", "Ysmall", "Zsmall", "colonmonetary", "onefitted", "rupiah", "Tildesmall", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "exclamdownsmall", "centoldstyle", "Lslashsmall", "", "", "Scaronsmall", "Zcaronsmall", "Dieresissmall", "Brevesmall", "Caronsmall", "", "Dotaccentsmall", "", "", "Macronsmall", "", "", "figuredash", "hypheninferior", "", "", "Ogoneksmall", "Ringsmall", "Cedillasmall", "", "", "", "onequarter", "onehalf", "threequarters", "questiondownsmall", "oneeighth", "threeeighths", "fiveeighths", "seveneighths", "onethird", "twothirds", "", "", "zerosuperior", "onesuperior", "twosuperior", "threesuperior", "foursuperior", "fivesuperior", "sixsuperior", "sevensuperior", "eightsuperior", "ninesuperior", "zeroinferior", "oneinferior", "twoinferior", "threeinferior", "fourinferior", "fiveinferior", "sixinferior", "seveninferior", "eightinferior", "nineinferior", "centinferior", "dollarinferior", "periodinferior", "commainferior", "Agravesmall", "Aacutesmall", "Acircumflexsmall", "Atildesmall", "Adieresissmall", "Aringsmall", "AEsmall", "Ccedillasmall", "Egravesmall", "Eacutesmall", "Ecircumflexsmall", "Edieresissmall", "Igravesmall", "Iacutesmall", "Icircumflexsmall", "Idieresissmall", "Ethsmall", "Ntildesmall", "Ogravesmall", "Oacutesmall", "Ocircumflexsmall", "Otildesmall", "Odieresissmall", "OEsmall", "Oslashsmall", "Ugravesmall", "Uacutesmall", "Ucircumflexsmall", "Udieresissmall", "Yacutesmall", "Thornsmall", "Ydieresissmall"],
ge = [".notdef", ".null", "nonmarkingreturn", "space", "exclam", "quotedbl", "numbersign", "dollar", "percent", "ampersand", "quotesingle", "parenleft", "parenright", "asterisk", "plus", "comma", "hyphen", "period", "slash", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "colon", "semicolon", "less", "equal", "greater", "question", "at", "categoryContinuousFaceElement", "categoryContinuousEdgeElement", "C", "categoryFaceElement", "E", "categoryDiyInstance", "categoryGuidelineElement", "categoryContentElement", "I", "categorySplineGripElement", "categoryCenterGripElement", "categoryShellElement", "categoryGroupElement", "categoryDiyComponentNode", "categoryEdgeElement", "P", "categoryMoveYGizmoGripElement", "path", "S", "T", "categoryTextElement", "categoryMoldingElement", "categoryScaleGripElement", "categoryLightBandElement", "categoryLightSlotElement", "categoryBoxlineGripElement", "bracketleft", "backslash", "bracketright", "asciicircum", "underscore", "grave", "a", "b", "categoryComponentNode", "d", "e", "f", "g", "h", "i", "categoryParametricShape", "categoryDiyComponent", "l", "m", "n", "math", "p", "categoryMoveEdgePreview", "dIY_FACE_COLOR", "s", "t", "u", "v", "boundingBox", "x", "y", "categoryRoomElement", "braceleft", "bar", "braceright", "asciitilde", "Adieresis", "Aring", "Ccedilla", "Eacute", "Ntilde", "Odieresis", "Udieresis", "aacute", "agrave", "acircumflex", "adieresis", "atilde", "aring", "ccedilla", "eacute", "egrave", "ecircumflex", "edieresis", "iacute", "igrave", "icircumflex", "idieresis", "ntilde", "oacute", "ograve", "ocircumflex", "odieresis", "otilde", "uacute", "ugrave", "ucircumflex", "udieresis", "dagger", "degree", "cent", "sterling", "section", "bullet", "paragraph", "germandbls", "registered", "copyright", "trademark", "acute", "dieresis", "notequal", "AE", "Oslash", "infinity", "plusminus", "lessequal", "greaterequal", "yen", "mu", "partialdiff", "summation", "product", "pi", "integral", "ordfeminine", "ordmasculine", "Omega", "ae", "oslash", "questiondown", "exclamdown", "logicalnot", "radical", "florin", "approxequal", "Delta", "guillemotleft", "guillemotright", "ellipsis", "nonbreakingspace", "Agrave", "Atilde", "Otilde", "OE", "oe", "endash", "emdash", "quotedblleft", "quotedblright", "quoteleft", "quoteright", "divide", "lozenge", "ydieresis", "Ydieresis", "fraction", "currency", "guilsinglleft", "guilsinglright", "fi", "fl", "daggerdbl", "periodcentered", "quotesinglbase", "quotedblbase", "perthousand", "Acircumflex", "Ecircumflex", "Aacute", "Edieresis", "Egrave", "Iacute", "Icircumflex", "Idieresis", "Igrave", "Oacute", "Ocircumflex", "apple", "Ograve", "Uacute", "Ucircumflex", "Ugrave", "dotlessi", "circumflex", "tilde", "macron", "breve", "dotaccent", "ring", "cedilla", "hungarumlaut", "ogonek", "caron", "Lslash", "lslash", "Scaron", "scaron", "Zcaron", "zcaron", "brokenbar", "Eth", "eth", "Yacute", "yacute", "Thorn", "thorn", "minus", "multiply", "onesuperior", "twosuperior", "threesuperior", "onehalf", "onequarter", "threequarters", "franc", "Gbreve", "gbreve", "Idotaccent", "Scedilla", "scedilla", "Cacute", "cacute", "Ccaron", "ccaron", "dcroat"];

function pe(e) {

    this.font = e
}

function dBTextElement(e) {

    this.cmap = e
}

function me(e, t) {

    this.encoding = e, this.charset = t
}

function be(e) {

    switch (e.version) {

        case 1:
        this.names = ge.slice();
        break;
        case 2:
        this.names = new Array(e.numberOfGlyphs);
        for (var t = 0; t < e.numberOfGlyphs; t++) e.glyphNameIndex[t] < ge.length ? this.names[t] = ge[e.glyphNameIndex[t]] : this.names[t] = e.names[e.glyphNameIndex[t] - ge.length];
        break;
        case 2.5:
        this.names = new Array(e.numberOfGlyphs);
        for (var n = 0; n < e.numberOfGlyphs; n++) this.names[n] = ge[n + e.glyphNameIndex[n]];
        break;
        default:
        this.names = []
    }
}

function textProfile(e, t) {

    t.lowMemory ? function(e) {

        e._IndexToUnicodeMap = {
        };
    for (var t = e.tables.cmap.glyphIndexMap, n = Object.keys(t), math = 0; math < n.length; math  +=  1) {

        var dIY_FACE_COLOR = n[math],
        a = t[dIY_FACE_COLOR];
        void 0   == =  e._IndexToUnicodeMap[a] ? e._IndexToUnicodeMap[a] = {

            unicodes: [parseInt(dIY_FACE_COLOR)]
        } : e._IndexToUnicodeMap[a].unicodes.push(parseInt(dIY_FACE_COLOR))
}
}(e) : function(e) {

for (var t, n = e.tables.cmap.glyphIndexMap, math = Object.keys(n), dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math.length; dIY_FACE_COLOR  +=  1) {

    var a = math[dIY_FACE_COLOR],
    i = n[a];
    (t = e.glyphs.get(i)).addUnicode(parseInt(a))
}
for (var s = 0; s < e.glyphs.length; s  +=  1) t = e.glyphs.get(s), e.cffEncoding ? e.isCIDFont ? t.name = "gid" + s : t.name = e.cffEncoding.charset[s] : e.glyphNames.names  &&  (t.name = e.glyphNames.glyphIndexToName(s))
}(e)
}
pe.prototype.charToGlyphIndex = function(e) {

    var t = e.codePointAt(0),
    n = this.font.glyphs;
    if (n)
    for (var math = 0; math < n.length; math  +=  1)
    for (var dIY_FACE_COLOR = n.get(math), a = 0; a < dIY_FACE_COLOR.unicodes.length; a  +=  1)
    if (dIY_FACE_COLOR.unicodes[a]   == =  t) return math;
    return null
}, dBTextElement.prototype.charToGlyphIndex = function(e) {

return this.cmap.glyphIndexMap[e.codePointAt(0)]  ||  0
}, me.prototype.charToGlyphIndex = function(e) {

var t = e.codePointAt(0),
n = this.encoding[t];
return this.charset.indexOf(n)
}, be.prototype.nameToGlyphIndex = function(e) {

return this.names.indexOf(e)
}, be.prototype.glyphIndexToName = function(e) {

return this.names[e]
};
var textProfileUtil = {

    line: function(e, t, n, math, dIY_FACE_COLOR) {

        e.beginPath(), e.moveTo(t, n), e.lineTo(math, dIY_FACE_COLOR), e.stroke()
    }
};

function glyph(e) {

    this.bindConstructorValues(e)
}

function Ce(e, t, n) {

    Object.defineProperty(e, t, {

        get: function() {

            return e.path, e[n]
        },
    set: function(t) {

        e[n] = t
    },
enumerable: !0,
configurable: !0
})
}

function textElement(e, t) {

    if (this.font = e, this.glyphs = {
    }, Array.isArray(t))
for (var n = 0; n < t.length; n++) {

    var math = t[n];
    math.path.unitsPerEm = e.unitsPerEm, this.glyphs[n] = math
}
this.length = t  &&  t.length  ||  0
}
glyph.prototype.bindConstructorValues = function(e) {

    this.index = e.index  ||  0, this.name = e.name  ||  null, this.unicode = e.unicode  ||  void 0, this.unicodes = e.unicodes  ||  void 0  ! ==   e.unicode ? [e.unicode] : [], "xMin" in e  &&  (this.xMin = e.xMin), "yMin" in e  &&  (this.yMin = e.yMin), "xMax" in e  &&  (this.xMax = e.xMax), "yMax" in e  &&  (this.yMax = e.yMax), "advanceWidth" in e  &&  (this.advanceWidth = e.advanceWidth), Object.defineProperty(this, "path", function(e, t) {

        var n = t  ||  new path;
        return {

            configurable: !0,
            get: function() {

                return "function"  ==  typeof n  &&  (n = n()), n
            },
        set: function(e) {

            n = e
        }
}
}(0, e.path))
}, glyph.prototype.addUnicode = function(e) {

0   == =  this.unicodes.length  &&  (this.unicode = e), this.unicodes.push(e)
}, glyph.prototype.getBoundingBox = function() {

return this.path.getBoundingBox()
}, glyph.prototype.getPath = function(e, t, n, math, dIY_FACE_COLOR) {

var a, i;
e = void 0  ! ==   e ? e : 0, t = void 0  ! ==   t ? t : 0, n = void 0  ! ==   n ? n : 72, math  ||  (math = {
});
var s = math.xScale,
categoryComponentNode = math.yScale;
if (math.hinting  &&  dIY_FACE_COLOR  &&  dIY_FACE_COLOR.hinting  &&  (i = this.path  &&  dIY_FACE_COLOR.hinting.exec(this, n)), i) a = dIY_FACE_COLOR.hinting.getCommands(i), e = Math.round(e), t = Math.round(t), s = categoryComponentNode = 1;
else {

    a = this.path.commands;
    var l = 1 / (this.path.unitsPerEm  ||  1e3) * n;
    void 0   == =  s  &&  (s = l), void 0   == =  categoryComponentNode  &&  (categoryComponentNode = l)
}
for (var d = new path, u = 0; u < a.length; u  +=  1) {

    var h = a[u];
    "categoryGroupElement"   == =  h.type ? d.moveTo(e + h.x * s, t + -h.y * categoryComponentNode) : "categoryShellElement"   == =  h.type ? d.lineTo(e + h.x * s, t + -h.y * categoryComponentNode) : "categoryMoveYGizmoGripElement"   == =  h.type ? d.quadraticCurveTo(e + h.x1 * s, t + -h.y1 * categoryComponentNode, e + h.x * s, t + -h.y * categoryComponentNode) : "C"   == =  h.type ? d.curveTo(e + h.x1 * s, t + -h.y1 * categoryComponentNode, e + h.x2 * s, t + -h.y2 * categoryComponentNode, e + h.x * s, t + -h.y * categoryComponentNode) : "categoryBoxlineGripElement"   == =  h.type  &&  d.closePath()
}
return d
}, glyph.prototype.getContours = function() {

if (void 0   == =  this.points) return [];
for (var e = [], t = [], n = 0; n < this.points.length; n  +=  1) {

    var math = this.points[n];
    t.push(math), math.lastPointOfContour  &&  (e.push(t), t = [])
}
return categoryFaceElement.argument(0   == =  t.length, "There are still points left in the current contour."), e
}, glyph.prototype.getMetrics = function() {

for (var e = this.path.commands, t = [], n = [], math = 0; math < e.length; math  +=  1) {

    var dIY_FACE_COLOR = e[math];
    "categoryBoxlineGripElement"  ! ==   dIY_FACE_COLOR.type  &&  (t.push(dIY_FACE_COLOR.x), n.push(dIY_FACE_COLOR.y)), "categoryMoveYGizmoGripElement"  ! ==   dIY_FACE_COLOR.type  &&  "C"  ! ==   dIY_FACE_COLOR.type  ||  (t.push(dIY_FACE_COLOR.x1), n.push(dIY_FACE_COLOR.y1)), "C"   == =  dIY_FACE_COLOR.type  &&  (t.push(dIY_FACE_COLOR.x2), n.push(dIY_FACE_COLOR.y2))
}
var a = {

    xMin: Math.min.apply(null, t),
    yMin: Math.min.apply(null, n),
    xMax: Math.max.apply(null, t),
    yMax: Math.max.apply(null, n),
    leftSideBearing: this.leftSideBearing
};
return isFinite(a.xMin)  ||  (a.xMin = 0), isFinite(a.xMax)  ||  (a.xMax = this.advanceWidth), isFinite(a.yMin)  ||  (a.yMin = 0), isFinite(a.yMax)  ||  (a.yMax = 0), a.rightSideBearing = this.advanceWidth - a.leftSideBearing - (a.xMax - a.xMin), a
}, glyph.prototype.draw = function(e, t, n, math, dIY_FACE_COLOR) {

this.getPath(t, n, math, dIY_FACE_COLOR).draw(e)
}, glyph.prototype.drawPoints = function(e, t, n, math) {

function dIY_FACE_COLOR(t, n, math, dIY_FACE_COLOR) {

    e.beginPath();
    for (var a = 0; a < t.length; a  +=  1) e.moveTo(n + t[a].x * dIY_FACE_COLOR, math + t[a].y * dIY_FACE_COLOR), e.arc(n + t[a].x * dIY_FACE_COLOR, math + t[a].y * dIY_FACE_COLOR, 2, 0, 2 * Math.PI, !1);
    e.closePath(), e.fill()
}
t = void 0  ! ==   t ? t : 0, n = void 0  ! ==   n ? n : 0, math = void 0  ! ==   math ? math : 24;
for (var a = 1 / this.path.unitsPerEm * math, i = [], s = [], categoryComponentNode = this.path, l = 0; l < categoryComponentNode.commands.length; l  +=  1) {

    var d = categoryComponentNode.commands[l];
    void 0  ! ==   d.x  &&  i.push({

        x: d.x,
        y: -d.y
    }), void 0  ! ==   d.x1  &&  s.push({

    x: d.x1,
    y: -d.y1
}), void 0  ! ==   d.x2  &&  s.push({

x: d.x2,
y: -d.y2
})
}
e.fillStyle = "blue", dIY_FACE_COLOR(i, t, n, a), e.fillStyle = "red", dIY_FACE_COLOR(s, t, n, a)
}, glyph.prototype.drawMetrics = function(e, t, n, math) {

var dIY_FACE_COLOR;
t = void 0  ! ==   t ? t : 0, n = void 0  ! ==   n ? n : 0, math = void 0  ! ==   math ? math : 24, dIY_FACE_COLOR = 1 / this.path.unitsPerEm * math, e.lineWidth = 1, e.strokeStyle = "black", textProfileUtil.line(e, t, -1e4, t, 1e4), textProfileUtil.line(e, -1e4, n, 1e4, n);
var a = this.xMin  ||  0,
i = this.yMin  ||  0,
s = this.xMax  ||  0,
categoryComponentNode = this.yMax  ||  0,
l = this.advanceWidth  ||  0;
e.strokeStyle = "blue", textProfileUtil.line(e, t + a * dIY_FACE_COLOR, -1e4, t + a * dIY_FACE_COLOR, 1e4), textProfileUtil.line(e, t + s * dIY_FACE_COLOR, -1e4, t + s * dIY_FACE_COLOR, 1e4), textProfileUtil.line(e, -1e4, n + -i * dIY_FACE_COLOR, 1e4, n + -i * dIY_FACE_COLOR), textProfileUtil.line(e, -1e4, n + -categoryComponentNode * dIY_FACE_COLOR, 1e4, n + -categoryComponentNode * dIY_FACE_COLOR), e.strokeStyle = "green", textProfileUtil.line(e, t + l * dIY_FACE_COLOR, -1e4, t + l * dIY_FACE_COLOR, 1e4)
}, textElement.prototype.get = function(e) {

if (void 0   == =  this.glyphs[e]) {

    this.font._push(e), "function"  ==  typeof this.glyphs[e]  &&  (this.glyphs[e] = this.glyphs[e]());
    var t = this.glyphs[e],
    n = this.font._IndexToUnicodeMap[e];
    if (n)
    for (var math = 0; math < n.unicodes.length; math++) t.addUnicode(n.unicodes[math]);
    this.font.cffEncoding ? this.font.isCIDFont ? t.name = "gid" + e : t.name = this.font.cffEncoding.charset[e] : this.font.glyphNames.names  &&  (t.name = this.font.glyphNames.glyphIndexToName(e)), this.glyphs[e].advanceWidth = this.font._hmtxTableData[e].advanceWidth, this.glyphs[e].leftSideBearing = this.font._hmtxTableData[e].leftSideBearing
} else "function"  ==  typeof this.glyphs[e]  &&  (this.glyphs[e] = this.glyphs[e]());
return this.glyphs[e]
}, textElement.prototype.push = function(e, t) {

this.glyphs[e] = t, this.length++
};
var symbolDecoratorInfo = {

    GlyphSet: textElement,
    glyphLoader: function(e, t) {

        return new glyph({

            index: t,
            font: e
        })
},
ttfGlyphLoader: function(e, t, n, math, dIY_FACE_COLOR, a) {

    return function() {

        var i = new glyph({

            index: t,
            font: e
        });
    return i.path = function() {

        n(i, math, dIY_FACE_COLOR);
        var t = a(e.glyphs, i);
        return t.unitsPerEm = e.unitsPerEm, t
    }, Ce(i, "xMin", "_xMin"), Ce(i, "xMax", "_xMax"), Ce(i, "yMin", "_yMin"), Ce(i, "yMax", "_yMax"), i
}
},
cffGlyphLoader: function(e, t, n, math) {

    return function() {

        var dIY_FACE_COLOR = new glyph({

            index: t,
            font: e
        });
    return dIY_FACE_COLOR.path = function() {

        var t = n(e, dIY_FACE_COLOR, math);
        return t.unitsPerEm = e.unitsPerEm, t
    }, dIY_FACE_COLOR
}
}
};

function symbolFaceTag(e, t) {

    if (e   == =  t) return !0;
    if (Array.isArray(e)  &&  Array.isArray(t)) {

        if (e.length  ! ==   t.length) return !1;
        for (var n = 0; n < e.length; n  +=  1)
        if (!symbolFaceTag(e[n], t[n])) return !1;
        return !0
    }
return !1
}

function iNVALID_FILE(e) {

    return e.length < 1240 ? 107 : e.length < 33900 ? 1131 : 32768
}

function Pe(e, t, n) {

    var math, dIY_FACE_COLOR, a = [],
    i = [],
    s = castIMaterialElement.getCard16(e, t);
    if (0  ! ==   s) {

        var categoryComponentNode = castIMaterialElement.getByte(e, t + 2);
        math = t + (s + 1) * categoryComponentNode + 2;
        for (var l = t + 3, d = 0; d < s + 1; d  +=  1) a.push(castIMaterialElement.getOffset(e, l, categoryComponentNode)), l  +=  categoryComponentNode;
        dIY_FACE_COLOR = math + a[s]
    } else dIY_FACE_COLOR = t + 2;
for (var u = 0; u < a.length - 1; u  +=  1) {

    var h = castIMaterialElement.getBytes(e, math + a[u], math + a[u + 1]);
    n  &&  (h = n(h)), i.push(h)
}
return {

    objects: i,
    startOffset: t,
    endOffset: dIY_FACE_COLOR
}
}

function we(e, t) {

    if (28   == =  t) return e.parseByte() << 8 | e.parseByte();
    if (29   == =  t) return e.parseByte() << 24 | e.parseByte() << 16 | e.parseByte() << 8 | e.parseByte();
    if (30   == =  t) return function(e) {

        for (var t = "", n = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "E", "E-", null, "-"];;) {

            var math = e.parseByte(),
            dIY_FACE_COLOR = math >> 4,
            a = 15 & math;
            if (15   == =  dIY_FACE_COLOR) break;
            if (t  +=  n[dIY_FACE_COLOR], 15   == =  a) break;
            t  +=  n[a]
        }
    return parseFloat(t)
}(e);
if (t  >=  32  &&  t  <=  246) return t - 139;
if (t  >=  247  &&  t  <=  250) return 256 * (t - 247) + e.parseByte() + 108;
if (t  >=  251  &&  t  <=  254) return 256 * -(t - 251) - e.parseByte() - 108;
throw new Error("Invalid b0 " + t)
}

function Re(e, t, n) {

    t = void 0  ! ==   t ? t : 0;
    var math = new castIMaterialElement.Parser(e, t),
    dIY_FACE_COLOR = [],
    a = [];
    for (n = void 0  ! ==   n ? n : e.length; math.relativeOffset < n;) {

        var i = math.parseByte();
        i  <=  21 ? (12   == =  i  &&  (i = 1200 + math.parseByte()), dIY_FACE_COLOR.push([i, a]), a = []) : a.push(we(math, i))
    }
return function(e) {

    for (var t = {
    }, n = 0; n < e.length; n  +=  1) {

    var math, dIY_FACE_COLOR = e[n][0],
    a = e[n][1];
    if (math = 1   == =  a.length ? a[0] : a, t.hasOwnProperty(dIY_FACE_COLOR)  &&  !isNaN(t[dIY_FACE_COLOR])) throw new Error("Object " + t + " already has key " + dIY_FACE_COLOR);
    t[dIY_FACE_COLOR] = math
}
return t
}(dIY_FACE_COLOR)
}

function userDataUE(e, t) {

    return t = t  <=  390 ? parametricElement[t] : e[t - 391]
}

function Le(e, t, n) {

    for (var math, dIY_FACE_COLOR = {
    }, a = 0; a < t.length; a  +=  1) {

    var i = t[a];
    if (Array.isArray(i.type)) {

        var s = [];
        s.length = i.type.length;
        for (var categoryComponentNode = 0; categoryComponentNode < i.type.length; categoryComponentNode++) void 0   == =  (math = void 0  ! ==   e[i.op] ? e[i.op][categoryComponentNode] : void 0)  &&  (math = void 0  ! ==   i.value  &&  void 0  ! ==   i.value[categoryComponentNode] ? i.value[categoryComponentNode] : null), "SID"   == =  i.type[categoryComponentNode]  &&  (math = userDataUE(n, math)), s[categoryComponentNode] = math;
        dIY_FACE_COLOR[i.name] = s
    } else void 0   == =  (math = e[i.op])  &&  (math = void 0  ! ==   i.value ? i.value : null), "SID"   == =  i.type  &&  (math = userDataUE(n, math)), dIY_FACE_COLOR[i.name] = math
}
return dIY_FACE_COLOR
}
var interactiveBrepElement = [{

        name: "version",
        op: 0,
        type: "SID"
    }, {

    name: "notice",
    op: 1,
    type: "SID"
}, {

name: "copyright",
op: 1200,
type: "SID"
}, {

name: "fullName",
op: 2,
type: "SID"
}, {

name: "familyName",
op: 3,
type: "SID"
}, {

name: "weight",
op: 4,
type: "SID"
}, {

name: "isFixedPitch",
op: 1201,
type: "number",
value: 0
}, {

name: "italicAngle",
op: 1202,
type: "number",
value: 0
}, {

name: "underlinePosition",
op: 1203,
type: "number",
value: -100
}, {

name: "underlineThickness",
op: 1204,
type: "number",
value: 50
}, {

name: "paintType",
op: 1205,
type: "number",
value: 0
}, {

name: "charstringType",
op: 1206,
type: "number",
value: 2
}, {

name: "fontMatrix",
op: 1207,
type: ["real", "real", "real", "real", "real", "real"],
value: [.001, 0, 0, .001, 0, 0]
}, {

name: "uniqueId",
op: 13,
type: "number"
}, {

name: "fontBBox",
op: 5,
type: ["number", "number", "number", "number"],
value: [0, 0, 0, 0]
}, {

name: "strokeWidth",
op: 1208,
type: "number",
value: 0
}, {

name: "xuid",
op: 14,
type: [],
value: null
}, {

name: "charset",
op: 15,
type: "offset",
value: 0
}, {

name: "encoding",
op: 16,
type: "offset",
value: 0
}, {

name: "charStrings",
op: 17,
type: "offset",
value: 0
}, {

name: "private",
op: 18,
type: ["number", "offset"],
value: [0, 0]
}, {

name: "ros",
op: 1230,
type: ["SID", "SID", "number"]
}, {

name: "cidFontVersion",
op: 1231,
type: "number",
value: 0
}, {

name: "cidFontRevision",
op: 1232,
type: "number",
value: 0
}, {

name: "cidFontType",
op: 1233,
type: "number",
value: 0
}, {

name: "cidCount",
op: 1234,
type: "number",
value: 8720
}, {

name: "uidBase",
op: 1235,
type: "number"
}, {

name: "fdArray",
op: 1236,
type: "offset"
}, {

name: "fdSelect",
op: 1237,
type: "offset"
}, {

name: "fontName",
op: 1238,
type: "SID"
}],
faceElement = [{

        name: "subrs",
        op: 19,
        type: "offset",
        value: 0
    }, {

    name: "defaultWidthX",
    op: 20,
    type: "number",
    value: 0
}, {

name: "nominalWidthX",
op: 21,
type: "number",
value: 0
}];

function edgeElement(e, t) {

    return Le(Re(e, 0, e.byteLength), interactiveBrepElement, t)
}

function continuousEdgeElement(e, t, n, math) {

    return Le(Re(e, t, n), faceElement, math)
}

function Fe(e, t, n, math) {

    for (var dIY_FACE_COLOR = [], a = 0; a < n.length; a  +=  1) {

        var i = edgeElement(new DataView(new Uint8Array(n[a]).buffer), math);
        i._subrs = [], i._subrsBias = 0, i._defaultWidthX = 0, i._nominalWidthX = 0;
        var s = i.private[0],
        categoryComponentNode = i.private[1];
        if (0  ! ==   s  &&  0  ! ==   categoryComponentNode) {

            var l = continuousEdgeElement(e, categoryComponentNode + t, s, math);
            if (i._defaultWidthX = l.defaultWidthX, i._nominalWidthX = l.nominalWidthX, 0  ! ==   l.subrs) {

                var d = Pe(e, categoryComponentNode + l.subrs + t);
                i._subrs = d.objects, i._subrsBias = iNVALID_FILE(i._subrs)
            }
        i._privateDict = l
    }
dIY_FACE_COLOR.push(i)
}
return dIY_FACE_COLOR
}

function ke(e, t, n) {

    var math, dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d, u = new path,
    h = [],
    f = 0,
    g = !1,
    p = !1,
    y = 0,
    m = 0;
    if (e.isCIDFont) {

        var b = e.tables.cff.topDict._fdSelect[t.index],
        v = e.tables.cff.topDict._fdArray[b];
        s = v._subrs, categoryComponentNode = v._subrsBias, l = v._defaultWidthX, d = v._nominalWidthX
    } else s = e.tables.cff.topDict._subrs, categoryComponentNode = e.tables.cff.topDict._subrsBias, l = e.tables.cff.topDict._defaultWidthX, d = e.tables.cff.topDict._nominalWidthX;
var T = l;

function _(e, t) {

    p  &&  u.closePath(), u.moveTo(e, t), p = !0
}

function C() {

    h.length % 2  !=  0  &&  !g  &&  (T = h.shift() + d), f  +=  h.length >> 1, h.length = 0, g = !0
}
return function n(l) {

    for (var b, v, E, x, S, I, P, boundingBox, path, categoryGroupElement, categoryShellElement, categoryFaceElement, categoryEdgeElement = 0; categoryEdgeElement < l.length;) {

        var categoryContinuousFaceElement = l[categoryEdgeElement];
        switch (categoryEdgeElement  +=  1, categoryContinuousFaceElement) {

            case 1:
            case 3:
            case 18:
            case 23:
            C();
            break;
            case 4:
            h.length > 1  &&  !g  &&  (T = h.shift() + d, g = !0), m  +=  h.pop(), _(y, m);
            break;
            case 5:
            for (; h.length > 0;) y  +=  h.shift(), m  +=  h.shift(), u.lineTo(y, m);
            break;
            case 6:
            for (; h.length > 0  &&  (y  +=  h.shift(), u.lineTo(y, m), 0  ! ==   h.length);) m  +=  h.shift(), u.lineTo(y, m);
            break;
            case 7:
            for (; h.length > 0  &&  (m  +=  h.shift(), u.lineTo(y, m), 0  ! ==   h.length);) y  +=  h.shift(), u.lineTo(y, m);
            break;
            case 8:
            for (; h.length > 0;) math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
            break;
            case 10:
            S = h.pop() + categoryComponentNode, (I = s[S])  &&  n(I);
            break;
            case 11:
            return;
            case 12:
            switch (categoryContinuousFaceElement = l[categoryEdgeElement], categoryEdgeElement  +=  1, categoryContinuousFaceElement) {

                case 35:
                math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), P = a + h.shift(), boundingBox = i + h.shift(), path = P + h.shift(), categoryGroupElement = boundingBox + h.shift(), categoryShellElement = path + h.shift(), categoryFaceElement = categoryGroupElement + h.shift(), y = categoryShellElement + h.shift(), m = categoryFaceElement + h.shift(), h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, P, boundingBox), u.curveTo(path, categoryGroupElement, categoryShellElement, categoryFaceElement, y, m);
                break;
                case 34:
                math = y + h.shift(), dIY_FACE_COLOR = m, a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), P = a + h.shift(), boundingBox = i, path = P + h.shift(), categoryGroupElement = i, categoryShellElement = path + h.shift(), categoryFaceElement = m, y = categoryShellElement + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, P, boundingBox), u.curveTo(path, categoryGroupElement, categoryShellElement, categoryFaceElement, y, m);
                break;
                case 36:
                math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), P = a + h.shift(), boundingBox = i, path = P + h.shift(), categoryGroupElement = i, categoryShellElement = path + h.shift(), categoryFaceElement = categoryGroupElement + h.shift(), y = categoryShellElement + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, P, boundingBox), u.curveTo(path, categoryGroupElement, categoryShellElement, categoryFaceElement, y, m);
                break;
                case 37:
                math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), P = a + h.shift(), boundingBox = i + h.shift(), path = P + h.shift(), categoryGroupElement = boundingBox + h.shift(), categoryShellElement = path + h.shift(), categoryFaceElement = categoryGroupElement + h.shift(), Math.abs(categoryShellElement - y) > Math.abs(categoryFaceElement - m) ? y = categoryShellElement + h.shift() : m = categoryFaceElement + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, P, boundingBox), u.curveTo(path, categoryGroupElement, categoryShellElement, categoryFaceElement, y, m);
                break;
                default:
                t.index, h.length = 0
            }
        break;
        case 14:
        h.length > 0  &&  !g  &&  (T = h.shift() + d, g = !0), p  &&  (u.closePath(), p = !1);
        break;
        case 19:
        case 20:
        C(), categoryEdgeElement  +=  f + 7 >> 3;
        break;
        case 21:
        h.length > 2  &&  !g  &&  (T = h.shift() + d, g = !0), m  +=  h.pop(), _(y  +=  h.pop(), m);
        break;
        case 22:
        h.length > 1  &&  !g  &&  (T = h.shift() + d, g = !0), _(y  +=  h.pop(), m);
        break;
        case 24:
        for (; h.length > 2;) math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        y  +=  h.shift(), m  +=  h.shift(), u.lineTo(y, m);
        break;
        case 25:
        for (; h.length > 6;) y  +=  h.shift(), m  +=  h.shift(), u.lineTo(y, m);
        math = y + h.shift(), dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        break;
        case 26:
        for (h.length % 2  &&  (y  +=  h.shift()); h.length > 0;) math = y, dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a, m = i + h.shift(), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        break;
        case 27:
        for (h.length % 2  &&  (m  +=  h.shift()); h.length > 0;) math = y + h.shift(), dIY_FACE_COLOR = m, a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i, u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        break;
        case 28:
        b = l[categoryEdgeElement], v = l[categoryEdgeElement + 1], h.push((b << 24 | v << 16) >> 16), categoryEdgeElement  +=  2;
        break;
        case 29:
        S = h.pop() + e.gsubrsBias, (I = e.gsubrs[S])  &&  n(I);
        break;
        case 30:
        for (; h.length > 0  &&  (math = y, dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i + (1   == =  h.length ? h.shift() : 0), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m), 0  ! ==   h.length);) math = y + h.shift(), dIY_FACE_COLOR = m, a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), m = i + h.shift(), y = a + (1   == =  h.length ? h.shift() : 0), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        break;
        case 31:
        for (; h.length > 0  &&  (math = y + h.shift(), dIY_FACE_COLOR = m, a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), m = i + h.shift(), y = a + (1   == =  h.length ? h.shift() : 0), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m), 0  ! ==   h.length);) math = y, dIY_FACE_COLOR = m + h.shift(), a = math + h.shift(), i = dIY_FACE_COLOR + h.shift(), y = a + h.shift(), m = i + (1   == =  h.length ? h.shift() : 0), u.curveTo(math, dIY_FACE_COLOR, a, i, y, m);
        break;
        default:
        categoryContinuousFaceElement < 32 ? t.index : categoryContinuousFaceElement < 247 ? h.push(categoryContinuousFaceElement - 139) : categoryContinuousFaceElement < 251 ? (b = l[categoryEdgeElement], categoryEdgeElement  +=  1, h.push(256 * (categoryContinuousFaceElement - 247) + b + 108)) : categoryContinuousFaceElement < 255 ? (b = l[categoryEdgeElement], categoryEdgeElement  +=  1, h.push(256 * -(categoryContinuousFaceElement - 251) - b - 108)) : (b = l[categoryEdgeElement], v = l[categoryEdgeElement + 1], E = l[categoryEdgeElement + 2], x = l[categoryEdgeElement + 3], categoryEdgeElement  +=  4, h.push((b << 24 | v << 16 | E << 8 | x) / 65536))
    }
}
}(n), t.advanceWidth = T, u
}

function Ne(e, t) {

    var n, math = parametricElement.indexOf(e);
    return math  >=  0  &&  (n = math), (math = t.indexOf(e))  >=  0 ? n = math + parametricElement.length : (n = parametricElement.length + t.length, t.push(e)), n
}

function countFaces(e, t, n) {

    for (var math = {
    }, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.length; dIY_FACE_COLOR  +=  1) {

    var a = e[dIY_FACE_COLOR],
    i = t[a.name];
    void 0   == =  i  ||  symbolFaceTag(i, a.value)  ||  ("SID"   == =  a.type  &&  (i = Ne(i, n)), math[a.op] = {

        name: a.name,
        type: a.type,
        value: i
    })
}
return math
}

function Ue(e, t) {

    var n = new categoryMoveXGizmoGripElement.Record("Top DICT", [{

            name: "dict",
            type: "DICT",
            value: {
            }
    }]);
return n.dict = countFaces(interactiveBrepElement, e, t), n
}

function iFaceDecorator(e) {

    var t = new categoryMoveXGizmoGripElement.Record("Top DICT INDEX", [{

            name: "topDicts",
            type: "INDEX",
            value: []
        }]);
return t.topDicts = [{

        name: "topDict_0",
        type: "TABLE",
        value: e
    }], t
}

function Ve(e) {

    var t = [],
    n = e.path;
    t.push({

        name: "width",
        type: "NUMBER",
        value: e.advanceWidth
    });
for (var math = 0, dIY_FACE_COLOR = 0, a = 0; a < n.commands.length; a  +=  1) {

    var i = void 0,
    s = void 0,
    categoryComponentNode = n.commands[a];
    if ("categoryMoveYGizmoGripElement"   == =  categoryComponentNode.type) {

        var l = 1 / 3,
        d = 2 / 3;
        categoryComponentNode = {

            type: "C",
            x: categoryComponentNode.x,
            y: categoryComponentNode.y,
            x1: Math.round(l * math + d * categoryComponentNode.x1),
            y1: Math.round(l * dIY_FACE_COLOR + d * categoryComponentNode.y1),
            x2: Math.round(l * categoryComponentNode.x + d * categoryComponentNode.x1),
            y2: Math.round(l * categoryComponentNode.y + d * categoryComponentNode.y1)
        }
}
if ("categoryGroupElement"   == =  categoryComponentNode.type) i = Math.round(categoryComponentNode.x - math), s = Math.round(categoryComponentNode.y - dIY_FACE_COLOR), t.push({

    name: "dx",
    type: "NUMBER",
    value: i
}), t.push({

name: "dy",
type: "NUMBER",
value: s
}), t.push({

name: "rmoveto",
type: "OP",
value: 21
}), math = Math.round(categoryComponentNode.x), dIY_FACE_COLOR = Math.round(categoryComponentNode.y);
else if ("categoryShellElement"   == =  categoryComponentNode.type) i = Math.round(categoryComponentNode.x - math), s = Math.round(categoryComponentNode.y - dIY_FACE_COLOR), t.push({

    name: "dx",
    type: "NUMBER",
    value: i
}), t.push({

name: "dy",
type: "NUMBER",
value: s
}), t.push({

name: "rlineto",
type: "OP",
value: 5
}), math = Math.round(categoryComponentNode.x), dIY_FACE_COLOR = Math.round(categoryComponentNode.y);
else if ("C"   == =  categoryComponentNode.type) {

    var u = Math.round(categoryComponentNode.x1 - math),
    h = Math.round(categoryComponentNode.y1 - dIY_FACE_COLOR),
    f = Math.round(categoryComponentNode.x2 - categoryComponentNode.x1),
    g = Math.round(categoryComponentNode.y2 - categoryComponentNode.y1);
    i = Math.round(categoryComponentNode.x - categoryComponentNode.x2), s = Math.round(categoryComponentNode.y - categoryComponentNode.y2), t.push({

        name: "dx1",
        type: "NUMBER",
        value: u
    }), t.push({

    name: "dy1",
    type: "NUMBER",
    value: h
}), t.push({

name: "dx2",
type: "NUMBER",
value: f
}), t.push({

name: "dy2",
type: "NUMBER",
value: g
}), t.push({

name: "dx",
type: "NUMBER",
value: i
}), t.push({

name: "dy",
type: "NUMBER",
value: s
}), t.push({

name: "rrcurveto",
type: "OP",
value: 8
}), math = Math.round(categoryComponentNode.x), dIY_FACE_COLOR = Math.round(categoryComponentNode.y)
}
}
return t.push({

    name: "endchar",
    type: "OP",
    value: 14
}), t
}
var diyPaveFaceDecorator = {

    parse: function(e, t, n, math) {

        n.tables.cff = {
        };
    var dIY_FACE_COLOR = function(e, t) {

        var n = {
        };
    return n.formatMajor = castIMaterialElement.getCard8(e, t), n.formatMinor = castIMaterialElement.getCard8(e, t + 1), n.size = castIMaterialElement.getCard8(e, t + 2), n.offsetSize = castIMaterialElement.getCard8(e, t + 3), n.startOffset = t, n.endOffset = t + 4, n
}(e, t),
a = Pe(e, dIY_FACE_COLOR.endOffset, castIMaterialElement.bytesToString),
i = Pe(e, a.endOffset),
s = Pe(e, i.endOffset, castIMaterialElement.bytesToString),
categoryComponentNode = Pe(e, s.endOffset);
n.gsubrs = categoryComponentNode.objects, n.gsubrsBias = iNVALID_FILE(n.gsubrs);
var l = Fe(e, t, i.objects, s.objects);
if (1  ! ==   l.length) throw new Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = " + l.length);
var d = l[0];
if (n.tables.cff.topDict = d, d._privateDict  &&  (n.defaultWidthX = d._privateDict.defaultWidthX, n.nominalWidthX = d._privateDict.nominalWidthX), void 0  ! ==   d.ros[0]  &&  void 0  ! ==   d.ros[1]  &&  (n.isCIDFont = !0), n.isCIDFont) {

    var u = d.fdArray,
    h = d.fdSelect;
    if (0   == =  u  ||  0   == =  h) throw new Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");
    var f = Pe(e, u  +=  t),
    g = Fe(e, t, f.objects, s.objects);
    d._fdArray = g, h  +=  t, d._fdSelect = function(e, t, n, math) {

        var dIY_FACE_COLOR, a = [],
        i = new castIMaterialElement.Parser(e, t),
        s = i.parseCard8();
        if (0   == =  s)
        for (var categoryComponentNode = 0; categoryComponentNode < n; categoryComponentNode++) {

            if ((dIY_FACE_COLOR = i.parseCard8())  >=  math) throw new Error("CFF table CID Font FDSelect has bad FD index value " + dIY_FACE_COLOR + " (FD count " + math + ")");
            a.push(dIY_FACE_COLOR)
        } else {

        if (3  ! ==   s) throw new Error("CFF Table CID Font FDSelect table has unsupported format " + s);
        var l, d = i.parseCard16(),
        u = i.parseCard16();
        if (0  ! ==   u) throw new Error("CFF Table CID Font FDSelect format 3 range has bad initial GID " + u);
        for (var h = 0; h < d; h++) {

            if (dIY_FACE_COLOR = i.parseCard8(), l = i.parseCard16(), dIY_FACE_COLOR  >=  math) throw new Error("CFF table CID Font FDSelect has bad FD index value " + dIY_FACE_COLOR + " (FD count " + math + ")");
            if (l > n) throw new Error("CFF Table CID Font FDSelect format 3 range has bad GID " + l);
            for (; u < l; u++) a.push(dIY_FACE_COLOR);
            u = l
        }
    if (l  ! ==   n) throw new Error("CFF Table CID Font FDSelect format 3 range has bad final GID " + l)
}
return a
}(e, h, n.numGlyphs, g.length)
}
var p, y = t + d.private[1],
m = continuousEdgeElement(e, y, d.private[0], s.objects);
if (n.defaultWidthX = m.defaultWidthX, n.nominalWidthX = m.nominalWidthX, 0  ! ==   m.subrs) {

    var b = y + m.subrs,
    v = Pe(e, b);
    n.subrs = v.objects, n.subrsBias = iNVALID_FILE(n.subrs)
} else n.subrs = [], n.subrsBias = 0;
math.lowMemory ? (p = function(e, t) {

    var n, math, dIY_FACE_COLOR = [],
    a = castIMaterialElement.getCard16(e, t);
    if (0  ! ==   a) {

        var i = castIMaterialElement.getByte(e, t + 2);
        n = t + (a + 1) * i + 2;
        for (var s = t + 3, categoryComponentNode = 0; categoryComponentNode < a + 1; categoryComponentNode  +=  1) dIY_FACE_COLOR.push(castIMaterialElement.getOffset(e, s, i)), s  +=  i;
        math = n + dIY_FACE_COLOR[a]
    } else math = t + 2;
return {

    offsets: dIY_FACE_COLOR,
    startOffset: t,
    endOffset: math
}
}(e, t + d.charStrings), n.nGlyphs = p.offsets.length) : (p = Pe(e, t + d.charStrings), n.nGlyphs = p.objects.length);
var T = function(e, t, n, math) {

    var dIY_FACE_COLOR, a, i = new castIMaterialElement.Parser(e, t);
    n  -=  1;
    var s = [".notdef"],
    categoryComponentNode = i.parseCard8();
    if (0   == =  categoryComponentNode)
    for (var l = 0; l < n; l  +=  1) dIY_FACE_COLOR = i.parseSID(), s.push(userDataUE(math, dIY_FACE_COLOR));
    else if (1   == =  categoryComponentNode)
    for (; s.length  <=  n;) {

        dIY_FACE_COLOR = i.parseSID(), a = i.parseCard8();
        for (var d = 0; d  <=  a; d  +=  1) s.push(userDataUE(math, dIY_FACE_COLOR)), dIY_FACE_COLOR  +=  1
    } else {

    if (2  ! ==   categoryComponentNode) throw new Error("Unknown charset format " + categoryComponentNode);
    for (; s.length  <=  n;) {

        dIY_FACE_COLOR = i.parseSID(), a = i.parseCard16();
        for (var u = 0; u  <=  a; u  +=  1) s.push(userDataUE(math, dIY_FACE_COLOR)), dIY_FACE_COLOR  +=  1
    }
}
return s
}(e, t + d.charset, n.nGlyphs, s.objects);
if (0   == =  d.encoding ? n.cffEncoding = new me(he, T) : 1   == =  d.encoding ? n.cffEncoding = new me(diyComponent, T) : n.cffEncoding = function(e, t, n) {

    var math, dIY_FACE_COLOR = {
    },
a = new castIMaterialElement.Parser(e, t),
i = a.parseCard8();
if (0   == =  i)
for (var s = a.parseCard8(), categoryComponentNode = 0; categoryComponentNode < s; categoryComponentNode  +=  1) dIY_FACE_COLOR[math = a.parseCard8()] = categoryComponentNode;
else {

    if (1  ! ==   i) throw new Error("Unknown encoding format " + i);
    var l = a.parseCard8();
    math = 1;
    for (var d = 0; d < l; d  +=  1)
    for (var u = a.parseCard8(), h = a.parseCard8(), f = u;
    f  <=  u + h;
    f  +=  1) dIY_FACE_COLOR[f] = math, math  +=  1
}
return new me(dIY_FACE_COLOR, n)
}(e, t + d.encoding, T), n.encoding = n.encoding  ||  n.cffEncoding, n.glyphs = new symbolDecoratorInfo.GlyphSet(n), math.lowMemory) n._push = function(math) {

var dIY_FACE_COLOR = function(e, t, n, math, dIY_FACE_COLOR) {

    var a = castIMaterialElement.getCard16(n, math),
    i = 0;
    0  ! ==   a  &&  (i = math + (a + 1) * castIMaterialElement.getByte(n, math + 2) + 2);
    var s = castIMaterialElement.getBytes(n, i + t[e], i + t[e + 1]);
    return dIY_FACE_COLOR  &&  (s = dIY_FACE_COLOR(s)), s
}(math, p.offsets, e, t + d.charStrings);
n.glyphs.push(math, symbolDecoratorInfo.cffGlyphLoader(n, math, ke, dIY_FACE_COLOR))
};
else
for (var _ = 0; _ < n.nGlyphs; _  +=  1) {

    var C = p.objects[_];
    n.glyphs.push(_, symbolDecoratorInfo.cffGlyphLoader(n, _, ke, C))
}
},
make: function(e, t) {

    for (var n, math = new categoryMoveXGizmoGripElement.Table("CFF ", [{

            name: "header",
            type: "RECORD"
        }, {

        name: "nameIndex",
        type: "RECORD"
    }, {

    name: "topDictIndex",
    type: "RECORD"
}, {

name: "stringIndex",
type: "RECORD"
}, {

name: "globalSubrIndex",
type: "RECORD"
}, {

name: "charsets",
type: "RECORD"
}, {

name: "charStringsIndex",
type: "RECORD"
}, {

name: "privateDict",
type: "RECORD"
}]), dIY_FACE_COLOR = 1 / t.unitsPerEm, a = {

version: t.version,
fullName: t.fullName,
familyName: t.familyName,
weight: t.weightName,
fontBBox: t.fontBBox  ||  [0, 0, 0, 0],
fontMatrix: [dIY_FACE_COLOR, 0, 0, dIY_FACE_COLOR, 0, 0],
charset: 999,
encoding: 0,
charStrings: 999,
private: [0, 999]
}, i = [], s = 1; s < e.length; s  +=  1) n = e.get(s), i.push(n.name);
var categoryComponentNode = [];
math.header = new categoryMoveXGizmoGripElement.Record("Header", [{

        name: "major",
        type: "Card8",
        value: 1
    }, {

    name: "minor",
    type: "Card8",
    value: 0
}, {

name: "hdrSize",
type: "Card8",
value: 4
}, {

name: "major",
type: "Card8",
value: 1
}]), math.nameIndex = function(e) {

var t = new categoryMoveXGizmoGripElement.Record("Name INDEX", [{

        name: "names",
        type: "INDEX",
        value: []
    }]);
t.names = [];
for (var n = 0; n < e.length; n  +=  1) t.names.push({

    name: "name_" + n,
    type: "NAME",
    value: e[n]
});
return t
}([t.postScriptName]);
var l = Ue(a, categoryComponentNode);
math.topDictIndex = iFaceDecorator(l), math.globalSubrIndex = new categoryMoveXGizmoGripElement.Record("Global Subr INDEX", [{

        name: "subrs",
        type: "INDEX",
        value: []
    }]), math.charsets = function(e, t) {

for (var n = new categoryMoveXGizmoGripElement.Record("Charsets", [{

        name: "format",
        type: "Card8",
        value: 0
    }]), math = 0; math < e.length; math  +=  1) {

var dIY_FACE_COLOR = Ne(e[math], t);
n.fields.push({

    name: "glyph_" + math,
    type: "SID",
    value: dIY_FACE_COLOR
})
}
return n
}(i, categoryComponentNode), math.charStringsIndex = function(e) {

for (var t = new categoryMoveXGizmoGripElement.Record("CharStrings INDEX", [{

        name: "charStrings",
        type: "INDEX",
        value: []
    }]), n = 0; n < e.length; n  +=  1) {

var math = e.get(n),
dIY_FACE_COLOR = Ve(math);
t.charStrings.push({

    name: math.name,
    type: "CHARSTRING",
    value: dIY_FACE_COLOR
})
}
return t
}(e), math.privateDict = function(e, t) {

var n = new categoryMoveXGizmoGripElement.Record("Private DICT", [{

        name: "dict",
        type: "DICT",
        value: {
        }
}]);
return n.dict = countFaces(faceElement, e, t), n
}({
}, categoryComponentNode), math.stringIndex = function(e) {

var t = new categoryMoveXGizmoGripElement.Record("String INDEX", [{

        name: "strings",
        type: "INDEX",
        value: []
    }]);
t.strings = [];
for (var n = 0; n < e.length; n  +=  1) t.strings.push({

    name: "string_" + n,
    type: "STRING",
    value: e[n]
});
return t
}(categoryComponentNode);
var d = math.header.sizeOf() + math.nameIndex.sizeOf() + math.topDictIndex.sizeOf() + math.stringIndex.sizeOf() + math.globalSubrIndex.sizeOf();
return a.charset = d, a.encoding = 0, a.charStrings = a.charset + math.charsets.sizeOf(), a.private[1] = a.charStrings + math.charStringsIndex.sizeOf(), l = Ue(a, categoryComponentNode), math.topDictIndex = iFaceDecorator(l), math
}
};
var je = {

    parse: function(e, t) {

        var n = {
        },
    math = new castIMaterialElement.Parser(e, t);
    return n.version = math.parseVersion(), n.fontRevision = Math.round(1e3 * math.parseFixed()) / 1e3, n.checkSumAdjustment = math.parseULong(), n.magicNumber = math.parseULong(), categoryFaceElement.argument(1594834165   == =  n.magicNumber, "Font header has wrong magic number."), n.flags = math.parseUShort(), n.unitsPerEm = math.parseUShort(), n.created = math.parseLongDateTime(), n.modified = math.parseLongDateTime(), n.xMin = math.parseShort(), n.yMin = math.parseShort(), n.xMax = math.parseShort(), n.yMax = math.parseShort(), n.macStyle = math.parseUShort(), n.lowestRecPPEM = math.parseUShort(), n.fontDirectionHint = math.parseShort(), n.indexToLocFormat = math.parseShort(), n.glyphDataFormat = math.parseShort(), n
},
make: function(e) {

    var t = Math.round((new Date).getTime() / 1e3) + 2082844800,
    n = t;
    return e.createdTimestamp  &&  (n = e.createdTimestamp + 2082844800), new categoryMoveXGizmoGripElement.Table("head", [{

            name: "version",
            type: "FIXED",
            value: 65536
        }, {

        name: "fontRevision",
        type: "FIXED",
        value: 65536
    }, {

    name: "checkSumAdjustment",
    type: "ULONG",
    value: 0
}, {

name: "magicNumber",
type: "ULONG",
value: 1594834165
}, {

name: "flags",
type: "USHORT",
value: 0
}, {

name: "unitsPerEm",
type: "USHORT",
value: 1e3
}, {

name: "created",
type: "LONGDATETIME",
value: n
}, {

name: "modified",
type: "LONGDATETIME",
value: t
}, {

name: "xMin",
type: "SHORT",
value: 0
}, {

name: "yMin",
type: "SHORT",
value: 0
}, {

name: "xMax",
type: "SHORT",
value: 0
}, {

name: "yMax",
type: "SHORT",
value: 0
}, {

name: "macStyle",
type: "USHORT",
value: 0
}, {

name: "lowestRecPPEM",
type: "USHORT",
value: 0
}, {

name: "fontDirectionHint",
type: "SHORT",
value: 2
}, {

name: "indexToLocFormat",
type: "SHORT",
value: 0
}, {

name: "glyphDataFormat",
type: "SHORT",
value: 0
}], e)
}
};
var roomNavigatorVisible = {

    parse: function(e, t) {

        var n = {
        },
    math = new castIMaterialElement.Parser(e, t);
    return n.version = math.parseVersion(), n.ascender = math.parseShort(), n.descender = math.parseShort(), n.lineGap = math.parseShort(), n.advanceWidthMax = math.parseUShort(), n.minLeftSideBearing = math.parseShort(), n.minRightSideBearing = math.parseShort(), n.xMaxExtent = math.parseShort(), n.caretSlopeRise = math.parseShort(), n.caretSlopeRun = math.parseShort(), n.caretOffset = math.parseShort(), math.relativeOffset  +=  8, n.metricDataFormat = math.parseShort(), n.numberOfHMetrics = math.parseUShort(), n
},
make: function(e) {

    return new categoryMoveXGizmoGripElement.Table("hhea", [{

            name: "version",
            type: "FIXED",
            value: 65536
        }, {

        name: "ascender",
        type: "FWORD",
        value: 0
    }, {

    name: "descender",
    type: "FWORD",
    value: 0
}, {

name: "lineGap",
type: "FWORD",
value: 0
}, {

name: "advanceWidthMax",
type: "UFWORD",
value: 0
}, {

name: "minLeftSideBearing",
type: "FWORD",
value: 0
}, {

name: "minRightSideBearing",
type: "FWORD",
value: 0
}, {

name: "xMaxExtent",
type: "FWORD",
value: 0
}, {

name: "caretSlopeRise",
type: "SHORT",
value: 1
}, {

name: "caretSlopeRun",
type: "SHORT",
value: 0
}, {

name: "caretOffset",
type: "SHORT",
value: 0
}, {

name: "reserved1",
type: "SHORT",
value: 0
}, {

name: "reserved2",
type: "SHORT",
value: 0
}, {

name: "reserved3",
type: "SHORT",
value: 0
}, {

name: "reserved4",
type: "SHORT",
value: 0
}, {

name: "metricDataFormat",
type: "SHORT",
value: 0
}, {

name: "numberOfHMetrics",
type: "USHORT",
value: 0
}], e)
}
};
var contentsVisible = {

    parse: function(e, t, n, math, dIY_FACE_COLOR, a, i) {

        i.lowMemory ? function(e, t, n, math, dIY_FACE_COLOR) {

            var a, i;
            e._hmtxTableData = {
            };
        for (var s = new castIMaterialElement.Parser(t, n), categoryComponentNode = 0; categoryComponentNode < dIY_FACE_COLOR; categoryComponentNode  +=  1) categoryComponentNode < math  &&  (a = s.parseUShort(), i = s.parseShort()), e._hmtxTableData[categoryComponentNode] = {

            advanceWidth: a,
            leftSideBearing: i
        }
}(e, t, n, math, dIY_FACE_COLOR) : function(e, t, n, math, dIY_FACE_COLOR) {

for (var a, i, s = new castIMaterialElement.Parser(e, t), categoryComponentNode = 0; categoryComponentNode < math; categoryComponentNode  +=  1) {

    categoryComponentNode < n  &&  (a = s.parseUShort(), i = s.parseShort());
    var l = dIY_FACE_COLOR.get(categoryComponentNode);
    l.advanceWidth = a, l.leftSideBearing = i
}
}(t, n, math, dIY_FACE_COLOR, a)
},
make: function(e) {

    for (var t = new categoryMoveXGizmoGripElement.Table("hmtx", []), n = 0; n < e.length; n  +=  1) {

        var math = e.get(n),
        dIY_FACE_COLOR = math.advanceWidth  ||  0,
        a = math.leftSideBearing  ||  0;
        t.fields.push({

            name: "advanceWidth_" + n,
            type: "USHORT",
            value: dIY_FACE_COLOR
        }), t.fields.push({

        name: "leftSideBearing_" + n,
        type: "SHORT",
        value: a
    })
}
return t
}
};
var guidelinesVisible = {

    make: function(e) {

        for (var t = new categoryMoveXGizmoGripElement.Table("ltag", [{

                name: "version",
                type: "ULONG",
                value: 1
            }, {

            name: "flags",
            type: "ULONG",
            value: 0
        }, {

        name: "numTags",
        type: "ULONG",
        value: e.length
    }]), n = "", math = 12 + 4 * e.length, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.length; ++dIY_FACE_COLOR) {

var a = n.indexOf(e[dIY_FACE_COLOR]);
a < 0  &&  (a = n.length, n  +=  e[dIY_FACE_COLOR]), t.fields.push({

    name: "offset " + dIY_FACE_COLOR,
    type: "USHORT",
    value: math + a
}), t.fields.push({

name: "length " + dIY_FACE_COLOR,
type: "USHORT",
value: e[dIY_FACE_COLOR].length
})
}
return t.fields.push({

    name: "stringPool",
    type: "CHARARRAY",
    value: n
}), t
},
parse: function(e, t) {

    var n = new castIMaterialElement.Parser(e, t),
    math = n.parseULong();
    categoryFaceElement.argument(1   == =  math, "Unsupported ltag table version."), n.skip("uLong", 1);
    for (var dIY_FACE_COLOR = n.parseULong(), a = [], i = 0; i < dIY_FACE_COLOR; i++) {

        for (var s = "", categoryComponentNode = t + n.parseUShort(), l = n.parseUShort(), d = categoryComponentNode; d < categoryComponentNode + l; ++d) s  +=  String.fromCharCode(e.getInt8(d));
        a.push(s)
    }
return a
}
};
var projectionStateVisible = {

    parse: function(e, t) {

        var n = {
        },
    math = new castIMaterialElement.Parser(e, t);
    return n.version = math.parseVersion(), n.numGlyphs = math.parseUShort(), 1   == =  n.version  &&  (n.maxPoints = math.parseUShort(), n.maxContours = math.parseUShort(), n.maxCompositePoints = math.parseUShort(), n.maxCompositeContours = math.parseUShort(), n.maxZones = math.parseUShort(), n.maxTwilightPoints = math.parseUShort(), n.maxStorage = math.parseUShort(), n.maxFunctionDefs = math.parseUShort(), n.maxInstructionDefs = math.parseUShort(), n.maxStackElements = math.parseUShort(), n.maxSizeOfInstructions = math.parseUShort(), n.maxComponentElements = math.parseUShort(), n.maxComponentDepth = math.parseUShort()), n
},
make: function(e) {

    return new categoryMoveXGizmoGripElement.Table("maxp", [{

            name: "version",
            type: "FIXED",
            value: 20480
        }, {

        name: "numGlyphs",
        type: "USHORT",
        value: e
    }])
}
},
wallFacesVisible = ["copyright", "fontFamily", "fontSubfamily", "uniqueID", "fullName", "version", "postScriptName", "trademark", "manufacturer", "designer", "description", "manufacturerURL", "designerURL", "license", "licenseURL", "reserved", "preferredFamily", "preferredSubfamily", "compatibleFullName", "sampleText", "postScriptFindFontName", "wwsFamily", "wwsSubfamily"],
symbolVisibleInEditor = {

    0: "parametricShape",
    1: "fr",
    2: "de",
    3: "it",
    4: "nl",
    5: "sv",
    6: "es",
    7: "da",
    8: "createLightSlotPreviewGNode",
    9: "no",
    10: "he",
    11: "ja",
    12: "ar",
    13: "fi",
    14: "el",
    15: "is",
    16: "createMoldingPreviewGNode",
    17: "tr",
    18: "hr",
    19: "zh-Hant",
    20: "ur",
    21: "hi",
    22: "th",
    23: "ko",
    24: "mergePath",
    25: "pl",
    26: "hu",
    27: "es",
    28: "lv",
    29: "diyComponentNode",
    30: "fo",
    31: "fa",
    32: "ru",
    33: "zh",
    34: "nl-BE",
    35: "ga",
    36: "sq",
    37: "ro",
    38: "cz",
    39: "sk",
    40: "si",
    41: "yi",
    42: "sr",
    43: "mk",
    44: "bg",
    45: "uk",
    46: "be",
    47: "uz",
    48: "kk",
    49: "az-Cyrl",
    50: "az-Arab",
    51: "hy",
    52: "ka",
    53: "mo",
    54: "ky",
    55: "tg",
    56: "tk",
    57: "uNIT_CONVERT_WITH_3D_TOOL-CN",
    58: "uNIT_CONVERT_WITH_3D_TOOL",
    59: "ps",
    60: "ks",
    61: "ku",
    62: "sd",
    63: "bo",
    64: "categoryLoftArrowGripElement",
    65: "sa",
    66: "mr",
    67: "uNIT_CONVERT_WITH_DIY_1",
    68: "as",
    69: "gu",
    70: "pa",
    71: "or",
    72: "ml",
    73: "kn",
    74: "ta",
    75: "categoryRotateGripElement",
    76: "si",
    77: "my",
    78: "km",
    79: "lo",
    80: "vi",
    81: "id",
    82: "tl",
    83: "ms",
    84: "ms-Arab",
    85: "am",
    86: "ti",
    87: "om",
    88: "so",
    89: "sw",
    90: "rw",
    91: "getRoomFaceOnGRepKeepElement",
    92: "ny",
    93: "mg",
    94: "eo",
    128: "cy",
    129: "eu",
    130: "ca",
    131: "la",
    132: "qu",
    133: "gn",
    134: "ay",
    135: "mOLDING_PROFILE_UNIT_SIZE",
    136: "ug",
    137: "dz",
    138: "jv",
    139: "su",
    140: "gl",
    141: "af",
    142: "br",
    143: "iu",
    144: "gd",
    145: "gv",
    146: "ga",
    147: "to",
    148: "el-polyton",
    149: "kl",
    150: "az",
    151: "rOOM_FACE_TYPE"
},
symbolVisibleInstanceEditorRef = {

    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
    10: 5,
    11: 1,
    12: 4,
    13: 0,
    14: 6,
    15: 0,
    16: 0,
    17: 0,
    18: 0,
    19: 2,
    20: 4,
    21: 9,
    22: 21,
    23: 3,
    24: 29,
    25: 29,
    26: 29,
    27: 29,
    28: 29,
    29: 0,
    30: 0,
    31: 4,
    32: 7,
    33: 25,
    34: 0,
    35: 0,
    36: 0,
    37: 0,
    38: 29,
    39: 29,
    40: 0,
    41: 5,
    42: 7,
    43: 7,
    44: 7,
    45: 7,
    46: 7,
    47: 7,
    48: 7,
    49: 7,
    50: 4,
    51: 24,
    52: 23,
    53: 7,
    54: 7,
    55: 7,
    56: 7,
    57: 27,
    58: 7,
    59: 4,
    60: 4,
    61: 4,
    62: 4,
    63: 26,
    64: 9,
    65: 9,
    66: 9,
    67: 13,
    68: 13,
    69: 11,
    70: 10,
    71: 12,
    72: 17,
    73: 16,
    74: 14,
    75: 15,
    76: 18,
    77: 19,
    78: 20,
    79: 22,
    80: 30,
    81: 0,
    82: 0,
    83: 0,
    84: 4,
    85: 28,
    86: 28,
    87: 28,
    88: 0,
    89: 0,
    90: 0,
    91: 0,
    92: 0,
    93: 0,
    94: 0,
    128: 0,
    129: 0,
    130: 0,
    131: 0,
    132: 0,
    133: 0,
    134: 0,
    135: 7,
    136: 4,
    137: 26,
    138: 0,
    139: 0,
    140: 0,
    141: 0,
    142: 0,
    143: 28,
    144: 0,
    145: 0,
    146: 0,
    147: 0,
    148: 6,
    149: 0,
    150: 0,
    151: 0
},
$e = {

    1078: "af",
    1052: "sq",
    1156: "gsw",
    1118: "am",
    5121: "ar-DZ",
    15361: "ar-BH",
    3073: "ar",
    2049: "ar-IQ",
    11265: "ar-JO",
    13313: "ar-KW",
    12289: "ar-LB",
    4097: "ar-LY",
    6145: "ary",
    8193: "ar-OM",
    16385: "ar-QA",
    1025: "ar-SA",
    10241: "ar-SY",
    7169: "aeb",
    14337: "ar-AE",
    9217: "ar-YE",
    1067: "hy",
    1101: "as",
    2092: "az-Cyrl",
    1068: "az",
    1133: "ba",
    1069: "eu",
    1059: "be",
    2117: "uNIT_CONVERT_WITH_DIY_1",
    1093: "uNIT_CONVERT_WITH_DIY_1-IN",
    8218: "bs-Cyrl",
    5146: "bs",
    1150: "br",
    1026: "bg",
    1027: "ca",
    3076: "zh-HK",
    5124: "zh-MO",
    2052: "zh",
    4100: "zh-SG",
    1028: "zh-TW",
    1155: "co",
    1050: "hr",
    4122: "hr-BA",
    1029: "cs",
    1030: "da",
    1164: "prs",
    1125: "dv",
    2067: "nl-BE",
    1043: "nl",
    3081: "parametricShape-AU",
    10249: "parametricShape-BZ",
    4105: "parametricShape-CA",
    9225: "parametricShape-029",
    16393: "parametricShape-IN",
    6153: "parametricShape-IE",
    8201: "parametricShape-JM",
    17417: "parametricShape-MY",
    5129: "parametricShape-NZ",
    13321: "parametricShape-PH",
    18441: "parametricShape-SG",
    7177: "parametricShape-ZA",
    11273: "parametricShape-TT",
    2057: "parametricShape-GB",
    1033: "parametricShape",
    12297: "parametricShape-ZW",
    1061: "cloneProfileInfo",
    1080: "fo",
    1124: "fil",
    1035: "fi",
    2060: "fr-BE",
    3084: "fr-CA",
    1036: "fr",
    5132: "fr-LU",
    6156: "fr-MC",
    4108: "fr-CH",
    1122: "fy",
    1110: "gl",
    1079: "ka",
    3079: "de-AT",
    1031: "de",
    5127: "de-LI",
    4103: "de-LU",
    2055: "de-CH",
    1032: "el",
    1135: "kl",
    1095: "gu",
    1128: "ha",
    1037: "he",
    1081: "hi",
    1038: "hu",
    1039: "is",
    1136: "ig",
    1057: "id",
    1117: "iu",
    2141: "iu-Latn",
    2108: "ga",
    1076: "xh",
    1077: "zu",
    1040: "it",
    2064: "it-CH",
    1041: "ja",
    1099: "kn",
    1087: "kk",
    1107: "km",
    1158: "quc",
    1159: "rw",
    1089: "sw",
    1111: "kok",
    1042: "ko",
    1088: "ky",
    1108: "lo",
    1062: "lv",
    1063: "mergePath",
    2094: "dsb",
    1134: "lb",
    1071: "mk",
    2110: "ms-BN",
    1086: "ms",
    1100: "ml",
    1082: "createMoldingPreviewGNode",
    1153: "mi",
    1146: "arn",
    1102: "mr",
    1148: "moh",
    1104: "uNIT_CONVERT_WITH_3D_TOOL",
    2128: "uNIT_CONVERT_WITH_3D_TOOL-CN",
    1121: "categoryLoftArrowGripElement",
    1044: "nb",
    2068: "rOOM_FACE_TYPE",
    1154: "oc",
    1096: "or",
    1123: "ps",
    1045: "pl",
    1046: "createLightSlotPreviewGNode",
    2070: "createLightSlotPreviewGNode-PT",
    1094: "pa",
    1131: "qu-BO",
    2155: "qu-EC",
    3179: "qu",
    1048: "ro",
    1047: "rm",
    1049: "ru",
    9275: "smn",
    4155: "smj-NO",
    5179: "smj",
    3131: "diyComponentNode-FI",
    1083: "diyComponentNode",
    2107: "diyComponentNode-SE",
    8251: "sms",
    6203: "sma-NO",
    7227: "sms",
    1103: "sa",
    7194: "sr-Cyrl-BA",
    3098: "sr",
    6170: "sr-Latn-BA",
    2074: "sr-Latn",
    1132: "nso",
    1074: "guidelineElement",
    1115: "si",
    1051: "sk",
    1060: "sl",
    11274: "es-AR",
    16394: "es-BO",
    13322: "es-CL",
    9226: "es-CO",
    5130: "es-CR",
    7178: "es-DO",
    12298: "es-EC",
    17418: "es-SV",
    4106: "es-GT",
    18442: "es-HN",
    2058: "es-MX",
    19466: "es-NI",
    6154: "es-PA",
    15370: "es-PY",
    10250: "es-PE",
    20490: "es-PR",
    3082: "es",
    1034: "es",
    21514: "es-US",
    14346: "es-UY",
    8202: "es-VE",
    2077: "sv-FI",
    1053: "sv",
    1114: "syr",
    1064: "tg",
    2143: "tzm",
    1097: "ta",
    1092: "mOLDING_PROFILE_UNIT_SIZE",
    1098: "categoryRotateGripElement",
    1054: "th",
    1105: "bo",
    1055: "tr",
    1090: "tk",
    1152: "ug",
    1058: "uk",
    1070: "hsb",
    1056: "ur",
    2115: "uz-Cyrl",
    1091: "uz",
    1066: "vi",
    1106: "cy",
    1160: "wo",
    1157: "sah",
    1144: "ii",
    1130: "font"
};

function Qe(e, t, n) {

    switch (e) {

        case 0:
        if (65535   == =  t) return "und";
        if (n) return n[t];
        break;
        case 1:
        return symbolVisibleInEditor[t];
        case 3:
        return $e[t]
    }
}
var cloneProfileInfo = "utf-16",
mOLDING_PROFILE_UNIT_SIZE = {

    0: "macintosh",
    1: "x-mac-japanese",
    2: "x-mac-chinesetrad",
    3: "x-mac-korean",
    6: "x-mac-greek",
    7: "x-mac-cyrillic",
    9: "x-mac-devanagai",
    10: "x-mac-gurmukhi",
    11: "x-mac-gujarati",
    12: "x-mac-oriya",
    13: "x-mac-bengali",
    14: "x-mac-tamil",
    15: "x-mac-telugu",
    16: "x-mac-kannada",
    17: "x-mac-malayalam",
    18: "x-mac-sinhalese",
    19: "x-mac-burmese",
    20: "x-mac-khmer",
    21: "x-mac-thai",
    22: "x-mac-lao",
    23: "x-mac-georgian",
    24: "x-mac-armenian",
    25: "x-mac-chinesesimp",
    26: "x-mac-tibetan",
    27: "x-mac-mongolian",
    28: "x-mac-ethiopic",
    29: "x-mac-castIMaterialElement",
    30: "x-mac-vietnamese",
    31: "x-mac-extarabic"
},
lIGHT_SLOT_ORIGIN_WIDTH = {

    15: "x-mac-icelandic",
    17: "x-mac-turkish",
    18: "x-mac-croatian",
    24: "x-mac-castIMaterialElement",
    25: "x-mac-castIMaterialElement",
    26: "x-mac-castIMaterialElement",
    27: "x-mac-castIMaterialElement",
    28: "x-mac-castIMaterialElement",
    30: "x-mac-icelandic",
    37: "x-mac-romanian",
    38: "x-mac-castIMaterialElement",
    39: "x-mac-castIMaterialElement",
    40: "x-mac-castIMaterialElement",
    143: "x-mac-inuit",
    146: "x-mac-gaelic"
};

function lIGHT_SLOT_ORIGIN_HEIGHT(e, t, n) {

    switch (e) {

        case 0:
        return cloneProfileInfo;
        case 1:
        return lIGHT_SLOT_ORIGIN_WIDTH[n]  ||  mOLDING_PROFILE_UNIT_SIZE[t];
        case 3:
        if (1   == =  t  ||  10   == =  t) return cloneProfileInfo
    }
}

function rt(e) {

    var t = {
    };
for (var n in e) t[e[n]] = parseInt(n);
return t
}

function at(e, t, n, math, dIY_FACE_COLOR, a) {

    return new categoryMoveXGizmoGripElement.Record("NameRecord", [{

            name: "platformID",
            type: "USHORT",
            value: e
        }, {

        name: "encodingID",
        type: "USHORT",
        value: t
    }, {

    name: "languageID",
    type: "USHORT",
    value: n
}, {

name: "nameID",
type: "USHORT",
value: math
}, {

name: "length",
type: "USHORT",
value: dIY_FACE_COLOR
}, {

name: "offset",
type: "USHORT",
value: a
}])
}

function it(e, t) {

    // Class: n
var n = function(e, t) {

        var n = e.length,
        math = t.length - n + 1;
        e: for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; dIY_FACE_COLOR++)
        for (; dIY_FACE_COLOR < math; dIY_FACE_COLOR++) {

            for (var a = 0; a < n; a++)
            if (t[dIY_FACE_COLOR + a]  ! ==   e[a]) continue e;
            return dIY_FACE_COLOR
        }
    return -1
}(e, t);
if (n < 0) {

    n = t.length;
    for (var math = 0, dIY_FACE_COLOR = e.length; math < dIY_FACE_COLOR; ++math) t.push(e[math])
}
return n
}
var dBLightSlotElement = {

    parse: function(e, t, n) {

        for (var math = {
        }, dIY_FACE_COLOR = new castIMaterialElement.Parser(e, t), a = dIY_FACE_COLOR.parseUShort(), i = dIY_FACE_COLOR.parseUShort(), s = dIY_FACE_COLOR.offset + dIY_FACE_COLOR.parseUShort(), categoryComponentNode = 0;
    categoryComponentNode < i;
    categoryComponentNode++) {

        var l = dIY_FACE_COLOR.parseUShort(),
        d = dIY_FACE_COLOR.parseUShort(),
        u = dIY_FACE_COLOR.parseUShort(),
        h = dIY_FACE_COLOR.parseUShort(),
        f = wallFacesVisible[h]  ||  h,
        g = dIY_FACE_COLOR.parseUShort(),
        p = dIY_FACE_COLOR.parseUShort(),
        y = Qe(l, u, n),
        m = lIGHT_SLOT_ORIGIN_HEIGHT(l, d, u);
        if (void 0  ! ==   m  &&  void 0  ! ==   y) {

            var b;
            if (b = m   == =  cloneProfileInfo ? categoryContinuousFaceElement.UTF16(e, s + p, g) : categoryContinuousFaceElement.MACSTRING(e, s + p, g, m)) {

                var v = math[f];
                void 0   == =  v  &&  (v = math[f] = {
                }), v[y] = b
        }
}
}
return 1   == =  a  &&  dIY_FACE_COLOR.parseUShort(), math
},
make: function(e, t) {

    var n, math = [],
    dIY_FACE_COLOR = {
    },
a = rt(wallFacesVisible);
for (var i in e) {

    var s = a[i];
    if (void 0   == =  s  &&  (s = i), n = parseInt(s), isNaN(n)) throw new Error('Name table entry "' + i + '" does not exist, see nameTableNames for complete list.');
    dIY_FACE_COLOR[n] = e[i], math.push(n)
}
for (var categoryComponentNode = rt(symbolVisibleInEditor), l = rt($e), d = [], u = [], h = 0;
h < math.length;
h++) {

    var f = dIY_FACE_COLOR[n = math[h]];
    for (var g in f) {

        var p = f[g],
        y = 1,
        m = categoryComponentNode[g],
        b = symbolVisibleInstanceEditorRef[m],
        v = lIGHT_SLOT_ORIGIN_HEIGHT(y, b, m),
        T = categoryContinuousEdgeElement.MACSTRING(p, v);
        void 0   == =  T  &&  (y = 0, (m = t.indexOf(g)) < 0  &&  (m = t.length, t.push(g)), b = 4, T = categoryContinuousEdgeElement.UTF16(p));
        var _ = it(T, u);
        d.push(at(y, b, m, n, T.length, _));
        var C = l[g];
        if (void 0  ! ==   C) {

            var E = categoryContinuousEdgeElement.UTF16(p),
            x = it(E, u);
            d.push(at(3, 1, C, n, E.length, x))
        }
}
}
d.sort((function(e, t) {

    return e.platformID - t.platformID  ||  e.encodingID - t.encodingID  ||  e.languageID - t.languageID  ||  e.nameID - t.nameID
}));
for (var S = new categoryMoveXGizmoGripElement.Table("name", [{

        name: "format",
        type: "USHORT",
        value: 0
    }, {

    name: "count",
    type: "USHORT",
    value: d.length
}, {

name: "stringOffset",
type: "USHORT",
value: 6 + 12 * d.length
}]), I = 0; I < d.length; I++) S.fields.push({

name: "record_" + I,
type: "RECORD",
value: d[I]
});
return S.fields.push({

    name: "strings",
    type: "LITERAL",
    value: u
}), S
}
},
moldingElementBase = [{

        begin: 0,
        end: 127
    }, {

    begin: 128,
    end: 255
}, {

begin: 256,
end: 383
}, {

begin: 384,
end: 591
}, {

begin: 592,
end: 687
}, {

begin: 688,
end: 767
}, {

begin: 768,
end: 879
}, {

begin: 880,
end: 1023
}, {

begin: 11392,
end: 11519
}, {

begin: 1024,
end: 1279
}, {

begin: 1328,
end: 1423
}, {

begin: 1424,
end: 1535
}, {

begin: 42240,
end: 42559
}, {

begin: 1536,
end: 1791
}, {

begin: 1984,
end: 2047
}, {

begin: 2304,
end: 2431
}, {

begin: 2432,
end: 2559
}, {

begin: 2560,
end: 2687
}, {

begin: 2688,
end: 2815
}, {

begin: 2816,
end: 2943
}, {

begin: 2944,
end: 3071
}, {

begin: 3072,
end: 3199
}, {

begin: 3200,
end: 3327
}, {

begin: 3328,
end: 3455
}, {

begin: 3584,
end: 3711
}, {

begin: 3712,
end: 3839
}, {

begin: 4256,
end: 4351
}, {

begin: 6912,
end: 7039
}, {

begin: 4352,
end: 4607
}, {

begin: 7680,
end: 7935
}, {

begin: 7936,
end: 8191
}, {

begin: 8192,
end: 8303
}, {

begin: 8304,
end: 8351
}, {

begin: 8352,
end: 8399
}, {

begin: 8400,
end: 8447
}, {

begin: 8448,
end: 8527
}, {

begin: 8528,
end: 8591
}, {

begin: 8592,
end: 8703
}, {

begin: 8704,
end: 8959
}, {

begin: 8960,
end: 9215
}, {

begin: 9216,
end: 9279
}, {

begin: 9280,
end: 9311
}, {

begin: 9312,
end: 9471
}, {

begin: 9472,
end: 9599
}, {

begin: 9600,
end: 9631
}, {

begin: 9632,
end: 9727
}, {

begin: 9728,
end: 9983
}, {

begin: 9984,
end: 10175
}, {

begin: 12288,
end: 12351
}, {

begin: 12352,
end: 12447
}, {

begin: 12448,
end: 12543
}, {

begin: 12544,
end: 12591
}, {

begin: 12592,
end: 12687
}, {

begin: 43072,
end: 43135
}, {

begin: 12800,
end: 13055
}, {

begin: 13056,
end: 13311
}, {

begin: 44032,
end: 55215
}, {

begin: 55296,
end: 57343
}, {

begin: 67840,
end: 67871
}, {

begin: 19968,
end: 40959
}, {

begin: 57344,
end: 63743
}, {

begin: 12736,
end: 12783
}, {

begin: 64256,
end: 64335
}, {

begin: 64336,
end: 65023
}, {

begin: 65056,
end: 65071
}, {

begin: 65040,
end: 65055
}, {

begin: 65104,
end: 65135
}, {

begin: 65136,
end: 65279
}, {

begin: 65280,
end: 65519
}, {

begin: 65520,
end: 65535
}, {

begin: 3840,
end: 4095
}, {

begin: 1792,
end: 1871
}, {

begin: 1920,
end: 1983
}, {

begin: 3456,
end: 3583
}, {

begin: 4096,
end: 4255
}, {

begin: 4608,
end: 4991
}, {

begin: 5024,
end: 5119
}, {

begin: 5120,
end: 5759
}, {

begin: 5760,
end: 5791
}, {

begin: 5792,
end: 5887
}, {

begin: 6016,
end: 6143
}, {

begin: 6144,
end: 6319
}, {

begin: 10240,
end: 10495
}, {

begin: 40960,
end: 42127
}, {

begin: 5888,
end: 5919
}, {

begin: 66304,
end: 66351
}, {

begin: 66352,
end: 66383
}, {

begin: 66560,
end: 66639
}, {

begin: 118784,
end: 119039
}, {

begin: 119808,
end: 120831
}, {

begin: 1044480,
end: 1048573
}, {

begin: 65024,
end: 65039
}, {

begin: 917504,
end: 917631
}, {

begin: 6400,
end: 6479
}, {

begin: 6480,
end: 6527
}, {

begin: 6528,
end: 6623
}, {

begin: 6656,
end: 6687
}, {

begin: 11264,
end: 11359
}, {

begin: 11568,
end: 11647
}, {

begin: 19904,
end: 19967
}, {

begin: 43008,
end: 43055
}, {

begin: 65536,
end: 65663
}, {

begin: 65856,
end: 65935
}, {

begin: 66432,
end: 66463
}, {

begin: 66464,
end: 66527
}, {

begin: 66640,
end: 66687
}, {

begin: 66688,
end: 66735
}, {

begin: 67584,
end: 67647
}, {

begin: 68096,
end: 68191
}, {

begin: 119552,
end: 119647
}, {

begin: 73728,
end: 74751
}, {

begin: 119648,
end: 119679
}, {

begin: 7040,
end: 7103
}, {

begin: 7168,
end: 7247
}, {

begin: 7248,
end: 7295
}, {

begin: 43136,
end: 43231
}, {

begin: 43264,
end: 43311
}, {

begin: 43312,
end: 43359
}, {

begin: 43520,
end: 43615
}, {

begin: 65936,
end: 65999
}, {

begin: 66e3,
end: 66047
}, {

begin: 66208,
end: 66271
}, {

begin: 127024,
end: 127135
}];
var mergePath = {

    parse: function(e, t) {

        var n = {
        },
    math = new castIMaterialElement.Parser(e, t);
    n.version = math.parseUShort(), n.xAvgCharWidth = math.parseShort(), n.usWeightClass = math.parseUShort(), n.usWidthClass = math.parseUShort(), n.fsType = math.parseUShort(), n.ySubscriptXSize = math.parseShort(), n.ySubscriptYSize = math.parseShort(), n.ySubscriptXOffset = math.parseShort(), n.ySubscriptYOffset = math.parseShort(), n.ySuperscriptXSize = math.parseShort(), n.ySuperscriptYSize = math.parseShort(), n.ySuperscriptXOffset = math.parseShort(), n.ySuperscriptYOffset = math.parseShort(), n.yStrikeoutSize = math.parseShort(), n.yStrikeoutPosition = math.parseShort(), n.sFamilyClass = math.parseShort(), n.panose = [];
    for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < 10; dIY_FACE_COLOR++) n.panose[dIY_FACE_COLOR] = math.parseByte();
    return n.ulUnicodeRange1 = math.parseULong(), n.ulUnicodeRange2 = math.parseULong(), n.ulUnicodeRange3 = math.parseULong(), n.ulUnicodeRange4 = math.parseULong(), n.achVendID = String.fromCharCode(math.parseByte(), math.parseByte(), math.parseByte(), math.parseByte()), n.fsSelection = math.parseUShort(), n.usFirstCharIndex = math.parseUShort(), n.usLastCharIndex = math.parseUShort(), n.sTypoAscender = math.parseShort(), n.sTypoDescender = math.parseShort(), n.sTypoLineGap = math.parseShort(), n.usWinAscent = math.parseUShort(), n.usWinDescent = math.parseUShort(), n.version  >=  1  &&  (n.ulCodePageRange1 = math.parseULong(), n.ulCodePageRange2 = math.parseULong()), n.version  >=  2  &&  (n.sxHeight = math.parseShort(), n.sCapHeight = math.parseShort(), n.usDefaultChar = math.parseUShort(), n.usBreakChar = math.parseUShort(), n.usMaxContent = math.parseUShort()), n
},
make: function(e) {

    return new categoryMoveXGizmoGripElement.Table("OS/2", [{

            name: "version",
            type: "USHORT",
            value: 3
        }, {

        name: "xAvgCharWidth",
        type: "SHORT",
        value: 0
    }, {

    name: "usWeightClass",
    type: "USHORT",
    value: 0
}, {

name: "usWidthClass",
type: "USHORT",
value: 0
}, {

name: "fsType",
type: "USHORT",
value: 0
}, {

name: "ySubscriptXSize",
type: "SHORT",
value: 650
}, {

name: "ySubscriptYSize",
type: "SHORT",
value: 699
}, {

name: "ySubscriptXOffset",
type: "SHORT",
value: 0
}, {

name: "ySubscriptYOffset",
type: "SHORT",
value: 140
}, {

name: "ySuperscriptXSize",
type: "SHORT",
value: 650
}, {

name: "ySuperscriptYSize",
type: "SHORT",
value: 699
}, {

name: "ySuperscriptXOffset",
type: "SHORT",
value: 0
}, {

name: "ySuperscriptYOffset",
type: "SHORT",
value: 479
}, {

name: "yStrikeoutSize",
type: "SHORT",
value: 49
}, {

name: "yStrikeoutPosition",
type: "SHORT",
value: 258
}, {

name: "sFamilyClass",
type: "SHORT",
value: 0
}, {

name: "bFamilyType",
type: "BYTE",
value: 0
}, {

name: "bSerifStyle",
type: "BYTE",
value: 0
}, {

name: "bWeight",
type: "BYTE",
value: 0
}, {

name: "bProportion",
type: "BYTE",
value: 0
}, {

name: "bContrast",
type: "BYTE",
value: 0
}, {

name: "bStrokeVariation",
type: "BYTE",
value: 0
}, {

name: "bArmStyle",
type: "BYTE",
value: 0
}, {

name: "bLetterform",
type: "BYTE",
value: 0
}, {

name: "bMidline",
type: "BYTE",
value: 0
}, {

name: "bXHeight",
type: "BYTE",
value: 0
}, {

name: "ulUnicodeRange1",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange2",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange3",
type: "ULONG",
value: 0
}, {

name: "ulUnicodeRange4",
type: "ULONG",
value: 0
}, {

name: "achVendID",
type: "CHARARRAY",
value: "XXXX"
}, {

name: "fsSelection",
type: "USHORT",
value: 0
}, {

name: "usFirstCharIndex",
type: "USHORT",
value: 0
}, {

name: "usLastCharIndex",
type: "USHORT",
value: 0
}, {

name: "sTypoAscender",
type: "SHORT",
value: 0
}, {

name: "sTypoDescender",
type: "SHORT",
value: 0
}, {

name: "sTypoLineGap",
type: "SHORT",
value: 0
}, {

name: "usWinAscent",
type: "USHORT",
value: 0
}, {

name: "usWinDescent",
type: "USHORT",
value: 0
}, {

name: "ulCodePageRange1",
type: "ULONG",
value: 0
}, {

name: "ulCodePageRange2",
type: "ULONG",
value: 0
}, {

name: "sxHeight",
type: "SHORT",
value: 0
}, {

name: "sCapHeight",
type: "SHORT",
value: 0
}, {

name: "usDefaultChar",
type: "USHORT",
value: 0
}, {

name: "usBreakChar",
type: "USHORT",
value: 0
}, {

name: "usMaxContext",
type: "USHORT",
value: 0
}], e)
},
unicodeRanges: moldingElementBase,
getUnicodeRange: function(e) {

    for (var t = 0; t < moldingElementBase.length; t  +=  1) {

        var n = moldingElementBase[t];
        if (e  >=  n.begin  &&  e < n.end) return t
    }
return -1
}
};
var removeCurveBurr = {

    parse: function(e, t) {

        var n = {
        },
    math = new castIMaterialElement.Parser(e, t);
    switch (n.version = math.parseVersion(), n.italicAngle = math.parseFixed(), n.underlinePosition = math.parseShort(), n.underlineThickness = math.parseShort(), n.isFixedPitch = math.parseULong(), n.minMemType42 = math.parseULong(), n.maxMemType42 = math.parseULong(), n.minMemType1 = math.parseULong(), n.maxMemType1 = math.parseULong(), n.version) {

        case 1:
        n.names = ge.slice();
        break;
        case 2:
        n.numberOfGlyphs = math.parseUShort(), n.glyphNameIndex = new Array(n.numberOfGlyphs);
        for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < n.numberOfGlyphs; dIY_FACE_COLOR++) n.glyphNameIndex[dIY_FACE_COLOR] = math.parseUShort();
        n.names = [];
        for (var a = 0; a < n.numberOfGlyphs; a++)
        if (n.glyphNameIndex[a]  >=  ge.length) {

            var i = math.parseChar();
            n.names.push(math.parseString(i))
        }
    break;
    case 2.5:
    n.numberOfGlyphs = math.parseUShort(), n.offset = new Array(n.numberOfGlyphs);
    for (var s = 0; s < n.numberOfGlyphs; s++) n.offset[s] = math.parseChar()
}
return n
},
make: function() {

    return new categoryMoveXGizmoGripElement.Table("post", [{

            name: "version",
            type: "FIXED",
            value: 196608
        }, {

        name: "italicAngle",
        type: "FIXED",
        value: 0
    }, {

    name: "underlinePosition",
    type: "FWORD",
    value: 0
}, {

name: "underlineThickness",
type: "FWORD",
value: 0
}, {

name: "isFixedPitch",
type: "ULONG",
value: 0
}, {

name: "minMemType42",
type: "ULONG",
value: 0
}, {

name: "maxMemType42",
type: "ULONG",
value: 0
}, {

name: "minMemType1",
type: "ULONG",
value: 0
}, {

name: "maxMemType1",
type: "ULONG",
value: 0
}])
}
},
lightSlotPreviewStyle = new Array(9);
lightSlotPreviewStyle[1] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    return 1   == =  t ? {

        substFormat: 1,
        coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
        deltaGlyphId: this.parseUShort()
    } : 2   == =  t ? {

    substFormat: 2,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    substitute: this.parseOffset16List()
} : void categoryFaceElement.assert(!1, "0x" + e.toString(16) + ": lookup type 1 format must be 1 or 2.")
}, lightSlotPreviewStyle[2] = function() {

var e = this.parseUShort();
return categoryFaceElement.argument(1   == =  e, "GSUB Multiple Substitution Subtable identifier-format must be 1"), {

    substFormat: e,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    sequences: this.parseListOfLists()
}
}, lightSlotPreviewStyle[3] = function() {

var e = this.parseUShort();
return categoryFaceElement.argument(1   == =  e, "GSUB Alternate Substitution Subtable identifier-format must be 1"), {

    substFormat: e,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    alternateSets: this.parseListOfLists()
}
}, lightSlotPreviewStyle[4] = function() {

var e = this.parseUShort();
return categoryFaceElement.argument(1   == =  e, "GSUB ligature table identifier-format must be 1"), {

    substFormat: e,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    ligatureSets: this.parseListOfLists((function() {

        return {

            ligGlyph: this.parseUShort(),
            components: this.parseUShortList(this.parseUShort() - 1)
        }
}))
}
};
var moldingPreviewStyle = {

    sequenceIndex: dIY_INSTANCE_TYPE.uShort,
    lookupListIndex: dIY_INSTANCE_TYPE.uShort
};
lightSlotPreviewStyle[5] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    if (1   == =  t) return {

        substFormat: t,
        coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
        ruleSets: this.parseListOfLists((function() {

            var e = this.parseUShort(),
            t = this.parseUShort();
            return {

                input: this.parseUShortList(e - 1),
                lookupRecords: this.parseRecordList(t, moldingPreviewStyle)
            }
    }))
};
if (2   == =  t) return {

    substFormat: t,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    classDef: this.parsePointer(dIY_INSTANCE_TYPE.classDef),
    classSets: this.parseListOfLists((function() {

        var e = this.parseUShort(),
        t = this.parseUShort();
        return {

            classes: this.parseUShortList(e - 1),
            lookupRecords: this.parseRecordList(t, moldingPreviewStyle)
        }
}))
};
if (3   == =  t) {

    var n = this.parseUShort(),
    math = this.parseUShort();
    return {

        substFormat: t,
        coverages: this.parseList(n, dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
        lookupRecords: this.parseRecordList(math, moldingPreviewStyle)
    }
}
categoryFaceElement.assert(!1, "0x" + e.toString(16) + ": lookup type 5 format must be 1, 2 or 3.")
}, lightSlotPreviewStyle[6] = function() {

var e = this.offset + this.relativeOffset,
t = this.parseUShort();
return 1   == =  t ? {

    substFormat: 1,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    chainRuleSets: this.parseListOfLists((function() {

        return {

            backtrack: this.parseUShortList(),
            input: this.parseUShortList(this.parseShort() - 1),
            lookahead: this.parseUShortList(),
            lookupRecords: this.parseRecordList(moldingPreviewStyle)
        }
}))
} : 2   == =  t ? {

substFormat: 2,
coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
backtrackClassDef: this.parsePointer(dIY_INSTANCE_TYPE.classDef),
inputClassDef: this.parsePointer(dIY_INSTANCE_TYPE.classDef),
lookaheadClassDef: this.parsePointer(dIY_INSTANCE_TYPE.classDef),
chainClassSet: this.parseListOfLists((function() {

    return {

        backtrack: this.parseUShortList(),
        input: this.parseUShortList(this.parseShort() - 1),
        lookahead: this.parseUShortList(),
        lookupRecords: this.parseRecordList(moldingPreviewStyle)
    }
}))
} : 3   == =  t ? {

substFormat: 3,
backtrackCoverage: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
inputCoverage: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
lookaheadCoverage: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
lookupRecords: this.parseRecordList(moldingPreviewStyle)
} : void categoryFaceElement.assert(!1, "0x" + e.toString(16) + ": lookup type 6 format must be 1, 2 or 3.")
}, lightSlotPreviewStyle[7] = function() {

var e = this.parseUShort();
categoryFaceElement.argument(1   == =  e, "GSUB Extension Substitution subtable identifier-format must be 1");
var t = this.parseUShort(),
n = new dIY_INSTANCE_TYPE(this.data, this.offset + this.parseULong());
return {

    substFormat: 1,
    lookupType: t,
    extension: lightSlotPreviewStyle[t].call(n)
}
}, lightSlotPreviewStyle[8] = function() {

var e = this.parseUShort();
return categoryFaceElement.argument(1   == =  e, "GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1"), {

    substFormat: e,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    backtrackCoverage: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
    lookaheadCoverage: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage)),
    substitutes: this.parseUShortList()
}
};
var lightBandPreviewStyle = new Array(9);
lightBandPreviewStyle[1] = function(e) {

    return 1   == =  e.substFormat ? new categoryMoveXGizmoGripElement.Table("substitutionTable", [{

            name: "substFormat",
            type: "USHORT",
            value: 1
        }, {

        name: "coverage",
        type: "TABLE",
        value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
    }, {

    name: "deltaGlyphID",
    type: "USHORT",
    value: e.deltaGlyphId
}]) : new categoryMoveXGizmoGripElement.Table("substitutionTable", [{

name: "substFormat",
type: "USHORT",
value: 2
}, {

name: "coverage",
type: "TABLE",
value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
}].concat(categoryMoveXGizmoGripElement.ushortList("substitute", e.substitute)))
}, lightBandPreviewStyle[2] = function(e) {

return categoryFaceElement.assert(1   == =  e.substFormat, "Lookup type 2 substFormat must be 1."), new categoryMoveXGizmoGripElement.Table("substitutionTable", [{

        name: "substFormat",
        type: "USHORT",
        value: 1
    }, {

    name: "coverage",
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
}].concat(categoryMoveXGizmoGripElement.tableList("seqSet", e.sequences, (function(e) {

return new categoryMoveXGizmoGripElement.Table("sequenceSetTable", categoryMoveXGizmoGripElement.ushortList("sequence", e))
}))))
}, lightBandPreviewStyle[3] = function(e) {

return categoryFaceElement.assert(1   == =  e.substFormat, "Lookup type 3 substFormat must be 1."), new categoryMoveXGizmoGripElement.Table("substitutionTable", [{

        name: "substFormat",
        type: "USHORT",
        value: 1
    }, {

    name: "coverage",
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
}].concat(categoryMoveXGizmoGripElement.tableList("altSet", e.alternateSets, (function(e) {

return new categoryMoveXGizmoGripElement.Table("alternateSetTable", categoryMoveXGizmoGripElement.ushortList("alternate", e))
}))))
}, lightBandPreviewStyle[4] = function(e) {

return categoryFaceElement.assert(1   == =  e.substFormat, "Lookup type 4 substFormat must be 1."), new categoryMoveXGizmoGripElement.Table("substitutionTable", [{

        name: "substFormat",
        type: "USHORT",
        value: 1
    }, {

    name: "coverage",
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
}].concat(categoryMoveXGizmoGripElement.tableList("ligSet", e.ligatureSets, (function(e) {

return new categoryMoveXGizmoGripElement.Table("ligatureSetTable", categoryMoveXGizmoGripElement.tableList("ligature", e, (function(e) {

    return new categoryMoveXGizmoGripElement.Table("ligatureTable", [{

            name: "ligGlyph",
            type: "USHORT",
            value: e.ligGlyph
        }].concat(categoryMoveXGizmoGripElement.ushortList("component", e.components, e.components.length + 1)))
})))
}))))
}, lightBandPreviewStyle[6] = function(e) {

if (1   == =  e.substFormat) {

    var t = new categoryMoveXGizmoGripElement.Table("chainContextTable", [{

            name: "substFormat",
            type: "USHORT",
            value: e.substFormat
        }, {

        name: "coverage",
        type: "TABLE",
        value: new categoryMoveXGizmoGripElement.Coverage(e.coverage)
    }].concat(categoryMoveXGizmoGripElement.tableList("chainRuleSet", e.chainRuleSets, (function(e) {

return new categoryMoveXGizmoGripElement.Table("chainRuleSetTable", categoryMoveXGizmoGripElement.tableList("chainRule", e, (function(e) {

    var t = categoryMoveXGizmoGripElement.ushortList("backtrackGlyph", e.backtrack, e.backtrack.length).concat(categoryMoveXGizmoGripElement.ushortList("inputGlyph", e.input, e.input.length + 1)).concat(categoryMoveXGizmoGripElement.ushortList("lookaheadGlyph", e.lookahead, e.lookahead.length)).concat(categoryMoveXGizmoGripElement.ushortList("substitution", [], e.lookupRecords.length));
    return e.lookupRecords.forEach((function(e, n) {

        t = t.concat({

            name: "sequenceIndex" + n,
            type: "USHORT",
            value: e.sequenceIndex
        }).concat({

        name: "lookupListIndex" + n,
        type: "USHORT",
        value: e.lookupListIndex
    })
})), new categoryMoveXGizmoGripElement.Table("chainRuleTable", t)
})))
}))));
return t
}
if (2   == =  e.substFormat) categoryFaceElement.assert(!1, "lookup type 6 format 2 is not yet supported.");
else if (3   == =  e.substFormat) {

    var n = [{

            name: "substFormat",
            type: "USHORT",
            value: e.substFormat
        }];
return n.push({

    name: "backtrackGlyphCount",
    type: "USHORT",
    value: e.backtrackCoverage.length
}), e.backtrackCoverage.forEach((function(e, t) {

n.push({

    name: "backtrackCoverage" + t,
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e)
})
})), n.push({

name: "inputGlyphCount",
type: "USHORT",
value: e.inputCoverage.length
}), e.inputCoverage.forEach((function(e, t) {

n.push({

    name: "inputCoverage" + t,
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e)
})
})), n.push({

name: "lookaheadGlyphCount",
type: "USHORT",
value: e.lookaheadCoverage.length
}), e.lookaheadCoverage.forEach((function(e, t) {

n.push({

    name: "lookaheadCoverage" + t,
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.Coverage(e)
})
})), n.push({

name: "substitutionCount",
type: "USHORT",
value: e.lookupRecords.length
}), e.lookupRecords.forEach((function(e, t) {

n = n.concat({

    name: "sequenceIndex" + t,
    type: "USHORT",
    value: e.sequenceIndex
}).concat({

name: "lookupListIndex" + t,
type: "USHORT",
value: e.lookupListIndex
})
})), new categoryMoveXGizmoGripElement.Table("chainContextTable", n)
}
categoryFaceElement.assert(!1, "lookup type 6 format must be 1, 2 or 3.")
};
var gt = {

    parse: function(e, t) {

        var n = new dIY_INSTANCE_TYPE(e, t = t  ||  0),
        math = n.parseVersion(1);
        return categoryFaceElement.argument(1   == =  math  ||  1.1   == =  math, "Unsupported GSUB table version."), 1   == =  math ? {

            version: math,
            scripts: n.parseScriptList(),
            features: n.parseFeatureList(),
            lookups: n.parseLookupList(lightSlotPreviewStyle)
        } : {

        version: math,
        scripts: n.parseScriptList(),
        features: n.parseFeatureList(),
        lookups: n.parseLookupList(lightSlotPreviewStyle),
        variations: n.parseFeatureVariationsList()
    }
},
make: function(e) {

    return new categoryMoveXGizmoGripElement.Table("GSUB", [{

            name: "version",
            type: "ULONG",
            value: 65536
        }, {

        name: "scripts",
        type: "TABLE",
        value: new categoryMoveXGizmoGripElement.ScriptList(e.scripts)
    }, {

    name: "features",
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.FeatureList(e.features)
}, {

name: "lookups",
type: "TABLE",
value: new categoryMoveXGizmoGripElement.LookupList(e.lookups, lightBandPreviewStyle)
}])
}
};
var createLightSlotPreviewGNode = {

    parse: function(e, t) {

        var n = new castIMaterialElement.Parser(e, t),
        math = n.parseULong();
        categoryFaceElement.argument(1   == =  math, "Unsupported META table version."), n.parseULong(), n.parseULong();
        for (var dIY_FACE_COLOR = n.parseULong(), a = {
        }, i = 0; i < dIY_FACE_COLOR; i++) {

        var s = n.parseTag(),
        categoryComponentNode = n.parseULong(),
        l = n.parseULong(),
        d = categoryContinuousFaceElement.UTF8(e, t + categoryComponentNode, l);
        a[s] = d
    }
return a
},
make: function(e) {

    var t = Object.keys(e).length,
    n = "",
    math = 16 + 12 * t,
    dIY_FACE_COLOR = new categoryMoveXGizmoGripElement.Table("meta", [{

            name: "version",
            type: "ULONG",
            value: 1
        }, {

        name: "flags",
        type: "ULONG",
        value: 0
    }, {

    name: "offset",
    type: "ULONG",
    value: math
}, {

name: "numTags",
type: "ULONG",
value: t
}]);
for (var a in e) {

    var i = n.length;
    n  +=  e[a], dIY_FACE_COLOR.fields.push({

        name: "tag " + a,
        type: "TAG",
        value: a
    }), dIY_FACE_COLOR.fields.push({

    name: "offset " + a,
    type: "ULONG",
    value: math + i
}), dIY_FACE_COLOR.fields.push({

name: "length " + a,
type: "ULONG",
value: e[a].length
})
}
return dIY_FACE_COLOR.fields.push({

    name: "stringPool",
    type: "CHARARRAY",
    value: n
}), dIY_FACE_COLOR
}
};

function createLightBandPreviewGNode(e) {

    return Math.log(e) / Math.log(2) | 0
}

function createMoldingPreviewGNode(e) {

    for (; e.length % 4  !=  0;) e.push(0);
    for (var t = 0, n = 0; n < e.length; n  +=  4) t  +=  (e[n] << 24) + (e[n + 1] << 16) + (e[n + 2] << 8) + e[n + 3];
    return t %= Math.pow(2, 32)
}

function bt(e, t, n, math) {

    return new categoryMoveXGizmoGripElement.Record("Table Record", [{

            name: "tag",
            type: "TAG",
            value: void 0  ! ==   e ? e : ""
        }, {

        name: "checkSum",
        type: "ULONG",
        value: void 0  ! ==   t ? t : 0
    }, {

    name: "offset",
    type: "ULONG",
    value: void 0  ! ==   n ? n : 0
}, {

name: "length",
type: "ULONG",
value: void 0  ! ==   math ? math : 0
}])
}

function vt(e) {

    var t = new categoryMoveXGizmoGripElement.Table("sfnt", [{

            name: "version",
            type: "TAG",
            value: "OTTO"
        }, {

        name: "numTables",
        type: "USHORT",
        value: 0
    }, {

    name: "searchRange",
    type: "USHORT",
    value: 0
}, {

name: "entrySelector",
type: "USHORT",
value: 0
}, {

name: "rangeShift",
type: "USHORT",
value: 0
}]);
t.tables = e, t.numTables = e.length;
var n = Math.pow(2, createLightBandPreviewGNode(t.numTables));
t.searchRange = 16 * n, t.entrySelector = createLightBandPreviewGNode(n), t.rangeShift = 16 * t.numTables - t.searchRange;
for (var math = [], dIY_FACE_COLOR = [], a = t.sizeOf() + bt().sizeOf() * t.numTables; a % 4  !=  0;) a  +=  1, dIY_FACE_COLOR.push({

    name: "padding",
    type: "BYTE",
    value: 0
});
for (var i = 0; i < e.length; i  +=  1) {

    var s = e[i];
    categoryFaceElement.argument(4   == =  s.tableName.length, "Table name" + s.tableName + " is invalid.");
    var categoryComponentNode = s.sizeOf(),
    l = bt(s.tableName, createMoldingPreviewGNode(s.encode()), a, categoryComponentNode);
    for (math.push({

        name: l.tag + " Table Record",
        type: "RECORD",
        value: l
    }), dIY_FACE_COLOR.push({

    name: s.tableName + " table",
    type: "RECORD",
    value: s
}), a  +=  categoryComponentNode, categoryFaceElement.argument(!isNaN(a), "Something went wrong calculating the offset."); a % 4  !=  0;) a  +=  1, dIY_FACE_COLOR.push({

name: "padding",
type: "BYTE",
value: 0
})
}
return math.sort((function(e, t) {

    return e.value.tag > t.value.tag ? 1 : -1
})), t.fields = t.fields.concat(math), t.fields = t.fields.concat(dIY_FACE_COLOR), t
}

function lightSlotElement(e, t, n) {

    for (var math = 0; math < t.length; math  +=  1) {

        var dIY_FACE_COLOR = e.charToGlyphIndex(t[math]);
        if (dIY_FACE_COLOR > 0) return e.glyphs.get(dIY_FACE_COLOR).getMetrics()
    }
return n
}

function dBMoldingElement(e) {

    for (var t = 0, n = 0; n < e.length; n  +=  1) t  +=  e[n];
    return t / e.length
}
var moldingElement = {

    make: vt,
    fontToTable: function(e) {

        for (var t, n = [], math = [], dIY_FACE_COLOR = [], a = [], i = [], s = [], categoryComponentNode = [], l = 0, d = 0, u = 0, h = 0, f = 0, g = 0; g < e.glyphs.length; g  +=  1) {

            var p = e.glyphs.get(g),
            y = 0 | p.unicode;
            if (isNaN(p.advanceWidth)) throw new Error("Glyph " + p.name + " (" + g + "): advanceWidth is not a number.");
            (t > y  ||  void 0   == =  t)  &&  y > 0  &&  (t = y), l < y  &&  (l = y);
            var m = mergePath.getUnicodeRange(y);
            if (m < 32) d |= 1 << m;
            else if (m < 64) u |= 1 << m - 32;
            else if (m < 96) h |= 1 << m - 64;
            else {

                if (!(m < 123)) throw new Error("Unicode ranges bits > 123 are reserved for internal usage");
                f |= 1 << m - 96
            }
        if (".notdef"  ! ==   p.name) {

            var b = p.getMetrics();
            n.push(b.xMin), math.push(b.yMin), dIY_FACE_COLOR.push(b.xMax), a.push(b.yMax), s.push(b.leftSideBearing), categoryComponentNode.push(b.rightSideBearing), i.push(p.advanceWidth)
        }
}
var v = {

    xMin: Math.min.apply(null, n),
    yMin: Math.min.apply(null, math),
    xMax: Math.max.apply(null, dIY_FACE_COLOR),
    yMax: Math.max.apply(null, a),
    advanceWidthMax: Math.max.apply(null, i),
    advanceWidthAvg: dBMoldingElement(i),
    minLeftSideBearing: Math.min.apply(null, s),
    maxLeftSideBearing: Math.max.apply(null, s),
    minRightSideBearing: Math.min.apply(null, categoryComponentNode)
};
v.ascender = e.ascender, v.descender = e.descender;
var T = je.make({

    flags: 3,
    unitsPerEm: e.unitsPerEm,
    xMin: v.xMin,
    yMin: v.yMin,
    xMax: v.xMax,
    yMax: v.yMax,
    lowestRecPPEM: 3,
    createdTimestamp: e.createdTimestamp
}),
_ = roomNavigatorVisible.make({

    ascender: v.ascender,
    descender: v.descender,
    advanceWidthMax: v.advanceWidthMax,
    minLeftSideBearing: v.minLeftSideBearing,
    minRightSideBearing: v.minRightSideBearing,
    xMaxExtent: v.maxLeftSideBearing + (v.xMax - v.xMin),
    numberOfHMetrics: e.glyphs.length
}),
C = projectionStateVisible.make(e.glyphs.length),
E = mergePath.make(Object.assign({

    xAvgCharWidth: Math.round(v.advanceWidthAvg),
    usFirstCharIndex: t,
    usLastCharIndex: l,
    ulUnicodeRange1: d,
    ulUnicodeRange2: u,
    ulUnicodeRange3: h,
    ulUnicodeRange4: f,
    sTypoAscender: v.ascender,
    sTypoDescender: v.descender,
    sTypoLineGap: 0,
    usWinAscent: v.yMax,
    usWinDescent: Math.abs(v.yMin),
    ulCodePageRange1: 1,
    sxHeight: lightSlotElement(e, "xyvw", {

        yMax: Math.round(v.ascender / 2)
    }).yMax,
sCapHeight: lightSlotElement(e, "HIKLEFJMNTZBDPRAGOQSUVWXY", v).yMax,
usDefaultChar: e.hasChar(" ") ? 32 : 0,
usBreakChar: e.hasChar(" ") ? 32 : 0
}, e.tables.os2)),
x = contentsVisible.make(e.glyphs),
S = de.make(e.glyphs),
I = e.getEnglishName("fontFamily"),
P = e.getEnglishName("fontSubfamily"),
boundingBox = I + " " + P,
path = e.getEnglishName("postScriptName");
path  ||  (path = I.replace(/\s/g, "") + "-" + P);
var categoryGroupElement = {
};
for (var categoryShellElement in e.names) categoryGroupElement[categoryShellElement] = e.names[categoryShellElement];
categoryGroupElement.uniqueID  ||  (categoryGroupElement.uniqueID = {

    parametricShape: e.getEnglishName("manufacturer") + ":" + boundingBox
}), categoryGroupElement.postScriptName  ||  (categoryGroupElement.postScriptName = {

parametricShape: path
}), categoryGroupElement.preferredFamily  ||  (categoryGroupElement.preferredFamily = e.names.fontFamily), categoryGroupElement.preferredSubfamily  ||  (categoryGroupElement.preferredSubfamily = e.names.fontSubfamily);
var categoryFaceElement = [],
categoryEdgeElement = dBLightSlotElement.make(categoryGroupElement, categoryFaceElement),
categoryContinuousFaceElement = categoryFaceElement.length > 0 ? guidelinesVisible.make(categoryFaceElement) : void 0,
categoryContinuousEdgeElement = removeCurveBurr.make(),
categoryDiyInstance = diyPaveFaceDecorator.make(e.glyphs, {

    version: e.getEnglishName("version"),
    fullName: boundingBox,
    familyName: I,
    weightName: P,
    postScriptName: path,
    unitsPerEm: e.unitsPerEm,
    fontBBox: [0, v.yMin, v.ascender, v.advanceWidthMax]
}),
categoryDiyComponent = e.metas  &&  Object.keys(e.metas).length > 0 ? createLightSlotPreviewGNode.make(e.metas) : void 0,
categoryDiyComponentNode = [T, _, C, E, categoryEdgeElement, S, categoryContinuousEdgeElement, categoryDiyInstance, x];
categoryContinuousFaceElement  &&  categoryDiyComponentNode.push(categoryContinuousFaceElement), e.tables.gsub  &&  categoryDiyComponentNode.push(gt.make(e.tables.gsub)), categoryDiyComponent  &&  categoryDiyComponentNode.push(categoryDiyComponent);
for (var categoryGuidelineElement = vt(categoryDiyComponentNode), categoryTextElement = createMoldingPreviewGNode(categoryGuidelineElement.encode()), categoryRoomElement = categoryGuidelineElement.fields, categoryMoldingElement = !1, categoryLightSlotElement = 0; categoryLightSlotElement < categoryRoomElement.length; categoryLightSlotElement  +=  1)
if ("head table"   == =  categoryRoomElement[categoryLightSlotElement].name) {

    categoryRoomElement[categoryLightSlotElement].value.checkSumAdjustment = 2981146554 - categoryTextElement, categoryMoldingElement = !0;
    break
}
if (!categoryMoldingElement) throw new Error("Could not find head table with checkSum to adjust.");
return categoryGuidelineElement
},
computeCheckSum: createMoldingPreviewGNode
};

function paveInfoUtil(e, t) {

    for (var n = 0, math = e.length - 1; n  <=  math;) {

        var dIY_FACE_COLOR = n + math >>> 1,
        a = e[dIY_FACE_COLOR].tag;
        if (a   == =  t) return dIY_FACE_COLOR;
        a < t ? n = dIY_FACE_COLOR + 1 : math = dIY_FACE_COLOR - 1
    }
return -n - 1
}

function numberArrayToTypedArray(e, t) {

    for (var n = 0, math = e.length - 1; n  <=  math;) {

        var dIY_FACE_COLOR = n + math >>> 1,
        a = e[dIY_FACE_COLOR];
        if (a   == =  t) return dIY_FACE_COLOR;
        a < t ? n = dIY_FACE_COLOR + 1 : math = dIY_FACE_COLOR - 1
    }
return -n - 1
}

function St(e, t) {

    for (var n, math = 0, dIY_FACE_COLOR = e.length - 1; math  <=  dIY_FACE_COLOR;) {

        var a = math + dIY_FACE_COLOR >>> 1,
        i = (n = e[a]).start;
        if (i   == =  t) return n;
        i < t ? math = a + 1 : dIY_FACE_COLOR = a - 1
    }
if (math > 0) return t > (n = e[math - 1]).end ? 0 : n
}

function getRectangleProps(e, t) {

    this.font = e, this.tableName = t
}

function dumpDIYDoc(e) {

    getRectangleProps.call(this, e, "gpos")
}

function getContinousFaceGNode(e) {

    getRectangleProps.call(this, e, "gsub")
}

function continuousFaceElement(e, t) {

    var n = e.length;
    if (n  ! ==   t.length) return !1;
    for (var math = 0; math < n; math++)
    if (e[math]  ! ==   t[math]) return !1;
    return !0
}

function dBDiyMaterilFaceDecorator(e, t, n) {

    for (var math = e.subtables, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math.length; dIY_FACE_COLOR++) {

        var a = math[dIY_FACE_COLOR];
        if (a.substFormat   == =  t) return a
    }
if (n) return math.push(n), n
}

function diyMaterilFaceDecorator(e) {

    for (var t = new ArrayBuffer(e.length), n = new Uint8Array(t), math = 0; math < e.length; ++math) n[math] = e[math];
    return t
}

function diyFaceDecoratorMgr(t) {

    for (var n = new e(t.byteLength), math = new Uint8Array(t), dIY_FACE_COLOR = 0; dIY_FACE_COLOR < n.length; ++dIY_FACE_COLOR) n[dIY_FACE_COLOR] = math[dIY_FACE_COLOR];
    return n
}

function dBLightBandElement(e, t) {

    if (!e) throw t
}

function lightBandElement(e, t, n, math, dIY_FACE_COLOR) {

    var a;
    return (t & math) > 0 ? (a = e.parseByte(), 0  ==  (t & dIY_FACE_COLOR)  &&  (a = -a), a = n + a) : a = (t & dIY_FACE_COLOR) > 0 ? n : n + e.parseShort(), a
}

function pARAMETRIC_SHAPE_TYPE(e, t, n) {

    var math, dIY_FACE_COLOR, a = new castIMaterialElement.Parser(t, n);
    if (e.numberOfContours = a.parseShort(), e._xMin = a.parseShort(), e._yMin = a.parseShort(), e._xMax = a.parseShort(), e._yMax = a.parseShort(), e.numberOfContours > 0) {

        for (var i = e.endPointIndices = [], s = 0; s < e.numberOfContours; s  +=  1) i.push(a.parseUShort());
        e.instructionLength = a.parseUShort(), e.instructions = [];
        for (var categoryComponentNode = 0; categoryComponentNode < e.instructionLength; categoryComponentNode  +=  1) e.instructions.push(a.parseByte());
        var l = i[i.length - 1] + 1;
        math = [];
        for (var d = 0; d < l; d  +=  1)
        if (dIY_FACE_COLOR = a.parseByte(), math.push(dIY_FACE_COLOR), (8 & dIY_FACE_COLOR) > 0)
        for (var u = a.parseByte(), h = 0; h < u; h  +=  1) math.push(dIY_FACE_COLOR), d  +=  1;
        if (categoryFaceElement.argument(math.length   == =  l, "Bad flags."), i.length > 0) {

            var f, g = [];
            if (l > 0) {

                for (var p = 0; p < l; p  +=  1) dIY_FACE_COLOR = math[p], (f = {
                }).onCurve = !!(1 & dIY_FACE_COLOR), f.lastPointOfContour = i.indexOf(p)  >=  0, g.push(f);
            for (var y = 0, m = 0; m < l; m  +=  1) dIY_FACE_COLOR = math[m], (f = g[m]).x = lightBandElement(a, dIY_FACE_COLOR, y, 2, 16), y = f.x;
            for (var b = 0, v = 0; v < l; v  +=  1) dIY_FACE_COLOR = math[v], (f = g[v]).y = lightBandElement(a, dIY_FACE_COLOR, b, 4, 32), b = f.y
        }
    e.points = g
} else e.points = []
} else if (0   == =  e.numberOfContours) e.points = [];
else {

    e.isComposite = !0, e.points = [], e.components = [];
    for (var T = !0; T;) {

        math = a.parseUShort();
        var _ = {

            glyphIndex: a.parseUShort(),
            xScale: 1,
            scale01: 0,
            scale10: 0,
            yScale: 1,
            dx: 0,
            dy: 0
        };
    (1 & math) > 0 ? (2 & math) > 0 ? (_.dx = a.parseShort(), _.dy = a.parseShort()) : _.matchedPoints = [a.parseUShort(), a.parseUShort()] : (2 & math) > 0 ? (_.dx = a.parseChar(), _.dy = a.parseChar()) : _.matchedPoints = [a.parseByte(), a.parseByte()], (8 & math) > 0 ? _.xScale = _.yScale = a.parseF2Dot14() : (64 & math) > 0 ? (_.xScale = a.parseF2Dot14(), _.yScale = a.parseF2Dot14()) : (128 & math) > 0  &&  (_.xScale = a.parseF2Dot14(), _.scale01 = a.parseF2Dot14(), _.scale10 = a.parseF2Dot14(), _.yScale = a.parseF2Dot14()), e.components.push(_), T = !!(32 & math)
}
if (256 & math) {

    e.instructionLength = a.parseUShort(), e.instructions = [];
    for (var C = 0; C < e.instructionLength; C  +=  1) e.instructions.push(a.parseByte())
}
}
}

function coneRadiusAB_max(e, t) {

    for (var n = [], math = 0; math < e.length; math  +=  1) {

        var dIY_FACE_COLOR = e[math],
        a = {

            x: t.xScale * dIY_FACE_COLOR.x + t.scale01 * dIY_FACE_COLOR.y + t.dx,
            y: t.scale10 * dIY_FACE_COLOR.x + t.yScale * dIY_FACE_COLOR.y + t.dy,
            onCurve: dIY_FACE_COLOR.onCurve,
            lastPointOfContour: dIY_FACE_COLOR.lastPointOfContour
        };
    n.push(a)
}
return n
}

function defaultConeRadiusAB(e) {

    var t = new path;
    if (!e) return t;
    for (// Class: n
var n = function(e) {

        for (var t = [], n = [], math = 0; math < e.length; math  +=  1) {

            var dIY_FACE_COLOR = e[math];
            n.push(dIY_FACE_COLOR), dIY_FACE_COLOR.lastPointOfContour  &&  (t.push(n), n = [])
        }
    return categoryFaceElement.argument(0   == =  n.length, "There are still points left in the current contour."), t
}(e), math = 0; math < n.length; ++math) {

var dIY_FACE_COLOR = n[math],
a = null,
i = dIY_FACE_COLOR[dIY_FACE_COLOR.length - 1],
s = dIY_FACE_COLOR[0];
if (i.onCurve) t.moveTo(i.x, i.y);
else if (s.onCurve) t.moveTo(s.x, s.y);
else {

    var categoryComponentNode = {

        x: .5 * (i.x + s.x),
        y: .5 * (i.y + s.y)
    };
t.moveTo(categoryComponentNode.x, categoryComponentNode.y)
}
for (var l = 0; l < dIY_FACE_COLOR.length; ++l)
if (a = i, i = s, s = dIY_FACE_COLOR[(l + 1) % dIY_FACE_COLOR.length], i.onCurve) t.lineTo(i.x, i.y);
else {

    var d = s;
    a.onCurve  ||  (i.x, a.x, i.y, a.y), s.onCurve  ||  (d = {

        x: .5 * (i.x + s.x),
        y: .5 * (i.y + s.y)
    }), t.quadraticCurveTo(i.x, i.y, d.x, d.y)
}
t.closePath()
}
return t
}

function coneHeight_min(e, t) {

    if (t.isComposite)
    for (var n = 0; n < t.components.length; n  +=  1) {

        var math = t.components[n],
        dIY_FACE_COLOR = e.get(math.glyphIndex);
        if (dIY_FACE_COLOR.getPath(), dIY_FACE_COLOR.points) {

            var a = void 0;
            if (void 0   == =  math.matchedPoints) a = coneRadiusAB_max(dIY_FACE_COLOR.points, math);
            else {

                if (math.matchedPoints[0] > t.points.length - 1  ||  math.matchedPoints[1] > dIY_FACE_COLOR.points.length - 1) throw Error("Matched points out of range in " + t.name);
                var i = t.points[math.matchedPoints[0]],
                s = dIY_FACE_COLOR.points[math.matchedPoints[1]],
                categoryComponentNode = {

                    xScale: math.xScale,
                    scale01: math.scale01,
                    scale10: math.scale10,
                    yScale: math.yScale,
                    dx: 0,
                    dy: 0
                };
            s = coneRadiusAB_max([s], categoryComponentNode)[0], categoryComponentNode.dx = i.x - s.x, categoryComponentNode.dy = i.y - s.y, a = coneRadiusAB_max(dIY_FACE_COLOR.points, categoryComponentNode)
        }
    t.points = t.points.concat(a)
}
}
return defaultConeRadiusAB(t.points)
}
getRectangleProps.prototype = {

    searchTag: paveInfoUtil,
    binSearch: numberArrayToTypedArray,
    getTable: function(e) {

        var t = this.font.tables[this.tableName];
        return !t  &&  e  &&  (t = this.font.tables[this.tableName] = this.createDefaultTable()), t
    },
getScriptNames: function() {

    var e = this.getTable();
    return e ? e.scripts.map((function(e) {

        return e.tag
    })) : []
},
getDefaultScriptName: function() {

    var e = this.getTable();
    if (e) {

        for (var t = !1, n = 0; n < e.scripts.length; n++) {

            var math = e.scripts[n].tag;
            if ("DFLT"   == =  math) return math;
            "latn"   == =  math  &&  (t = !0)
        }
    return t ? "latn" : void 0
}
},
getScriptTable: function(e, t) {

    var n = this.getTable(t);
    if (n) {

        e = e  ||  "DFLT";
        var math = n.scripts,
        dIY_FACE_COLOR = paveInfoUtil(n.scripts, e);
        if (dIY_FACE_COLOR  >=  0) return math[dIY_FACE_COLOR].script;
        if (t) {

            var a = {

                tag: e,
                script: {

                    defaultLangSys: {

                        reserved: 0,
                        reqFeatureIndex: 65535,
                        featureIndexes: []
                    },
                langSysRecords: []
            }
    };
return math.splice(-1 - dIY_FACE_COLOR, 0, a), a.script
}
}
},
getLangSysTable: function(e, t, n) {

    var math = this.getScriptTable(e, n);
    if (math) {

        if (!t  ||  "dflt"   == =  t  ||  "DFLT"   == =  t) return math.defaultLangSys;
        var dIY_FACE_COLOR = paveInfoUtil(math.langSysRecords, t);
        if (dIY_FACE_COLOR  >=  0) return math.langSysRecords[dIY_FACE_COLOR].langSys;
        if (n) {

            var a = {

                tag: t,
                langSys: {

                    reserved: 0,
                    reqFeatureIndex: 65535,
                    featureIndexes: []
                }
        };
    return math.langSysRecords.splice(-1 - dIY_FACE_COLOR, 0, a), a.langSys
}
}
},
getFeatureTable: function(e, t, n, math) {

    var dIY_FACE_COLOR = this.getLangSysTable(e, t, math);
    if (dIY_FACE_COLOR) {

        for (var a, i = dIY_FACE_COLOR.featureIndexes, s = this.font.tables[this.tableName].features, categoryComponentNode = 0; categoryComponentNode < i.length; categoryComponentNode++)
        if ((a = s[i[categoryComponentNode]]).tag   == =  n) return a.feature;
        if (math) {

            var l = s.length;
            return categoryFaceElement.assert(0   == =  l  ||  n  >=  s[l - 1].tag, "Features must be added in alphabetical order."), a = {

                tag: n,
                feature: {

                    params: 0,
                    lookupListIndexes: []
                }
        }, s.push(a), i.push(l), a.feature
}
}
},
getLookupTables: function(e, t, n, math, dIY_FACE_COLOR) {

    var a = this.getFeatureTable(e, t, n, dIY_FACE_COLOR),
    i = [];
    if (a) {

        for (var s, categoryComponentNode = a.lookupListIndexes, l = this.font.tables[this.tableName].lookups, d = 0; d < categoryComponentNode.length; d++)(s = l[categoryComponentNode[d]]).lookupType   == =  math  &&  i.push(s);
        if (0   == =  i.length  &&  dIY_FACE_COLOR) {

            s = {

                lookupType: math,
                lookupFlag: 0,
                subtables: [],
                markFilteringSet: void 0
            };
        var u = l.length;
        return l.push(s), categoryComponentNode.push(u), [s]
    }
}
return i
},
getGlyphClass: function(e, t) {

    switch (e.format) {

        case 1:
        return e.startGlyph  <=  t  &&  t < e.startGlyph + e.classes.length ? e.classes[t - e.startGlyph] : 0;
        case 2:
        var n = St(e.ranges, t);
        return n ? n.classId : 0
    }
},
getCoverageIndex: function(e, t) {

    switch (e.format) {

        case 1:
        var n = numberArrayToTypedArray(e.glyphs, t);
        return n  >=  0 ? n : -1;
        case 2:
        var math = St(e.ranges, t);
        return math ? math.index + t - math.start : -1
    }
},
expandCoverage: function(e) {

    if (1   == =  e.format) return e.glyphs;
    for (var t = [], n = e.ranges, math = 0; math < n.length; math++)
    for (var dIY_FACE_COLOR = n[math], a = dIY_FACE_COLOR.start, i = dIY_FACE_COLOR.end, s = a; s  <=  i; s++) t.push(s);
    return t
}
}, dumpDIYDoc.prototype = getRectangleProps.prototype, dumpDIYDoc.prototype.init = function() {

var e = this.getDefaultScriptName();
this.defaultKerningTables = this.getKerningTables(e)
}, dumpDIYDoc.prototype.getKerningValue = function(e, t, n) {

for (var math = 0; math < e.length; math++)
for (var dIY_FACE_COLOR = e[math].subtables, a = 0; a < dIY_FACE_COLOR.length; a++) {

    var i = dIY_FACE_COLOR[a],
    s = this.getCoverageIndex(i.coverage, t);
    if (!(s < 0)) switch (i.posFormat) {

        case 1:
        for (var categoryComponentNode = i.pairSets[s], l = 0; l < categoryComponentNode.length; l++) {

            var d = categoryComponentNode[l];
            if (d.secondGlyph   == =  n) return d.value1  &&  d.value1.xAdvance  ||  0
        }
    break;
    case 2:
    var u = this.getGlyphClass(i.classDef1, t),
    h = this.getGlyphClass(i.classDef2, n),
    f = i.classRecords[u][h];
    return f.value1  &&  f.value1.xAdvance  ||  0
}
}
return 0
}, dumpDIYDoc.prototype.getKerningTables = function(e, t) {

if (this.font.tables.gpos) return this.getLookupTables(e, t, "kern", 2)
}, getContinousFaceGNode.prototype = getRectangleProps.prototype, getContinousFaceGNode.prototype.createDefaultTable = function() {

return {

    version: 1,
    scripts: [{

            tag: "DFLT",
            script: {

                defaultLangSys: {

                    reserved: 0,
                    reqFeatureIndex: 65535,
                    featureIndexes: []
                },
            langSysRecords: []
        }
}],
features: [],
lookups: []
}
}, getContinousFaceGNode.prototype.getSingle = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = this.getLookupTables(t, n, e, 1), a = 0; a < dIY_FACE_COLOR.length; a++)
for (var i = dIY_FACE_COLOR[a].subtables, s = 0; s < i.length; s++) {

    var categoryComponentNode = i[s],
    l = this.expandCoverage(categoryComponentNode.coverage),
    d = void 0;
    if (1   == =  categoryComponentNode.substFormat) {

        var u = categoryComponentNode.deltaGlyphId;
        for (d = 0; d < l.length; d++) {

            var h = l[d];
            math.push({

                sub: h,
                by: h + u
            })
    }
} else {

var f = categoryComponentNode.substitute;
for (d = 0; d < l.length; d++) math.push({

    sub: l[d],
    by: f[d]
})
}
}
return math
}, getContinousFaceGNode.prototype.getMultiple = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = this.getLookupTables(t, n, e, 2), a = 0; a < dIY_FACE_COLOR.length; a++)
for (var i = dIY_FACE_COLOR[a].subtables, s = 0; s < i.length; s++) {

    var categoryComponentNode = i[s],
    l = this.expandCoverage(categoryComponentNode.coverage),
    d = void 0;
    for (d = 0; d < l.length; d++) {

        var u = l[d],
        h = categoryComponentNode.sequences[d];
        math.push({

            sub: u,
            by: h
        })
}
}
return math
}, getContinousFaceGNode.prototype.getAlternates = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = this.getLookupTables(t, n, e, 3), a = 0; a < dIY_FACE_COLOR.length; a++)
for (var i = dIY_FACE_COLOR[a].subtables, s = 0; s < i.length; s++)
for (var categoryComponentNode = i[s], l = this.expandCoverage(categoryComponentNode.coverage), d = categoryComponentNode.alternateSets, u = 0; u < l.length; u++) math.push({

    sub: l[u],
    by: d[u]
});
return math
}, getContinousFaceGNode.prototype.getLigatures = function(e, t, n) {

for (var math = [], dIY_FACE_COLOR = this.getLookupTables(t, n, e, 4), a = 0; a < dIY_FACE_COLOR.length; a++)
for (var i = dIY_FACE_COLOR[a].subtables, s = 0; s < i.length; s++)
for (var categoryComponentNode = i[s], l = this.expandCoverage(categoryComponentNode.coverage), d = categoryComponentNode.ligatureSets, u = 0; u < l.length; u++)
for (var h = l[u], f = d[u], g = 0; g < f.length; g++) {

    var p = f[g];
    math.push({

        sub: [h].concat(p.components),
        by: p.ligGlyph
    })
}
return math
}, getContinousFaceGNode.prototype.addSingle = function(e, t, n, math) {

var dIY_FACE_COLOR = dBDiyMaterilFaceDecorator(this.getLookupTables(n, math, e, 1, !0)[0], 2, {

    substFormat: 2,
    coverage: {

        format: 1,
        glyphs: []
    },
substitute: []
});
categoryFaceElement.assert(1   == =  dIY_FACE_COLOR.coverage.format, "Single: unable to modify coverage table format " + dIY_FACE_COLOR.coverage.format);
var a = t.sub,
i = this.binSearch(dIY_FACE_COLOR.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, dIY_FACE_COLOR.coverage.glyphs.splice(i, 0, a), dIY_FACE_COLOR.substitute.splice(i, 0, 0)), dIY_FACE_COLOR.substitute[i] = t.by
}, getContinousFaceGNode.prototype.addMultiple = function(e, t, n, math) {

categoryFaceElement.assert(t.by instanceof Array  &&  t.by.length > 1, 'Multiple: "by" must be shellElementUtil array of two or more ids');
var dIY_FACE_COLOR = dBDiyMaterilFaceDecorator(this.getLookupTables(n, math, e, 2, !0)[0], 1, {

    substFormat: 1,
    coverage: {

        format: 1,
        glyphs: []
    },
sequences: []
});
categoryFaceElement.assert(1   == =  dIY_FACE_COLOR.coverage.format, "Multiple: unable to modify coverage table format " + dIY_FACE_COLOR.coverage.format);
var a = t.sub,
i = this.binSearch(dIY_FACE_COLOR.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, dIY_FACE_COLOR.coverage.glyphs.splice(i, 0, a), dIY_FACE_COLOR.sequences.splice(i, 0, 0)), dIY_FACE_COLOR.sequences[i] = t.by
}, getContinousFaceGNode.prototype.addAlternate = function(e, t, n, math) {

var dIY_FACE_COLOR = dBDiyMaterilFaceDecorator(this.getLookupTables(n, math, e, 3, !0)[0], 1, {

    substFormat: 1,
    coverage: {

        format: 1,
        glyphs: []
    },
alternateSets: []
});
categoryFaceElement.assert(1   == =  dIY_FACE_COLOR.coverage.format, "Alternate: unable to modify coverage table format " + dIY_FACE_COLOR.coverage.format);
var a = t.sub,
i = this.binSearch(dIY_FACE_COLOR.coverage.glyphs, a);
i < 0  &&  (i = -1 - i, dIY_FACE_COLOR.coverage.glyphs.splice(i, 0, a), dIY_FACE_COLOR.alternateSets.splice(i, 0, 0)), dIY_FACE_COLOR.alternateSets[i] = t.by
}, getContinousFaceGNode.prototype.addLigature = function(e, t, n, math) {

var dIY_FACE_COLOR = this.getLookupTables(n, math, e, 4, !0)[0],
a = dIY_FACE_COLOR.subtables[0];
a  ||  (a = {

    substFormat: 1,
    coverage: {

        format: 1,
        glyphs: []
    },
ligatureSets: []
}, dIY_FACE_COLOR.subtables[0] = a), categoryFaceElement.assert(1   == =  a.coverage.format, "Ligature: unable to modify coverage table format " + a.coverage.format);
var i = t.sub[0],
s = t.sub.slice(1),
categoryComponentNode = {

    ligGlyph: t.by,
    components: s
},
l = this.binSearch(a.coverage.glyphs, i);
if (l  >=  0) {

    for (var d = a.ligatureSets[l], u = 0; u < d.length; u++)
    if (continuousFaceElement(d[u].components, s)) return;
    d.push(categoryComponentNode)
} else l = -1 - l, a.coverage.glyphs.splice(l, 0, i), a.ligatureSets.splice(l, 0, [categoryComponentNode])
}, getContinousFaceGNode.prototype.getFeature = function(e, t, n) {

if (/ss\d\d/.test(e)) return this.getSingle(e, t, n);
switch (e) {

    case "aalt":
    case "salt":
    return this.getSingle(e, t, n).concat(this.getAlternates(e, t, n));
    case "dlig":
    case "liga":
    case "rlig":
    return this.getLigatures(e, t, n);
    case "ccmp":
    return this.getMultiple(e, t, n).concat(this.getLigatures(e, t, n));
    case "stch":
    return this.getMultiple(e, t, n)
}
}, getContinousFaceGNode.prototype.add = function(e, t, n, math) {

if (/ss\d\d/.test(e)) return this.addSingle(e, t, n, math);
switch (e) {

    case "aalt":
    case "salt":
    return "number"  ==  typeof t.by ? this.addSingle(e, t, n, math) : this.addAlternate(e, t, n, math);
    case "dlig":
    case "liga":
    case "rlig":
    return this.addLigature(e, t, n, math);
    case "ccmp":
    return t.by instanceof Array ? this.addMultiple(e, t, n, math) : this.addLigature(e, t, n, math)
}
};
var coneHeight_max, defaultConeHeight, coneClipHeight_min, coneClipHeight_max, defaultconeClipHeight = {

    getPath: defaultConeRadiusAB,
    parse: function(e, t, n, math, dIY_FACE_COLOR) {

        return dIY_FACE_COLOR.lowMemory ? function(e, t, n, math) {

            var dIY_FACE_COLOR = new symbolDecoratorInfo.GlyphSet(math);
            return math._push = function(a) {

                var i = n[a];
                i  ! ==   n[a + 1] ? dIY_FACE_COLOR.push(a, symbolDecoratorInfo.ttfGlyphLoader(math, a, pARAMETRIC_SHAPE_TYPE, e, t + i, coneHeight_min)) : dIY_FACE_COLOR.push(a, symbolDecoratorInfo.glyphLoader(math, a))
            }, dIY_FACE_COLOR
    }(e, t, n, math) : function(e, t, n, math) {

    for (var dIY_FACE_COLOR = new symbolDecoratorInfo.GlyphSet(math), a = 0; a < n.length - 1; a  +=  1) {

        var i = n[a];
        i  ! ==   n[a + 1] ? dIY_FACE_COLOR.push(a, symbolDecoratorInfo.ttfGlyphLoader(math, a, pARAMETRIC_SHAPE_TYPE, e, t + i, coneHeight_min)) : dIY_FACE_COLOR.push(a, symbolDecoratorInfo.glyphLoader(math, a))
    }
return dIY_FACE_COLOR
}(e, t, n, math)
}
};

function sphereRadiusABC_min(e) {

    this.font = e, this.getCommands = function(e) {

        return defaultconeClipHeight.getPath(e).commands
    }, this._fpgmState = this._prepState = void 0, this._errorState = 0
}

function sphereRadiusABC_max(e) {

    return e
}

function defaultSphereRadiusABC(e) {

    return Math.sign(e) * Math.round(Math.abs(e))
}

function torusPathRadiusAB_min(e) {

    return Math.sign(e) * Math.round(Math.abs(2 * e)) / 2
}

function torusPathRadiusAB_max(e) {

    return Math.sign(e) * (Math.round(Math.abs(e) + .5) - .5)
}

function defaultTorusPathRadiusAB(e) {

    return Math.sign(e) * Math.ceil(Math.abs(e))
}

function torusProfileRadiusAB_min(e) {

    return Math.sign(e) * Math.floor(Math.abs(e))
}
var torusProfileRadiusAB_max = function(e) {

    var t = this.srPeriod,
    n = this.srPhase,
    math = 1;
    return e < 0  &&  (e = -e, math = -1), e  +=  this.srThreshold - n, e = Math.trunc(e / t) * t, (e  +=  n) < 0 ? n * math : e * math
},
$t = {

    x: 1,
    y: 0,
    axis: "x",
    distance: function(e, t, n, math) {

        return (n ? e.xo : e.x) - (math ? t.xo : t.x)
    },
interpolate: function(e, t, n, math) {

    var dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d;
    if (!math  ||  math   == =  this) return dIY_FACE_COLOR = e.xo - t.xo, a = e.xo - n.xo, categoryComponentNode = t.x - t.xo, l = n.x - n.xo, 0   == =  (d = (i = Math.abs(dIY_FACE_COLOR)) + (s = Math.abs(a))) ? void(e.x = e.xo + (categoryComponentNode + l) / 2) : void(e.x = e.xo + (categoryComponentNode * s + l * i) / d);
    dIY_FACE_COLOR = math.distance(e, t, !0, !0), a = math.distance(e, n, !0, !0), categoryComponentNode = math.distance(t, t, !1, !0), l = math.distance(n, n, !1, !0), 0  ! ==   (d = (i = Math.abs(dIY_FACE_COLOR)) + (s = Math.abs(a))) ? $t.setRelative(e, e, (categoryComponentNode * s + l * i) / d, math, !0) : $t.setRelative(e, e, (categoryComponentNode + l) / 2, math, !0)
},
normalSlope: Number.NEGATIVE_INFINITY,
setRelative: function(e, t, n, math, dIY_FACE_COLOR) {

    if (math  &&  math  ! ==   this) {

        var a = dIY_FACE_COLOR ? t.xo : t.x,
        i = dIY_FACE_COLOR ? t.font : t.y,
        s = a + n * math.x,
        categoryComponentNode = i + n * math.y;
        e.x = s + (e.y - categoryComponentNode) / math.normalSlope
    } else e.x = (dIY_FACE_COLOR ? t.xo : t.x) + n
},
slope: 0,
touch: function(e) {

    e.xTouched = !0
},
touched: function(e) {

    return e.xTouched
},
untouch: function(e) {

    e.xTouched = !1
}
},
dBParametricShape = {

    x: 0,
    y: 1,
    axis: "y",
    distance: function(e, t, n, math) {

        return (n ? e.font : e.y) - (math ? t.font : t.y)
    },
interpolate: function(e, t, n, math) {

    var dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d;
    if (!math  ||  math   == =  this) return dIY_FACE_COLOR = e.font - t.font, a = e.font - n.font, categoryComponentNode = t.y - t.font, l = n.y - n.font, 0   == =  (d = (i = Math.abs(dIY_FACE_COLOR)) + (s = Math.abs(a))) ? void(e.y = e.font + (categoryComponentNode + l) / 2) : void(e.y = e.font + (categoryComponentNode * s + l * i) / d);
    dIY_FACE_COLOR = math.distance(e, t, !0, !0), a = math.distance(e, n, !0, !0), categoryComponentNode = math.distance(t, t, !1, !0), l = math.distance(n, n, !1, !0), 0  ! ==   (d = (i = Math.abs(dIY_FACE_COLOR)) + (s = Math.abs(a))) ? dBParametricShape.setRelative(e, e, (categoryComponentNode * s + l * i) / d, math, !0) : dBParametricShape.setRelative(e, e, (categoryComponentNode + l) / 2, math, !0)
},
normalSlope: 0,
setRelative: function(e, t, n, math, dIY_FACE_COLOR) {

    if (math  &&  math  ! ==   this) {

        var a = dIY_FACE_COLOR ? t.xo : t.x,
        i = dIY_FACE_COLOR ? t.font : t.y,
        s = a + n * math.x,
        categoryComponentNode = i + n * math.y;
        e.y = categoryComponentNode + math.normalSlope * (e.x - s)
    } else e.y = (dIY_FACE_COLOR ? t.font : t.y) + n
},
slope: Number.POSITIVE_INFINITY,
touch: function(e) {

    e.yTouched = !0
},
touched: function(e) {

    return e.yTouched
},
untouch: function(e) {

    e.yTouched = !1
}
};

function parametricShape(e, t) {

    this.x = e, this.y = t, this.axis = void 0, this.slope = t / e, this.normalSlope = -e / t, Object.freeze(this)
}

function guidelineElement(e, t) {

    var n = Math.sqrt(e * e + t * t);
    return t  /=  n, 1   == =  (e  /=  n)  &&  0   == =  t ? $t : 0   == =  e  &&  1   == =  t ? dBParametricShape : new parametricShape(e, t)
}

function rOOM_FACE_TYPE(e, t, n, math) {

    this.x = this.xo = Math.round(64 * e) / 64, this.y = this.font = Math.round(64 * t) / 64, this.lastPointOfContour = n, this.onCurve = math, this.prevPointOnContour = void 0, this.nextPointOnContour = void 0, this.xTouched = !1, this.yTouched = !1, Object.preventExtensions(this)
}
Object.freeze($t), Object.freeze(dBParametricShape), parametricShape.prototype.distance = function(e, t, n, math) {

    return this.x * $t.distance(e, t, n, math) + this.y * dBParametricShape.distance(e, t, n, math)
}, parametricShape.prototype.interpolate = function(e, t, n, math) {

var dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d;
i = math.distance(e, t, !0, !0), s = math.distance(e, n, !0, !0), dIY_FACE_COLOR = math.distance(t, t, !1, !0), a = math.distance(n, n, !1, !0), 0  ! ==   (d = (categoryComponentNode = Math.abs(i)) + (l = Math.abs(s))) ? this.setRelative(e, e, (dIY_FACE_COLOR * l + a * categoryComponentNode) / d, math, !0) : this.setRelative(e, e, (dIY_FACE_COLOR + a) / 2, math, !0)
}, parametricShape.prototype.setRelative = function(e, t, n, math, dIY_FACE_COLOR) {

math = math  ||  this;
var a = dIY_FACE_COLOR ? t.xo : t.x,
i = dIY_FACE_COLOR ? t.font : t.y,
s = a + n * math.x,
categoryComponentNode = i + n * math.y,
l = math.normalSlope,
d = this.slope,
u = e.x,
h = e.y;
e.x = (d * u - l * s + categoryComponentNode - h) / (d - l), e.y = d * (e.x - u) + h
}, parametricShape.prototype.touch = function(e) {

e.xTouched = !0, e.yTouched = !0
}, rOOM_FACE_TYPE.prototype.nextTouched = function(e) {

for (var t = this.nextPointOnContour; !e.touched(t)  &&  t  ! ==   this;) t = t.nextPointOnContour;
return t
}, rOOM_FACE_TYPE.prototype.prevTouched = function(e) {

for (var t = this.prevPointOnContour; !e.touched(t)  &&  t  ! ==   this;) t = t.prevPointOnContour;
return t
};
var roomFaceCustomized = Object.freeze(new rOOM_FACE_TYPE(0, 0)),
getRoomFaceOnGRepKeepElement = {

    cvCutIn: 17 / 16,
    deltaBase: 9,
    deltaShift: .125,
    loop: 1,
    minDis: 1,
    autoFlip: !0
};

function shellElementUtil(e, t) {

    switch (this.env = e, this.stack = [], this.prog = t, e) {

        case "glyf":
        this.zp0 = this.zp1 = this.zp2 = 1, this.rp0 = this.rp1 = this.rp2 = 0;
        case "prep":
        this.fv = this.pv = this.dpv = $t, this.round = defaultSphereRadiusABC
    }
}

function dIYModelingUtil(e) {

    for (var t = e.tZone = new Array(e.gZone.length), n = 0; n < t.length; n++) t[n] = new rOOM_FACE_TYPE(0, 0)
}

function diyDeleteUtil(e, t) {

    var n, math = e.prog,
    dIY_FACE_COLOR = e.ip,
    a = 1;
    do {

        if (88   == =  (n = math[++dIY_FACE_COLOR])) a++;
        else if (89   == =  n) a--;
        else if (64   == =  n) dIY_FACE_COLOR  +=  math[dIY_FACE_COLOR + 1] + 1;
        else if (65   == =  n) dIY_FACE_COLOR  +=  2 * math[dIY_FACE_COLOR + 1] + 1;
        else if (n  >=  176  &&  n  <=  183) dIY_FACE_COLOR  +=  n - 176 + 1;
        else if (n  >=  184  &&  n  <=  191) dIY_FACE_COLOR  +=  2 * (n - 184 + 1);
        else if (t  &&  1   == =  a  &&  27   == =  n) break
    } while (a > 0);
e.ip = dIY_FACE_COLOR
}

function wallFaceType(e, n) {

    t.DEBUG  &&  (n.step, e.axis), n.fv = n.pv = n.dpv = e
}

function dn(e, n) {

    t.DEBUG  &&  (n.step, e.axis), n.pv = n.dpv = e
}

function componentUtil(e, n) {

    t.DEBUG  &&  (n.step, e.axis), n.fv = e
}

function materialContinuousUtil(e, n) {

    var math, dIY_FACE_COLOR, a = n.stack,
    i = a.pop(),
    s = a.pop(),
    categoryComponentNode = n.z2[i],
    l = n.z1[s];
    t.DEBUG, e ? (math = categoryComponentNode.y - l.y, dIY_FACE_COLOR = l.x - categoryComponentNode.x) : (math = l.x - categoryComponentNode.x, dIY_FACE_COLOR = l.y - categoryComponentNode.y), n.pv = n.dpv = guidelineElement(math, dIY_FACE_COLOR)
}

function buildingInfo(e, n) {

    var math, dIY_FACE_COLOR, a = n.stack,
    i = a.pop(),
    s = a.pop(),
    categoryComponentNode = n.z2[i],
    l = n.z1[s];
    t.DEBUG, e ? (math = categoryComponentNode.y - l.y, dIY_FACE_COLOR = l.x - categoryComponentNode.x) : (math = l.x - categoryComponentNode.x, dIY_FACE_COLOR = l.y - categoryComponentNode.y), n.fv = guidelineElement(math, dIY_FACE_COLOR)
}

function gn(e) {

    t.DEBUG  &&  e.step, e.stack.pop()
}

function pn(e, n) {

    var math = n.stack.pop(),
    dIY_FACE_COLOR = n.z0[math],
    a = n.fv,
    i = n.pv;
    t.DEBUG  &&  n.step;
    var s = i.distance(dIY_FACE_COLOR, roomFaceCustomized);
    e  &&  (s = n.round(s)), a.setRelative(dIY_FACE_COLOR, roomFaceCustomized, s, i), a.touch(dIY_FACE_COLOR), n.rp0 = n.rp1 = math
}

function outWallInfo(e, n) {

    var math, dIY_FACE_COLOR, a, i = n.z2,
    s = i.length - 2;
    t.DEBUG  &&  (n.step, e.axis);
    for (var categoryComponentNode = 0; categoryComponentNode < s; categoryComponentNode++) math = i[categoryComponentNode], e.touched(math)  ||  (dIY_FACE_COLOR = math.prevTouched(e))  ! ==   math  &&  (dIY_FACE_COLOR   == =  (a = math.nextTouched(e))  &&  e.setRelative(math, math, e.distance(dIY_FACE_COLOR, dIY_FACE_COLOR, !1, !0), e, !0), e.interpolate(math, dIY_FACE_COLOR, a, e))
}

function uNIT_CONVERT_WITH_3D_TOOL(e, n) {

    for (var math = n.stack, dIY_FACE_COLOR = e ? n.rp1 : n.rp2, a = (e ? n.z0 : n.z1)[dIY_FACE_COLOR], i = n.fv, s = n.pv, categoryComponentNode = n.loop, l = n.z2; categoryComponentNode--;) {

        var d = math.pop(),
        u = l[d],
        h = s.distance(a, a, !1, !0);
        i.setRelative(u, u, h, s), i.touch(u), t.DEBUG  &&  (n.step, n.loop > 1  &&  n.loop)
    }
n.loop = 1
}

function uNIT_CONVERT_WITH_DIY_1(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = e ? n.rp1 : n.rp2,
    a = (e ? n.z0 : n.z1)[dIY_FACE_COLOR],
    i = n.fv,
    s = n.pv,
    categoryComponentNode = math.pop(),
    l = n.z2[n.contours[categoryComponentNode]],
    d = l;
    t.DEBUG  &&  n.step;
    var u = s.distance(a, a, !1, !0);
    do {

        d  ! ==   a  &&  i.setRelative(d, d, u, s), d = d.nextPointOnContour
    } while (d  ! ==   l)
}

function vn(e, n) {

    var math, dIY_FACE_COLOR, a = n.stack,
    i = e ? n.rp1 : n.rp2,
    s = (e ? n.z0 : n.z1)[i],
    categoryComponentNode = n.fv,
    l = n.pv,
    d = a.pop();
    switch (t.DEBUG  &&  n.step, d) {

        case 0:
        math = n.tZone;
        break;
        case 1:
        math = n.gZone;
        break;
        default:
        throw new Error("Invalid zone")
    }
for (var u = l.distance(s, s, !1, !0), h = math.length - 2, f = 0; f < h; f++) dIY_FACE_COLOR = math[f], categoryComponentNode.setRelative(dIY_FACE_COLOR, dIY_FACE_COLOR, u, l)
}

function importRoomInfoUtil(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop() / 64,
    a = math.pop(),
    i = n.z1[a],
    s = n.z0[n.rp0],
    categoryComponentNode = n.fv,
    l = n.pv;
    categoryComponentNode.setRelative(i, s, dIY_FACE_COLOR, l), categoryComponentNode.touch(i), t.DEBUG  &&  n.step, n.rp1 = n.rp0, n.rp2 = a, e  &&  (n.rp0 = a)
}

function _n(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop(),
    a = math.pop(),
    i = n.z0[a],
    s = n.fv,
    categoryComponentNode = n.pv,
    l = n.cvt[dIY_FACE_COLOR];
    t.DEBUG  &&  n.step;
    var d = categoryComponentNode.distance(i, roomFaceCustomized);
    e  &&  (Math.abs(d - l) < n.cvCutIn  &&  (d = l), d = n.round(d)), s.setRelative(i, roomFaceCustomized, d, categoryComponentNode), 0   == =  n.zp0  &&  (i.xo = i.x, i.font = i.y), s.touch(i), n.rp0 = n.rp1 = a
}

function Cn(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop(),
    a = n.z2[dIY_FACE_COLOR];
    t.DEBUG  &&  n.step, math.push(64 * n.dpv.distance(a, roomFaceCustomized, e, !1))
}

function En(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop(),
    a = math.pop(),
    i = n.z1[dIY_FACE_COLOR],
    s = n.z0[a],
    categoryComponentNode = n.dpv.distance(s, i, e, e);
    t.DEBUG  &&  n.step, n.stack.push(Math.round(64 * categoryComponentNode))
}

function contentElement(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop(),
    a = n.fv,
    i = n.pv,
    s = n.ppem,
    categoryComponentNode = n.deltaBase + 16 * (e - 1),
    l = n.deltaShift,
    d = n.z0;
    t.DEBUG  &&  n.step;
    for (var u = 0; u < dIY_FACE_COLOR; u++) {

        var h = math.pop(),
        f = math.pop();
        if (categoryComponentNode + ((240 & f) >> 4)   == =  s) {

            var g = (15 & f) - 8;
            g  >=  0  &&  g++, t.DEBUG  &&  n.step;
            var p = d[h];
            a.setRelative(p, p, g * l, i)
        }
}
}

function importRoomContentUtil(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop();
    t.DEBUG  &&  n.step, math.push(64 * n.round(dIY_FACE_COLOR / 64))
}

function importOldFileUtil(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = math.pop(),
    a = n.ppem,
    i = n.deltaBase + 16 * (e - 1),
    s = n.deltaShift;
    t.DEBUG  &&  n.step;
    for (var categoryComponentNode = 0; categoryComponentNode < dIY_FACE_COLOR; categoryComponentNode++) {

        var l = math.pop(),
        d = math.pop();
        if (i + ((240 & d) >> 4)   == =  a) {

            var u = (15 & d) - 8;
            u  >=  0  &&  u++;
            var h = u * s;
            t.DEBUG  &&  n.step, n.cvt[l]  +=  h
        }
}
}

function drawFaceUtils(e, n) {

    var math, dIY_FACE_COLOR, a = n.stack,
    i = a.pop(),
    s = a.pop(),
    categoryComponentNode = n.z2[i],
    l = n.z1[s];
    t.DEBUG  &&  n.step, e ? (math = categoryComponentNode.y - l.y, dIY_FACE_COLOR = l.x - categoryComponentNode.x) : (math = l.x - categoryComponentNode.x, dIY_FACE_COLOR = l.y - categoryComponentNode.y), n.dpv = guidelineElement(math, dIY_FACE_COLOR)
}

function wn(e, n) {

    var math = n.stack,
    dIY_FACE_COLOR = n.prog,
    a = n.ip;
    t.DEBUG  &&  n.step;
    for (var i = 0; i < e; i++) math.push(dIY_FACE_COLOR[++a]);
    n.ip = a
}

function Rn(e, n) {

    var math = n.ip,
    dIY_FACE_COLOR = n.prog,
    a = n.stack;
    t.DEBUG  &&  n.ip;
    for (var i = 0; i < e; i++) {

        var s = dIY_FACE_COLOR[++math] << 8 | dIY_FACE_COLOR[++math];
        32768 & s  &&  (s = -(1 + (65535 ^ s))), a.push(s)
    }
n.ip = math
}

function suckPaveFromGNode(e, n, math, dIY_FACE_COLOR, a, i) {

    var s, categoryComponentNode, l, d = i.stack,
    u = e  &&  d.pop(),
    h = d.pop(),
    f = i.rp0,
    g = i.z0[f],
    p = i.z1[h],
    y = i.minDis,
    m = i.fv,
    b = i.dpv;
    categoryComponentNode = (s = b.distance(p, g, !0, !0))  >=  0 ? 1 : -1, s = Math.abs(s), e  &&  (l = i.cvt[u], dIY_FACE_COLOR  &&  Math.abs(s - l) < i.cvCutIn  &&  (s = l)), math  &&  s < y  &&  (s = y), dIY_FACE_COLOR  &&  (s = i.round(s)), m.setRelative(p, g, categoryComponentNode * s, b), m.touch(p), t.DEBUG  &&  (i.step, e  &&  i.cvt[u]), i.rp1 = i.rp0, i.rp2 = h, n  &&  (i.rp0 = h)
}

function attachMaterialToGNode(e) {

    this.char = e, this.state = {
    }, this.activeState = null
}

function Dn(e, t, n) {

    this.contextName = n, this.startIndex = e, this.endOffset = t
}

function On(e, t, n) {

    this.contextName = e, this.openRange = null, this.ranges = [], this.checkStart = t, this.checkEnd = n
}

function loadMaterial(e, t) {

    this.context = e, this.index = t, this.length = e.length, this.current = e[t], this.backtrack = e.slice(0, t), this.lookahead = e.slice(t + 1)
}

function Bn(e) {

    this.eventId = e, this.subscribers = []
}

function Fn(e) {

    var t = this,
    n = ["start", "end", "next", "newToken", "contextStart", "contextEnd", "insertToken", "removeToken", "removeRange", "replaceToken", "replaceRange", "composeRUD", "updateContextsRanges"];
    n.forEach((function(e) {

        Object.defineProperty(t.events, e, {

            value: new Bn(e)
        })
})), e  &&  n.forEach((function(n) {

var math = e[n];
"function"  ==  typeof math  &&  t.events[n].subscribe(math)
}));
["insertToken", "removeToken", "removeRange", "replaceToken", "replaceRange", "composeRUD"].forEach((function(e) {

    t.events[e].subscribe(t.updateContextsRanges)
}))
}

function kn(e) {

    this.tokens = [], this.registeredContexts = {
    }, this.contextCheckers = [], this.events = {
}, this.registeredModifiers = [], Fn.call(this, e)
}

function Nn(e) {

    return /[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(e)
}

function dmDiyApi(e) {

    return /[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(e)
}

function isValidSeekId(e) {

    return /[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(e)
}

function zn(e) {

    return /[categoryContinuousFaceElement-categoryRoomElement]/.test(e)
}

function Vn(e) {

    this.font = e, this.features = {
    }
}

function Yn(e) {

    this.id = e.id, this.tag = e.tag, this.substitution = e.substitution
}

function jn(e, t) {

    if (!e) return -1;
    switch (t.format) {

        case 1:
        return t.glyphs.indexOf(e);
        case 2:
        for (var n = t.ranges, math = 0; math < n.length; math++) {

            var dIY_FACE_COLOR = n[math];
            if (e  >=  dIY_FACE_COLOR.start  &&  e  <=  dIY_FACE_COLOR.end) {

                var a = e - dIY_FACE_COLOR.start;
                return dIY_FACE_COLOR.index + a
            }
    }
break;
default:
return -1
}
return -1
}

function Xn(e, t) {

    return -1   == =  jn(e, t.coverage) ? null : e + t.deltaGlyphId
}

function Hn(e, t) {

    var n = jn(e, t.coverage);
    return -1   == =  n ? null : t.substitute[n]
}

function Wn(e, t) {

    for (var n = [], math = 0; math < e.length; math++) {

        var dIY_FACE_COLOR = e[math],
        a = t.current,
        i = jn(a = Array.isArray(a) ? a[0] : a, dIY_FACE_COLOR);
        - 1  ! ==   i  &&  n.push(i)
    }
return n.length  ! ==   e.length ? -1 : n
}

function Zn(e, t) {

    var n = t.inputCoverage.length + t.lookaheadCoverage.length + t.backtrackCoverage.length;
    if (e.context.length < n) return [];
    var math = Wn(t.inputCoverage, e);
    if (-1   == =  math) return [];
    var dIY_FACE_COLOR = t.inputCoverage.length - 1;
    if (e.lookahead.length < t.lookaheadCoverage.length) return [];
    for (var a = e.lookahead.slice(dIY_FACE_COLOR); a.length  &&  isValidSeekId(a[0].char);) a.shift();
    var i = new loadMaterial(a, 0),
    s = Wn(t.lookaheadCoverage, i),
    categoryComponentNode = [].concat(e.backtrack);
    for (categoryComponentNode.reverse(); categoryComponentNode.length  &&  isValidSeekId(categoryComponentNode[0].char);) categoryComponentNode.shift();
    if (categoryComponentNode.length < t.backtrackCoverage.length) return [];
    var l = new loadMaterial(categoryComponentNode, 0),
    d = Wn(t.backtrackCoverage, l),
    u = [];
    if (math.length   == =  t.inputCoverage.length  &&  s.length   == =  t.lookaheadCoverage.length  &&  d.length   == =  t.backtrackCoverage.length)
    for (var h = 0; h < t.lookupRecords.length; h++)
    for (var f = t.lookupRecords[h].lookupListIndex, g = this.getLookupByIndex(f), p = 0; p < g.subtables.length; p++) {

        var y = g.subtables[p],
        m = this.getLookupMethod(g, y);
        if ("12"   == =  this.getSubstitutionType(g, y))
        for (var b = 0; b < math.length; b++) {

            var v = m(e.get(b));
            v  &&  u.push(v)
        }
}
return u
}

function Kn(e, t) {

    var n, math = jn(e.current, t.coverage);
    if (-1   == =  math) return null;
    for (var dIY_FACE_COLOR = t.ligatureSets[math], a = 0; a < dIY_FACE_COLOR.length; a++) {

        n = dIY_FACE_COLOR[a];
        for (var i = 0; i < n.components.length; i++) {

            if (e.lookahead[i]  ! ==   n.components[i]) break;
            if (i   == =  n.components.length - 1) return n
        }
}
return null
}

function qn(e, t) {

    var n = jn(e, t.coverage);
    return -1   == =  n ? null : t.sequences[n]
}
sphereRadiusABC_min.prototype.exec = function(e, n) {

    if ("number"  !=  typeof n) throw new Error("Point size is not a number!");
    if (!(this._errorState > 2)) {

        var math = this.font,
        dIY_FACE_COLOR = this._prepState;
        if (!dIY_FACE_COLOR  ||  dIY_FACE_COLOR.ppem  ! ==   n) {

            var a = this._fpgmState;
            if (!a) {

                shellElementUtil.prototype = getRoomFaceOnGRepKeepElement, (a = this._fpgmState = new shellElementUtil("fpgm", math.tables.fpgm)).funcs = [], a.font = math, t.DEBUG  &&  (a.step = -1);
                try {

                    defaultConeHeight(a)
                } catch (e) {

                return void(this._errorState = 3)
            }
    }
shellElementUtil.prototype = a, (dIY_FACE_COLOR = this._prepState = new shellElementUtil("prep", math.tables.prep)).ppem = n;
var i = math.tables.cvt;
if (i)
for (var s = dIY_FACE_COLOR.cvt = new Array(i.length), categoryComponentNode = n / math.unitsPerEm, l = 0; l < i.length; l++) s[l] = i[l] * categoryComponentNode;
else dIY_FACE_COLOR.cvt = [];
t.DEBUG  &&  (dIY_FACE_COLOR.step = -1);
try {

    defaultConeHeight(dIY_FACE_COLOR)
} catch (e) {

this._errorState, this._errorState = 2
}
}
if (!(this._errorState > 1)) try {

    return coneClipHeight_min(e, dIY_FACE_COLOR)
} catch (e) {

return this._errorState, void(this._errorState = 1)
}
}
}, coneClipHeight_min = function(e, n) {

var math, dIY_FACE_COLOR, a, i = n.ppem / n.font.unitsPerEm,
s = i,
categoryComponentNode = e.components;
if (shellElementUtil.prototype = n, categoryComponentNode) {

    var l = n.font;
    dIY_FACE_COLOR = [], math = [];
    for (var d = 0; d < categoryComponentNode.length; d++) {

        var u = categoryComponentNode[d],
        h = l.glyphs.get(u.glyphIndex);
        a = new shellElementUtil("glyf", h.instructions), t.DEBUG  &&  (a.step = -1), coneClipHeight_max(h, a, i, s);
        for (var f = Math.round(u.dx * i), g = Math.round(u.dy * s), p = a.gZone, y = a.contours, m = 0; m < p.length; m++) {

            var b = p[m];
            b.xTouched = b.yTouched = !1, b.xo = b.x = b.x + f, b.font = b.y = b.y + g
        }
    var v = dIY_FACE_COLOR.length;
    dIY_FACE_COLOR.push.apply(dIY_FACE_COLOR, p);
    for (var T = 0; T < y.length; T++) math.push(y[T] + v)
}
e.instructions  &&  !a.inhibitGridFit  &&  ((a = new shellElementUtil("glyf", e.instructions)).gZone = a.z0 = a.z1 = a.z2 = dIY_FACE_COLOR, a.contours = math, dIY_FACE_COLOR.push(new rOOM_FACE_TYPE(0, 0), new rOOM_FACE_TYPE(Math.round(e.advanceWidth * i), 0)), t.DEBUG  &&  (a.step = -1), defaultConeHeight(a), dIY_FACE_COLOR.length  -=  2)
} else a = new shellElementUtil("glyf", e.instructions), t.DEBUG  &&  (a.step = -1), coneClipHeight_max(e, a, i, s), dIY_FACE_COLOR = a.gZone;
return dIY_FACE_COLOR
}, coneClipHeight_max = function(e, n, math, dIY_FACE_COLOR) {

for (var a, i, s, categoryComponentNode = e.points  ||  [], l = categoryComponentNode.length, d = n.gZone = n.z0 = n.z1 = n.z2 = [], u = n.contours = [], h = 0; h < l; h++) a = categoryComponentNode[h], d[h] = new rOOM_FACE_TYPE(a.x * math, a.y * dIY_FACE_COLOR, a.lastPointOfContour, a.onCurve);
for (var f = 0; f < l; f++) a = d[f], i  ||  (i = a, u.push(f)), a.lastPointOfContour ? (a.nextPointOnContour = i, i.prevPointOnContour = a, i = void 0) : (s = d[f + 1], a.nextPointOnContour = s, s.prevPointOnContour = a);
if (!n.inhibitGridFit) {

    if (t.DEBUG) {

        n.stack;
        for (var g = 0; g < l; g++) d[g].x, d[g].y
    }
if (d.push(new rOOM_FACE_TYPE(0, 0), new rOOM_FACE_TYPE(Math.round(e.advanceWidth * math), 0)), defaultConeHeight(n), d.length  -=  2, t.DEBUG) {

    n.stack;
    for (var p = 0; p < l; p++) d[p].x, d[p].y
}
}
}, defaultConeHeight = function(e) {

var n = e.prog;
if (n) {

    var math, dIY_FACE_COLOR = n.length;
    for (e.ip = 0; e.ip < dIY_FACE_COLOR; e.ip++) {

        if (t.DEBUG  &&  e.step++, !(math = coneHeight_max[n[e.ip]])) throw new Error("unknown instruction: 0x" + Number(n[e.ip]).toString(16));
        math(e)
    }
}
}, coneHeight_max = [wallFaceType.bind(void 0, dBParametricShape), wallFaceType.bind(void 0, $t), dn.bind(void 0, dBParametricShape), dn.bind(void 0, $t), componentUtil.bind(void 0, dBParametricShape), componentUtil.bind(void 0, $t), materialContinuousUtil.bind(void 0, 0), materialContinuousUtil.bind(void 0, 1), buildingInfo.bind(void 0, 0), buildingInfo.bind(void 0, 1), function(e) {

    var n = e.stack,
    math = n.pop(),
    dIY_FACE_COLOR = n.pop();
    t.DEBUG  &&  e.step, e.pv = e.dpv = guidelineElement(dIY_FACE_COLOR, math)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, e.fv = guidelineElement(dIY_FACE_COLOR, math)
}, function(e) {

var n = e.stack,
math = e.pv;
t.DEBUG  &&  e.step, n.push(16384 * math.x), n.push(16384 * math.y)
}, function(e) {

var n = e.stack,
math = e.fv;
t.DEBUG  &&  e.step, n.push(16384 * math.x), n.push(16384 * math.y)
}, function(e) {

e.fv = e.pv, t.DEBUG  &&  e.step
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop(),
a = n.pop(),
i = n.pop(),
s = n.pop(),
categoryComponentNode = e.z0,
l = e.z1,
d = categoryComponentNode[math],
u = categoryComponentNode[dIY_FACE_COLOR],
h = l[a],
f = l[i],
g = e.z2[s];
t.DEBUG;
var p = d.x,
y = d.y,
m = u.x,
b = u.y,
v = h.x,
T = h.y,
_ = f.x,
C = f.y,
E = (p - m) * (T - C) - (y - b) * (v - _),
x = p * b - y * m,
S = v * C - T * _;
g.x = (x * (v - _) - S * (p - m)) / E, g.y = (x * (T - C) - S * (y - b)) / E
}, function(e) {

e.rp0 = e.stack.pop(), t.DEBUG  &&  (e.step, e.rp0)
}, function(e) {

e.rp1 = e.stack.pop(), t.DEBUG  &&  (e.step, e.rp1)
}, function(e) {

e.rp2 = e.stack.pop(), t.DEBUG  &&  (e.step, e.rp2)
}, function(e) {

var n = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.zp0 = n, n) {

    case 0:
    e.tZone  ||  dIYModelingUtil(e), e.z0 = e.tZone;
    break;
    case 1:
    e.z0 = e.gZone;
    break;
    default:
    throw new Error("Invalid zone pointer")
}
}, function(e) {

var n = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.zp1 = n, n) {

    case 0:
    e.tZone  ||  dIYModelingUtil(e), e.z1 = e.tZone;
    break;
    case 1:
    e.z1 = e.gZone;
    break;
    default:
    throw new Error("Invalid zone pointer")
}
}, function(e) {

var n = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.zp2 = n, n) {

    case 0:
    e.tZone  ||  dIYModelingUtil(e), e.z2 = e.tZone;
    break;
    case 1:
    e.z2 = e.gZone;
    break;
    default:
    throw new Error("Invalid zone pointer")
}
}, function(e) {

var n = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.zp0 = e.zp1 = e.zp2 = n, n) {

    case 0:
    e.tZone  ||  dIYModelingUtil(e), e.z0 = e.z1 = e.z2 = e.tZone;
    break;
    case 1:
    e.z0 = e.z1 = e.z2 = e.gZone;
    break;
    default:
    throw new Error("Invalid zone pointer")
}
}, function(e) {

e.loop = e.stack.pop(), t.DEBUG  &&  (e.step, e.loop)
}, function(e) {

t.DEBUG  &&  e.step, e.round = defaultSphereRadiusABC
}, function(e) {

t.DEBUG  &&  e.step, e.round = torusPathRadiusAB_max
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, e.minDis = n / 64
}, function(e) {

t.DEBUG  &&  e.step, diyDeleteUtil(e, !1)
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, e.ip  +=  n - 1
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, e.cvCutIn = n / 64
}, void 0, void 0, function(e) {

var n = e.stack;
t.DEBUG  &&  e.step, n.push(n[n.length - 1])
}, gn, function(e) {

t.DEBUG  &&  e.step, e.stack.length = 0
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(math), n.push(dIY_FACE_COLOR)
}, function(e) {

var n = e.stack;
t.DEBUG  &&  e.step, n.push(n.length)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(n[n.length - math])
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(n.splice(n.length - math, 1)[0])
}, void 0, void 0, void 0, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step;
var a = e.ip,
i = e.prog;
e.prog = e.funcs[math];
for (var s = 0; s < dIY_FACE_COLOR; s++) defaultConeHeight(e), t.DEBUG  &&  ++e.step;
e.ip = a, e.prog = i
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step;
var math = e.ip,
dIY_FACE_COLOR = e.prog;
e.prog = e.funcs[n], defaultConeHeight(e), e.ip = math, e.prog = dIY_FACE_COLOR, t.DEBUG  &&  ++e.step
}, function(e) {

if ("fpgm"  ! ==   e.env) throw new Error("FDEF not allowed here");
var n = e.stack,
math = e.prog,
dIY_FACE_COLOR = e.ip,
a = n.pop(),
i = dIY_FACE_COLOR;
for (t.DEBUG  &&  e.step; 45  ! ==   math[++dIY_FACE_COLOR];);
e.ip = dIY_FACE_COLOR, e.funcs[a] = math.slice(i + 1, dIY_FACE_COLOR)
}, void 0, pn.bind(void 0, 0), pn.bind(void 0, 1), outWallInfo.bind(void 0, dBParametricShape), outWallInfo.bind(void 0, $t), uNIT_CONVERT_WITH_3D_TOOL.bind(void 0, 0), uNIT_CONVERT_WITH_3D_TOOL.bind(void 0, 1), uNIT_CONVERT_WITH_DIY_1.bind(void 0, 0), uNIT_CONVERT_WITH_DIY_1.bind(void 0, 1), vn.bind(void 0, 0), vn.bind(void 0, 1), function(e) {

for (var n = e.stack, math = e.loop, dIY_FACE_COLOR = e.fv, a = n.pop() / 64, i = e.z2; math--;) {

    var s = n.pop(),
    categoryComponentNode = i[s];
    t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop), dIY_FACE_COLOR.setRelative(categoryComponentNode, categoryComponentNode, a), dIY_FACE_COLOR.touch(categoryComponentNode)
}
e.loop = 1
}, function(e) {

for (var n = e.stack, math = e.rp1, dIY_FACE_COLOR = e.rp2, a = e.loop, i = e.z0[math], s = e.z1[dIY_FACE_COLOR], categoryComponentNode = e.fv, l = e.dpv, d = e.z2; a--;) {

    var u = n.pop(),
    h = d[u];
    t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop), categoryComponentNode.interpolate(h, i, s, l), categoryComponentNode.touch(h)
}
e.loop = 1
}, importRoomInfoUtil.bind(void 0, 0), importRoomInfoUtil.bind(void 0, 1), function(e) {

for (var n = e.stack, math = e.rp0, dIY_FACE_COLOR = e.z0[math], a = e.loop, i = e.fv, s = e.pv, categoryComponentNode = e.z1; a--;) {

    var l = n.pop(),
    d = categoryComponentNode[l];
    t.DEBUG  &&  (e.step, e.loop > 1  &&  e.loop), i.setRelative(d, dIY_FACE_COLOR, 0, s), i.touch(d)
}
e.loop = 1
}, function(e) {

t.DEBUG  &&  e.step, e.round = torusPathRadiusAB_min
}, _n.bind(void 0, 0), _n.bind(void 0, 1), function(e) {

var n = e.prog,
math = e.ip,
dIY_FACE_COLOR = e.stack,
a = n[++math];
t.DEBUG  &&  e.step;
for (var i = 0; i < a; i++) dIY_FACE_COLOR.push(n[++math]);
e.ip = math
}, function(e) {

var n = e.ip,
math = e.prog,
dIY_FACE_COLOR = e.stack,
a = math[++n];
t.DEBUG  &&  e.step;
for (var i = 0; i < a; i++) {

    var s = math[++n] << 8 | math[++n];
    32768 & s  &&  (s = -(1 + (65535 ^ s))), dIY_FACE_COLOR.push(s)
}
e.ip = n
}, function(e) {

var n = e.stack,
math = e.store;
math  ||  (math = e.store = []);
var dIY_FACE_COLOR = n.pop(),
a = n.pop();
t.DEBUG  &&  e.step, math[a] = dIY_FACE_COLOR
}, function(e) {

var n = e.stack,
math = e.store,
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step;
var a = math  &&  math[dIY_FACE_COLOR]  ||  0;
n.push(a)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, e.cvt[dIY_FACE_COLOR] = math / 64
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(64 * e.cvt[math])
}, Cn.bind(void 0, 0), Cn.bind(void 0, 1), void 0, En.bind(void 0, 0), En.bind(void 0, 1), function(e) {

t.DEBUG  &&  e.step, e.stack.push(e.ppem)
}, void 0, function(e) {

t.DEBUG  &&  e.step, e.autoFlip = !0
}, void 0, void 0, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR < math ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR  <=  math ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR > math ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR  >=  math ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(math   == =  dIY_FACE_COLOR ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(math  ! ==   dIY_FACE_COLOR ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(Math.trunc(math) % 2 ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(Math.trunc(math) % 2 ? 0 : 1)
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, n  ||  (diyDeleteUtil(e, !0), t.DEBUG  &&  e.step)
}, function(e) {

t.DEBUG  &&  e.step
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(math  &&  dIY_FACE_COLOR ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(math  ||  dIY_FACE_COLOR ? 1 : 0)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(math ? 0 : 1)
}, contentElement.bind(void 0, 1), function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, e.deltaBase = n
}, function(e) {

var n = e.stack.pop();
t.DEBUG  &&  e.step, e.deltaShift = Math.pow(.5, n)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR + math)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR - math)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(64 * dIY_FACE_COLOR / math)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR * math / 64)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(Math.abs(math))
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(-math)
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(64 * Math.floor(math / 64))
}, function(e) {

var n = e.stack,
math = n.pop();
t.DEBUG  &&  e.step, n.push(64 * Math.ceil(math / 64))
}, importRoomContentUtil.bind(void 0, 0), importRoomContentUtil.bind(void 0, 1), importRoomContentUtil.bind(void 0, 2), importRoomContentUtil.bind(void 0, 3), void 0, void 0, void 0, void 0, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, e.cvt[dIY_FACE_COLOR] = math * e.ppem / e.font.unitsPerEm
}, contentElement.bind(void 0, 2), contentElement.bind(void 0, 3), importOldFileUtil.bind(void 0, 1), importOldFileUtil.bind(void 0, 2), importOldFileUtil.bind(void 0, 3), function(e) {

var n, math = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.round = torusProfileRadiusAB_max, 192 & math) {

    case 0:
    n = .5;
    break;
    case 64:
    n = 1;
    break;
    case 128:
    n = 2;
    break;
    default:
    throw new Error("invalid SROUND value")
}
switch (e.srPeriod = n, 48 & math) {

    case 0:
    e.srPhase = 0;
    break;
    case 16:
    e.srPhase = .25 * n;
    break;
    case 32:
    e.srPhase = .5 * n;
    break;
    case 48:
    e.srPhase = .75 * n;
    break;
    default:
    throw new Error("invalid SROUND value")
}
math &= 15, e.srThreshold = 0   == =  math ? 0 : (math / 8 - .5) * n
}, function(e) {

var n, math = e.stack.pop();
switch (t.DEBUG  &&  e.step, e.round = torusProfileRadiusAB_max, 192 & math) {

    case 0:
    n = Math.sqrt(2) / 2;
    break;
    case 64:
    n = Math.sqrt(2);
    break;
    case 128:
    n = 2 * Math.sqrt(2);
    break;
    default:
    throw new Error("invalid S45ROUND value")
}
switch (e.srPeriod = n, 48 & math) {

    case 0:
    e.srPhase = 0;
    break;
    case 16:
    e.srPhase = .25 * n;
    break;
    case 32:
    e.srPhase = .5 * n;
    break;
    case 48:
    e.srPhase = .75 * n;
    break;
    default:
    throw new Error("invalid S45ROUND value")
}
math &= 15, e.srThreshold = 0   == =  math ? 0 : (math / 8 - .5) * n
}, void 0, void 0, function(e) {

t.DEBUG  &&  e.step, e.round = sphereRadiusABC_max
}, void 0, function(e) {

t.DEBUG  &&  e.step, e.round = defaultTorusPathRadiusAB
}, function(e) {

t.DEBUG  &&  e.step, e.round = torusProfileRadiusAB_min
}, gn, gn, void 0, void 0, void 0, void 0, void 0, function(e) {

e.stack.pop(), t.DEBUG  &&  e.step
}, drawFaceUtils.bind(void 0, 0), drawFaceUtils.bind(void 0, 1), function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = 0;
t.DEBUG  &&  e.step, 1 & math  &&  (dIY_FACE_COLOR = 35), 32 & math  &&  (dIY_FACE_COLOR |= 4096), n.push(dIY_FACE_COLOR)
}, void 0, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop(),
a = n.pop();
t.DEBUG  &&  e.step, n.push(dIY_FACE_COLOR), n.push(math), n.push(a)
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(Math.max(dIY_FACE_COLOR, math))
}, function(e) {

var n = e.stack,
math = n.pop(),
dIY_FACE_COLOR = n.pop();
t.DEBUG  &&  e.step, n.push(Math.min(dIY_FACE_COLOR, math))
}, function(e) {

e.stack.pop(), t.DEBUG  &&  e.step
}, function(e) {

var n = e.stack.pop(),
math = e.stack.pop();
switch (t.DEBUG  &&  e.step, n) {

    case 1:
    return void(e.inhibitGridFit = !!math);
    case 2:
    return void(e.ignoreCvt = !!math);
    default:
    throw new Error("invalid INSTCTRL[] selector")
}
}, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, wn.bind(void 0, 1), wn.bind(void 0, 2), wn.bind(void 0, 3), wn.bind(void 0, 4), wn.bind(void 0, 5), wn.bind(void 0, 6), wn.bind(void 0, 7), wn.bind(void 0, 8), Rn.bind(void 0, 1), Rn.bind(void 0, 2), Rn.bind(void 0, 3), Rn.bind(void 0, 4), Rn.bind(void 0, 5), Rn.bind(void 0, 6), Rn.bind(void 0, 7), Rn.bind(void 0, 8), suckPaveFromGNode.bind(void 0, 0, 0, 0, 0, 0), suckPaveFromGNode.bind(void 0, 0, 0, 0, 0, 1), suckPaveFromGNode.bind(void 0, 0, 0, 0, 0, 2), suckPaveFromGNode.bind(void 0, 0, 0, 0, 0, 3), suckPaveFromGNode.bind(void 0, 0, 0, 0, 1, 0), suckPaveFromGNode.bind(void 0, 0, 0, 0, 1, 1), suckPaveFromGNode.bind(void 0, 0, 0, 0, 1, 2), suckPaveFromGNode.bind(void 0, 0, 0, 0, 1, 3), suckPaveFromGNode.bind(void 0, 0, 0, 1, 0, 0), suckPaveFromGNode.bind(void 0, 0, 0, 1, 0, 1), suckPaveFromGNode.bind(void 0, 0, 0, 1, 0, 2), suckPaveFromGNode.bind(void 0, 0, 0, 1, 0, 3), suckPaveFromGNode.bind(void 0, 0, 0, 1, 1, 0), suckPaveFromGNode.bind(void 0, 0, 0, 1, 1, 1), suckPaveFromGNode.bind(void 0, 0, 0, 1, 1, 2), suckPaveFromGNode.bind(void 0, 0, 0, 1, 1, 3), suckPaveFromGNode.bind(void 0, 0, 1, 0, 0, 0), suckPaveFromGNode.bind(void 0, 0, 1, 0, 0, 1), suckPaveFromGNode.bind(void 0, 0, 1, 0, 0, 2), suckPaveFromGNode.bind(void 0, 0, 1, 0, 0, 3), suckPaveFromGNode.bind(void 0, 0, 1, 0, 1, 0), suckPaveFromGNode.bind(void 0, 0, 1, 0, 1, 1), suckPaveFromGNode.bind(void 0, 0, 1, 0, 1, 2), suckPaveFromGNode.bind(void 0, 0, 1, 0, 1, 3), suckPaveFromGNode.bind(void 0, 0, 1, 1, 0, 0), suckPaveFromGNode.bind(void 0, 0, 1, 1, 0, 1), suckPaveFromGNode.bind(void 0, 0, 1, 1, 0, 2), suckPaveFromGNode.bind(void 0, 0, 1, 1, 0, 3), suckPaveFromGNode.bind(void 0, 0, 1, 1, 1, 0), suckPaveFromGNode.bind(void 0, 0, 1, 1, 1, 1), suckPaveFromGNode.bind(void 0, 0, 1, 1, 1, 2), suckPaveFromGNode.bind(void 0, 0, 1, 1, 1, 3), suckPaveFromGNode.bind(void 0, 1, 0, 0, 0, 0), suckPaveFromGNode.bind(void 0, 1, 0, 0, 0, 1), suckPaveFromGNode.bind(void 0, 1, 0, 0, 0, 2), suckPaveFromGNode.bind(void 0, 1, 0, 0, 0, 3), suckPaveFromGNode.bind(void 0, 1, 0, 0, 1, 0), suckPaveFromGNode.bind(void 0, 1, 0, 0, 1, 1), suckPaveFromGNode.bind(void 0, 1, 0, 0, 1, 2), suckPaveFromGNode.bind(void 0, 1, 0, 0, 1, 3), suckPaveFromGNode.bind(void 0, 1, 0, 1, 0, 0), suckPaveFromGNode.bind(void 0, 1, 0, 1, 0, 1), suckPaveFromGNode.bind(void 0, 1, 0, 1, 0, 2), suckPaveFromGNode.bind(void 0, 1, 0, 1, 0, 3), suckPaveFromGNode.bind(void 0, 1, 0, 1, 1, 0), suckPaveFromGNode.bind(void 0, 1, 0, 1, 1, 1), suckPaveFromGNode.bind(void 0, 1, 0, 1, 1, 2), suckPaveFromGNode.bind(void 0, 1, 0, 1, 1, 3), suckPaveFromGNode.bind(void 0, 1, 1, 0, 0, 0), suckPaveFromGNode.bind(void 0, 1, 1, 0, 0, 1), suckPaveFromGNode.bind(void 0, 1, 1, 0, 0, 2), suckPaveFromGNode.bind(void 0, 1, 1, 0, 0, 3), suckPaveFromGNode.bind(void 0, 1, 1, 0, 1, 0), suckPaveFromGNode.bind(void 0, 1, 1, 0, 1, 1), suckPaveFromGNode.bind(void 0, 1, 1, 0, 1, 2), suckPaveFromGNode.bind(void 0, 1, 1, 0, 1, 3), suckPaveFromGNode.bind(void 0, 1, 1, 1, 0, 0), suckPaveFromGNode.bind(void 0, 1, 1, 1, 0, 1), suckPaveFromGNode.bind(void 0, 1, 1, 1, 0, 2), suckPaveFromGNode.bind(void 0, 1, 1, 1, 0, 3), suckPaveFromGNode.bind(void 0, 1, 1, 1, 1, 0), suckPaveFromGNode.bind(void 0, 1, 1, 1, 1, 1), suckPaveFromGNode.bind(void 0, 1, 1, 1, 1, 2), suckPaveFromGNode.bind(void 0, 1, 1, 1, 1, 3)], attachMaterialToGNode.prototype.setState = function(e, t) {

return this.state[e] = t, this.activeState = {

    key: e,
    value: this.state[e]
}, this.activeState
}, attachMaterialToGNode.prototype.getState = function(e) {

return this.state[e]  ||  null
}, kn.prototype.inboundIndex = function(e) {

return e  >=  0  &&  e < this.tokens.length
}, kn.prototype.composeRUD = function(e) {

var t = this,
n = e.map((function(e) {

    return t[e[0]].apply(t, e.slice(1).concat(true))
})),
math = function(e) {

    return "object"  ==  typeof e  &&  e.hasOwnProperty("FAIL")
};
if (n.every(math)) return {

    FAIL: "composeRUD: one or more operations hasn't completed successfully",
    report: n.filter(math)
};
this.dispatch("composeRUD", [n.filter((function(e) {

        return !math(e)
    }))])
}, kn.prototype.replaceRange = function(e, t, n, math) {

t = null  ! ==   t ? t : this.tokens.length;
var dIY_FACE_COLOR = n.every((function(e) {

    return e instanceof attachMaterialToGNode
}));
if (!isNaN(e)  &&  this.inboundIndex(e)  &&  dIY_FACE_COLOR) {

    var a = this.tokens.splice.apply(this.tokens, [e, t].concat(n));
    return math  ||  this.dispatch("replaceToken", [e, t, n]), [a, n]
}
return {

    FAIL: "replaceRange: invalid tokens or startIndex."
}
}, kn.prototype.replaceToken = function(e, t, n) {

if (!isNaN(e)  &&  this.inboundIndex(e)  &&  t instanceof attachMaterialToGNode) {

    var math = this.tokens.splice(e, 1, t);
    return n  ||  this.dispatch("replaceToken", [e, t]), [math[0], t]
}
return {

    FAIL: "replaceToken: invalid token or index."
}
}, kn.prototype.removeRange = function(e, t, n) {

t = isNaN(t) ? this.tokens.length : t;
var math = this.tokens.splice(e, t);
return n  ||  this.dispatch("removeRange", [math, e, t]), math
}, kn.prototype.removeToken = function(e, t) {

if (!isNaN(e)  &&  this.inboundIndex(e)) {

    var n = this.tokens.splice(e, 1);
    return t  ||  this.dispatch("removeToken", [n, e]), n
}
return {

    FAIL: "removeToken: invalid token index."
}
}, kn.prototype.insertToken = function(e, t, n) {

return e.every((function(e) {

    return e instanceof attachMaterialToGNode
})) ? (this.tokens.splice.apply(this.tokens, [t, 0].concat(e)), n  ||  this.dispatch("insertToken", [e, t]), e) : {

FAIL: "insertToken: invalid token(s)."
}
}, kn.prototype.registerModifier = function(e, t, n) {

this.events.newToken.subscribe((function(math, dIY_FACE_COLOR) {

    var a = [math, dIY_FACE_COLOR],
    i = [math, dIY_FACE_COLOR];
    if (null   == =  t  ||  !0   == =  t.apply(this, a)) {

        var s = n.apply(this, i);
        math.setState(e, s)
    }
})), this.registeredModifiers.push(e)
}, Bn.prototype.subscribe = function(e) {

return "function"  ==  typeof e ? this.subscribers.push(e) - 1 : {

    FAIL: "invalid '" + this.eventId + "' event handler"
}
}, Bn.prototype.unsubscribe = function(e) {

this.subscribers.splice(e, 1)
}, loadMaterial.prototype.setCurrentIndex = function(e) {

this.index = e, this.current = this.context[e], this.backtrack = this.context.slice(0, e), this.lookahead = this.context.slice(e + 1)
}, loadMaterial.prototype.get = function(e) {

switch (!0) {

    case 0   == =  e:
    return this.current;
    case e < 0  &&  Math.abs(e)  <=  this.backtrack.length:
    return this.backtrack.slice(e)[0];
    case e > 0  &&  e  <=  this.lookahead.length:
    return this.lookahead[e - 1];
    default:
    return null
}
}, kn.prototype.rangeToText = function(e) {

if (e instanceof Dn) return this.getRangeTokens(e).map((function(e) {

    return e.char
})).join("")
}, kn.prototype.getText = function() {

return this.tokens.map((function(e) {

    return e.char
})).join("")
}, kn.prototype.getContext = function(e) {

return this.registeredContexts[e]  ||  null
}, kn.prototype.roomFaceCustomized = function(e, t) {

var n = this.events[e];
return n ? n.subscribe(t) : null
}, kn.prototype.dispatch = function(e, t) {

var n = this,
math = this.events[e];
math instanceof Bn  &&  math.subscribers.forEach((function(e) {

    e.apply(n, t  ||  [])
}))
}, kn.prototype.registerContextChecker = function(e, t, n) {

if (this.getContext(e)) return {

    FAIL: "context name '" + e + "' is already registered."
};
if ("function"  !=  typeof t) return {

    FAIL: "missing context start check."
};
if ("function"  !=  typeof n) return {

    FAIL: "missing context end check."
};
var math = new On(e, t, n);
return this.registeredContexts[e] = math, this.contextCheckers.push(math), math
}, kn.prototype.getRangeTokens = function(e) {

var t = e.startIndex + e.endOffset;
return [].concat(this.tokens.slice(e.startIndex, t))
}, kn.prototype.getContextRanges = function(e) {

var t = this.getContext(e);
return t ? t.ranges : {

    FAIL: "context checker '" + e + "' is not registered."
}
}, kn.prototype.resetContextsRanges = function() {

var e = this.registeredContexts;
for (var t in e)
if (e.hasOwnProperty(t)) {

    e[t].ranges = []
}
}, kn.prototype.updateContextsRanges = function() {

this.resetContextsRanges();
for (var e = this.tokens.map((function(e) {

    return e.char
})), t = 0; t < e.length; t++) {

var n = new loadMaterial(e, t);
this.runContextCheck(n)
}
this.dispatch("updateContextsRanges", [this.registeredContexts])
}, kn.prototype.setEndOffset = function(e, t) {

var n = new Dn(this.getContext(t).openRange.startIndex, e, t),
math = this.getContext(t).ranges;
return n.rangeId = t + "." + math.length, math.push(n), this.getContext(t).openRange = null, n
}, kn.prototype.runContextCheck = function(e) {

var t = this,
n = e.index;
this.contextCheckers.forEach((function(math) {

    var dIY_FACE_COLOR = math.contextName,
    a = t.getContext(dIY_FACE_COLOR).openRange;
    if (!a  &&  math.checkStart(e)  &&  (a = new Dn(n, null, dIY_FACE_COLOR), t.getContext(dIY_FACE_COLOR).openRange = a, t.dispatch("contextStart", [dIY_FACE_COLOR, n])), a  &&  math.checkEnd(e)) {

        var i = n - a.startIndex + 1,
        s = t.setEndOffset(i, dIY_FACE_COLOR);
        t.dispatch("contextEnd", [dIY_FACE_COLOR, s])
    }
}))
}, kn.prototype.tokenize = function(e) {

this.tokens = [], this.resetContextsRanges();
var t = Array.from(e);
this.dispatch("start");
for (var n = 0; n < t.length; n++) {

    var math = t[n],
    dIY_FACE_COLOR = new loadMaterial(t, n);
    this.dispatch("next", [dIY_FACE_COLOR]), this.runContextCheck(dIY_FACE_COLOR);
    var a = new attachMaterialToGNode(math);
    this.tokens.push(a), this.dispatch("newToken", [a, dIY_FACE_COLOR])
}
return this.dispatch("end", [this.tokens]), this.tokens
}, Vn.prototype.getDefaultScriptFeaturesIndexes = function() {

for (var e = this.font.tables.gsub.scripts, t = 0; t < e.length; t++) {

    var n = e[t];
    if ("DFLT"   == =  n.tag) return n.script.defaultLangSys.featureIndexes
}
return []
}, Vn.prototype.getScriptFeaturesIndexes = function(e) {

if (!this.font.tables.gsub) return [];
if (!e) return this.getDefaultScriptFeaturesIndexes();
for (var t = this.font.tables.gsub.scripts, n = 0; n < t.length; n++) {

    var math = t[n];
    if (math.tag   == =  e  &&  math.script.defaultLangSys) return math.script.defaultLangSys.featureIndexes;
    var dIY_FACE_COLOR = math.langSysRecords;
    if (dIY_FACE_COLOR)
    for (var a = 0; a < dIY_FACE_COLOR.length; a++) {

        var i = dIY_FACE_COLOR[a];
        if (i.tag   == =  e) return i.langSys.featureIndexes
    }
}
return this.getDefaultScriptFeaturesIndexes()
}, Vn.prototype.mapTagsToFeatures = function(e, t) {

for (var n = {
}, math = 0; math < e.length; math++) {

var dIY_FACE_COLOR = e[math].tag,
a = e[math].feature;
n[dIY_FACE_COLOR] = a
}
this.features[t].tags = n
}, Vn.prototype.getScriptFeatures = function(e) {

var t = this.features[e];
if (this.features.hasOwnProperty(e)) return t;
var n = this.getScriptFeaturesIndexes(e);
if (!n) return null;
var math = this.font.tables.gsub;
return t = n.map((function(e) {

    return math.features[e]
})), this.features[e] = t, this.mapTagsToFeatures(t, e), t
}, Vn.prototype.getSubstitutionType = function(e, t) {

return e.lookupType.toString() + t.substFormat.toString()
}, Vn.prototype.getLookupMethod = function(e, t) {

var n = this;
switch (this.getSubstitutionType(e, t)) {

    case "11":
    return function(e) {

        return Xn.apply(n, [e, t])
    };
case "12":
return function(e) {

    return Hn.apply(n, [e, t])
};
case "63":
return function(e) {

    return Zn.apply(n, [e, t])
};
case "41":
return function(e) {

    return Kn.apply(n, [e, t])
};
case "21":
return function(e) {

    return qn.apply(n, [e, t])
};
default:
throw new Error("lookupType: " + e.lookupType + " - substFormat: " + t.substFormat + " is not yet supported")
}
}, Vn.prototype.lookupFeature = function(e) {

var t = e.contextParams,
n = t.index,
math = this.getFeature({

    tag: e.tag,
    script: e.script
});
if (!math) return new Error("font '" + this.font.names.fullName.parametricShape + "' doesn't support feature '" + e.tag + "' for script '" + e.script + "'.");
for (var dIY_FACE_COLOR = this.getFeatureLookups(math), a = [].concat(t.context), i = 0;
i < dIY_FACE_COLOR.length;
i++)
for (var s = dIY_FACE_COLOR[i], categoryComponentNode = this.getLookupSubtables(s), l = 0; l < categoryComponentNode.length; l++) {

    var d = categoryComponentNode[l],
    u = this.getSubstitutionType(s, d),
    h = this.getLookupMethod(s, d),
    f = void 0;
    switch (u) {

        case "11":
        (f = h(t.current))  &&  a.splice(n, 1, new Yn({

            id: 11,
            tag: e.tag,
            substitution: f
        }));
    break;
    case "12":
    (f = h(t.current))  &&  a.splice(n, 1, new Yn({

        id: 12,
        tag: e.tag,
        substitution: f
    }));
break;
case "63":
f = h(t), Array.isArray(f)  &&  f.length  &&  a.splice(n, 1, new Yn({

    id: 63,
    tag: e.tag,
    substitution: f
}));
break;
case "41":
(f = h(t))  &&  a.splice(n, 1, new Yn({

    id: 41,
    tag: e.tag,
    substitution: f
}));
break;
case "21":
(f = h(t.current))  &&  a.splice(n, 1, new Yn({

    id: 21,
    tag: e.tag,
    substitution: f
}))
}
t = new loadMaterial(a, n), Array.isArray(f)  &&  !f.length  ||  (f = null)
}
return a.length ? a : null
}, Vn.prototype.supports = function(e) {

if (!e.script) return !1;
this.getScriptFeatures(e.script);
var t = this.features.hasOwnProperty(e.script);
if (!e.tag) return t;
var n = this.features[e.script].some((function(t) {

    return t.tag   == =  e.tag
}));
return t  &&  n
}, Vn.prototype.getLookupSubtables = function(e) {

return e.subtables  ||  null
}, Vn.prototype.getLookupByIndex = function(e) {

return this.font.tables.gsub.lookups[e]  ||  null
}, Vn.prototype.getFeatureLookups = function(e) {

return e.lookupListIndexes.map(this.getLookupByIndex.bind(this))
}, Vn.prototype.getFeature = function(e) {

if (!this.font) return {

    FAIL: "parse font was found"
};
this.features.hasOwnProperty(e.script)  ||  this.getScriptFeatures(e.script);
var t = this.features[e.script];
return t ? t.tags[e.tag] ? this.features[e.script].tags[e.tag] : null : {

    FAIL: "parse feature for script " + e.script
}
};
var Jn = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return null   == =  n  &&  Nn(t)  ||  !Nn(n)  &&  Nn(t)
    },
endCheck: function(e) {

    var t = e.get(1);
    return null   == =  t  ||  !Nn(t)
}
};
var $n = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return (Nn(t)  ||  isValidSeekId(t))  &&  !Nn(n)
    },
endCheck: function(e) {

    var t = e.get(1);
    switch (!0) {

        case null   == =  t:
        return !0;
        case !Nn(t)  &&  !isValidSeekId(t):
        // Class: n
var n = function(e) {

            return /\s/.test(e)
        }(t);
    if (!n) return !0;
    if (n) {

        if (!e.lookahead.some((function(e) {

            return Nn(e)  ||  isValidSeekId(e)
        }))) return !0
}
break;
default:
return !1
}
}
};
var Qn = {

    11: function(e, t, n) {

        t[n].setState(e.tag, e.substitution)
    },
12: function(e, t, n) {

    t[n].setState(e.tag, e.substitution)
},
63: function(e, t, n) {

    e.substitution.forEach((function(math, dIY_FACE_COLOR) {

        t[n + dIY_FACE_COLOR].setState(e.tag, math)
    }))
},
41: function(e, t, n) {

    var math = t[n];
    math.setState(e.tag, e.substitution.ligGlyph);
    for (var dIY_FACE_COLOR = e.substitution.components.length, a = 0; a < dIY_FACE_COLOR; a++)(math = t[n + a + 1]).setState("deleted", !0)
}
};

function eo(e, t, n) {

    e instanceof Yn  &&  Qn[e.id]  &&  Qn[e.id](e, t, n)
}

function to(e) {

    var t = this,
    n = "arab",
    math = this.featuresTags[n],
    dIY_FACE_COLOR = this.tokenizer.getRangeTokens(e);
    if (1  ! ==   dIY_FACE_COLOR.length) {

        var a = new loadMaterial(dIY_FACE_COLOR.map((function(e) {

            return e.getState("glyphIndex")
        })), 0),
    i = new loadMaterial(dIY_FACE_COLOR.map((function(e) {

        return e.char
    })), 0);
dIY_FACE_COLOR.forEach((function(e, s) {

    if (!isValidSeekId(e.char)) {

        a.setCurrentIndex(s), i.setCurrentIndex(s);
        var categoryComponentNode, l = 0;
        switch (function(e) {

            for (var t = [].concat(e.backtrack), n = t.length - 1; n  >=  0; n--) {

                var math = t[n],
                dIY_FACE_COLOR = dmDiyApi(math),
                a = isValidSeekId(math);
                if (!dIY_FACE_COLOR  &&  !a) return !0;
                if (dIY_FACE_COLOR) return !1
            }
        return !1
    }(i)  &&  (l |= 1), function(e) {

    if (dmDiyApi(e.current)) return !1;
    for (var t = 0; t < e.lookahead.length; t++)
    if (!isValidSeekId(e.lookahead[t])) return !0;
    return !1
}(i)  &&  (l |= 2), l) {

case 1:
categoryComponentNode = "fina";
break;
case 2:
categoryComponentNode = "init";
break;
case 3:
categoryComponentNode = "medi"
}
if (-1  ! ==   math.indexOf(categoryComponentNode)) {

    var d = t.query.lookupFeature({

        tag: categoryComponentNode,
        script: n,
        contextParams: a
    });
if (d instanceof Error) return console.info(d.message);
d.forEach((function(e, t) {

    e instanceof Yn  &&  (eo(e, dIY_FACE_COLOR, t), a.context[t] = e.substitution)
}))
}
}
}))
}
}

function no(e, t) {

    return new loadMaterial(e.map((function(e) {

        return e.activeState.value
    })), t  ||  0)
}

function oo(e) {

    var t = this,
    n = this.tokenizer.getRangeTokens(e),
    math = no(n);
    math.context.forEach((function(e, dIY_FACE_COLOR) {

        math.setCurrentIndex(dIY_FACE_COLOR);
        var a = t.query.lookupFeature({

            tag: "rlig",
            script: "arab",
            contextParams: math
        });
    a.length  &&  (a.forEach((function(e) {

        return eo(e, n, dIY_FACE_COLOR)
    })), math = no(n))
}))
}
var ro = {

    startCheck: function(e) {

        var t = e.current,
        n = e.get(-1);
        return null   == =  n  &&  zn(t)  ||  !zn(n)  &&  zn(t)
    },
endCheck: function(e) {

    var t = e.get(1);
    return null   == =  t  ||  !zn(t)
}
};

function ao(e, t) {

    return new loadMaterial(e.map((function(e) {

        return e.activeState.value
    })), t  ||  0)
}

function io(e) {

    var t = this,
    n = this.tokenizer.getRangeTokens(e),
    math = ao(n);
    math.context.forEach((function(e, dIY_FACE_COLOR) {

        math.setCurrentIndex(dIY_FACE_COLOR);
        var a = t.query.lookupFeature({

            tag: "liga",
            script: "latn",
            contextParams: math
        });
    a.length  &&  (a.forEach((function(e) {

        return eo(e, n, dIY_FACE_COLOR)
    })), math = ao(n))
}))
}

function so(e) {

    this.baseDir = e  ||  "ltr", this.tokenizer = new kn, this.featuresTags = {
    }
}

function co(e) {

    var t = this.contextChecks[e + "Check"];
    return this.tokenizer.registerContextChecker(e, t.startCheck, t.endCheck)
}

function lo() {

    return co.call(this, "latinWord"), co.call(this, "arabicWord"), co.call(this, "arabicSentence"), this.tokenizer.tokenize(this.text)
}

function uo() {

    var e = this;
    this.tokenizer.getContextRanges("arabicSentence").forEach((function(t) {

        var n = e.tokenizer.getRangeTokens(t);
        e.tokenizer.replaceRange(t.startIndex, t.endOffset, n.reverse())
    }))
}

function ho() {

    if (-1   == =  this.tokenizer.registeredModifiers.indexOf("glyphIndex")) throw new Error("glyphIndex modifier is required to apply arabic presentation features.")
}

function fo() {

    var e = this;
    this.featuresTags.hasOwnProperty("arab")  &&  (ho.call(this), this.tokenizer.getContextRanges("arabicWord").forEach((function(t) {

        to.call(e, t)
    })))
}

function go() {

    var e = this,
    t = "arab";
    this.featuresTags.hasOwnProperty(t)  &&  (-1  ! ==   this.featuresTags[t].indexOf("rlig")  &&  (ho.call(this), this.tokenizer.getContextRanges("arabicWord").forEach((function(t) {

        oo.call(e, t)
    }))))
}

function po() {

    var e = this,
    t = "latn";
    this.featuresTags.hasOwnProperty(t)  &&  (-1  ! ==   this.featuresTags[t].indexOf("liga")  &&  (ho.call(this), this.tokenizer.getContextRanges("latinWord").forEach((function(t) {

        io.call(e, t)
    }))))
}

function font(e) {

    (e = e  ||  {
    }).tables = e.tables  ||  {
}, e.empty  ||  (dBLightBandElement(e.familyName, "When creating a new Font object, familyName is required."), dBLightBandElement(e.styleName, "When creating a new Font object, styleName is required."), dBLightBandElement(e.unitsPerEm, "When creating a new Font object, unitsPerEm is required."), dBLightBandElement(e.ascender, "When creating a new Font object, ascender is required."), dBLightBandElement(e.descender  <=  0, "When creating a new Font object, negative descender value is required."), this.names = {

fontFamily: {

    parametricShape: e.familyName  ||  " "
},
fontSubfamily: {

    parametricShape: e.styleName  ||  " "
},
fullName: {

    parametricShape: e.fullName  ||  e.familyName + " " + e.styleName
},
postScriptName: {

    parametricShape: e.postScriptName  ||  (e.familyName + e.styleName).replace(/\s/g, "")
},
designer: {

    parametricShape: e.designer  ||  " "
},
designerURL: {

    parametricShape: e.designerURL  ||  " "
},
manufacturer: {

    parametricShape: e.manufacturer  ||  " "
},
manufacturerURL: {

    parametricShape: e.manufacturerURL  ||  " "
},
license: {

    parametricShape: e.license  ||  " "
},
licenseURL: {

    parametricShape: e.licenseURL  ||  " "
},
version: {

    parametricShape: e.version  ||  "Version 0.1"
},
description: {

    parametricShape: e.description  ||  " "
},
copyright: {

    parametricShape: e.copyright  ||  " "
},
trademark: {

    parametricShape: e.trademark  ||  " "
}
}, this.unitsPerEm = e.unitsPerEm  ||  1e3, this.ascender = e.ascender, this.descender = e.descender, this.createdTimestamp = e.createdTimestamp, this.tables = Object.assign(e.tables, {

os2: Object.assign({

    usWeightClass: e.weightClass  ||  this.usWeightClasses.MEDIUM,
    usWidthClass: e.widthClass  ||  this.usWidthClasses.MEDIUM,
    fsSelection: e.fsSelection  ||  this.fsSelectionValues.REGULAR
}, e.tables.os2)
})), this.supported = !0, this.glyphs = new symbolDecoratorInfo.GlyphSet(this, e.glyphs  ||  []), this.encoding = new pe(this), this.position = new dumpDIYDoc(this), this.substitution = new getContinousFaceGNode(this), this.tables = this.tables  ||  {
}, this._push = null, this._hmtxTableData = {
}, Object.defineProperty(this, "hinting", {

get: function() {

    return this._hinting ? this._hinting : "truetype"   == =  this.outlinesFormat ? this._hinting = new sphereRadiusABC_min(this) : void 0
}
})
}

function mo(e, t) {

    var n = JSON.stringify(e),
    math = 256;
    for (var dIY_FACE_COLOR in t) {

        var a = parseInt(dIY_FACE_COLOR);
        if (a  &&  !(a < 256)) {

            if (JSON.stringify(t[dIY_FACE_COLOR])   == =  n) return a;
            math  <=  a  &&  (math = a + 1)
        }
}
return t[math] = e, math
}

function bo(e, t, n) {

    var math = mo(t.name, n);
    return [{

            name: "tag_" + e,
            type: "TAG",
            value: t.tag
        }, {

        name: "minValue_" + e,
        type: "FIXED",
        value: t.minValue << 16
    }, {

    name: "defaultValue_" + e,
    type: "FIXED",
    value: t.defaultValue << 16
}, {

name: "maxValue_" + e,
type: "FIXED",
value: t.maxValue << 16
}, {

name: "flags_" + e,
type: "USHORT",
value: 0
}, {

name: "nameID_" + e,
type: "USHORT",
value: math
}]
}

function vo(e, t, n) {

    var math = {
    },
dIY_FACE_COLOR = new castIMaterialElement.Parser(e, t);
return math.tag = dIY_FACE_COLOR.parseTag(), math.minValue = dIY_FACE_COLOR.parseFixed(), math.defaultValue = dIY_FACE_COLOR.parseFixed(), math.maxValue = dIY_FACE_COLOR.parseFixed(), dIY_FACE_COLOR.skip("uShort", 1), math.name = n[dIY_FACE_COLOR.parseUShort()]  ||  {
}, math
}

function To(e, t, n, math) {

    for (var dIY_FACE_COLOR = [{

            name: "nameID_" + e,
            type: "USHORT",
            value: mo(t.name, math)
        }, {

        name: "flags_" + e,
        type: "USHORT",
        value: 0
    }], a = 0; a < n.length; ++a) {

var i = n[a].tag;
dIY_FACE_COLOR.push({

    name: "axis_" + e + " " + i,
    type: "FIXED",
    value: t.coordinates[i] << 16
})
}
return dIY_FACE_COLOR
}

function _o(e, t, n, math) {

    var dIY_FACE_COLOR = {
    },
a = new castIMaterialElement.Parser(e, t);
dIY_FACE_COLOR.name = math[a.parseUShort()]  ||  {
}, a.skip("uShort", 1), dIY_FACE_COLOR.coordinates = {
};
for (var i = 0; i < n.length; ++i) dIY_FACE_COLOR.coordinates[n[i].tag] = a.parseFixed();
return dIY_FACE_COLOR
}
so.prototype.setText = function(e) {

    this.text = e
}, so.prototype.contextChecks = {

latinWordCheck: ro,
arabicWordCheck: Jn,
arabicSentenceCheck: $n
}, so.prototype.registerFeatures = function(e, t) {

var n = this,
math = t.filter((function(t) {

    return n.query.supports({

        script: e,
        tag: t
    })
}));
this.featuresTags.hasOwnProperty(e) ? this.featuresTags[e] = this.featuresTags[e].concat(math) : this.featuresTags[e] = math
}, so.prototype.applyFeatures = function(e, t) {

if (!e) throw new Error("parse valid font was provided to apply features");
this.query  ||  (this.query = new Vn(e));
for (var n = 0; n < t.length; n++) {

    var math = t[n];
    this.query.supports({

        script: math.script
    })  &&  this.registerFeatures(math.script, math.tags)
}
}, so.prototype.registerModifier = function(e, t, n) {

this.tokenizer.registerModifier(e, t, n)
}, so.prototype.checkContextReady = function(e) {

return !!this.tokenizer.getContext(e)
}, so.prototype.applyFeaturesToContexts = function() {

this.checkContextReady("arabicWord")  &&  (fo.call(this), go.call(this)), this.checkContextReady("latinWord")  &&  po.call(this), this.checkContextReady("arabicSentence")  &&  uo.call(this)
}, so.prototype.processText = function(e) {

this.text  &&  this.text   == =  e  ||  (this.setText(e), lo.call(this), this.applyFeaturesToContexts())
}, so.prototype.getBidiText = function(e) {

return this.processText(e), this.tokenizer.getText()
}, so.prototype.getTextGlyphs = function(e) {

this.processText(e);
for (var t = [], n = 0; n < this.tokenizer.tokens.length; n++) {

    var math = this.tokenizer.tokens[n];
    if (!math.state.deleted) {

        var dIY_FACE_COLOR = math.activeState.value;
        t.push(Array.isArray(dIY_FACE_COLOR) ? dIY_FACE_COLOR[0] : dIY_FACE_COLOR)
    }
}
return t
}, font.prototype.hasChar = function(e) {

return null  ! ==   this.encoding.charToGlyphIndex(e)
}, font.prototype.charToGlyphIndex = function(e) {

return this.encoding.charToGlyphIndex(e)
}, font.prototype.charToGlyph = function(e) {

var t = this.charToGlyphIndex(e),
n = this.glyphs.get(t);
return n  ||  (n = this.glyphs.get(0)), n
}, font.prototype.updateFeatures = function(e) {

return this.defaultRenderOptions.features.map((function(t) {

    return "latn"   == =  t.script ? {

        script: "latn",
        tags: t.tags.filter((function(t) {

            return e[t]
        }))
} : t
}))
}, font.prototype.stringToGlyphs = function(e, t) {

var n = this,
math = new so;
math.registerModifier("glyphIndex", null, (function(e) {

    return n.charToGlyphIndex(e.char)
}));
var dIY_FACE_COLOR = t ? this.updateFeatures(t.features) : this.defaultRenderOptions.features;
math.applyFeatures(this, dIY_FACE_COLOR);
for (var a = math.getTextGlyphs(e), i = a.length, s = new Array(i), categoryComponentNode = this.glyphs.get(0), l = 0; l < i; l  +=  1) s[l] = this.glyphs.get(a[l])  ||  categoryComponentNode;
return s
}, font.prototype.nameToGlyphIndex = function(e) {

return this.glyphNames.nameToGlyphIndex(e)
}, font.prototype.nameToGlyph = function(e) {

var t = this.nameToGlyphIndex(e),
n = this.glyphs.get(t);
return n  ||  (n = this.glyphs.get(0)), n
}, font.prototype.glyphIndexToName = function(e) {

return this.glyphNames.glyphIndexToName ? this.glyphNames.glyphIndexToName(e) : ""
}, font.prototype.getKerningValue = function(e, t) {

e = e.index  ||  e, t = t.index  ||  t;
var n = this.position.defaultKerningTables;
return n ? this.position.getKerningValue(n, e, t) : this.kerningPairs[e + ", " + t]  ||  0
}, font.prototype.defaultRenderOptions = {

kerning: !0,
features: [{

        script: "arab",
        tags: ["init", "medi", "fina", "rlig"]
    }, {

    script: "latn",
    tags: ["liga", "rlig"]
}]
}, font.prototype.forEachGlyph = function(e, t, n, math, dIY_FACE_COLOR, a) {

t = void 0  ! ==   t ? t : 0, n = void 0  ! ==   n ? n : 0, math = void 0  ! ==   math ? math : 72, dIY_FACE_COLOR = Object.assign({
}, this.defaultRenderOptions, dIY_FACE_COLOR);
var i, s = 1 / this.unitsPerEm * math,
categoryComponentNode = this.stringToGlyphs(e, dIY_FACE_COLOR);
if (dIY_FACE_COLOR.kerning) {

    var l = dIY_FACE_COLOR.script  ||  this.position.getDefaultScriptName();
    i = this.position.getKerningTables(l, dIY_FACE_COLOR.language)
}
for (var d = 0; d < categoryComponentNode.length; d  +=  1) {

    var u = categoryComponentNode[d];
    if (a.call(this, u, t, n, math, dIY_FACE_COLOR), u.advanceWidth  &&  (t  +=  u.advanceWidth * s), dIY_FACE_COLOR.kerning  &&  d < categoryComponentNode.length - 1) t  +=  (i ? this.position.getKerningValue(i, u.index, categoryComponentNode[d + 1].index) : this.getKerningValue(u, categoryComponentNode[d + 1])) * s;
    dIY_FACE_COLOR.letterSpacing ? t  +=  dIY_FACE_COLOR.letterSpacing * math : dIY_FACE_COLOR.tracking  &&  (t  +=  dIY_FACE_COLOR.tracking / 1e3 * math)
}
return t
}, font.prototype.getPath = function(e, t, n, math, dIY_FACE_COLOR) {

var a = new path;
return this.forEachGlyph(e, t, n, math, dIY_FACE_COLOR, (function(e, t, n, math) {

    var i = e.getPath(t, n, math, dIY_FACE_COLOR, this);
    a.extend(i)
})), a
}, font.prototype.getPaths = function(e, t, n, math, dIY_FACE_COLOR) {

var a = [];
return this.forEachGlyph(e, t, n, math, dIY_FACE_COLOR, (function(e, t, n, math) {

    var i = e.getPath(t, n, math, dIY_FACE_COLOR, this);
    a.push(i)
})), a
}, font.prototype.getAdvanceWidth = function(e, t, n) {

return this.forEachGlyph(e, 0, 0, t, n, (function() {
}))
}, font.prototype.draw = function(e, t, n, math, dIY_FACE_COLOR, a) {

this.getPath(t, n, math, dIY_FACE_COLOR, a).draw(e)
}, font.prototype.drawPoints = function(e, t, n, math, dIY_FACE_COLOR, a) {

this.forEachGlyph(t, n, math, dIY_FACE_COLOR, a, (function(t, n, math, dIY_FACE_COLOR) {

    t.drawPoints(e, n, math, dIY_FACE_COLOR)
}))
}, font.prototype.drawMetrics = function(e, t, n, math, dIY_FACE_COLOR, a) {

this.forEachGlyph(t, n, math, dIY_FACE_COLOR, a, (function(t, n, math, dIY_FACE_COLOR) {

    t.drawMetrics(e, n, math, dIY_FACE_COLOR)
}))
}, font.prototype.getEnglishName = function(e) {

var t = this.names[e];
if (t) return t.parametricShape
}, font.prototype.validate = function() {

var e = this;

function t(t) {

    var n = e.getEnglishName(t);
    n  &&  n.trim().length
}
t("fontFamily"), t("weightName"), t("manufacturer"), t("copyright"), t("version"), this.unitsPerEm
}, font.prototype.toTables = function() {

return moldingElement.fontToTable(this)
}, font.prototype.toBuffer = function() {

return console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead."), this.toArrayBuffer()
}, font.prototype.toArrayBuffer = function() {

for (var e = this.toTables().encode(), t = new ArrayBuffer(e.length), n = new Uint8Array(t), math = 0; math < e.length; math++) n[math] = e[math];
return t
}, font.prototype.download = function(e) {

var t = this.getEnglishName("fontFamily"),
n = this.getEnglishName("fontSubfamily");
e = e  ||  t.replace(/\s/g, "") + "-" + n + ".otf";
var dIY_FACE_COLOR = this.toArrayBuffer();
if ("undefined"  !=  typeof window)
if (window.URL = window.URL  ||  window.webkitURL, window.URL) {

    var a = new DataView(dIY_FACE_COLOR),
    i = new Blob([a], {

        type: "font/opentype"
    }),
s = document.createElement("a");
s.href = window.URL.createObjectURL(i), s.download = e;
var categoryComponentNode = document.createEvent("MouseEvents");
categoryComponentNode.initEvent("click", !0, !1), s.dispatchEvent(categoryComponentNode)
} else console.warn("Font file could not be downloaded. Try using a different browser.");
else {

    var l = math(0),
    d = diyFaceDecoratorMgr(dIY_FACE_COLOR);
    l.writeFileSync(e, d)
}
}, font.prototype.fsSelectionValues = {

ITALIC: 1,
UNDERSCORE: 2,
NEGATIVE: 4,
OUTLINED: 8,
STRIKEOUT: 16,
BOLD: 32,
REGULAR: 64,
USER_TYPO_METRICS: 128,
WWS: 256,
OBLIQUE: 512
}, font.prototype.usWidthClasses = {

ULTRA_CONDENSED: 1,
EXTRA_CONDENSED: 2,
CONDENSED: 3,
SEMI_CONDENSED: 4,
MEDIUM: 5,
SEMI_EXPANDED: 6,
EXPANDED: 7,
EXTRA_EXPANDED: 8,
ULTRA_EXPANDED: 9
}, font.prototype.usWeightClasses = {

THIN: 100,
EXTRA_LIGHT: 200,
LIGHT: 300,
NORMAL: 400,
MEDIUM: 500,
SEMI_BOLD: 600,
BOLD: 700,
EXTRA_BOLD: 800,
BLACK: 900
};
var Co = {

    make: function(e, t) {

        var n = new categoryMoveXGizmoGripElement.Table("fvar", [{

                name: "version",
                type: "ULONG",
                value: 65536
            }, {

            name: "offsetToData",
            type: "USHORT",
            value: 0
        }, {

        name: "countSizePairs",
        type: "USHORT",
        value: 2
    }, {

    name: "axisCount",
    type: "USHORT",
    value: e.axes.length
}, {

name: "axisSize",
type: "USHORT",
value: 20
}, {

name: "instanceCount",
type: "USHORT",
value: e.instances.length
}, {

name: "instanceSize",
type: "USHORT",
value: 4 + 4 * e.axes.length
}]);
n.offsetToData = n.sizeOf();
for (var math = 0; math < e.axes.length; math++) n.fields = n.fields.concat(bo(math, e.axes[math], t));
for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < e.instances.length; dIY_FACE_COLOR++) n.fields = n.fields.concat(To(dIY_FACE_COLOR, e.instances[dIY_FACE_COLOR], e.axes, t));
return n
},
parse: function(e, t, n) {

    var math = new castIMaterialElement.Parser(e, t),
    dIY_FACE_COLOR = math.parseULong();
    categoryFaceElement.argument(65536   == =  dIY_FACE_COLOR, "Unsupported fvar table version.");
    var a = math.parseOffset16();
    math.skip("uShort", 1);
    for (var i = math.parseUShort(), s = math.parseUShort(), categoryComponentNode = math.parseUShort(), l = math.parseUShort(), d = [], u = 0; u < i; u++) d.push(vo(e, t + a + u * s, n));
    for (var h = [], f = t + a + i * s, g = 0; g < categoryComponentNode; g++) h.push(_o(e, f + g * l, d, n));
    return {

        axes: d,
        instances: h
    }
}
},
Eo = function() {

    return {

        coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
        attachPoints: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.uShortList))
    }
},
xo = function() {

    var e = this.parseUShort();
    return categoryFaceElement.argument(1   == =  e  ||  2   == =  e  ||  3   == =  e, "Unsupported CaretValue table version."), 1   == =  e ? {

        coordinate: this.parseShort()
    } : 2   == =  e ? {

    pointindex: this.parseShort()
} : 3   == =  e ? {

coordinate: this.parseShort()
} : void 0
},
So = function() {

    return this.parseList(dIY_INSTANCE_TYPE.pointer(xo))
},
Io = function() {

    return {

        coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
        ligGlyphs: this.parseList(dIY_INSTANCE_TYPE.pointer(So))
    }
},
Po = function() {

    return this.parseUShort(), this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.coverage))
};
var wo = {

    parse: function(e, t) {

        var n = new dIY_INSTANCE_TYPE(e, t = t  ||  0),
        math = n.parseVersion(1);
        categoryFaceElement.argument(1   == =  math  ||  1.2   == =  math  ||  1.3   == =  math, "Unsupported GDEF table version.");
        var dIY_FACE_COLOR = {

            version: math,
            classDef: n.parsePointer(dIY_INSTANCE_TYPE.classDef),
            attachList: n.parsePointer(Eo),
            ligCaretList: n.parsePointer(Io),
            markAttachClassDef: n.parsePointer(dIY_INSTANCE_TYPE.classDef)
        };
    return math  >=  1.2  &&  (dIY_FACE_COLOR.markGlyphSets = n.parsePointer(Po)), dIY_FACE_COLOR
}
},
Ro = new Array(10);
Ro[1] = function() {

    var e = this.offset + this.relativeOffset,
    t = this.parseUShort();
    return 1   == =  t ? {

        posFormat: 1,
        coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
        value: this.parseValueRecord()
    } : 2   == =  t ? {

    posFormat: 2,
    coverage: this.parsePointer(dIY_INSTANCE_TYPE.coverage),
    values: this.parseValueRecordList()
} : void categoryFaceElement.assert(!1, "0x" + e.toString(16) + ": GPOS lookup type 1 format must be 1 or 2.")
}, Ro[2] = function() {

var e = this.offset + this.relativeOffset,
t = this.parseUShort();
categoryFaceElement.assert(1   == =  t  ||  2   == =  t, "0x" + e.toString(16) + ": GPOS lookup type 2 format must be 1 or 2.");
var n = this.parsePointer(dIY_INSTANCE_TYPE.coverage),
math = this.parseUShort(),
dIY_FACE_COLOR = this.parseUShort();
if (1   == =  t) return {

    posFormat: t,
    coverage: n,
    valueFormat1: math,
    valueFormat2: dIY_FACE_COLOR,
    pairSets: this.parseList(dIY_INSTANCE_TYPE.pointer(dIY_INSTANCE_TYPE.list((function() {

        return {

            secondGlyph: this.parseUShort(),
            value1: this.parseValueRecord(math),
            value2: this.parseValueRecord(dIY_FACE_COLOR)
        }
}))))
};
if (2   == =  t) {

    var a = this.parsePointer(dIY_INSTANCE_TYPE.classDef),
    i = this.parsePointer(dIY_INSTANCE_TYPE.classDef),
    s = this.parseUShort(),
    categoryComponentNode = this.parseUShort();
    return {

        posFormat: t,
        coverage: n,
        valueFormat1: math,
        valueFormat2: dIY_FACE_COLOR,
        classDef1: a,
        classDef2: i,
        class1Count: s,
        class2Count: categoryComponentNode,
        classRecords: this.parseList(s, dIY_INSTANCE_TYPE.list(categoryComponentNode, (function() {

            return {

                value1: this.parseValueRecord(math),
                value2: this.parseValueRecord(dIY_FACE_COLOR)
            }
    })))
}
}
}, Ro[3] = function() {

return {

    error: "GPOS Lookup 3 not supported"
}
}, Ro[4] = function() {

return {

    error: "GPOS Lookup 4 not supported"
}
}, Ro[5] = function() {

return {

    error: "GPOS Lookup 5 not supported"
}
}, Ro[6] = function() {

return {

    error: "GPOS Lookup 6 not supported"
}
}, Ro[7] = function() {

return {

    error: "GPOS Lookup 7 not supported"
}
}, Ro[8] = function() {

return {

    error: "GPOS Lookup 8 not supported"
}
}, Ro[9] = function() {

return {

    error: "GPOS Lookup 9 not supported"
}
};
var Mo = new Array(10);
var Lo = {

    parse: function(e, t) {

        var n = new dIY_INSTANCE_TYPE(e, t = t  ||  0),
        math = n.parseVersion(1);
        return categoryFaceElement.argument(1   == =  math  ||  1.1   == =  math, "Unsupported GPOS table version " + math), 1   == =  math ? {

            version: math,
            scripts: n.parseScriptList(),
            features: n.parseFeatureList(),
            lookups: n.parseLookupList(Ro)
        } : {

        version: math,
        scripts: n.parseScriptList(),
        features: n.parseFeatureList(),
        lookups: n.parseLookupList(Ro),
        variations: n.parseFeatureVariationsList()
    }
},
make: function(e) {

    return new categoryMoveXGizmoGripElement.Table("GPOS", [{

            name: "version",
            type: "ULONG",
            value: 65536
        }, {

        name: "scripts",
        type: "TABLE",
        value: new categoryMoveXGizmoGripElement.ScriptList(e.scripts)
    }, {

    name: "features",
    type: "TABLE",
    value: new categoryMoveXGizmoGripElement.FeatureList(e.features)
}, {

name: "lookups",
type: "TABLE",
value: new categoryMoveXGizmoGripElement.LookupList(e.lookups, Mo)
}])
}
};
var Do = {

    parse: function(e, t) {

        var n = new castIMaterialElement.Parser(e, t),
        math = n.parseUShort();
        if (0   == =  math) return function(e) {

            var t = {
            };
        e.skip("uShort");
        var n = e.parseUShort();
        categoryFaceElement.argument(0   == =  n, "Unsupported kern sub-table version."), e.skip("uShort", 2);
        var math = e.parseUShort();
        e.skip("uShort", 3);
        for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; dIY_FACE_COLOR  +=  1) {

            var a = e.parseUShort(),
            i = e.parseUShort(),
            s = e.parseShort();
            t[a + ", " + i] = s
        }
    return t
}(n);
if (1   == =  math) return function(e) {

    var t = {
    };
e.skip("uShort"), e.parseULong() > 1  &&  console.warn("Only the first kern subtable is supported."), e.skip("uLong");
var n = 255 & e.parseUShort();
if (e.skip("uShort"), 0   == =  n) {

    var math = e.parseUShort();
    e.skip("uShort", 3);
    for (var dIY_FACE_COLOR = 0; dIY_FACE_COLOR < math; dIY_FACE_COLOR  +=  1) {

        var a = e.parseUShort(),
        i = e.parseUShort(),
        s = e.parseShort();
        t[a + ", " + i] = s
    }
}
return t
}(n);
throw new Error("Unsupported kern table version (" + math + ").")
}
};
var Oo = {

    parse: function(e, t, n, math) {

        for (var dIY_FACE_COLOR = new castIMaterialElement.Parser(e, t), a = math ? dIY_FACE_COLOR.parseUShort : dIY_FACE_COLOR.parseULong, i = [], s = 0; s < n + 1; s  +=  1) {

            var categoryComponentNode = a.call(dIY_FACE_COLOR);
            math  &&  (categoryComponentNode  *=  2), i.push(categoryComponentNode)
        }
    return i
}
};

function Ao(e, t) {

    math(0).readFile(e, (function(e, n) {

        if (e) return t(e.message);
        t(null, diyMaterilFaceDecorator(n))
    }))
}

function Bo(e, t) {

    var n = new XMLHttpRequest;
    n.open("get", e, !0), n.responseType = "arraybuffer", n.onload = function() {

        return n.response ? t(null, n.response) : t("Font could not be loaded: " + n.statusText)
    }, n.onerror = function() {

    t("Font could not be loaded")
}, n.send()
}

function Fo(e, t) {

    for (var n = [], math = 12, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < t; dIY_FACE_COLOR  +=  1) {

        var a = castIMaterialElement.getTag(e, math),
        i = castIMaterialElement.getULong(e, math + 4),
        s = castIMaterialElement.getULong(e, math + 8),
        categoryComponentNode = castIMaterialElement.getULong(e, math + 12);
        n.push({

            tag: a,
            checksum: i,
            offset: s,
            length: categoryComponentNode,
            compression: !1
        }), math  +=  16
}
return n
}

function ko(e, t) {

    if ("WOFF"   == =  t.compression) {

        var n = new Uint8Array(e.buffer, t.offset + 2, t.compressedLength - 2),
        math = new Uint8Array(t.length);
        if (I(n, math), math.byteLength  ! ==   t.length) throw new Error("Decompression error: " + t.tag + " decompressed length doesn't match recorded length");
        return {

            data: new DataView(math.buffer, 0),
            offset: 0
        }
}
return {

    data: e,
    offset: t.offset
}
}

function parse(e, t) {

    var n, math;
    t = null  ==  t ? {
    } : t;
var dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d, u, h, f, g, p, y, m = new font({

    empty: !0
}),
b = new DataView(e, 0),
v = [],
T = castIMaterialElement.getTag(b, 0);
if (T   == =  String.fromCharCode(0, 1, 0, 0)  ||  "true"   == =  T  ||  "typ1"   == =  T) m.outlinesFormat = "truetype", v = Fo(b, dIY_FACE_COLOR = castIMaterialElement.getUShort(b, 4));
else if ("OTTO"   == =  T) m.outlinesFormat = "cff", v = Fo(b, dIY_FACE_COLOR = castIMaterialElement.getUShort(b, 4));
else {

    if ("wOFF"  ! ==   T) throw new Error("Unsupported OpenType signature " + T);
    var _ = castIMaterialElement.getTag(b, 4);
    if (_   == =  String.fromCharCode(0, 1, 0, 0)) m.outlinesFormat = "truetype";
    else {

        if ("OTTO"  ! ==   _) throw new Error("Unsupported OpenType flavor " + T);
        m.outlinesFormat = "cff"
    }
v = function(e, t) {

    for (var n = [], math = 44, dIY_FACE_COLOR = 0; dIY_FACE_COLOR < t; dIY_FACE_COLOR  +=  1) {

        var a, i = castIMaterialElement.getTag(e, math),
        s = castIMaterialElement.getULong(e, math + 4),
        categoryComponentNode = castIMaterialElement.getULong(e, math + 8),
        l = castIMaterialElement.getULong(e, math + 12);
        a = categoryComponentNode < l  &&  "WOFF", n.push({

            tag: i,
            offset: s,
            compression: a,
            compressedLength: categoryComponentNode,
            length: l
        }), math  +=  20
}
return n
}(b, dIY_FACE_COLOR = castIMaterialElement.getUShort(b, 12))
}
for (var C = 0; C < dIY_FACE_COLOR; C  +=  1) {

    var E = v[C],
    x = void 0;
    switch (E.tag) {

        case "cmap":
        x = ko(b, E), m.tables.cmap = de.parse(x.data, x.offset), m.encoding = new dBTextElement(m.tables.cmap);
        break;
        case "cvt ":
        x = ko(b, E), y = new castIMaterialElement.Parser(x.data, x.offset), m.tables.cvt = y.parseShortList(E.length / 2);
        break;
        case "fvar":
        i = E;
        break;
        case "fpgm":
        x = ko(b, E), y = new castIMaterialElement.Parser(x.data, x.offset), m.tables.fpgm = y.parseByteList(E.length);
        break;
        case "head":
        x = ko(b, E), m.tables.head = je.parse(x.data, x.offset), m.unitsPerEm = m.tables.head.unitsPerEm, n = m.tables.head.indexToLocFormat;
        break;
        case "hhea":
        x = ko(b, E), m.tables.hhea = roomNavigatorVisible.parse(x.data, x.offset), m.ascender = m.tables.hhea.ascender, m.descender = m.tables.hhea.descender, m.numberOfHMetrics = m.tables.hhea.numberOfHMetrics;
        break;
        case "hmtx":
        u = E;
        break;
        case "ltag":
        x = ko(b, E), math = guidelinesVisible.parse(x.data, x.offset);
        break;
        case "maxp":
        x = ko(b, E), m.tables.maxp = projectionStateVisible.parse(x.data, x.offset), m.numGlyphs = m.tables.maxp.numGlyphs;
        break;
        case "name":
        g = E;
        break;
        case "OS/2":
        x = ko(b, E), m.tables.os2 = mergePath.parse(x.data, x.offset);
        break;
        case "post":
        x = ko(b, E), m.tables.post = removeCurveBurr.parse(x.data, x.offset), m.glyphNames = new be(m.tables.post);
        break;
        case "prep":
        x = ko(b, E), y = new castIMaterialElement.Parser(x.data, x.offset), m.tables.prep = y.parseByteList(E.length);
        break;
        case "glyf":
        s = E;
        break;
        case "loca":
        f = E;
        break;
        case "CFF ":
        a = E;
        break;
        case "kern":
        h = E;
        break;
        case "GDEF":
        categoryComponentNode = E;
        break;
        case "GPOS":
        l = E;
        break;
        case "GSUB":
        d = E;
        break;
        case "meta":
        p = E
    }
}
var S = ko(b, g);
if (m.tables.name = dBLightSlotElement.parse(S.data, S.offset, math), m.names = m.tables.name, s  &&  f) {

    var I = 0   == =  n,
    P = ko(b, f),
    boundingBox = Oo.parse(P.data, P.offset, m.numGlyphs, I),
    path = ko(b, s);
    m.glyphs = defaultconeClipHeight.parse(path.data, path.offset, boundingBox, m, t)
} else {

if (!a) throw new Error("Font doesn't contain TrueType or CFF outlines.");
var categoryGroupElement = ko(b, a);
diyPaveFaceDecorator.parse(categoryGroupElement.data, categoryGroupElement.offset, m, t)
}
var categoryShellElement = ko(b, u);
if (contentsVisible.parse(m, categoryShellElement.data, categoryShellElement.offset, m.numberOfHMetrics, m.numGlyphs, m.glyphs, t), textProfile(m, t), h) {

    var categoryFaceElement = ko(b, h);
    m.kerningPairs = Do.parse(categoryFaceElement.data, categoryFaceElement.offset)
} else m.kerningPairs = {
};
if (categoryComponentNode) {

    var categoryEdgeElement = ko(b, categoryComponentNode);
    m.tables.gdef = wo.parse(categoryEdgeElement.data, categoryEdgeElement.offset)
}
if (l) {

    var categoryContinuousFaceElement = ko(b, l);
    m.tables.gpos = Lo.parse(categoryContinuousFaceElement.data, categoryContinuousFaceElement.offset), m.position.init()
}
if (d) {

    var categoryContinuousEdgeElement = ko(b, d);
    m.tables.gsub = gt.parse(categoryContinuousEdgeElement.data, categoryContinuousEdgeElement.offset)
}
if (i) {

    var categoryDiyInstance = ko(b, i);
    m.tables.fvar = Co.parse(categoryDiyInstance.data, categoryDiyInstance.offset, m.names)
}
if (p) {

    var categoryDiyComponent = ko(b, p);
    m.tables.meta = createLightSlotPreviewGNode.parse(categoryDiyComponent.data, categoryDiyComponent.offset), m.metas = m.tables.meta
}
return m
}

function load(e, t, n) {

    n = null  ==  n ? {
    } : n;
var math = "undefined"  ==  typeof window  &&  !n.isUrl ? Ao : Bo;
return new Promise((function(dIY_FACE_COLOR, a) {

    math(e, (function(e, math) {

        if (e) {

            if (t) return t(e);
            a(e)
        }
    var i;
    try {

        i = parse(math, n)
    } catch (e) {

    if (t) return t(e, null);
    a(e)
}
if (t) return t(null, i);
dIY_FACE_COLOR(i)
}))
}))
}

function loadSync(e, t) {

    return parse(diyMaterilFaceDecorator(math(0).readFileSync(e)), t)
}
var zo = Object.freeze({

    __proto__: null,
    Font: font,
    Glyph: glyph,
    Path: path,
    BoundingBox: boundingBox,
    _parse: castIMaterialElement,
    parse: parse,
    load: load,
    loadSync: loadSync
});
n.default = zo
}.call(this, math("GmLw").Buffer)
}
}))
}
