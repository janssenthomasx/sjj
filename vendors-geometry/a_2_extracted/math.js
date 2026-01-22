/**
 * Module: math
 * Original ID: /7QA
 * Exports: math, symbolDecoratorInfo, symbolFaceTag, INVALID_FILE, UserDataUE, InteractiveBrepElement, FaceElement, EdgeElement, ContinuousEdgeElement, ContinuousFaceElement, DIYElement, ShellElement, DiyComponent, DiyComponentNode, DiyInstance, DIY_INSTANCE_TYPE, symbolVisibleInEditor, symbolVisibleInstanceEditorRef, DiyMaterilFaceDecorator, DiyFaceDecoratorMgr, IFaceDecorator, DiyPaveFaceDecorator, DBTextElement, TextElement, DBDiyMaterilFaceDecorator, ParametricElement, MoldingElement, DBMoldingElement, LightSlotElement, LightBandElement, DBLightBandElement, MoldingElementBase, ParametricShape, DBParametricShape, PARAMETRIC_SHAPE_TYPE, coneRadiusAB_max, defaultConeRadiusAB, coneHeight_min, coneHeight_max, defaultConeHeight, coneClipHeight_min, coneClipHeight_max, defaultconeClipHeight, sphereRadiusABC_min, sphereRadiusABC_max, torusPathRadiusAB_min, torusPathRadiusAB_max, torusProfileRadiusAB_min, torusProfileRadiusAB_max, defaultSphereRadiusABC, defaultTorusPathRadiusAB, defaultTorusProfileRadiusAB, DBLightSlotElement, createLightSlotPreviewGNode, createLightBandPreviewGNode, LightSlotPreviewStyle, LightBandPreviewStyle, MoldingPreviewStyle, createMoldingPreviewGNode, IProfileInfo, cloneProfileInfo, IMoldingStyle, IMoldingCatalogInfo, IPathInfo, MOLDING_PROFILE_UNIT_SIZE, LIGHT_SLOT_ORIGIN_HEIGHT, LIGHT_SLOT_ORIGIN_WIDTH, GuidelineElement, castIMaterialElement, ICanBeDecoratedElement, getRoomFaceOnGRepKeepElement, RoomFaceCustomized, ROOM_FACE_TYPE, countFaces, ComponentUtil, DiyDeleteUtil, DIYModelingUtil, MaterialContinuousUtil, IRoomInfo, UNIT_CONVERT_WITH_3D_TOOL, UNIT_CONVERT_WITH_DIY_1, ImportRoomInfoUtil, IRoomContent, IOldDIYFile, IWebCAD, ImportOldFileUtil, ShellElementUtil, TextProfile, TextProfileUtil, DrawFaceUtils, PaveInfoUtil, suckPaveFromGNode, attachMaterialToGNode, categoryDiyElement, categoryGroupElement, categoryShellElement, categoryFaceElement, categoryEdgeElement, categoryContinuousFaceElement, categoryContinuousEdgeElement, categoryDiyInstance, categoryDiyComponent, categoryDiyComponentNode, categoryGuidelineElement, categoryTextElement, categoryRoomElement, CategoryComponentNode, categoryContentElement, categoryMoldingElement, categoryLightSlotElement, categoryLightBandElement, categoryParametricShape, categoryScaleGripElement, categorySplineGripElement, DIY_FACE_COLOR, categoryBoxlineGripElement, categoryMoveEdgePreview, categoryMoveXGizmoGripElement, categoryMoveYGizmoGripElement, categoryMoveZGizmoGripElement, categoryRotateGripElement, categoryLoftArrowGripElement, categoryCenterGripElement, DmDiyApi, IElementGraphicsData, isValidSeekId, BuildingInfo, WallFaceType, OutWallInfo, ContentElement, ImportRoomContentUtil, getRectangleProps, dumpDIYDoc, mergePath, removeCurveBurr, loadMaterial, numberArrayToTypedArray, roomNavigatorVisible, contentsVisible, projectionStateVisible, wallFacesVisible, guidelinesVisible, getContinousFaceGNode
 * Dependencies: Ctxw, sRU7, F/MM, KJDk
 */

function(e, t, n) {

    "use strict";
    n.dIY_FACE_COLOR(t),
    n.d(t, "math", (function() {

        return math.math
    })),
n.d(t, "symbolDecoratorInfo", (function() {

    return symbolDecoratorInfo
})),
n.d(t, "symbolFaceTag", (function() {

    return symbolFaceTag
})),
n.d(t, "INVALID_FILE", (function() {

    return iNVALID_FILE
})),
n.d(t, "UserDataUE", (function() {

    return userDataUE
})),
n.d(t, "InteractiveBrepElement", (function() {

    return interactiveBrepElement
})),
n.d(t, "FaceElement", (function() {

    return faceElement
})),
n.d(t, "EdgeElement", (function() {

    return edgeElement
})),
n.d(t, "ContinuousEdgeElement", (function() {

    return continuousEdgeElement
})),
n.d(t, "ContinuousFaceElement", (function() {

    return continuousFaceElement
})),
n.d(t, "DIYElement", (function() {

    return dIYElement
})),
n.d(t, "ShellElement", (function() {

    return $e
})),
n.d(t, "DiyComponent", (function() {

    return diyComponent
})),
n.d(t, "DiyComponentNode", (function() {

    return diyComponentNode
})),
n.d(t, "DiyInstance", (function() {

    return diyInstance
})),
n.d(t, "DIY_INSTANCE_TYPE", (function() {

    return dIY_INSTANCE_TYPE
})),
n.d(t, "symbolVisibleInEditor", (function() {

    return symbolVisibleInEditor
})),
n.d(t, "symbolVisibleInstanceEditorRef", (function() {

    return symbolVisibleInstanceEditorRef
})),
n.d(t, "DiyMaterilFaceDecorator", (function() {

    return diyMaterilFaceDecorator
})),
n.d(t, "DiyFaceDecoratorMgr", (function() {

    return diyFaceDecoratorMgr
})),
n.d(t, "IFaceDecorator", (function() {

    return iFaceDecorator
})),
n.d(t, "DiyPaveFaceDecorator", (function() {

    return diyPaveFaceDecorator
})),
n.d(t, "DBTextElement", (function() {

    return dBTextElement
})),
n.d(t, "TextElement", (function() {

    return textElement
})),
n.d(t, "DBDiyMaterilFaceDecorator", (function() {

    return dBDiyMaterilFaceDecorator
})),
n.d(t, "ParametricElement", (function() {

    return parametricElement
})),
n.d(t, "MoldingElement", (function() {

    return moldingElement
})),
n.d(t, "DBMoldingElement", (function() {

    return dBMoldingElement
})),
n.d(t, "LightSlotElement", (function() {

    return lightSlotElement
})),
n.d(t, "LightBandElement", (function() {

    return lightBandElement
})),
n.d(t, "DBLightBandElement", (function() {

    return dBLightBandElement
})),
n.d(t, "MoldingElementBase", (function() {

    return moldingElementBase
})),
n.d(t, "ParametricShape", (function() {

    return parametricShape
})),
n.d(t, "DBParametricShape", (function() {

    return dBParametricShape
})),
n.d(t, "PARAMETRIC_SHAPE_TYPE", (function() {

    return pARAMETRIC_SHAPE_TYPE
})),
n.d(t, "coneRadiusAB_max", (function() {

    return coneRadiusAB_max
})),
n.d(t, "defaultConeRadiusAB", (function() {

    return defaultConeRadiusAB
})),
n.d(t, "coneHeight_min", (function() {

    return coneHeight_min
})),
n.d(t, "coneHeight_max", (function() {

    return coneHeight_max
})),
n.d(t, "defaultConeHeight", (function() {

    return defaultConeHeight
})),
n.d(t, "coneClipHeight_min", (function() {

    return coneClipHeight_min
})),
n.d(t, "coneClipHeight_max", (function() {

    return coneClipHeight_max
})),
n.d(t, "defaultconeClipHeight", (function() {

    return defaultconeClipHeight
})),
n.d(t, "sphereRadiusABC_min", (function() {

    return sphereRadiusABC_min
})),
n.d(t, "sphereRadiusABC_max", (function() {

    return sphereRadiusABC_max
})),
n.d(t, "torusPathRadiusAB_min", (function() {

    return torusPathRadiusAB_min
})),
n.d(t, "torusPathRadiusAB_max", (function() {

    return torusPathRadiusAB_max
})),
n.d(t, "torusProfileRadiusAB_min", (function() {

    return torusProfileRadiusAB_min
})),
n.d(t, "torusProfileRadiusAB_max", (function() {

    return torusProfileRadiusAB_max
})),
n.d(t, "defaultSphereRadiusABC", (function() {

    return defaultSphereRadiusABC
})),
n.d(t, "defaultTorusPathRadiusAB", (function() {

    return defaultTorusPathRadiusAB
})),
n.d(t, "defaultTorusProfileRadiusAB", (function() {

    return $t
})),
n.d(t, "DBLightSlotElement", (function() {

    return dBLightSlotElement
})),
n.d(t, "createLightSlotPreviewGNode", (function() {

    return createLightSlotPreviewGNode
})),
n.d(t, "createLightBandPreviewGNode", (function() {

    return createLightBandPreviewGNode
})),
n.d(t, "LightSlotPreviewStyle", (function() {

    return lightSlotPreviewStyle
})),
n.d(t, "LightBandPreviewStyle", (function() {

    return lightBandPreviewStyle
})),
n.d(t, "MoldingPreviewStyle", (function() {

    return moldingPreviewStyle
})),
n.d(t, "createMoldingPreviewGNode", (function() {

    return createMoldingPreviewGNode
})),
n.d(t, "IProfileInfo", (function() {
})),
n.d(t, "cloneProfileInfo", (function() {

    return cloneProfileInfo
})),
n.d(t, "IMoldingStyle", (function() {
})),
n.d(t, "IMoldingCatalogInfo", (function() {
})),
n.d(t, "IPathInfo", (function() {
})),
n.d(t, "MOLDING_PROFILE_UNIT_SIZE", (function() {

    return mOLDING_PROFILE_UNIT_SIZE
})),
n.d(t, "LIGHT_SLOT_ORIGIN_HEIGHT", (function() {

    return lIGHT_SLOT_ORIGIN_HEIGHT
})),
n.d(t, "LIGHT_SLOT_ORIGIN_WIDTH", (function() {

    return lIGHT_SLOT_ORIGIN_WIDTH
})),
n.d(t, "GuidelineElement", (function() {

    return guidelineElement
})),
n.d(t, "castIMaterialElement", (function() {

    return castIMaterialElement
})),
n.d(t, "ICanBeDecoratedElement", (function() {
})),
n.d(t, "getRoomFaceOnGRepKeepElement", (function() {

    return getRoomFaceOnGRepKeepElement
})),
n.d(t, "RoomFaceCustomized", (function() {

    return roomFaceCustomized
})),
n.d(t, "ROOM_FACE_TYPE", (function() {

    return rOOM_FACE_TYPE
})),
n.d(t, "countFaces", (function() {

    return countFaces
})),
n.d(t, "ComponentUtil", (function() {

    return componentUtil
})),
n.d(t, "DiyDeleteUtil", (function() {

    return diyDeleteUtil
})),
n.d(t, "DIYModelingUtil", (function() {

    return dIYModelingUtil
})),
n.d(t, "MaterialContinuousUtil", (function() {

    return materialContinuousUtil
})),
n.d(t, "IRoomInfo", (function() {
})),
n.d(t, "UNIT_CONVERT_WITH_3D_TOOL", (function() {

    return uNIT_CONVERT_WITH_3D_TOOL
})),
n.d(t, "UNIT_CONVERT_WITH_DIY_1", (function() {

    return uNIT_CONVERT_WITH_DIY_1
})),
n.d(t, "ImportRoomInfoUtil", (function() {

    return importRoomInfoUtil
})),
n.d(t, "IRoomContent", (function() {
})),
n.d(t, "IOldDIYFile", (function() {
})),
n.d(t, "IWebCAD", (function() {
})),
n.d(t, "ImportOldFileUtil", (function() {

    return importOldFileUtil
})),
n.d(t, "ShellElementUtil", (function() {

    return shellElementUtil
})),
n.d(t, "TextProfile", (function() {

    return textProfile
})),
n.d(t, "TextProfileUtil", (function() {

    return textProfileUtil
})),
n.d(t, "DrawFaceUtils", (function() {

    return drawFaceUtils
})),
n.d(t, "PaveInfoUtil", (function() {

    return paveInfoUtil
})),
n.d(t, "suckPaveFromGNode", (function() {

    return suckPaveFromGNode
})),
n.d(t, "attachMaterialToGNode", (function() {

    return attachMaterialToGNode
})),
n.d(t, "categoryDiyElement", (function() {

    return categoryDiyElement
})),
n.d(t, "categoryGroupElement", (function() {

    return categoryGroupElement
})),
n.d(t, "categoryShellElement", (function() {

    return categoryShellElement
})),
n.d(t, "categoryFaceElement", (function() {

    return categoryFaceElement
})),
n.d(t, "categoryEdgeElement", (function() {

    return categoryEdgeElement
})),
n.d(t, "categoryContinuousFaceElement", (function() {

    return categoryContinuousFaceElement
})),
n.d(t, "categoryContinuousEdgeElement", (function() {

    return categoryContinuousEdgeElement
})),
n.d(t, "categoryDiyInstance", (function() {

    return categoryDiyInstance
})),
n.d(t, "categoryDiyComponent", (function() {

    return categoryDiyComponent
})),
n.d(t, "categoryDiyComponentNode", (function() {

    return categoryDiyComponentNode
})),
n.d(t, "categoryGuidelineElement", (function() {

    return categoryGuidelineElement
})),
n.d(t, "categoryTextElement", (function() {

    return categoryTextElement
})),
n.d(t, "categoryRoomElement", (function() {

    return categoryRoomElement
})),
n.d(t, "CategoryComponentNode", (function() {

    return categoryComponentNode
})),
n.d(t, "categoryContentElement", (function() {

    return categoryContentElement
})),
n.d(t, "categoryMoldingElement", (function() {

    return categoryMoldingElement
})),
n.d(t, "categoryLightSlotElement", (function() {

    return categoryLightSlotElement
})),
n.d(t, "categoryLightBandElement", (function() {

    return categoryLightBandElement
})),
n.d(t, "categoryParametricShape", (function() {

    return categoryParametricShape
})),
n.d(t, "categoryScaleGripElement", (function() {

    return categoryScaleGripElement
})),
n.d(t, "categorySplineGripElement", (function() {

    return categorySplineGripElement
})),
n.d(t, "DIY_FACE_COLOR", (function() {

    return dIY_FACE_COLOR
})),
n.d(t, "categoryBoxlineGripElement", (function() {

    return categoryBoxlineGripElement
})),
n.d(t, "categoryMoveEdgePreview", (function() {

    return categoryMoveEdgePreview
})),
n.d(t, "categoryMoveXGizmoGripElement", (function() {

    return categoryMoveXGizmoGripElement
})),
n.d(t, "categoryMoveYGizmoGripElement", (function() {

    return categoryMoveYGizmoGripElement
})),
n.d(t, "categoryMoveZGizmoGripElement", (function() {

    return $
})),
n.d(t, "categoryRotateGripElement", (function() {

    return categoryRotateGripElement
})),
n.d(t, "categoryLoftArrowGripElement", (function() {

    return categoryLoftArrowGripElement
})),
n.d(t, "categoryCenterGripElement", (function() {

    return categoryCenterGripElement
})),
n.d(t, "DmDiyApi", (function() {

    return dmDiyApi
})),
n.d(t, "IElementGraphicsData", (function() {
})),
n.d(t, "isValidSeekId", (function() {

    return isValidSeekId
})),
n.d(t, "BuildingInfo", (function() {

    return buildingInfo
})),
n.d(t, "WallFaceType", (function() {

    return wallFaceType
})),
n.d(t, "OutWallInfo", (function() {

    return outWallInfo
})),
n.d(t, "ContentElement", (function() {

    return contentElement
})),
n.d(t, "ImportRoomContentUtil", (function() {

    return importRoomContentUtil
})),
n.d(t, "getRectangleProps", (function() {

    return getRectangleProps
})),
n.d(t, "dumpDIYDoc", (function() {

    return dumpDIYDoc
})),
n.d(t, "mergePath", (function() {

    return mergePath
})),
n.d(t, "removeCurveBurr", (function() {

    return removeCurveBurr
})),
n.d(t, "loadMaterial", (function() {

    return loadMaterial
})),
n.d(t, "numberArrayToTypedArray", (function() {

    return numberArrayToTypedArray
})),
n.d(t, "roomNavigatorVisible", (function() {

    return roomNavigatorVisible
})),
n.d(t, "contentsVisible", (function() {

    return contentsVisible
})),
n.d(t, "projectionStateVisible", (function() {

    return projectionStateVisible
})),
n.d(t, "wallFacesVisible", (function() {

    return wallFacesVisible
})),
n.d(t, "guidelinesVisible", (function() {

    return guidelinesVisible
})),
n.d(t, "getContinousFaceGNode", (function() {

    return getContinousFaceGNode
}));
var math = n("Ctxw");
const dIY_FACE_COLOR = 16777215,
a = 5263453;
class i extends math.Category {

    constructor() {

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

            line: {

                width: 1,
                color: a
            }
    }
}
}
class f extends math.Category {

    constructor() {

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this.wireframeStyle = {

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
},
this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

            face: {

                color: 15263976
            }
    }
}
}
class y extends math.Category {

    constructor() {

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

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

        super(...arguments),
        this._defaultStyle = {

            point: {

                color: 0
            }
    }
}
}
class x extends math.Category {

    constructor() {

        super(...arguments),
        this.activeFaceStyle = {

            color: 3309055
        },
    this._defaultStyle = {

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

        super(...arguments),
        this.activeFaceStyle = {

            color: 5293848
        },
    this._defaultStyle = {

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

        super(...arguments),
        this.activeFaceStyle = {

            color: 16206924
        },
    this._defaultStyle = {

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

        super(...arguments),
        this.activeFaceStyle = {

            color: 3309055
        },
    this._defaultStyle = {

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
class w extends math.Category {

    constructor() {

        super(...arguments),
        this.activeFaceStyle = {

            color: 3309055
        },
    this._defaultStyle = {

        face: {

            color: 0
        }
}
}
getRenderArea() {

    return math.EN_RENDER_AREA.OVERLAY
}
}
const categoryDiyElement = new i,
categoryGroupElement = new s,
categoryShellElement = new class extends categoryComponentNode {

    constructor() {

        super(...arguments),
        this._defaultStyle = {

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
categoryLoftArrowGripElement = new w;
class oe extends math.DBElement {
}
let dIYElement = class extends math.Element {

    constructor() {

        super(...arguments),
        this.className = ""
    }
get category() {

    return categoryDiyElement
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("DIYElement", oe)], dIYElement);
class ae extends oe {

    constructor() {

        super(...arguments),
        this.parentId = math.ElementId.INVALID
    }
}
var dIY_INSTANCE_TYPE;
! function(e) {

    e.wall = "diy instance model/diy instance model wall",
    e.ceiling = "diy instance model/diy instance model ceiling",
    e.platform = "diy instance model/diy instance model platform",
    e.personal = "diy instance model/diy instance model personal"
}(dIY_INSTANCE_TYPE  ||  (dIY_INSTANCE_TYPE = {
}));
let diyComponentNode = class extends dIYElement {

    diyComponentNodeInit(e) {

        return e  &&  (this._db.parentId = e),
        this
    }
get category() {

    return categoryDiyComponent
}
getParentId() {

    return this._db.parentId
}
setParentId(e) {

    var t;
    return null   == =  (t = this.getParent())  ||  void 0   == =  t  ||  t.deleteChildren(this.id),
    this._db.parentId = e,
    this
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("DiyComponentNode", ae)], diyComponentNode);
let diyInstance = class extends diyComponentNode {

    constructor() {

        super(...arguments),
        this.className = "DiyInstance"
    }
_init(e, t) {

    return this._db.componentId = e,
    t  &&  (this._db.matrix = new math.math.Matrix4(t.data)),
    this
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
})),
e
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

    return this._db.matrix = this._db.matrix.preMultiplied(e),
    !0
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
    return math.setComponentId(n.id),
    math
}
getGNodesWhenSelected() {

    const e = [...this._db.CALC_InstanceOutterLines];
    return this.getGRep().traverse((t => {

        t.getType()   == =  math.GNODE_TYPE.GEdge ? e.push(t.geo.getCurve()) : t.getType()   == =  math.GNODE_TYPE.GCurve3d ? e.push(t.geo) : t.getType()   == =  math.GNODE_TYPE.GCurves ? e.push(...t.geo) : t.getType()   == =  math.GNODE_TYPE.GNodeRef  &&  e.push(...t.getCurve3ds())
    })),
[new math.GCurves(e)]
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
})),
e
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
    return this.getMatrix().isIdentity() ? e.union(t) : t.getCornerPts().map((t => e.expandByPoint(t.transform(this.getMatrix())))),
    e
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
})),
n
}
};
diyInstance = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("DiyInstance", class extends ae {

    constructor() {

        super(...arguments), this.componentId = math.ElementId.INVALID, this.matrix = new math.math.Matrix4, this.contentTypeStr = "", this.CALC_InstanceOutterLines = []
    }
})], diyInstance);
class de extends ae {

    constructor() {

        super(...arguments),
        this.matrix = new math.math.Matrix4,
        this.sX = 1,
        this.sY = 1,
        this.sZ = 1,
        this.materialId = math.ElementId.INVALID
    }
}
let parametricElement = class extends diyComponentNode {

    regenerateGRep(e = !0) {

        return math.DebugWarn.warn(!1, "需要实现自己的regenerateGrep方法", "zhouyang", ""),
        !1
    }
getSignedScale() {

    const e = this.getMatrix().getScale();
    return e.x  *=  this._db.sX,
    e.y  *=  this._db.sY,
    e.categoryRoomElement  *=  this._db.sZ,
    e
}
transform(e) {

    return this._db.matrix = this._db.matrix.preMultiplied(e),
    !0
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("ParametricElement", de)], parametricElement);
var he;
let diyComponent = he = class extends dIYElement {

    init(e, t = !0) {

        return this._db.childrenIds = new Set([...e.map((e => e.asInt()))]),
        e.forEach((e => {

            const t = this.getDoc().getElementById(e);
            t.internalVisible = !1, t.setParentId(this.id)
        })),
    this._db.allowMultInstance = t,
    this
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
    })),
this._db.childrenIds = t
}
deleteChildren(...e) {

    if (!e.length) return;
    const t = new Set(this._db.childrenIds);
    e.forEach((e => t.delete(e.asInt()))),
    this._db.childrenIds = t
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
    })),
!0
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
    })),
this.getDoc().create(he).init(t, this.allowMultInstance())
}
};
diyComponent = he = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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
return this._db.CALC_VisibleBox = n.clone(),
t.forEach((e => {

    e.category   == =  categoryDiyInstance  &&  dIY_FACE_COLOR(e)
})),
this._db.CALC_OutterLineBox = n,
this._db.CALC_GRep = e,
!0
}
}
math.CalculatorMgr.getInstance().registerElementCalculator(diyComponent, new ge);
class pe extends math.BaseCalculator {

    getOutputProperty() {

        return Object(math.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [this._db.genPropertyId("componentId"),
        this._db.genPropertyId("matrix")];
    return math.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), this._db.componentId, Object(math.keyOf)("CALC_GRep"), e),
    e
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
        for (let e = 0; e < 4; e++) n[e].equals(n[(e + 1) % 4])  ||  i.push(new math.math.Line3d(n[e], n[(e + 1) % 4])),
        n[e + 4].equals(n[(e + 1) % 4 + 4])  ||  i.push(new math.math.Line3d(n[e + 4], n[(e + 1) % 4 + 4])),
        n[e].equals(n[e + 4])  ||  i.push(new math.math.Line3d(n[e], n[e + 4]))
    }
return this._db.CALC_InstanceOutterLines = i,
this._db.CALC_GRep = n,
!0
}
}
math.CalculatorMgr.getInstance().registerElementCalculator(diyInstance, new pe);
class dBTextElement extends de {

    constructor() {

        super(...arguments),
        this.textString = "一",
        this.textFont = "",
        this.textFontName = "",
        this.textThickness = 100,
        this.textSize = 400,
        this.textPos = math.math.Vector2.categoryEdgeElement(),
        this.textPlane = math.math.Plane.XOY(),
        this.scale = new math.math.Matrix3,
        this.textArrange = 0,
        this.profileSize = new math.math.Vector2(0, 0),
        this.version = 0,
        this.CALC_profileArrays = [],
        this.CALC_Breps = []
    }
}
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

        this._characterProfiles = e,
        this._box = new math.math.Box2
    }
toPolygonArrays() {

    return this._characterProfiles.map((e => math.math.MathAlg.SearchGraph.loopsToPolygonExes(e.loops).filter((e => e.loops.length > 0))))
}
getBoundingBox() {

    if (!this._box.isValid()) {

        const e = new math.math.Box2;
        this._characterProfiles.forEach((t => t.loops.forEach((t => t.getAllCurves().forEach((t => e.union(t.getBoundingBox()))))))),
        this._box = e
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

    let t,
    n = [],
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
        } = dIY_FACE_COLOR,
    f = new math.math.Vector2(s, -categoryComponentNode);
    if (!f.equals(i)) {

        switch ("C"  ! ==   e  &&  "categoryMoveYGizmoGripElement"  ! ==   e  &&  (t = void 0), e) {

            case "categoryGroupElement":
            a = [],
            n.push(a);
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
                e.pop(),
                e.push(...dIY_FACE_COLOR),
                a.push(new math.math.SmoothPoly2d(e))
            } else a.push(new math.math.SmoothPoly2d(dIY_FACE_COLOR));
        t = e;
        break;
        case "categoryMoveYGizmoGripElement":
        const s = math.math.NurbsCurve2d.makeBezier([i, new math.math.Vector2(l, -d), f]);
        if (!s) continue;
        const categoryComponentNode = s.discrete(math.math.DiscreteParameter.LOW);
        if (t) {

            const e = a.pop()._pts;
            e.pop(),
            e.push(...categoryComponentNode),
            a.push(new math.math.SmoothPoly2d(e))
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
var _e = n("categoryDiyInstance/MM");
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
    } = e,
n = math.math.Matrix4.makeTranslate({

    x: t.min.x,
    y: t.min.y,
    categoryRoomElement: 0
});
n.preMultiply(_e.Matrix4.makeByMatrix3(this._db.scale)).applyTranslate({

    x: this._db.textPos.x,
    y: this._db.textPos.y,
    categoryRoomElement: 0
}),
n.preMultiply(this._db.textPlane.getCoord().getLocalToWorldMatrix()),
n.preMultiply(this._db.matrix),
this._db.matrix = n.multiply(_e.Matrix4.makeByMatrix3(this._db.scale).inverse())
}
getPolygonArrays() {

    let e = this._db.textString;
    ""  ! ==   this._db.textFontName  &&  /^[a-zA-categoryBoxlineGripElement]/.test(this._db.textFontName)  &&  (e = e.replace(/[\u4e00-\u9fff\u3400-\u4dff\uf900-\ufaff]/g, " "));
    const t = textProfileUtil.getInstance().getTextProfiles(e, this._db.textFont, this._db.textSize);
    if (!t) return;
    this._db.textArrange > 0  &&  t.forEach((e => e.changeToColum(this._db.textSize))),
    this._alignTextProfiles(t, 0   == =  this._db.textArrange);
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

        super(...arguments),
        this.className = "TextElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s) {

    return this._db.textString = e,
    this._db.textFont = t,
    this._db.matrix = math.getCoord().getLocalToWorldMatrix(),
    this._db.textFontName = n,
    this._db.textArrange = s  ||  0,
    a  &&  (this._db.textSize = a),
    i  &&  (this._db.textThickness = i),
    this._db.version = 2,
    this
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
    for (let e = 0; e < 4; e++) t.push(new math.math.Line3d(n[e], n[(e + 1) % 4])),
    t.push(new math.math.Line3d(n[e + 4], n[(e + 1) % 4 + 4])),
    t.push(new math.math.Line3d(n[e], n[e + 4]));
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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
    return e.push(this._db.genPropertyId("textString")),
    e.push(this._db.genPropertyId("textFont")),
    e.push(this._db.genPropertyId("textSize")),
    e.push(this._db.genPropertyId("textPos")),
    e.push(this._db.genPropertyId("textPlane")),
    e.push(this._db.genPropertyId("textThickness")),
    e.push(this._db.genPropertyId("scale")),
    e.push(this._db.genPropertyId("materialId")),
    e.push(this._db.genPropertyId("matrix")),
    e.push(this._db.genPropertyId("profileSize")),
    e.push(this._db.genPropertyId("textArrange")),
    e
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
this._db.scale.isIdentity()  ||  i.forEach((e => e.forEach((e => e.forEach((e => e.transform(this._db.scale))))))),
this._db.CALC_Breps = [];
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
})),
this._db.CALC_GRep = new math.GRep,
this._db.CALC_GRep.addNode(math.GRepRef.create(s, this._db.id, {

    matrix: this._db.matrix
})),
this._db.CALC_profileArrays = i,
!0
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("UserDataUE", math.DBElement, !0)], userDataUE);
class Le extends oe {

    constructor() {

        super(...arguments),
        this.shellElementId = math.ElementId.INVALID
    }
}
let interactiveBrepElement = class extends dIYElement {

    getShellElement() {

        const e = this.getDoc().getElementById(this._db.shellElementId);
        return math.DebugWarn.assert(e, "shellEle为空", "zhouyang", "2020-08-05"),
        e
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("InteractiveBrepElement", Le, !1)], interactiveBrepElement);
let faceElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e,
        this._db.faceTag = t,
        n  &&  this.setBrepFace(n),
        this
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
    return math.DebugWarn.assert(t, "无法取到face", "tiansk", "2020-08-12"),
    t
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
})),
[...n]
}
getGNodesWhenSelected() {

    return [(this.getGRep().children[0]  ||  new math.GFace(this.getBrepFace())).toRenderNodeForActive()]
}
setDecoratorId(e) {

    this.getShellElement().setFaceDecorator(this._db.faceTag, e),
    this.setBrepFace(this.getBrepFace())
}
getDecoratorId() {

    var e,
    t;
    return (null   == =  (t = null   == =  (e = this.getShellElement())  ||  void 0   == =  e ? void 0 : e.getFaceDecoratorByTag(this.getFaceTag()))  ||  void 0   == =  t ? void 0 : t.id)  ||  math.ElementId.INVALID
}
};
faceElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("FaceElement", class extends Le {

    constructor() {

        super(...arguments), this.faceTag = ""
    }
}, !1)], faceElement);
let edgeElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e,
        this._db.edgeTag = t,
        n  &&  this.setBrepEdge(n),
        this
    }
get category() {

    return categoryEdgeElement
}
setBrepEdge(e) {

    const t = new math.GRep;
    t.addNode(new math.GEdge(e)),
    this.setGRep(t)
}
getEdgeTag() {

    return this._db.edgeTag
}
getBrepEdge() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.assert(e, "shellEle为空", "zhouyang", "2020-08-05"),
    e.getBrepShell().getEdgeByTag(this._db.edgeTag)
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
    })),
n
}
getGNodesWhenSelected() {

    const e = this.getGRep(),
    t = [];
    return null  ==  e  ||  e.traverse((e => {

        if (e.getType()   == =  math.GNODE_TYPE.GEdge) {

            const n = e.geo;
            t.push(new math.GCurves([n.getCurve()])), t.push(new math.GPoint3d(n.getStartVertex().getPoint()).toRenderNode()), t.push(new math.GPoint3d(n.getEndVertex().getPoint()).toRenderNode())
        }
})),
t
}
};
edgeElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("EdgeElement", class extends Le {

    constructor() {

        super(...arguments), this.edgeTag = ""
    }
}, !1)], edgeElement);
let continuousEdgeElement = class extends interactiveBrepElement {

    init(e, t, n) {

        return this._db.shellElementId = e,
        this._db.edgeTags = t,
        n  &&  this.setBrepEdges(n),
        this
    }
setBrepEdges(e) {

    const t = new math.GRep,
    n = new math.GCurves(e.map((e => e.getCurve())), e);
    t.addNode(n),
    this.setGRep(t)
}
get category() {

    return categoryContinuousEdgeElement
}
getEdges() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.warn(e, "shellEle为空", "xulai", "2020-08-10"),
    e ? this._db.edgeTags.map((t => e.getBrepShell().getEdgeByTag(t))) : []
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
    })),
dIY_FACE_COLOR
}
};
continuousEdgeElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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
    })),
ke  +=  e.getAllElementsByCtor(faceElement).length,
e.getAllElementsByCtor(continuousFaceElement).forEach((e => {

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

        super(...arguments),
        this.entityId = "",
        this.facePath = "",
        this.mixPaveDoc = "",
        this.continuousFaceParentId = math.ElementId.INVALID,
        this.continuousFaceTags = [""],
        this.CALC_MixPave = null,
        this.CALC_FgiDataMatrix = null
    }
}
let diyPaveFaceDecorator = class extends iFaceDecorator {

    init(e = "") {

        return this._db.facePath = e,
        this
    }
getMixPaveDoc() {

    return this._db.mixPaveDoc
}
setMtlContinuousFaces(e, t) {

    this._db.continuousFaceParentId = e,
    this._db.continuousFaceTags = t
}
getMtlContinuousFaces() {

    if (this._db.continuousFaceParentId  &&  this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length) return {

        parentId: this._db.continuousFaceParentId,
        faceTags: this._db.continuousFaceTags
    }
}
transform(e) {

    return this._db.CALC_FgiDataMatrix ? (this._db.CALC_FgiDataMatrix = this._db.CALC_FgiDataMatrix.preMultiplied(e), this._db.CALC_FgiDataMatrix.isIdentity()  &&  (this._db.CALC_FgiDataMatrix = null)) : this._db.CALC_FgiDataMatrix = e.clone(),
    !0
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
        n[dIY_FACE_COLOR] = a.x,
        n[dIY_FACE_COLOR + 1] = a.y
    }
return n
};
let a,
i = e;
if (this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length) {

    const e = this.getDoc().getElementById(this._db.continuousFaceParentId);
    a = this._db.continuousFaceTags.map((t => e.getBrepShell().getFaceByTag(t)))
}
if (this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity()) {

    const t = paveInfoUtil.createTmpPaveFaces(a  ||  e, this._db.CALC_FgiDataMatrix.inversed());
    a = a ? t : void 0,
    i = i.map((e => t.find((t => e.tag   == =  t.tag))))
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
        t = null  ==  s ? void 0 : s.pt2dTo3dFunc(t),
        categoryComponentNode[e] = t.x,
        categoryComponentNode[e + 1] = t.y,
        categoryComponentNode[e + 2] = t.categoryRoomElement,
        h[e] = n.x,
        h[e + 1] = n.y,
        h[e + 2] = n.categoryRoomElement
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
p.keepUV = !0,
p.setStyle({

    face: {

        color: t.color,
        colorMode: t.colorMode,
        texture: t.texture,
        rotation: t.textureRotation,
        normalMap: t.normalTexture,
        opacity: t.isTransparent ? .99 : 1
    }
}),
p.userData = {

    seekId: t.seekId
},
this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity() ? d.addNode(math.GRepRef.makeGNodeToGRepRef(p, this._db.CALC_FgiDataMatrix)) : d.addNode(p)
}
const h = new math.GFace(e[0]);
return h.setInternalGRep(d),
h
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

    this._db.mixPaveDoc = JSON.stringify(e.dump()),
    this._db.CALC_MixPave = e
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
return this._db.CALC_FgiDataMatrix  &&  (e._db.CALC_FgiDataMatrix = this._db.CALC_FgiDataMatrix.clone()),
e
}
};
diyPaveFaceDecorator = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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
})),
t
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

        super(...arguments),
        this._isCopy = !1
    }
init(e, t) {

    return super.diyComponentNodeInit(t),
    this._db.brepShell = e,
    this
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
    })),
[{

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

    return this._db.brepShell = this._db.brepShell.clone().transform(e),
    !0
}
getBoundingBox() {

    const e = this.getInteractiveFaceElements();
    if (!e.length) return this.getBrepShell().getBoundingBox();
    const t = new math.math.Box3;
    return e.forEach((e => t.union(e.getGRep().getBoundingBox()))),
    t
}
clone() {

    return super.clone()
}
reportAttributesToIgnoreOnCopy() {

    const e = super.reportAttributesToIgnoreOnCopy();
    return this._isCopy  &&  e.add(Object(math.keyOf)("brepShell")),
    e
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
return e.setFaceTagToDecoratorIdMap(i),
e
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
        return t  ||  math.DebugWarn.warn(!1, "材质非法, 请调试", "tiansk", "04-01"),
        t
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
    })),
this._db.faceTagToDecoratorIdMap = math,
this.internalVisible ? this.regenerateFaces({

    modified: n
}) : this.regenerateGRep()
}
setFaceDecorator(e, t) {

    if (!this.isMtlValid(t)) return;
    const n = new Map(this._db.faceTagToDecoratorIdMap);
    (null  ==  t ? void 0 : t.isValid()) ? n.set(e, t): n.delete(e),
    this._db.faceTagToDecoratorIdMap = n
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
    })),
dIY_FACE_COLOR.forEach((t => {

    [...t.getFaces()].forEach((t => this._db.faceTagToDecoratorIdMap.set(t.tag, e)))
}))
} else this._db.brepShell.getFaces().forEach((t => this._db.faceTagToDecoratorIdMap.set(t.tag, e)));
this.internalVisible ? this.getInteractiveFaceElements().forEach((e => {

    e instanceof faceElement ? e.setBrepFace(e.getBrepFace()) : e.setBrepFaces(e.getFaces())
})) : this.regenerateGRep()
}
}
regenerateGRep() {

    this.getDoc().deleteElementsById(...this._db.CALC_EdgeTagToIds.values(), ...this._db.CALC_FaceTagToIds.values()),
    this._db.CALC_ContinuousFaceIds = [],
    this._db.CALC_ContinuousEdgeIds = [],
    this._db.CALC_EdgeTagToIds = new Map,
    this._db.CALC_FaceTagToIds = new Map,
    this.internalVisible = !1;
    const e = new math.GRep,
    {

        faces: t,
        contFaces: n
    } = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(this._db.brepShell);
t.forEach((t => {

    const n = this.getFaceDecoratorByTag(t.tag),
    dIY_FACE_COLOR = (null  ==  n ? void 0 : n.decorate([t]))  ||  new math.GFace(t);
    dIY_FACE_COLOR[symbolFaceTag] = t.tag, e.addNode(dIY_FACE_COLOR)
})),
n.forEach((t => {

    const n = [...t.getFaces()],
    math = getContinousFaceGNode(n, this);
    math  &&  (math[symbolFaceTag] = n[0].tag, e.addNode(math))
}));
const {

    edges: dIY_FACE_COLOR,
    contEdges: a
} = math.brep.Continuous.ContinuousUtil.getAllInteractiveEdges(this._db.brepShell);
return dIY_FACE_COLOR.forEach((t => e.addNode(new math.GEdge(t)))),
a.forEach((t => {

    e.addNode(new math.GCurves(t.getEdges().map((e => e.getCurve())), Array.from(t.getEdges())));
    const n = je.getSnapHelperPoint(t);
    n  &&  e.addNode(n)
})),
this.setGRep(e),
this
}
regenerateFaceAndEdge(e, t, n) {

    this.setGRep(new math.GRep);
    const dIY_FACE_COLOR = this._db.brepShell;
    return this._db.internalVisible = !0,
    e  &&  (this._db.brepShell = e),
    this.regenerateFaces(t),
    this.regenerateEdges(dIY_FACE_COLOR, n),
    this
}
refreshMaterial() {

    [...this._db.faceTagToDecoratorIdMap.values()].find((e => e.isValid()))  &&  (this.isOrphan() ? this.regenerateFaces() : this.regenerateGRep())
}
getDependentEles() {

    return Array.from(new Set(this._db.faceTagToDecoratorIdMap.values()))
}
regenerateEdges(e, t) {

    var n,
    dIY_FACE_COLOR,
    a,
    i,
    s;
    const categoryComponentNode = this._db.brepShell,
    l = math.brep.Continuous.ContinuousUtil.getAllInteractiveEdges(categoryComponentNode),
    d = new Set;
    l.edges.forEach((e => d.add(e.tag))),
    this.getDoc().deleteElementsById(...this._db.CALC_ContinuousEdgeIds);
    const u = new Set,
    h = new Set,
    f = new Set,
    g = new Map;
    if (t) null   == =  (n = t.added)  ||  void 0   == =  n  ||  n.forEach((e => {

        d.has(e)  &&  u.add(e)
    })),
null   == =  (dIY_FACE_COLOR = t.deleted)  ||  void 0   == =  dIY_FACE_COLOR  ||  dIY_FACE_COLOR.forEach((e => h.add(e))),
null   == =  (a = t.modified)  ||  void 0   == =  a  ||  a.forEach((e => {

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
    math.DebugWarn.assert(dIY_FACE_COLOR, "取不到Id", "tiansk", "2020-08-04"),
    y.add(n)
}
this.getDoc().deleteElementsById(...y);
for (const t of f) {

    const n = this._db.CALC_EdgeTagToIds.get(t);
    if (!n  &&  (null   == =  (s = e.getEdgeByTag(t))  ||  void 0   == =  s ? void 0 : s.getSmooth())) continue;
    math.DebugWarn.assert(void 0  ! ==   n, "取不到Id", "tiansk", "2020-08-04");
    const dIY_FACE_COLOR = this.getDoc().getElementById(n);
    math.DebugWarn.assert(dIY_FACE_COLOR instanceof edgeElement, "取不到e", "tiansk", "2020-08-04");
    const a = categoryComponentNode.getEdgeByTag(t);
    dIY_FACE_COLOR.setBrepEdge(a),
    this._edgeElementVisibility(dIY_FACE_COLOR),
    p.set(t, dIY_FACE_COLOR.id.asInt())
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
})),
this._db.CALC_EdgeTagToIds = p,
this._db.CALC_ContinuousEdgeIds = m,
this
}
regenerateFaces(e) {

    var t,
    n,
    dIY_FACE_COLOR;
    const a = this._db.brepShell,
    i = math.brep.Continuous.ContinuousUtil.getAllInteractiveFaces(a),
    s = new Set;
    i.faces.forEach((e => s.add(e.tag))),
    this.getDoc().deleteElementsById(...this._db.CALC_ContinuousFaceIds);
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
})),
this.getDoc().deleteElementsById(...h);
for (const e of d) {

    const t = this._db.CALC_FaceTagToIds.get(e);
    math.DebugWarn.assert(void 0  ! ==   t, "取不到Id", "tiansk", "2020-08-04");
    const n = this.getDoc().getElementById(t);
    math.DebugWarn.assert(n instanceof faceElement, "取不到e", "tiansk", "2020-08-04");
    const dIY_FACE_COLOR = a.getFaceByTag(e);
    n.setBrepFace(dIY_FACE_COLOR),
    u.set(e, n.id.asInt())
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
    n.forEach((e => u.set(e, math.id.asInt()))),
    f.push(math.id.asInt())
}
return this._db.CALC_FaceTagToIds = u,
this._db.CALC_ContinuousFaceIds = f,
this
}
_edgeElementVisibility(e, t) {

    const n = e.getTopoFaceElements();
    let math = !1;
    for (const e of n)
    if (e.internalVisible) {

        math = !0;
        break
    }
e.internalVisible = math,
void 0  ! ==   t  &&  e.setCustomizedVisible(projectionStateVisible, t)
}
};
$e = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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

        super(...arguments),
        this.directionX = new math.math.Vector3,
        this.directionY = new math.math.Vector3,
        this.coordOrigin = new math.math.Vector3,
        this.shellEleId = math.ElementId.INVALID,
        this.brepObjectTags = new Set([""]),
        this.pathCurves = [math.MathCommonObj]
    }
}

function cloneProfileInfo(e) {

    const t = Object.assign({
    }, e);
return t.directionX = e.directionX.clone(),
t.directionY = e.directionY.clone(),
t.coordOrigin = e.coordOrigin.clone(),
t
}
const mOLDING_PROFILE_UNIT_SIZE = 100,
lIGHT_SLOT_ORIGIN_WIDTH = 150,
lIGHT_SLOT_ORIGIN_HEIGHT = 80,
rt = 20,
at = 40,
it = 30;
class dBLightSlotElement extends Qe {

    constructor() {

        super(...arguments),
        this.height = lIGHT_SLOT_ORIGIN_HEIGHT,
        this.width = lIGHT_SLOT_ORIGIN_WIDTH,
        this.flip = !1,
        this.profileFlipY = !1,
        this.hasLightBand = !0
    }
}
let moldingElementBase = class extends parametricElement {

    transform(e) {

        return super.transform(e),
        this.regenerateGRep(),
        !0
    }
transfromPath(e, t = !1) {

    const n = this._db.matrix.inversed().multiply(e).multiply(this._db.matrix);
    if (this._db.pathCurves = this._db.pathCurves.map((e => e.transformed(n))), e.isMirror()  &&  (this._db.pathCurves.reverse(), this._db.pathCurves.forEach((e => e.reverse()))), void 0  ! ==   this._db.contentType) {

        const e = this._db.pathCurves[0].getStartTangent();
        this._db.directionY = this._db.directionY.vecTransformed(n),
        this._db.directionX = this._db.directionY.cross(e),
        this._db.coordOrigin = this._db.coordOrigin.transformed(n)
    } else {

    const e = this._db.pathCurves[0].getStartTangent();
    this._db.directionX = this._db.directionX.vecTransformed(n),
    this._db.directionY = e.cross(this._db.directionX),
    this._db.coordOrigin = this._db.coordOrigin.transformed(n)
}
t  &&  this.regenerateGRep()
}
onLoad() {

    this.regenerateGRep()
}
copy() {

    const e = super.copy();
    return e._db.shellEleId = math.ElementId.INVALID,
    e
}
getPathAndCoord() {

    const e = new math.math.Coordinate3(this._db.coordOrigin, this._db.directionX, this._db.directionY);
    return [this._db.pathCurves,
        e]
}
regenerateGRep(e = !0) {

    return console.error("未实现"),
    !1
}
getParentShellElement() {

    return this.getDoc().getElementById(this._db.shellEleId)
}
setDecoratorId(e) {

    this._db.materialId = e  ||  math.ElementId.INVALID,
    this._attachMaterial()
}
replaceDecorator(e, t) {

    this._db.materialId = e,
    this._attachMaterial()
}
getParentBrepEdgeTags() {

    return this._db.brepObjectTags
}
addParentBrepEdgeTags(e) {

    const t = new Set(this._db.brepObjectTags);
    t.add(e),
    this._db.brepObjectTags = t
}
getPath() {

    return this._db.pathCurves
}
setPath(e) {

    this._db.pathCurves = e,
    this.regenerateGRep()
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
t.forEach((e => n.push(new math.GEdge(e)))),
dIY_FACE_COLOR.forEach((e => n.push(new math.GCurves(e.getEdges().map((e => e.getCurve())), Array.from(e.getEdges())))))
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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
        u.push(new math.math.Vector2(e, 0)),
        u.push(new math.math.Vector2(e, t)),
        u.push(new math.math.Vector2(e - rt, t)),
        u.push(new math.math.Vector2(e - rt, at + it)),
        u.push(new math.math.Vector2(e - rt, at)),
        u.push(new math.math.Vector2(0, at)),
        u.push(new math.math.Vector2(0, 0));
        const h = [];
        for (let e = 0; e < u.length - 1; ++e) h.push(new math.math.Line2d(u[e], u[e + 1]));
        const f = new math.math.Loop(h);
        categoryComponentNode  &&  f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
        !categoryComponentNode  &&  s ? f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : categoryComponentNode  &&  s  &&  f.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
        const g = new Map,
        p = gt(l, [f.getAllCurves()], d, math.brep.alg.PreviewType.PreviewOnly, g),
        y = new Set(g.get(h[4]));
        if (p.isEmpty()) return [];
        const m = new math.GBody(p);
        return m.faceList.forEach((e => {

            (null  ==  y ? void 0 : y.has(e.geo))  &&  e.setStyle(lightBandPreviewStyle)
        })),
    [m]
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""),
[]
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
        })),
    d.push(d[0].translated({

        x: -1,
        y: 30
    })),
d.push(d[0].translated({

    x: -1,
    y: 0
})),
d.push(d[0].clone());
const u = [];
for (let e = 0; e < d.length - 1; ++e) u.push(new math.math.Line2d(d[e], d[e + 1]));
const h = new math.math.Loop(u);
i  &&  h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
!i  &&  a ? h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : i  &&  a  &&  h.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
const f = new Map,
g = [];
categoryComponentNode.forEach((e => {

    if (e.isLine3d()) g.push(e);
    else {

        const t = e.discrete(math.math.DiscreteParameter.LOW),
        n = new math.math.SmoothPoly3d(t, e);
        g.push(...n.getSegments())
    }
})),
gt(g, [h.getAllCurves()], l, math.brep.alg.PreviewType.PreviewOnly, f);
const p = [];
return null   == =  (s = f.get(u[0]))  ||  void 0   == =  s  ||  s.forEach((e => p.push(new math.GFace(e)))),
p.length ? p : []
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""),
[]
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
        l.transform(math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(t.profileWidth, t.profileHeight))),
        t.profileFlipX  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement())),
        !t.profileFlipX  &&  t.flip ? l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : t.profileFlipX  &&  t.flip  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), -math.math.CONST.PI_2)));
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
f.setStyle(moldingPreviewStyle),
f.getStyle().face.materialType = "MeshPhongMaterial",
""  ! ==   n.texture  &&  (f.getStyle().face.texture = n.texture),
f.toRenderNode(math.math.DiscreteParameter.LOW);
return [vt(d, l, f, !1)]
} catch (e) {

return math.DebugWarn.warn(!1, e, "zhouyang", ""),
[]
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
}(t, n) ? l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(1, 1).normalize())) : t.includes("cornice")  &&  l.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
l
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
    for (let e = 0; e < math.length; e  +=  2) dIY_FACE_COLOR.push(math[e + 1]),
    dIY_FACE_COLOR.push(math[e]);
    n.setUVs(new Float32Array(dIY_FACE_COLOR)),
    math = n.getUVs();
    const a = [];
    let i = [];
    for (let e = 0; e < math.length; e  +=  2) a.push(math[e]),
    i.push(math[e + 1]);
    const s = Math.min(...i);
    i = i.map((e => e - s));
    const l = t * d,
    u = [];
    for (let e = 0; e < i.length; e++) u.push({

        x: a[e] * d,
        y: i[e] * d + l
    });
n.setUVs(u),
n.userData = {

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
let dIY_FACE_COLOR,
a = 0;
for (let e = 0; e < t.length; ++e) {

    const i = u.get(t[e]);
    if (math.DebugWarn.assert(i, "face为空", "zhouyang", "2020-09-22"), h(i, a), n) {

        const e = i.toRenderNode(),
        t = e.getUVs(),
        a = e.getVerts();
        for (let e = 0; e < t.length; e  +=  2) {

            const i = e / 2 * 3,
            s = new math.math.Vector3(a[i], a[i + 1], a[i + 2]);
            t[e] = n(s),
            (void 0   == =  dIY_FACE_COLOR  ||  t[e] < dIY_FACE_COLOR)  &&  (dIY_FACE_COLOR = t[e])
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

        super(...arguments),
        this.className = "LightSlotElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s, categoryComponentNode, l, d) {

    return super.diyComponentNodeInit(d),
    categoryComponentNode  &&  (this._db.shellEleId = categoryComponentNode),
    this._db.brepObjectTags = new Set(l),
    this._db.width = e,
    this._db.height = t,
    this._db.directionX = n,
    this._db.directionY = math,
    this._db.coordOrigin = dIY_FACE_COLOR,
    this._db.pathCurves = a,
    this._db.flip = i,
    this._db.profileFlipY = s,
    this.regenerateGRep(!1),
    this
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

    const [t,
        n] = this.getPathAndCoord(),
    dIY_FACE_COLOR = [math.math.Vector2.categoryEdgeElement()];
    dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width, 0)),
    dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width, this._db.height)),
    dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, this._db.height));
    let a = !1;
    this.hasLightBand()  &&  (dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, at + it)), at + it > this._db.height  &&  (a = !0)),
    dIY_FACE_COLOR.push(new math.math.Vector2(this._db.width - rt, at)),
    dIY_FACE_COLOR.push(new math.math.Vector2(0, at)),
    dIY_FACE_COLOR.push(new math.math.Vector2(0, 0));
    const i = [];
    for (let e = 0; e < dIY_FACE_COLOR.length - 1; ++e) i.push(new math.math.Line2d(dIY_FACE_COLOR[e], dIY_FACE_COLOR[e + 1]));
    const s = new math.math.Loop(i);
    this._db.profileFlipY  &&  s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
    !this._db.profileFlipY  &&  this._db.flip ? s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  s.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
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
this._brepBodyToGRep(l).forEach((e => h.addNode(e))),
null  ==  d  ||  d.forEach((e => l.addFace(e))),
this._db.CALC_brepBody = l
} catch (e) {
}
return this.setGRep(h),
e  &&  this._attachMaterial(!1),
this.hasLightBand()  &&  d  &&  d.forEach((e => {

    if (!e) return;
    const t = new math.GFace(e);
    t.disableGNodeRenderFeature = !0, t.userData = {

        isLightBandFace: !0
    }, t.setStyle(lightBandPreviewStyle), h.addNode(t)
})),
!0
}
getGNodesWhenSelected() {

    const e = [];
    return this.getGRep().children.forEach((t => {

        t.getType()   == =  math.GNODE_TYPE.GEdge ? e.push(t.geo.getCurve()) : t.getType()   == =  math.GNODE_TYPE.GCurves  &&  e.push(...t.geo)
    })),
[new math.GCurves(e)]
}
collectBrepShells() {

    const [e,
        t] = this.getPathAndCoord(),
    n = [math.math.Vector2.categoryEdgeElement()];
    n.push(new math.math.Vector2(this._db.width, 0)),
    n.push(new math.math.Vector2(this._db.width, this._db.height)),
    n.push(new math.math.Vector2(this._db.width - rt, this._db.height)),
    n.push(new math.math.Vector2(this._db.width - rt, at)),
    n.push(new math.math.Vector2(0, at)),
    n.push(new math.math.Vector2(0, 0));
    const dIY_FACE_COLOR = [];
    for (let e = 0; e < n.length - 1; ++e) dIY_FACE_COLOR.push(new math.math.Line2d(n[e], n[e + 1]));
    const a = new math.math.Loop(dIY_FACE_COLOR);
    this._db.profileFlipY  &&  a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
    !this._db.profileFlipY  &&  this._db.flip ? a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  a.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
    const i = new Map,
    s = gt(e, [a.getAllCurves()], t, math.brep.alg.PreviewType.PreviewOnly, i);
    return this.getMatrix().isIdentity()  ||  s.transform(this.getMatrix()),
    [s]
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
})),
this.setGRep(t)
}
};
lightSlotElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("LightSlotElement", dBLightSlotElement)], lightSlotElement);
class dBMoldingElement extends Qe {

    constructor() {

        super(...arguments),
        this.styleSeekId = "",
        this.profile = "",
        this.profileHeight = mOLDING_PROFILE_UNIT_SIZE,
        this.profileWidth = mOLDING_PROFILE_UNIT_SIZE,
        this.profileOriginHeight = mOLDING_PROFILE_UNIT_SIZE,
        this.profileOriginWidth = mOLDING_PROFILE_UNIT_SIZE,
        this.offsetX = 0,
        this.offsetY = 0,
        this.flip = !1,
        this.flipX = !1,
        this.flipY = !1,
        this.profileFlipX = !1,
        this.texture = "",
        this.normalTexture = "",
        this.iconSmall = "",
        this.contentType = "",
        this.pVersion = 0
    }
}
let moldingElement = class extends moldingElementBase {

    constructor() {

        super(...arguments),
        this.className = "MoldingElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a) {

    return super.diyComponentNodeInit(a),
    this._db.shellEleId = math,
    this._db.brepObjectTags = new Set(dIY_FACE_COLOR),
    this._db.styleSeekId = n.seekId,
    this._db.profile = e.svgPathHigh,
    this._db.directionX = e.directionX,
    this._db.directionY = e.directionY,
    this._db.coordOrigin = e.coordOrigin,
    this._db.profileHeight = e.profileHeight,
    this._db.profileWidth = e.profileWidth,
    this._db.profileOriginHeight = e.profileOriginHeight,
    this._db.profileOriginWidth = e.profileOriginWidth,
    this._db.offsetX = e.offsetX,
    this._db.offsetY = e.offsetY,
    this._db.flip = e.flip,
    this._db.flipX = e.flipX,
    this._db.flipY = e.flipY,
    this._db.profileFlipX = e.profileFlipX,
    this._db.iconSmall = e.iconSmall  ||  "",
    this._db.pathCurves = t,
    this._db.pVersion = 1,
    this._db.texture = n.texture  ||  "",
    this._db.normalTexture = n.normalTextureHigh  ||  "",
    e.contentType.includes("baseboard") ? this._db.contentType = "baseboard" : e.contentType.includes("cornice") ? this._db.contentType = "cornice" : e.contentType.includes("decoline") ? this._db.contentType = "decoline" : e.contentType.includes("positive angle line")  &&  (this._db.contentType = "positive angle line"),
    this.regenerateGRep(!1),
    this
}
get category() {

    return categoryMoldingElement
}
regenerateGRep(e = !0) {

    const [t,
        n] = this.getPathAndCoord();
    if (""   == =  this._db.contentType) return math.DebugWarn.warn(!1, "contentType无效", "zhouyang", "2020-12-28"),
    !1;
    const dIY_FACE_COLOR = bt(this._db.profile, this._db.contentType, this._db.pVersion);
    if (!dIY_FACE_COLOR) return !1;
    dIY_FACE_COLOR.transform(math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), new math.math.Vector2(this._db.profileWidth, this._db.profileHeight))),
    dIY_FACE_COLOR.translate({

        x: this._db.offsetX,
        y: this._db.offsetY
    }),
this._db.profileFlipX  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement())),
!this._db.profileFlipX  &&  this._db.flip ? dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipX  &&  this._db.flip  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), -math.math.CONST.PI_2))),
this._db.flipY  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
this._db.flipX  &&  dIY_FACE_COLOR.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()));
const a = new Map,
i = gt(t, [dIY_FACE_COLOR.getAllCurves()], n, math.brep.alg.PreviewType.PreviewOnly, a);
if (i.isEmpty()) return !1;
this.getMatrix().isIdentity()  ||  i.transform(this.getMatrix()),
this._db.CALC_brepBody = i;
const s = new math.GRep,
categoryComponentNode = new math.GBody(i, void 0, !1);
s.addNode(categoryComponentNode),
this._db.CALC_GRep = s;
const l = {

    face: Object(math.getFaceStyle)(categoryMoldingElement.getStyle()).face
};
l.face.materialType = "MeshPhongMaterial",
this._db.texture  &&  ""  ! ==   this._db.texture  &&  (l.face.texture = this._db.texture),
s.setStyle(l),
s.toRenderNode();
return vt(a, dIY_FACE_COLOR, this.getGRep().children[0], !1),
s._renderNode = void 0,
e  &&  this._attachMaterial(!1),
!0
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
    this._db.materialId = e  ||  math.ElementId.INVALID,
    this._db.texture = (null   == =  (n = this.getDoc().getElementById(this._db.materialId))  ||  void 0   == =  n ? void 0 : n.getFaceStyle().texture)  ||  "",
    t  &&  t.notRegenerateGRep  ||  this.regenerateGRep(!0)
}
replaceDecorator(e, t) {

    this._db.materialId = e,
    this.regenerateGRep(!0)
}
_attachMaterial(e = !0) {

    const t = this._db.getDoc().getElementById(this._db.materialId);
    if (!t) return;
    this._db.CALC_brepBody  ||  this.regenerateGRep(!1);
    const n = (e, t, n) => {

        var dIY_FACE_COLOR,
        a,
        i,
        s;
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
                })),
            t.style = Object(math.getFaceStyle)(dIY_FACE_COLOR)
        }
}
},
dIY_FACE_COLOR = this.getGRep();
e  &&  math.DebugWarn.assert(!1, "请调用regenerateGrep", "zhouyang", "");
const a = t.getFaceStyle(),
i = {
};
Object.assign(i, dIY_FACE_COLOR.getStyle().face),
Object.assign(i, a),
dIY_FACE_COLOR.traverse((e => {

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
})),
this.setGRep(dIY_FACE_COLOR)
}
};
moldingElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("MoldingElement", dBMoldingElement)], moldingElement);
class paveInfoUtil {

    static getBackgroundMaterial() {

        const e = new Ue.Material(paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId);
        return e.colorMode = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.colorMode,
        e.color = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.color,
        e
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
            pathEles: [...e,
                t]
        };
    if (t instanceof $e) {

        let math;
        if (n  &&  (math = t.getBrepShell().getEdgeByTag(dIY_FACE_COLOR.brepTag), math)) return {

            face: math,
            pathEles: [...e,
                t]
        };
    if (math = t.getBrepShell().getFaceByTag(dIY_FACE_COLOR.brepTag), math) return {

        face: math,
        pathEles: [...e,
            t]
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
    })),
[...t]
}
static getAllPaveRefDatasFromDecorator(e) {

    const t = new Map;
    return e.forEach((e => {

        const n = e.getMixPave();
        if (n)
        for (const [e, math] of this.getPaveRefDatas(n)) t.set(e, math)
    })),
[...t]
}
static getPaveRefDatas(e) {

    const t = new Map;
    return e.refs().forEach((e => {

        e.includes(Ue.PaveMetaPrefix) ? t.set(e, Ue.MiscManager.ins.getMeta(e).toJSON()) : t.set(e, "")
    })),
t
}
static createPaveDecorator(e, t, n) {

    const math = paveInfoUtil.getFacePaveInfo(t),
    dIY_FACE_COLOR = new Ue.MixPaveApi,
    a = dIY_FACE_COLOR.createMixPave({

        backgroundMaterial: paveInfoUtil.getBackgroundMaterial()
    });
dIY_FACE_COLOR.addRegion(a, math, n.clone());
const i = e.create(diyPaveFaceDecorator).init();
return i.setMixPave(a),
i
}
static updateMixPaveBackground(e, t) {

    const n = e.clone();
    try {

        return new Ue.MixPaveDecorator(e).updateBackground([t]),
        e.regions.length > 200 ? (console.error("铺贴区域过多"), n) : e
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
})),
{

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
})),
t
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
    e.forEach((e => e.getEdges().forEach((e => a.add(e))))),
    [...a].forEach((e => {

        e.getFaces().filter((e => dIY_FACE_COLOR.has(e))).length > 1  &&  a.delete(e)
    }));
n = math.brep.alg.ShellModelingUtil.detectFacesFromEdges(Array.from(a), t)[0].map((e => {

    const n = e.bc3ds.map((e => t.getCurve2d(e)));
    return new math.math.Loop(n)
}))
}
const dIY_FACE_COLOR = new math.math.Polygon;
return n.forEach((e => dIY_FACE_COLOR.addLoop(e, !1))),
dIY_FACE_COLOR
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
    return n = n.map((e => e.transformed(t))),
    (new math.math.Box3).setFromPoints(n)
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
    return t.time = "" + new Date,
    t.faceCount = countFaces(e),
    t.paveRefDatas = paveInfoUtil.getAllPaveRefDatas(e),
    function(e) {

        const t = new Set,
        n = new Set,
        dIY_FACE_COLOR = new Map;
        for (const math of e.doc) n.add(math.id.id),
        "DiyComponent"   == =  math._ctor_  &&  t.add(math),
        "DiyInstance"   == =  math._ctor_  &&  dIY_FACE_COLOR.set(math.id.id, math.componentId.id);
        let a = !1;
        for (const e of t) {

            let t = e.childrenIds  ||  [];
            t = t.filter((t => {

                const math = n.has(t);
                !math  &&  t > -1  &&  (a = !0);
                const i = dIY_FACE_COLOR.get(t)   == =  e.id.id;
                return math  &&  !i
            })),
        e.childrenIds = t
    }
a  &&  math.DebugWarn.warn(!1, iNVALID_FILE, "", "")
}(t),
t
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

        return this._db.shellElementId = e,
        this._db.faceTags = t,
        n  &&  this.setBrepFaces(n),
        this
    }
setBrepFaces(e) {

    const t = new math.GRep,
    n = getContinousFaceGNode(e, this.getShellElement());
    n  &&  (n[symbolFaceTag] = e[0].tag, t.addNode(n)),
    this.setGRep(t)
}
get category() {

    return categoryContinuousFaceElement
}
getFaces() {

    const e = this.getDoc().getElementById(this._db.shellElementId);
    return math.DebugWarn.warn(e, "shellEle为空", "xulai", "2020-08-10"),
    e ? this._db.faceTags.map((t => e.getBrepShell().getFaceByTag(t))) : []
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
})),
[...t]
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
    this.getShellElement().setFaceDecorator(t, e),
    this.setBrepFaces(this.getFaces())
}
getDecoratorId() {

    var e,
    t;
    return (null   == =  (t = null   == =  (e = this.getShellElement())  ||  void 0   == =  e ? void 0 : e.getFaceDecoratorByTag(this.getFaceTag()))  ||  void 0   == =  t ? void 0 : t.id)  ||  math.ElementId.INVALID
}
};
continuousFaceElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("ContinuousFaceElement", class extends Le {

    constructor() {

        super(...arguments), this.faceTags = []
    }
}, !1)], continuousFaceElement);
class dBDiyMaterilFaceDecorator extends math.DBElement {

    constructor() {

        super(...arguments),
        this.version = "",
        this.materialId = "",
        this.color = 16777215,
        this.blendColor = 16777215,
        this.colorMode = math.ENUM_COLOR_MODE.texture,
        this.textureRotation = 0,
        this.paveMethod = math.ENUM_PAVE_METHOD.REPEAT,
        this.textureOffsetX = 0,
        this.textureOffsetY = 0,
        this.textureURI = "",
        this.tileSizeX = 0,
        this.tileSizeY = 0,
        this.scaleX = 1,
        this.scaleY = 1,
        this.proportionalScale = !0,
        this.autoSizeToBox = !0,
        this.CALC_AlignOffsetX = 0,
        this.CALC_AlignOffsetY = 0,
        this.selfOffsetX = 0,
        this.selfOffsetY = 0
    }
}
let diyMaterilFaceDecorator = class extends iFaceDecorator {

    init(e, t = 16777215, n = 0, dIY_FACE_COLOR = math.ENUM_PAVE_METHOD.REPEAT, a = math.ENUM_COLOR_MODE.texture, i = 0, s = 0) {

        let categoryComponentNode,
        l,
        d,
        u;
        return this._db.version = "1.diy",
        e  &&  (this._db.materialId = e, categoryComponentNode = math.CataLogManager.getInstance().getProductBySeekIdFromCache(e), categoryComponentNode  &&  categoryComponentNode.getJsonData  &&  (l = categoryComponentNode.getJsonData("color"), d = categoryComponentNode.getJsonData("paveMethod"), u = categoryComponentNode.getJsonData("colorMode"))),
        this._db.color = void 0  ! ==   l ? l : t,
        this._db.textureRotation = n,
        this._db.paveMethod = void 0  ! ==   d ? d : dIY_FACE_COLOR,
        this._db.colorMode = void 0  ! ==   u ? u : a,
        this._db.textureOffsetX = i,
        this._db.textureOffsetY = s,
        this
    }
initTexture(e) {

    const t = Object.assign({
    }, e);
"blend"   == =  t.colorMode  &&  (t.blendColor = t.color, delete t.color),
t.id  &&  delete t.id,
t.seekId  &&  (t.materialId = t.seekId),
t.tileSize_x  &&  t.tileSize_y  &&  (t.tileSizeX = t.tileSize_x, t.tileSizeY = t.tileSize_y);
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
    return n[symbolDecoratorInfo] = this.id,
    n.setStyle({

        face: this.getFaceStyle()
    }),
n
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
    return e._db.CALC_AlignOffsetX = this._db.CALC_AlignOffsetX,
    e._db.CALC_AlignOffsetY = this._db.CALC_AlignOffsetY,
    e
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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

        super(...arguments),
        this.width = it,
        this.flip = !1,
        this.profileFlipY = !1
    }
}
let lightBandElement = class extends moldingElementBase {

    constructor() {

        super(...arguments),
        this.className = "LightBandElement"
    }
init(e, t, n, math, dIY_FACE_COLOR, a, i, s, categoryComponentNode) {

    return super.diyComponentNodeInit(categoryComponentNode),
    this._db.directionX = e,
    this._db.directionY = t,
    this._db.coordOrigin = n,
    this._db.pathCurves = math,
    this._db.flip = dIY_FACE_COLOR,
    this._db.profileFlipY = a,
    i  &&  (this._db.shellEleId = i),
    this._db.brepObjectTags = new Set(s),
    this._db.pathCurves = math,
    this.regenerateGRep(),
    this
}
get category() {

    return categoryLightBandElement
}
getFlip() {

    return this._db.flip
}
setFlip(e) {

    this._db.flip = e,
    this.regenerateGRep()
}
getWidth() {

    return this._db.width
}
setWidth(e) {

    this._db.width = e,
    this.regenerateGRep()
}
onLoad() {

    this.regenerateGRep()
}
regenerateGRep(e = !0, t) {

    var n;
    const [dIY_FACE_COLOR,
        a] = this.getPathAndCoord(),
    i = [new math.math.Vector2(2, 0)];
    i.push(i[0].translated({

        x: 0,
        y: this._db.width
    })),
i.push(i[0].translated({

    x: -2,
    y: this._db.width
})),
i.push(i[0].translated({

    x: -2,
    y: 0
})),
i.push(i[0].clone());
const s = [];
for (let e = 0; e < i.length - 1; ++e) s.push(new math.math.Line2d(i[e], i[e + 1]));
const categoryComponentNode = new math.math.Loop(s);
this._db.profileFlipY  &&  categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement())),
!this._db.profileFlipY  &&  this._db.flip ? categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightSlotElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2))) : this._db.profileFlipY  &&  this._db.flip  &&  categoryComponentNode.transform(math.math.Matrix3.makeMirror(math.math.Vector2.categoryEdgeElement(), math.math.Vector2.categoryLightBandElement()).preMultiply(math.math.Matrix3.makeRotate(math.math.Vector2.categoryEdgeElement(), math.math.CONST.PI_2)));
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
})),
h.enableRenderFeature = !1,
this.setGRep(h),
!0
}
getGNodesWhenSelected() {

    const e = [];
    return this.getGRep().traverse((t => {

        if (t.getType()   == =  math.GNODE_TYPE.GFace  ||  t.getType()   == =  math.GNODE_TYPE.GMesh) {

            const n = t.toRenderNodeForActive();
            n instanceof math.RenderMesh  &&  e.push(n)
        }
})),
e
}
};
var pARAMETRIC_SHAPE_TYPE;
lightBandElement = function(e, t, n, math) {

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("LightBandElement", dBLightBandElement)], lightBandElement),
function(e) {

    e.UNKNOWN = "unknown",
    e.CONE = "cone",
    e.SPHERE = "sphere",
    e.TORUS = "torus"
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

        super(...arguments),
        this.version = 0,
        this.CALC_brepBody = null,
        this.parametricShapeType = pARAMETRIC_SHAPE_TYPE.UNKNOWN,
        this.hostPlane = math.math.Plane.XOY(),
        this.coneRadiusAB = new math.math.Vector2(defaultConeRadiusAB.x, defaultConeRadiusAB.y),
        this.coneHeight = defaultConeHeight,
        this.coneClipHeight = defaultconeClipHeight,
        this.coneAngleRange = new math.math.Vector2(0, math.math.CONST.PI2),
        this.coneHasBottomFace = !0,
        this.sphereRadiusABC = new math.math.Vector3(defaultSphereRadiusABC.x, defaultSphereRadiusABC.y, defaultSphereRadiusABC.categoryRoomElement),
        this.sphereAngleRangeU = new math.math.Vector2(0, math.math.CONST.PI2),
        this.sphereAngleRangeV = new math.math.Vector2(-math.math.CONST.PI_2, math.math.CONST.PI_2),
        this.torusPathRadiusAB = new math.math.Vector2(defaultTorusPathRadiusAB.x, defaultTorusPathRadiusAB.y),
        this.torusProfileRadiusAB = new math.math.Vector2($t.x, $t.x),
        this.torusPathAngleRange = new math.math.Vector2(0, math.math.CONST.PI2),
        this.torusProfileAngleRange = new math.math.Vector2(0, math.math.CONST.PI2)
    }
}
let parametricShape = class extends parametricElement {

    constructor() {

        super(...arguments),
        this.className = "ParametricShape"
    }
init(e, t) {

    return this._db.parametricShapeType = e,
    this._db.hostPlane = t,
    this._db.version = 1,
    this._db.matrix = t.getCoord().getLocalToWorldMatrix(),
    this.regenerateGRep(!1),
    this
}
get category() {

    return categoryParametricShape
}
transform(e) {

    return super.transform(e),
    this.regenerateGRep(),
    !0
}
_updateGradeMatrix() {

    if (this._db.version < 1) {

        let e = _e.Vector3.categoryEdgeElement();
        this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.CONE ? e = new math.math.Vector3(this._db.coneRadiusAB.x, this._db.coneRadiusAB.y, 0) : this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.SPHERE ? e = new math.math.Vector3(this._db.sphereRadiusABC.x, this._db.sphereRadiusABC.y, this._db.sphereRadiusABC.categoryRoomElement) : this._db.parametricShapeType   == =  pARAMETRIC_SHAPE_TYPE.TORUS  &&  (e = new math.math.Vector3(this._db.torusPathRadiusAB.x + this._db.torusProfileRadiusAB.x, this._db.torusPathRadiusAB.y + this._db.torusProfileRadiusAB.y, this._db.torusProfileRadiusAB.y)),
        e.reverse();
        const t = this._db.hostPlane.getCoord();
        this._db.matrix = math.math.Matrix4.makeTranslate(e).preMultiply(t.getLocalToWorldMatrix()).preMultiplied(this._db.matrix),
        this._db.version = 1
    }
}
onLoad() {

    this._updateGradeMatrix(),
    this.regenerateGRep()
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
return dIY_FACE_COLOR.addNode(a),
a.getBodyChildren().forEach((e => {

    e.canGpuPick = !1, e.canSnap = !1
})),
dIY_FACE_COLOR.setStyle(this.category.getStyle()),
dIY_FACE_COLOR.elementId = this.id,
this.setGRep(dIY_FACE_COLOR),
dIY_FACE_COLOR.toRenderNode(t),
e  &&  this._attachMaterial(!1),
this._db.CALC_GRep = new math.GRep,
this._db.CALC_GRep.addNode(math.GRepRef.create(dIY_FACE_COLOR, this._db.id, {

    matrix: this.getMatrix()
})),
this._createBoxGNodes(),
!0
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

    this._db.materialId = e  ||  math.ElementId.INVALID,
    this.regenerateGRep()
}
replaceDecorator(e, t) {

    this._db.materialId = e,
    this.regenerateGRep()
}
getGNodesWhenSelected() {

    var e,
    t;
    if ((null   == =  (e = this.getGRep().children[1])  ||  void 0   == =  e ? void 0 : e.getType())  ! ==   math.GNODE_TYPE.GBody) return [];
    const n = [],
    dIY_FACE_COLOR = [];
    return null   == =  (t = this.getGRep().children[1])  ||  void 0   == =  t  ||  t.getBodyChildren().forEach((e => {

        var t, a;
        e.getType()   == =  math.GNODE_TYPE.GFace  &&  (null   == =  (t = e.userData)  ||  void 0   == =  t ? void 0 : t.isBoxGNode) ? n.push(e.toRenderNodeForActive()) : e.getType()   == =  math.GNODE_TYPE.GEdge  &&  (null   == =  (a = e.userData)  ||  void 0   == =  a ? void 0 : a.isBoxGNode)  &&  dIY_FACE_COLOR.push(e.geo.getCurve())
    })),
n.push(new math.GCurves(dIY_FACE_COLOR)),
n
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
})),
this.setGRep(n),
e  &&  this._createBoxGNodes()
}
_createBoxGNodes() {

    const e = this.getGRep(),
    t = e.getBoundingBox(),
    n = new math.GBody(this._boxToBody(t));
    n.getBodyChildren().forEach((e => {

        e.userData = {

            isBoxGNode: !0
        }, e.visible = !1, e[symbolDecoratorInfo] = this._db.materialId
})),
e.addNode(n)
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("ParametricShape", dBParametricShape)], parametricShape);
let guidelineElement = class extends dIYElement {

    init(e, t, n = !0) {

        return this._db.guideline = n ? new math.math.Line3d(e, t).extendDouble(math.math.CONST.MODEL_MAX_LENGTH / 10) : new math.math.Line3d(e, t),
        this.onLoad(),
        this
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
    },
e.addNode(t),
this.setGRep(e)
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
}([Object(math.elementMeta)("GuidelineElement", class extends oe {

    constructor() {

        super(...arguments), this.guideline = new math.math.Line3d
    }
}, !0)], guidelineElement),
function(e) {

    e.WALL_FACE = "wall_face",
    e.FLOOR_FACE = "floor_face",
    e.CEILING_FACE = "ceiling_face"
}(rOOM_FACE_TYPE  ||  (rOOM_FACE_TYPE = {
}));
class roomFaceCustomized extends math.ElementCustomizedBase {

    constructor(e) {

        super(),
        this._faceType = e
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
    t.transform(n),
    a.push(t)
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
        n.isValid() ? (dIY_FACE_COLOR.internalVisible = !1, dIY_FACE_COLOR.resetAllFacesDecoratorId(n)) : dIY_FACE_COLOR.regenerateGRep(),
        a.push(dIY_FACE_COLOR.id)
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
const p = d.addShells ? [...d.addShells,
    ...g] : [...g];
d = math.brep.alg.ShellEdit.facesAndShellsMerge(u, p, !1, d),
dIYModelingUtil.regenerateFaceAndEdges(e, d, void 0, l)
}
static regenerateFaceAndEdges(e, t, n, math) {

    var dIY_FACE_COLOR,
    a,
    i;
    const s = n  ||  shellElementUtil.getMergeContextShellEles(e),
    categoryComponentNode = [];
    t.deleteShells  &&  categoryComponentNode.push(...t.deleteShells),
    t.modifiedShellsMap  &&  categoryComponentNode.push(...Array.from(t.modifiedShellsMap.keys()));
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
    this.decoratorEvolution(e, math, n.getFaces().slice(), [], [], d, t.evolutionMap  ||  new Map),
    math.regenerateFaceAndEdge(),
    h.push(math)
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
        this.decoratorEvolution(e, s, math.addFaces  ||  [], math.modifiedFaces  ||  [], math.deleteFaces  ||  [], d, t.evolutionMap  ||  new Map),
        s.init(n).regenerateFaceAndEdge(n, {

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
    n.deleteShells  &&  i.push(...n.deleteShells),
    n.modifiedShellsMap  &&  i.push(...Array.from(n.modifiedShellsMap.keys()));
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
    this.decoratorEvolution(e, dIY_FACE_COLOR, math.getFaces().slice(), [], [], categoryComponentNode, n.evolutionMap  ||  new Map),
    dIY_FACE_COLOR.regenerateGRep(),
    t.addChildren(dIY_FACE_COLOR.id)
}
if (n.deleteShells) {

    const math = n.deleteShells.map((e => s.get(e.tag))).filter((e => !!e));
    if (math.length) {

        const n = math.map((e => e.id));
        t.deleteChildren(...n),
        e.deleteElementsById(...n)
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
    return dIY_FACE_COLOR.length ? dIY_FACE_COLOR.forEach((e => a.union(e.db.CALC_GRep.getBoundingBox()))) : e.db.CALC_GRep  &&  a.union(e.db.CALC_GRep.getBoundingBox()),
    a.intersectsBox(t)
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
                    e.push(t),
                    categoryComponentNode.set(dIY_FACE_COLOR, e)
                } else {

                u.delete(n);
                const math = dIY_FACE_COLOR.getMatrix(),
                a = paveInfoUtil.createTmpPaveFaces([t], null  ==  math ? void 0 : math.inversed()),
                i = paveInfoUtil.getFacePaveInfo(a);
                let s = dIY_FACE_COLOR.getMixPave().clone();
                s = paveInfoUtil.updateMixPaveBackground(s, i);
                const categoryComponentNode = e.create(diyPaveFaceDecorator).init();
                categoryComponentNode.setMixPave(s),
                math  &&  categoryComponentNode.transform(math),
                u.set(n, categoryComponentNode.id)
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
        i.setMixPave(a),
        math  &&  i.transform(math),
        i.setMtlContinuousFaces(t.id, d.map((e => e.tag))),
        h.forEach((e => u.set(e, i.id)))
    } else dIY_FACE_COLOR  &&  (h.forEach((e => u.delete(e))), null   == =  (a = n.getMtlContinuousFaces())  ||  void 0   == =  a  ||  a.faceTags.forEach((e => {

    u.delete(e)
})))
}
};
h(n),
h(dIY_FACE_COLOR, !0);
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
    })),
e.deleteElementsById(...n),
this.deleteInstances(e, ...dIY_FACE_COLOR),
e.deleteElementsById(...a);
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
    })),
e.deleteElementsById(...n),
this.deleteInstances(e, ...dIY_FACE_COLOR),
e.deleteElementsById(...a)
}
static clearEmptyComponents(e) {

    for (; this._clearEmptyComponents(e););
}
static _clearEmptyComponents(e) {

    const t = e.getAllElementsByCtor(diyComponent).filter((e => !e.hasInstance())),
    n = new Set;
    return t.forEach((e => {

        n.add(e.id.asInt()), e.getChildrenIds().forEach((e => n.add(e.asInt())))
    })),
!!n.size  &&  (e.deleteElementsById(...n), !0)
}
}
var wallFaceType,
dn = function(e, t, n, math) {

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
    return n.setContentTypeStr(t),
    n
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
dIYModelingUtil.decoratorEvolution(e, d, categoryComponentNode.getFaces().slice(), [], [], i),
d.regenerateGRep(),
s.push(d.id)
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
    math  ||  (math = [], dIY_FACE_COLOR.set(t, math)),
    e instanceof faceElement ? math.push(e.getFaceTag()) : e instanceof continuousFaceElement  &&  math.push(...e.getFaceTags())
}
if (!dIY_FACE_COLOR.size  &&  !a.length) return;
const i = n.getMatrix().inversed(),
s = n.getComponent();
s.addChildren(...a.map((e => e.id))),
a.forEach((e => {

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
})) : diyDeleteUtil.deleteDiyElements(e, t.id),
u.transform(i),
d.union(u.getBoundingBox()),
l.push(u);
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
        n[0].forEach((e => e.getEdges().forEach((e => a.add(e))))),
        [...a].forEach((e => {

            e.getFaces().filter((e => dIY_FACE_COLOR.has(e))).length > 1  &&  a.delete(e)
        }));
    const i = new Set;
    return a.forEach((e => {

        i.add(e.getStartVertex()), i.add(e.getEndVertex())
    })),
[...i].some((e => e.getEdges().filter((e => a.has(e))).length > 2)) ? void 0 : e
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
    return n = [],
    i.faceTags.forEach((e => {

        const t = categoryComponentNode.find((t => t instanceof faceElement  &&  t.getFaceTag()   == =  e));
        t  &&  n.push(t.id)
    })),
n
}
}
class buildingInfo {

    static getInstance() {

        return buildingInfo._instance  ||  (buildingInfo._instance = new buildingInfo),
        buildingInfo._instance
    }
constructor() {

    this._layerInfos = new Map,
    this._currentLayerIndex = 1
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

        this.allContentDataMap = new Map,
        this._roomInfos = [],
        this._celingFaces = [],
        this._roomInfos = e,
        this._elevation = t,
        this._layerHeight = n
    }
setContentDatas(e) {

    this.allContentDataMap.clear(),
    e.forEach((e => this.allContentDataMap.set(e.entityId, e)))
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

        this.faceElements = [],
        this._actived = !1,
        this._floorPolygon = e,
        this._actived = t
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

e.left = "left",
e.right = "right",
e.top = "top",
e.bottom = "bottom",
e.front = "front",
e.back = "back"
}(wallFaceType  ||  (wallFaceType = {
}));
class outWallInfo {

    constructor(e, t, n, math, dIY_FACE_COLOR, a) {

        this.faceElements = [],
        this.auxElements = [],
        this.openingFaceElements = [],
        this.middle = e,
        this.direction = t,
        this.outerWallSide = n,
        this.faceElements = math,
        this.auxElements = dIY_FACE_COLOR,
        this.openingFaceElements = a
    }
}
const uNIT_CONVERT_WITH_3D_TOOL = 1e3,
uNIT_CONVERT_WITH_DIY_1 = 100;

function vn(e, t) {

    const n = math.math.Matrix3.makeScale(math.math.Vector2.categoryEdgeElement(), uNIT_CONVERT_WITH_3D_TOOL),
    dIY_FACE_COLOR = e.map((e => math.math.Loader.load(e).transform(n))),
    a = t.map((e => e.map((e => math.math.Loader.load(e).transform(n))))),
    i = new math.math.Polygon;
    return i.addLoop(new math.math.Loop(dIY_FACE_COLOR), !1),
    a.forEach((e => i.addLoop(new math.math.Loop(e), !1))),
    i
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
    n.faceElements = math,
    a.push(n)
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
d ? a.forEach((e => d.addRoomInfo(e))) : (d = new gn(a, u, h), d.setContentDatas(t.allContentDatas), categoryComponentNode.addLayerInfo(l, d)),
d.setOutWallInfos(i),
d.setCelingFaces(s)
}
static _createRoomInfoElement(e, t, n, dIY_FACE_COLOR) {

    dIY_FACE_COLOR  &&  dIY_FACE_COLOR.textureURI  &&  "texture"   == =  dIY_FACE_COLOR.colorMode  &&  "c53afd8f-6b30-4d1b-8454-0138ff5d7147"   == =  dIY_FACE_COLOR.seekId  &&  delete dIY_FACE_COLOR.seekId;
    const a = dIY_FACE_COLOR ? function(e) {

        if (void 0  ! ==   (null  ==  e ? void 0 : e.color)  ||  void 0  ! ==   (null  ==  e ? void 0 : e.textureURI)) return 16316923   == =  e.color  &&  (e.color = 15790320),
        e.scaled  ||  (e.tileSize_x  *=  1e3, e.tileSize_y  *=  1e3, e.offsetX  *=  1e3, e.offsetY  *=  1e3, e.scaled = !0),
        {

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
})),
i.__isRoomFace = !0,
t.enableRenderFeature = !0,
i.setGRep(t),
i.getGRep().category = categoryRoomElement,
a ? i.getGRep().setStyle({

    face: a,
    line: categoryRoomElement.getStyle().line
}) : i.getGRep().setStyle(categoryRoomElement.getStyle()),
t.wireOnlySameAsWhite = !0,
t.wireframeStyle = categoryRoomElement.wireframeStyle,
i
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

    let t,
    n;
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
return h  &&  (h.setSameDirWithSurface(t.sameDirWithSurf), a.addNode(new math.GFace(h))),
n  &&  t.pocketInfos  &&  d.isPlane()  &&  this._addPocketGrep(t.pocketInfos, d, a),
l.forEach((e => {

    e.forEach((e => a.addCurve3d(e).canPick = !1))
})),
this._createRoomInfoElement(e, a, rOOM_FACE_TYPE.FLOOR_FACE, t.fpMaterialData)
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
        n  +=  math,
        n  +=  4 - math % 4;
        const s = t.getUint32(n, !0);
        n  +=  4;
        const categoryComponentNode = t.getUint16(n, !0);
        n  +=  2;
        const l = t.getUint16(n, !0);
        n  +=  2;
        const d = {
        };
    d.vertices = new Float32Array(e, n, 3 * s),
    n  +=  3 * s * 4,
    categoryComponentNode  &&  (d.normals = new Float32Array(e, n, 3 * s), n  +=  3 * s * 4),
    l  &&  (d.uvs = new Float32Array(e, n, 2 * s), n  +=  2 * s * 4);
    const u = d.vertices.length / 3;
    d.indices = new Uint32Array(u);
    for (let e = 0; e < u; e++) d.indices[e] = e;
    d.name = i,
    dIY_FACE_COLOR.push(d)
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
    this._nearlyEquals(s.y, 0) ? this._nearlyEquals(s.x, 0) ? this._nearlyEquals(s.categoryRoomElement, 0)  ||  (categoryComponentNode = a / s.categoryRoomElement) : categoryComponentNode = dIY_FACE_COLOR / s.x : categoryComponentNode = i / s.y,
    n.min.multiply(categoryComponentNode),
    n.max.multiply(categoryComponentNode);
    const l = n.getCenter().multiply(-1),
    d = math.math.Matrix4.makeTranslate({

        x: l.x,
        y: l.y,
        categoryRoomElement: l.categoryRoomElement
    }),
u = (new math.math.Matrix4).multiplyScalar(categoryComponentNode),
h = math.math.Matrix4.makeRotate(math.math.Vector3.categoryEdgeElement(), math.math.Vector3.categoryLightBandElement(1), Math.PI / 2);
return h.preMultiply(d).preMultiply(u),
h
}
_getMeshsBounding(e) {

    const t = new math.math.Box3;
    for (const n of e) {

        const e = n.vertices,
        dIY_FACE_COLOR = new math.math.Box3;
        for (let t = 0; t < e.length; t  +=  3) dIY_FACE_COLOR.expandByPoint(new math.math.Vector3(e[t], e[t + 1], e[t + 2]));
        t.expandByPoint(dIY_FACE_COLOR.max),
        t.expandByPoint(dIY_FACE_COLOR.min)
    }
return t
}
_nearlyEquals(e, t, n = 1e-6) {

    return Math.abs(e - t)  <=  n
}
_applyMatrix(e, t) {

    for (let n = 0; n < e.length; n  +=  3) {

        const dIY_FACE_COLOR = new math.math.Vector3(e[n], e[n + 1], e[n + 2]);
        dIY_FACE_COLOR.transform(t),
        e[n] = dIY_FACE_COLOR.x,
        e[n + 1] = dIY_FACE_COLOR.y,
        e[n + 2] = dIY_FACE_COLOR.categoryRoomElement
    }
}
}
class Cn extends math.ResourceCache {

    constructor() {

        super(...arguments),
        this._meshDataByKey = new Map
    }
clear() {

    this._meshDataByKey.clear()
}
_doSet(e, t, n) {

    this._meshDataByKey.set(e, t),
    super._doSet(e, t, n)
}
_doGet(e, t) {

    const n = this._meshDataByKey.get(e);
    return n  &&  super._doGet(e, t),
    n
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

        return this._entityId = e,
        this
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

    var dIY_FACE_COLOR,
    a = arguments.length,
    i = a < 3 ? t : null   == =  math ? math = Object.getOwnPropertyDescriptor(t, n) : math;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, t, n, math);
    else
    for (var s = e.length - 1; s  >=  0; s--)(dIY_FACE_COLOR = e[s])  &&  (i = (a < 3 ? dIY_FACE_COLOR(i) : a > 3 ? dIY_FACE_COLOR(t, n, i) : dIY_FACE_COLOR(t, n))  ||  i);
    return a > 3  &&  i  &&  Object.defineProperty(t, n, i),
    i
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

    var l,
    d;
    const u = [];
    for (const e of n) u.push(e * s);
    const h = new math.math.Matrix3;
    if (t.diffuseMapUvTransform  &&  h.fromArray(t.diffuseMapUvTransform.elements), !h.isIdentity()) {

        const e = [];
        for (let t = 0; t < a.length; t  +=  2) {

            const n = new math.math.Vector2(a[t], a[t + 1]).transform(h);
            e.push(n.x),
            e.push(n.y)
        }
    a = Float32Array.from(e)
}
const f = new math.GMesh(Float32Array.from(u), i, dIY_FACE_COLOR, a);
f.keepUV = !0,
f.name = e,
f.setStyle({

    face: {

        texture: t.texture,
        color: t.color,
        opacity: t.isTransparent ? .99 : t.opacity
    }
});
const g = null   == =  (d = null   == =  (l = categoryComponentNode.meshMaterials)  ||  void 0   == =  l ? void 0 : l[e])  ||  void 0   == =  d ? void 0 : d[0];
return g  &&  (g.scaled  ||  (g.scaled = !0, g.tileSize_x  *=  1e3, g.tileSize_y  *=  1e3), f[symbolDecoratorInfo] = g),
f.userData = {

    edgeInvisible: !0
},
f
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

        categoryComponentNode.fromArray(t.elements),
        n  &&  categoryComponentNode.multiply((new math.math.Matrix4).fromArray(n.elements));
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
        n.regenerateGRep(),
        e.push(n.id)
    }
e.push(...n),
n.push(this._doc.create(diyComponent).init(e, !1).createInstance().id)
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
    n.push(t),
    dIY_FACE_COLOR.push(new math.brep.Vertex(t))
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
        d.addEdge(e),
        a.push(t),
        categoryComponentNode = !1;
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
d.addFace(u),
i.push(u),
a.customData.isSmoothFace  &&  categoryComponentNode.push({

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
let h,
f,
g,
p,
y = Number.POSITIVE_INFINITY,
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
})),
dIY_FACE_COLOR  &&  h  &&  g  &&  h  ! ==   g  &&  m < y + 10 ? {

    node: h,
    createLightSlotPreviewGNode: f
} : {

node: g,
createLightSlotPreviewGNode: p
}
}

function suckPaveFromGNode(e, t, n) {

    let dIY_FACE_COLOR,
    a,
    i;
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
    t.getVertexes().forEach((e => i.add(e.getPoint()))),
    i.multiply(1 / t.getVertexes().length);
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
a.forEach((e => s.add(e.getPoint()))),
s.multiply(1 / a.size);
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
    t.getVertexes().forEach((e => a.add(e.getPoint()))),
    a.multiply(1 / t.getVertexes().length);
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
})),
i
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
    let l,
    d;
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
categoryComponentNode.push(s[s.length - 1].getEndPt()),
categoryComponentNode.map((e => e.multiply(t)));
const l = s.reduce(((e, n) => e + n.getLength() * t), 0);
let d,
u = 0,
h = 0,
f = "molding";
e instanceof lightSlotElement  &&  (u = e.getWidth(), h = e.getHeight(), f = "lightslot"),
e instanceof moldingElement  &&  (u = e.getProfileWidth(), h = e.getProfileHeight(), f = "molding"),
e instanceof lightBandElement  &&  (u = e.getWidth(), f = "lightband"),
u  *=  t * a,
h  *=  t * a;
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
if (new math.DocSaver(s).syncLoad(dIY_FACE_COLOR)) return t  &&  (s._unitConvert = t),
null  ==  s ? void 0 : s.getUUID()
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
    t.undoList = [],
    t.redoList = []
}
static getFirstLevelInstanceMetaData(e, t = 1) {

    const n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"),
    [];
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
        t.length  &&  (a = t[0].db.getJsonData("defaultContentTypeStr")  ||  ""),
        categoryComponentNode.push(this._getInstanceMeta(void 0, e, a, dIY_FACE_COLOR))
    }
return categoryComponentNode
}
static getGussetMaterials(e) {

    const t = new Map,
    n = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!n) return console.warn("文档未打开"),
    t;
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
    if (!a) return console.warn("文档未打开"),
    dIY_FACE_COLOR;
    const i = a._unitConvert  ||  1;
    let s = [];
    return s = n ? a.filterElements((e => e instanceof dIYElement)) : t ? a.getElementsByIds(t) : a.filterElements((e => this._isFirstLevelElement(e))),
    s = s.filter((e => e.isElementVisible())),
    s.forEach((e => {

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
})),
dIY_FACE_COLOR
}
static getBreps(e, t, n, dIY_FACE_COLOR) {

    const a = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!a) return void console.warn("文档未打开");
    let i = [];
    i = t ? a.filterElements((e => e instanceof dIYElement)) : n ? a.getElementsByIds(n) : a.filterElements((e => this._isFirstLevelElement(e))),
    i = i.filter((e => e.isElementVisible()  &&  e instanceof dIYElement));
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
    a = t ? dIY_FACE_COLOR.filterElements((e => e instanceof dIYElement)) : n ? dIY_FACE_COLOR.getElementsByIds(n) : dIY_FACE_COLOR.filterElements((e => this._isFirstLevelElement(e))),
    a = a.filter((e => e.isElementVisible()  &&  e instanceof dIYElement));
    const i = new Set;
    return a.forEach((e => {

        e instanceof interactiveBrepElement ? i.add(e.getShellElement()) : i.add(e)
    })),
[...i].map((e => {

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
    a = n ? dIY_FACE_COLOR.getElementsByIds(n) : dIY_FACE_COLOR.filterElements((e => e instanceof diyComponentNode  &&  !(e instanceof diyInstance)  &&  e.isOrphan())),
    a = a.filter((e => e.isElementVisible()));
    const i = dIY_FACE_COLOR._unitConvert  ||  1,
    s = new math.math.Plane(t.getOrigin().multiply(1 / i), t.getUDir(), t.getVDir()),
    categoryComponentNode = Dn.export2DProjection(e, s, a);
    if (i) {

        const e = [];
        null  ==  categoryComponentNode  ||  categoryComponentNode.unioned.forEach((t => t.forEach((t => e.push(...t))))),
        null  ==  categoryComponentNode  ||  categoryComponentNode.items.forEach((({

            paths: t
        }) => {

        t.forEach((({

            paths: t
        }) => e.push(...t.flat())))
})),
e.forEach((e => {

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
    if (!n) return console.warn("文档未打开"),
    "";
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
return categoryComponentNode.birthVersion = n.getBirthVersion(),
categoryComponentNode.doc = Array.from(s).filter((e => e.shouldSave())).map((e => Object.assign({

    _ctor_: e.constructor._meta_.ctor
}, e.db.dump()))),
categoryComponentNode.paveRefDatas = paveInfoUtil.getAllPaveRefDatasFromDecorator(Array.from(s).filter((e => e instanceof diyPaveFaceDecorator))),
JSON.stringify(categoryComponentNode)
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
    scale: [1,
        1,
        1],
    rotation: [0,
        0,
        0],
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

    var dIY_FACE_COLOR,
    a,
    i,
    s,
    categoryComponentNode,
    l,
    d;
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
for (const e of h.doc) e.id.id = null  ! ==   (a = n[e.id.id])  &&  void 0  ! ==   a ? a : 0,
e.parentId  &&  (e.parentId.id = null  ! ==   (i = n[e.parentId.id])  &&  void 0  ! ==   i ? i : 0),
"DIYShellElement"   == =  e._ctor_ ? null   == =  (s = e.faceTagToDecoratorIdMap)  ||  void 0   == =  s  ||  s.forEach((e => {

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
})),
null  ==  v ? void 0 : v.id.asInt()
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
    if (!n) return console.warn("文档未打开"),
    !1;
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
    if (!dIY_FACE_COLOR) return console.warn("文档未打开"),
    [];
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
    })),
math
};
if (n) {

    const e = dIY_FACE_COLOR.getElementsByIds(n).filter((e => e.category   == =  categoryDiyInstance));
    e.forEach((e => {

        const t = l(e, (e => e.category   == =  categoryLightBandElement), e.getMatrix());
        i.push(...t)
    })),
e.forEach((e => {

    const t = l(e, (e => e.category   == =  categoryLightSlotElement), e.getMatrix());
    s.push(...t)
}))
} else i = dIY_FACE_COLOR.getAllElementsByCtor(lightBandElement).filter((e => !e.getParent())),
s = dIY_FACE_COLOR.getAllElementsByCtor(lightSlotElement).filter((e => !e.getParent()));
const d = dIY_FACE_COLOR._unitConvert  ||  1;
return [...i,
    ...s].forEach((e => {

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
})),
a
}
static getPathsOnPlane(e, t, n = .001, dIY_FACE_COLOR, a) {

    const i = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!i  ||  !t) return [];
    const s = [];
    try {

        let e = [];
        e = dIY_FACE_COLOR ? i.getElementsByIds(dIY_FACE_COLOR) : i.filterElements((e => e instanceof diyComponentNode  &&  !(e instanceof diyInstance)  &&  e.isOrphan())),
        e = e.filter((e => e.isElementVisible()));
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

return console.error(e),
s
}
return s
}
static getElesBoundingBox(e, t, n) {

    const dIY_FACE_COLOR = [],
    a = math.DocumentManager.getInstance().getDocumentByUUID(e);
    if (!a) return console.warn("文档未打开"),
    dIY_FACE_COLOR;
    try {

        const e = a._unitConvert  ||  1;
        if (!t) {

            const t = a.filterElements((e => this._isFirstLevelElement(e)  &&  e.isElementVisible())),
            dIY_FACE_COLOR = new math.math.Box3;
            return t.forEach((e => dIY_FACE_COLOR.union(e.getGRep().getBoundingBox()))),
            [St(dIY_FACE_COLOR.expandByScalar(e), n)]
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
    if (!t) return console.warn("文档未打开"),
    [];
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
            for (let t = 0; t < 4; t++) math.push(n[4 * e + t].clone()),
            math.push(n[4 * e + (t + 1) % 4].clone());
            for (let e = 0; e < 4; e++) math.push(n[e].clone()),
            math.push(n[e + 4].clone());
            return math = math.map((n => (t  &&  n.transform(t), n.x  *=  e, n.y  *=  e, n.categoryRoomElement  *=  e, n))),
            {

                points: [math]
            }
    }
if (dIY_FACE_COLOR.face instanceof math.brep.Edge) {

    const n = dIY_FACE_COLOR.face.getCurve().discrete();
    let math = [];
    return n.forEach(((e, t) => {

        math.push(e), 0  ! ==   t  &&  t  ! ==   n.length - 1  &&  math.push(e.clone())
    })),
math = math.map((n => (t  &&  n.transform(t), n.x  *=  e, n.y  *=  e, n.categoryRoomElement  *=  e, n))),
{

    points: [math]
}
}
if (dIY_FACE_COLOR.face instanceof math.brep.Face) {

    const n = new math.GFace(dIY_FACE_COLOR.face).toRenderNodeForActive();
    let a = n.getVerts();
    t  &&  (a = this._transformArrays(a, t)),
    a = a.map((t => t * e));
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
    let d,
    u = "",
    h = "";
    if (l.node.getType()   == =  math.GNODE_TYPE.GNodeRef) {

        d = l.node.getOriginGNode();
        let e = l.node.getElementPath();
        e = e.filter((e => {

            var t;
            return (null   == =  (t = s.getElementById(e))  ||  void 0   == =  t ? void 0 : t.category)   == =  categoryDiyInstance
        })),
    u = e.join("/") + "/"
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
        n ? s.vecTransform(t) : s.transform(t),
        dIY_FACE_COLOR  &&  s.normalize(),
        a.push(...s.toArray3())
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
    return s.multiply(dIY_FACE_COLOR),
    {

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
        n.push(...t),
        t.forEach((t => {

            n.push(...this._getAllDependentEles(e, t))
        }))
}
return n
}
}
dmDiyApi.version = "1.0.106",
dmDiyApi._initialized = !1;
const isValidSeekId = e => "string"  ==  typeof e  &&  36   == =  e.length
}
