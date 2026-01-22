/**
 * Module: H
 * Original ID: 969029
 * Exports: a, profileFamily, expr, calculators, DBWinSubPart, WinSubPart, IParamTree, I3DViewerEditParams, getEditParams, editWDHParams, editParamTree, regenerateTopDoc, MetaManager, DBSketchForm, DBFeature, DBExtrudeFeature, DBFeaturedForm, TAG_UDR, EN_FORM_TAG, DBDIYFeature, DBNgArrayElement, IGetSetPath3d, ExtrudeFeature, SweepFeature, SketchForm, NgArrayElement, FeaturedForm, IFeature, DIYFeature, Constraint3D, DBConstraint3D, EnConstraint3DType, addConstr3dArrow, OffsetAndPushGFaceFeature, ExtrudeByGFaceFeature, DBExtrudeByGFaceFeature, DBOffsetAndPushGFaceFeature, DBEllipsePullPushFeature, EllipsePullPushFeature, splitDiyRegion, pullPushAndReturnSideFaces, getRectFaceObb, getCoedgeNewTagWithGNodeId, replaceShellTagWithGNodeId, defaultEdgeTopoName, calcMoldingProfileLoop, getMoldingOffset, sweepAlongFaceWires, wallSdkSortPt, wallSdkSortCurves, getHideFaces, calcLightXXProfile, gfaceKeyToCoedgeTags, NgMolding, INgMolding, NgLightXX, INgLightSlot, INgLightBand, DBNgMolding, DBNgLightXX, categoryExtrudeFeature, categorySweepFeature, categoryFeaturedForm, categoryDiyFeature, categoryNgArray, globalHasNoView, categoryNgMolding, categoryNgLightXX, categoryExtrudeByGFace, generatePpPanelSetting, ITreeNode, EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE, EN_PROPERTY_PANEL_CONTENT_TYPE, getTreeDataForUI, checkTreeDataMeaningful, EN_PROPERTY_PANEL_DEFAULT_BASE_VARIABLE_KEY, EN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY, EN_PROPERTY_TREE_NODE_DEEP_MAX, generateContentPpPanelSetting, getContentInitialVariables, checkWallVariableByName, IPropertyPanelData, IInputData, EN_UNITS_TYPE, IInputCallBack, IInstanceFilterCallBack, uuidForPpPanelStore, EN_PROPERTY_PANEL_ITEM_TYPE, EN_PROPERTY_PANEL_ROTATE_TYPE, EN_PROPERTY_PANEL_FLOOR_HEIGHT_TYPE, EN_PROPERTY_PANEL_LR_MOLDING_TYPE, IDIYMatInfo, IGripDimension, IMaterilOrPave, editParamsBySDK, SDKExporter, IExportedBRep, IExportedContent, IExportedInstance, IExportedArray, ISDKExportable, BackendCategoryMap, sketchToPath, solveSketch, calcSweepProfileSketchPlane, ArrowType, SketchBase, SketchElement, DBSketch, EN_SKETCH_MODE, ISketchTag, DBSketchBase, DBSketchCurve, SketchLine2d, SketchArc2d, DBSketchLine2d, EN_SKETCH_LINE_TAG, SketchObject, SketchCurve2d, SketchCurve, getGripDimensionConfig, Path3dElement, SketchCurve3d, SketchUtil, ConstraintUtil, categorySketch, categoryDimConstraint, categorySketchCurve, categorySketchCurve2d, categorySketchLine, categoryGeoConstraint, categorySketchCurve3d, CategorySketchObject, GeoConstraint, DimConstraint, globalDimGRepConfig, DBDimConstraint, SketchConstraint, EnConstraintType, SolveSketchRequest, sketchToPolygons, sketchToPolycurve, deleteSketchCurves, tryToSolveSketchInTrsct, interpolateEditVariables, interpolateEditDimension, ReferencePlane, DBReferencePlane, categoryReferencePlane, categorySketchArc, JSON_DATA_KEY_INSTANCE_REPLACEABLE, JSON_DATA_KEY_INSTANCE_REPLACE_TYPE, IFaceDecorator, DBDiyMaterilFaceDecorator, DiyMaterilFaceDecorator, ICanBeDecoratedElement, castIMaterialElement, IDecoratorContext, loadMaterial, DecoratedGRepCalculator, IDecoratorBrushInfo, IFpMaterialData, symbolDecoratorInfo, symbolFaceTag, INVALID_FILE, PaveUtil, DiyPaveFaceDecorator, PaveInfoUtil, DiyFaceDecoratorMgr, suckPaveFromGNode, loadMetaRecursively, NgFaceContinuous, addPrefixForBrepTags, getPolygons, calculateVariables, CALC_PolygonTopoTrack, CALC_Polyx, W, D, H
 * Dependencies: uUtj, Xjow, Ctxw, sa1H, KJDk, wElP, /7QA
 */

(e, t, n) => {

    ! function(e, t) {

        for (var n in t) e[n] = t[n]
    }(t, function(e) {

    var t = {
    };

function n(calculators) {

    if (t[calculators]) return t[calculators].exports;
    var profileFamily = t[calculators] = {

        metaManager: calculators,
        l: !1,
        exports: {
        }
};
return e[calculators].call(profileFamily.exports, profileFamily, profileFamily.exports, n), profileFamily.l = !0, profileFamily.exports
}
return n.categoryExtrudeByGFace = e, n.c = t, n.d = function(e, t, calculators) {

    n.calculators(e, t)  ||  Object.defineProperty(e, t, {

        enumerable: !0,
        get: calculators
    })
}, n.profileFamily = function(e) {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
}, n.t = function(e, t) {

if (1 & t  &&  (e = n(e)), 8 & t) return e;
if (4 & t  &&  "object"  ==  typeof e  &&  e  &&  e.__esModule) return e;
var calculators = Object.create(null);
if (n.profileFamily(calculators), Object.defineProperty(calculators, "default", {

    enumerable: !0,
    value: e
}), 2 & t  &&  "string"  !=  typeof e)
for (var profileFamily in e) n.d(calculators, profileFamily, function(t) {

    return e[t]
}.bind(null, profileFamily));
return calculators
}, n.n = function(e) {

var t = e  &&  e.__esModule ? function() {

    return e.default
} : function() {

return e
};
return n.d(t, "expr", t), t
}, n.calculators = function(e, t) {

return Object.prototype.hasOwnProperty.call(e, t)
}, n.categoryNgMolding = "", n(n.s = 0)
}({

"/7QA": function(e, t, n) {

    "use strict";
    n.profileFamily(t), n.d(t, "profileFamily", (function() {

        return profileFamily
    })), n.d(t, "expr", (function() {

    return expr
})), n.d(t, "calculators", (function() {

return calculators
})), n.d(t, "DBWinSubPart", (function() {

return dBWinSubPart
})), n.d(t, "WinSubPart", (function() {

return winSubPart
})), n.d(t, "IParamTree", (function() {
})), n.d(t, "I3DViewerEditParams", (function() {
})), n.d(t, "getEditParams", (function() {

return getEditParams
})), n.d(t, "editWDHParams", (function() {

return editWDHParams
})), n.d(t, "editParamTree", (function() {

return editParamTree
})), n.d(t, "regenerateTopDoc", (function() {

return regenerateTopDoc
})), n.d(t, "MetaManager", (function() {

return metaManager.MetaManager
})), n.d(t, "DBSketchForm", (function() {

return dBSketchForm
})), n.d(t, "DBFeature", (function() {

return dBFeature
})), n.d(t, "DBExtrudeFeature", (function() {

return dBExtrudeFeature
})), n.d(t, "DBFeaturedForm", (function() {

return dBFeaturedForm
})), n.d(t, "TAG_UDR", (function() {

return tAG_UDR
})), n.d(t, "EN_FORM_TAG", (function() {

return eN_FORM_TAG
})), n.d(t, "DBDIYFeature", (function() {

return dBDIYFeature
})), n.d(t, "DBNgArrayElement", (function() {

return dBNgArrayElement
})), n.d(t, "IGetSetPath3d", (function() {
})), n.d(t, "ExtrudeFeature", (function() {

return extrudeFeature
})), n.d(t, "SweepFeature", (function() {

return sweepFeature
})), n.d(t, "SketchForm", (function() {

return sketchForm
})), n.d(t, "NgArrayElement", (function() {

return ngArrayElement
})), n.d(t, "FeaturedForm", (function() {

return featuredForm
})), n.d(t, "IFeature", (function() {

return iFeature
})), n.d(t, "DIYFeature", (function() {

return dIYFeature
})), n.d(t, "Constraint3D", (function() {

return constraint3D
})), n.d(t, "DBConstraint3D", (function() {

return dBConstraint3D
})), n.d(t, "EnConstraint3DType", (function() {

return enConstraint3DType
})), n.d(t, "addConstr3dArrow", (function() {

return addConstr3dArrow
})), n.d(t, "OffsetAndPushGFaceFeature", (function() {

return offsetAndPushGFaceFeature
})), n.d(t, "ExtrudeByGFaceFeature", (function() {

return extrudeByGFaceFeature
})), n.d(t, "DBExtrudeByGFaceFeature", (function() {

return dBExtrudeByGFaceFeature
})), n.d(t, "DBOffsetAndPushGFaceFeature", (function() {

return dBOffsetAndPushGFaceFeature
})), n.d(t, "DBEllipsePullPushFeature", (function() {

return dBEllipsePullPushFeature
})), n.d(t, "EllipsePullPushFeature", (function() {

return ellipsePullPushFeature
})), n.d(t, "splitDiyRegion", (function() {

return splitDiyRegion
})), n.d(t, "pullPushAndReturnSideFaces", (function() {

return pullPushAndReturnSideFaces
})), n.d(t, "getRectFaceObb", (function() {

return getRectFaceObb
})), n.d(t, "getCoedgeNewTagWithGNodeId", (function() {

return getCoedgeNewTagWithGNodeId
})), n.d(t, "replaceShellTagWithGNodeId", (function() {

return replaceShellTagWithGNodeId
})), n.d(t, "defaultEdgeTopoName", (function() {

return $e
})), n.d(t, "calcMoldingProfileLoop", (function() {

return calcMoldingProfileLoop
})), n.d(t, "getMoldingOffset", (function() {

return getMoldingOffset
})), n.d(t, "sweepAlongFaceWires", (function() {

return sweepAlongFaceWires
})), n.d(t, "wallSdkSortPt", (function() {

return wallSdkSortPt
})), n.d(t, "wallSdkSortCurves", (function() {

return wallSdkSortCurves
})), n.d(t, "getHideFaces", (function() {

return getHideFaces
})), n.d(t, "calcLightXXProfile", (function() {

return calcLightXXProfile
})), n.d(t, "gfaceKeyToCoedgeTags", (function() {

return gfaceKeyToCoedgeTags
})), n.d(t, "NgMolding", (function() {

return ngMolding
})), n.d(t, "INgMolding", (function() {
})), n.d(t, "NgLightXX", (function() {

return ngLightXX
})), n.d(t, "INgLightSlot", (function() {
})), n.d(t, "INgLightBand", (function() {
})), n.d(t, "DBNgMolding", (function() {

return dBNgMolding
})), n.d(t, "DBNgLightXX", (function() {

return dBNgLightXX
})), n.d(t, "categoryExtrudeFeature", (function() {

return categoryExtrudeFeature
})), n.d(t, "categorySweepFeature", (function() {

return categorySweepFeature
})), n.d(t, "categoryFeaturedForm", (function() {

return categoryFeaturedForm
})), n.d(t, "categoryDiyFeature", (function() {

return categoryDiyFeature
})), n.d(t, "categoryNgArray", (function() {

return categoryNgArray
})), n.d(t, "globalHasNoView", (function() {

return globalHasNoView
})), n.d(t, "categoryNgMolding", (function() {

return categoryNgMolding
})), n.d(t, "categoryNgLightXX", (function() {

return categoryNgLightXX
})), n.d(t, "categoryExtrudeByGFace", (function() {

return categoryExtrudeByGFace
})), n.d(t, "generatePpPanelSetting", (function() {

return generatePpPanelSetting
})), n.d(t, "ITreeNode", (function() {
})), n.d(t, "EN_PROPERTY_PANEL_WIN_SUB_PART_TYPE", (function() {

return eN_PROPERTY_PANEL_WIN_SUB_PART_TYPE
})), n.d(t, "EN_PROPERTY_PANEL_CONTENT_TYPE", (function() {

return eN_PROPERTY_PANEL_CONTENT_TYPE
})), n.d(t, "getTreeDataForUI", (function() {

return getTreeDataForUI
})), n.d(t, "checkTreeDataMeaningful", (function() {

return checkTreeDataMeaningful
})), n.d(t, "EN_PROPERTY_PANEL_DEFAULT_BASE_VARIABLE_KEY", (function() {

return eN_PROPERTY_PANEL_DEFAULT_BASE_VARIABLE_KEY
})), n.d(t, "EN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY", (function() {

return eN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY
})), n.d(t, "EN_PROPERTY_TREE_NODE_DEEP_MAX", (function() {

return eN_PROPERTY_TREE_NODE_DEEP_MAX
})), n.d(t, "generateContentPpPanelSetting", (function() {

return generateContentPpPanelSetting
})), n.d(t, "getContentInitialVariables", (function() {

return getContentInitialVariables
})), n.d(t, "checkWallVariableByName", (function() {

return checkWallVariableByName
})), n.d(t, "IPropertyPanelData", (function() {
})), n.d(t, "IInputData", (function() {
})), n.d(t, "EN_UNITS_TYPE", (function() {

return eN_UNITS_TYPE
})), n.d(t, "IInputCallBack", (function() {
})), n.d(t, "IInstanceFilterCallBack", (function() {
})), n.d(t, "uuidForPpPanelStore", (function() {

return uuidForPpPanelStore
})), n.d(t, "EN_PROPERTY_PANEL_ITEM_TYPE", (function() {

return eN_PROPERTY_PANEL_ITEM_TYPE
})), n.d(t, "EN_PROPERTY_PANEL_ROTATE_TYPE", (function() {

return eN_PROPERTY_PANEL_ROTATE_TYPE
})), n.d(t, "EN_PROPERTY_PANEL_FLOOR_HEIGHT_TYPE", (function() {

return eN_PROPERTY_PANEL_FLOOR_HEIGHT_TYPE
})), n.d(t, "EN_PROPERTY_PANEL_LR_MOLDING_TYPE", (function() {

return eN_PROPERTY_PANEL_LR_MOLDING_TYPE
})), n.d(t, "IDIYMatInfo", (function() {
})), n.d(t, "IGripDimension", (function() {
})), n.d(t, "IMaterilOrPave", (function() {
})), n.d(t, "editParamsBySDK", (function() {

return editParamsBySDK
})), n.d(t, "SDKExporter", (function() {

return sDKExporter
})), n.d(t, "IExportedBRep", (function() {
})), n.d(t, "IExportedContent", (function() {
})), n.d(t, "IExportedInstance", (function() {
})), n.d(t, "IExportedArray", (function() {
})), n.d(t, "ISDKExportable", (function() {
})), n.d(t, "BackendCategoryMap", (function() {

return backendCategoryMap
})), n.d(t, "sketchToPath", (function() {

return sketchToPath
})), n.d(t, "solveSketch", (function() {

return solveSketch
})), n.d(t, "calcSweepProfileSketchPlane", (function() {

return calcSweepProfileSketchPlane
})), n.d(t, "ArrowType", (function() {

return arrowType
})), n.d(t, "SketchBase", (function() {

return sketchBase
})), n.d(t, "SketchElement", (function() {

return sketchElement
})), n.d(t, "DBSketch", (function() {

return dBSketch
})), n.d(t, "EN_SKETCH_MODE", (function() {

return eN_SKETCH_MODE
})), n.d(t, "ISketchTag", (function() {
})), n.d(t, "DBSketchBase", (function() {

return dBSketchBase
})), n.d(t, "DBSketchCurve", (function() {

return dBSketchCurve
})), n.d(t, "SketchLine2d", (function() {

return sketchLine2d
})), n.d(t, "SketchArc2d", (function() {

return sketchArc2d
})), n.d(t, "DBSketchLine2d", (function() {

return dBSketchLine2d
})), n.d(t, "EN_SKETCH_LINE_TAG", (function() {

return eN_SKETCH_LINE_TAG
})), n.d(t, "SketchObject", (function() {

return sketchObject
})), n.d(t, "SketchCurve2d", (function() {

return sketchCurve2d
})), n.d(t, "SketchCurve", (function() {

return sketchCurve
})), n.d(t, "getGripDimensionConfig", (function() {

return getGripDimensionConfig
})), n.d(t, "Path3dElement", (function() {

return path3dElement
})), n.d(t, "SketchCurve3d", (function() {

return sketchCurve3d
})), n.d(t, "SketchUtil", (function() {

return sketchUtil
})), n.d(t, "ConstraintUtil", (function() {

return constraintUtil
})), n.d(t, "categorySketch", (function() {

return categorySketch
})), n.d(t, "categoryDimConstraint", (function() {

return categoryDimConstraint
})), n.d(t, "categorySketchCurve", (function() {

return categorySketchCurve
})), n.d(t, "categorySketchCurve2d", (function() {

return categorySketchCurve2d
})), n.d(t, "categorySketchLine", (function() {

return categorySketchLine
})), n.d(t, "categoryGeoConstraint", (function() {

return categoryGeoConstraint
})), n.d(t, "categorySketchCurve3d", (function() {

return categorySketchCurve3d
})), n.d(t, "CategorySketchObject", (function() {

return $
})), n.d(t, "GeoConstraint", (function() {

return geoConstraint
})), n.d(t, "DimConstraint", (function() {

return dimConstraint
})), n.d(t, "globalDimGRepConfig", (function() {

return globalDimGRepConfig
})), n.d(t, "DBDimConstraint", (function() {

return dBDimConstraint
})), n.d(t, "SketchConstraint", (function() {

return sketchConstraint
})), n.d(t, "EnConstraintType", (function() {

return enConstraintType
})), n.d(t, "SolveSketchRequest", (function() {

return solveSketchRequest
})), n.d(t, "sketchToPolygons", (function() {

return sketchToPolygons
})), n.d(t, "sketchToPolycurve", (function() {

return sketchToPolycurve
})), n.d(t, "deleteSketchCurves", (function() {

return deleteSketchCurves
})), n.d(t, "tryToSolveSketchInTrsct", (function() {

return tryToSolveSketchInTrsct
})), n.d(t, "interpolateEditVariables", (function() {

return interpolateEditVariables
})), n.d(t, "interpolateEditDimension", (function() {

return interpolateEditDimension
})), n.d(t, "ReferencePlane", (function() {

return referencePlane
})), n.d(t, "DBReferencePlane", (function() {

return dBReferencePlane
})), n.d(t, "categoryReferencePlane", (function() {

return categoryReferencePlane
})), n.d(t, "categorySketchArc", (function() {

return categorySketchArc
})), n.d(t, "JSON_DATA_KEY_INSTANCE_REPLACEABLE", (function() {

return jSON_DATA_KEY_INSTANCE_REPLACEABLE
})), n.d(t, "JSON_DATA_KEY_INSTANCE_REPLACE_TYPE", (function() {

return jSON_DATA_KEY_INSTANCE_REPLACE_TYPE
})), n.d(t, "IFaceDecorator", (function() {

return iFaceDecorator
})), n.d(t, "DBDiyMaterilFaceDecorator", (function() {

return dBDiyMaterilFaceDecorator
})), n.d(t, "DiyMaterilFaceDecorator", (function() {

return diyMaterilFaceDecorator
})), n.d(t, "ICanBeDecoratedElement", (function() {
})), n.d(t, "castIMaterialElement", (function() {

return castIMaterialElement
})), n.d(t, "IDecoratorContext", (function() {
})), n.d(t, "loadMaterial", (function() {

return loadMaterial
})), n.d(t, "DecoratedGRepCalculator", (function() {

return decoratedGRepCalculator
})), n.d(t, "IDecoratorBrushInfo", (function() {
})), n.d(t, "IFpMaterialData", (function() {
})), n.d(t, "symbolDecoratorInfo", (function() {

return symbolDecoratorInfo
})), n.d(t, "symbolFaceTag", (function() {

return symbolFaceTag
})), n.d(t, "INVALID_FILE", (function() {

return iNVALID_FILE
})), n.d(t, "PaveUtil", (function() {

return paveUtil
})), n.d(t, "DiyPaveFaceDecorator", (function() {

return diyPaveFaceDecorator
})), n.d(t, "PaveInfoUtil", (function() {

return paveInfoUtil
})), n.d(t, "DiyFaceDecoratorMgr", (function() {

return diyFaceDecoratorMgr
})), n.d(t, "suckPaveFromGNode", (function() {

return $calculators
})), n.d(t, "loadMetaRecursively", (function() {

return loadMetaRecursively
})), n.d(t, "NgFaceContinuous", (function() {

return ngFaceContinuous
})), n.d(t, "addPrefixForBrepTags", (function() {

return addPrefixForBrepTags
}));
var calculators = {
};
n.profileFamily(calculators);
var profileFamily = {
};
n.profileFamily(profileFamily), n.d(profileFamily, "getPolygons", (function() {

    return getPolygons
})), n.d(profileFamily, "calculateVariables", (function() {

return calculateVariables
}));
var expr = n("uUtj"),
metaManager = n("Xjow"),
s = n("Ctxw");
const c = 5263453,
l = 16777215;
class d extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            face: {

                color: 15263976,
                doubleSide: !1
            }
    }
}
}
class u extends s.Category {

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
class h extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: c
            },
        face: {

            color: l
        }
}
}
}
class f extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: c
            },
        face: {

            color: l
        }
}
}
}
class g extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: c
            },
        face: {

            color: l
        }
}
}
}
const categoryNgMolding = new d,
categoryNgLightXX = new u,
categoryExtrudeByGFace = new h,
b = new g,
v = new f;
class dBSketchForm extends s.DBElement {

    constructor() {

        super(...arguments), this.sketchId = s.ElementId.INVALID, this.color = 10342381
    }
}
class dBNgLightXX extends dBSketchForm {

    constructor() {

        super(...arguments), this.isSlot = !0, this.gfaceKey = new s.GNodeKey, this.isFaceHole = !1, this.flip = !1, this.flipY = !0, this.height = 80, this.width = 150, this.CALC_Coord = null, this.CALC_Path = [], this.CALC_ProfileBox3 = [], this.CALC_FaceNorm = s.math.Vector3.Z(), this.decoratorIds = new Map([
            ["", s.ElementId.INVALID]
        ]), this.CALC_WhiteGRep = s.GRep.empty
}
}
let C = 0,
sketchForm = class extends s.Element {

    constructor() {

        super();
        const e = [10342381, 10855845, 3891636, 12903155, 16287489, 8355711, 16430593];
        this._db.color = e[C++ % e.length]
    }
init(e) {

    this._db.sketchId = e;
    return this.getSketch().setFeatureId(this.id), this
}
setSketchId(e) {

    this.init(e)
}
getSketchId() {

    return this._db.sketchId
}
getSketch() {

    return this.getDoc().getElementById(this._db.sketchId)
}
setEditting(e) {

    this.getSketch().setEditing(e)
}
isEditing() {

    return this.getSketch().isEditing()
}
reportAttributesToIgnoreOnCopy() {

    const e = super.reportAttributesToIgnoreOnCopy();
    return e.add("sketchId"), e
}
};

function gfaceKeyToCoedgeTags(e) {

    const t = e.gfaceKey.getGNode(e.getDoc());
    if ((null  ==  t ? void 0 : t.getType())  ! ==   s.GNODE_TYPE.GFace) return {

        faceTag: "",
        pathes: [],
        idxes: [0],
        cv3ds: []
    };
const n = [],
calculators = t.geo.getWires();
let profileFamily = [];
const expr = [];
return e.isFaceHole ? calculators.length > 1  &&  calculators.forEach(((e, t) => {

    t > 0  &&  (expr.push(t), n.push(e.getCoedge3ds().map((e => e.tag))), profileFamily.push(e.getCoedge3ds().map((e => e.getCurve()))))
})) : (expr.push(0), n.push(calculators[0].getCoedge3ds().map((e => e.tag))), profileFamily.push(calculators[0].getCoedge3ds().map((e => e.getCurve())))), t.geo.getSameDirWithSurface()  ||  (n.forEach((e => e.reverse())), profileFamily = profileFamily.map((e => {

const t = e.map((e => e.reversed()));
return t.reverse(), t
}))), {

faceTag: t.geo.tag,
pathes: n,
idxes: expr,
cv3ds: profileFamily,
faceNormal: t.geo.getCenterNorm()
}
}
sketchForm = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("d5f51705-7972-4012-981f-1d86b54c50eb", dBSketchForm)], sketchForm);
let ngLightXX = class extends sketchForm {

    get category() {

        return categoryNgLightXX
    }
slotInit(e) {

    return e instanceof s.ElementId ? super.init(e) : this._db.gfaceKey = e, this
}
getSlotData(e) {

    var t;
    let n;
    const calculators = this.getDecoratorId();
    if (calculators) {

        const e = this._db.getDoc().getElementById(calculators);
        n = null   == =  (t = null  ==  e ? void 0 : e.getSdkExportInfo)  ||  void 0   == =  t ? void 0 : t.call(e)
    }
if (this._db.sketchId.isValid()) {

    const e = this.getDoc().getElementById(this._db.sketchId).get3DPath();
    return (null  ==  e ? void 0 : e.length) ? [{

            eId: this.id.asInt(),
            uniqueKey: "" + this.id.asInt(),
            flip: this._db.flip,
            flipY: this._db.flipY,
            profileWidth: this._db.width,
            profileHeight: this._db.height,
            coord: this._db.CALC_Coord,
            material: n,
            path: e,
            cv3ds: e
        }] : []
}
const {

    faceTag: profileFamily,
    pathes: expr,
    idxes: metaManager,
    cv3ds: c,
    faceNormal: l
} = gfaceKeyToCoedgeTags(this._db);
return expr.map(((t, calculators) => {

    let expr;
    {

        const e = c[calculators][0].getStartPt(),
        t = c[calculators][0].getStartTangent(),
        n = l,
        profileFamily = n.cross(t);
        expr = new s.math.Coordinate3(e, profileFamily, n)
    } {

    const e = expr.getDz(),
    t = expr.getDy();
    expr.setXYDirs(t, e.cross(t))
}
return {

    eId: this.id.asInt(),
    uniqueKey: `${
        this.id.asInt()
    }${
    metaManager[calculators]?"."+metaManager[calculators]:""
}`,
flip: this._db.flip,
flipY: this._db.flipY,
profileWidth: this._db.width,
profileHeight: this._db.height,
faceTag: e ? profileFamily : void 0,
material: n,
coord: this._db.CALC_Coord,
path: e ? t : c[calculators].slice(0),
cv3ds: c[calculators]
}
}))
}
getIsLightSlot() {

    return this._db.isSlot
}
isToponameValid() {

    return this._db.isSlot
}
setIsLightSlot(e) {

    this._db.isSlot = e
}
setWidth(e) {

    this._db.width = e
}
getFlip() {

    return this._db.flip
}
getFlipY() {

    return this._db.flipY
}
setDecoratorId(e, t, n) {

    const calculators = new Map(this._db.decoratorIds);
    calculators.set(n  ||  "", e), this._db.decoratorIds = calculators
}
getDecoratorIds() {

    return new Map(this._db.decoratorIds)
}
getDecoratorId() {

    return this._db.decoratorIds.get("")
}
markGRepDirty() {

    super.markGRepDirty(), this._db.CALC_WhiteGRep = new s.GRep
}
cantBePartialDecorated() {

    return !1
}
};
ngLightXX = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("f973e9d1-8430-49bb-b59a-e4e7e048758a", dBNgLightXX)], ngLightXX);
class dBNgMolding extends dBSketchForm {

    constructor() {

        super(...arguments), this.seekId = "", this.decoratorIds = new Map([
            ["", s.ElementId.INVALID]
        ]), this.profile = "", this.pOffset = 0, this.CALC_ProfileHigh = null, this.gfaceKey = new s.GNodeKey, this.isFaceHole = !1, this.slotId = s.ElementId.INVALID, this.contentType = "cornice", this.flip = !1, this.flipX = !1, this.flipY = !1, this.profileHeight = 80, this.profileWidth = 80, this.offsetXScale = 0, this.offsetYScale = 0
}
}

function getMoldingOffset(e) {

    const {

        offsetXScale: t,
        offsetYScale: n,
        flip: calculators,
        flipX: profileFamily,
        flipY: expr,
        profileWidth: metaManager,
        profileHeight: c
    } = e;
let l;
e.profile  &&  (l = function(e, t) {

    if (!t) return void s.DebugWarn.assert(!1, "contentType无效", "zhouyang", "2020-12-28");
    const n = s.math.SVGParser.stringToPolyCurves(e);
    0   == =  n.length  &&  s.DebugWarn.assert(!1, "SVGParser转换结果为空", "luolei", "2020-12-25");
    const calculators = n[0];
    if (0   == =  calculators.getAllCurves().length) return void s.DebugWarn.assert(!1, "loop为空", "zhouyang", "2020-09-22");
    const profileFamily = calculators.getAllCurves(),
    expr = profileFamily.map((e => e.getStartPt()));
    if (expr.push(profileFamily[profileFamily.length - 1].getEndPt()), expr.length < 2) return;
    expr[0].equals({

        gfaceKeyToCoedgeTags: 0,
        categoryNgLightXX: 0
    })  ||  expr[expr.length - 1].equals({

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: 0
})  ||  expr.unshift(s.math.Vector2.iFaceDecorator());
const metaManager = [];
for (let e = 0; e < expr.length; ++e) e   == =  expr.length - 1 ? metaManager.push(new s.math.Line2d(expr[e], expr[0])) : metaManager.push(new s.math.Line2d(expr[e], expr[e + 1]));
const c = new s.math.Loop(metaManager);
if ("baseboard"   == =  t) c.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), new s.math.Vector2(1, 1).normalize()));
else if (t.includes("cornice")) c.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase()));
else if (t.includes("pocket")) {

    const e = calculators.getBoundingBox(),
    t = e.min.interpolated(e.max, .5);
    t.gfaceKeyToCoedgeTags > 0  &&  t.categoryNgLightXX > 0  &&  c.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase()))
}
return c.isAnticlockwise()  ||  c.reverse(), c
}(e.CALC_ProfileHigh  ||  e.profile, e.contentType)), l  ||  (l = new s.math.Loop([{

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: 0
}, {

gfaceKeyToCoedgeTags: 1,
categoryNgLightXX: 0
}, {

gfaceKeyToCoedgeTags: 1,
categoryNgLightXX: .3
}, {

gfaceKeyToCoedgeTags: .6,
categoryNgLightXX: .3
}, {

gfaceKeyToCoedgeTags: .6,
categoryNgLightXX: .6
}, {

gfaceKeyToCoedgeTags: .3,
categoryNgLightXX: .6
}, {

gfaceKeyToCoedgeTags: .3,
categoryNgLightXX: 1
}, {

gfaceKeyToCoedgeTags: 0,
categoryNgLightXX: 1
}])), l.transform(s.math.Matrix3.makeScale(s.math.Vector2.iFaceDecorator(), new s.math.Vector2(metaManager, c))), calculators  &&  l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.calcLightXXProfile()).preMultiply(s.math.Matrix3.makeRotate(s.math.Vector2.iFaceDecorator(), s.math.CONST.PI_2))), expr  &&  l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase())), profileFamily  &&  l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.calcLightXXProfile()));
const d = l.getBoundingBox().getSize();
return {

    offset: {

        gfaceKeyToCoedgeTags: t * d.gfaceKeyToCoedgeTags,
        categoryNgLightXX: n * d.categoryNgLightXX
    },
loop: l
}
}

function calcMoldingProfileLoop(e) {

    const {

        offset: t,
        loop: n
    } = getMoldingOffset(e);
return n.translate(t), n
}

function calcSweepProfileSketchPlane(e) {

    var t;
    if (e.is2DSketch()) {

        const n = e.getSketchPlane(),
        calculators = null   == =  (t = e.get3DPath())  ||  void 0   == =  t ? void 0 : t[0];
        if (!calculators) return;
        const profileFamily = n.getNorm(),
        expr = calculators.getStartTangent(),
        metaManager = profileFamily.cross(expr);
        return new s.math.Plane(calculators.getStartPt(), metaManager, profileFamily)
    }
if (e.is3DSketch()) {

    const t = e.get3DPath(),
    n = null  ==  t ? void 0 : t[0];
    if (!n) return;
    const calculators = n.getEndTangent();
    let profileFamily;
    for (let e = 1; e < t.length; e++) {

        let n = t[e].getStartTangent();
        if (n.isParallel(calculators)  &&  !n.isLine3d()  &&  (n = t[e].getTangentAt(t[e].getStartParam() + .001)), !n.isParallel(calculators)) {

            profileFamily = calculators.cross(n);
            break
        }
}
profileFamily  ||  (profileFamily = s.math.Vector3.Z(), profileFamily.isParallel(calculators)  &&  (profileFamily = s.math.Vector3.dBSketchBase()));
const expr = n.getStartTangent(),
metaManager = profileFamily.cross(expr);
return new s.math.Plane(n.getStartPt(), metaManager, profileFamily)
}
}
let ngMolding = class extends sketchForm {

    get category() {

        return categoryNgMolding
    }
moldingInit(e, t) {

    var n;
    return e instanceof s.ElementId ? (null   == =  (n = this.getDoc().getElementById(e))  ||  void 0   == =  n ? void 0 : n.category)   == =  categoryNgLightXX ? this._db.slotId = e : super.init(e) : this._db.gfaceKey = e, t  &&  (this._db.contentType = t), this
}
setPath3d(e) {

    this._db.sketchId = e
}
getPossiblePath3d() {

    return this._db.sketchId
}
getDependentSeekIds() {

    return this._db.seekId ? [this._db.seekId] : void 0
}
sdkExportMolding() {

    var e, t, n;
    const {

        flip: calculators,
        flipX: profileFamily,
        flipY: expr,
        profileWidth: metaManager,
        profileHeight: c,
        contentType: l
    } = this._db, {

    offset: d
} = getMoldingOffset(this._db);
let u;
const h = this.getDecoratorId();
if (h) {

    const t = this._db.getDoc().getElementById(h),
    n = null   == =  (e = null  ==  t ? void 0 : t.getSdkExportInfo)  ||  void 0   == =  e ? void 0 : e.call(t);
    n  &&  !n.regions  &&  (u = n)
}
const f = d.gfaceKeyToCoedgeTags,
g = d.categoryNgLightXX;
if (this._db.sketchId.isValid()) {

    const e = this.getDoc().getElementById(this._db.sketchId),
    n = e.get3DPath();
    if (!(null  ==  n ? void 0 : n.length)) return [];
    const s = null   == =  (t = calcSweepProfileSketchPlane(e))  ||  void 0   == =  t ? void 0 : t.getCoord();
    return s ? [{

            eId: this.id.asInt(),
            seekId: this._db.seekId,
            uniqueKey: "" + this.id.asInt(),
            flip: calculators,
            flipX: profileFamily,
            flipY: expr,
            profileWidth: metaManager,
            profileHeight: c,
            offsetX: f,
            offsetY: g,
            coord: s,
            faceTag: "",
            path: n,
            cv3ds: n,
            contentType: l,
            material: u
        }] : []
}
let categoryNgMolding, categoryNgLightXX, categoryExtrudeByGFace = !0;
if (this._db.slotId.isValid()) categoryNgMolding = this._db.slotId.asInt(), categoryNgLightXX = this.getDoc().getElementById(this._db.slotId).db, s.DebugWarn.assert(categoryNgLightXX instanceof dBNgLightXX, "错误", "tiansk", "2021-10-13");
else {

    categoryNgLightXX = this._db;
    const e = this._db.gfaceKey.getElement(this.getDoc());
    (null   == =  (n = null  ==  e ? void 0 : e.sdkExportBreps)  ||  void 0   == =  n ? void 0 : n.call(e))  ||  (categoryExtrudeByGFace = !1)
}
const {

    faceTag: b,
    pathes: v,
    idxes: dBSketchForm,
    cv3ds: C,
    faceNormal: sketchForm
} = gfaceKeyToCoedgeTags(categoryNgLightXX);
return v.map(((e, t) => {

    let n;
    {

        const e = C[t][0].getStartPt(),
        calculators = C[t][0].getStartTangent(),
        profileFamily = sketchForm,
        expr = profileFamily.cross(calculators);
        n = new s.math.Coordinate3(e, expr, profileFamily)
    }
const d = dBSketchForm[t] ? "." + dBSketchForm[t] : "";
return {

    seekId: this._db.seekId,
    eId: this.id.asInt(),
    uniqueKey: `${
        this.id.asInt()
    }${
    d
}`,
parentSlotId: categoryNgMolding ? `${
    categoryNgMolding
}${
d
}` : void 0,
flip: calculators,
flipX: profileFamily,
flipY: expr,
profileWidth: metaManager,
profileHeight: c,
offsetX: f,
offsetY: g,
faceTag: b,
coord: n,
path: categoryExtrudeByGFace ? e : [...C[t]],
cv3ds: C[t],
contentType: l,
material: u
}
}))
}
getFlip() {

    return this._db.flip
}
getFlipX() {

    return this._db.flipX
}
getFlipY() {

    return this._db.flipY
}
getContentType() {

    return this._db.contentType
}
getOffsetXScale() {

    return this._db.offsetXScale
}
getOffsetYScale() {

    return this._db.offsetYScale
}
getSlotId() {

    return this._db.slotId
}
setDecoratorId(e) {

    const t = new Map(this._db.decoratorIds);
    t.set("", e), this._db.decoratorIds = t
}
getDecoratorIds() {

    return new Map(this._db.decoratorIds)
}
getDecoratorId() {

    return this._db.decoratorIds.get("")
}
getGNodesWhenSelected() {

    const e = [];
    return this.getGRep().traverse((t => {

        if (t.getType()   == =  s.GNODE_TYPE.GBody) {

            const n = t.geo.getEdges().map((e => e.getCurve()));
            e.push(...n)
        }
})), [new s.GCurves(e)]
}
};
ngMolding = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("4792fc96-1073-4cc0-b260-fe888d86064b", dBNgMolding)], ngMolding);
const globalHasNoView = {

    hasNoView: !0
};

function sweepAlongFaceWires(e, t, n) {

    if (globalHasNoView.hasNoView) return;
    const calculators = e.getWires();
    if (calculators.length < 1) return;
    const profileFamily = [];
    n ? calculators.forEach(((e, t) => {

        t  &&  profileFamily.push(t)
    })) : profileFamily.push(0);
const expr = [];
for (const n of profileFamily) {

    let profileFamily = calculators[n].getCoedge3ds().map((e => e.getCurve()));
    if (!profileFamily.length) return;
    e.getSameDirWithSurface()  ||  (profileFamily = profileFamily.reverse(), profileFamily.forEach((e => e.reverse())));
    const metaManager = profileFamily[0].getStartPt(),
    c = profileFamily[0].getStartTangent(),
    l = e.getCenterNorm(),
    d = l.cross(c),
    u = new s.math.Plane(metaManager, d, l),
    h = new Map,
    f = s.brep.alg.BodyBuilder.sweepByCurve2ds(profileFamily, [t.getAllCurves()], u.getCoord(), s.brep.alg.PreviewType.PreviewOnly, h);
    expr.push({

        body: f,
        loop: t,
        topoTrack: h
    })
}
return expr
}
class iFaceDecorator extends s.Element {

    shouldShowInViewStatic() {

        return !1
    }
}
const symbolDecoratorInfo = Symbol("symbolDecoratorInfo"),
symbolFaceTag = Symbol("symbolFaceTag"),
iNVALID_FILE = "85e4739e-973b-49df-a9ab-7146ae78e308";
class k extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [...this._db.decoratorIds.values()].map((e => this._db.getDoc().getElementById(e))).filter((e => e instanceof iFaceDecorator)),
    t = [this._db.genPropertyId("decoratorIds"), ...e.map((e => e.db.genPropertyId("CALC_GRep")))],
    n = [...t, this._db.genPropertyId("visible"), this._db.genPropertyId("profile"), this._db.genPropertyId("profileWidth"), this._db.genPropertyId("profileHeight"), this._db.genPropertyId("seekId")];
    return this._db.sketchId.isValid() ? n.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx"))) : this._db.slotId.isValid() ? n.push(this._db.genPropertyId("slotId"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.slotId, Object(s.keyOf)("CALC_GRep")), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.slotId, Object(s.keyOf)("visible"))) : this._db.gfaceKey.isValid()  &&  n.push(this._db.genPropertyId("gfaceKey"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.gfaceKey.eleId, Object(s.keyOf)("CALC_GRep"))), n
}
execute() {

    var e, t;
    this._db.invalidInfo = "";
    const n = metaManager.MetaManager.instance().getBuildingProductMeta(this._db.seekId);
    n  ||  (this._db.invalidInfo = "没有取到服务端数据");
    const calculators = null   == =  (e = null  ==  n ? void 0 : n.contentType)  ||  void 0   == =  e ? void 0 : e.getTypeString();
    if ((null  ==  calculators ? void 0 : calculators.includes("pocket")) ? this._db.contentType = "pocket" : (null  ==  calculators ? void 0 : calculators.includes("baseboard")) ? this._db.contentType = "baseboard" : (null  ==  calculators ? void 0 : calculators.includes("cornice")) ? this._db.contentType = "cornice" : (null  ==  calculators ? void 0 : calculators.includes("decoline")) ? this._db.contentType = "decoline" : (null  ==  calculators ? void 0 : calculators.includes("positive angle line")) ? this._db.contentType = "positive angle line" : (null  ==  calculators ? void 0 : calculators.includes("necking outline"))  &&  (this._db.contentType = "necking outline"), (null  ==  n ? void 0 : n.profile)  &&  (this._db.profile = n.profile), this._db.CALC_ProfileHigh = null  ! ==   (t = null  ==  n ? void 0 : n.profileHigh)  &&  void 0  ! ==   t ? t : null, !this._db.visible) return this._db.CALC_GRep = s.GRep.empty, !0;
    let profileFamily;
    if (profileFamily = this._db.sketchId.isValid() ? this.executeSketch() : this._db.slotId.isValid() ? this.executeSlot() : this.executeGFace(), !profileFamily) return !1;
    const expr = this._db.CALC_GRep,
    c = {

        face: Object(s.getFaceStyle)(categoryNgMolding.getStyle()).face
    };
c.face.materialType = "MeshPhongMaterial", expr.setStyle(c), expr.toRenderNode(), profileFamily.forEach((e => function(e, t, n, calculators) {

    const profileFamily = t.getAllCurves(),
    expr = [];
    profileFamily.forEach(((e, t) => {

        0  ! ==   t  &&  t  ! ==   profileFamily.length - 1  &&  expr.push(e)
    }));
const metaManager = [];
let c = 0;
const l = [];
if (expr.forEach((t => {

    const n = t.getLength();
    l.push(n), c  +=  n;
    const calculators = e.get(t);
    calculators  &&  calculators.length ? metaManager.push(calculators) : s.DebugWarn.assert(!1, "faceArr为空", "zhouyang", "")
})), !metaManager.length) return n;
const d = calculators ? 1 / c : 1,
u = new Map;
n.faceList.forEach((e => u.set(e.geo, e)));
const h = (e, t = 0) => {

    const n = e.toRenderNode();
    let calculators = n.getUVs();
    const profileFamily = [];
    for (let e = 0; e < calculators.length; e  +=  2) profileFamily.push(calculators[e + 1]), profileFamily.push(calculators[e]);
    n.setUVs(new Float32Array(profileFamily)), calculators = n.getUVs();
    const expr = [];
    let metaManager = [];
    for (let e = 0; e < calculators.length; e  +=  2) expr.push(calculators[e]), metaManager.push(calculators[e + 1]);
    const s = Math.min(...metaManager);
    metaManager = metaManager.map((e => e - s));
    const l = t * d,
    u = [];
    for (let e = 0; e < metaManager.length; e++) u.push({

        gfaceKeyToCoedgeTags: expr[e] * d,
        categoryNgLightXX: metaManager[e] * d + l
    });
n.setUVs(u), n.userData = {

    isMoldingFace: !0,
    normalTileSizeY: c
}
};
for (let e = 0; e < metaManager[0].length; ++e) {

    const t = [];
    for (let n = 0; n < metaManager.length; ++n) t.push(metaManager[n][e]);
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
let calculators, profileFamily = 0;
for (let e = 0; e < t.length; ++e) {

    const expr = u.get(t[e]);
    if (s.DebugWarn.assert(expr, "face为空", "zhouyang", "2020-09-22"), h(expr, profileFamily), n) {

        const e = expr.toRenderNode(),
        t = e.getUVs(),
        profileFamily = e.getVerts();
        for (let e = 0; e < t.length; e  +=  2) {

            const expr = e / 2 * 3,
            metaManager = new s.math.Vector3(profileFamily[expr], profileFamily[expr + 1], profileFamily[expr + 2]);
            t[e] = n(metaManager), (void 0   == =  calculators  ||  t[e] < calculators)  &&  (calculators = t[e])
        }
    e.setUVs(t)
}
profileFamily  +=  l[e]
}
if (calculators  &&  n)
for (const e of t) {

    const t = u.get(e).toRenderNode(),
    n = t.getUVs();
    for (let e = 0; e < n.length; e  +=  2) n[e]  -=  calculators;
    t.setUVs(n)
}
}
return n.faceList.forEach((e => {

    const t = e.toRenderNode();
    t.userData ? t.userData.edgeInvisible = !0 : t.userData = {

        edgeInvisible: !0
    }
})), n
}(e.topoTrack, e.loop, e.gbody, !1))), expr._renderNode = void 0;
const l = this._db.decoratorIds.get("");
return (null  ==  l ? void 0 : l.isValid())  &&  this._attachMaterial(l), !0
}
executeSketch() {

    const e = this._db.getDoc().getElementById(this._db.sketchId);
    if (!e) return;
    const t = calcSweepProfileSketchPlane(e);
    if (!t) return;
    const n = e.get3DPath();
    if (!(null  ==  n ? void 0 : n.length)) return;
    const calculators = calcMoldingProfileLoop(this._db),
    profileFamily = new s.GRep,
    expr = [];
    if (!globalHasNoView.hasNoView) {

        const e = new Map,
        metaManager = s.brep.alg.BodyBuilder.sweepByCurve2ds(n, [calculators.getAllCurves()], t.getCoord(), s.brep.alg.PreviewType.PreviewOnly, e),
        c = new s.GBody(metaManager, void 0, !1);
        profileFamily.addNode(c), expr.push({

            gbody: c,
            loop: calculators,
            topoTrack: e
        })
}
return this._db.CALC_GRep = profileFamily, expr
}
executeGFace() {

    const e = this._db.gfaceKey.getGNode(this._db.getDoc());
    if ((null  ==  e ? void 0 : e.getType())  ! ==   s.GNODE_TYPE.GFace) return this._db.invalidInfo = "没有找到扫描路径", void(this._db.CALC_GRep = s.GRep.empty);
    const t = sweepAlongFaceWires(e.geo, calcMoldingProfileLoop(this._db), this._db.isFaceHole),
    n = [],
    calculators = new s.GRep;
    return null  ==  t  ||  t.forEach((e => {

        const t = new s.GBody(e.body, void 0, !1);
        calculators.addNode(t), n.push({

            gbody: t,
            loop: e.loop,
            topoTrack: e.topoTrack
        })
})), this._db.CALC_GRep = calculators, n
}
executeSlot() {

    const e = [],
    t = this._db.getDoc().getElementById(this._db.slotId);
    if (!(t instanceof ngLightXX)) return this._db.invalidInfo = "没有找到扫描路径", this._db.CALC_GRep = s.GRep.empty, e;
    const n = new s.GRep,
    calculators = t.db,
    profileFamily = calculators.CALC_FaceNorm;
    for (let t = 0; t < calculators.CALC_Path.length; t++) {

        const expr = calculators.CALC_Path[t][0].getStartPt(),
        metaManager = calculators.CALC_Path[t][0].getStartTangent(),
        c = profileFamily.cross(metaManager),
        l = new s.math.Plane(expr, c, profileFamily),
        {

            flip: d,
            flipX: u,
            flipY: h,
            profileWidth: f,
            profileHeight: g
        } = this._db;
    let {

        offsetXScale: categoryNgMolding,
        offsetYScale: categoryNgLightXX
    } = this._db;
if (calculators.visible) {

    const e = new s.math.Box2(calculators.CALC_ProfileBox3[t].map((e => l.getUVAt(e)))),
    n = calcMoldingProfileLoop(this._db).getBoundingBox(),
    profileFamily = new s.math.Vector2(n.max, {

        gfaceKeyToCoedgeTags: e.min.gfaceKeyToCoedgeTags,
        categoryNgLightXX: e.max.categoryNgLightXX
    });
categoryNgMolding  +=  profileFamily.gfaceKeyToCoedgeTags / n.getSize().gfaceKeyToCoedgeTags, categoryNgLightXX  +=  profileFamily.categoryNgLightXX / n.getSize().categoryNgLightXX
}
if (!globalHasNoView.hasNoView) {

    const profileFamily = new Map,
    expr = calcMoldingProfileLoop({

        offsetXScale: categoryNgMolding,
        offsetYScale: categoryNgLightXX,
        flip: d,
        flipX: u,
        flipY: h,
        profileWidth: f,
        profileHeight: g,
        contentType: this._db.contentType,
        profile: this._db.profile
    }),
metaManager = s.brep.alg.BodyBuilder.sweepByCurve2ds(calculators.CALC_Path[t], [expr.getAllCurves()], l.getCoord(), s.brep.alg.PreviewType.PreviewOnly, profileFamily),
c = new s.GBody(metaManager, void 0, !1);
n.addNode(c), e.push({

    gbody: c,
    loop: expr,
    topoTrack: profileFamily
})
}
}
return this._db.CALC_GRep = n, e
}
_attachMaterial(e) {

    const t = this._db.getDoc().getElementById(e);
    if (!t) return;
    const n = (e, t, n) => {

        var calculators, profileFamily, expr, metaManager;
        if (Object.assign(e._style, n), t) {

            const n = null   == =  (calculators = t.style.face)  ||  void 0   == =  calculators ? void 0 : calculators.tileSizeX,
            c = null   == =  (profileFamily = t.style.face)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.tileSizeY;
            if (n  ||  c) e.clearRenderNode();
            else {

                const calculators = e.getStyle(),
                profileFamily = null   == =  (expr = calculators.face)  ||  void 0   == =  expr ? void 0 : expr.tileSizeX,
                l = null   == =  (metaManager = calculators.face)  ||  void 0   == =  metaManager ? void 0 : metaManager.tileSizeY;
                n   == =  profileFamily  &&  c   == =  l  ||  t.traverse((e => {

                    e instanceof s.RenderMesh  &&  Object(s.setUVToRenderMesh)(this._db.getDoc(), e.getUVs(), calculators.face, e, !1, !1)
                })), t.style = Object(s.getFaceStyle)(calculators)
        }
}
},
calculators = this._db.CALC_GRep,
profileFamily = t.getFaceStyle(),
expr = {
};
Object.assign(expr, calculators.getStyle().face), Object.assign(expr, profileFamily), calculators.traverse((t => {

    if (t.getType()   == =  s.GNODE_TYPE.GFace  ||  t.getType()   == =  s.GNODE_TYPE.GMesh) {

        t[symbolDecoratorInfo] = e;
        const calculators = t._renderNode;
        calculators.userData  &&  calculators.userData.isMoldingFace  &&  t.getType()   == =  s.GNODE_TYPE.GFace ? n(t, calculators, {

            face: expr
        }) : t.setStyle({

        face: expr
    })
}
})), this._db.CALC_GRep = calculators
}
}
class N extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("pOffset")
    }
getInputPropertyIds() {

    return [this._db.genPropertyId("seekId")]
}
execute() {

    const e = function(e) {

        var t;
        const n = metaManager.MetaManager.instance().getBuildingProductMeta(e),
        calculators = null   == =  (t = null  ==  n ? void 0 : n.contentType)  ||  void 0   == =  t ? void 0 : t.getTypeString();
        if (!(null  ==  calculators ? void 0 : calculators.includes("necking outline"))) return;
        if (!(null  ==  n ? void 0 : n.attributes)) return;
        const profileFamily = n.attributes.find((e => "attr-attr-Offset"   == =  e.id));
        if (!(null  ==  profileFamily ? void 0 : profileFamily.free.length)) return;
        return Number.parseFloat(profileFamily.free[0])
    }(this._db.seekId);
return void 0  ! ==   e  &&  (this._db.pOffset = e), !0
}
}

function getCoedgeNewTagWithGNodeId(e) {

    const t = e.getFace(),
    n = e.getEdge();
    return `${
        t.tag
    }@${
    n.tag
}`
}

function replaceShellTagWithGNodeId(e, t) {

    t.forEach(((t, n) => {

        t.tag = `${
            e
        }${
        n || ""
    }`,
function(e, t) {

    t.getFaces().forEach((n => {

        t.replaceFaceTag(n.tag, `${
            e
        }>${
        Object(s.getGNodeIdFromGeo)(n)
    }`)
})), t.getEdges().forEach((n => t.replaceEdgeTag(n.tag, `${
e
}>${
Object(s.getGNodeIdFromGeo)(n)
}`))), t.getFaces().forEach((e => {

e.getCoedge3ds().forEach((e => {

    e.tag = getCoedgeNewTagWithGNodeId(e)
}))
}))
}(e, t)
}))
}
s.CalculatorMgr.getInstance().registerElementCalculator(ngMolding, new k), s.CalculatorMgr.getInstance().registerElementCalculator(ngMolding, new N);
const z = 20,
V = 40;

function calcLightXXProfile(e, t, n, calculators, profileFamily, expr, metaManager) {

    if (e) return function(e, t, n, calculators, profileFamily, expr) {

        const metaManager = [s.math.Vector2.iFaceDecorator()];
        metaManager.push(new s.math.Vector2(e, 0)), metaManager.push(new s.math.Vector2(e, t)), metaManager.push(new s.math.Vector2(e - z, t)), metaManager.push(new s.math.Vector2(e - z, (t + V) / 2)), metaManager.push(new s.math.Vector2(e - z, V)), metaManager.push(new s.math.Vector2(0, V)), metaManager.push(new s.math.Vector2(0, 0));
        const c = [];
        for (let e = 0; e < metaManager.length - 1; ++e) {

            const t = new s.math.Line2d(metaManager[e], metaManager[e + 1]);
            t.userData = {

                id: e + 1
            }, c.push(t)
    }
const l = new s.math.Loop(c);
return n  &&  l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase())), !n  &&  calculators ? l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.calcLightXXProfile()).preMultiply(s.math.Matrix3.makeRotate(s.math.Vector2.iFaceDecorator(), s.math.CONST.PI_2))) : n  &&  calculators  &&  l.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase()).preMultiply(s.math.Matrix3.makeRotate(s.math.Vector2.iFaceDecorator(), s.math.CONST.PI_2))), expr  &&  l.scale(expr), l
}(t, n, calculators, profileFamily, 0, metaManager);
const c = [new s.math.Vector2(2, 0)];
c.push(c[0].translated({

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: t
})), c.push(c[0].translated({

gfaceKeyToCoedgeTags: -2,
categoryNgLightXX: t
})), c.push(c[0].translated({

gfaceKeyToCoedgeTags: -2,
categoryNgLightXX: 0
})), c.push(c[0].clone());
const l = [];
for (let e = 0; e < c.length - 1; ++e) l.push(new s.math.Line2d(c[e], c[e + 1]));
const d = new s.math.Loop(l);
return calculators  &&  d.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase())), !calculators  &&  profileFamily ? d.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.calcLightXXProfile()).preMultiply(s.math.Matrix3.makeRotate(s.math.Vector2.iFaceDecorator(), s.math.CONST.PI_2))) : calculators  &&  profileFamily  &&  d.transform(s.math.Matrix3.makeMirror(s.math.Vector2.iFaceDecorator(), s.math.Vector2.dBSketchBase()).preMultiply(s.math.Matrix3.makeRotate(s.math.Vector2.iFaceDecorator(), s.math.CONST.PI_2))), d
}
class j extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_WhiteGRep")
    }
getInputPropertyIds() {

    const e = [this._db.genPropertyId("height"), this._db.genPropertyId("width"), this._db.genPropertyId("flip"), this._db.genPropertyId("flipY")];
    return this._db.sketchId.isValid()  &&  e.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx"))), this._db.gfaceKey.isValid()  &&  e.push(this._db.genPropertyId("gfaceKey"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.gfaceKey.eleId, Object(s.keyOf)("CALC_GRep"))), e
}
execute() {

    return this._db.sketchId.isValid() ? this.executeSketch() : this.executeGFace()
}
executeSketch() {

    const e = this._db.getDoc().getElementById(this._db.sketchId);
    if (!e) return !1;
    const t = calcSweepProfileSketchPlane(e);
    if (!t) return !1;
    {

        const e = t.getCoord(),
        n = e.getDz(),
        calculators = e.getDy();
        e.setXYDirs(calculators, n.cross(calculators))
    }
const n = e.get3DPath();
if (!(null  ==  n ? void 0 : n.length)) return !1;
const calculators = calcLightXXProfile(this._db.isSlot, this._db.width, this._db.height, this._db.flipY, this._db.flip);
this._db.CALC_Coord = t.getCoord().clone(), this._db.CALC_Path = [n.map((e => e.clone()))], this._db.CALC_ProfileBox3 = [calculators.toPath().map((e => t.getPtAt(e)))];
const profileFamily = new s.GRep;
if (!globalHasNoView.hasNoView) {

    const e = new Map,
    expr = s.brep.alg.BodyBuilder.sweepByCurve2ds(n, [calculators.getAllCurves()], t.getCoord(), s.brep.alg.PreviewType.PreviewOnly, e),
    metaManager = new s.GBody(expr);
    profileFamily.addNode(metaManager)
}
return this._db.isSlot  ||  profileFamily.traverse((e => {

    e.getType()   == =  s.GNODE_TYPE.GFace  &&  e.setStyle({

        face: {

            color: 16771679
        }
})
})), this._db.CALC_WhiteGRep = profileFamily, !0
}
executeGFace() {

    var e;
    const t = this._db.gfaceKey.getGNode(this._db.getDoc());
    if ((null  ==  t ? void 0 : t.getType())  ! ==   s.GNODE_TYPE.GFace) return this._db.CALC_GRep = s.GRep.empty, !1;
    const n = t.geo,
    calculators = n.getWires();
    if (calculators.length < 1) return this._db.CALC_GRep = s.GRep.empty, !1;
    const profileFamily = [];
    this._db.isFaceHole ? calculators.forEach(((e, t) => {

        t  &&  profileFamily.push(t)
    })) : profileFamily.push(0);
const expr = new s.GRep;
this._db.CALC_Path = [], this._db.CALC_ProfileBox3 = [], this._db.CALC_FaceNorm = n.getCenterNorm().clone();
for (const t of profileFamily) {

    let profileFamily = calculators[t].getCoedge3ds().map((e => {

        const t = e.getCurve();
        return t.userData = {

            tag: getCoedgeNewTagWithGNodeId(e)
        }, t
}));
if (!profileFamily.length) return !1;
n.getSameDirWithSurface()  ||  (profileFamily = profileFamily.reverse(), profileFamily.forEach((e => e.reverse())));
const metaManager = profileFamily[0].getStartPt(),
c = profileFamily[0].getStartTangent(),
l = n.getCenterNorm(),
d = c.cross(l),
u = new s.math.Plane(metaManager, l, d);
this._db.CALC_Coord = u.getCoord().clone();
const h = calcLightXXProfile(this._db.isSlot, this._db.width, this._db.height, this._db.flipY, this._db.flip);
this._db.CALC_Path.push(profileFamily.map((e => {

    const t = e.clone();
    return t.userData = e.userData, t
}))), this._db.CALC_ProfileBox3.push(h.toPath().map((e => u.getPtAt(e))));
try {

    if (!globalHasNoView.hasNoView) {

        const t = new Map,
        n = s.brep.alg.BodyBuilder.sweepByCurve2ds(profileFamily, [h.getAllCurves()], u.getCoord(), s.brep.alg.PreviewType.TryGenerate, t),
        calculators = new Map,
        metaManager = [];
        for (const n of h.getAllCurves()) {

            let expr;
            for (const [e, calculators] of t) e instanceof s.math.Curve2d  &&  e.userData  &&  e.userData.id   == =  n.userData.id  &&  (expr = calculators.filter((e => void 0  ! ==   e)));
            if (expr)
            for (let t = 0; t < profileFamily.length; t++) {

                const c = expr[t];
                if (!c) continue;
                const l = profileFamily[t],
                d = {

                    id: `${
                        n.userData.id
                    }-${
                    (null  == = (e=l.userData) || void 0  == = e?void 0:e.tag) || t
                }`
        };
    if (c.tag = d.id, c.userData = {

        faceIndex: t
    }, Object(s.askForGNodeId)(this._db, d, c), calculators.set(d.id, Object(s.getGNodeIdFromGeo)(c)), metaManager.includes(d.id)) return console.assert(!1, "拓扑命名重复，请校核！"), !1;
metaManager.push(d.id)
}
}
const c = new s.GBody(n, calculators);
expr.addNode(c)
}
} catch (e) {

console.error(e)
}
}
return this._db.CALC_WhiteGRep = expr, this._db.isSlot  ||  expr.traverse((e => {

    e.getType()   == =  s.GNODE_TYPE.GFace  &&  e.setStyle({

        face: {

            color: 16771679
        }
})
})), !0
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(ngLightXX, new j);
class dBSketchBase extends s.DBElement {

    constructor() {

        super(...arguments), this.isEditing = !1, this.showGRepAfterEditor = !1, this.showAxis = !1, this.objects = [s.ElementId.INVALID], this.featureId = s.ElementId.INVALID, this.CALC_Polyx = null, this.CALC_PolygonTopoTrack = null
    }
}
var eN_SKETCH_MODE;
! function(e) {

    e.EN_POLYGON = "polygon", e.EN_MULTI_POLYGON = "multi_polygon", e.EN_POLYCURVE = "polycurve", e.EN_DIRECTED_POLYCURVE = "d_p", e.EN_FREE = "free", e.EN_SINGLE_CURVE = "sgl"
}(eN_SKETCH_MODE  ||  (eN_SKETCH_MODE = {
}));
class dBSketch extends dBSketchBase {

    constructor() {

        super(...arguments), this.gnodeKey = new s.GNodeKey, this.sketchPlane = s.math.Plane.XOY(), this.mode = eN_SKETCH_MODE.EN_POLYGON, this.tag = ""
    }
}
class Z extends s.DBElement {

    constructor() {

        super(...arguments), this.parentId = s.ElementId.INVALID
    }
}
class K extends s.Category {

    constructor() {

        super(s.EN_CATEGORY_IDS.INVALID), this._defaultStyle = {

            face: {

                color: 16120058,
                opacity: .08
            }
    }
}
getRenderArea() {

    return s.EN_RENDER_AREA.OVERLAY
}
}
class q extends s.Category {

    constructor() {

        super(s.EN_CATEGORY_IDS.INVALID), this._defaultStyle = {

            face: {

                color: 16120058,
                opacity: .08
            }
    }
}
getRenderArea() {

    return s.EN_RENDER_AREA.OVERLAY
}
}
class J extends s.Category {

    constructor() {

        super(s.EN_CATEGORY_IDS.INVALID), this._defaultStyle = {
        }
}
}
class $ extends s.Category {

    constructor() {

        super(s.EN_CATEGORY_IDS.INVALID), this._defaultStyle = {
        }
}
getRenderArea() {

    return s.EN_RENDER_AREA.OVERLAY
}
}
class Q extends $ {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                color: 16746632
            }
    }
}
}
class ee extends Q {
}
class te extends $ {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                color: 6667660,
                size: 6
            },
        line: {

            color: 6667660
        }
}
}
}
const categorySketch = new K,
oe = new q,
categoryReferencePlane = new J,
ae = new $,
categorySketchCurve = new Q,
categorySketchCurve2d = new ee,
categorySketchCurve3d = new class extends Q {
},
categorySketchLine = new class extends ee {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                color: 0
            }
    }
}
},
categorySketchArc = new class extends ee {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                color: 0
            }
    }
}
},
ue = new te,
categoryGeoConstraint = new class extends te {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                color: 6667660,
                size: 6
            },
        line: {

            color: 6667660
        }
}
}
},
categoryDimConstraint = new class extends te {
};
let sketchObject = class extends s.Element {

    get category() {

        return ae
    }
canBeMoved() {

    return !0
}
regenerateGRep() {
}
getParent() {

    return this.getDoc().getElementById(this._db.parentId)
}
getParentId() {

    return this._db.parentId
}
getSketch() {

    return this.getDoc().getElementById(this.getParentId())
}
setParentId(e) {

    this._db.parentId = e
}
};
sketchObject = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("913c3951-23dd-482c-82fd-f5dc78c1d2bf", Z)], sketchObject);
class dBSketchCurve extends Z {

    constructor() {

        super(...arguments), this.geoCurve = s.MathCommonObj
    }
}
let sketchCurve = class extends sketchObject {

    get category() {

        return categorySketchCurve
    }
getStartPt() {

    throw new Error("please implement in subclass")
}
getEndPt() {

    throw new Error("please implement in subclass")
}
getCurve() {

    throw new Error("please implement in sub class")
}
getCurve3d() {

    throw new Error("please implement in sub class")
}
getGNodesWhenSelected() {

    const e = [],
    t = this.getGRep();
    null  ==  t  ||  t.traverse((t => {

        t.getType()   == =  s.GNODE_TYPE.GCurve3d  &&  e.push(t.geo)
    }));
const n = new s.GCurves(e);
return n.drawOverlay = !0, [n]
}
};

function me(e) {

    return (void 0  ! ==   e.z ? e.toArray3() : e.toArray2()).map((e => Math.round(Math.round(1e8 * e) / 100))).join("dBNgLightXX")
}

function be(e) {

    return me(e.isStart ? e.cv.getEndPt() : e.cv.getStartPt())
}

function ve(e, t) {

    const n = e.get(t);
    if (!(null  ==  n ? void 0 : n.length)) return;
    const calculators = n.pop();
    n.length  ||  e.delete(t);
    const profileFamily = be(calculators),
    expr = e.get(profileFamily);
    return expr  &&  (s.DebugWarn.assert(expr.length < 3, "数据错误", "tiansk", "2021-06-18"), expr[0].cv   == =  calculators.cv ? expr.shift() : expr[1].cv   == =  calculators.cv  &&  expr.pop(), expr.length  ||  e.delete(profileFamily)), calculators
}

function Te(e) {

    const t = e.scurve.getCurve();
    return e.sameDir ? t : t.reversed()
}

function _e(e) {

    const t = new Map;
    if (e.getAll(sketchCurve).filter((e => {

        var t, n;
        return !(null   == =  (n = (t = e).isAux)  ||  void 0   == =  n ? void 0 : n.call(t))  &&  e.getCurve()
    })).forEach((e => {

    [e.getStartPt(), e.getEndPt()].forEach(((n, calculators) => {

        const profileFamily = me(n);
        let expr = t.get(profileFamily);
        expr  ||  (expr = [], t.set(profileFamily, expr)), expr.push({

            cv: e,
            isStart: 0   == =  calculators
        })
}))
})), [...t.values()].find((e => e.length > 2))) return;
const n = [];
for (; t.size;) {

    let e;
    for (const [n, calculators] of t)
    if (e = e  ||  n, 1   == =  calculators.length) {

        e = n;
        break
    }
const calculators = [];
for (; e;) {

    const n = ve(t, e);
    if (!n) break;
    calculators.push({

        scurve: n.cv,
        sameDir: n.isStart
    }), e = be(n)
}
calculators.length  &&  n.push(calculators)
}
return n.forEach((e => {

    if (e.length < 2) return;
    const t = e[0],
    n = e[e.length - 1];
    if (!Te(t).getStartPt().equals(Te(n).getEndPt())) return;
    const calculators = Math.min(...e.map((e => e.scurve.id.asInt()))),
    profileFamily = e.findIndex((e => e.scurve.id.asInt()   == =  calculators));
    if (profileFamily > 0) {

        const t = e.slice(0, profileFamily);
        e.splice(0, profileFamily), e.push(...t)
    }
})), n
}

function sketchToPolygons(e, t) {

    const n = _e(e);
    if (!n) return;
    const calculators = n.map((e => {

        const n = new s.math.Loop;
        return e.forEach((({

            scurve: e,
            sameDir: calculators
        }) => {

        const profileFamily = e.getCurve().clone();
        calculators  ||  profileFamily.reverse(), n.addCurve(profileFamily), null  ==  t  ||  t.set(profileFamily, e)
    })), n
}));
if (calculators.find((e => !e.isValid()))) return;
const profileFamily = s.math.MathAlg.SearchGraph.loopsToPolygonExes(calculators);
return profileFamily.find((e => !e.isValid())) ? void 0 : profileFamily
}

function sketchToPolycurve(e, t, n = !1) {

    const calculators = _e(e);
    if (1  ! ==   (null  ==  calculators ? void 0 : calculators.length)) return;
    if (n  &&  1  ! ==   new Set(calculators[0].map((({

        sameDir: e
    }) => e))).size) return;
const profileFamily = new s.math.Loop;
if (calculators[0].forEach((({

    scurve: e,
    sameDir: n
}) => {

const calculators = e.getCurve().clone();
n  ||  calculators.reverse(), profileFamily.addCurve(calculators), null  ==  t  ||  t.set(calculators, e)
})), n) calculators[0][0].sameDir  ||  profileFamily.reverse();
else if (profileFamily.isClosed()) return profileFamily.isAnticlockwise()  ||  profileFamily.reverse(), profileFamily;
return new s.math.PolyCurve(profileFamily.getAllCurves())
}
var enConstraintType, eN_SKETCH_LINE_TAG;
sketchCurve = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("463648df-c462-43c0-ba18-015b7abb940e", dBSketchCurve)], sketchCurve),
function(e) {

    e.INVALID = "invalid", e.COINCIDENT = "coi", e.C_C_COINCIDENT = "c_c_coi", e.PARARELL = "prll", e.PERPENDICULAR = "ppdcl", e.VERTICAL = "vtc", e.HORIZONTAL = "hor", e.LOCK = "lk", e.P_2_P_DISTANCE = "p_p_d", e.P_2_PL_DISTANCE = "p_pl_d", e.L_2_PL_DISTANCE = "l_pl_d", e.P_2_L_DISTANCE_SIGNED = "p_l_d_signed", e.L_2_L_DISTANCE_SIGNED = "l_l_d_signed", e.PT_ON_FACE = "p_on_plane", e.PT_ON_CURVE = "p_on_curve", e.L_ON_FACE = "l_on_plane", e.L_L_ANGLE = "l_l_angle", e.ARC_LINE_TANGENT = "arc_ln_tangent", e.RADIUS = "profileFamily", e.P_2_L_DISTANCE = "p_l_d", e.DIAMETER = "d", e.SYSMMETRY = "sysmmetry", e.DISTANCE_EQUAL = "d_e"
}(enConstraintType  ||  (enConstraintType = {
}));
class Ie extends Z {

    constructor() {

        super(...arguments), this.constraintType = enConstraintType.INVALID, this.gnodeKeys = [new s.GNodeKey]
    }
}! function(e) {

e.EN_NONE = "n", e.EN_GRIP_POINT = "categoryNgMolding", e.EN_GRIP_POINT_ARC = "expr", e.EN_DIMENSION = "l", e.EN_SUB_PART_PATH = "profileFamily", e.EN_DR_TYPE_RECT = "d_r", e.EN_DR_TYPE_ARC = "d_a"
}(eN_SKETCH_LINE_TAG  ||  (eN_SKETCH_LINE_TAG = {
}));
class Pe extends dBSketchCurve {

    constructor() {

        super(...arguments), this.isAux = !1, this.tag = eN_SKETCH_LINE_TAG.EN_NONE, this.width = 100, this.geoCurve = s.MathCommonObj, this.refVariable = ""
    }
}

function we(e, t) {

    const n = e.clone();
    n.offset(-t / 2);
    const calculators = e.clone();
    return calculators.offset(t / 2), [calculators, new s.math.Line2d(calculators.getEndPt(), n.getEndPt()), n.reversed(), new s.math.Line2d(n.getStartPt(), calculators.getStartPt())]
}

function Re(e, t) {

    const n = e.getStartPt(),
    calculators = e.getEndPt(),
    profileFamily = t ? -Math.PI / 2 : Math.PI / 2,
    expr = new s.math.Line2d(calculators.rotated(n, profileFamily), e.getStartPt()),
    metaManager = e.getEndPt().rotate(e.getStartPt(), profileFamily / 2),
    c = s.math.Arc2d.makeArcByThreePoints(e.getEndPt(), metaManager, expr.getStartPt());
    return t ? [e.clone(), expr, c].map((e => e.reverse())) : [e.clone(), c, expr]
}
let sketchCurve2d = class extends sketchCurve {

    get category() {

        return categorySketchCurve2d
    }
isAux() {

    return this._db.isAux
}
setAux(e, t) {

    this._db.isAux  ! ==   e  &&  (this._db.isAux = e, t  &&  this.regenerateGRep())
}
setCurve2d(e) {

    return this._db.geoCurve = e, this
}
getSketch() {

    return super.getSketch()
}
getTag() {

    return this._db.tag
}
getWidth() {

    return this._db.width
}
setTag(e) {

    this._db.tag = e  ||  eN_SKETCH_LINE_TAG.EN_NONE
}
getRefVariable() {

    return this._db.refVariable
}
getRelatedConstraints() {

    const e = this.getParent();
    if (!e) return [];
    const t = [];
    return e.getAll(sketchConstraint).forEach((e => {

        const n = e.getGNodeKeys().find((e => e.eleId.equals(this.id)));
        n  &&  t.push(e)
    })), t
}
hasConstraint() {

    return !!this.getParent().getAll(sketchConstraint).find((e => e.getGNodeKeys().find((e => e.eleId.equals(this.id)))))
}
getParent() {

    return super.getParent()
}
translate(e) {

    const t = this.getParent().getSketchPlane().getCoord().getLocalVectorAt(e);
    return this._db.geoCurve = this._db.geoCurve.clone(), this._db.geoCurve.translate(t), this.regenerateGRep(), !0
}
markGRepDirty() {

    this.regenerateGRep()
}
regenerateGRep() {

    const e = this.getParent();
    if (!e.isEditing()  ||  !this._db.geoCurve.getLength()) return this._db.CALC_GRep.isEmpty()  &&  (this._db.CALC_GRep = new s.GRep), !1;
    const t = e.getSketchPlane(),
    n = new s.GRep;
    let calculators;
    try {

        calculators = t.getCurve3d(this._db.geoCurve)
    } catch (e) {

    return !1
}
if (this.getDoc().debugMode.showTopoName) {

    const e = new s.GText3d("" + this.id.asInt(), calculators.getMidPt());
    n.addNode(e)
}
const profileFamily = n.addCurve3d(calculators);
if (profileFamily.setStyle({

    line: {

        color: this._db.isAux ? 8947848 : 16724991,
        dotted: this._db.isAux,
        dashSize: 6,
        gapSize: 6
    }
}), this._db.refVariable) {

const e = profileFamily.geo,
t = e.getRange().min + .6 * e.getRange().getLength(),
calculators = new s.GText3d("#" + this._db.refVariable, e.getPtAt(t));
n.addNode(calculators)
}
const expr = [];
if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DIMENSION) expr.push(this._db.geoCurve);
else if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_SUB_PART_PATH  ||  this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DR_TYPE_RECT) {

    const e = we(this._db.geoCurve, this._db.width);
    expr.push(...e)
}
if ((null  ==  e ? void 0 : e.getMode())   == =  eN_SKETCH_MODE.EN_DIRECTED_POLYCURVE) {

    const e = this._db.geoCurve.getMidPt(),
    calculators = this._db.geoCurve.getMidTangent(),
    profileFamily = .05 * this._db.geoCurve.getLength(),
    expr = calculators.vecRotated(.75 * Math.PI).multiply(profileFamily).add(e),
    metaManager = calculators.vecRotated(.75 * -Math.PI).multiply(profileFamily).add(e);
    [new s.math.Line2d(expr, e), new s.math.Line2d(metaManager, e)].forEach((e => {

        const calculators = n.addCurve3d(t.getCurve3d(e));
        calculators.canGpuPick = !1, calculators.setStyle({

            line: {

                color: 16724991
            }
    })
}))
}
if (expr.forEach((e => {

    const calculators = n.addCurve3d(t.getCurve3d(e));
    calculators.canGpuPick = !1, calculators.setStyle({

        line: {

            color: 255,
            dotted: !0,
            dashSize: 6,
            gapSize: 6
        }
})
})), this._db.geoCurve.isArc2d()) {

const e = new s.GPoint3d(this.getParent().getSketchPlane().getPtAt(this._db.geoCurve.getCenter()));
e.userData = {

    snapType: "center"
}, e.setStyle({

point: {

    size: 5
}
}), n.addNode(e)
}
return this._db.CALC_GRep = n, !0
}
getCurve() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this._db.geoCurve : new s.math.Line2d
}
getStartPt() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this._db.geoCurve.getStartPt() : s.math.Vector2.iFaceDecorator()
}
getEndPt() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this._db.geoCurve.getEndPt() : s.math.Vector2.iFaceDecorator()
}
getCurve3d() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this.getParent().getSketchPlane().getCurve3d(this._db.geoCurve) : new s.math.Line3d
}
getStartPt3d() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this.getParent().getSketchPlane().getPtAt(this._db.geoCurve.getStartPt()) : s.math.Vector3.iFaceDecorator()
}
getEndPt3d() {

    return this._db.geoCurve instanceof s.math.Curve2d ? this.getParent().getSketchPlane().getPtAt(this._db.geoCurve.getEndPt()) : s.math.Vector3.iFaceDecorator()
}
};
var arrowType;
sketchCurve2d = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("278915bb-c6d6-4625-936b-3968a4524e75", Pe)], sketchCurve2d),
function(e) {

    e[e.None = 0] = "None", e[e.Single = 1] = "Single", e[e.Double = 2] = "Double"
}(arrowType  ||  (arrowType = {
}));
class constraintUtil {

    static getSketchObjectByGNodeKey(e, t) {

        const n = t.eleId,
        calculators = e.getElementById(n);
        if (calculators instanceof sketchCurve2d) return void 0   == =  t.type ? calculators.getCurve().clone() : "center"   == =  t.type ? calculators.getCurve().getCenter() : "start"   == =  t.type ? calculators.getCurve().getStartPt() : calculators.getCurve().getEndPt()
    }
static getSketchCurveByGNodeKey(e, t) {

    const n = t.eleId;
    return e.getElementById(n)
}
static getPointByGNodeKey(e, t) {

    if (!t.type) return;
    const n = t.getElement(e);
    if (!(n instanceof sketchCurve2d)) return;
    let calculators;
    const profileFamily = n.getCurve3d();
    return "start"   == =  t.type ? calculators = profileFamily.getStartPt() : "end"   == =  t.type ? calculators = profileFamily.getEndPt() : "center"   == =  t.type  &&  profileFamily.isArc3d()  &&  (calculators = profileFamily.getCenter()), calculators
}
static getConstrGRep(e, t, n) {

    const calculators = new s.GRep;
    if (e   == =  enConstraintType.PARARELL) calculators.addCurve3d(new s.math.Line3d(s.math.Vector3.iFaceDecorator(), n.getDx(), [-t / 40, t / 40])), calculators.addCurve3d(new s.math.Line3d(n.getDy().multiplied(t / 40), n.getDx(), [-t / 45, t / 45]));
    else if (e   == =  enConstraintType.PERPENDICULAR) {

        const e = new s.math.Line3d(s.math.Vector3.iFaceDecorator(), n.getDx(), [-t / 40, t / 40]),
        profileFamily = new s.math.Line3d(s.math.Vector3.iFaceDecorator(), n.getDy(), [0, t / 20]);
        calculators.addCurve3d(e), calculators.addCurve3d(profileFamily)
    }
return calculators.setStyle({

    line: {

        fatLineStyle: {

            color: 8912896,
            linewidth: 3
        }
}
}), calculators
}
static addArrowToGrep(e) {

    const t = [],
    {

        start: n,
        end: calculators,
        grep: profileFamily,
        plane: expr,
        type: metaManager,
        text: c,
        offset: l,
        hideLine: d
    } = e,
u = (e, t) => {

    const n = e.clone().subtract(t),
    [calculators, profileFamily] = [1, -1].map((e => {

        const calculators = n.vecRotated(Math.PI / 12 * e).normalize().multiply(.1 * n.getLength());
        return expr.getPtAt(t.added(calculators))
    }));
return [calculators, profileFamily]
};
let h = s.math.Vector2.iFaceDecorator();
l  &&  (h = calculators.subtracted(n).vecRotate(Math.PI / 2).normalize().multiply(l));
const [f, g] = [n, calculators].map((e => e.added(h))), [categoryNgMolding, categoryNgLightXX] = [f, g].map((e => expr.getPtAt(e)));
if (d  ||  t.push([categoryNgMolding, categoryNgLightXX]), l) {

    const e = e => [.2, 1.2].map((t => e.added(h.multiplied(t)))).map((e => expr.getPtAt(e)));
    t.push(e(n), e(calculators))
}
if (metaManager  ! ==   arrowType.None) {

    const [e, n] = u(f, g);
    t.push([categoryNgLightXX, e], [categoryNgLightXX, n])
}
if (metaManager   == =  arrowType.Double) {

    const [e, n] = u(g, f);
    t.push([categoryNgMolding, e], [categoryNgMolding, n])
}
if (t.forEach((e => profileFamily.addCurve3d(new s.math.Line3d(e[0], e[1])))), c) {

    const e = new s.GText3d(c, categoryNgMolding.added(categoryNgLightXX).multiply(.5));
    profileFamily.addNode(e)
}
}
static getConstraintGrep(e, t, n, calculators, profileFamily) {

    const expr = e;
    let metaManager = t;
    const c = new s.GRep,
    l = (e, t) => t.subtracted(e).cross(calculators.subtracted(e)) / e.distanceTo(t);
    let d = !1;
    if (metaManager instanceof s.math.Plane) {

        const e = s.math.MathAlg.CalculateIntersect.surfaces(n, metaManager)[0].curve;
        e.setRange(-100, 100), metaManager = n.getLine2D(e), d = !0
    }
if (expr.isVector2()  &&  (null  ==  metaManager ? void 0 : metaManager.isVector2())) {

    const e = expr.distanceTo(metaManager);
    constraintUtil.addArrowToGrep({

        start: expr,
        end: metaManager,
        grep: c,
        plane: n,
        type: arrowType.Double,
        text: profileFamily  ||  e.toFixed(2),
        offset: l(expr, metaManager)
    })
} else if (expr.isLine2d()  &&  void 0   == =  metaManager) {

const e = expr.getLength(),
[t, calculators] = [expr.getStartPt(), expr.getEndPt()];
constraintUtil.addArrowToGrep({

    start: t,
    end: calculators,
    grep: c,
    plane: n,
    type: arrowType.Double,
    text: profileFamily  ||  e.toFixed(2),
    offset: l(t, calculators)
})
} else if (expr.isVector2()  &&  (null  ==  metaManager ? void 0 : metaManager.isLine2d())) {

const e = metaManager.getProjectedPtBy(expr),
t = expr.distanceTo(e);
let [calculators, s] = [expr, e];
d  &&  ([calculators, s] = [s, calculators]), constraintUtil.addArrowToGrep({

    start: calculators,
    end: s,
    grep: c,
    plane: n,
    type: arrowType.Single,
    text: profileFamily  ||  t.toFixed(2),
    offset: l(calculators, s)
})
} else if (expr.isLine2d()  &&  (null  ==  metaManager ? void 0 : metaManager.isVector2())) {

const e = expr.getProjectedPtBy(metaManager),
t = metaManager.distanceTo(e);
constraintUtil.addArrowToGrep({

    start: metaManager,
    end: e,
    grep: c,
    plane: n,
    type: arrowType.Single,
    text: profileFamily  ||  t.toFixed(2),
    offset: l(metaManager, e)
})
} else if (expr.isLine2d()  &&  (null  ==  metaManager ? void 0 : metaManager.isLine2d())) {

const e = s.math.MathAlg.CalculateIntersect.curve2ds(expr.toInfiniteLine(), metaManager.toInfiniteLine());
if (e.length) {

    const t = e[0].point,
    l = expr.getDirection(),
    d = metaManager.getDirection(),
    u = s.math.Arc2d.makeArcByStartEndAngles(t, t.distanceTo(calculators), s.math.Vector2.dBSketchBase().angleTo(l), s.math.Vector2.dBSketchBase().angleTo(d), !0),
    [h, f] = [u.getStartPt(), u.getEndPt()];
    constraintUtil.addArrowToGrep({

        start: f.added(u.getEndTangent().reverse().multiply(u.getRadius())),
        end: f,
        grep: c,
        plane: n,
        type: arrowType.Single,
        hideLine: !0
    });
const [g, categoryNgMolding, categoryNgLightXX] = [h, u.getMidPt(), f].map((e => n.getPtAt(e))), categoryExtrudeByGFace = s.math.Arc3d.makeArcByThreePoints(g, categoryNgMolding, categoryNgLightXX);
categoryExtrudeByGFace  &&  c.addCurve3d(categoryExtrudeByGFace);
const b = new s.GText3d(` ${
    profileFamily || s.math.MathUtil.radiusToDegree(l.angleTo(d)).toFixed(2)
}°`, categoryNgMolding);
c.addNode(b)
} else {

const e = expr.getProjectedPtBy(calculators),
t = metaManager.getProjectedPtBy(calculators),
s = e.distanceTo(t);
let [l, u, h] = [e, t, arrowType.Double];
d  &&  ([l, u, h] = [u, l, arrowType.Single]), constraintUtil.addArrowToGrep({

    start: l,
    end: u,
    grep: c,
    plane: n,
    type: h,
    text: profileFamily  ||  s.toFixed(2)
})
}
} else if (expr.isArc2d()) {

const e = expr.getCenter(),
t = expr.getProjectedPtBy(calculators);
constraintUtil.addArrowToGrep({

    start: e,
    end: t,
    grep: c,
    plane: n,
    type: arrowType.Single,
    text: profileFamily  ||  expr.getRadius().toFixed(2)
})
}
return c.setStyle({

    line: {

        color: 6667660
    }
}), c
}
}
let sketchConstraint = class extends sketchObject {

    get category() {

        return ue
    }
getSign() {

    return this._db.sign
}
calcSign() {
}
getGNodeKeys() {

    return this._db.gnodeKeys
}
getConstraintType() {

    return this._db.constraintType
}
getRelatedSketchCurves() {

    return this._db.gnodeKeys.map((e => e.getElement(this.getDoc()))).filter((e => e instanceof sketchCurve2d))
}
isValid() {

    return this._db.gnodeKeys.every((e => {

        const t = e.getElement(this.getDoc());
        return (null  ==  t ? void 0 : t.category) instanceof $  ||  !!e.getFace(this.getDoc())
    }))
}
regenerateGRep() {

    throw Error("需由派生类实现")
}
canBeDeleted() {

    return !0
}
getGNodesWhenActive() {

    const e = super.getGNodesWhenActive(),
    t = [];
    return this._db.gnodeKeys.forEach((n => {

        var calculators, profileFamily;
        const expr = n.getGNode(this.getDoc());
        (null  ==  expr ? void 0 : expr.getType())   == =  s.GNODE_TYPE.GFace  ||  (null  ==  expr ? void 0 : expr.getType())   == =  s.GNODE_TYPE.GNodeRef ? e.push(expr.toRenderNodeForActive()) : e.push(...null  ! ==   (profileFamily = null   == =  (calculators = this._db.getDoc().getElementById(n.eleId))  ||  void 0   == =  calculators ? void 0 : calculators.getGNodesWhenActive())  &&  void 0  ! ==   profileFamily ? profileFamily : []);
        const metaManager = constraintUtil.getPointByGNodeKey(this.getDoc(), n);
        metaManager  &&  t.push(metaManager)
    })), t.forEach((t => {

    const n = new s.RenderPoint;
    n.point = t, e.push(n)
})), e
}
};
sketchConstraint = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("eb1996bb-de8c-4c74-a590-bf0fe45206f0", Ie)], sketchConstraint);
var Ae = n("sa1H");
let sketchArc2d = class extends sketchCurve2d {

    init(e, t, n, calculators) {

        return this._db.isAux = n, this._db.geoCurve = e, this._db.isCircle = t, !n  &&  calculators  &&  (this._db.tag = calculators), this
    }
get category() {

    return categorySketchArc
}
getRadius() {

    return this.getCurve().getRadius()
}
getCurve() {

    return super.getCurve()
}
isCircle() {

    return this._db.isCircle
}
getCenter() {

    return s.DebugWarn.assert(this._db.geoCurve.isArc2d(), "曲线类型不对", "zhouyang", ""), this._db.geoCurve.getCenter()
}
getCenter3d() {

    return this.getParent().getSketchPlane().getPtAt(this.getCenter())
}
refreshArc(e, t, n, calculators) {

    const profileFamily = this._db.geoCurve.isCCW();
    this._db.geoCurve = s.math.Arc2d.makeArcByStartEndPoints(e, t, n, null  !=  calculators ? calculators : profileFamily), this.regenerateGRep()
}
refreshCircle(e, t) {

    const n = this._db.geoCurve.isCCW(),
    calculators = s.math.Arc2d.makeArcByStartEndAngles(e, t, 0, 2 * Math.PI, n);
    this._db.geoCurve = calculators, this.regenerateGRep()
}
getGNodesWhenSelected() {

    const e = super.getGNodesWhenSelected(),
    t = this.getCenter3d();
    if (t) {

        const n = new s.RenderPoint;
        n.point = t, e.push(n)
    }
return e
}
};
sketchArc2d = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("8bb358fe-ae5e-4ed0-a7a2-deb9443193ff", class extends Pe {

    constructor() {

        super(...arguments), this.isCircle = !1
    }
})], sketchArc2d);
class dBSketchLine2d extends Pe {

    constructor() {

        super(...arguments), this.styleJson = new s.JsonData, this.pdir = !0
    }
}

function ke(e, t = .2) {

    const n = e.getEndPt(),
    calculators = e.getEndTangent().vecRotate(.75 * Math.PI),
    profileFamily = e.getEndTangent().vecRotate(.75 * -Math.PI),
    expr = e.getLength() * t,
    metaManager = [calculators, profileFamily].map((e => new s.math.Line2d(n, e, [0, expr])));
    return metaManager.push(e), metaManager
}
let sketchLine2d = class extends sketchCurve2d {

    init(e, t, n) {

        return this._db.isAux = t, this._db.geoCurve = e, !t  &&  n  &&  (this._db.tag = n), this
    }
getSketchLine() {

    return this._db.geoCurve
}
get category() {

    return categorySketchLine
}
markGRepDirty() {

    this.regenerateGRep()
}
setNormalDir(e) {

    this._db.pdir = e
}
getNormalDir() {

    return this._db.pdir
}
setStartPt(e) {

    if (this._db.geoCurve.getEndPt().equals(e)) return;
    const t = new s.math.Line2d(e, this._db.geoCurve.getEndPt());
    this._db.geoCurve = t, this.regenerateGRep()
}
get2DViewConfig() {

    let e;
    if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_NONE ? e = this._db.geoCurve : this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DR_TYPE_ARC ? e = new s.math.Loop(Re(this._db.geoCurve, this._db.pdir)) : this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DR_TYPE_RECT  &&  (e = new s.math.Loop(we(this._db.geoCurve, this._db.width))), e) return {

        geo: e,
        style: this._db.styleJson.dump()
    }
}
setEndPt(e) {

    if (this._db.geoCurve.getStartPt().equals(e)) return;
    const t = new s.math.Line2d(this._db.geoCurve.getStartPt(), e);
    this._db.geoCurve = t, this.regenerateGRep()
}
translate(e) {

    const t = this.getParent().getSketchPlane().getCoord().getLocalVectorAt(e);
    return this._db.geoCurve = this._db.geoCurve.clone(), this._db.geoCurve.translate(t), this.regenerateGRep(), !0
}
regenerateGRep() {

    if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_NONE  ||  this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DIMENSION  ||  this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_SUB_PART_PATH  ||  this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DR_TYPE_RECT) return super.regenerateGRep();
    const e = this.getParent();
    if (!e.isEditing()  ||  !this._db.geoCurve.getLength()) return this._db.CALC_GRep.isEmpty()  &&  (this._db.CALC_GRep = new s.GRep), !1;
    const t = e.getSketchPlane(),
    n = new s.GRep;
    {

        const e = this.getCurve3d();
        if (n.addCurve3d(e).setStyle({

            line: {

                color: 16724991
            }
    }), this._db.refVariable) {

    const t = new s.GText3d("#" + this._db.refVariable, e.getPtAt(.6 * e.getLength()));
    n.addNode(t)
}
}
const calculators = [],
profileFamily = this.getCurve();
if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_GRIP_POINT) {

    const e = ke(profileFamily);
    calculators.push(e[0], e[1])
} else if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_GRIP_POINT_ARC) {

const e = this._db.pdir ? -Math.PI / 2 : Math.PI / 2,
t = new s.math.Line2d(profileFamily.getEndPt(), profileFamily.getDirection().vecRotate(e), [0, profileFamily.getLength() / 5]);
calculators.push(...ke(t, .6))
} else if (this._db.tag   == =  eN_SKETCH_LINE_TAG.EN_DR_TYPE_ARC) {

const e = Re(profileFamily, this._db.pdir);
calculators.push(...e)
}
return calculators.forEach((e => {

    const calculators = n.addCurve3d(t.getCurve3d(e));
    calculators.canGpuPick = !1, calculators.setStyle({

        line: {

            color: 255,
            dotted: !0,
            dashSize: 6,
            gapSize: 6
        }
})
})), this._db.CALC_GRep = n, !0
}
};

function Ge(e, t) {

    const n = t.getSurface(e.getDoc());
    if (!n  ||  !n.surface.isPlane()) return;
    n.reverse  &&  n.surface.reverse(), n.categoryExtrudeByGFace  &&  !n.categoryExtrudeByGFace.isIdentity()  &&  n.surface.transform(n.categoryExtrudeByGFace);
    const calculators = e.getParent().getSketchPlane();
    if (calculators.getNorm().isParallel(n.surface.getNorm())) return;
    const profileFamily = s.math.MathAlg.CalculateIntersect.surfaces(n.surface, calculators)[0].curve;
    profileFamily.setRange(-100, 100);
    return calculators.getLine2D(profileFamily)
}

function Ue(e, t) {

    const n = t.getSurface(e.getDoc());
    if (!(null  ==  n ? void 0 : n.surface.isCylinder())) return;
    const {

        surface: calculators,
        reverse: profileFamily,
        categoryExtrudeByGFace: expr
    } = n;
expr  &&  !expr.isIdentity()  &&  calculators.transform(expr);
const metaManager = e.getParent().getSketchPlane();
if (!metaManager.getNorm().isParallel(calculators.getCenterAxis())) return;
const c = s.math.MathAlg.CalculateIntersect.surfaces(calculators, metaManager)[0].curve;
if (profileFamily  &&  c.reverse(), !c) return;
return metaManager.getCurve2d(c)
}

function ze(e, t) {

    const n = e.get(t.eleId.asInt());
    if (!(n instanceof Ae.SCurve2d)) throw new Error("get spoint failed");
    if ("start"   == =  t.type) return n.start;
    if ("end"   == =  t.type) return n.end;
    if ("center"   == =  t.type) return s.DebugWarn.assert(null  ==  n ? void 0 : n.isArc2d(), "类型错误", "tiansk", "2021-05-26"), n.center;
    throw new Error("get spoint failed")
}

function Ve(e, t) {

    const n = e.get(t.eleId.asInt());
    if (!(n instanceof Ae.SCurve2d)) throw new Error("get spoint failed");
    return n
}

function Ye(e, t) {

    const n = e.get(t.eleId.asInt());
    if (null  ==  n ? void 0 : n.isLine2d()) return n;
    throw new Error("getLine2d failed")
}

function je(e, t) {

    const n = e.get(t.eleId.asInt());
    if (null  ==  n ? void 0 : n.isArc2d()) return n;
    throw new Error("getArc2d failed")
}

function Xe(e, t, n) {

    const calculators = `__${
        e.getParentId().asInt()
    }-${
    t.eleId.asInt()
}-${
t.id
}`;
if (n[calculators]) return n[calculators];
const profileFamily = Ge(e, t);
if (!profileFamily) return;
const expr = new Ae.SLine2d(profileFamily.getPtAt(-1e3), profileFamily.getPtAt(1e3));
return expr.aux = !0, n.addGeometry(expr), n[calculators] = expr, expr
}

function He(e, t, n) {

    const calculators = e.getGNodeKeys();
    if (e.getConstraintType()   == =  enConstraintType.COINCIDENT) return [new Ae.SCoincidence(ze(t, calculators[0]), ze(t, calculators[1]))];
    if (e.getConstraintType()   == =  enConstraintType.LOCK) {

        const n = e.getFixedCv();
        if (!calculators[0].type) {

            const e = Ve(t, calculators[0]),
            profileFamily = [new Ae.SLock(e.start, "XY", n.getStartPt()), new Ae.SLock(e.end, "XY", n.getEndPt())];
            return (null  ==  e ? void 0 : e.isArc2d())  &&  profileFamily.push(new Ae.SLock(e.center, "XY", n.getCenter())), profileFamily
        }
    let profileFamily = n.getStartPt();
    return "end"   == =  calculators[0].type ? profileFamily = n.getEndPt() : "center"   == =  calculators[0].type  &&  (profileFamily = n.getCenter()), [new Ae.SLock(ze(t, calculators[0]), "XY", profileFamily)]
}
if (e.getConstraintType()   == =  enConstraintType.HORIZONTAL) return [new Ae.SHorizontal(Ye(t, calculators[0]))];
if (e.getConstraintType()   == =  enConstraintType.VERTICAL) return [new Ae.SVertical(Ye(t, calculators[0]))];
if (e.getConstraintType()   == =  enConstraintType.PARARELL) return [new Ae.SParallel(Ye(t, calculators[0]), Ye(t, calculators[1]))];
if (e.getConstraintType()   == =  enConstraintType.PERPENDICULAR) {

    const e = Ye(t, calculators[0]),
    n = Ye(t, calculators[1]);
    return [new Ae.SPerpendicular(e, n)]
}
if (e.getConstraintType()   == =  enConstraintType.P_2_P_DISTANCE) return [new Ae.SPpd(ze(t, calculators[0]), ze(t, calculators[1]), e.getDimension())];
if (e.getConstraintType()   == =  enConstraintType.ARC_LINE_TANGENT) return [new Ae.SArcLineTangent(je(t, calculators[0]), Ye(t, calculators[1]))];
if (e.getConstraintType(), enConstraintType.SYSMMETRY, e.getConstraintType()   == =  enConstraintType.RADIUS) return [new Ae.SEqualTo(je(t, calculators[0]).radius, e.getDimension())];
if (e.getConstraintType()   == =  enConstraintType.DIAMETER) return [new Ae.SEqualTo(je(t, calculators[0]).radius, e.getDimension() / 2)];
if (e.getConstraintType()   == =  enConstraintType.P_2_L_DISTANCE_SIGNED) {

    const n = Ye(t, calculators[1]);
    return [new Ae.SPld(ze(t, calculators[0]), n, e.getSignDimension())]
}
if (e.getConstraintType()   == =  enConstraintType.P_2_PL_DISTANCE) {

    const profileFamily = Xe(e, calculators[1], n);
    return profileFamily ? [new Ae.SLock(profileFamily.start, "XY"), new Ae.SLock(profileFamily.end, "XY"), new Ae.SPld(ze(t, calculators[0]), profileFamily, e.getSignDimension())] : []
}
if (e.getConstraintType()   == =  enConstraintType.L_2_PL_DISTANCE) {

    const profileFamily = Ye(t, calculators[0]),
    expr = Xe(e, calculators[1], n);
    return expr ? [new Ae.SLock(expr.start, "XY"), new Ae.SLock(expr.end, "XY"), new Ae.SPld(profileFamily.start, expr, e.getSignDimension()), new Ae.SParallel(profileFamily, expr, e.getSign2())] : []
}
if (e.getConstraintType()   == =  enConstraintType.L_2_L_DISTANCE_SIGNED) {

    const n = Ye(t, calculators[0]),
    profileFamily = Ye(t, calculators[1]);
    return [new Ae.SPld(n.start, profileFamily, e.getSignDimension()), new Ae.SParallel(n, profileFamily, e.getSign2())]
}
if (e.getConstraintType()   == =  enConstraintType.PT_ON_CURVE) {

    const n = ze(t, calculators[0]),
    profileFamily = Ve(t, calculators[1]);
    return (null  ==  profileFamily ? void 0 : profileFamily.isArc2d()) ? [new Ae.SPpd(n, profileFamily.center, profileFamily.radius, 1  ! ==   e.getSign() ? profileFamily : void 0)] : [new Ae.SPld(n, profileFamily, 0)]
}
if (e.getConstraintType()   == =  enConstraintType.C_C_COINCIDENT) {

    const e = Ve(t, calculators[0]),
    n = Ve(t, calculators[1]);
    return (null  ==  n ? void 0 : n.isArc2d())  &&  (null  ==  e ? void 0 : e.isArc2d()) ? [new Ae.SCoincidence(e.center, n.center), new Ae.SEqual(e.radius, n.radius)] : [new Ae.SPld(e.start, n, 0), new Ae.SParallel(e, n)]
}
if (e.getConstraintType()   == =  enConstraintType.PT_ON_FACE  ||  e.getConstraintType()   == =  enConstraintType.L_ON_FACE) {

    const profileFamily = calculators[1].getSurface(e.getDoc());
    Ve(t, calculators[0]);
    if (profileFamily.surface.isPlane()) {

        const profileFamily = Xe(e, calculators[1], n);
        if (!profileFamily) return [];
        const expr = [new Ae.SLock(profileFamily.start, "XY"), new Ae.SLock(profileFamily.end, "XY")];
        if (calculators[0].type) expr.push(new Ae.SPld(ze(t, calculators[0]), profileFamily, 0));
        else {

            const n = Ye(t, calculators[0]);
            expr.push(new Ae.SPld(n.start, profileFamily, 0)), expr.push(new Ae.SParallel(n, profileFamily, e.getSign()))
        }
    return expr
}
const expr = function(e, t, n) {

    const calculators = `__${
        e.getParentId().asInt()
    }-${
    t.eleId.asInt()
}-${
t.id
}`;
if (n[calculators]) return n[calculators];
const profileFamily = Ue(e, t);
if (!profileFamily) return;
const expr = new Ae.SPoint2d(profileFamily.getCenter()),
metaManager = new Ae.SPoint2d(profileFamily.getStartPt()),
s = new Ae.SPoint2d(profileFamily.getEndPt()),
c = new Ae.SArc2d(expr, metaManager, s, profileFamily.isCCW());
return c.aux = !0, n.addGeometry(c), n[calculators] = c, c
}(e, calculators[1], n);
if (!expr) return [];
const metaManager = new s.math.Vector2(expr.center, expr.start).getLength(),
c = [new Ae.SLock(expr.center, "XY"), new Ae.SLock(expr.start, "XY"), new Ae.SLock(expr.end, "XY"), new Ae.SEqualTo(expr.radius, metaManager)];
if (calculators[0].type) {

    const e = ze(t, calculators[0]);
    c.push(new Ae.SPpd(e, expr.center, metaManager))
} else {

const e = je(t, calculators[0]);
c.push(new Ae.SCoincidence(e.center, expr.center)), c.push(new Ae.SEqualTo(e.radius, metaManager))
}
return c
}
if (e.getConstraintType()   == =  enConstraintType.L_L_ANGLE  &&  2   == =  calculators.length) {

    const n = Ye(t, calculators[0]),
    profileFamily = Ye(t, calculators[1]);
    return [new Ae.SLLAngle(n, profileFamily, e.getDimension())]
}
s.DebugWarn.assert(!1, "请支持该类型", "tiansk", "2021-04-29")
}
sketchLine2d = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("0ef58c63-c6ca-402f-8b4d-35269b530cfd", dBSketchLine2d)], sketchLine2d);
class We {

    constructor(e, t, n, calculators) {

        if (this._doc = e, this._updateGRep = t, this._elementIdToGeoMap = new Map, this._geoToElementMap = new Map, !n.size) return;
        const profileFamily = new Set;
        n.forEach((e => e.getRelatedSketchCurves().forEach((e => profileFamily.add(e))))), profileFamily  &&  (this._solver2d = new Ae.Solver2D, profileFamily.forEach((e => {

            const t = function(e) {

                if (e instanceof sketchLine2d) return new Ae.SLine2d(e.getCurve().getStartPt(), e.getCurve().getEndPt());
                if (e instanceof sketchArc2d) {

                    if (e.isCircle()) return Ae.SArc2d.circle(e.getCenter(), e.getRadius());
                    const t = e.getCurve();
                    return new Ae.SArc2d(t.getCenter(), t.getStartPt(), t.getEndPt(), t.isCCW())
                }
            s.DebugWarn.assert(!1, "请添加该类型", "tiansk", "2021-04-29")
        }(e);
    this._solver2d.addGeometry(t), this._elementIdToGeoMap.set(e.id.asInt(), t), this._geoToElementMap.set(t, e), !calculators  &&  e.isAux()  &&  (t.aux = !0, this._solver2d.addConstraint(new Ae.SLock(t.start, "XY")), this._solver2d.addConstraint(new Ae.SLock(t.end, "XY")), (null  ==  t ? void 0 : t.isArc2d())  &&  (this._solver2d.addConstraint(new Ae.SLock(t.center, "XY")), t.radius.fix(t.radius.get())))
})), n.forEach((e => {

const t = He(e, this._elementIdToGeoMap, this._solver2d);
this._solver2d.addConstraint(...t)
})))
}
dynamicChanged(e) {

    this._solver2d  &&  (s.DebugWarn.assert(!this._hasCallSetChanged, "只能调一次", "tiansk", "2020-04-30"), new Set(e.map((e => e.asInt()))).forEach((e => {

        const t = this._elementIdToGeoMap.get(e);
        if (!t) return;
        const n = this._doc.getElementById(e).getCurve(),
        calculators = n.getStartPt();
        t.start.dynamicChanged(calculators.toXY());
        const profileFamily = n.getEndPt();
        if (t.end.dynamicChanged(profileFamily.toXY()), n.isArc2d()) {

            const e = n;
            t.center.dynamicChanged(e.getCenter())
        }
})))
}
syncElementsToSolver() {

    for (const [e, t] of this._geoToElementMap)(null  ==  e ? void 0 : e.isLine2d()) ? (e.start.setXY(t.getStartPt()), e.end.setXY(t.getEndPt())) : (null  ==  e ? void 0 : e.isArc2d())  &&  (e.isCicle ? e.center.setXY(t.getCenter()) : (e.start.setXY(t.getStartPt()), e.center.setXY(t.getCenter()), e.end.setXY(t.getEndPt())), e.radius.set(t.getRadius()))
}
solve(e = !0) {

    var t;
    if (delete this._hasCallSetChanged, !this._solver2d) return !0;
    let n;
    return !!(null   == =  (t = this._solver2d)  ||  void 0   == =  t ? void 0 : t.solve(e, !this._doc.debugMode.dontThrowErrorInSolver)).success  &&  (this._solver2d.getChangedGeom().forEach((e => {

        const t = this._geoToElementMap.get(e);
        if (t instanceof sketchLine2d) {

            const n = e;
            n.start.toMathVector2().equals(n.end)  ||  t.setCurve2d(new s.math.Line2d(n.start.toIXY(), n.end.toIXY()))
        } else if (t instanceof sketchArc2d) {

        const n = e;
        n.isCicle ? t.refreshCircle(n.center.toIXY(), n.radius.get()) : t.refreshArc(n.center.toIXY(), n.start.toIXY(), n.end.toIXY(), n.isCCW)
    } else s.DebugWarn.assert(!1, "没有取到要更新的几何", "tiansk", "2021-05-25");
this._updateGRep  &&  (t.regenerateGRep(), n  ||  (n = new Set), t.getRelatedConstraints().forEach((e => n.add(e))))
})), null  ==  n  ||  n.forEach((e => e.regenerateGRep())), !0)
}
console() {

    const e = [...this._geoToElementMap.keys()].map((e => e.toMathCurve()));
    s.math.Log.d(e)
}
}
class solveSketchRequest {

    constructor(e, t) {

        this._doc = e, this._sketchId = t, this._shouldSolveBoth = !0, this.resetSolver()
    }
resetSolver() {

    const e = this._doc.getElementById(this._sketchId);
    s.DebugWarn.assert(e.category   == =  categorySketch, "只能传入草图", "tiansk", "2021-04-29");
    const t = new Set,
    n = new Set;
    e.getAll(sketchConstraint).forEach((e => {

        if (e.calcSign(), !e.isValid()) return;
        const calculators = e.getRelatedSketchCurves();
        calculators.every((e => e.isAux())) ? calculators.forEach((n => t.add(e))) : calculators.forEach((t => n.add(e)))
    })), this._auxSolver = new We(this._doc, e.isEditing(), t, !0), this._solver = new We(this._doc, e.isEditing(), n, !1)
}
dynamicSolve(e) {

    var t, n;
    this.resetSolver();
    return e.every((e => this._doc.getElementById(e).isAux())) ? (this._shouldSolveBoth = !0, null   == =  (t = this._auxSolver)  ||  void 0   == =  t  ||  t.dynamicChanged(e)) : (null   == =  (n = this._solver)  ||  void 0   == =  n  ||  n.dynamicChanged(e), this._shouldSolveBoth = !1), this.solve()
}
solve(e = !0) {

    var t, n;
    if (this._shouldSolveBoth  &&  this._auxSolver) {

        if (!1   == =  this._auxSolver.solve(e)) {

            if (!this._doc.debugMode.dontThrowErrorInSolver) throw new Error("解算失败");
            console.error("解算失败")
        }
    null   == =  (t = this._solver)  ||  void 0   == =  t  ||  t.syncElementsToSolver()
}
this._shouldSolveBoth = !0;
if (!1   == =  (null   == =  (n = this._solver)  ||  void 0   == =  n ? void 0 : n.solve(e))) {

    if (!this._doc.debugMode.dontThrowErrorInSolver) throw new Error("解算失败");
    console.error("解算失败")
}
return !0
}
}

function sketchToPath(e, t) {

    const n = _e(e);
    if (1  ! ==   (null  ==  n ? void 0 : n.length)) return;
    const calculators = [],
    profileFamily = n[0].find((({

        scurve: e,
        sameDir: n
    }) => {

    var profileFamily;
    const expr = null   == =  (profileFamily = e.getCurve())  ||  void 0   == =  profileFamily ? void 0 : profileFamily.clone();
    return !expr  ||  (n  ||  expr.reverse(), calculators.push(expr), null  ==  t  ||  t.set(expr, e), !1)
}));
return profileFamily ? void 0 : calculators
}

function solveSketch(e) {

    if (e.is2DSketch()) {

        const t = e.db;
        if (new solveSketchRequest(e.getDoc(), e.id).solve(!1), t.mode   == =  eN_SKETCH_MODE.EN_FREE  ||  t.mode   == =  eN_SKETCH_MODE.EN_SINGLE_CURVE) return !0;
        if (t.CALC_PolygonTopoTrack = new Map, t.mode   == =  eN_SKETCH_MODE.EN_POLYGON) {

            const n = sketchToPolygons(e, t.CALC_PolygonTopoTrack);
            return t.CALC_Polyx = n  ||  null, !0
        }
    const n = new Map,
    calculators = sketchToPolycurve(e, n, e.getMode()   == =  eN_SKETCH_MODE.EN_DIRECTED_POLYCURVE);
    if (!calculators  ||  calculators.isEmpty()) return !1;
    const profileFamily = e.getSketchPlane(),
    expr = null  ==  calculators ? void 0 : calculators.getAllCurves().map((e => {

        const t = profileFamily.getCurve3d(e),
        calculators = n.get(e).id.asInt();
        return t.userData = {

            eIdN: calculators
        }, t
}));
return t.CALC_Polyx = expr, !0
}
if (e.is3DSketch()) {

    const t = e.db,
    n = new Map,
    calculators = sketchToPath(e, n);
    return !!calculators  &&  (calculators.forEach((e => {

        const t = n.get(e).id.asInt();
        e.userData = {

            eIdN: t
        }
})), t.CALC_Polyx = calculators, !0)
}
return !1
}

function Je(e) {

    return e.map((e => Object(s.getGNodeIdFromGeo)(e))).sort(((e, t) => e - t)).join(".")
}

function $e(e, t, n) {

    t.forEach((t => function(e, t, n) {

        t.getEdges().forEach((t => {

            if (void 0  ! ==   Object(s.getGNodeIdFromGeo)(t, !1)) return;
            const calculators = t.getFaces(),
            profileFamily = e => calculators.every((t => t  ! ==   e)),
            expr = t.getStartVertex().getFaces().filter(profileFamily),
            metaManager = t.getEndVertex().getFaces().filter(profileFamily),
            c = Je(calculators),
            l = Je(expr),
            d = Je(metaManager),
            u = {

                fId: e.asInt(),
                twinFc: c,
                vs: [l, d].sort()
            };
        Object(s.askForGNodeId)(n, u, t, Object(s.makeDefaultTopoFindFunc)(["vs"]))
    }))
}(e, t, n)))
}
const Qe = 5263453,
et = 16777215;
class tt extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: Qe
            },
        face: {

            color: et
        }
}
}
}
s.Category;
class nt extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: Qe
            },
        face: {

            color: et
        }
}
}
}
class ot extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: Qe
            },
        face: {

            color: et
        }
}
}
}
class rt extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 1,
                color: Qe
            },
        face: {

            color: et
        }
}
}
}
const categoryDiyFeature = new rt,
categoryExtrudeFeature = new tt,
categoryNgArray = new tt,
categoryFeaturedForm = new nt,
categorySweepFeature = new ot,
tAG_UDR = "udr";
var eN_FORM_TAG;
! function(e) {

    e.EN_DIFF = "d", e.EN_UNION = "u", e.EN_REF = "profileFamily"
}(eN_FORM_TAG  ||  (eN_FORM_TAG = {
}));
class dBFeaturedForm extends s.DBElement {

    constructor() {

        super(...arguments), this.featureIds = [s.ElementId.INVALID], this.decoratorIds = new Map([
            ["", s.ElementId.INVALID]
        ]), this.cursor = s.ElementId.INVALID, this.color = 16777215, this.CALC_WhiteGRep = s.GRep.empty, this.tags = new Map([
        ["", ""]
    ]), this.styleJson = new s.JsonData
}
}
let ft = -1,
featuredForm = class extends s.Element {

    init() {

        const e = [10342381, 10855845, 3891636, 12903155, 16287489, 8355711, 16430593];
        return ft = (ft + 1) % e.length, this._db.color = e[ft], this
    }
get category() {

    return categoryFeaturedForm
}
sdkExportBreps() {

    if (!(this.isDiff()  ||  this.isReference()  ||  this.isUnion())) return {

        shells: this.getBrepShells(),
        materials: this.getDecoratorIds()
    }
}
isToponameValid() {

    return !0
}
getBrepShells() {

    return this._db.CALC_BodiesForToponame
}
setDecoratorId(e, t, n) {

    const calculators = new Map(this._db.decoratorIds);
    calculators.set(n  ||  "", e), this._db.decoratorIds = calculators
}
getDecoratorIds() {

    return new Map(this._db.decoratorIds)
}
markGRepDirty() {

    super.markGRepDirty(), this._db.CALC_WhiteGRep = new s.GRep
}
getDecoratorId(e = "") {

    return this._db.decoratorIds.get(e)
}
isDiff() {

    return this._db.tags.get(tAG_UDR)   == =  eN_FORM_TAG.EN_DIFF
}
isUnion() {

    return this._db.tags.get(tAG_UDR)   == =  eN_FORM_TAG.EN_UNION
}
isReference() {

    return this._db.tags.get(tAG_UDR)   == =  eN_FORM_TAG.EN_REF
}
getTag(e) {

    return this._db.tags.get(e)  ||  ""
}
setTag(e, t) {

    this._db.tags = new Map(this._db.tags), t ? (this._db.tags.set(e, t), this._db.tags.delete("")) : this._db.tags.delete(e)
}
isVisibleAsInstance() {

    return this._db.tags.get(tAG_UDR)  ! ==   eN_FORM_TAG.EN_REF
}
getFeatureIds() {

    return this._db.featureIds
}
getFeatures() {

    return this._db.featureIds.map((e => this._db.getDoc().getElementById(e))).filter((e => !!e))
}
addFeature(e) {

    e.setParent(this.id), this._db.featureIds = [...this._db.featureIds.filter((e => e.isValid())), e.id]
}
deleteFeature(e) {

    const t = this._db.featureIds.findIndex((t => t.equals(e)));
    return t > -1  &&  (this._db.featureIds = [...this._db.featureIds], this._db.featureIds.splice(t, 1), this.setCursorToLast(), this.getDoc().deleteElementsById(e), !0)
}
setCursorToLast() {

    var e;
    this._db.cursor = null  ! ==   (e = this._db.featureIds[this._db.featureIds.length - 1])  &&  void 0  ! ==   e ? e : s.ElementId.INVALID, this.markGRepDirty()
}
setCursor(e, t = 0) {

    var n;
    let calculators = e;
    if (t) {

        const profileFamily = this.getFeatureIds(),
        expr = profileFamily.findIndex((t => t.equals(e)));
        s.DebugWarn.assert(expr > -1, "特征树中没有找到feature", "tiansk", "2021-07-19"), calculators = null  ! ==   (n = profileFamily[expr + t])  &&  void 0  ! ==   n ? n : s.ElementId.INVALID
    }
this._db.cursor = calculators, this.markGRepDirty()
}
};
featuredForm = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("8822b47a-2c4a-401a-b1fe-d5abb790c546", dBFeaturedForm)], featuredForm);
class pt extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_WhiteGRep")
    }
getInputPropertyIds() {

    const e = new Map,
    t = this._db.featureIds.map((e => this._db.getDoc().getElementById(e)));
    return t.forEach((t => {

        null  ==  t  ||  t.getDependentProperties().forEach((t => e.set(t.toString(), t)));
        const n = t.db.genPropertyId("visible");
        e.set(n.toString(), n)
    })), [...e.values(), this._db.genPropertyId("tags")]
}
execute() {

    if (!this._db.cursor.isValid()) return this._db.CALC_WhiteGRep = new s.GRep, !0;
    const e = this._db.getDoc().getElementById(this._db.id),
    t = [];
    this._db.CALC_BodiesForToponame = t;
    const n = this._db.featureIds.map((e => this._db.getDoc().getElementById(e)));
    n.some((e => {

        if (!e.visible) return e.id.equals(this._db.cursor);
        this._backUpGeoAndTopo();
        let n = e.getSketchIds().map((e => this._db.getDoc().getElementById(e))).some(((n, calculators, profileFamily) => {

            try {

                if (n.is2DSketch())
                if (e.getParentId().equals(n.getReferenceGNodeKey().eleId)) n.resetSketchPlane(t);
                else if (calculators > 0) {

                    const e = calcSweepProfileSketchPlane(profileFamily[0]);
                    e  &&  n.setSketchPlane(e)
                }
            return solveSketch(n), !1
        } catch (e) {

        return !0
    }
}));
if (n) return e.setInvalidInfo("草图解算失败"), !1;
e.setInvalidInfo(""), n = !1;
try {

    n = !e.execute(t, this._db), $e(e.id, t, this._db)
} catch (t) {

n = !0, e.setInvalidInfo("内部计算异常")
}
if (n) return this._restoreGeoAndTopo(), !1;
delete this._backedUpInfo;
const calculators = t.map((e => e.getFaces())).flat().map((e => Object(s.getGNodeIdFromGeo)(e)));
return calculators.length  ! ==   new Set(calculators).size  &&  confirm("gnodeId重复，点击确定忽略，点击取消debug"), null  ==  e ? void 0 : e.id.equals(this._db.cursor)
})), replaceShellTagWithGNodeId(this._db.id.asInt(), t);
const calculators = new s.GRep;
return t.forEach((t => {

    const n = new Map;
    [...t.getFaces(), ...t.getEdges()].forEach((e => {

        const t = e[s.symbolTopoName];
        n.set(e.tag, Object(s.getGNodeIdFromGeo)(e)), s.DebugWarn.assert(Object(s.isTopoNameValid)(t), "拓扑命名不合法", "tiansk", "2021-07-19")
    }));
let profileFamily = 1,
expr = this._db.color;
e.isReference() ? (profileFamily = .2, expr = 16777215) : e.isDiff() ? profileFamily = .1 : e.isUnion()  &&  (profileFamily = 1, expr = 16777215);
const metaManager = new s.GBody(t, n);
metaManager.faceList.forEach((e => {

    e.setStyle({

        face: {

            color: expr,
            opacity: profileFamily
        }
})
})), metaManager.edgeList.forEach((e => {
})), calculators.addNode(metaManager)
})), this._db.CALC_WhiteGRep = calculators, !0
}
_backUpGeoAndTopo() {

    const e = this._db.CALC_BodiesForToponame,
    t = e.map((e => e.dump())),
    n = e.map((e => [...e.getFaces(), ...e.getEdges()])).flat().map((e => [e.tag, [Object(s.getGNodeIdFromGeo)(e), JSON.stringify(Object(s.getTopoNameFromGeo)(e))]])),
    calculators = [...this._db.topoNameToGNodeIdMap.entries()];
    this._backedUpInfo = {

        backedUpBodies: t,
        backedUpDB: calculators,
        backedUpTopoNameInfo: n
    }
}
_restoreGeoAndTopo() {

    var e, t;
    if (!this._backedUpInfo) return;
    const {

        backedUpBodies: n,
        backedUpDB: calculators,
        backedUpTopoNameInfo: profileFamily
    } = this._backedUpInfo;
delete this._backedUpInfo, this._db.topoNameToGNodeIdMap = new Map(calculators);
const expr = n.map((e => s.math.Loader.load(e))),
metaManager = new Map(profileFamily);
expr.forEach((e => {

    [...e.getEdges(), ...e.getFaces()].forEach((e => {

        const t = metaManager.get(e.tag);
        s.DebugWarn.assert(t, "topoNameInfo信息出错", "tiansk", "2021-08-31"), Object(s.taggedGNodeIdToGeo)(e, t[0]), Object(s.taggedTopoNameToGeo)(e, JSON.parse(t[1]))
    }))
})), null   == =  (e = this._db.CALC_BodiesForToponame)  ||  void 0   == =  e  ||  e.splice(0), null   == =  (t = this._db.CALC_BodiesForToponame)  ||  void 0   == =  t  ||  t.push(...expr)
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(featuredForm, new pt);
class dBNgArrayElement extends dBSketchForm {

    constructor() {

        super(...arguments), this.srcId = s.ElementId.INVALID, this.pathType = "", this.sameDir = !0, this.edgeKey = new s.GNodeKey, this.axisDir = "dBSketchBase", this.length = 5e3, this.step = 1e3, this.count = 0, this.endTruncate = !1, this.version = 0, this.CALC_CutPlaneToLast = null
    }
}
let sketchBase = class extends s.Element {

    isValid() {

        throw new Error("please implement in subclass")
    }
isEditing() {

    return this._db.isEditing
}
setEditing(e) {

    this._db.isEditing = e
}
isShowGRepAfterEditor() {

    return this._db.showGRepAfterEditor
}
setShowGRepAfterEditor(e) {

    this._db.showGRepAfterEditor = e
}
isShowSketchAxis() {

    return this._db.showAxis
}
setShowSketchAxis(e) {

    this._db.showAxis = e
}
getAll(e) {

    const t = [];
    return this._db.objects.forEach((n => {

        const calculators = this.getDoc().getElementById(n);
        calculators  &&  calculators instanceof e  &&  t.push(calculators)
    })), t
}
getAllSketchObjectIds() {

    return this._db.objects
}
getAllSketchObjects() {

    const e = [];
    return this.getDoc().getElementsByIds(this._db.objects).forEach((t => {

        t instanceof sketchObject ? e.push(t) : s.DebugWarn.assert(!1, `sketch中包含${
            t.constructor.name
        } 的id`, "zhouyang", "2021-04-28")
})), e
}
addSketchObject(e) {

    s.DebugWarn.assert(e instanceof sketchObject, "草图对象非法", "zhouyang", "2021-04-28");
    const t = [...this._db.objects, e.id].filter((e => e.isValid()));
    this._db.objects = t, e.setParentId(this.id)
}
deleteSketchObjects(e) {

    const t = new Set(e.map((e => e.asInt()))),
    n = [...this._db.objects].filter((e => !t.has(e.asInt())));
    this._db.objects = n
}
getFeatureId() {

    return this._db.featureId
}
getFeatureElement() {

    return this.getDoc().getElementById(this._db.featureId)
}
is2DSketch() {

    return !1
}
is3DSketch() {

    return !1
}
setFeatureId(e) {

    this._db.featureId = e
}
get3DPath() {

    return this._db.CALC_Polyx
}
regenerateGRep() {

    if (this.clearGRep(), this._db.isEditing) {

        this.getAllSketchObjects().forEach((e => e.regenerateGRep()))
    } else this._db.showGRepAfterEditor  &&  this.getAll(sketchCurve).map((e => e.getCurve3d())).filter((e => e)).forEach((e => this.getGRep().addCurve3d(e).setStyle({

    line: {

        color: 12419005
    }
})))
}
clearGRep() {

    const e = new s.GRep;
    e.canPick = !1, this.setGRep(e);
    return this.getAllSketchObjects().forEach((e => {

        e.getGRep().isEmpty()  ||  e.setGRep(s.GRep.empty)
    })), !0
}
};
sketchBase = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("6bfb693e-2d4e-4025-91a2-8778be7b4716", dBSketchBase)], sketchBase);
let sketchElement = class extends sketchBase {

    init(e, t) {

        return this._db.sketchPlane = e[0].clone(), e[1]  &&  (this._db.gnodeKey = e[1]), (null  ==  t ? void 0 : t.mode)  &&  (this._db.mode = null  ==  t ? void 0 : t.mode), void 0  ! ==   (null  ==  t ? void 0 : t.showGRepAfterEditor)  &&  (this._db.showGRepAfterEditor = null  ==  t ? void 0 : t.showGRepAfterEditor), void 0  ! ==   (null  ==  t ? void 0 : t.showAxis)  &&  (this._db.showAxis = null  ==  t ? void 0 : t.showAxis), void 0  ! ==   (null  ==  t ? void 0 : t.tag)  &&  (this._db.tag = null  ==  t ? void 0 : t.tag), this
    }
is2DSketch() {

    return !0
}
regenerateGRep() {

    if (this.clearGRep(), this._db.isEditing) {

        this.getAllSketchObjects().forEach((e => e.regenerateGRep()))
    } else this._db.showGRepAfterEditor  &&  this.getAll(sketchCurve).map((e => e.getCurve3d())).filter((e => e)).forEach((e => this.getGRep().addCurve3d(e).setStyle({

    line: {

        color: 12419005
    }
})));
if (this._db.showAxis) {

    const e = this.getSketchPlane().getCoord(),
    t = new s.math.Line3d(e.getOrigin(), e.getDx(), [-400, 400]),
    n = new s.math.Line3d(e.getOrigin(), e.getDy(), [-400, 400]);
    this.getGRep().addCurve3d(t).setStyle({

        line: {

            color: 16711680
        }
}), this.getGRep().addCurve3d(n).setStyle({

line: {

    color: 65280
}
})
}
}
console() {

    const e = this.getAll(sketchCurve2d).map((e => e.getCurve()));
    s.math.Log.d(e)
}
isValid() {

    var e, t;
    return this._db.mode   == =  eN_SKETCH_MODE.EN_FREE ? !!this.getAll(sketchCurve2d).find((e => !e.isAux())) : this._db.mode   == =  eN_SKETCH_MODE.EN_SINGLE_CURVE ? 1   == =  this.getAll(sketchCurve2d).filter((e => !e.isAux())).length : this._db.mode   == =  eN_SKETCH_MODE.EN_POLYCURVE ? !!sketchToPolycurve(this) : this._db.mode   == =  eN_SKETCH_MODE.EN_DIRECTED_POLYCURVE ? !!sketchToPolycurve(this, void 0, !0) : this._db.mode   == =  eN_SKETCH_MODE.EN_MULTI_POLYGON ? !!(null   == =  (e = sketchToPolygons(this))  ||  void 0   == =  e ? void 0 : e.length) : 1   == =  (null   == =  (t = sketchToPolygons(this))  ||  void 0   == =  t ? void 0 : t.length)
}
get category() {

    return categorySketch
}
markPolygonDirty() {

    this._db.CALC_Polyx = null, this._db.CALC_PolygonTopoTrack = null
}
getReferenceGNodeKey() {

    return this._db.gnodeKey
}
resetSketchPlane(e) {

    const t = e.map((e => e.getFaces())).flat(100).find((e => Object(s.getGNodeIdFromGeo)(e)   == =  this._db.gnodeKey.id));
    t  &&  (s.DebugWarn.assert(t.getSurface().isPlane(), "", "", ""), this._db.sketchPlane = t.getSurface().clone(), t.getSameDirWithSurface()  ||  this._db.sketchPlane.reverse())
}
setSketchPlane(e, t = !1) {

    var n, calculators;
    (null   == =  (calculators = (n = e).isPlane)  ||  void 0   == =  calculators ? void 0 : calculators.call(n)) ? (this._db.sketchPlane = e.clone(), t  &&  (this._db.gnodeKey = new s.GNodeKey)) : (this._db.gnodeKey = e, this._db.sketchPlane = this._db.sketchPlane.clone())
}
getSketchPlane() {

    return this._db.sketchPlane
}
getPolygons() {

    return this._db.CALC_Polyx  &&  s.DebugWarn.assert(Array.isArray(this._db.CALC_Polyx), "类型错误", "tiansk", "2021-06-18"), [this._db.CALC_Polyx, this._db.CALC_PolygonTopoTrack]
}
getPolyx() {

    return this._db.CALC_Polyx
}
getTag() {

    return this._db.tag
}
getMode() {

    return this._db.mode
}
reportAttributesToIgnoreOnCopy() {

    const e = super.reportAttributesToIgnoreOnCopy();
    return e.add("objects"), e
}
clone() {

    const e = super.clone();
    s.DebugWarn.assert(e, "sketch为空", "zhouyang", "2020-04-23"), e._db.objects = [];
    for (const t of this._db.objects) {

        const n = this.getDoc().getElementById(t);
        s.DebugWarn.assert(n, "sketchPolyCurve为空", "zhouyang", "2020-04-23");
        const calculators = null  ==  n ? void 0 : n.clone();
        s.DebugWarn.assert(calculators, "newSketchPolyCurve为空", "zhouyang", "2020-04-23"), e.addSketchObject(calculators)
    }
return e
}
};
sketchElement = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("afa2f1df-d086-4304-aed2-5faf6ef72565", dBSketch)], sketchElement);
class sketchUtil {

    static getEdittingSketch(e) {

        return e.getAllElementsByCtor(sketchElement).find((e => e.isEditing()))
    }
static getSketch(e, t) {

    const n = e.getElementById(t);
    return s.DebugWarn.assert(n, "没有找到被编辑的草图", "tiansk", "2020-04-13"), n
}
static getSketchCv3ds(e, t = !0) {

    return e.getAll(sketchCurve2d).filter((e => !t  ||  !e.isAux())).map((e => ({

        cv3d: e.getCurve3d(),
        eId: e.id
    })))
}
}
let ngArrayElement = class extends sketchForm {

    arrayInit(e) {

        return this._db.name = "阵列", this._db.srcId = e, this._db.version = 2, this
    }
getVersion() {

    return this._db.version
}
get category() {

    return categoryNgArray
}
sdkExportBreps() {

    if (!(this._db.version > 0)) return {

        shells: this._db.CALC_BodiesForToponame,
        materials: new Map
    }
}
sdkExportElements() {

    if (this._db.version < 1) return;
    const e = this._db.getDoc().getElementById(this._db.srcId),
    t = this.getMatrix();
    return e  &&  (null  ==  t ? void 0 : t.length) ? {

        element: e,
        matrix: t
    } : void 0
}
isToponameValid() {

    return !0
}
getStep() {

    return this._db.step
}
setEdgeKey(e) {

    this._db.edgeKey = e
}
getSrcId() {

    return this._db.srcId
}
getSrc() {

    return this.getDoc().getElementById(this.getSrcId())
}
getMatrix() {

    var e;
    if (this._db.version < 2) {

        const t = this._db.getDoc().getElementById(this._db.sketchId);
        if (!t) return;
        const n = sketchUtil.getSketchCv3ds(t, !0);
        if (!(null  ==  n ? void 0 : n.length)) return;
        const calculators = this._db.getDoc().getElementById(this._db.srcId),
        profileFamily = null   == =  (e = null  ==  calculators ? void 0 : calculators.db.CALC_BodiesForToponame)  ||  void 0   == =  e ? void 0 : e.filter((e => e instanceof s.brep.BrepBody));
        if (!calculators) return;
        const expr = n[0].cv3d,
        metaManager = new s.math.Box3;
        if (profileFamily.forEach((e => metaManager.union(e.getBoundingBox()))), !metaManager.isValid()) return;
        const c = metaManager.getCornerPts().map((e => expr.getParamAt(e)));
        let l = expr.getLength() - (Math.max(...c) - Math.min(...c));
        if (s.math.MathUtil.isNearlySmaller(l, 0)) return;
        l = Math.round(1e6 * l) / 1e6;
        const d = Math.round(1e6 * this._db.step) / 1e6,
        u = Math.floor(l / d) + 1,
        h = expr.getStartTangent(),
        f = l % d / 2,
        g = [];
        for (let e = 0; e < u; e++) {

            const t = h.multiplied(this._db.step * e + f);
            g.push(s.math.Matrix4.makeTranslate(t))
        }
    return g
}
const t = this._getPathDir();
if (!t) return;
const n = this._db.getDoc().getElementById(this._db.srcId);
if (!n) return;
const calculators = this._getEleProjectLen(n, t).length,
profileFamily = [new s.math.Matrix4];
if (this._db.count > 0) {

    if (1   == =  this._db.count) return profileFamily;
    const e = this._db.length - calculators;
    if (s.math.MathUtil.isNearlySmallerOrEqual(e, 0)) return profileFamily;
    const n = e / (this._db.count - 1);
    for (let e = 1; e < this._db.count; e++) {

        const calculators = t.multiplied(n * e);
        profileFamily.push(s.math.Matrix4.makeTranslate(calculators))
    }
return profileFamily
}
let expr = Math.trunc(this._db.length / this._db.step);
const metaManager = this._db.length % this._db.step;
(s.math.MathUtil.isNearlyBiggerOrEqual(metaManager, calculators)  ||  this._db.endTruncate)  &&  expr++;
for (let e = 1; e < expr; e++) {

    const n = t.multiplied(this._db.step * e);
    profileFamily.push(s.math.Matrix4.makeTranslate(n))
}
return profileFamily
}
getGNodesWhenSelected() {

    const e = super.getGNodesWhenSelected();
    if (this._db.version < 2) return e;
    const t = this.getDoc().getElementById(this._db.srcId);
    if (!t) return e;
    const n = this.getArrayLine(t);
    if (!n) return e;
    const calculators = new s.math.Line3d(n.minPoint, n.dir, [0, this._db.length]);
    return e.push(new s.GCurves([calculators])), e
}
getArrayLine(e) {

    const t = this._getPathDir();
    if (!t) return;
    return {

        minPoint: this._getEleProjectLen(e, t).minPoint,
        dir: t.multiplied(this._db.length)
    }
}
_getPathDir() {

    let e;
    if ("draw"   == =  this._db.pathType) {

        const t = this._db.getDoc().getElementById(this._db.sketchId);
        if (!t) return;
        const n = sketchUtil.getSketchCv3ds(t, !0);
        if (!(null  ==  n ? void 0 : n.length)) return;
        e = n[0].cv3d.getStartTangent()
    } else if ("pick"   == =  this._db.pathType) {

    const t = this._db.edgeKey.getGNode(this._db.getDoc());
    if ((null  ==  t ? void 0 : t.getType())   == =  s.GNODE_TYPE.GEdge) e = t.geo.getCurve().getStartTangent();
    else {

        if ((null  ==  t ? void 0 : t.getType())  ! ==   s.GNODE_TYPE.GNodeRef  ||  t.getOriginGNode().getType()  ! ==   s.GNODE_TYPE.GEdge) return;
        {

            const n = t;
            e = n.getOriginGNode().geo.getCurve().getStartTangent(), e.vecTransform(n.getMatrix())
        }
}
} else e = s.math.Vector3.Z(), "dBSketchBase"   == =  this._db.axisDir ? e = s.math.Vector3.dBSketchBase() : "calcLightXXProfile"   == =  this._db.axisDir  &&  (e = s.math.Vector3.calcLightXXProfile());
return e  &&  !this._db.sameDir  &&  e.reverse(), e
}
_getEleProjectLen(e, t) {

    const n = new s.math.Line3d(new s.math.Vector3, t, [-s.math.CONST.MODEL_MAX_LENGTH, s.math.CONST.MODEL_MAX_LENGTH]),
    calculators = e.getGRep().getBoundingBox().getCornerPts();
    let profileFamily = calculators[0],
    expr = n.getParamAt(profileFamily);
    const metaManager = new s.math.Interval(expr, expr);
    let c = s.math.Vector3.iFaceDecorator();
    for (let e = 1; e < calculators.length; e++) profileFamily = calculators[e], expr = n.getParamAt(profileFamily), metaManager.expandByPt(expr), metaManager.min   == =  expr  &&  (c = profileFamily);
    return {

        minPoint: c,
        length: metaManager.getLength()
    }
}
};
ngArrayElement = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("8675f64c-3e02-4900-a90f-1f13ed321fe3", dBNgArrayElement)], ngArrayElement);
class _t extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [s.PropertyIdUtil.genId(this._db.getDoc(), this._db.srcId, Object(s.keyOf)("CALC_GRep")), this._db.genPropertyId("pathType"), this._db.genPropertyId("sameDir"), this._db.genPropertyId("edgeKey"), this._db.genPropertyId("axisDir"), this._db.genPropertyId("length"), this._db.genPropertyId("step"), this._db.genPropertyId("count"), this._db.genPropertyId("endTruncate")];
    return this._db.sketchId.isValid()  &&  e.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx"))), this._db.edgeKey.isValid()  &&  (e.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.edgeKey.eleId, "CALC_GRep")), e.push(this._db.genPropertyId("edgeKey"))), e
}
oldExecute0() {

    var e;
    const t = this._db.getDoc().getElementById(this._db.srcId),
    n = null   == =  (e = null  ==  t ? void 0 : t.db.CALC_BodiesForToponame)  ||  void 0   == =  e ? void 0 : e.filter((e => e instanceof s.brep.BrepBody));
    if (!t  ||  !(null  ==  n ? void 0 : n.length)) return !1;
    const calculators = [],
    profileFamily = this._db.getDoc().getElementById(this._db.id).getMatrix();
    if (!(null  ==  profileFamily ? void 0 : profileFamily.length)) return this._db.CALC_GRep = new s.GRep, !1;
    const expr = new s.GRep;
    for (let e = 0; e < profileFamily.length; e++) n.forEach((t => {

        const n = profileFamily[e],
        metaManager = t.clone().transform(n);
        metaManager.getFaces().forEach((n => Object(s.askForGNodeId)(this._db, {

            fId: this._db.id.asInt(),
            metaManager: e,
            base: Object(s.getGNodeIdFromGeo)(t.getFaceByTag(n.tag))
        }, n))), calculators.push(metaManager), expr.addNode(new s.GBody(metaManager))
}));
return $e(this._db.id, calculators, this._db), replaceShellTagWithGNodeId(this._db.id.asInt(), calculators), this._db.CALC_BodiesForToponame = calculators, this._db.CALC_GRep = expr, s.GBodyUtil.drawBoxGCurves(expr, expr.getBoundingBox(), {

    line: {

        color: 8947848,
        dotted: !0,
        dashSize: 6,
        gapSize: 6
    }
}), !0
}
oldExecute1() {

    const e = this._db.getDoc().getElementById(this._db.id),
    t = this._db.getDoc().getElementById(this._db.srcId);
    if (!t) return !1;
    const n = null  ==  t ? void 0 : t.getGRep();
    if (!n) return !1;
    const calculators = e.getMatrix();
    if (!(null  ==  calculators ? void 0 : calculators.length)) return !1;
    const profileFamily = new s.GRep;
    return calculators.forEach((e => profileFamily.addNode(s.GRepRef.makeGNodeToGRepRef(n, e)))), this._db.CALC_GRep = profileFamily, !0
}
execute() {

    if (this._db.version < 1) return this.oldExecute0();
    if (this._db.version < 2) return this.oldExecute1();
    const e = this._db.getDoc().getElementById(this._db.id),
    t = this._db.getDoc().getElementById(this._db.srcId),
    n = null  ==  t ? void 0 : t.getGRep();
    if (!n) return !1;
    const calculators = e.getMatrix();
    if (!(null  ==  calculators ? void 0 : calculators.length)) return this._db.CALC_GRep = s.GRep.empty, !1;
    const profileFamily = new s.GRep;
    return calculators.forEach(((expr, metaManager) => {

        let c = n;
        if (metaManager   == =  calculators.length - 1  &&  this._db.endTruncate  &&  !this._db.count) {

            let n = e.getArrayLine(t);
            if (n) {

                const e = expr.inversed();
                n = {

                    minPoint: n.minPoint.transformed(e),
                    dir: n.dir.vecTransformed(e)
                }, c = this._truncate(c, n)
        }
}
const l = s.GRepRef.create(c, t.id, {

    matrix: expr,
    key: "" + metaManager
});
profileFamily.addNode(l)
})), this._db.CALC_GRep = profileFamily, !0
}
_truncate(e, t) {

    const n = t.minPoint.added(t.dir),
    calculators = new s.math.Plane(n, t.dir.normalized().reverse()),
    profileFamily = this._truncateGRep(e, calculators);
    return profileFamily.clipped ? profileFamily.grep : e
}
_truncateGRep(e, t) {

    const n = new s.GRep;
    let calculators = !1;
    for (const profileFamily of e.children)
    if (profileFamily.visible)
    if (profileFamily.getType()   == =  s.GNODE_TYPE.GMesh) {

        const e = this._truncateMesh(profileFamily, t);
        n.addNode(e.grep), calculators = calculators  ||  e.clipped
    } else if (profileFamily.getType()   == =  s.GNODE_TYPE.GBody) {

    const e = this._truncateMesh(profileFamily, t);
    n.addNode(e.grep), calculators = calculators  ||  e.clipped
} else if (profileFamily.getType()   == =  s.GNODE_TYPE.GRepRef) {

const e = profileFamily,
expr = e.getMatrix(),
metaManager = !expr  ||  expr.isIdentity() ? t : t.transformed(expr.inversed()),
c = this._truncateGRep(e.getOriginGRep(), metaManager);
n.addNode(new s.GRepRef(c.grep, expr)), calculators = calculators  ||  c.clipped
} else if (profileFamily.getType()   == =  s.GNODE_TYPE.GRep) {

const e = this._truncateGRep(profileFamily, t);
n.addNode(e.grep), calculators = calculators  ||  e.clipped
}
return this._db.CALC_CutPlaneToLast = calculators ? t : null, {

    grep: n,
    clipped: calculators
}
}
_truncateMesh(e, t) {

    let n = !1;
    const calculators = new s.GRep;
    if (e instanceof s.GMesh) {

        const profileFamily = this._typedArrayToNumberArray({

            vertices: e.vertices,
            faces: e.indices,
            normals: e.normals,
            uvs: e.uvs
        }),
    expr = s.math.MathAlg.ClipMesh.clipFaceMesh(profileFamily, t),
    metaManager = expr.aboveMesh.mesh;
    expr.clipped  &&  (n = !0);
    const {

        vertices: c,
        indices: l,
        normals: d,
        uvs: u
    } = this._numberArrayToTypedArray(metaManager), h = new s.GMesh(c, l, d, u);
return h.keepUV = e.keepUV, h.isContent = e.isContent, h.copyFlagsAndStyle(e), h.userData = e.userData, calculators.addNode(h), {

    grep: calculators,
    clipped: n
}
}
const profileFamily = [];
e.faceList.forEach((e => {

    e.visible  &&  profileFamily.push(e.geo.tessellate(!1))
}));
const expr = [];
e.edgeList.forEach((e => {

    e.visible  &&  expr.push(e.geo.getCurve())
}));
const metaManager = [];
expr.forEach((e => {

    const n = this._clipCurve3d(t, e);
    metaManager.push(...n)
})), calculators.setStyle(e.getStyle()), metaManager.forEach((e => {

calculators.addCurve3d(e)
}));
const c = this._mergeMesh(profileFamily);
let l, d = !1;
for (let expr = 0; expr < profileFamily.length; expr++) {

    const metaManager = profileFamily[expr],
    c = s.math.MathAlg.ClipMesh.clipFaceMesh(metaManager, t),
    u = c.aboveMesh.mesh;
    if (c.clipped) {

        if (n = !0, u.faces  &&  0   == =  u.faces.length) continue;
        d = !0
    }
const {

    vertices: h,
    indices: f,
    normals: g,
    uvs: categoryNgMolding
} = this._numberArrayToTypedArray(u), categoryNgLightXX = new s.GMesh(h, f, g, categoryNgMolding);
l = e.faceList[expr], categoryNgLightXX.copyFlagsAndStyle(l), calculators.addNode(categoryNgLightXX)
}
if (d) {

    const e = s.math.MathAlg.ClipMesh.meshPlaneIntersect(c, t),
    n = s.math.MathAlg.DiscreteUtil.tessVector2(e.toPaths()),
    profileFamily = n.vertices.map((e => t.getPtAt(e).toArray3())),
    expr = [];
    for (let e = 0; e < n.faces.length; e  +=  3) expr.push([n.faces[e], n.faces[e + 1], n.faces[e + 2]]);
    const metaManager = n.vertices.map((e => t.getNormAt(new s.math.Vector2(e)).reverse().toArray3())),
    d = n.vertices.map((e => [e.gfaceKeyToCoedgeTags, e.categoryNgLightXX])),
    {

        vertices: u,
        indices: h,
        normals: f,
        uvs: g
    } = this._numberArrayToTypedArray({

    vertices: profileFamily,
    faces: expr,
    normals: metaManager,
    uvs: d
}),
categoryNgMolding = new s.GMesh(u, h, f, g);
categoryNgMolding.copyFlagsAndStyle(l), calculators.addNode(categoryNgMolding), e.loops.forEach((e => {

    e.getAllCurves().forEach((e => {

        const n = e,
        profileFamily = n.getStartPt(),
        expr = n.getEndPt(),
        metaManager = t.getPtAt(profileFamily),
        c = t.getPtAt(expr),
        l = new s.math.Line3d(metaManager, c);
        calculators.addCurve3d(l)
    }))
}))
}
return {

    grep: calculators,
    clipped: n
}
}
_numberArrayToTypedArray(e) {

    const t = [];
    e.vertices.forEach((e => t.push(...e)));
    const n = Float32Array.from(t),
    calculators = [];
    e.faces.forEach((e => calculators.push(...e)));
    const profileFamily = Uint32Array.from(calculators),
    expr = [];
    e.normals.forEach((e => expr.push(...e)));
    const metaManager = Float32Array.from(expr),
    s = [];
    e.uvs.forEach((e => s.push(...e)));
    return {

        vertices: n,
        indices: profileFamily,
        normals: metaManager,
        uvs: Float32Array.from(s)
    }
}
_typedArrayToNumberArray(e) {

    const t = [],
    n = e.vertices;
    for (let e = 0; e < n.length / 3; e++) t.push([n[3 * e], n[3 * e + 1], n[3 * e + 2]]);
    const calculators = [],
    profileFamily = e.faces;
    for (let e = 0; e < profileFamily.length / 3; e++) calculators.push([profileFamily[3 * e], profileFamily[3 * e + 1], profileFamily[3 * e + 2]]);
    const expr = [],
    metaManager = e.normals;
    for (let e = 0; e < metaManager.length / 3; e++) expr.push([metaManager[3 * e], metaManager[3 * e + 1], metaManager[3 * e + 2]]);
    const s = [],
    c = e.uvs;
    for (let e = 0; e < c.length / 2; e++) s.push([c[2 * e], c[2 * e + 1]]);
    return {

        mesh: {

            vertices: t,
            faces: calculators,
            normals: expr,
            uvs: s
        }
}
}
_clipCurve3d(e, t) {

    const n = s.math.MathAlg.CalculateIntersect.curveSurface(t, e).map((e => t.getParamAt(e)));
    n.push(t.getStartParam()), n.push(t.getEndParam()), n.sort(((e, t) => e - t));
    const calculators = [];
    for (let profileFamily = 0; profileFamily < n.length - 1; profileFamily++) {

        const expr = n[profileFamily],
        metaManager = n[profileFamily + 1];
        if (Math.abs(expr - metaManager) > s.math.Tolerance.LENGTH_EPS) {

            const n = t.getPtAt(expr),
            profileFamily = t.getPtAt(metaManager),
            c = s.math.MathAlg.CalculateDistance.pointToSurfaceSigned(n, e),
            l = s.math.MathAlg.CalculateDistance.pointToSurfaceSigned(profileFamily, e);
            if ((c > s.math.Tolerance.LENGTH_EPS  ||  l > s.math.Tolerance.LENGTH_EPS)  &&  c > -1 * s.math.Tolerance.LENGTH_EPS  &&  l > -1 * s.math.Tolerance.LENGTH_EPS) {

                const e = t.clone();
                e.setRange(expr, metaManager), calculators.push(e)
            }
    }
}
return calculators
}
_mergeMesh(e) {

    const t = [],
    n = new Map,
    calculators = [...e],
    profileFamily = (e, t, n) => [e, t, n].map((e => Math.round(1e6 * e))).join("-");
    calculators.forEach((({

        mesh: {

            vertices: e
        }
}) => {

e.forEach((e => {

    t.push(e), n.set(profileFamily(e[0], e[1], e[2]), t.length - 1)
}))
}));
const expr = [];
return calculators.forEach((({

    mesh: {

        vertices: e,
        faces: t
    }
}) => {

t.forEach((([t, calculators, metaManager]) => {

    const s = e[t],
    c = e[calculators],
    l = e[metaManager],
    d = n.get(profileFamily(s[0], s[1], s[2])),
    u = n.get(profileFamily(c[0], c[1], c[2])),
    h = n.get(profileFamily(l[0], l[1], l[2]));
    expr.push([d, u, h])
}))
})), {

mesh: {

    vertices: t,
    faces: expr,
    normals: [],
    uvs: []
}
}
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(ngArrayElement, new _t);
class dBDiyMaterilFaceDecorator extends s.DBElement {

    constructor() {

        super(...arguments), this.materialId = "", this.color = 16777215, this.blendColor = 16777215, this.colorMode = s.ENUM_COLOR_MODE.texture, this.textureRotation = 0, this.paveMethod = s.ENUM_PAVE_METHOD.REPEAT, this.textureOffsetX = 0, this.textureOffsetY = 0, this.textureURI = "", this.tileSizeX = 0, this.tileSizeY = 0, this.scaleX = 1, this.scaleY = 1, this.proportionalScale = !0, this.autoSizeToBox = !0, this.CALC_AlignOffsetX = 0, this.CALC_AlignOffsetY = 0, this.selfOffsetX = 0, this.selfOffsetY = 0, this.version = ""
    }
}
var Et = n("KJDk");
class xt extends s.DBElement {

    constructor() {

        super(...arguments), this.entityId = "", this.facePath = "", this.mixPaveDoc = "", this.continuousFaceParentId = s.ElementId.INVALID, this.continuousFaceTags = [-1], this.CALC_MixPave = null, this.CALC_FgiDataMatrix = null
    }
}
class paveInfoUtil {

    static getBackgroundMaterial() {

        const e = new Et.Material(paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId);
        return e.colorMode = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.colorMode, e.color = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.color, e
    }
static getAllPaveRefDatas(e) {

    const t = new Map;
    return e.getAllElementsByCtor(diyPaveFaceDecorator).forEach((e => {

        const n = e.getMixPave();
        if (n)
        for (const [e, calculators] of this.getPaveRefDatas(n)) t.set(e, calculators)
    })), [...t]
}
static getPaveRefDatas(e) {

    const t = new Map;
    return e.refs().forEach((e => {

        e.includes(Et.PaveMetaPrefix) ? t.set(e, Et.MiscManager.ins.getMeta(e).toJSON()) : t.set(e, "")
    })), t
}
static createPaveDecorator(e, t, n) {

    const calculators = paveInfoUtil.getFacePaveInfo(t),
    profileFamily = new Et.MixPaveApi,
    expr = profileFamily.createMixPave({

        backgroundMaterial: paveInfoUtil.getBackgroundMaterial()
    });
profileFamily.addRegion(expr, calculators, n.clone());
const metaManager = e.create(diyPaveFaceDecorator).init();
return metaManager.setMixPave(expr), metaManager
}
static updateMixPaveBackground(e, t) {

    const n = e.clone();
    return (new Et.MixPaveApi).updateBackground(e, [t]), e.regions.length > 200 ? (console.error("铺贴区域过多"), n) : e
}
static createTmpPaveFaces(e, t) {

    if (t  &&  !t.isIdentity()) {

        const n = s.brep.alg.ShellEdit.copyFaces(e, !0, t).addShells,
        calculators = e => {

            let t;
            for (const calculators of n)
            if (t = calculators.getFaceByTag(e), t) return t;
            return t
        };
    return e.map((e => calculators(e.tag)))
}
return Array.from(e)
}
static facesToPolygon(e, t) {

    let n;
    if (1   == =  e.length) n = e[0].getWires().map((e => {

        const n = e.getCoedge3ds().map((e => t.getCurve2d(e.getCurve())));
        return new s.math.Loop(n)
    }));
else {

    const calculators = new Set(e),
    profileFamily = new Set;
    e.forEach((e => e.getEdges().forEach((e => profileFamily.add(e))))), [...profileFamily].forEach((e => {

        e.getFaces().filter((e => calculators.has(e))).length > 1  &&  profileFamily.delete(e)
    }));
n = s.brep.alg.ShellModelingUtil.detectFacesFromEdges(Array.from(profileFamily), t)[0].map((e => {

    const n = e.bc3ds.map((e => t.getCurve2d(e)));
    return new s.math.Loop(n)
}))
}
const calculators = new s.math.Polygon;
return n.forEach((e => calculators.addLoop(e, !1))), calculators
}
static getFacePaveInfo(e, t) {

    var n;
    const calculators = (null  ! ==   (n = null  ==  t ? void 0 : t[0])  &&  void 0  ! ==   n ? n : e[0]).getSurface(),
    profileFamily = (e, t) => this.facesToPolygon(e, t).toPaths().map((e => (e.length  &&  !e[e.length - 1].equals(e[0])  &&  e.push(e[0]), e.map((e => e.multiplied(.001)))))),
    expr = profileFamily(e, calculators);
    let metaManager;
    if (t) {

        const e = profileFamily(t, calculators);
        metaManager = new s.math.Box2(e[0]).min
    } else metaManager = new s.math.Box2(expr[0]).min;
const c = s.math.Matrix3.makeTranslate({

    gfaceKeyToCoedgeTags: -metaManager.gfaceKeyToCoedgeTags,
    categoryNgLightXX: -metaManager.categoryNgLightXX
});
expr.forEach((e => e.forEach((e => e.transform(c)))));
const l = s.math.Matrix4.makeTranslate({

    gfaceKeyToCoedgeTags: metaManager.gfaceKeyToCoedgeTags,
    categoryNgLightXX: metaManager.categoryNgLightXX,
    z: 0
}),
d = calculators.getCoord().getLocalToWorldMatrix().multiply(s.math.Matrix4.makeScale(new s.math.Vector3, 1e3)).multiply(l),
u = expr.map((e => Et.ServiceManager.getMathService().getLinesFromVectors(e.map((e => e.toXY())))));
return {

    outer: u[0].slice(),
    holes: u.slice(1),
    pt2dTo3dFunc: e => e.transform(d),
    normalFunc: (e, t = !1) => {

        const n = calculators.getNormAt(void 0);
        return t ? n.reverse() : n
    },
paveTo3dMatrix: d
}
}
static calPaveMesh(e, t, n) {

    const calculators = t ? [{

            outer: t.outer,
            holes: t.holes
        }] : void 0,
profileFamily = Et.ServiceManager.getFGIService().toMesh3D(e, calculators, n),
expr = [],
metaManager = [];
return profileFamily.forEach((e => {

    const {

        material: t,
        indices: n,
        vertices: calculators,
        normals: profileFamily,
        uvs: c
    } = e, l = t.uvTransform.toArray(), d = (new s.math.Matrix3).fromArray(l);
let u = new s.math.Matrix3;
if (t.customized3D) {

    const e = t.customized3D.uvTransform.toArray();
    u = u.fromArray(e)
}
const h = "texture"  ! ==   t.colorMode  ||  t.textureUrl ? t.colorMode : "color";
let f = "blend"   == =  t.colorMode ? t.blendColor : t.color  ||  16777215;
"texture"   == =  h  &&  (f = 16777215);
let g = t.textureUrl;
"color"   == =  h  &&  (g = void 0);
const categoryNgMolding = {

    material: {

        seekId: !t.seekId  ||  t.seekId.includes(Et.PaveMetaPrefix) ? "generated" : t.seekId,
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
expr.push(categoryNgMolding);
const categoryNgLightXX = {

    vertexUVs: new Float32Array(c.slice(0)),
    vertexPositions: new Float32Array(calculators.slice(0)),
    faceIndices: n.slice(0),
    vertexNormals: new Float32Array(profileFamily.slice(0))
};
metaManager.push(categoryNgLightXX)
})), {

objects: expr,
meshDefs: metaManager
}
}
static isGusset(e) {

    return !(!e  ||  !this._findGussetModelRegions(e).size)
}
static _findGussetModelRegions(e) {

    const t = new Map;
    return Et.ServiceManager.getMixPaveService().forEachFreeRegion(e, ((e, n) => {

        if (this._isGussetFreeRegion(e)) {

            const calculators = n  &&  t.get(n);
            calculators ? calculators.push(e) : t.set(n, [e])
        }
})), t
}
static _isGussetFreeRegion(e) {

    const t = e.pattern.patternUnits[0],
    n = Et.MiscManager.ins.getMeta(t.materials[0].seekId);
    return n  &&  new Et.MetaDecorator(n).isGussetModelMeta()
}
}
paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL = {

    seekId: "c53afd8f-6b30-4d1b-8454-0138ff5d7147",
    color: 16316923,
    colorMode: "color"
};
let diyPaveFaceDecorator = class extends iFaceDecorator {

    init(e = "") {

        return this._db.facePath = e, this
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
onLoad() {

    ""  ! ==   this._db.mixPaveDoc  &&  (this._db.CALC_MixPave = (new Et.MixPaveApi).loadMixPave(JSON.parse(this._db.mixPaveDoc)))
}
getDependentSeekIds() {

    if (this._db.CALC_MixPave) return [...this._db.CALC_MixPave.refs()]
}
loadDecoratorResource() {

    return function(e, t, n, calculators) {

        function profileFamily(e) {

            return e instanceof n ? e : new n((function(t) {

                t(e)
            }))
    }
return new(n  ||  (n = Promise))((function(n, expr) {

    function metaManager(e) {

        try {

            c(calculators.next(e))
        } catch (e) {

        expr(e)
    }
}

function s(e) {

    try {

        c(calculators.throw(e))
    } catch (e) {

    expr(e)
}
}

function c(e) {

    e.done ? n(e.value) : profileFamily(e.value).then(metaManager, s)
}
c((calculators = calculators.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {
}))
}
getSdkExportInfo() {

    var e;
    return null   == =  (e = this._db.CALC_MixPave)  ||  void 0   == =  e ? void 0 : e.dump()
}
decorate(e, t) {

    var n;
    if (!this._db.CALC_MixPave  ||  !this._db.CALC_MixPave.regions.length) {

        return t  ||  new s.GFace(e[0])
    }
const calculators = (e, t) => {

    if (!t  ||  t.isIdentity()) return new Float32Array(e);
    const n = new Float32Array(e.length);
    for (let calculators = 0; calculators < e.length; calculators  +=  2) {

        const profileFamily = new s.math.Vector2(e[calculators], e[calculators + 1]).transform(t);
        n[calculators] = profileFamily.gfaceKeyToCoedgeTags, n[calculators + 1] = profileFamily.categoryNgLightXX
    }
return n
};
let profileFamily, expr = e;
if (this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length  &&  (profileFamily = this.getDoc().getElementById(this._db.continuousFaceParentId).getBrepShells().map((e => e.getFaces())).flat().filter((e => this._db.continuousFaceTags.includes(Object(s.getGNodeIdFromGeo)(e))))), this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity()) {

    const t = paveInfoUtil.createTmpPaveFaces(profileFamily  ||  e, this._db.CALC_FgiDataMatrix.inversed());
    profileFamily = profileFamily ? t : void 0, expr = expr.map((e => t.find((t => e.tag   == =  t.tag))))
}
const metaManager = paveInfoUtil.getFacePaveInfo(expr, profileFamily);
this.facePaveInfoCache = metaManager;
const c = {

    outer: null  ==  metaManager ? void 0 : metaManager.outer,
    holes: null  ==  metaManager ? void 0 : metaManager.holes,
    left: 0,
    bottom: 0
};
let l;
try {

    const e = {

        mergePaths: [],
        withGussetModel: !0
    };
l = paveInfoUtil.calPaveMesh(this._db.CALC_MixPave, c, e)
} catch (n) {

return t  ||  new s.GFace(e[0])
}
const d = new s.GRep;
for (let e = 0; e < l.meshDefs.length; e++) {

    const t = l.objects[e].material,
    n = l.meshDefs[e],
    profileFamily = calculators(Object.values(n.vertexUVs), t.diffuseMapUvTransform),
    expr = Object.values(n.vertexPositions),
    c = new Float32Array(expr.length),
    u = new Float32Array(expr.length);
    for (let e = 0; e < expr.length; e  +=  3) {

        let t = new s.math.Vector3(expr[e], expr[e + 1], expr[e + 2]);
        const n = metaManager.normalFunc(t);
        t = null  ==  metaManager ? void 0 : metaManager.pt2dTo3dFunc(t), c[e] = t.gfaceKeyToCoedgeTags, c[e + 1] = t.categoryNgLightXX, c[e + 2] = t.z, u[e] = n.gfaceKeyToCoedgeTags, u[e + 1] = n.categoryNgLightXX, u[e + 2] = n.z
    }
const h = {

    verts: c,
    indices: new Uint32Array(Object.values(n.faceIndices)),
    normals: u,
    uvs: profileFamily
},
f = new s.GMesh(h.verts, h.indices, h.normals, h.uvs);
f.keepUV = !0, f.setStyle({

    face: {

        color: t.color,
        colorMode: t.colorMode,
        texture: t.texture,
        rotation: t.textureRotation,
        normalMap: t.normalTexture,
        opacity: t.isTransparent ? .99 : 1
    }
}), f.userData = {

seekId: t.seekId
}, this._db.CALC_FgiDataMatrix  &&  !this._db.CALC_FgiDataMatrix.isIdentity() ? d.addNode(s.GRepRef.makeGNodeToGRepRef(f, this._db.CALC_FgiDataMatrix)) : d.addNode(f)
}
const u = new s.GFace(e[0]);
return null   == =  (n = null  ==  t ? void 0 : t.setInternalGRep)  ||  void 0   == =  n  ||  n.call(t, d), u
}
getPavePt2d(e, t) {

    let n = e;
    this._db.continuousFaceParentId.isValid()  &&  this._db.continuousFaceTags.length  &&  (n = this.getDoc().getElementById(this._db.continuousFaceParentId).getBrepShells().map((e => e.getFaces())).flat().filter((e => this._db.continuousFaceTags.includes(Object(s.getGNodeIdFromGeo)(e)))));
    const calculators = paveInfoUtil.getFacePaveInfo(e, n).paveTo3dMatrix.inversed();
    if (calculators) return t.transformed(calculators).toXY()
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

    throw new Error("error")
}
if (this._db.CALC_MixPave) {

    const t = this._db.CALC_MixPave.clone();
    e.setMixPave(t)
}
return this._db.CALC_FgiDataMatrix  &&  (e._db.CALC_FgiDataMatrix = this._db.CALC_FgiDataMatrix.clone()), e
}
};
diyPaveFaceDecorator = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("8b496cd4-ff02-4dcd-8a76-7674f7e9a591", xt)], diyPaveFaceDecorator);
var Pt = function(e, t, n, calculators) {

    function profileFamily(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, expr) {

    function metaManager(e) {

        try {

            c(calculators.next(e))
        } catch (e) {

        expr(e)
    }
}

function s(e) {

    try {

        c(calculators.throw(e))
    } catch (e) {

    expr(e)
}
}

function c(e) {

    e.done ? n(e.value) : profileFamily(e.value).then(metaManager, s)
}
c((calculators = calculators.apply(e, t  ||  [])).next())
}))
};
const wt = {

    seekId: "16807240-b36e-4777-aca4-03ea45f7bf9c",
    categoryId: "c2e7b355-8e23-4344-8798-699fda0755ec",
    color: 6842470,
    textureURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png",
    textureURIDefault: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png",
    tileSize_x: .01,
    tileSize_y: 1,
    iconSmallURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/16807240-b36e-4777-aca4-03ea45f7bf9c/resized/iso_w160_h160.jpg",
    iconLargeURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/16807240-b36e-4777-aca4-03ea45f7bf9c/wallfloor.png?type=icon",
    normalTexture: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/16807240-b36e-4777-aca4-03ea45f7bf9c/material-normal.png",
    normalTileSize_x: .01,
    normalTileSize_y: .01,
    colorMode: "texture"
},
Rt = {

    seekId: "8b14b534-b1c2-47e3-aa67-d3980aefea87",
    categoryId: "c2e7b355-8e23-4344-8798-699fda0755ec",
    color: 16777215,
    textureURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor_mini.png",
    textureURIDefault: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor_mini.png",
    tileSize_x: .01,
    tileSize_y: .01,
    iconSmallURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/8b14b534-b1c2-47e3-aa67-d3980aefea87/resized/iso_w160_h160.jpg",
    iconLargeURI: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/8b14b534-b1c2-47e3-aa67-d3980aefea87/wallfloor.png?type=icon",
    normalTexture: "https://jr-prod-pim-products.oss-calculateVariables-beijing.aliyuncs.com/metaManager/8b14b534-b1c2-47e3-aa67-d3980aefea87/material-normal.png",
    normalTileSize_x: .01,
    normalTileSize_y: .01,
    colorMode: "texture"
},
Mt = {

    materials: ["f5b7e5b0-5c95-41e1-9fc4-cedd1d4913c4", "fd93d5e2-aff7-4d34-bc5c-cc9c053220f3", "dac41c22-935a-4c25-aa14-ea9cab5a82d7", "cadce066-5322-48e4-ad47-bf3c7aebc94d", "e771c39e-b44c-44e0-981a-afa6f06ea63e", "ae1959cd-892b-46e1-86d9-ffa0c8f23b76", "f9f8263a-ae90-4485-a39f-60139885ed02", "f70fe861-40b9-40c9-8637-d9a9c190ca9a"],
    singleBrickDefaultMaterial: "0b63c84f-4c8c-4c8f-8ce0-d3bb2f3152fd",
    fallback: "fe64b78a-6f9d-4c7c-b4a7-2d0a47eedb70"
},
Lt = [{

        id: "single",
        name: "dan-zhuan",
        templates: []
    }, {

    id: "double",
    name: "shuang-zhuan",
    templates: []
}, {

id: "multi",
name: "duo-zhuan",
templates: []
}];
var Dt;
! function(e) {

    e.Normal = "Normal", e.Blend = "Blend", e.WallPaint = "WallPaint"
}(Dt  ||  (Dt = {
}));
class paveUtil {

    static getDefaultTemplateMetaByMaterial(e, t) {

        let n;
        return e ? (e.contentType.isTypeOf(metaManager.ContentTypeEnum.ext_MaterialWithSeam)  ||  t.isGussetMeta() ? n = Et.PatternTypeSeekId.AlignRect : e  &&  t.isOriginTemplateMeta() ? n = e.seekId : ((null  ==  e ? void 0 : e.patternType)  ||  t.needConvertPavePattern())  &&  (n = Et.PatternTypeSeekId.HShaped), n) : n
    }
static getSeamMaterialArgs(e) {

    const t = e.contentType.isTypeOf([metaManager.ContentTypeEnum.SeamFiller]) ? "color" : "texture";
    return {

        seekId: e.seekId,
        colorMode: t,
        scaleX: .01 / e.tileSize_x,
        scaleY: 1 / e.tileSize_y
    }
}
static getDefaultSeamMaterialArgs(e) {

    const t = e ? wt : Rt,
    n = Et.MiscManager.ins.getMeta(t.seekId);
    return n ? this.getSeamMaterialArgs(n) : {

        seekId: t.seekId,
        colorMode: t.colorMode,
        color: t.color,
        textureUrl: t.textureURI,
        scaleX: .01 / (t.tileSize_x  ||  1),
        scaleY: 1 / (t.tileSize_y  ||  1)
    }
}
static createCustomizedPattern(e, t, n) {

    const calculators = new Et.PatternApi,
    profileFamily = calculators.createPavePattern(e, t),
    expr = "single05"   == =  profileFamily.template.localId,
    metaManager = profileFamily.template.isSingleBrick();
    let s = profileFamily.seam.width;
    if (t) {

        const e = Et.MiscManager.ins.getMeta(t);
        e  &&  (new Et.MetaDecorator(e).isGussetMeta()  &&  (s = 0), expr  ||  (e.tileSize_x  &&  calculators.setBrickWidth(profileFamily, e.tileSize_x), e.tileSize_y  &&  calculators.setBrickHeight(profileFamily, e.tileSize_y)))
    }
const c = new Map;
if (!expr) {

    const e = new Map,
    {

        resources: n
    } = profileFamily.template.metadata.userFreeData;
for (let calculators = 0, profileFamily = n.length; calculators < profileFamily; ++calculators) {

    const profileFamily = t  ||  (metaManager ? Mt.singleBrickDefaultMaterial : Mt.materials[calculators]);
    e.set(n[calculators], profileFamily)
}
profileFamily.patternUnits.forEach((t => {

    const n = e.get(t.templateBrick.materialId);
    n  &&  t.templateBrick.materialId  ! ==   n  &&  c.set(t.unitId, {

        unitMaterials: [{

                seekId: n
            }]
})
}))
}
const l = this.getDefaultSeamMaterialArgs(metaManager);
profileFamily.templateSeekId   == =  Et.PatternTypeSeekId.RotMixPaint  &&  (l.colorMode = "color", l.blendColor = 16777215);
const d = {

    unitArgs: c,
    seam: {

        width: s,
        material: l
    },
pavingOption: n
};
return calculators.setPavePatternArgs(profileFamily, d), profileFamily
}
static getPatternAsync(e, t, n) {

    var calculators;
    return Pt(this, void 0, void 0, (function*() {

        if (!t.needConvertPavePattern()) {

            const t = (new Et.PatternApi).createDefaultPattern(e.seekId);
            return Promise.resolve(t)
        }
    const profileFamily = paveUtil.getDefaultTemplateMetaByMaterial(e, t);
    yield this._getTemplatePatternMetaPromise(profileFamily);
    const expr = t.isOriginTemplateMeta() ? void 0 : {

        overwriteMaterialMeta: e
    },
metaManager = paveUtil.createCustomizedPattern(profileFamily, null   == =  (calculators = null  ==  expr ? void 0 : expr.overwriteMaterialMeta)  ||  void 0   == =  calculators ? void 0 : calculators.seekId, n);
return Promise.resolve(metaManager)
}))
}
static createMixPave(e, t) {

    return Pt(this, void 0, void 0, (function*() {

        t  ||  (t = paveInfoUtil.DEFAULT_CUSTOMIZEDMODEL_MATERIAL.seekId);
        const n = yield metaManager.Manager.instance().getProductBySeekId(t), calculators = new Et.MetaDecorator(n), profileFamily = yield this.getPatternAsync(n, calculators), expr = new Et.MixPaveApi, s = expr.createMixPave({

            backgroundMaterial: paveInfoUtil.getBackgroundMaterial()
        });
    return expr.addRegion(s, e, profileFamily), s
}))
}
static createPaveDecorator(e, t, n, calculators) {

    return Pt(this, void 0, void 0, (function*() {

        const profileFamily = paveInfoUtil.createTmpPaveFaces(t, null  ==  n ? void 0 : n.inversed()),
        expr = paveInfoUtil.getFacePaveInfo(profileFamily),
        metaManager = yield paveUtil.createMixPave(expr, calculators), s = e.create(diyPaveFaceDecorator).init();
        return s.setMixPave(metaManager), n  &&  s.transform(n), s
    }))
}
static getEditorMaterial(e) {

    function t(e) {

        return e + (e.indexOf("?") > 0 ? "&type=icon" : "?type=icon")
    }
const n = function(e) {

    if (e instanceof Et.DefaultPattern) {

        const t = e.material,
        n = new Et.MetaDecorator(Et.MiscManager.ins.getMeta(t.seekId));
        if (n.isWallPaint()) return Dt.WallPaint;
        if (n.supportBlend()) return Dt.Blend
    }
return Dt.Normal
}(e),
calculators = e.patternUnits[0].materials[0],
profileFamily = Et.MiscManager.ins.getMeta(calculators.seekId);
let expr, metaManager, s, c;
if (profileFamily  &&  new Et.MetaDecorator(profileFamily).isWallPaint()  &&  (c = profileFamily.displayName), e instanceof Et.PavePattern  &&  !new Et.PatternTypeDecorator(e).isGusset()) {

    expr = "pu-fa";
    const n = e.template.metadata;
    metaManager = t(n.thumbnail), s = n.seekId
} else expr = "cai-zhi", metaManager = function(e) {

if (!e) return;
const n = Et.MiscManager.ins.getMeta(e.seekId);
return (null  ==  n ? void 0 : n.thumbnail)  &&  n.textureUrl   == =  e.textureUrl ? t(n.thumbnail) : e.textureUrl  &&  e.textureUrl.includes("data:image") ? e.textureUrl : void 0
}(calculators), s = calculators.seekId;
return {

    type: n,
    color: calculators.color,
    colorMode: calculators.colorMode,
    blendColor: calculators.blendColor,
    src: metaManager,
    tooltip: expr,
    detailSeekId: s,
    displayName: c
}
}
static _getPatternMaterialMetaPromise(e) {

    return Pt(this, void 0, void 0, (function*() {

        const t = e.userFreeData,
        {

            resources: n
        } = t,
    calculators = "single05"   == =  t.localId,
    profileFamily = -1  ! ==   t.localId.indexOf(Lt[0].id),
    expr = [];
    for (let e = 0, t = n.length; e < t; ++e) {

        const t = calculators ? n[e] : profileFamily ? Mt.singleBrickDefaultMaterial : Mt.materials[e];
        Et.MiscManager.ins.getMeta(t)  ||  expr.push(t)
    }
const s = profileFamily ? wt : Rt;
return Et.MiscManager.ins.getMeta(s.seekId)  ||  expr.push(s.seekId), expr.length ? metaManager.Manager.instance().getProductsBySeekIds(expr, !0).then((t => Promise.resolve(e))) : Promise.resolve(e)
}))
}
static _getTemplatePatternMetaPromise(e) {

    return Pt(this, void 0, void 0, (function*() {

        const t = yield metaManager.Manager.instance().getProductBySeekId(e);
        return this._getPatternMaterialMetaPromise(t)
    }))
}
static isPureColorMaterial(e) {

    return !!e.attributes.find((e => {

        var t, n;
        return "ContentType"   == =  e.name  &&  (null   == =  (n = null   == =  (t = e.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  n ? void 0 : n.includes("/paint"))
    }))
}
static isWallWrapMaterial(e) {

    return !!e.attributes.find((e => {

        var t, n;
        return "ContentType"   == =  e.name  &&  (null   == =  (n = null   == =  (t = e.values[0])  ||  void 0   == =  t ? void 0 : t.value)  ||  void 0   == =  n ? void 0 : n.includes("material/wallwrap"))
    }))
}
static getPureColorMaterial(e) {

    var t;
    const n = null   == =  (t = e.attributes.find((e => "AssetType"   == =  e.name)))  ||  void 0   == =  t ? void 0 : t.free[0];
    if (!n) return;
    const calculators = Number.parseInt(n, 10);
    return Number.isNaN(calculators) ? void 0 : calculators
}
static getMaterialTransparent(e) {

    var t;
    const n = null   == =  (t = e.attributes.find((e => "attr-is-transparent"   == =  e.id)))  ||  void 0   == =  t ? void 0 : t.values[0];
    return !!n  &&  "true"   == =  n.value
}
}
let diyMaterilFaceDecorator = class extends iFaceDecorator {

    init(e, t = 16777215, n = 0, calculators = s.ENUM_PAVE_METHOD.REPEAT, profileFamily = s.ENUM_COLOR_MODE.texture, expr = 0, metaManager = 0) {

        return e  &&  (this._db.materialId = e), this._db.color = t, this._db.textureRotation = n, this._db.paveMethod = calculators, this._db.colorMode = profileFamily, this._db.textureOffsetX = expr, this._db.textureOffsetY = metaManager, this.markGRepDirty(), this._db.version = "1", this
    }
initTexture(e) {

    const t = Object.assign({
    }, e);
"blend"   == =  t.colorMode  &&  (t.blendColor = t.color, delete t.color), t.id  &&  delete t.id, t.seekId  &&  (t.materialId = t.seekId), t.tileSize_x  &&  t.tileSize_y  &&  (t.tileSizeX = t.tileSize_x, t.tileSizeY = t.tileSize_y);
for (const e of Object.keys(t)) void 0  ! ==   t[e]  &&  null  ! ==   t[e]  ||  delete t[e];
this._db.load(t), this.markGRepDirty()
}
getMaterialId() {

    return this._db.materialId
}
getDistColor() {

    return this._useBlendColor() ? this._db.blendColor : this._db.color
}
getSdkExportInfo() {

    var e, t, n, calculators, profileFamily, expr;
    const metaManager = this.getFaceStyle();
    return {

        version: this._db.version,
        seekId: this._db.materialId,
        color: metaManager.color,
        colorMode: metaManager.colorMode,
        textureURI: metaManager.texture,
        rotation: metaManager.rotation,
        tileSize_x: null  ! ==   (e = metaManager.tileSizeX)  &&  void 0  ! ==   e ? e : 0,
        tileSize_y: null  ! ==   (t = metaManager.tileSizeY)  &&  void 0  ! ==   t ? t : 0,
        paveMethod: null  ==  metaManager ? void 0 : metaManager.paveMethod,
        offsetX: null  ! ==   (n = metaManager.offsetX)  &&  void 0  ! ==   n ? n : 0,
        offsetY: null  ! ==   (calculators = metaManager.offsetY)  &&  void 0  ! ==   calculators ? calculators : 0,
        scaleX: null  ! ==   (profileFamily = metaManager.scaleX)  &&  void 0  ! ==   profileFamily ? profileFamily : 1,
        scaleY: null  ! ==   (expr = metaManager.scaleY)  &&  void 0  ! ==   expr ? expr : 1,
        opacity: metaManager.opacity,
        normalTexture: metaManager.normalMap,
        isTransparent: !!(metaManager.opacity  &&  metaManager.opacity < 1)
    }
}
getFaceStyle() {

    if (this._db.materialId) {

        const e = metaManager.MetaManager.instance().getBuildingProductMeta(this._db.materialId);
        if (!e) return {
        };
    const {

        textureUrl: t
    } = e, n = paveUtil.getPureColorMaterial(e);
if (void 0  ! ==   n  &&  paveUtil.isPureColorMaterial(e)) return {

    color: this._db.colorMode   == =  s.ENUM_COLOR_MODE.blend ? this._db.blendColor : n  ||  this._db.color,
    colorMode: "color"
};
const calculators = this._getTileSize(e),
profileFamily = paveUtil.getMaterialTransparent(e);
return {

    color: this.getDistColor(),
    colorMode: this._db.colorMode,
    texture: t,
    rotation: this._db.textureRotation,
    tileSizeX: calculators.gfaceKeyToCoedgeTags,
    tileSizeY: calculators.categoryNgLightXX,
    paveMethod: paveUtil.isWallWrapMaterial(e) ? s.ENUM_PAVE_METHOD.STRETCH : s.ENUM_PAVE_METHOD.REPEAT,
    offsetX: this._db.textureOffsetX,
    offsetY: this._db.textureOffsetY,
    scaleX: this._db.scaleX,
    scaleY: this._db.scaleY,
    opacity: profileFamily ? .99 : 1,
    version: this._db.version,
    doubleSide: !profileFamily
}
}
return this._db.textureURI ? {

    color: this.getDistColor(),
    texture: this._db.textureURI,
    tileSizeX: this._db.tileSizeX,
    tileSizeY: this._db.tileSizeY,
    colorMode: this._db.colorMode,
    version: this._db.version
} : {

color: this.getDistColor(),
colorMode: this._db.colorMode
}
}
loadDecoratorResource() {

    return function(e, t, n, calculators) {

        function profileFamily(e) {

            return e instanceof n ? e : new n((function(t) {

                t(e)
            }))
    }
return new(n  ||  (n = Promise))((function(n, expr) {

    function metaManager(e) {

        try {

            c(calculators.next(e))
        } catch (e) {

        expr(e)
    }
}

function s(e) {

    try {

        c(calculators.throw(e))
    } catch (e) {

    expr(e)
}
}

function c(e) {

    e.done ? n(e.value) : profileFamily(e.value).then(metaManager, s)
}
c((calculators = calculators.apply(e, t  ||  [])).next())
}))
}(this, void 0, void 0, (function*() {

this._db.materialId  &&  (yield metaManager.MetaManager.instance().buildProductMetaById(this._db.materialId))
}))
}
decorate(e, t) {

    const n = t  ||  new s.GFace(e[0]);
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

        const e = metaManager.MetaManager.instance().getBuildingProductMeta(this._db.materialId),
        t = e  &&  this._getTileSize(e);
        if (t) return new s.math.Vector2(t.gfaceKeyToCoedgeTags, t.categoryNgLightXX)
    }
return new s.math.Vector2(this._db.tileSizeX, this._db.tileSizeY)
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
    const e = metaManager.MetaManager.instance().getBuildingProductMeta(this._db.materialId);
    return e  &&  e.paveMethod  ||  this._db.paveMethod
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
    this._db.materialId  &&  (e = metaManager.MetaManager.instance().getBuildingProductMeta(this._db.materialId));
    const t = this._getTileSize(e);
    return {

        name: (null  ==  e ? void 0 : e.name)  ||  this._db.name,
        iconUrl: (null  ==  e ? void 0 : e.imageResized)  ||  this._db.textureURI,
        useColor: this._useBlendColor(),
        blendColor: this._db.blendColor,
        color: this._db.color,
        rotation: this._db.textureRotation,
        selfOffsetX: this._db.selfOffsetX,
        selfOffsetY: this._db.selfOffsetY,
        scaleX: this._db.scaleX,
        scaleY: this._db.scaleY,
        tileSizeX: (null  ==  t ? void 0 : t.gfaceKeyToCoedgeTags)  ||  this._db.tileSizeX,
        tileSizeY: (null  ==  t ? void 0 : t.categoryNgLightXX)  ||  this._db.tileSizeY,
        categoryId: (null  ==  e ? void 0 : e.categoryId)  ||  "",
        seekId: this._db.materialId,
        textureURI: (null  ==  e ? void 0 : e.textureUrl)  ||  this._db.textureURI
    }
}
shouldShowInViewStatic() {

    return !1
}
getDependentSeekIds() {

    return this._db.materialId ? [this._db.materialId] : void 0
}
getBlendColor() {

    if (this._useBlendColor()) return this._db.blendColor
}
_useBlendColor() {

    return this._db.colorMode   == =  s.ENUM_COLOR_MODE.blend
}
_getTileSize(e) {

    const {

        tileSize_x: t,
        tileSize_y: n
    } = e;
if (!t  ||  !n) return;
const calculators = e => s.Unit.ConvertToMilliMeter("categoryExtrudeByGFace", e);
return {

    gfaceKeyToCoedgeTags: calculators(t),
    categoryNgLightXX: calculators(n)
}
}
};
diyMaterilFaceDecorator = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("c62f66eb-c442-427e-8651-5435bcc046db", dBDiyMaterilFaceDecorator)], diyMaterilFaceDecorator);
class Bt extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [];
    return this._db.materialId  &&  e.push(this._db.genPropertyId("materialId")), this._db.textureRotation  &&  e.push(this._db.genPropertyId("textureRotation")), this._db.textureOffsetX  &&  e.push(this._db.genPropertyId("textureOffsetX")), this._db.textureOffsetY  &&  e.push(this._db.genPropertyId("textureOffsetY")), this._db.scaleX  &&  e.push(this._db.genPropertyId("scaleX")), this._db.scaleY  &&  e.push(this._db.genPropertyId("scaleY")), e
}
execute() {

    return !0
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(diyMaterilFaceDecorator, new Bt);
class Ft extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            point: {

                color: 6667660,
                size: 6
            },
        line: {

            color: 6667660
        }
}
}
}
const kt = new Ft;
var enConstraint3DType;
! function(e) {

    e.INVALID = "invalid", e.FACE_FACE_DISTANCE = "ffd", e.FACE_FACE_COI = "coi", e.FACE_FACE_PARAL = "//"
}(enConstraint3DType  ||  (enConstraint3DType = {
}));
class dBConstraint3D extends s.DBElement {

    constructor() {

        super(...arguments), this.constraintType = enConstraint3DType.INVALID, this.position = new s.math.Vector2, this.gnodeKeys = [new s.GNodeKey], this.sign = 1, this.alignment = 1, this.value = 0, this.face2Point = s.math.Vector3.iFaceDecorator(), this.face1Point = s.math.Vector3.iFaceDecorator()
    }
}

function addConstr3dArrow(e) {

    const t = s.math.Plane.makePlaneByTreePoints(e.start, e.end, e.pt3);
    if (!t) return;
    const n = t.getUVAt(e.start),
    calculators = t.getUVAt(e.end);
    constraintUtil.addArrowToGrep({

        start: n,
        end: calculators,
        grep: e.grep,
        plane: t,
        type: e.type,
        offset: 0,
        text: e.text
    })
}
let constraint3D = class extends s.Element {

    get category() {

        return kt
    }
init(e, t, n, calculators) {

    if (this._db.constraintType = e, this._db.gnodeKeys = [t, n], void 0  ! ==   (null  ==  calculators ? void 0 : calculators.value)  &&  (this._db.value = calculators.value), void 0  ! ==   (null  ==  calculators ? void 0 : calculators.sign)  &&  (this._db.sign = calculators.sign), void 0  ! ==   (null  ==  calculators ? void 0 : calculators.alignment)  &&  (this._db.alignment = calculators.alignment), null  ==  calculators ? void 0 : calculators.position) {

        this._db.position = new s.math.Vector2(calculators.position);
        const e = this._db.gnodeKeys[1].getSurface(this.getDoc()),
        t = null  ==  e ? void 0 : e.surface.getPtAt(this._db.position);
        (null  ==  e ? void 0 : e.categoryExtrudeByGFace)  &&  t  &&  (t.transform(e.categoryExtrudeByGFace), this._db.face2Point = t);
        const n = this._db.gnodeKeys[0].getFinalPlane(this.getDoc());
        if (n  &&  t) {

            const e = n.getUVAt(t);
            this._db.face1Point = n.getPtAt(e)
        }
}
return this.regenerateGRep(), this.markGeometryDirty(), this
}
onLoad() {

    this.regenerateGRep()
}
markGeometryDirty() {

    var e;
    const t = this._db.gnodeKeys[1].getElement(this.getDoc());
    null   == =  (e = null  ==  t ? void 0 : t.markGRepDirty)  ||  void 0   == =  e  ||  e.call(t)
}
getSign() {

    return this._db.sign
}
getAlignment() {

    return this._db.alignment
}
getSign2() {

    return this._db.sign
}
getValue() {

    return this._db.value
}
isVisibleAsInstance() {

    return !1
}
getGNodeKeys() {

    return this._db.gnodeKeys
}
getConstraintType() {

    return this._db.constraintType
}
isValid() {

    if (!this._db.gnodeKeys[0].getGNode(this.getDoc())) return !1;
    const e = this._db.gnodeKeys[1].getElement(this.getDoc()).getOriginalGRep();
    if (!e) return !1;
    const t = Object(s.getLowLevelGnodeId)(this._db.gnodeKeys[1].id);
    return void 0  ! ==   t  &&  void 0  ! ==   e.getGNodeById(t, !0)
}
translate(e) {

    if (this.getConstraintType()  ! ==   enConstraint3DType.FACE_FACE_DISTANCE) return !1;
    const t = this._db.gnodeKeys[1].getElement(this.getDoc()),
    n = this._db.gnodeKeys[1].getGNode(this.getDoc());
    if (!(n  &&  t instanceof s.TransformableElement)) return !1;
    let calculators = e.clone();
    n instanceof s.GFace  &&  (calculators = calculators.vecTransform(t.getTransformMatrix().clone().inverse())), n instanceof s.GEmptyNodeRef  &&  (calculators = calculators.vecTransform(t.getTransformMatrix().clone().inverse()).vecTransform(n.getMatrix().clone().inverse()));
    const profileFamily = function(e) {

        return e instanceof s.GEmptyNodeRef ? e.getOriginGNode().geo.getSurface().clone() : e instanceof s.GFace ? e.geo.getSurface().clone() : void 0
    }(n);
return calculators = profileFamily.getCoord().getLocalVectorAt(calculators), this._db.position = this._db.position.added(calculators), this.regenerateGRep(), !0
}
regenerateGRep() {

    var e;
    const t = this._db.position,
    n = new s.GRep,
    calculators = function(e, t) {

        const n = e.clone(),
        calculators = Object(s.getLowLevelGnodeId)(n.id);
        if (void 0   == =  calculators) throw new Error("bad gnode id");
        const profileFamily = e.getElement(t);
        let expr;
        if (profileFamily instanceof s.TransformableElement  &&  (expr = profileFamily.getOriginalGRep().getGNodeById(calculators, !0)), expr instanceof s.GEmptyNodeRef  &&  (expr = expr.getOriginGNode()), expr) return {

            gface: expr.geo.getSurface().clone(),
            dir: expr.geo.getSameDirWithSurface(),
            transEle: profileFamily
        }
}(this._db.gnodeKeys[1], this.getDoc());
if (!calculators) return;
const profileFamily = calculators.transEle,
metaManager = calculators.gface,
c = calculators.dir;
if (!metaManager  ||  !profileFamily) return;
const l = null  ==  metaManager ? void 0 : metaManager.getPtAt(t);
l.transform(profileFamily.getTransformMatrix());
let d = "" + this._db.constraintType;
switch (d) {

    case enConstraint3DType.FACE_FACE_COI:
    {

        n.addPoint3d(l),
        d = "⇥";
        const e = new s.GText3d(d, l);
        e.setStyle({

            text: {

                color: this.isValid() ? 0 : 16711680
            }
    }),
n.addNode(e);
break
}
case enConstraint3DType.FACE_FACE_PARAL:
{

    const e = metaManager.getNormAt({

        gfaceKeyToCoedgeTags: 0,
        categoryNgLightXX: 0
    }).multiply(-1 * this._db.alignment).vecTransform(profileFamily.getTransformMatrix()).multiply(this._db.sign * (this.getValue() / 4) * (c ? 1 : -1)).add(l);
d = "〃",
n.addPoint3d(e);
const t = new s.GText3d(d, e);
t.setStyle({

    text: {

        color: this.isValid() ? 0 : 16711680
    }
}),
n.addNode(t);
break
}
case enConstraint3DType.FACE_FACE_DISTANCE:
{

    const t = metaManager.getNormAt({

        gfaceKeyToCoedgeTags: 0,
        categoryNgLightXX: 0
    }).multiply(-1 * this._db.alignment).vecTransform(profileFamily.getTransformMatrix()).multiply(this._db.sign * this.getValue() * (c ? 1 : -1)).add(l),
calculators = new s.math.Line3d(l, t).getDirection(),
d = calculators.isParallel(s.math.Vector3.dBSketchBase()) ? calculators.cross(s.math.Vector3.calcLightXXProfile()) : calculators.cross(s.math.Vector3.dBSketchBase()),
u = expr.SlaveExpressionElementUtil.getExpression(this.getDoc(), this.id, Object(s.keyOf)("value")),
h = null  ! ==   (e = null  ==  u ? void 0 : u.getStatement())  &&  void 0  ! ==   e ? e : this._db.value.toFixed(0).toString();
addConstr3dArrow({

    start: t,
    end: l,
    pt3: t.added(d.multiply(10)),
    grep: n,
    type: arrowType.Single,
    text: h
}),
n.setStyle({

    line: {

        color: 6667660
    },
text: {

    color: this.isValid() ? 0 : 16711680
}
}),
n.children.forEach((e => {

    e.canSnap = !1
}));
break
}
}
n.grepRenderArea = s.EN_RENDER_AREA.OVERLAY, this.setGRep(n)
}
canBeMoved() {

    return !0
}
canBeDeleted() {

    return !0
}
getGNodesWhenActive() {

    const e = super.getGNodesWhenActive();
    return this._db.gnodeKeys.forEach((t => {

        const n = t.getGNode(this.getDoc());
        (null  ==  n ? void 0 : n.getType())  ! ==   s.GNODE_TYPE.GFace  &&  (null  ==  n ? void 0 : n.getType())  ! ==   s.GNODE_TYPE.GNodeRef  ||  e.push(n.toRenderNodeForActive())
    })), e
}
};
constraint3D = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("f3d91bef-f4cd-477b-919c-f548c5435a9c", dBConstraint3D)], constraint3D);
class Vt {

    constructor(e, t) {

        if (this._doc = e, this._constrs = t, this._elementIdToGeoMap = new Map, this._geoToElementMap = new Map, this._constrs.length) {

            this._solver3d = new Ae.Solver3D;
            for (const e of this._constrs) {

                if (!e.isValid()) continue;
                const t = e.getGNodeKeys().map(((e, t) => 0   == =  t ? this._fixedToGeometry(e) : this._nonFixedToGeometry(e)));
                this._toConstr(e, t)
            }
    }
}
solve() {

    var e;
    if (!this._solver3d) return !0;
    if (!(null   == =  (e = this._solver3d)  ||  void 0   == =  e ? void 0 : e.solve()).success) return !1;
    for (const [e, t] of this._geoToElementMap)
    if (e instanceof Ae.SBody  &&  t instanceof s.TransformableElement) {

        const n = e.getMatrix().multiplied(t.getTransformMatrix()).decomposeTRS(),
        calculators = n[0].getTranslation();
        t.setTransformParam(s.EN_TRANSFORM_TYPE.TRANSLATE_X, calculators.gfaceKeyToCoedgeTags), t.setTransformParam(s.EN_TRANSFORM_TYPE.TRANSLATE_Y, calculators.categoryNgLightXX), t.setTransformParam(s.EN_TRANSFORM_TYPE.TRANSLATE_Z, calculators.z);
        const profileFamily = new s.math.Euler;
        profileFamily.setFromRotationMatrix(n[1], 0);
        const expr = 180 / Math.PI;
        t.setTransformParam(s.EN_TRANSFORM_TYPE.ROTATE_X, profileFamily.gfaceKeyToCoedgeTags * expr), t.setTransformParam(s.EN_TRANSFORM_TYPE.ROTATE_Y, profileFamily.categoryNgLightXX * expr), t.setTransformParam(s.EN_TRANSFORM_TYPE.ROTATE_Z, profileFamily.z * expr)
    }
return this._constrs.forEach((e => e.regenerateGRep())), !0
}
_fixedToGeometry(e) {

    const t = e.getElement(this._doc),
    n = t.id.asInt();
    let calculators = this._elementIdToGeoMap.get(n);
    const profileFamily = e.getGNode(this._doc);
    let expr;
    return s.DebugWarn.assert(profileFamily, "gnode不存在?", "tiansk", "20"), calculators  ||  (calculators = this._solver3d.addRigidBody(), this._solver3d.setFixed(calculators), this._elementIdToGeoMap.set(n, calculators), this._geoToElementMap.set(calculators, t)), ((null  ==  profileFamily ? void 0 : profileFamily.isGFace())  ||  (null  ==  profileFamily ? void 0 : profileFamily.isGEmptyNodeRef()))  &&  (expr = profileFamily.getFinalPlane()), s.DebugWarn.assert(expr, "暂只支持在平面上加约束", "tiansk", "2022-07-08"), this._solver3d.addRigidFace(expr, calculators)
}
_nonFixedToGeometry(e) {

    const t = e.getElement(this._doc);
    s.DebugWarn.assert(t instanceof s.TransformableElement, "ele类型错误", "tiansk", "2022-06-01");
    const n = t.id.asInt();
    let calculators = this._elementIdToGeoMap.get(n);
    if (!calculators) {

        const e = t.getTransformMatrix(),
        profileFamily = new s.math.Coordinate3(e.getTranslation(), e.getBasicVec(0), e.getBasicVec(1));
        calculators = this._solver3d.addRigidBody(profileFamily), this._elementIdToGeoMap.set(n, calculators), this._geoToElementMap.set(calculators, t)
    }
const profileFamily = e.clone(),
expr = Object(s.getLowLevelGnodeId)(profileFamily.id);
if (void 0   == =  expr) throw new Error("bad gnode id");
profileFamily.id = expr;
const metaManager = t.getOriginalGRep().getGNodeById(profileFamily.id, !0);
let c;
if (!(null  ==  metaManager ? void 0 : metaManager.isGFace())  &&  !(null  ==  metaManager ? void 0 : metaManager.isGEmptyNodeRef())) throw new Error("bad gnodekey");
return c = metaManager.getFinalPlane(), this._solver3d.addRigidFace(c, calculators)
}
_toConstr(e, t) {

    const n = 1   == =  e.getAlignment() ? Ae.EN_ALIGN_MODE.EN_COORIENTED : Ae.EN_ALIGN_MODE.EN_OPPOSITE;
    e.getConstraintType()   == =  enConstraint3DType.FACE_FACE_COI ? (this._solver3d.addPlPlParallelConstraint(t[0], t[1], n), this._solver3d.addPlPlDistanceConstraint(t[0], t[1], 0)) : e.getConstraintType()   == =  enConstraint3DType.FACE_FACE_DISTANCE ? (this._solver3d.addPlPlParallelConstraint(t[0], t[1], n), this._solver3d.addPlPlDistanceConstraint(t[0], t[1], e.getSign() * e.getValue())) : e.getConstraintType()   == =  enConstraint3DType.FACE_FACE_PARAL  &&  this._solver3d.addPlPlParallelConstraint(t[0], t[1], n)
}
}
class Yt extends s.TransformedGRepCalculator {

    getInputPropertyIds() {

        const e = super.getInputPropertyIds();
        return this._db.getDoc().getAllElementsByCtor(constraint3D).forEach((t => {

            const n = t.getGNodeKeys();
            n[1].eleId.equals(this._db.id)  &&  s.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), n[0].eleId, "CALC_GRep", e), t.getConstraintType()   == =  enConstraint3DType.FACE_FACE_DISTANCE  &&  s.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), t.id, Object(s.keyOf)("value"), e)
        })), e
}
execute() {

    const e = this._db.getDoc().getAllElementsByCtor(constraint3D).filter((e => {

        var t;
        return null   == =  (t = e.getGNodeKeys()[1])  ||  void 0   == =  t ? void 0 : t.eleId.equals(this._db.id)
    }));
if (e.length) {

    if (!new Vt(this._db.getDoc(), e).solve()) throw new Error("解算失败")
}
return super.execute()
}
}

function jt(e, t, n, calculators) {

    const profileFamily = t.map((t => t.getFace(e))).filter((e => e));
    if (!profileFamily.length) return;
    const expr = profileFamily[0].f.getSurface().clone();
    if (profileFamily[0].f.getSameDirWithSurface()  ||  expr.reverse(), profileFamily[0].categoryExtrudeByGFace  &&  !profileFamily[0].categoryExtrudeByGFace.isIdentity()  &&  expr.transform(profileFamily[0].categoryExtrudeByGFace), expr.getNorm().isPerpendicular(s.math.Vector3.Z())) {

        const e = expr.getCoord(),
        t = e.getDz(),
        n = s.math.Vector3.Z(),
        calculators = n.cross(t);
        expr.setCoord(new s.math.Coordinate3(e.getOrigin(), calculators, n))
    }
const metaManager = profileFamily.map((e => {

    const t = e.f.getWires().map((e => e.getCoedge3ds().map((e => e.getCurve())))),
    n = e.f.getSurface().getOrigin().clone();
    e.categoryExtrudeByGFace  &&  !e.categoryExtrudeByGFace.isIdentity()  &&  (t.forEach((t => t.forEach((t => t.transform(e.categoryExtrudeByGFace))))), n.transform(e.categoryExtrudeByGFace));
    const calculators = s.math.MathAlg.CalculateDistance.pointToSurfaceSigned(n, expr),
    profileFamily = new s.math.Vector3(expr.getNorm().multiply(calculators)),
    metaManager = s.math.TrimmedSurface.createByBoundary3d(expr.transformed(s.math.Matrix4.makeTranslate(profileFamily)), t, !0),
    c = new s.math.Box2;
    metaManager.getLoops().map((e => e.map((e => c.union(metaManager.getSurface().getCurve2d(e).getBox())))));
    const l = metaManager.getSurface().getPtAt(c.min),
    d = metaManager.getSurface();
    return s.math.TrimmedSurface.createByBoundary3d(new s.math.Plane(l, d.getCoord().getDx(), d.getCoord().getDy()), t, !0)
}));
if (calculators) {

    const e = new s.math.Vector3(expr.getNorm().multiply(calculators));
    metaManager.forEach((t => t.translate(e)))
}
const c = .001,
l = s.math.Matrix3.makeScale(s.math.Vector2.iFaceDecorator(), c),
d = new s.math.Box2,
u = metaManager.map(((e, t) => {

    const n = e.getLoops().map((e => e.map((e => expr.getCurve2d(e).transform(l)))));
    return n.length  &&  n[0].forEach((e => d.union(e.getBoundingBox()))), e.getLoops().map((e => e.map((e => metaManager[t].getCurve2d(e).transform(l)))))
})),
h = [],
f = {

    localToTargetTransforms: [],
    targetPoint: new s.math.Vector2(d.min.gfaceKeyToCoedgeTags, d.max.categoryNgLightXX)
},
g = e.getElementById(n),
categoryNgMolding = {

    seekId: null  ==  g ? void 0 : g.getMaterialId(),
    rotation: null  ==  g ? void 0 : g.getRotation(),
    scaleX: null  ==  g ? void 0 : g.getScaleX(),
    scaleY: null  ==  g ? void 0 : g.getScaleY(),
    offsetX: (null  ==  g ? void 0 : g.getTextureOffsetX()) * c,
    offsetY: (null  ==  g ? void 0 : g.getTextureOffsetY()) * c
};
u.forEach(((e, t) => {

    const n = {

        regionsParams: [{

                path: {

                    outer: e.slice(0, 1).flat(),
                    holes: e.slice(1, e.length)
                }
        }],
materialParams: categoryNgMolding
};
h.push(n), f.localToTargetTransforms.push(s.math.Matrix3.makeTranslate(expr.getUVAt(metaManager[t].getPtAt({

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: 0
})).multiply(c)))
}));
const categoryNgLightXX = (new Et.ParametricEditorApi).createMixPaves(h, f);
return {

    tss: metaManager,
    mixPaves: categoryNgLightXX
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(s.TransformableElement, new Yt);
class Xt extends s.DBElement {

    constructor() {

        super(...arguments), this.gfaceKeys = [new s.GNodeKey], this.decoratorId = s.ElementId.INVALID
    }
}
let ngFaceContinuous = class extends s.Element {

    init(e) {

        return this._db.decoratorId = e, this
    }
getDecoratorId() {

    return this._db.decoratorId
}
getDecoratorIds() {

    return [this._db.decoratorId]
}
getPlane() {

    var e;
    return null   == =  (e = this._db.gfaceKeys[0])  ||  void 0   == =  e ? void 0 : e.getFinalPlane(this.getDoc())
}
addFaceKey(e) {

    return !this._db.gfaceKeys.find((t => t.eleId.equals(e.eleId)  &&  t.id   == =  e.id))  &&  (this._db.gfaceKeys = this._db.gfaceKeys.filter((e => e.isValid())), this._db.gfaceKeys.push(e), !0)
}
getGFaceKeys() {

    return this._db.gfaceKeys.filter((e => e.isValid()))
}
resetFaceKeys(e) {

    this._db.gfaceKeys = e.filter((e => e.isValid()))
}
getGNodesWhenSelected() {

    const e = [];
    return this._db.gfaceKeys.forEach((t => {

        const n = t.getFace(this.getDoc());
        if (null  ==  n ? void 0 : n.f) {

            let t = n.f.getEdges().map((e => e.getCurve()));
            n.categoryExtrudeByGFace  &&  !n.categoryExtrudeByGFace.isIdentity()  &&  (t = t.map((e => e.transformed(n.categoryExtrudeByGFace)))), e.push(...t)
        }
})), [new s.GCurves(e)]
}
exportBrepShells() {

    const e = new Map,
    t = [],
    n = jt(this._db.getDoc(), this._db.gfaceKeys, this._db.decoratorId);
    if (!n) return {

        eId: this.id.asInt(),
        materials: e,
        shells: t
    };
const calculators = new s.brep.Shell;
return calculators.tag = "" + this.id, t.push(calculators), n.mixPaves.forEach(((t, profileFamily) => {

    var expr;
    const metaManager = this._db.gfaceKeys[profileFamily],
    c = `${
        metaManager.eleId.asInt()
    }.${
    metaManager.id
}`;
e.set(c, t.dump());
const l = n.tss[profileFamily],
d = null   == =  (expr = s.brep.alg.ShellBuilder.createShell(l.getSurface(), l.getLoops()).addShells)  ||  void 0   == =  expr ? void 0 : expr[0];
for (const e of d.getFaces()) e.tag = c, calculators.addFace(e);
for (const e of d.getEdges()) calculators.addEdge(e);
for (const e of d.getVertexs()) calculators.addVertex(e)
})), {

eId: this.id.asInt(),
materials: e,
shells: t
}
}
};
ngFaceContinuous = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("5d7d957b-fe33-43ea-9e20-f96613b7288b", Xt)], ngFaceContinuous);
class Wt extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [this._db.genPropertyId("gfaceKeys")];
    return this._db.gfaceKeys.map((t => s.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), t.eleId, "CALC_GRep", e))), s.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), this._db.decoratorId, "CALC_GRep", e), e.push(this._db.genPropertyId("decoratorId")), e
}
execute() {

    const e = jt(this._db.getDoc(), this._db.gfaceKeys, this._db.decoratorId, .1);
    if (!e) return this._db.CALC_GRep = new s.GRep, !0;
    const t = (e, t) => {

        if (!t  ||  t.isIdentity()) return new Float32Array(e);
        const n = new Float32Array(e.length);
        for (let calculators = 0; calculators < e.length; calculators  +=  2) {

            const profileFamily = new s.math.Vector2(e[calculators], e[calculators + 1]).transform(t);
            n[calculators] = profileFamily.gfaceKeyToCoedgeTags, n[calculators + 1] = profileFamily.categoryNgLightXX
        }
    return n
},
n = new s.GRep;
n.canGpuPick = !1;
const calculators = s.math.Matrix3.makeScale(s.math.Vector2.iFaceDecorator(), 1e3);
return e.mixPaves.forEach(((profileFamily, expr) => {

    let metaManager;
    try {

        metaManager = paveInfoUtil.calPaveMesh(profileFamily)
    } catch (t) {

    const calculators = new s.GSurface(e.tss[expr]);
    return void n.addNode(calculators)
}
const c = e.tss[expr].getSurface();
for (let e = 0; e < metaManager.meshDefs.length; e++) {

    const profileFamily = metaManager.objects[e].material,
    expr = metaManager.meshDefs[e],
    l = t(Object.values(expr.vertexUVs), profileFamily.diffuseMapUvTransform),
    d = Object.values(expr.vertexPositions),
    u = new Float32Array(d.length),
    h = new Float32Array(d.length);
    for (let e = 0; e < d.length; e  +=  3) {

        const t = c.getNorm(),
        n = c.getPtAt(new s.math.Vector2(d[e], d[e + 1]).transform(calculators));
        u[e] = n.gfaceKeyToCoedgeTags, u[e + 1] = n.categoryNgLightXX, u[e + 2] = n.z, h[e] = t.gfaceKeyToCoedgeTags, h[e + 1] = t.categoryNgLightXX, h[e + 2] = t.z
    }
const f = {

    verts: u,
    indices: new Uint32Array(Object.values(expr.faceIndices)),
    normals: h,
    uvs: l
},
g = new s.GMesh(f.verts, f.indices, f.normals, f.uvs);
g.keepUV = !0, g.setStyle({

    face: {

        color: profileFamily.color,
        colorMode: profileFamily.colorMode,
        texture: profileFamily.texture,
        rotation: profileFamily.textureRotation,
        normalMap: profileFamily.normalTexture,
        opacity: profileFamily.isTransparent ? .99 : 1
    }
}), g.userData = {

seekId: profileFamily.seekId
}, n.addNode(g)
}
})), this._db.CALC_GRep = n, !0
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(ngFaceContinuous, new Wt);
class dBWinSubPart extends dBSketchForm {

    constructor() {

        super(...arguments), this.height = 1480, this.arcHeight = 0, this.offset = 0, this.seekId = "", this.params = ""
    }
}
class Kt extends s.Category {

    constructor() {

        super(...arguments), this._defaultStyle = {

            line: {

                width: 2,
                color: 0
            },
        face: {

            color: 8947848,
            opacity: .5
        }
}
}
}
const qt = new Kt;
let winSubPart = class extends sketchForm {

    get category() {

        return qt
    }
getSeekId() {

    return this._db.seekId
}
setSeekId(e) {

    this._db.seekId = e
}
getHeight() {

    return this._db.height
}
getOffset() {

    return this._db.offset
}
getArcHeight() {

    return this._db.arcHeight
}
isToponameValid() {

    return !0
}
getCustomParams() {

    try {

        const e = JSON.parse(this._db.params);
        if ("object"  ==  typeof e) return e
    } catch (e) {
}
return {
}
}
getSubpartSeekIds() {

    return this._db.seekId ? [this._db.seekId] : void 0
}
};

function $t(e) {

    if (e.isLine2d()) return e.clone().extendDouble(1e8);
    if (e.isArc2d()) {

        const t = 2 * Math.PI - e.getRange().getLength();
        return t < 0 ? e.clone() : e.clone().extendDouble(t / 2)
    }
throw new Error("请补充该类型")
}
winSubPart = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("f7890a2a-df4a-4bc9-9cd6-6ae3181629cd", dBWinSubPart)], winSubPart);
class Qt extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [];
    return this._db.getDoc().getAllElementsByCtor(expr.SlaveExpressionElement).forEach((t => {

        const n = t.getMaster();
        n instanceof sketchLine2d  &&  n.getParentId().equals(this._db.sketchId)  &&  n.getTag()   == =  eN_SKETCH_LINE_TAG.EN_SUB_PART_PATH  &&  e.push(n.db.genPropertyId("width"))
    })), e.concat([this._db.genPropertyId("arcHeight"), this._db.genPropertyId("height"), this._db.genPropertyId("offset"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx"))])
}
execute() {

    this._db.invalidInfo = "";
    const e = this._db.getDoc().getElementById(this._db.sketchId),
    t = e.getSketchPlane(),
    n = e.get3DPath();
    if (!(null  ==  n ? void 0 : n.length)) return !1;
    const calculators = n.map((e => {

        const n = e.userData.eIdN,
        calculators = this._db.getDoc().getElementById(n);
        s.DebugWarn.assert(calculators.getTag()   == =  eN_SKETCH_LINE_TAG.EN_SUB_PART_PATH, "", "tiansk", "2022-01-10");
        const profileFamily = calculators.getWidth() / 2,
        expr = t.getCurve2d(e),
        [metaManager, c] = [expr.clone(), expr.clone()],
        l = !calculators.getCurve().getMidTangent().isSameDirection(expr.getMidTangent());
        return metaManager.offset(profileFamily), metaManager.userData = {

            toponame: `${
                n
            }${
            l?"profileFamily":"l"
        }`
}, c.offset(-profileFamily), c.userData = {

toponame: `${
    n
}${
l?"l":"profileFamily"
}`
}, [metaManager, c]
})),
profileFamily = calculators.map((e => e[0])),
expr = calculators.map((e => e[1]));
expr.forEach((e => e.reverse())), expr.reverse();
const metaManager = new s.math.Line2d(profileFamily[profileFamily.length - 1].getEndPt(), expr[0].getStartPt()),
c = new s.math.Line2d(expr[expr.length - 1].getEndPt(), profileFamily[0].getStartPt());
metaManager.userData = {

    toponame: "s"
}, c.userData = {

toponame: "e"
};
const l = [...profileFamily, metaManager, ...expr, c];
for (let e = 0; e < l.length; e++) {

    const t = $t(l[e]),
    n = $t(l[(e + 1) % l.length]),
    calculators = l[e].getEndPt(),
    profileFamily = s.math.MathAlg.CalculateIntersect.curve2ds(t, n).sort(((e, t) => calculators.distanceTo(e.point) - calculators.distanceTo(t.point)))[0];
    if (!profileFamily) return this._db.invalidInfo = "子部件path异常", !1;
    const expr = l[e].userData;
    {

        const n = l[e].getStartParam();
        l[e] = t.clone(), l[e].setRange(n, profileFamily.param1)
    }
l[e].userData = expr;
const metaManager = l[(e + 1) % l.length].userData;
{

    const t = l[(e + 1) % l.length].getEndParam();
    l[(e + 1) % l.length] = n.clone(), l[(e + 1) % l.length].setRange(profileFamily.param2, t)
}
l[(e + 1) % l.length].userData = metaManager
}
if (4  ! ==   l.length  ||  this._db.arcHeight  <=  0) this._calculateGRep(l, t, this._db.offset, this._db.offset + this._db.height, 1, 0);
else {

    const [e, n, calculators] = l, [profileFamily, expr, metaManager] = [e.getStartPt(), e.getEndPt(), n.getEndPt()].map((e => t.getPtAt(e))), c = t.getNorm(), [d, u, h] = [this._db.height, this._db.offset, this._db.arcHeight].map((e => c.multiplied(e))), f = profileFamily.added(d), g = expr.added(d), categoryNgMolding = f.midTo(g).added(h), categoryNgLightXX = new s.math.Plane(profileFamily, metaManager.subtract(expr)), [categoryExtrudeByGFace, b, v, dBSketchForm, dBNgLightXX] = [profileFamily, expr, f, g, categoryNgMolding].map((e => categoryNgLightXX.getUVAt(e.add(u)))), C = [new s.math.Line2d(categoryExtrudeByGFace, b), new s.math.Line2d(b, dBSketchForm), s.math.Arc2d.makeArcByThreePoints(dBSketchForm, dBNgLightXX, v), new s.math.Line2d(v, categoryExtrudeByGFace)];
    [0, "s", 1, "e"].forEach(((e, t) => {

        C[t].userData = {

            toponame: e
        }
})), this._calculateGRep(C, categoryNgLightXX, 0, n.getLength(), e.userData.toponame, calculators.userData.toponame)
}
return !0
}
_calculateGRep(e, t, n, calculators, profileFamily, expr) {

    const metaManager = new s.math.Polygon(new s.math.Loop(e));
    metaManager.calcArea() < 0  &&  metaManager.reverse();
    const c = new s.GRep,
    l = [],
    d = s.brep.alg.BodyBuilder.extrude(t.getCoord(), metaManager, t.getNorm(), n, calculators, !1, l),
    u = metaManager.getAllCurves();
    Object(s.askForGNodeId)(this._db, {

        id: profileFamily
    }, l[0].topFace), Object(s.askForGNodeId)(this._db, {

    id: expr
}, l[0].bottomFace), l[0].sideFaces.flat().forEach(((e, t) => {

const n = u[t].userData.toponame;
s.DebugWarn.assert(void 0  ! ==   n, "id不能为空", "tiansk", "2022-01-26"), Object(s.askForGNodeId)(this._db, {

    id: n
}, e)
}));
const h = new Map;
return d.getFaces().forEach((e => h.set(e.tag, Object(s.getGNodeIdFromGeo)(e)))), c.addNode(new s.GBody(d, h)), this._db.CALC_GRep = c, !0
}
}

function tryToSolveSketchInTrsct(e, t, n) {

    let calculators = t.map((t => e.getElementById(t))).filter((e => e instanceof sketchObject)).map((e => e.getParentId().asInt()));
    if (calculators = [...new Set(calculators)], calculators.length) return Object(s.syncTransact)(e, "solve", (() => {

        calculators.map((t => e.getElementById(t))).forEach((t => {

            t.isEditing() ? new solveSketchRequest(e, t.id).solve(n) : t.markPolygonDirty()
        }))
}), {

dontConsoleError: !0,
dontUpdateView: !0
})
}

function tn(e, t, n, calculators = 1, profileFamily, metaManager) {

    const c = Object.keys(t).map((e => {

        const profileFamily = t[e],
        expr = n[e];
        let metaManager = profileFamily;
        return "number"  ==  typeof profileFamily  &&  "number"  ==  typeof expr  &&  (metaManager = profileFamily * calculators + expr * (1 - calculators)), {

            name: e,
            expression: metaManager
        }
}));
if (!c.length) return;
const l = new s.TransactionGroup(e, "分步解算" + metaManager),
d = Object(expr.getInfluencedEleByVaraibles)(e, c);
if (!d) return void l.assimilate();
const u = tryToSolveSketchInTrsct(e, d, profileFamily);
return void 0   == =  u ? (l.assimilate(), !0) : u ? (e.updateView(), l.assimilate(), !0) : (l.rollBack(), !1)
}

function nn(e, t) {

    const n = {
    };
return [...Object.keys(t)].forEach((calculators => {

    const profileFamily = e[calculators].statementValue;
    e[calculators].valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT ? n[calculators] = profileFamily : (e[calculators].edit({

        expression: t[calculators]
    }), delete t[calculators])
})), n
}

function interpolateEditVariables(e, t, n = 1e3) {

    const calculators = Object.assign({
    }, t),
profileFamily = Object(expr.getLiteralVariables)(e);
if (!Object.keys(profileFamily).length) return !0;
const metaManager = Object.keys(calculators).filter((e => !profileFamily[e]));
if (metaManager.length) return void console.error("can't modify invalid param:" + metaManager.join(" "));
let c = 1;
const l = new s.TransactionGroup(e, "分步解算事务组"),
d = Date.now();
for (;;) {

    let t;
    if (Object(s.syncTransact)(e, "更改值", (() => {

        t = nn(profileFamily, calculators)
    }), {

    cantUndo: !0
}), !t  ||  !Object.keys(t).length) return l.assimilate(), !0;
if (tn(e, calculators, t, 1, !1, c++)) return l.assimilate(), !0;
const expr = [.5, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64].find((n => !1  ! ==   tn(e, calculators, t, n, !0, c++)));
if (!expr) return l.rollBack(), !1;
if (Date.now() - d > n) return console.error("超时", Date.now() - d), l.rollBack(), !1
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(winSubPart, new Qt);
const rn = new Map;

function an(e) {

    const t = s.JsonUtil.parse(e);
    let n = rn.get(t.docUUID);
    return n  ||  (n = new s.TDocument("profile document", s.EN_DOCUMENT_TYPE.PROJECT_DOC), new s.DocSaver(n).syncLoad(t), rn.set(n.getUUID(), n)), n
}

function getPolygons(e, t) {

    var n;
    return null   == =  (n = function(e, t) {

        const n = an(e);
        if (interpolateEditVariables(n, t)) return sketchToPolygons(n.getAllElementsByCtor(sketchElement)[0])
    }(e, t))  ||  void 0   == =  n ? void 0 : n.map((e => (e.getLoops().forEach((e => {

    const t = e.getAllCurves();
    let n = new s.math.Vector2(1e10, 1e10),
    calculators = -1;
    for (let e = 0; e < t.length; e++) {

        const profileFamily = t[e].getStartPt();
        if (s.math.MathUtil.isNearlyEqual(profileFamily.gfaceKeyToCoedgeTags, n.gfaceKeyToCoedgeTags)) {

            if (profileFamily.categoryNgLightXX < n.categoryNgLightXX) {

                n = profileFamily, calculators = e;
                continue
            }
    } else profileFamily.gfaceKeyToCoedgeTags < n.gfaceKeyToCoedgeTags  &&  (n = profileFamily, calculators = e)
}
if (calculators > 0) {

    const n = t.slice(0, calculators),
    profileFamily = t.slice(calculators);
    e._curves = profileFamily.concat(n)
}
})), e)))
}

function calculateVariables(e, t) {

    return function(e, t) {

        const n = an(e);
        if (Object.keys(t).length) {

            const e = Object.keys(t).map((e => ({

                name: e,
                expression: "" + t[e]
            })));
        expr.getInfluencedEleByVaraibles(n, e)
    }
const calculators = expr.getAllVariables(n),
profileFamily = {
};
return Object.keys(calculators).forEach((e => {

    profileFamily[e] = {

        friendlyName: calculators[e].friendlyName,
        value: calculators[e].statementValue
    }
})), profileFamily
}(e, t)
}
class ln extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("sketchPlane")
    }
getInputPropertyIds() {

    var e, t;
    if (this._db.gnodeKey.getElement(this._db.getDoc()) instanceof sketchElement) return [s.PropertyIdUtil.genId(this._db.getDoc(), this._db.gnodeKey.eleId, Object(s.keyOf)("CALC_Polyx")), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.gnodeKey.eleId, Object(s.keyOf)("sketchPlane"))];
    const n = this._db.getDoc().getElementById(this._db.id);
    return this._db.gnodeKey.eleId.isValid() ? (null   == =  (t = null   == =  (e = n.getFeatureElement())  ||  void 0   == =  e ? void 0 : e.getParentId)  ||  void 0   == =  t ? void 0 : t.call(e).equals(this._db.gnodeKey.eleId)) ? [] : this._db.getDoc().getElementById(this._db.gnodeKey.eleId) ? [s.PropertyIdUtil.genId(this._db.getDoc(), this._db.gnodeKey.eleId, Object(s.keyOf)("CALC_GRep"))] : [] : []
}
execute() {

    const e = this._db.gnodeKey.getElement(this._db.getDoc());
    if (e instanceof sketchElement) {

        const t = calcSweepProfileSketchPlane(e);
        return !!t  &&  (this._db.sketchPlane = t, !0)
    }
const t = this._db.gnodeKey.getFinalPlane(this._db.getDoc());
return !!(null  ==  t ? void 0 : t.isPlane())  &&  (this._db.sketchPlane = t, !0)
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(sketchElement, new ln);
class dBDimConstraint extends Ie {

    constructor() {

        super(...arguments), this.dimension = 0, this.mousePt = s.math.Vector2.iFaceDecorator(), this.sign = 1, this.sign2 = 0
    }
}
const globalDimGRepConfig = {
};
let dimConstraint = class extends sketchConstraint {

    init(e, t, n, calculators, profileFamily, expr) {

        return s.DebugWarn.warn(!s.math.MathUtil.isNearlySmaller(n, 0), "数值必须 >= 0", "tiansk", "2021-06-16"), this._db.constraintType = t, this._db.dimension = n, this._db.gnodeKeys = calculators, this._db.mousePt = profileFamily, expr  &&  (this._db.sign = expr), e.addSketchObject(this), this.calcSign(), this
    }
calcSign() {

    if (!this._db.sign2)
    if (this._db.constraintType   == =  enConstraintType.L_2_L_DISTANCE_SIGNED) {

        const e = this._db.gnodeKeys.map((e => e.getElement(this.getDoc()))).filter((e => (null  ==  e ? void 0 : e.category)   == =  categorySketchLine));
        if (2  ! ==   e.length) return;
        const t = e[0].getSketchLine().getDirection(),
        n = e[1].getSketchLine().getDirection();
        this._db.sign2 = t.dot(n) > 0 ? 1 : -1
    } else if (this._db.constraintType   == =  enConstraintType.L_2_PL_DISTANCE) {

    const e = this._db.gnodeKeys[0].getElement(this.getDoc()),
    t = Ge(this, this._db.gnodeKeys[1]);
    if (!t  ||  e.category  ! ==   categorySketchLine) return;
    const n = e.getSketchLine().getDirection(),
    calculators = t.getDirection();
    this._db.sign2 = n.dot(calculators) > 0 ? 1 : -1
}
}
getSign2() {

    return this._db.sign2
}
canBeMoved() {

    return !0
}
translate(e) {

    const t = this.getParent().getSketchPlane().getCoord().getLocalVectorAt(e);
    return this._db.mousePt = this._db.mousePt.added(t), this.regenerateGRep(), !0
}
get category() {

    return categoryDimConstraint
}
getDimension() {

    return this._db.dimension
}
getSignDimension() {

    return this._db.dimension * this._db.sign
}
getDimensionSign() {

    return this._db.sign
}
getParent() {

    return super.getParent()
}
setDimension(e) {

    this._db.dimension = e
}
getDimensionToUI() {

    if (globalDimGRepConfig.getDimExpression) {

        const e = globalDimGRepConfig.getDimExpression(this);
        if (e) return e
    }
return this._db.dimension.toFixed(2)
}
regenerateGRep() {

    const e = this._db.gnodeKeys;
    if (!e.length) return !1;
    const t = e[0].eleId,
    n = this.getDoc().getElementById(t);
    if (!((null  ==  n ? void 0 : n.category) instanceof Q)) return !1;
    if (!this.getParent()) return !1;
    let calculators, profileFamily;
    if (e[0]  &&  (calculators = constraintUtil.getSketchObjectByGNodeKey(this.getDoc(), e[0])), e[1]  &&  (profileFamily = this._db.constraintType   == =  enConstraintType.P_2_PL_DISTANCE  ||  this._db.constraintType   == =  enConstraintType.L_2_PL_DISTANCE ? e[1].getFinalPlane(this.getDoc()) : constraintUtil.getSketchObjectByGNodeKey(this.getDoc(), e[1])), !calculators) return !1;
    const expr = constraintUtil.getConstraintGrep(calculators, profileFamily, this.getParent().getSketchPlane(), this._db.mousePt, this.getDimensionToUI());
    if (0   == =  expr.children.length) {

        const t = constraintUtil.getSketchCurveByGNodeKey(this.getDoc(), e[0]);
        if (t.category instanceof ee) {

            const e = t.getCurve3d().getMidPt().added({

                gfaceKeyToCoedgeTags: 0,
                categoryNgLightXX: -200,
                z: 0
            }),
        n = new s.GText3d(`${
            this._db.constraintType
        }:${
        this.getDimensionToUI()
    }`, e);
expr.addPoint3d(e), expr.addNode(n)
}
}
return expr.children.forEach((e => {

    e.canSnap = !1
})), this.setGRep(expr), !0
}
};
dimConstraint = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("3299b37a-111d-460e-a8d4-f050aec8d33b", dBDimConstraint)], dimConstraint);
let sketchCurve3d = class extends sketchCurve {

    init(e) {

        return this._db.gnodeKey = e, this
    }
get category() {

    return categorySketchCurve3d
}
getGNodeKey() {

    return this._db.gnodeKey
}
getCurve() {

    const e = this._db.gnodeKey.getGNode(this.getDoc());
    if ((null  ==  e ? void 0 : e.getType())   == =  s.GNODE_TYPE.GEdge) return e.geo.getCurve()
}
getStartPt() {

    var e;
    return null   == =  (e = this.getCurve3d())  ||  void 0   == =  e ? void 0 : e.getStartPt()
}
getEndPt() {

    var e;
    return null   == =  (e = this.getCurve3d())  ||  void 0   == =  e ? void 0 : e.getEndPt()
}
getCurve3d() {

    return this.getCurve()
}
regenerateGRep() {

    if (!this.getParent().isEditing()) return this._db.CALC_GRep.isEmpty()  &&  (this._db.CALC_GRep = new s.GRep), !1;
    const e = new s.GRep,
    t = this.getCurve();
    return t  &&  e.addCurve3d(t).setStyle({

        line: {

            color: 16724991
        }
}), this._db.CALC_GRep = e, !0
}
};
sketchCurve3d = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("08904e8d-e952-4eaa-b14d-356ab913ec71", class extends dBSketchCurve {

    constructor() {

        super(...arguments), this.gnodeKey = new s.GNodeKey
    }
})], sketchCurve3d);
class gn extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_Polyx")
    }
getInputPropertyIds() {

    const e = this._db.getDoc().getElementById(this._db.id),
    t = [];
    if (e.is2DSketch()) {

        e.getReferenceGNodeKey().eleId.isValid()  &&  t.push(this._db.genPropertyId("sketchPlane")), this._db.getDoc().getAllElementsByCtor(expr.SlaveExpressionElement).forEach((e => {

            const n = e.getMaster();
            n instanceof dimConstraint  &&  n.getParentId().equals(this._db.id)  &&  t.push(n.db.genPropertyId("dimension"))
        }));
    const n = new Set;
    e.getAll(sketchConstraint).forEach((e => e.getGNodeKeys().forEach((e => n.add(e.eleId.asInt()))))), n.forEach((n => {

        var calculators, profileFamily, expr;
        if ((null   == =  (profileFamily = null   == =  (calculators = e.getFeatureElement())  ||  void 0   == =  calculators ? void 0 : calculators.getParent)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.call(calculators).id.asInt())   == =  n) return;
        const metaManager = this._db.getDoc().getElementById(n);
        metaManager  &&  ((null   == =  (expr = metaManager.getParentId)  ||  void 0   == =  expr ? void 0 : expr.call(metaManager).equals(this._db.id))  ||  t.push(s.PropertyIdUtil.genId(this._db.getDoc(), new s.ElementId(n), Object(s.keyOf)("CALC_GRep"))))
    }))
}
return e.is3DSketch()  &&  e.getAll(sketchCurve3d).map((e => e.getGNodeKey())).filter((e => e.isValid())).forEach((e => {

    this._db.getDoc().getElementById(e.eleId)  &&  t.push(s.PropertyIdUtil.genId(this._db.getDoc(), e.eleId, Object(s.keyOf)("CALC_GRep")))
})), t
}
execute() {

    var e, t;
    const n = this._db.getDoc().getElementById(this._db.id);
    return !n.isEditing()  &&  !(null   == =  (t = null   == =  (e = n.getFeatureElement())  ||  void 0   == =  e ? void 0 : e.getParent)  ||  void 0   == =  t ? void 0 : t.call(e))  &&  solveSketch(n)
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(sketchBase, new gn);
const pn = e => "string"  ==  typeof e  &&  36   == =  e.length;

function editParamsBySDK(e, t, n = !0, calculators = !1, profileFamily = !1) {

    if (!Object.keys(t).length) return !0;
    const metaManager = expr.getAllVariables(e),
    c = {
    };
Object.keys(t).forEach((e => {

    if (void 0   == =  metaManager[e]) return;
    const n = metaManager[e].variableType;
    if ((n   == =  expr.EN_VARIABLE_TYPE.SYSTEM_VARIABLE  ||  n   == =  expr.EN_VARIABLE_TYPE.CUSTOM_VARIABLE)  &&  (metaManager[e].valueType  ! ==   expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL  ||  pn(t[e]))  &&  metaManager[e].limitType  ! ==   expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION  &&  (profileFamily  ||  metaManager[e].limitType  ! ==   expr.EN_VARIABLE_LIMIT_TYPE.FIXED)) {

        try {

            if (void 0   == =  t[e]  ||  t[e]   == =  metaManager[e].statementValue) return
        } catch (e) {
    }
c[e] = t[e]
}
})), calculators  &&  Object.values(metaManager).forEach((e => {

void 0   == =  e.v0  ||  e.valueType  ! ==   expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  c[e.name]  ||  (c[e.name] = e.statementValue)
}));
const l = () => {

    Object.keys(c).forEach((e => {

        const t = c[e],
        n = metaManager[e],
        calculators = "number"  ==  typeof t ? t.toFixed(8) : "" + t;
        n.edit({

            expression: calculators
        })
}))
};
let d = !0;
return n ? d = Object(s.syncTransact)(e, "edit variable", l) : l(), d
}

function getEditParams(e, t = []) {

    var n;
    let calculators = [];
    const profileFamily = {

        eIdPath: [],
        newParams: {
        }
},
expr = Number.parseInt(e.eId, 10);
return expr > 0  &&  (profileFamily.eIdPath.push(expr), t.length > 0  &&  (profileFamily.eIdPath = t.concat(profileFamily.eIdPath))), profileFamily.newParams = e.params, calculators.push(profileFamily), (null   == =  (n = e.subparts)  ||  void 0   == =  n ? void 0 : n.length)  &&  e.subparts.forEach((e => {

    calculators = calculators.concat(getEditParams(e, profileFamily.eIdPath))
})), calculators
}

function editWDHParams(e, t, n) {

    let calculators = !0;
    if (!t) return calculators;
    e.getAllElementsByCtor(expr.VariableElement).filter((e => t[e.name])).forEach((e => {

        n  &&  e.limitType   == =  expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL  &&  ((t[e.name] < e.minMaxValue[0]  ||  t[e.name] > e.minMaxValue[1])  &&  (calculators = !1), t[e.name] = Math.max(e.minMaxValue[0], t[e.name]), t[e.name] = Math.min(e.minMaxValue[1], t[e.name]))
    }));
if (!e.transactionMgr.getCurrentTransaction()) throw new Error("transaction error");
return editParamsBySDK(e, t, !1, !1, !n), calculators
}

function vn(e, t, n, calculators) {

    let profileFamily = e.transactionMgr.getCurrentTransaction();
    profileFamily  ||  (profileFamily = new s.Transaction(e, t)), n(), calculators  &&  (e.syncRegenerate(), profileFamily.commit(), e.updateView())
}

function regenerateTopDoc(e) {

    const t = e.transactionMgr.getCurrentTransaction();
    t  &&  (e.syncRegenerate(), t.commit(), e.updateView(), Object(s.traverseTree)(e, (e => {

        var t;
        const n = null   == =  (t = e.getAllElementsByCtor(s.FamilyService)[0])  ||  void 0   == =  t ? void 0 : t.db;
        if (null  ==  n ? void 0 : n.CALC_Cache) return [...n.CALC_Cache.values()]
    }), (e => e.transactionMgr.clear())))
}

function editParamTree(e, t, n, calculators = !0, profileFamily) {

    const c = [];
    let l = e;
    for (const e of t) {

        const t = l.getElementById(e);
        t instanceof s.Instance  &&  t.getInstanceDoc()  &&  (l = t.getInstanceDoc()), c.push(t)
    }
try {

    const t = Object.assign({
    }, n);
if ([...Object.keys(t)].forEach((e => {

    if (!e.startsWith("##")) return;
    delete t[e];
    const profileFamily = e.split("#").filter((e => !!e))[0];
    if (!profileFamily  ||  "string"  !=  typeof n[e]) return;
    const expr = Number.parseInt(profileFamily, 10),
    c = l.getElementById(expr),
    d = n[e];
    if (c instanceof s.Content) {

        if (d   == =  c.getSeekId()) return;
        const e = metaManager.MetaManager.instance().getBuildingProductMeta(d);
        if (!e) throw new Error("请加载meta:" + d);
        if (e.XLength  &&  e.YLength  &&  e.ZLength) {

            const t = Math.round(1e3 * e.XLength.toFixed(6)),
            n = Math.round(1e3 * e.YLength.toFixed(6)),
            profileFamily = Math.round(1e3 * e.ZLength.toFixed(6));
            vn(c.getDoc(), "", (() => c.init(d, {

                gfaceKeyToCoedgeTags: t,
                categoryNgLightXX: n,
                z: profileFamily
            })), calculators)
    }
} else if (c instanceof winSubPart) {

if (d   == =  c.getSeekId()) return;
vn(c.getDoc(), "", (() => c.setSeekId(d)), calculators)
} else if (c instanceof s.Instance) {

if (d   == =  c.getSeekId()) return;
vn(c.getDoc(), "", (() => c.replaceSeekId(d, [])), calculators)
}
})), profileFamily) {

const e = new Map;
l.getAllElementsByCtor(expr.VariableElement).forEach((t => {

    e.set(t.name, t)
}));
for (const n of Object.keys(t)) {

    if ("number"  !=  typeof t[n]) continue;
    const calculators = e.get(n);
    (null  ==  calculators ? void 0 : calculators.limitType)   == =  expr.EN_VARIABLE_LIMIT_TYPE.INTERVAL  &&  (t[n] = Math.max(calculators.minMaxValue[0], t[n]), t[n] = Math.min(calculators.minMaxValue[1], t[n]))
}
}
const d = c[c.length - 1];
if (d instanceof s.Instance) vn(d.getDoc(), "", (() => {

    d.setParams(t), d.getDoc().getAllElementsByCtor(expr.SlaveExpressionElement).forEach((e => e.update()))
}), calculators);
else if (d instanceof s.Content) {

    const e = t.dBSketch,
    n = t.sweepAlongFaceWires,
    profileFamily = t.eN_SKETCH_MODE;
    vn(d.getDoc(), "", (() => {

        d.setXYZSize(e, n, profileFamily);
        const calculators = new Map(d.getCompMaterialMap());
        Object.keys(t).forEach((e => {

            null   == =  t[e] ? calculators.delete(e) : "string"  ==  typeof t[e]  &&  36   == =  t[e].length  &&  calculators.set(e, t[e])
        })), d.setCompMaterialMap(calculators)
}), calculators)
} else l   == =  e ? vn(e, "", (() => editParamsBySDK(e, t, !1, !1, !profileFamily)), calculators) : console.error("请处理该case");
c.reverse().forEach((e => {

    vn(e.getDoc(), "", (() => {

        e.markGRepDirty()
    }), calculators)
}))
} catch (e) {

return console.error(e), !1
}
return !0
}
class dBFeature extends s.DBElement {

    constructor() {

        super(...arguments), this.parentId = s.ElementId.INVALID, this.isEdtting = !1, this.invalidInfo = ""
    }
}
class dBExtrudeFeature extends dBFeature {

    constructor() {

        super(...arguments), this.sketchId = s.ElementId.INVALID, this.startOffset = 0, this.endOffset = 200, this.extrudeType = "", this.endFaceGNodeKey = new s.GNodeKey, this.oritention = !0
    }
}
class dBDIYFeature extends dBFeature {

    constructor() {

        super(...arguments), this.sketchId = s.ElementId.INVALID, this.region = [
            [""],
            [0]
        ], this.height = 200
}
}
class iFeature extends s.Element {

    getSketchIds() {

        return []
    }
isValid() {

    return !0
}
getParentId() {

    return this._db.parentId
}
getParent() {

    const e = this.getDoc().getElementById(this._db.parentId);
    return s.DebugWarn.assert(e, "parent非法", "tiansk", "2021-07-19"), e
}
setParent(e) {

    this._db.parentId = e
}
setInvalidInfo(e) {

    this._db.invalidInfo = e
}
getInvalidInfo() {

    return this._db.invalidInfo
}
setEditting(e) {

    this._db.isEdtting = e
}
isEditing() {

    return this._db.isEdtting
}
shouldShowInViewStatic() {

    return !1
}
getGNodesWhenSelected() {

    var e;
    const t = null   == =  (e = this.getParent().db.CALC_BodiesForToponame)  ||  void 0   == =  e ? void 0 : e.map((e => {

        var t, n;
        return null   == =  (n = (t = e).getFaces)  ||  void 0   == =  n ? void 0 : n.call(t)
    })).flat().filter((e => Object(s.getTopoNameFromGeo)(e).fId   == =  this.id.asInt())).map((e => e.getEdges())).flat();
if (!(null  ==  t ? void 0 : t.length)) return [];
const n = [...new Set(t)].map((e => e.getCurve()));
return [new s.GCurves(n)]
}
}
let extrudeFeature = class extends iFeature {

    init(e, t, n) {

        this._db.name = "拉伸体", this._db.sketchId = e, this._db.startOffset = t, this._db.endOffset = n;
        return this.getSketch().setFeatureId(this.id), this
    }
isFreeExtrude() {

    return ""   == =  this._db.extrudeType
}
getExtrudeType() {

    return this._db.extrudeType
}
getOritention() {

    return this._db.oritention
}
execute(e, t) {

    const n = this.getSketch(),
    calculators = n.getSketchPlane(),
    [profileFamily, expr] = n.getPolygons();
    if (1  ! ==   (null  ==  profileFamily ? void 0 : profileFamily.length)  ||  !expr) return this.setInvalidInfo("草图非法"), !1;
    let metaManager, c;
    if ("toFace"   == =  this._db.extrudeType) {

        metaManager = 0;
        const e = this._db.endFaceGNodeKey.getFinalPlane(this.getDoc());
        if (!(null  ==  e ? void 0 : e.isPlane())) return this.setInvalidInfo("没有找到拉伸指定面"), !1;
        c = s.math.MathAlg.CalculateDistance.pointToSurface(calculators.getOrigin(), e), c - metaManager > 1e-6  &&  (this._db.startOffset = 0, this._db.endOffset = c)
    } else metaManager = this._db.startOffset, c = this._db.endOffset;
if (c - metaManager  <=  1e-6) return this.setInvalidInfo("拉伸高度非法"), !1;
const l = profileFamily[0],
d = [];
{

    const e = [];
    let n = calculators.getNorm();
    this._db.oritention  ||  (n = n.reversed());
    const profileFamily = s.brep.alg.BodyBuilder.extrude(calculators.getCoord(), l, n, metaManager, c, !1, e),
    u = e[0];
    d.push(profileFamily), s.DebugWarn.assert(u, "topo track fail", "tiansk", "2021-05-07"), u.bottomFace.getSurface().reverse(), u.bottomFace.setSameDirWithSurface(!0), u.bottomFace.getWires().forEach((e => e.reverse())), Object(s.askForGNodeId)(t, {

        fId: this.id.asInt(),
        id: 0
    }, u.bottomFace), Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id: 1
}, u.topFace);
const h = [...u.sideFaces.flat(100)],
f = l.getAllCurves();
for (let e = 0; e < h.length; e++) {

    const n = expr.get(f[e]);
    s.DebugWarn.assert(n, "topo track fail", "tiansk", "2021-05-07");
    const calculators = {

        fId: this.id.asInt(),
        id: n.id.asInt()
    };
Object(s.askForGNodeId)(t, calculators, h[e])
}
}
return e.push(...d), !0
}
getSketchIds() {

    return [this._db.sketchId]
}
getDependentProperties() {

    const e = [this._db.genPropertyId("endFaceGNodeKey"), this._db.genPropertyId("startOffset"), this._db.genPropertyId("endOffset"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx")), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("sketchPlane"))];
    return this._db.endFaceGNodeKey.isValid() ? (s.PropertyIdUtil.addIdToArrIfExist(this._db.getDoc(), this._db.endFaceGNodeKey.eleId, Object(s.keyOf)("CALC_GRep"), e), e) : e
}
get category() {

    return categoryExtrudeFeature
}
setExtrudeEndFace(e) {

    this._db.endFaceGNodeKey = e
}
getSketchId() {

    return this._db.sketchId
}
getSketch() {

    const e = this.getDoc().getElementById(this._db.sketchId);
    return s.DebugWarn.assert(e.category   == =  categorySketch, "sketch does not exist", "tiansk", "2020-01-06"), e
}
getStartOffset() {

    return this._db.startOffset
}
getEndOffset() {

    return this._db.endOffset
}
setStartOffset(e) {

    this._db.startOffset = e
}
setEndOffset(e) {

    this._db.endOffset = e
}
getGNodesWhenSelected() {

    const e = this.getSketch().getAll(sketchCurve2d).map((e => e.getCurve3d()));
    return [new s.GCurves(e)]
}
};
extrudeFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("2c5d2a06-7c8c-4cb4-a9d5-8e84fee18d9e", dBExtrudeFeature)], extrudeFeature);

function Pn(e) {

    s.DebugWarn.assert(e.is2DSketch  &&  e.is3DSketch, "没找到profile sketch", "zhouyang", "2020-06-11")
}
let sweepFeature = class extends iFeature {

    get category() {

        return categorySweepFeature
    }
constructor() {

    super(), this._db.name = "扫掠体"
}
execute(e, t) {

    var n, calculators, profileFamily;
    const expr = this._db.getDoc().getElementById(this._db.profileSketchId),
    metaManager = this._db.getDoc().getElementById(this._db.pathSketchId);
    if (!expr  ||  !metaManager) return !1;
    const c = calcSweepProfileSketchPlane(metaManager),
    [l, d] = expr.getPolygons();
    if (!l) return !1;
    const u = metaManager.get3DPath();
    if (!(l  &&  l.length  &&  d  &&  (null  ==  u ? void 0 : u.length))) return !0;
    const h = new Map,
    f = s.brep.alg.BodyBuilder.sweepByCurve2ds(u, l[0].getLoops().map((e => e.getAllCurves())), c.getCoord(), s.brep.alg.PreviewType.PreviewOnly, h);
    e.push(f), null   == =  (n = h.get(0))  ||  void 0   == =  n  ||  n.forEach((e => Object(s.askForGNodeId)(t, {

        fId: this.id.asInt(),
        id1: 0
    }, e))), null   == =  (calculators = h.get(1))  ||  void 0   == =  calculators  ||  calculators.forEach((e => Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id1: 1
}, e)));
for (const e of l[0].getAllCurves()) {

    const n = null   == =  (profileFamily = d.get(e))  ||  void 0   == =  profileFamily ? void 0 : profileFamily.id.asInt(),
    calculators = h.get(e);
    s.DebugWarn.assert(void 0  ! ==   n  &&  (null  ==  calculators ? void 0 : calculators.length), "topo track error", "tiansk", "2021-06-22"), calculators.forEach(((e, calculators) => Object(s.askForGNodeId)(t, {

        fId: this.id.asInt(),
        pf: n,
        pt: u[calculators].userData.eIdN
    }, e)))
}
return !0
}
getDependentProperties() {

    const e = [];
    return this._db.profileSketchId.isValid()  &&  e.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.profileSketchId, Object(s.keyOf)("CALC_Polyx"))), this._db.pathSketchId.isValid()  &&  e.push(s.PropertyIdUtil.genId(this._db.getDoc(), this._db.pathSketchId, Object(s.keyOf)("CALC_Polyx"))), e
}
getSketchIds() {

    return [this._db.pathSketchId, this._db.profileSketchId]
}
setPathSketchId(e) {

    this._db.pathSketchId = e;
    this.getPathSketch().setFeatureId(this.id)
}
setEditting(e) {

    this._db.isEdtting = e
}
isEditing() {

    return this._db.isEdtting
}
getPathSketch() {

    const e = this.getDoc().getElementById(this._db.pathSketchId);
    if (e) return Pn(e), e
}
getPossiblePath3d() {

    return this._db.pathSketchId
}
setPath3d(e) {

    this.setPathSketchId(e)
}
getProfileSketch() {

    const e = this.getDoc().getElementById(this._db.profileSketchId);
    if (e) return Pn(e), e
}
setProfileSketch(e) {

    const t = this.getDoc().getElementById(e);
    Pn(t), this._db.profileSketchId = e, t.setFeatureId(this.id)
}
getGNodesWhenSelected() {

    const e = [];
    return [this.getPathSketch(), this.getProfileSketch()].filter((e => !!e)).forEach((t => {

        t.getAll(sketchCurve2d).forEach((t => e.push(t.getCurve3d())))
    })), [new s.GCurves(e)]
}
};

function pullPushAndReturnSideFaces(e, t, n, calculators) {

    const profileFamily = e.getParent(),
    expr = new Map;
    profileFamily.getFaces().forEach((e => expr.set(e.tag, [Object(s.getGNodeIdFromGeo)(e), Object(s.getTopoNameFromGeo)(e), e.getSurface().clone()])));
    const metaManager = s.brep.alg.ShellEdit.pullPushFace(e, e.getCenterNorm().multiplied(n), [profileFamily], !1, !1);
    if (metaManager.errorStr  ||  !metaManager.evolutionMap) return;
    const c = new Set;
    [...metaManager.modifiedShellsMap.values()].forEach((e => {

        var t, n;
        return [...null  ! ==   (t = e.addFaces)  &&  void 0  ! ==   t ? t : [], ...null  ! ==   (n = e.modifiedFaces)  &&  void 0  ! ==   n ? n : []].forEach((e => c.add(e)))
    })), [...c].forEach((e => {

    void 0  ! ==   Object(s.getGNodeIdFromGeo)(e, !1)  &&  c.delete(e)
}));
const l = new Map(profileFamily.getFaces().map((e => [e.tag, e])));
for (const [e, n] of metaManager.evolutionMap) {

    if ("string"  !=  typeof e) continue;
    const profileFamily = expr.get(e);
    if (!profileFamily) continue;
    const metaManager = n.filter((e => l.get(e)));
    if (!metaManager.length) continue;
    const [d, u, h] = profileFamily;
    metaManager.map((e => {

        const t = l.get(e);
        return c.delete(t), s.DebugWarn.assert(t, "face不存在?", "tiansk", "2021-08-11"), {

            face: t,
            categoryNgMolding: h.getUVAt(t.getCentroidPoint())
        }
})).sort(((e, t) => e.face.getWires().length > 1  &&  t.face.getWires().length > 1 ? t.face.calcAreaForOutWire() - e.face.calcAreaForOutWire() : e.face.getWires().length > 1  ||  t.face.getWires().length > 1 ? t.face.getWires().length - e.face.getWires().length : s.math.MathUtil.isNearlyEqual(e.categoryNgMolding.gfaceKeyToCoedgeTags, t.categoryNgMolding.gfaceKeyToCoedgeTags) ? e.categoryNgMolding.categoryNgLightXX - t.categoryNgMolding.categoryNgLightXX : e.categoryNgMolding.gfaceKeyToCoedgeTags - t.categoryNgMolding.gfaceKeyToCoedgeTags)).forEach((({

face: e
}, n) => {

if (n) {

    const profileFamily = Object.assign({
    }, u);
profileFamily["sIdx" + calculators.asInt()] = n, Object(s.askForGNodeId)(t, profileFamily, e)
} else Object(s.taggedGNodeIdToGeo)(e, d), Object(s.taggedTopoNameToGeo)(e, u)
}))
}
return [...c]
}

function splitDiyRegion(e, t, n) {

    var calculators;
    if (!t.length) return;
    let profileFamily;
    n  &&  s.DebugWarn.assert(t.every((e => void 0   == =  e.idx)), "preview时不可传入该参数", "tiansk", "2021-08-10");
    const expr = e.getTwinFaces();
    if (n) {

        const t = s.brep.alg.ShellEdit.copyFaces([e, ...expr], !0);
        s.DebugWarn.assert(1   == =  (null   == =  (calculators = t.addShells)  ||  void 0   == =  calculators ? void 0 : calculators.length), "copy出错", "tiansk", "2021-07-21"), profileFamily = t.addShells
    } else profileFamily = [e.getParent()];
const metaManager = s.brep.alg.ShellEdit.addEdges(t.map((e => e.cv3d)), profileFamily, e.getSurface()),
c = metaManager.newOuterFaces;
if (null  ==  c ? void 0 : c.length) {

    const e = s.brep.alg.ShellEdit.deleteFacesAndEdges(c, []);
    s.brep.alg.mergeShellModelingResult(metaManager, e)
}
const {

    addShells: l,
    modifiedShellsMap: d,
    evolutionMap: u,
    errorStr: h
} = metaManager;
if (h) return;
s.DebugWarn.assert(u, "演化关系出错", "tiansk", "2021-07-21");
let f = [];
null  ==  l  ||  l.forEach((e => f.push(...e.getFaces()))), null  ==  d  ||  d.forEach((e => {

    var t, n;
    [...null  ! ==   (t = e.addFaces)  &&  void 0  ! ==   t ? t : [], ...null  ! ==   (n = e.modifiedFaces)  &&  void 0  ! ==   n ? n : []].forEach((e => f.push(e)))
})), f = f.filter((e => !expr.find((t => e.tag   == =  t.tag))));
const g = function(e, t) {

    const n = new Map(t.map((e => [e.tag, e]))),
    calculators = new Map;
    for (const [t, profileFamily] of e)
    if ("string"  !=  typeof t  &&  t instanceof s.math.Curve3d) {

        const e = profileFamily.filter((e => n.has(e))).map((e => {

            const calculators = n.get(e).getCurve().getMidPt();
            return [e, t.getParamAt(calculators)]
        }));
    e.sort(((e, t) => e[1] - t[1])), e.forEach((([e], n) => calculators.set(e, {

        cv: t,
        idx: n
    })))
}
return calculators
}(u, [...new Set(f.map((e => e.getEdges())).flat())]),
categoryNgMolding = new Map(t.filter((e => e.eId)).map((e => [e.cv3d, {

        eId: e.eId,
        idx: e.idx
    }]))),
categoryNgLightXX = [];
return f.forEach((e => {

    const t = [];
    e.getEdges().forEach((n => {

        var calculators;
        const profileFamily = g.get(n.tag);
        if (!profileFamily) return;
        const expr = profileFamily.cv,
        metaManager = categoryNgMolding.get(expr);
        s.DebugWarn.assert(metaManager, "没有记录ID?", "tiansk", "2021-07-27");
        const c = null  ! ==   (calculators = metaManager.idx)  &&  void 0  ! ==   calculators ? calculators : profileFamily.idx,
        l = expr.clone(); {

            const e = [l.getParamAt(n.getStartVertex().getPoint()), l.getParamAt(n.getEndVertex().getPoint())].sort(((e, t) => e - t));
            l.setRange(e[0], e[1]), l.userData = {

                eId: metaManager.eId,
                idx: c
            }, n.trimedSketchCurve = l
    }
const d = function(e, t, n) {

    const calculators = t.getCoedge3ds().find((t => t.getFace()   == =  e));
    if (calculators) return calculators.getCurve().getMidTangent().dot(n.getMidTangent()) < 0;
    console.error("diy feature 异常");
    const profileFamily = e.calcPolygon(),
    expr = e.getSurface().getCurve2d(n),
    metaManager = expr.getMidPt(),
    c = expr.getMidTangent();
    return c.rotate(s.math.Vector2.iFaceDecorator(), -Math.PI / 2), metaManager.add(c.multiplied(1e-6)), s.math.MathAlg.PositionJudge.ptToPolygon(metaManager, profileFamily, 0)   == =  s.math.MathAlg.PtLoopPositonType.IN
}(e, n, l);
t.push(`${
    metaManager.eId.asInt()
}${
d?"+":"-"
}${
c
}`)
}));
const n = new Set(e.getTwinFaces().map((e => e.tag))),
calculators = expr.filter((e => n.has(e.tag))).map((e => Object(s.getGNodeIdFromGeo)(e)));
categoryNgLightXX.push({

    face: e,
    cvs: t,
    adjs: calculators
})
})), categoryNgLightXX
}
sweepFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("7563aa06-3c8c-411b-9e5e-37f4d4fdc535", class extends dBFeature {

    constructor() {

        super(...arguments), this.profileSketchId = s.ElementId.INVALID, this.pathSketchId = s.ElementId.INVALID, this.isEdtting = !1
    }
})], sweepFeature);

function Ln(e) {

    return e.getWires()[0].getCoedge3ds().map((e => e.getStartVertex().getPoint())).map((e => `${
        e.gfaceKeyToCoedgeTags.toFixed(4)
    }, ${
    e.categoryNgLightXX.toFixed(4)
}, ${
e.z.toFixed(4)
}`)).sort().join("!")
}
let dIYFeature = class extends iFeature {

    init(e, t) {

        this._db.name = "DIY", this._db.sketchId = e, this._db.height = t;
        return this.getSketch().setFeatureId(this.id), this
    }
split(e, t) {

    var n, calculators;
    const profileFamily = this.getSketch().getReferenceGNodeKey(),
    {

        f: expr
    } = profileFamily.getFace(this.getDoc(), e)  ||  {
};
if (!expr) return void this.setInvalidInfo("没有找到要推拉的面");
const metaManager = splitDiyRegion(expr, sketchUtil.getSketchCv3ds(this.getSketch()), !0);
if (!metaManager) return void this.setInvalidInfo("没有找到推拉的目标区域");
let c;
{

    const e = {

        cvs: this._db.region[0],
        adjs: this._db.region[1]
    },
t = metaManager.map((e => ({

    id: 0,
    topoName: Object.assign({
    }, e)
})));
if (c = null   == =  (n = Object(s.defaultTopoFind)(e, t, ["cvs", "adjs"]))  ||  void 0   == =  n ? void 0 : n.topoName, !c) return void this.setInvalidInfo("没有找到推拉的目标区域")
}
const l = Ln(c.face),
d = splitDiyRegion(expr, c.face.getEdges().filter((e => e.trimedSketchCurve)).map((e => ({

    cv3d: e.trimedSketchCurve,
    eId: e.trimedSketchCurve.userData.eId,
    idx: e.trimedSketchCurve.userData.idx
}))), !1);
if (!d) return void this.setInvalidInfo("没有找到推拉的目标区域");
d.forEach((({

    face: e,
    adjs: n,
    cvs: calculators
}) => {

const profileFamily = {

    fId: this.getSketchId().asInt(),
    cvs: calculators,
    adjs: n
};
Object(s.askForGNodeId)(t, profileFamily, e, Object(s.makeDefaultTopoFindFunc)(["cvs", "adjs"]))
}));
const u = null   == =  (calculators = d.find((e => Ln(e.face)   == =  l)))  ||  void 0   == =  calculators ? void 0 : calculators.face;
return u  ||  this.setInvalidInfo("没有找到推拉的目标区域2"), u
}
pullPush(e, t) {

    const n = Symbol("edgeRefId");
    e.getEdges().forEach((t => {

        var calculators, profileFamily, expr;
        if (void 0   == =  (null   == =  (calculators = t.trimedSketchCurve)  ||  void 0   == =  calculators ? void 0 : calculators.userData.eId.asInt())) {

            const calculators = t.getFaces().filter((t => t  ! ==   e));
            s.DebugWarn.assert(1   == =  calculators.length, "暂没有处理该情况", "tiansk", "2021-07-28"), t[n] = Object(s.getGNodeIdFromGeo)(calculators[0])
        } else {

        const e = null   == =  (profileFamily = t.trimedSketchCurve)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.userData.eId.asInt(),
        calculators = null   == =  (expr = t.trimedSketchCurve)  ||  void 0   == =  expr ? void 0 : expr.userData.idx;
        s.DebugWarn.assert(void 0  ! ==   e  &&  void 0  ! ==   calculators, "暂没有处理该情况", "tiansk", "2021-07-28"), t[n] = `${
            e
        }^${
        calculators
    }`
}
}));
const calculators = pullPushAndReturnSideFaces(e, t, this._db.height, this.id);
if (!calculators) return this.setInvalidInfo("推拉失败"), !1;
for (const e of calculators) {

    const calculators = e.getEdges().filter((e => void 0  ! ==   e[n]));
    s.DebugWarn.assert(1   == =  calculators.length, "只能关联一个Id", "tiansk", "2021-07-28"), s.DebugWarn.assert(void 0  ! ==   calculators[0][n], "没有找到绑定的Id", "tiansk", "2021-07-28");
    const profileFamily = {

        fId: this.id.asInt(),
        id: calculators[0][n]
    };
Object(s.askForGNodeId)(t, profileFamily, e)
}
return !0
}
execute(e, t) {

    const n = this.split(e, t);
    return !!n  &&  this.pullPush(n, t)
}
getDependentProperties() {

    return [this._db.genPropertyId("height"), s.PropertyIdUtil.genId(this._db.getDoc(), this._db.sketchId, Object(s.keyOf)("CALC_Polyx"))]
}
get category() {

    return categoryDiyFeature
}
getSketchId() {

    return this._db.sketchId
}
getSketchIds() {

    return [this._db.sketchId]
}
getSketch() {

    const e = this.getDoc().getElementById(this._db.sketchId);
    return s.DebugWarn.assert(e.category   == =  categorySketch, "sketch does not exist", "tiansk", "2020-01-06"), e
}
getHeight() {

    return this._db.height
}
setHeight(e) {

    this._db.height = e
}
setRegion(e, t) {

    this._db.region = [e, t], this.getParent().markGRepDirty()
}
getGNodesWhenSelected() {

    const e = this.getSketch().getAll(sketchCurve2d).map((e => e.getCurve3d()));
    return [new s.GCurves(e), ...super.getGNodesWhenSelected()]
}
};
dIYFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("d5b1c973-8452-4b83-8556-863e55f7233f", dBDIYFeature)], dIYFeature);
class dBOffsetAndPushGFaceFeature extends dBFeature {

    constructor() {

        super(...arguments), this.height = 100, this.offset = 100, this.gnodeKey = new s.GNodeKey
    }
}
let offsetAndPushGFaceFeature = class extends iFeature {

    init(e, t = 100, n = 600) {

        return this._db.gnodeKey = e, this._db.offset = t, this._db.height = n, this
    }
get category() {

    return b
}
getHeight() {

    return this._db.height
}
getOffset() {

    return this._db.offset
}
execute(e, t) {

    var n;
    const {

        f: calculators
    } = this._db.gnodeKey.getFace(this.getDoc())  ||  {
};
if (!calculators) return this.setInvalidInfo("没有找到面"), !1;
if (1  ! ==   calculators.getWires().length) return this.setInvalidInfo("不能处理带洞的面"), !1;
if (this._db.offset < 1e-6) return this.setInvalidInfo("偏移距离非法"), !1;
const profileFamily = calculators.getParent(),
expr = Symbol("edgeTopoName"),
metaManager = calculators.getWires()[0].getCoedge3ds().map((e => {

    const t = e.getEdge().getFaces().map((e => Object(s.getGNodeIdFromGeo)(e))).sort(((e, t) => e - t)).join("dBNgLightXX"),
    n = e.getCurve();
    return n[expr] = t, n
})),
c = calculators.getSurface(),
l = s.math.MathAlg.CalculateOffset.curve3dsByOffsets(metaManager, -this._db.offset, 0, calculators.getCenterNorm());
if (1  ! ==   l.loops.length  ||  !l.evolution) return this.setInvalidInfo("偏移失败"), !1;
let d = !1;
const u = l.loops[0].map((e => {

    var t;
    const n = null   == =  (t = l.evolution.get(e))  ||  void 0   == =  t ? void 0 : t[0],
    calculators = null  ==  n ? void 0 : n[expr];
    return calculators  ||  (d = !0), e[expr] = calculators, e
}));
if (d) return this.setInvalidInfo("拓扑追踪失败"), !1;
{

    const e = new Map;
    u.forEach((t => {

        let n = e.get(t[expr]);
        if (!n) return n = [t], void e.set(t[expr], n);
        t.getLength() > n[0].getLength() ? n.unshift(t) : n.push(t)
    }));
for (const [, t] of e)
for (let e = 1; e < t.length; e++) t[e][expr] = `${
    t[e][expr]
}^${
e
}`
}
const h = Object(s.getGNodeIdFromGeo)(calculators),
f = Object(s.getTopoNameFromGeo)(calculators),
{

    errorStr: g,
    modifiedShellsMap: categoryNgMolding,
    evolutionMap: categoryNgLightXX
} = s.brep.alg.ShellEdit.addEdges(u, [calculators.getParent()], c);
if (g  ||  !categoryNgLightXX) return this.setInvalidInfo("面划分失败"), !1;
if (d = u.some((e => {

    var t;
    const n = null   == =  (t = categoryNgLightXX.get(e))  ||  void 0   == =  t ? void 0 : t[0];
    if (!n) return !0;
    const calculators = profileFamily.getEdgeByTag(n);
    return !calculators  ||  (calculators[expr] = e[expr], !calculators[expr])
})), d) return this.setInvalidInfo("面划分拓扑追踪失败"), !1;
const categoryExtrudeByGFace = [...null  ! ==   (n = categoryNgMolding.values())  &&  void 0  ! ==   n ? n : []].map((e => {

    var t, n;
    return [...null  ! ==   (t = e.addFaces)  &&  void 0  ! ==   t ? t : [], ...null  ! ==   (n = e.modifiedFaces)  &&  void 0  ! ==   n ? n : []]
})).flat();
if (2  ! ==   categoryExtrudeByGFace.length  ||  "1-2"  ! ==   categoryExtrudeByGFace.map((e => e.getWires().length)).sort().join("-")) return this.setInvalidInfo("面划分失败2"), !1;
let b, v;
1   == =  categoryExtrudeByGFace[0].getWires().length ? (b = categoryExtrudeByGFace[0], v = categoryExtrudeByGFace[1]) : (b = categoryExtrudeByGFace[1], v = categoryExtrudeByGFace[0]), Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id: 0
}, b), Object(s.taggedGNodeIdToGeo)(v, h), Object(s.taggedTopoNameToGeo)(v, f);
const dBSketchForm = pullPushAndReturnSideFaces(b, t, -this.getHeight(), this.id);
if (!dBSketchForm) return this.setInvalidInfo("推拉失败"), !1;
for (const e of dBSketchForm) {

    const n = e.getEdges().map((e => e[expr])).filter((e => e));
    if (1  ! ==   n.length) return this.setInvalidInfo("顶面查找错误"), !1;
    Object(s.askForGNodeId)(t, {

        fId: this.id.asInt(),
        id: n[0]
    }, e)
}
return !0
}
getDependentProperties() {

    return [this._db.genPropertyId("offset"), this._db.genPropertyId("height")]
}
};
offsetAndPushGFaceFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("b94177ae-f4d2-424c-9a33-5fd6a737ff4c", dBOffsetAndPushGFaceFeature)], offsetAndPushGFaceFeature);
class dBExtrudeByGFaceFeature extends dBFeature {

    constructor() {

        super(...arguments), this.height = 100, this.offset = 0, this.gnodeKey = new s.GNodeKey
    }
}
let extrudeByGFaceFeature = class extends iFeature {

    init(e, t = 100) {

        return this._db.gnodeKey = e, this._db.height = t, this
    }
get category() {

    return categoryExtrudeByGFace
}
getHeight() {

    return this._db.height
}
getExtrudeParam() {

    const {

        f: e,
        categoryExtrudeByGFace: t
    } = this._db.gnodeKey.getFace(this.getDoc())  ||  {
};
if (!e) return;
const n = this._db.gnodeKey.getFinalPlane(this.getDoc());
if (!n) return;
const calculators = e.getWires().map((e => e.getCoedge3ds().map((e => {

    const calculators = e.getEdge().getFaces().map((e => Object(s.getGNodeIdFromGeo)(e))).sort(((e, t) => e - t)).join("-");
    let profileFamily = e.getCurve();
    t  &&  (profileFamily = profileFamily.transformed(t));
    const expr = n.getCurve2d(profileFamily);
    return expr.userData = {

        edgeTopoName: calculators
    }, expr
})))),
profileFamily = new s.math.Polygon(calculators.map((e => new s.math.Loop(e))));
return profileFamily.calcArea() < 0  &&  profileFamily.reverse(), {

    plane: n,
    polygon: profileFamily,
    start: this._db.offset,
    end: this._db.offset + this._db.height
}
}
execute(e, t) {

    const n = this.getExtrudeParam();
    if (!n) return this.setInvalidInfo("没有找到面"), !1;
    if (n.start  >=  n.end) return this.setInvalidInfo("拉伸高度必须大于0"), !1;
    const {

        plane: calculators,
        polygon: profileFamily,
        start: expr,
        end: metaManager
    } = n, c = [], l = s.brep.alg.BodyBuilder.extrude(calculators.getCoord(), profileFamily, calculators.getNorm(), expr, metaManager, !1, c), d = c[0];
d.bottomFace.getSurface().reverse(), d.bottomFace.setSameDirWithSurface(!0), d.bottomFace.getWires().forEach((e => e.reverse())), Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id: 0
}, d.bottomFace), Object(s.askForGNodeId)(t, {

fId: this.id.asInt(),
id: 1
}, d.topFace);
const u = [...d.sideFaces.flat(100)],
h = profileFamily.getAllCurves();
for (let e = 0; e < u.length; e++) {

    const n = h[e].userData.edgeTopoName;
    s.DebugWarn.assert(n, "topo track fail", "tiansk", "2021-05-07");
    const calculators = {

        fId: this.id.asInt(),
        id: n
    };
Object(s.askForGNodeId)(t, calculators, u[e])
}
return e.push(l), !0
}
getDependentProperties() {

    const e = [this._db.genPropertyId("height"), this._db.genPropertyId("offset")];
    return s.PropertyIdUtil.addIdToArrIfExist(this.getDoc(), this._db.gnodeKey.eleId, Object(s.keyOf)("CALC_GRep"), e), e
}
};
extrudeByGFaceFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("1e992a8c-8046-46ea-8a35-fd75b94f784c", dBExtrudeByGFaceFeature)], extrudeByGFaceFeature);
class dBEllipsePullPushFeature extends dBFeature {

    constructor() {

        super(...arguments), this.offset = 100, this.height = 100, this.isCircle = !1, this.gnodeKey = new s.GNodeKey
    }
}

function getRectFaceObb(e) {

    if (!(null  ==  e ? void 0 : e.getSurface().isPlane())) return;
    const t = e.calcPolygon(),
    n = t.getAllCurves();
    if (1  ! ==   t.getLoops().length  ||  4  ! ==   n.length  ||  n.some((e => !e.isLine2d()))) return;
    const calculators = n.every(((e, t) => s.math.MathUtil.isNearlyEqual(e.getEndTangent().angleTo(n[(t + 1) % n.length].getStartTangent()), Math.PI / 2)));
    return calculators ? {

        calcMoldingProfileLoop: n[0].getLength(),
        h: n[1].getLength(),
        xDir: n[0].getStartTangent()
    } : void 0
}
let ellipsePullPushFeature = class extends iFeature {

    init(e, t = !1, n = 100) {

        return this._db.gnodeKey = e, this._db.isCircle = t, this._db.offset = n, this
    }
get category() {

    return v
}
getHeight() {

    return this._db.height
}
getIsCircle() {

    return this._db.isCircle
}
execute(e, t) {

    var n;
    const {

        f: calculators
    } = this._db.gnodeKey.getFace(this.getDoc(), e)  ||  {
};
if (!calculators) return this.setInvalidInfo("没有找到目标面"), !1;
const profileFamily = getRectFaceObb(calculators);
if (!profileFamily) return this.setInvalidInfo("face必须为矩形"), !1;
const {

    calcMoldingProfileLoop: expr,
    h: metaManager,
    xDir: c
} = profileFamily, l = calculators.getSurface(), d = calculators.getCentroidPoint(), u = new s.math.Vector2(expr / 2 - this._db.offset, metaManager / 2 - this._db.offset);
if (u.gfaceKeyToCoedgeTags < 1  ||  u.categoryNgLightXX < 1) return this.setInvalidInfo("椭圆太小"), !1;
this._db.isCircle  &&  (u.gfaceKeyToCoedgeTags = Math.min(u.gfaceKeyToCoedgeTags, u.categoryNgLightXX), u.categoryNgLightXX = u.gfaceKeyToCoedgeTags);
l.getCoord().clone().setOrigin(d);
const h = new s.math.Arc2d(new s.math.Coordinate2(l.getUVAt(d), c), u.gfaceKeyToCoedgeTags, u.categoryNgLightXX, !0, [0, 2 * Math.PI]),
f = Object(s.getGNodeIdFromGeo)(calculators),
g = Object(s.getTopoNameFromGeo)(calculators),
{

    errorStr: categoryNgMolding,
    modifiedShellsMap: categoryNgLightXX
} = s.brep.alg.ShellEdit.addEdges([l.getCurve3d(h)], [calculators.getParent()], l);
if (categoryNgMolding) return this.setInvalidInfo("面划分失败"), !1;
const categoryExtrudeByGFace = [...null  ! ==   (n = categoryNgLightXX.values())  &&  void 0  ! ==   n ? n : []].map((e => {

    var t, n;
    return [...null  ! ==   (t = e.addFaces)  &&  void 0  ! ==   t ? t : [], ...null  ! ==   (n = e.modifiedFaces)  &&  void 0  ! ==   n ? n : []]
})).flat();
if (2  ! ==   categoryExtrudeByGFace.length  ||  "1-2"  ! ==   categoryExtrudeByGFace.map((e => e.getWires().length)).sort().join("-")) return this.setInvalidInfo("面划分失败2"), !1;
let b, v;
1   == =  categoryExtrudeByGFace[0].getWires().length ? (b = categoryExtrudeByGFace[0], v = categoryExtrudeByGFace[1]) : (b = categoryExtrudeByGFace[1], v = categoryExtrudeByGFace[0]), Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id: 0
}, b), Object(s.taggedGNodeIdToGeo)(v, f), Object(s.taggedTopoNameToGeo)(v, g);
const dBSketchForm = pullPushAndReturnSideFaces(b, t, -this._db.height, this.id);
return dBSketchForm ? 1  ! ==   dBSketchForm.length ? (this.setInvalidInfo("椭圆推拉异常"), !1) : (Object(s.askForGNodeId)(t, {

    fId: this.id.asInt(),
    id: 1
}, dBSketchForm[0]), !0) : (this.setInvalidInfo("推拉失败"), !1)
}
getDependentProperties() {

    return [this._db.genPropertyId("isCircle"), this._db.genPropertyId("height"), this._db.genPropertyId("offset")]
}
};

function wallSdkSortPt(e, t) {

    return s.math.MathUtil.isNearlyEqual(e.categoryNgLightXX, t.categoryNgLightXX) ? e.gfaceKeyToCoedgeTags - t.gfaceKeyToCoedgeTags : e.categoryNgLightXX - t.categoryNgLightXX
}

function wallSdkSortCurves(e) {

    let t, n = -1,
    calculators = Number.MAX_VALUE;
    const profileFamily = s.math.Vector2.dBSketchBase();
    e.forEach(((e, expr) => {

        const metaManager = profileFamily.angleTo(e.getStartTangent());
        s.math.MathUtil.isNearlyEqual(metaManager, calculators) ? wallSdkSortPt(e.getStartPt(), t) < 0  &&  (calculators = metaManager, n = expr, t = e.getStartPt()) : metaManager < calculators  &&  (calculators = metaManager, n = expr, t = e.getStartPt())
    }));
const expr = e.slice(n);
return n > 0  &&  expr.push(...e.slice(0, n)), expr
}

function Vn(e, t, n, calculators) {

    let profileFamily;
    try {

        profileFamily = s.brep.alg.BodyEdit.boolean(e.clone(), t.clone(), s.math.MathAlg.Bool2dType.intersect)
    } catch (n) {

    return void(calculators  &&  (console.error(n), s.math.Log.e([e, t], "布尔交异常")))
}
const {

    bodies: expr,
    facesMap: metaManager
} = profileFamily, c = new RegExp("^[0-9]+$");
expr.filter((e => !c.test(e.tag))).forEach(((t, n) => {

    t.tag = 0   == =  n ? "" + e.tag : `${
        e.tag
    }.${
    n
}`
}));
const l = new Map;
metaManager.faceSources.forEach(((e, t) => {

    e.forEach((e => {

        let n = l.get(e);
        n  ||  (n = new Set, l.set(e, n)), n.add(t)
    }))
}));
for (const [e, t] of l) {

    const calculators = n.get(e.tag);
    [...t].map((e => {

        let t = e.calcPolygon().getLoops()[0].getAllCurves();
        return t = wallSdkSortCurves([...t]), {

            f: e,
            pt: t[0].getStartPt()
        }
})).sort(((e, t) => wallSdkSortPt(e.pt, t.pt))).forEach((({

f: t
}, profileFamily) => {

0   == =  profileFamily ? (t.tag = e.tag, t.tag.startsWith("s")  &&  (t.tag = `${
    t.getParent().tag
}>${
t.tag
}`)) : t.tag = `${
e.tag
}.${
profileFamily
}`, calculators  &&  n.set(t.tag, calculators)
}))
}
return expr
}

function Yn(e, t) {

    const n = e.getFaces().filter((e => !e.getSurface().isPlane()  ||  s.math.MathUtil.isNearlyBigger(e.getCenterNorm().dot(s.math.Vector3.calcLightXXProfile(-1)), 0))),
    calculators = new s.math.Plane(s.math.Coordinate3.XOZ()),
    profileFamily = n.map((e => e.getWires().map((e => e.getCoedge3ds().map((e => calculators.getCurve2d(e.getCurve()))))).map((e => new s.math.Loop(e))))),
    expr = profileFamily.map((e => new s.math.Polygon(e))),
    metaManager = s.math.MathAlg.BoolOperate2d.union(expr.map((e => e.calcArea() > 0 ? e : e.reverse()))),
    c = s.math.MathAlg.BoolOperate2d.intersect([t, metaManager]);
    return c.isEmpty()  ||  c.calcArea() < 1 ? "remove" : s.math.MathUtil.isNearlyEqual(c.calcArea(), metaManager.calcArea(), 1) ? "stay" : "bool"
}

function getHideFaces(e, t) {

    const n = [];
    return e.getAllElementsByCtor(ngFaceContinuous).forEach((e => {

        e.getGFaceKeys().forEach((e => {

            if ("number"  ==  typeof e.id) n.push([e.eleId.asInt(), e.id]);
            else {

                const t = function(e) {

                    if (e.startsWith("~")) return e.split(/[|~.]/).filter((e => e)).map((e => e.split("@")[0])).map((e => Number.parseInt(e, 10)))
                }(e.id);
            (null  ==  t ? void 0 : t.length)  &&  n.push(t)
        }
}))
})), e.getAllElementsByCtor(s.Instance).forEach((e => {

const t = e.getInstanceDoc();
if (!t) return;
const calculators = getHideFaces(t, e.id.asInt());
n.push(...calculators)
})), void 0  ! ==   t  &&  n.forEach((e => e.unshift(t))), n
}
ellipsePullPushFeature = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("f73a29c1-62ef-4108-8e86-a60881cf43cb", dBEllipsePullPushFeature)], ellipsePullPushFeature);
var Xn = n("wElP");
const uuidForPpPanelStore = "3e7f6d33-f918-452c-a39e-80ca9deb10b4",
eN_PROPERTY_PANEL_ROTATE_TYPE = "ddc8aaa2-1b65-4321-8393-373b42f666db",
eN_PROPERTY_PANEL_FLOOR_HEIGHT_TYPE = "50d79791-9295-4b47-896e-2f85efc4a4f0",
eN_PROPERTY_PANEL_LR_MOLDING_TYPE = "3c8b472e-f452-4bdc-a398-74c4047eddcc";
var eN_UNITS_TYPE, eN_PROPERTY_PANEL_ITEM_TYPE;

function $n(e, t) {

    var n;
    return null   == =  (n = e.getDoc().getAllElementsByCtor(expr.SlaveExpressionElement).find((n => {

        var calculators;
        return n.getExpression().getIdentifiers().includes(e.name)  &&  (null   == =  (calculators = n.getMaster())  ||  void 0   == =  calculators ? void 0 : calculators.category)   == =  t  &&  "visible"   == =  n.getMasterPropertyName()
    })))  ||  void 0   == =  n ? void 0 : n.getMasterId().asInt()
}

function Qn(e) {

    if (e.variableType   == =  expr.EN_VARIABLE_TYPE.CUSTOM_VARIABLE  &&  (e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER)) return e.unit  ||  eN_UNITS_TYPE.MILLIMETER
}

function eo(e, t, n, calculators, profileFamily, metaManager, s) {

    if (!n.title.includes("#")) throw new Error("参数配置错误");
    const c = e.getElementById(Number.parseInt(n.key, 10));
    if (!(c instanceof expr.VariableElement)  ||  c.invalidInfo) return [];
    const l = c.variableType   == =  expr.EN_VARIABLE_TYPE.MIDDLE_VARIABLE  ||  c.variableType   == =  expr.EN_VARIABLE_TYPE.MESURE_VARIABLE  ||  c.limitType   == =  expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION,
    d = {

        level: profileFamily,
        type: c.valueType,
        value: c.statementValue,
        refParentVariable: metaManager  &&  metaManager.has(c.name) ? metaManager.get(c.name) : void 0,
        readonly: l,
        eId: c.id.asInt(),
        reactKey: n.key,
        name: c.name,
        moldingId: $n(c, categoryNgMolding),
        slotId: $n(c, categoryNgLightXX),
        friendlyName: c.friendlyName,
        description: c.description,
        unit: Qn(c),
        minMax: c.minMaxValue,
        options: c.options,
        step: c.step,
        variableType: c.variableType,
        limitType: c.limitType,
        onEnter: l ? void 0 : (n, profileFamily) => {

            const metaManager = {
            },
        s = e.getElementById(Number.parseInt(n.eId.toString(), 10));
        return s instanceof expr.VariableElement  &&  (metaManager[s.name] = profileFamily), calculators(e.getUUID(), t, metaManager)
    }
},
u = [d];
if (!(n.isHighLevelMtl  ||  s  ||  c.valueType  ! ==   expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL  &&  c.valueType  ! ==   expr.EN_VARIABLE_VALUE_TYPE.PROFILE)) {

    const e = {

        type: eN_PROPERTY_PANEL_ITEM_TYPE.LABEL,
        value: c.friendlyName,
        reactKey: c.id + "-label",
        level: profileFamily
    };
u.unshift(e)
}
return u
}

function to(e, t) {

    var n, calculators;
    if (t > 2) return;
    if (t < 2) return void(null   == =  (n = e.children)  ||  void 0   == =  n  ||  n.forEach((e => to(e, t + 1))));
    if (!(null   == =  (calculators = e.children)  ||  void 0   == =  calculators ? void 0 : calculators.length)) return;
    const profileFamily = e.children;
    for (let e = 0; e < profileFamily.length - 1; e++) {

        const t = profileFamily[e],
        n = profileFamily[e + 1];
        n.visibleVariable  &&  t.title.endsWith("#" + n.visibleVariable)  &&  profileFamily.splice(e, 1)
    }
}

function no(e, t, n) {

    var calculators, profileFamily, metaManager;
    if (n > 2) return;
    if (n < 2) return void(null   == =  (calculators = t.children)  ||  void 0   == =  calculators  ||  calculators.forEach((t => no(e, t, n + 1))));
    if (!(null   == =  (profileFamily = t.children)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.length)) return;
    const s = t.children;
    for (let n = 0; n < s.length; n++) {

        const calculators = s[n];
        !calculators.visibleVariable  &&  (null   == =  (metaManager = calculators.children)  ||  void 0   == =  metaManager ? void 0 : metaManager.length)  &&  calculators.children.every((t => {

            const n = e.getElementById(Number.parseInt(t.key, 10));
            return (null  ==  n ? void 0 : n.valueType)   == =  expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL
        }))  &&  (t.children.splice(n, 1, ...calculators.children.map((t => {

        t.isHighLevelMtl = !0;
        return {

            title: e.getElementById(Number.parseInt(t.key, 10)).friendlyName,
            key: "-." + t.key,
            children: [t]
        }
}))), n  +=  calculators.children.length - 1)
}
}

function oo(e, t, n, calculators) {

    var profileFamily, metaManager;
    if (calculators > 2) return;
    if (calculators < 2) return void(null   == =  (profileFamily = n.children)  ||  void 0   == =  profileFamily  ||  profileFamily.forEach((n => oo(e, t, n, calculators + 1))));
    if (!(null   == =  (metaManager = n.children)  ||  void 0   == =  metaManager ? void 0 : metaManager.length)) return;
    const s = n.children;
    for (let calculators = 0; calculators < s.length; calculators++) {

        const profileFamily = s[calculators];
        if (profileFamily.key.startsWith("0")  ||  profileFamily.key.startsWith("-")) continue;
        const metaManager = t.getElementById(Number.parseInt(profileFamily.key, 10));
        (null  ==  metaManager ? void 0 : metaManager.valueType)   == =  expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL  &&  (profileFamily.isHighLevelMtl = !e.has(metaManager.name), n.children.splice(calculators, 1, {

            title: metaManager.friendlyName,
            key: e.has(metaManager.name) ? "--" + profileFamily.key : "-." + profileFamily.key,
            children: [profileFamily]
        }))
}
}

function ro(e, t) {

    if (!e) return !1;
    const n = e.getAllElementsByCtor(ngFaceContinuous).find((n => {

        const calculators = expr.SlaveExpressionElementUtil.getExpressionElement(e, n.getDecoratorId(), "materialId");
        if (calculators) {

            const e = calculators.getExpression().getIdentifiers();
            return 1   == =  e.length  &&  e[0]   == =  t
        }
    return !1
}));
return !!n  ||  !!e.getAllElementsByCtor(s.Instance).find((n => Object.keys(n.getInstanceParams()).find((calculators => {

    var profileFamily;
    const metaManager = null   == =  (profileFamily = expr.SlaveExpressionElementUtil.getExpressionElement(e, n.id, Object(s.keyOf)("paramIdToStatement"), calculators))  ||  void 0   == =  profileFamily ? void 0 : profileFamily.getExpression().getIdentifiers();
    return 1   == =  (null  ==  metaManager ? void 0 : metaManager.length)  &&  metaManager[0]   == =  t  &&  ro(n.getInstanceDoc(), calculators)
}))))
}

function ao(e) {

    const t = e.getAllElementsByCtor(expr.VariableElement).filter((t => t.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL  &&  ro(e, t.name))).map((e => e.name));
    return new Set(t)
}

function checkWallVariableByName(e) {

    return !/^wall[ADHL][0-9]*$/.test(e)  &&  !/^wallCH[0-9]*$/.test(e)
}

function addPrefixForBrepTags(e, t, n, calculators) {

    if (function(e, t, n, calculators) {

        const profileFamily = [];
        null  ==  n  ||  n.forEach((e => e.eId  &&  profileFamily.push(e.eId)));
        for (const e of t) e.shells.forEach((t => {

            t.getFaces().forEach((t => {

                const n = t.tag.lastIndexOf(">");
                if (n < 0) return;
                const expr = t.tag.substring(n + 1),
                metaManager = Number.parseInt(expr, 10),
                s = [...profileFamily, e.eId, metaManager].join("-");
                (null  ==  calculators ? void 0 : calculators.has(s))  &&  (t.pmHide = !0)
            }))
    }))
}(0, t, n, calculators), !(null  ==  n ? void 0 : n.length)) return;
const profileFamily = n.map((e => [e.eId, e.idx].join("@"))).join("|") + "|";
for (const e of t) {

    e.shells.forEach((e => {

        e.tag = profileFamily + e.tag, e.getFaces().forEach((e => {

            e.tag = profileFamily + e.tag, e.getCoedge3ds().forEach((e => {

                e.tag = profileFamily + e.tag
            }))
    })), e.getEdges().forEach((t => {

    e.replaceEdgeTag(t.tag, profileFamily + t.tag)
}))
}));
const t = [...e.materials.keys()];
for (const n of t) {

    if (""   == =  n) continue;
    const t = e.materials.get(n);
    e.materials.delete(n), e.materials.set(profileFamily + n, t)
}
}
}

function co(e) {

    let t;
    return [...e.getParamIdToStatement().keys()].forEach((n => {

        var calculators;
        const profileFamily = null   == =  (calculators = expr.SlaveExpressionElementUtil.getExpressionElement(e.getDoc(), e.id, Object(s.keyOf)("paramIdToStatement"), n))  ||  void 0   == =  calculators ? void 0 : calculators.getExpression().getIdentifiers();
        (null  ==  profileFamily ? void 0 : profileFamily.length)  &&  (t  ||  (t = new Map), t.set(n, profileFamily))
    })), t
}(function(e) {

e.MILLIMETER = "MILLIMETER", e.PIECES = "PIECES"
})(eN_UNITS_TYPE  ||  (eN_UNITS_TYPE = {
})),
function(e) {

    e.FLOAT = "FLOAT", e.LABEL = "label", e.INTEGER = "INTEGER", e.STRING = "STRING", e.BOOLEAN = "BOOLEAN", e.MATERIIAL = "MATERIIAL", e.PROFILE = "PROFILE"
}(eN_PROPERTY_PANEL_ITEM_TYPE  ||  (eN_PROPERTY_PANEL_ITEM_TYPE = {
}));
const jSON_DATA_KEY_INSTANCE_REPLACEABLE = "tagReplaceable",
jSON_DATA_KEY_INSTANCE_REPLACE_TYPE = "tagReplaceableType",
eN_PROPERTY_PANEL_DEFAULT_BASE_VARIABLE_KEY = "-3",
eN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY = "-subpart",
eN_PROPERTY_TREE_NODE_DEEP_MAX = 4;

function checkTreeDataMeaningful(e) {

    let t = 0;
    return e  &&  e.children  &&  e.children.length > 0  &&  e.children.forEach((e => {

        e  &&  e.children  &&  e.children.length > 0  &&  e.children.forEach((e => {

            e  &&  "基础参数"  ! ==   e.title  &&  e.children  &&  e.children.length > 0  &&  (t  +=  e.children.length)
        }))
})), t > 0
}

function yo(e) {

    return "backdrop_ceiling"   == =  e
}

function mo(e) {

    return "backdrop_door"   == =  e  ||  "backdrop_window"   == =  e
}

function bo(e) {

    return "backgroundWall"   == =  e  ||  "backdrop_backgroundWall"   == =  e
}

function vo(e, t, n) {

    const calculators = [],
    profileFamily = [],
    s = [],
    c = [],
    l = [{

            key: "-101",
            title: "宽"
        }, {

        key: "-102",
        title: "深"
    }, {

    key: "-103",
    title: "高"
}, {

key: "-104",
title: "离地高度"
}, {

key: "-105",
title: "离墙距离"
}, {

key: "-106",
title: "轴向旋转"
}],
d = [{

        title: "材质",
        key: "-5",
        children: s
    }, {

    title: "轮廓",
    key: "-6",
    children: c
}],
u = {

    title: "root",
    key: "0",
    children: [{

            title: "参数设置",
            key: "-1",
            children: [{

                    title: "基础参数",
                    key: eN_PROPERTY_PANEL_DEFAULT_BASE_VARIABLE_KEY,
                    children: calculators
                }, {

                title: "高级参数",
                key: "-4",
                children: profileFamily
            }]
}, {

title: "风格设置",
key: "-2",
children: d
}]
};
if (t) {

    const e = metaManager.MetaManager.instance().getBuildingProductMeta(t);
    e  &&  e.name  &&  (u.title = e.name)
}
const h = e.getAllElementsByCtor(expr.VariableElement).filter((e => e.variableType  ! ==   expr.EN_VARIABLE_TYPE.MIDDLE_VARIABLE  &&  e.variableType  ! ==   expr.EN_VARIABLE_TYPE.MESURE_VARIABLE  &&  e.limitType  ! ==   expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION));
if (h) {

    let e = [],
    t = [];
    yo(n) ? (e = h.filter((e => "下吊高度"   == =  e.friendlyName  ||  "下吊面宽度"   == =  e.friendlyName)), t = h.filter((e => (e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER)  &&  "下吊高度"  ! ==   e.friendlyName  &&  "下吊面宽度"  ! ==   e.friendlyName))) : bo(n) ? t = h.filter((e => (e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER)  &&  "dBSketch"  ! ==   e.name  &&  "sweepAlongFaceWires"  ! ==   e.name  &&  "eN_SKETCH_MODE"  ! ==   e.name  &&  "离地高度"  ! ==   e.friendlyName  &&  "离墙距离"  ! ==   e.friendlyName  &&  "轴向旋转"  ! ==   e.friendlyName)) : mo(n) ? (e = h.filter((e => "dBSketch"   == =  e.name  ||  "sweepAlongFaceWires"   == =  e.name  ||  "eN_SKETCH_MODE"   == =  e.name)), t = h.filter((e => (e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER)  &&  "dBSketch"  ! ==   e.name  &&  "sweepAlongFaceWires"  ! ==   e.name  &&  "eN_SKETCH_MODE"  ! ==   e.name  &&  "ld"  ! ==   e.name  &&  checkWallVariableByName(e.name)))) : (e = h.filter((e => "dBSketch"   == =  e.name  ||  "sweepAlongFaceWires"   == =  e.name  ||  "eN_SKETCH_MODE"   == =  e.name)), t = h.filter((e => (e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT  ||  e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER)  &&  "dBSketch"  ! ==   e.name  &&  "sweepAlongFaceWires"  ! ==   e.name  &&  "eN_SKETCH_MODE"  ! ==   e.name)));
    const metaManager = h.filter((e => e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL)),
    d = h.filter((e => e.valueType   == =  expr.EN_VARIABLE_VALUE_TYPE.PROFILE));
    bo(n) ? l.forEach((e => {

        calculators.push({

            key: e.key,
            title: e.title
        })
})) : (e  &&  e.length > 0  &&  e.forEach((e => {

e  &&  calculators.push({

    key: "" + e.id.asInt(),
    title: `${
        e.friendlyName
    }#${
    e.name
}`
})
})), mo(n)  &&  calculators.push({

key: "-1001",
title: "离地高度",
isFloorHeight: !0
})), t  &&  t.length > 0  &&  t.forEach((e => {

e  &&  profileFamily.push({

    key: "" + e.id.asInt(),
    title: `${
        e.friendlyName
    }#${
    e.name
}`
})
})), metaManager  &&  metaManager.length > 0  &&  metaManager.forEach((e => {

e  &&  s.push({

    key: "" + e.id.asInt(),
    title: `${
        e.friendlyName
    }#${
    e.name
}`
})
})), d  &&  d.length > 0  &&  d.forEach((e => {

e  &&  c.push({

    key: "" + e.id.asInt(),
    title: `${
        e.friendlyName
    }#${
    e.name
}`
})
}))
}
return yo(n)  &&  d.shift(), u
}

function To(e, t, n) {

    if (!mo(n)) return;
    const calculators = [];
    if (mo(n) ? t.getAllElementsByCtor(winSubPart).filter((e => e.isElementVisible())).forEach((e => calculators.push(e))) : t.getAllElementsByCtor(s.Instance).filter((e => e.isElementVisible()  &&  !!e.db.getJsonData(jSON_DATA_KEY_INSTANCE_REPLACEABLE))).forEach((e => calculators.push(e))), calculators.length > 0) {

        const t = {

            title: "样式",
            key: eN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY,
            children: []
        };
    if (calculators.forEach((e => {

        let n = "" + e.id.asInt();
        const calculators = metaManager.MetaManager.instance().getBuildingProductMeta(e.getSeekId());
        calculators  &&  calculators.name  &&  (n = calculators.name), t.children.push({

            key: "" + e.id.asInt(),
            title: n
        })
})), e.children  &&  e.children.length > 1) {

const n = e.children[1];
n  &&  (n.children  ||  (n.children = []), n.children.length > 0  &&  n.children[0].key   == =  eN_PROPERTY_PANEL_DEFAULT_SUBPART_KEY ? n.children[0] = t : n.children.unshift(t))
}
}
}

function getTreeDataForUI(e, t, n, calculators = !1, profileFamily = !1) {

    if (!calculators) {

        const n = s.DataStoreElement.getDataStoreElementByUUID(e, uuidForPpPanelStore);
        if (n) {

            const calculators = n.db.getJsonData("treeDataForUI");
            if (calculators  &&  checkTreeDataMeaningful(calculators)) return profileFamily  &&  To(calculators, e, t), calculators
        }
}
const expr = vo(e, n, t);
return profileFamily  &&  To(expr, e, t), expr
}
const eN_PROPERTY_PANEL_WIN_SUB_PART_TYPE = "WIN_SUB_PART",
eN_PROPERTY_PANEL_CONTENT_TYPE = "CONTENT_PART";

function xo(e) {

    if (e.children  &&  e.children.length > 0)
    for (const t of e.children) {

        const e = t;
        e  &&  ("dBSketch"   == =  e.name ? e.friendlyName = "长" : "sweepAlongFaceWires"   == =  e.name ? e.friendlyName = "宽" : "eN_SKETCH_MODE"   == =  e.name  &&  (e.friendlyName = "高")), xo(t)
    }
}

function So(e, t) {

    if (e.children  &&  e.children.length > 0)
    for (let n = e.children.length - 1; n > -1; n--) {

        const calculators = e.children[n],
        profileFamily = calculators;
        profileFamily  &&  (t.names  &&  t.names.indexOf(profileFamily.name) > -1  ||  t.types  &&  t.types.indexOf(profileFamily.type) > -1)  &&  e.children.splice(n, 1), So(calculators, t)
    }
}

function Io(e, t) {

    if (e.children  &&  e.children.length > 0)
    for (let n = e.children.length - 1; n > -1; n--) {

        const calculators = e.children[n];
        calculators  &&  (calculators.refParentVariable  ||  t  &&  (calculators.type   == =  expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL  ||  calculators.type   == =  eN_PROPERTY_PANEL_CONTENT_TYPE  ||  calculators.type   == =  eN_PROPERTY_PANEL_WIN_SUB_PART_TYPE)  &&  calculators.limitType   == =  expr.EN_VARIABLE_LIMIT_TYPE.FIXED)  &&  "dBSketch"  ! ==   calculators.name  &&  "sweepAlongFaceWires"  ! ==   calculators.name  &&  "eN_SKETCH_MODE"  ! ==   calculators.name  &&  e.children.splice(n, 1)
    }
}

function Po(e, t, n, calculators, profileFamily, metaManager, s, c) {

    var l, d, u;
    let h;
    if (e.isRotateBtn) {

        const t = {

            type: eN_PROPERTY_PANEL_ROTATE_TYPE,
            value: 0,
            eId: 0,
            reactKey: e.key,
            name: "",
            level: metaManager,
            limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
            onEnter: (e, t) => 0
        };
    h = [t]
} else if (e.isFloorHeight) {

const t = {

    type: eN_PROPERTY_PANEL_FLOOR_HEIGHT_TYPE,
    value: 0,
    eId: 0,
    reactKey: e.key,
    name: "",
    friendlyName: "离地高度",
    level: metaManager,
    limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
    onEnter: (e, t) => 0
};
h = [t]
} else if ("molding"   == =  e.customType) {

const t = {

    title: "样式",
    level: metaManager,
    reactKey: "lr-" + e.key,
    children: [{

            type: eN_PROPERTY_PANEL_LR_MOLDING_TYPE,
            value: 0,
            eId: 0,
            reactKey: e.key,
            name: "",
            level: metaManager,
            limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
            onEnter: (e, t) => 0
        }]
};
h = [t]
} else if (e.key.startsWith("0")  ||  e.key.startsWith("-"))
if (4   == =  metaManager) {

    const t = {

        type: eN_PROPERTY_PANEL_ITEM_TYPE.LABEL,
        value: e.title,
        reactKey: e.key,
        level: metaManager
    };
h = [t]
} else {

let u;
const f = expr.getAllVariables(t);
let g, categoryNgLightXX = !0;
if (3   == =  metaManager) {

    const metaManager = f[e.visibleVariable  ||  ""];
    if (metaManager  &&  metaManager.variableType   == =  expr.EN_VARIABLE_TYPE.MIDDLE_VARIABLE  &&  !1   == =  metaManager.statementValue) return;
    if (metaManager  &&  metaManager.variableType  ! ==   expr.EN_VARIABLE_TYPE.MIDDLE_VARIABLE) {

        const e = `${
            metaManager.friendlyName
        }#${
        metaManager.name
    }`,
calculators = "" + metaManager.id.asInt();
g = null   == =  (l = eo(t, n, {

    title: e,
    key: calculators
}, profileFamily, 4, s, c))  ||  void 0   == =  l ? void 0 : l[0], categoryNgLightXX = !!metaManager.statementValue
}
const h = {
},
categoryExtrudeByGFace = new Set;
null   == =  (d = e.children)  ||  void 0   == =  d  ||  d.forEach((e => {

    const t = e.title.slice(e.title.indexOf("#") + 1);
    if (t) {

        const e = calculators.get(t);
        if (void 0  ! ==   e) {

            const n = $n(f[t], categoryNgMolding);
            void 0  ! ==   n  &&  categoryExtrudeByGFace.add(n), h[t] = e
        }
}
})), u = () => profileFamily(t.getUUID(), n, h, {

resetMoldingIds: [...categoryExtrudeByGFace]
})
}
const categoryExtrudeByGFace = {

    title: e.title,
    version: e.version,
    level: metaManager,
    reactKey: e.key,
    rightTitle: u ? "恢复默认" : void 0,
    onRightTitleClick: u,
    children: []
};
if (h = [categoryExtrudeByGFace], g  &&  (categoryExtrudeByGFace.boolInputData = g, !categoryNgLightXX)) return delete categoryExtrudeByGFace.rightTitle, delete categoryExtrudeByGFace.onRightTitleClick, h
}
else h = eo(t, n, e, profileFamily, metaManager, s, c);
return (null   == =  (u = e.children)  ||  void 0   == =  u ? void 0 : u.length)  &&  (e.isRotateBtn  ||  (h[0].children = []), e.children.forEach((e => {

    const expr = Po(e, t, n, calculators, profileFamily, metaManager + 1, s, c);
    expr  &&  h[0].children.push(...expr)
}))), h
}

function generatePpPanelSetting(e, t, n, calculators, profileFamily) {

    var metaManager, c;
    let l, d;
    if ("backdrop_ceiling"   == =  (null  ==  profileFamily ? void 0 : profileFamily.pmEnvType)) {

        const t = s.DataStoreElement.getDataStoreElementByUUID(e, uuidForPpPanelStore);
        if (!t) return;
        l = t.db.getJsonData("treeDataForUI")
    } else l = Object(Xn.getTreeDataForUI)(e, null  ==  profileFamily ? void 0 : profileFamily.pmEnvType, null  ==  profileFamily ? void 0 : profileFamily.seekId);
if (!l) return;
const u = s.DataStoreElement.getDataStoreElementByUUID(e, uuidForPpPanelStore);
u  &&  u.db ? (d = u.db.getJsonData("version"), d = d ? Number.parseInt(d, 10) : 0) : d = 0, l = JSON.parse(JSON.stringify(l)), l.version = d, to(l, 1), d < 2  &&  (null  ==  profileFamily ? void 0 : profileFamily.upgradeMtlNode)  &&  no(e, l, 1);
oo(ao(e), e, l, 1);
let h, f = new Map;
if (n instanceof Map) f = n;
else {

    const e = Object(s.unzipDocFile)(n);
    null   == =  (metaManager = null  ==  e ? void 0 : e.doc)  ||  void 0   == =  metaManager  ||  metaManager.forEach((e => {

        var t, n;
        "VariableElement"   == =  e._ctor_  &&  e.variableType  ! ==   expr.EN_VARIABLE_TYPE.MIDDLE_VARIABLE  &&  e.variableType  ! ==   expr.EN_VARIABLE_TYPE.MESURE_VARIABLE  &&  e.limitType  ! ==   expr.EN_VARIABLE_LIMIT_TYPE.EXPRESSION  &&  (null   == =  (t = e.expression)  ||  void 0   == =  t ? void 0 : t.statement)  &&  (null   == =  (n = e.expression)  ||  void 0   == =  n ? void 0 : n.type)  &&  (e.expression.type   == =  expr.EN_VARIABLE_VALUE_TYPE.FLOAT ? f.set(e.name, Number.parseFloat(e.expression.statement)) : e.expression.type   == =  expr.EN_VARIABLE_VALUE_TYPE.INTEGER ? f.set(e.name, Number.parseInt(e.expression.statement, 10)) : e.expression.type   == =  expr.EN_VARIABLE_VALUE_TYPE.BOOLEAN ? f.set(e.name, "true"   == =  e.expression.statement.trim()) : f.set(e.name, e.expression.statement))
    }))
}(null  ==  profileFamily ? void 0 : profileFamily.parentInstance)  &&  (h = co(null  ==  profileFamily ? void 0 : profileFamily.parentInstance)), (null  ==  profileFamily ? void 0 : profileFamily.deleteBaseVariable)  &&  function(e) {

if (e.children  &&  e.children.length > 0) {

    const t = e.children[0];
    if (t.children  &&  t.children.length > 0) {

        const e = t.children.findIndex((e => "基础参数"   == =  e.title));
        e > -1  &&  t.children.splice(e, 1)
    }
}
}(l);
const g = null   == =  (c = Po(l, e, t, f, calculators, 1, h, null  ==  profileFamily ? void 0 : profileFamily.skipInputDataLabel))  ||  void 0   == =  c ? void 0 : c[0];
return (null  ==  profileFamily ? void 0 : profileFamily.addContent)  &&  function(e, t, n, calculators) {

    var profileFamily, metaManager;
    const c = e.getAllElementsByCtor(s.Content).filter((e => e.isElementVisible()));
    if (!c.length  ||  !(null   == =  (metaManager = null   == =  (profileFamily = null  ==  n ? void 0 : n.children)  ||  void 0   == =  profileFamily ? void 0 : profileFamily[0])  ||  void 0   == =  metaManager ? void 0 : metaManager.children)) return;
    const l = {

        title: "3D模型",
        level: 3,
        reactKey: "content",
        children: []
    };
n.children[1].children.unshift(l), c.forEach((n => {

    const profileFamily = "##" + n.id.asInt(),
    metaManager = {

        level: 4,
        type: eN_PROPERTY_PANEL_CONTENT_TYPE,
        value: n.getSeekId(),
        eId: n.id.asInt(),
        reactKey: profileFamily,
        name: profileFamily,
        friendlyName: "3D模型",
        limitType: n.db.getJsonData(Xn.JSON_DATA_KEY_INSTANCE_REPLACE_TYPE)  ||  expr.EN_VARIABLE_LIMIT_TYPE.NONE,
        description: "",
        onEnter: (n, profileFamily) => {

            if ("string"  !=  typeof profileFamily) return !1;
            const expr = {
            };
        return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
    }
};
l.children.push(metaManager)
}))
}(e, t, g, calculators), ((null  ==  profileFamily ? void 0 : profileFamily.addSubInstance)  ||  (null  ==  profileFamily ? void 0 : profileFamily.addWinSubPart))  &&  function(e, t, n, calculators, profileFamily, metaManager, c) {

var l, d;
const u = [];
if (metaManager  &&  e.getAllElementsByCtor(Xn.WinSubPart).filter((e => e.isElementVisible())).forEach((e => u.push(e))), profileFamily  &&  e.getAllElementsByCtor(s.Instance).filter((e => e.isElementVisible()  &&  !!e.db.getJsonData(Xn.JSON_DATA_KEY_INSTANCE_REPLACEABLE)  &&  (!c  ||  c(e.getSeekId())))).forEach((e => u.push(e))), !u.length  ||  !(null   == =  (d = null   == =  (l = null  ==  n ? void 0 : n.children)  ||  void 0   == =  l ? void 0 : l[0])  ||  void 0   == =  d ? void 0 : d.children)) return;
const h = {

    title: "子部件",
    level: 3,
    reactKey: "subpart",
    children: []
};
n.children[1].children.unshift(h), u.forEach((n => {

    const profileFamily = "##" + n.id.asInt(),
    metaManager = {

        level: 4,
        type: eN_PROPERTY_PANEL_WIN_SUB_PART_TYPE,
        value: n.getSeekId(),
        eId: n.id.asInt(),
        reactKey: profileFamily,
        name: profileFamily,
        friendlyName: "子部件",
        limitType: n.db.getJsonData(Xn.JSON_DATA_KEY_INSTANCE_REPLACE_TYPE)  ||  expr.EN_VARIABLE_LIMIT_TYPE.NONE,
        description: "",
        onEnter: (n, profileFamily) => {

            if ("string"  !=  typeof profileFamily) return !1;
            const expr = {
            };
        return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
    }
};
h.children.push(metaManager)
}))
}(e, t, g, calculators, null  ==  profileFamily ? void 0 : profileFamily.addSubInstance, null  ==  profileFamily ? void 0 : profileFamily.addWinSubPart, null  ==  profileFamily ? void 0 : profileFamily.instanceFilter), (null  ==  profileFamily ? void 0 : profileFamily.removeNodes)  &&  So(g, null  ==  profileFamily ? void 0 : profileFamily.removeNodes),
function(e, t) {

    if (e.children  &&  e.children.length > 0)
    for (let n = e.children.length - 1; n > -1; n--) {

        const calculators = e.children[n];
        if (calculators.children  &&  calculators.children.length > 0)
        for (let e = calculators.children.length - 1; e > -1; e--) {

            const n = calculators.children[e];
            Io(n, t), n  &&  n.boolInputData  ||  n.children  &&  0  ! ==   n.children.length  ||  calculators.children.splice(e, 1)
        }
    calculators.children  &&  0  ! ==   calculators.children.length  ||  e.children.splice(n, 1)
}
}(g, null  ==  profileFamily ? void 0 : profileFamily.filterLimitFixed), (null  ==  profileFamily ? void 0 : profileFamily.sortBaseVariable)  &&  function(e) {

const t = {

    dBSketch: 0,
    sweepAlongFaceWires: 1,
    eN_SKETCH_MODE: 2
};
if (e.children  &&  e.children.length > 0) {

    const n = e.children[0];
    if (n.children  &&  n.children.length > 0) {

        const e = n.children[0];
        e.children  &&  e.children.length > 0  &&  e.children.sort(((e, n) => {

            var calculators, profileFamily;
            const expr = n;
            return e  &&  expr ? (null  ! ==   (calculators = t[e.name])  &&  void 0  ! ==   calculators ? calculators : 10) - (null  ! ==   (profileFamily = t[expr.name])  &&  void 0  ! ==   profileFamily ? profileFamily : 10) : 0
        }))
}
}
}(g), (null  ==  profileFamily ? void 0 : profileFamily.useLengthMode)  &&  xo(g), g
}

function getContentInitialVariables(e) {

    const t = {

        dBSketch: e.getxSize(),
        sweepAlongFaceWires: e.getySize(),
        eN_SKETCH_MODE: e.getzSize()
    },
n = metaManager.MetaManager.instance().getBuildingProductMeta(e.getSeekId());
if (n  &&  n.XLength  &&  n.YLength  &&  n.ZLength) {

    const e = Math.round(1e3 * n.XLength.toFixed(6)),
    calculators = Math.round(1e3 * n.YLength.toFixed(6)),
    profileFamily = Math.round(1e3 * n.ZLength.toFixed(6));
    t.dBSketch = e, t.sweepAlongFaceWires = calculators, t.eN_SKETCH_MODE = profileFamily
}
return t
}

function generateContentPpPanelSetting(e, t, n, calculators, profileFamily) {

    var c, l, d;
    let u = "";
    if (null  ==  profileFamily ? void 0 : profileFamily.seekId) {

        const e = metaManager.MetaManager.instance().getBuildingProductMeta(null  ==  profileFamily ? void 0 : profileFamily.seekId);
        e  &&  e.name  &&  (u = e.name)
    }
let h = 0;
const f = s.DataStoreElement.getDataStoreElementByUUID(e, uuidForPpPanelStore);
if (f  &&  f.db) {

    const e = f.db.getJsonData("version");
    e  &&  (h = Number.parseInt(e, 10))
}
const g = getContentInitialVariables(n),
categoryNgMolding = [],
categoryNgLightXX = {

    title: u,
    version: h,
    level: 1,
    reactKey: "0",
    children: [{

            title: "参数设置",
            level: 2,
            reactKey: "-1",
            children: [{

                    title: "基础参数",
                    level: 3,
                    reactKey: "-2",
                    rightTitle: "恢复默认",
                    onRightTitleClick: () => calculators(e.getUUID(), t, g),
                    children: categoryNgMolding
                }]
    }]
},
categoryExtrudeByGFace = null   == =  (c = expr.SlaveExpressionElementUtil.getExpressionElement(n.getDoc(), n.id, "xSize"))  ||  void 0   == =  c ? void 0 : c.getExpression().getIdentifiers(),
b = null   == =  (l = expr.SlaveExpressionElementUtil.getExpressionElement(n.getDoc(), n.id, "ySize"))  ||  void 0   == =  l ? void 0 : l.getExpression().getIdentifiers(),
v = null   == =  (d = expr.SlaveExpressionElementUtil.getExpressionElement(n.getDoc(), n.id, "zSize"))  ||  void 0   == =  d ? void 0 : d.getExpression().getIdentifiers(),
dBSketchForm = {

    eId: "dBSketch",
    level: 4,
    refParentVariable: (null  ==  categoryExtrudeByGFace ? void 0 : categoryExtrudeByGFace.length) ? ["-"] : void 0,
    type: expr.EN_VARIABLE_VALUE_TYPE.FLOAT,
    value: n.getxSize(),
    reactKey: "1",
    name: "dBSketch",
    friendlyName: "宽",
    limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
    onEnter: (n, profileFamily) => {

        const expr = {
        };
    return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
}
},
dBNgLightXX = {

    eId: "sweepAlongFaceWires",
    level: 4,
    refParentVariable: (null  ==  b ? void 0 : b.length) ? ["-"] : void 0,
    type: expr.EN_VARIABLE_VALUE_TYPE.FLOAT,
    value: n.getySize(),
    reactKey: "2",
    name: "sweepAlongFaceWires",
    friendlyName: "深",
    limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
    onEnter: (n, profileFamily) => {

        const expr = {
        };
    return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
}
},
C = {

    eId: "eN_SKETCH_MODE",
    level: 4,
    refParentVariable: (null  ==  v ? void 0 : v.length) ? ["-"] : void 0,
    type: expr.EN_VARIABLE_VALUE_TYPE.FLOAT,
    value: n.getzSize(),
    reactKey: "3",
    name: "eN_SKETCH_MODE",
    friendlyName: "高",
    limitType: expr.EN_VARIABLE_LIMIT_TYPE.NONE,
    onEnter: (n, profileFamily) => {

        const expr = {
        };
    return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
}
};
if (categoryNgMolding.push(dBSketchForm), categoryNgMolding.push(dBNgLightXX), categoryNgMolding.push(C), (null  ==  profileFamily ? void 0 : profileFamily.useLengthMode)  &&  xo(categoryNgLightXX), !(null  ==  profileFamily ? void 0 : profileFamily.returnMaterialNode)) return categoryNgLightXX;
const sketchForm = [];
categoryNgLightXX.children.push({

    title: "风格设置",
    level: 2,
    reactKey: "-10",
    children: [{

            title: "材质",
            level: 3,
            reactKey: "-11",
            children: sketchForm
        }]
});
const gfaceKeyToCoedgeTags = new Set(n._db.CALC_AllName  ||  []),
ngLightXX = n.getCompMaterialMap();
return gfaceKeyToCoedgeTags.forEach(((n, profileFamily) => {

    sketchForm.push({

        eId: n,
        name: n,
        level: 4,
        type: expr.EN_VARIABLE_VALUE_TYPE.MATERIIAL,
        value: ngLightXX.get(n),
        reactKey: "material" + profileFamily,
        friendlyName: "材质",
        limitType: expr.EN_VARIABLE_LIMIT_TYPE.OPTIONS,
        onEnter: (n, profileFamily) => {

            const expr = {
            };
        return expr[n.name] = profileFamily, calculators(e.getUUID(), t, expr)
    }
})
})), categoryNgLightXX
}

function Lo(e, t, n, calculators, profileFamily = s.math.Tolerance.DEFAULT) {

    const expr = e.cv3ds.map((e => {

        const t = calculators.reduce(((t, n) => {

            const calculators = function(e, t, n = s.math.Tolerance.DEFAULT) {

                const calculators = t.calcPolygon(),
                profileFamily = calculators.getLoops()[0].getBoundingBox(),
                expr = t.getSurface(),
                metaManager = expr.getDomainU().set(profileFamily.min.gfaceKeyToCoedgeTags, profileFamily.max.gfaceKeyToCoedgeTags),
                c = expr.getDomainV().set(profileFamily.min.categoryNgLightXX, profileFamily.max.categoryNgLightXX),
                l = s.math.MathAlg.CalculateIntersect.curveSurfaceAll(e, expr, n, [metaManager, c]),
                d = [],
                u = expr.getCurve2d(e);
                for (const t of l)
                if (t.overlapRange) {

                    const n = u.clone().setRange(t.overlapRange);
                    s.math.MathAlg.BoolOperate2d.polylineIntersect(new s.math.PolyCurve([n]), [calculators], !0).forEach((t => {

                        d.push(...t.toPath().map((t => e.getParamAt(expr.getPtAt(t)))))
                    }))
            } else s.math.MathAlg.PositionJudge.ptToPolygon(new s.math.Vector2(t.surfaceUV), calculators, n.numberEps)  ! ==   s.math.MathAlg.PtLoopPositonType.OUT  &&  d.push(t.curveT);
        return d
    }(e, n, profileFamily);
return [...t, ...calculators]
}), []);
return [...new Set([e.getRange().min, e.getRange().max, ...t])].sort(((e, t) => e - t))
})),
metaManager = [],
c = [],
l = () => {

    0  ! ==   c.length  &&  (metaManager.push(c.slice(0)), c.length = 0)
};
expr.forEach(((calculators, expr) => calculators.forEach(((metaManager, d) => {

    if (d > calculators.length - 2) return;
    const u = calculators[d + 1],
    h = e.cv3ds[expr].getPtAt((metaManager + u) / 2),
    f = n.getUVAt(h);
    s.math.MathAlg.PositionJudge.ptToPolygon(f, t, profileFamily.numberEps)  ! ==   s.math.MathAlg.PtLoopPositonType.OUT  &&  e.cv3ds[expr].getLength(new s.math.Interval(metaManager, u)) > 1e-6 ? c.push(e.cv3ds[expr].clone().setRange(metaManager, u)) : l()
})))), l();
const d = metaManager.length;
if (d > 1  &&  metaManager[0][0].getStartPt().equals(metaManager[d - 1][metaManager[d - 1].length - 1].getEndPt())) {

    const e = metaManager.shift();
    metaManager[d - 2].push(...e)
}
return metaManager
}

function Do(e, t, n, calculators) {

    const profileFamily = [];
    return e.forEach((e => {

        const expr = Lo(e, t, n, calculators);
        delete e.cv3ds, expr.forEach(((t, n) => {

            const calculators = Object.assign({
            }, e);
        calculators.path = t, calculators.uniqueKey  +=  n ? "s" + n : "",
        function(e) {

            const t = e.path[0];
            if (t)
            if (void 0   == =  e.flipX) {

                const n = e.coord.getDx(),
                calculators = t.getStartTangent().cross(n);
                e.coord = new s.math.Coordinate3(t.getStartPt(), n, calculators)
            } else {

            const n = e.coord.getDy(),
            calculators = t.getStartTangent(),
            profileFamily = n.cross(calculators);
            e.coord = new s.math.Coordinate3(t.getStartPt(), profileFamily, n)
        }
}(calculators), profileFamily.push(calculators)
}))
})), profileFamily
}

function Oo(e) {

    const t = e.getDoc().getAllElementsByCtor(ngArrayElement).map((e => e.getSrcId().asInt()));
    return new Set(t).has(e.id.asInt())  ||  e.isElementVisible()
}

function Ao(e, t, n, calculators) {

    e.refVariable = n.get(t.asInt()), e.refVariable  &&  (e.refVariable = `${
        calculators
    }${
    e.refVariable
}`)
}

function Bo(e, t, n) {

    var calculators, profileFamily;
    const expr = e,
    metaManager = null   == =  (calculators = expr.sdkExportBreps)  ||  void 0   == =  calculators ? void 0 : calculators.call(expr);
    if (!(null   == =  (profileFamily = null  ==  metaManager ? void 0 : metaManager.shells)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.length)) return;
    const s = new Map,
    {

        materials: c,
        shells: l
    } = metaManager;
if (c)
for (const [calculators, profileFamily] of c) {

    const expr = e.getDoc().getElementById(profileFamily);
    if (!(expr instanceof iFaceDecorator)) continue;
    const metaManager = null  ==  expr ? void 0 : expr.getSdkExportInfo();
    metaManager  &&  (metaManager.regions  ||  Ao(metaManager, profileFamily, t, n), ""   == =  calculators ? s.set(calculators, metaManager) : s.set(`${
        e.id.asInt()
    }>${
    calculators
}`, metaManager))
}
return {

    eId: e.id.asInt(),
    materials: s,
    shells: l
}
}

function Fo(e) {

    const t = e._db.compMaterialMap,
    n = new Map;
    for (const [calculators, profileFamily] of t) {

        if (!calculators) continue;
        const t = expr.SlaveExpressionElementUtil.getExpression(e.getDoc(), e.id, "compMaterialMap", calculators);
        n.set(calculators, {

            seekId: profileFamily,
            refVariable: null  ==  t ? void 0 : t.getStatement()
        })
}
return n
}
class sDKExporter {

    static unitScaleMaterial(e, t) {

        if (e.regions) return;
        const n = e;
        n.tileSize_x  &&  (n.tileSize_x  *=  t), n.tileSize_y  &&  (n.tileSize_y  *=  t), n.offsetX  &&  (n.offsetX  *=  t), n.offsetY  &&  (n.offsetY  *=  t)
    }
constructor(e, t, n, calculators, profileFamily, metaManager) {

    this._doc = e, this._unitScale = t, this._uniqueKey = n, this._expandArray = profileFamily;
    const c = this._doc.getAllElementsByCtor(expr.SlaveExpressionElement).map((e => {

        if (!(e.getMaster() instanceof diyMaterilFaceDecorator  &&  "materialId"   == =  e.getMasterPropertyName())) return;
        const t = e.getExpression().getIdentifiers();
        return 1   == =  t.length ? [e.getMasterId().asInt(), `${
                this._uniqueKey
            }#${
            t[0]
        }`] : void 0
})).filter((e => !!e));
let l;
if (this._mtlToRefVariables = new Map(c), calculators) {

    l = [];
    const e = s.math.Coordinate3.XOZ(),
    t = [],
    n = function(e) {

        const t = e.clone(),
        n = (e, t, calculators) => {

            e[t] = new s.math.Line2d(calculators, e[t].getEndPt());
            const profileFamily = (t  ||  e.length) - 1,
            expr = e[profileFamily];
            let metaManager;
            expr.isLine2d() ? (expr.getDirection().isParallel(e[t].getDirection())  &&  (metaManager = calculators.subtracted(expr.getEndPt())), e[profileFamily] = new s.math.Line2d(expr.getStartPt(), calculators)) : expr.isArc2d()  &&  (e[profileFamily] = s.math.Arc2d.makeArcByThreePoints(expr.getStartPt(), expr.getMidPt(), calculators)), metaManager  &&  n(e, profileFamily, expr.getStartPt().added(metaManager))
        },
    calculators = (e, t, n) => {

        e[t] = new s.math.Line2d(e[t].getStartPt(), n);
        const profileFamily = t < e.length - 1 ? t + 1 : 0,
        expr = e[profileFamily];
        let metaManager;
        expr.isLine2d() ? (expr.getDirection().isParallel(e[t].getDirection())  &&  (metaManager = n.subtracted(expr.getStartPt())), e[profileFamily] = new s.math.Line2d(n, expr.getEndPt())) : expr.isArc2d()  &&  (e[profileFamily] = s.math.Arc2d.makeArcByThreePoints(n, expr.getMidPt(), expr.getEndPt())), metaManager  &&  calculators(e, profileFamily, expr.getEndPt().added(metaManager))
    };
return t.getLoops().forEach((e => {

    const t = e._curves;
    t.forEach(((e, profileFamily) => {

        if (!e.isLine2d()  ||  e.getLength()  <=  100) return;
        const [expr, metaManager] = [e.getStartPt(), e.getEndPt()];
        expr.gfaceKeyToCoedgeTags  ! ==   metaManager.gfaceKeyToCoedgeTags  &&  Math.abs(expr.gfaceKeyToCoedgeTags - metaManager.gfaceKeyToCoedgeTags) < .1  &&  (expr.categoryNgLightXX < metaManager.categoryNgLightXX  ==  expr.gfaceKeyToCoedgeTags < metaManager.gfaceKeyToCoedgeTags ? calculators(t, profileFamily, new s.math.Vector2(expr.gfaceKeyToCoedgeTags, metaManager.categoryNgLightXX)) : n(t, profileFamily, new s.math.Vector2(metaManager.gfaceKeyToCoedgeTags, expr.categoryNgLightXX))), expr.categoryNgLightXX  ! ==   metaManager.categoryNgLightXX  &&  Math.abs(expr.categoryNgLightXX - metaManager.categoryNgLightXX) < .1  &&  (expr.gfaceKeyToCoedgeTags > metaManager.gfaceKeyToCoedgeTags  ==  expr.categoryNgLightXX < metaManager.categoryNgLightXX ? calculators(t, profileFamily, new s.math.Vector2(metaManager.gfaceKeyToCoedgeTags, expr.categoryNgLightXX)) : n(t, profileFamily, new s.math.Vector2(expr.gfaceKeyToCoedgeTags, metaManager.categoryNgLightXX)))
    }))
})), t
}(calculators);
[n, calculators].forEach((n => {

    const calculators = s.brep.alg.BodyBuilder.extrude(e, n, s.math.Vector3.calcLightXXProfile(-1), -1e3, 1e4, !1, t);
    t[0].bottomFace.tag = "s-0", t[0].topFace.tag = "s-1", t[0].sideFaces.flat().forEach(((e, t) => {

        e.tag = "s" + t
    })), l.push(calculators)
})), this._splitInfo = {

polygon: n,
sideFaces: t[0].sideFaces.flat(),
plane: new s.math.Plane(e)
}
}
this._originalBreps = this._doc.filterElements().filter((e => Oo(e)  &&  e.isVisibleAsInstance())).map((e => Bo(e, this._mtlToRefVariables, this._uniqueKey))).filter((e => !!e)), this._doc.getAllElementsByCtor(ngArrayElement).filter((e => Oo(e)  &&  e.isVisibleAsInstance())).forEach((e => {

    var t;
    if (!profileFamily  &&  e.getVersion() > 1) return;
    const n = null   == =  (t = e.sdkExportElements)  ||  void 0   == =  t ? void 0 : t.call(e);
    if (!(null  ==  n ? void 0 : n.element)  ||  !(null  ==  n ? void 0 : n.matrix.length)) return;
    const calculators = Bo(n.element, this._mtlToRefVariables, this._uniqueKey);
    (null  ==  calculators ? void 0 : calculators.shells)  &&  n.matrix.forEach(((t, n) => {

        var profileFamily;
        const expr = `${
            n
        }#${
        e.id.asInt()
    }`,
metaManager = new Map;
null  ==  calculators  ||  calculators.materials.forEach(((e, t) => metaManager.set(t, Object.assign({
}, e)))), this._originalBreps.push({

eId: expr,
shells: null   == =  (profileFamily = null  ==  calculators ? void 0 : calculators.shells)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.map((profileFamily => {

    const s = profileFamily.clone().transform(t);
    return s.tag = `${
        n
    }#${
    e.id.asInt()
}`, [...s.getFaces()].forEach((e => {

const t = null  ==  calculators ? void 0 : calculators.materials.get(e.tag);
s.replaceFaceTag(e.tag, `${
    expr
}/${
e.tag
}`), t  &&  metaManager.set(e.tag, t)
})), [...s.getEdges()].forEach((e => {

const t = null  ==  calculators ? void 0 : calculators.materials.get(e.tag);
s.replaceEdgeTag(e.tag, `${
    expr
}/${
e.tag
}`), t  &&  metaManager.set(e.tag, t)
})), s
})),
materials: metaManager
})
}))
})),
function(e, t, n) {

    if (!(null  ==  t ? void 0 : t.length)  ||  !n) return;
    const calculators = [...e];
    for (let profileFamily = calculators.length - 1; profileFamily  >=  0; profileFamily--) {

        const expr = calculators[profileFamily].shells.map((e => {

            const expr = Yn(e, n);
            if ("remove"   == =  expr) return [];
            if ("stay"   == =  expr) return [e];
            let metaManager;
            return t.find(((t, n) => (metaManager = Vn(e, t, calculators[profileFamily].materials, n), !!metaManager))), metaManager  ||  (console.error("布尔运算报错"), [])
        })).flat();
    expr.length ? calculators[profileFamily].shells = expr : e.splice(profileFamily, 1)
}
}(this._originalBreps, l, calculators);
const d = function(e) {

    const t = new s.math.Box3;
    return e.forEach((({

        shells: e
    }) => e.forEach((e => t.union(e.getBoundingBox()))))), t
}(this._originalBreps);
if (!d.isValid()) {

    const e = {
    };
this._doc.getAllElementsByCtor(expr.VariableElement).forEach((t => {

    "dBSketch"   == =  t.name ? e.calcMoldingProfileLoop = t.statementValue  ||  1e-6 : "eN_SKETCH_MODE"   == =  t.name ? e.h = t.statementValue  ||  1e-6 : "sweepAlongFaceWires"   == =  t.name  &&  (e.d = t.statementValue  ||  1e-6)
})), e.calcMoldingProfileLoop  &&  e.d  &&  e.h  &&  (d.min = new s.math.Vector3(-e.calcMoldingProfileLoop / 2, -e.d / 2, 0), d.max = new s.math.Vector3(e.calcMoldingProfileLoop / 2, 0, e.h))
}
this._globalMatrix = metaManager(d)
}
getOriginalBreps() {

    return this._originalBreps
}
exportContents() {

    return this._doc.getAllElementsByCtor(s.Content).map((e => {

        const t = e.getXYZSize(),
        n = new s.math.Vector3(t.gfaceKeyToCoedgeTags / 2, -t.categoryNgLightXX / 2, 0);
        return n.transform(e.getTransformMatrix()), {

            eId: e.id.asInt(),
            visible: e.isElementVisible(),
            seekId: e.getSeekId(),
            position: n.multiplied(this._unitScale),
            rotation: e.getRotation(),
            xyzLength: t.multiplied(this._unitScale),
            materials: Fo(e),
            replaceable: !0
        }
}))
}
exportInstances() {

    return this._doc.getAllElementsByCtor(s.Instance).map((e => {

        const t = e.getTransformMatrix();
        return t.setTranslation(t.getTranslation().multiply(this._unitScale)), {

            eId: e.id.asInt(),
            visible: e.isElementVisible(),
            seekId: e.getSeekId(),
            params: e.getInstanceParams(),
            docFile: e.getDocFile(),
            matrix: t,
            refParentVariables: co(e),
            replaceable: !!e.db.getJsonData(jSON_DATA_KEY_INSTANCE_REPLACEABLE)
        }
}))
}
exportBrepShells() {

    const e = this._originalBreps;
    return e.forEach((e => {

        e.shells = e.shells.map((e => {

            const t = e.clone();
            return this._globalMatrix  &&  t.transform(this._globalMatrix), t.getFaces().forEach((e => e.getCoedge3ds().forEach((e => {

                e.tag = getCoedgeNewTagWithGNodeId(e)
            })))), t
    })), e.materials.forEach((e => sDKExporter.unitScaleMaterial(e, this._unitScale)))
})), e
}
exportNgMoldings() {

    return this._doc.filterElements().filter((e => e.isElementVisible())).map((e => {

        var t, n;
        let calculators = null   == =  (n = (t = e).sdkExportMolding)  ||  void 0   == =  n ? void 0 : n.call(t);
        return this._splitInfo  &&  (null  ==  calculators ? void 0 : calculators.length)  &&  (calculators = Do(calculators, this._splitInfo.polygon, this._splitInfo.plane, this._splitInfo.sideFaces)), null  ==  calculators  ||  calculators.forEach((t => {

            var n, calculators, profileFamily, expr;
            this._unitScaleNgXX(t, !1), t.material  &&  (null   == =  (expr = null   == =  (calculators = (n = e).getDecoratorId)  ||  void 0   == =  calculators ? void 0 : (profileFamily = calculators.call(n)).isValid)  ||  void 0   == =  expr ? void 0 : expr.call(profileFamily))  &&  (Ao(t.material, e.getDecoratorId(), this._mtlToRefVariables, this._uniqueKey), sDKExporter.unitScaleMaterial(t.material, this._unitScale))
        })), calculators
})).flat().filter((e => (null  ==  e ? void 0 : e.path.length)  ||  (null  ==  e ? void 0 : e.parentSlotId))).map((e => ("string"  ==  typeof e.path[0] ? delete e.coord : e.faceTag = "", delete e.cv3ds, e)))
}
exportNgSlots(e = !1) {

    return this._exportLightXX(!0, e)
}
exportLightBands() {

    return this._exportLightXX(!1, !1)
}
exportArray() {

    if (!this._expandArray) return function(e, t) {

        const n = [];
        return e.getAllElementsByCtor(ngArrayElement).filter((e => e.getVersion() > 1)).sort(((e, t) => e.id.asInt() - t.id.asInt())).forEach((e => {

            let calculators = e.getMatrix();
            if (!(null  ==  calculators ? void 0 : calculators.length)) return;
            calculators = calculators.map((e => {

                const n = e.getTranslation();
                return n.vecTransform(t), s.math.Matrix4.makeTranslate(n)
            }));
        const profileFamily = e.db,
        expr = {

            visible: e.isElementVisible(),
            eId: e.id.asInt(),
            srcId: profileFamily.srcId.asInt(),
            matrix: calculators
        };
    if (profileFamily.CALC_CutPlaneToLast) {

        const e = calculators.pop();
        expr.last = {

            matrix: e,
            plane: profileFamily.CALC_CutPlaneToLast.transformed(t)
        }
}
n.push(expr)
})), n
}(this._doc, this._globalMatrix)
}
_exportLightXX(e, t) {

    let n = this._doc.getAllElementsByCtor(ngLightXX).filter((t => e   == =  t.getIsLightSlot())).filter((e => e.isElementVisible())).map((e => e.getSlotData(t))).flat().filter((e => !!e.path.length));
    return this._splitInfo  &&  (null  ==  n ? void 0 : n.length)  &&  (n = Do(n, this._splitInfo.polygon, this._splitInfo.plane, this._splitInfo.sideFaces)), n.forEach((t => {

        if (this._unitScaleNgXX(t, !e), e  &&  t.material  &&  !t.material.regions) {

            const e = this._doc.getElementById(t.eId);
            Ao(t.material, e.getDecoratorId(), this._mtlToRefVariables, this._uniqueKey), sDKExporter.unitScaleMaterial(t.material, this._unitScale)
        }
    "string"  ==  typeof t.path[0] ? delete t.coord : delete t.faceTag, delete t.cv3ds
})), n
}
_unitScaleNgXX(e, t) {

    t ? e.profileHeight = .002 : e.profileHeight  *=  this._unitScale, e.profileWidth  *=  this._unitScale, e.offsetX  &&  (e.offsetX  *=  this._unitScale), e.offsetY  &&  (e.offsetY  *=  this._unitScale), "string"  !=  typeof e.path[0]  &&  (e.path = e.path.map((e => e.transformed(this._globalMatrix)))), e.coord  &&  (e.coord = e.coord.transformed(this._globalMatrix))
}
}
const backendCategoryMap = new Map([
    ["220c4841-b7b1-4d8c-8e2e-3143c967e5b3", "hardcover_params_backdrop_product"],
    ["5dbd57c1-23d6-453f-9a37-fc6d3834a5df", "hardcover_params_backdrop_product"],
    ["ef9c6259-5e27-4fcb-afeb-d4756eeb9dcf", "hardcover_params_backdrop_product"],
    ["e878ed6a-c9b0-485b-b111-9ff376798fef", "hardcover_params_backdrop_product"],
    ["05f1f42c-717a-4540-84b7-7314f061ad90", "hardcover_params_backdrop_inner"],
    ["b1bc1a75-6a3e-4fa2-8679-f3b624936bee", "hardcover_params_backdrop_inner"],
    ["a4c6d7f4-0eef-4672-916f-71c17f636a99", "hardcover_params_backdrop_inner"],
    ["706d8691-1547-40f0-aeb8-debe1c15a0cc", "hardcover_params_backdrop_inner"],
    ["a1271b7d-0af7-4b61-9f80-2d0fdc651954", "hardcover_params_backdrop_inner"],
    ["c4a3add5-7c71-48cf-ba8d-05b2fabf0016", "hardcover_params_backdrop_inner"],
    ["09300c12-bdbe-40a5-8212-476f744a7d7f", "hardcover_params_backdrop_inner"],
    ["1e7724be-02ba-480a-a77b-43f26e1b1cdf", "hardcover_params_backdrop_inner"],
    ["521d9525-f861-4ceb-8cd1-40f95a56b4e0", "hardcover_params_backdrop_inner"],
    ["687309a6-a9a1-4779-a8ce-d00f0dce85c5", "hardcover_params_backdrop_inner"],
    ["47bcca5f-8bee-40a1-b542-0a9e73122489", "hardcover_params_backdrop_inner"],
    ["935bd166-f90b-4e5f-8160-0cf27992b141", "hardcover_params_backdrop_inner"],
    ["e51e54da-1dba-4968-b52a-6f2e7a325026", "hardcover_params_backdrop_inner"],
    ["5729f849-7881-41be-b144-348ea167dca2", "hardcover_params_backdrop_inner"],
    ["0c74fc67-9c2b-47c0-82c7-3750754e014d", "hardcover_params_backdrop_semi_product"],
    ["f190ee42-856b-48d9-9724-f24c76ec67e3", "hardcover_params_backdrop_semi_product"],
    ["67c10988-1c76-49c6-9561-536be29c95c4", "hardcover_params_backdrop_semi_product"],
    ["1c2dbd94-a07f-432d-ae49-56aa0d741f2d", "hardcover_params_backdrop_semi_product"],
    ["05f1f42c-717a-4540-84b7-7314f061ad90", "hardcover_params_backdrop_inner"],
    ["b1bc1a75-6a3e-4fa2-8679-f3b624936bee", "hardcover_params_backdrop_inner"],
    ["a4c6d7f4-0eef-4672-916f-71c17f636a99", "hardcover_params_backdrop_inner"],
    ["706d8691-1547-40f0-aeb8-debe1c15a0cc", "hardcover_params_backdrop_inner"],
    ["a1271b7d-0af7-4b61-9f80-2d0fdc651954", "hardcover_params_backdrop_inner"],
    ["c4a3add5-7c71-48cf-ba8d-05b2fabf0016", "hardcover_params_backdrop_inner"],
    ["09300c12-bdbe-40a5-8212-476f744a7d7f", "hardcover_params_backdrop_inner"],
    ["1e7724be-02ba-480a-a77b-43f26e1b1cdf", "hardcover_params_backdrop_inner"],
    ["521d9525-f861-4ceb-8cd1-40f95a56b4e0", "hardcover_params_backdrop_inner"],
    ["943c01d3-1e46-4864-9944-a11ea285fc92", "hardcover_params_backdrop_inner"],
    ["320b0bd8-acc0-4b0a-8150-76375c1d16fb", "hardcover_params_backdrop_inner"],
    ["e26528e9-d77b-477c-bdf1-1e27d86b0a36", "hardcover_params_backdrop_inner"],
    ["31537e6f-7d32-4efd-b56e-677ad8ea994f", "hardcover_params_backdrop_inner"],
    ["1544df6e-4a32-46ff-8d69-3b4fab2525c1", "hardcover_params_backdrop_inner"],
    ["ea296486-0d79-4a25-bc30-c0bfea3a0b9e", "hardcover_params_backdrop_product"],
    ["cc18aa71-5b5f-4af2-aa42-ca66351fbe89", "hardcover_params_backdrop_product"],
    ["54a847f5-b033-474b-a1cd-37a1fc805643", "hardcover_params_backdrop_product"],
    ["55c1fdbf-a8a4-4923-89b3-a47c5ee58cec", "hardcover_params_backdrop_product"],
    ["7a6d5e4d-4f1c-46dd-b7dd-0428415ac882", "hardcover_params_backdrop_product"],
    ["a9958981-fa38-4c98-a580-efbbfe93f7d2", "hardcover_params_backdrop_product"],
    ["d3b30d32-8c20-40e1-84e9-1659ad3270a7", "hardcover_params_backdrop_inner"],
    ["85122eeb-4caf-44c7-aacf-a45e3e3b49f6", "hardcover_params_backdrop_inner"],
    ["40c9118b-ab9b-4fb4-9645-b07685536cdf", "hardcover_params_backdrop_inner"],
    ["a6102864-809d-4d30-a003-4f943fed3b0d", "hardcover_params_backdrop_inner"],
    ["2bdeb665-22da-4ade-a0cc-39125d1aafbd", "hardcover_params_backdrop_product"],
    ["f700d2a3-8ce5-42fc-81dc-a2bb8466b2ef", "hardcover_params_backdrop_product"],
    ["f4a442c6-5993-46bf-94dc-3a38ba488c2b", "hardcover_params_backdrop_inner"],
    ["7eecd244-3e88-4f25-855b-f47bcf170ba0", "hardcover_params_backdrop_inner"],
    ["38382391-b4de-4b5f-93d4-10ff740b97e0", "hardcover_params_backdrop_inner"],
    ["cf3d15ea-faaf-4f88-927d-c120caad89b4", "hardcover_params_backdrop_inner"],
    ["7f1a7f84-c8ab-424d-a48d-4d72d53f2ea0", "hardcover_params_backdrop_inner"],
    ["88c4ae26-d36f-4f60-af32-902f4b966676", "hardcover_params_backdrop_semi_product"],
    ["f20f4f9b-ae09-480f-b0c9-ad8e95824126", "hardcover_params_backdrop_semi_product"]
]);

function getGripDimensionConfig(e, t) {

    var n, calculators;
    const profileFamily = {

        lines: [],
        points: []
    },
expr = new Map;
if (e.getAllElementsByCtor(sketchElement).filter((e => "grip"   == =  e.getTag())).forEach((e => {

    [...e.getAll(sketchLine2d), ...e.getAll(sketchArc2d)].filter((e => e.getRefVariable())).forEach((e => {

        var n, calculators;
        if (e.getTag()   == =  eN_SKETCH_LINE_TAG.EN_DIMENSION) return void(null   == =  (n = profileFamily.lines)  ||  void 0   == =  n  ||  n.push({

            eId: e.id.asInt(),
            line: e.getCurve3d(),
            refParam: e.getRefVariable()
        }));
    let metaManager;
    if (e.getTag()   == =  eN_SKETCH_LINE_TAG.EN_GRIP_POINT) metaManager = {

        eId: e.id.asInt(),
        point: e.getStartPt3d(),
        dir: new s.math.Vector3(e.getStartPt3d(), e.getEndPt3d()).normalize(),
        refParam: e.getRefVariable()
    };
else {

    if (e.getTag()  ! ==   eN_SKETCH_LINE_TAG.EN_GRIP_POINT_ARC) return; {

        const t = e.getParent().getSketchPlane(),
        n = e.getStartPt(),
        calculators = e.getEndPt(),
        profileFamily = new s.math.Vector2(n, calculators).normalize();
        profileFamily.vecRotate(Math.PI / 2 * (e.getNormalDir() ? -1 : 1)), metaManager = {

            eId: e.id.asInt(),
            point: t.getPtAt(calculators),
            dir: t.getPtAt(profileFamily),
            refParam: e.getRefVariable(),
            center: t.getPtAt(n)
        }
}
}
if (null   == =  (calculators = profileFamily.points)  ||  void 0   == =  calculators  ||  calculators.push(metaManager), t) {

    let t = expr.get(e.getRefVariable());
    t  ||  (t = [], expr.set(e.getRefVariable(), t)), t.push(metaManager)
}
}))
})), t  &&  [...expr.values()].filter((e => 2   == =  e.length)).forEach((e => e.forEach((e => {

e.needUpdatePosition = !0
})))), (null   == =  (n = profileFamily.lines)  ||  void 0   == =  n ? void 0 : n.length)  ||  (null   == =  (calculators = profileFamily.points)  ||  void 0   == =  calculators ? void 0 : calculators.length)) return profileFamily
}
let path3dElement = class extends sketchBase {

    init(e) {

        return void 0  ! ==   (null  ==  e ? void 0 : e.showGRepAfterEditor)  &&  (this._db.showGRepAfterEditor = null  ==  e ? void 0 : e.showGRepAfterEditor), void 0  ! ==   (null  ==  e ? void 0 : e.showAxis)  &&  (this._db.showAxis = null  ==  e ? void 0 : e.showAxis), this
    }
get category() {

    return oe
}
is3DSketch() {

    return !0
}
isValid() {

    var e;
    return !!(null   == =  (e = sketchToPath(this))  ||  void 0   == =  e ? void 0 : e.length)
}
regenerateGRep() {

    var e;
    return null   == =  (e = sketchToPath(this))  ||  void 0   == =  e  ||  e[0], super.regenerateGRep()
}
};
path3dElement = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("cc1deaf1-c03a-4fa2-84fd-8b6cfd57eff7", class extends dBSketchBase {
})], path3dElement);
let geoConstraint = class extends sketchConstraint {

    init(e, t, n) {

        return this._db.constraintType = t, this._db.gnodeKeys = n, e.addSketchObject(this), this.calcSign(), this
    }
get category() {

    return categoryGeoConstraint
}
getFixedCv() {

    if ("symbol"  ==  typeof this._db.fixCv[0]) throw new Error("error");
    return this._db.fixCv[0]
}
setSign(e) {

    this._db.sign = e
}
calcSign() {

    if (this._db.constraintType   == =  enConstraintType.LOCK  &&  "symbol"  ==  typeof this._db.fixCv[0]) {

        const e = this._db.gnodeKeys[0].getElement(this.getDoc()).getCurve().clone();
        return void(this._db.fixCv = [e])
    }
if (this._db.constraintType  ! ==   enConstraintType.L_ON_FACE  ||  this._db.sign) return;
const e = Ge(this, this._db.gnodeKeys[1]);
if (!e) return;
const t = this.getDoc().getElementById(this._db.gnodeKeys[0].eleId);
if ((null  ==  t ? void 0 : t.category)  ! ==   categorySketchLine) return;
const n = t.getCurve().getStartTangent();
this._db.sign = n.dot(e.getStartTangent()) > 0 ? 1 : -1
}
regenerateGRep() {

    var e, t;
    const n = this._db.gnodeKeys,
    calculators = new s.GRep;
    if (!n.length) return !1;
    const profileFamily = n[0].eleId,
    expr = this.getDoc().getElementById(profileFamily);
    if (!(expr  &&  expr.category instanceof Q)) return !1;
    let metaManager;
    if (n.length > 1) {

        const e = n[1].eleId;
        metaManager = this.getDoc().getElementById(e)
    }
if (!this.getParent()) return !1;
const c = expr.getGRep().children,
l = metaManager ? metaManager.getGRep().children : [],
d = (e, t) => {

    const n = function(e) {

        switch (e) {

            case enConstraintType.HORIZONTAL:
            return {

                gfaceKeyToCoedgeTags: -40,
                categoryNgLightXX: -40,
                z: 0
            };
        case enConstraintType.VERTICAL:
        return {

            gfaceKeyToCoedgeTags: 0,
            categoryNgLightXX: -40,
            z: 0
        };
    case enConstraintType.PARARELL:
    return {

        gfaceKeyToCoedgeTags: 40,
        categoryNgLightXX: -40,
        z: 0
    };
case enConstraintType.LOCK:
return {

    gfaceKeyToCoedgeTags: 40,
    categoryNgLightXX: 0,
    z: 0
};
case enConstraintType.PERPENDICULAR:
return {

    gfaceKeyToCoedgeTags: 40,
    categoryNgLightXX: 40,
    z: 0
};
case enConstraintType.SYSMMETRY:
return {

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: 0,
    z: 0
};
case enConstraintType.ARC_LINE_TANGENT:
return {

    gfaceKeyToCoedgeTags: 0,
    categoryNgLightXX: 40,
    z: 0
};
case enConstraintType.PT_ON_FACE:
return {

    gfaceKeyToCoedgeTags: -40,
    categoryNgLightXX: 40,
    z: 0
};
case enConstraintType.PT_ON_CURVE:
return {

    gfaceKeyToCoedgeTags: -40,
    categoryNgLightXX: 0,
    z: 0
};
case enConstraintType.L_ON_FACE:
return {

    gfaceKeyToCoedgeTags: -60,
    categoryNgLightXX: 0,
    z: 0
};
case enConstraintType.C_C_COINCIDENT:
return {

    gfaceKeyToCoedgeTags: 60,
    categoryNgLightXX: 0,
    z: 0
};
default:
return {

    gfaceKeyToCoedgeTags: 60,
    categoryNgLightXX: 60,
    z: 0
}
}
}(this._db.constraintType),
profileFamily = e.added(new s.math.Vector3(n).multiply(2 * Math.random()));
calculators.addNode(new s.GPoint3d(profileFamily).setStyle({

    point: {

        opacity: 0
    }
})), calculators.addNode(new s.GText3d(t, profileFamily))
};
if (this._db.constraintType   == =  enConstraintType.COINCIDENT) {

    if (!c.length  ||  !n[0].type) return !1;
    const e = constraintUtil.getPointByGNodeKey(this.getDoc(), n[0]);
    e  &&  calculators.addNode(new s.GPoint3d(e))
} else if (this._db.constraintType   == =  enConstraintType.HORIZONTAL) {

if ((null   == =  (e = c[0])  ||  void 0   == =  e ? void 0 : e.getType())  ! ==   s.GNODE_TYPE.GCurve3d) return !1;
d(c[0].geo.getMidPt(), "─")
} else if (this._db.constraintType   == =  enConstraintType.VERTICAL) {

if ((null   == =  (t = c[0])  ||  void 0   == =  t ? void 0 : t.getType())  ! ==   s.GNODE_TYPE.GCurve3d) return !1;
d(c[0].geo.getMidPt(), "〡")
} else if (this._db.constraintType   == =  enConstraintType.PARARELL) {

if (1  ! ==   c.length  ||  1  ! ==   l.length) return !1;
d(c[0].geo.getMidPt(), "〃")
} else if (this._db.constraintType   == =  enConstraintType.DISTANCE_EQUAL) {

if (1  ! ==   c.length  ||  1  ! ==   l.length) return !1;
d(c[0].geo.getMidPt(), "=")
} else if (this._db.constraintType   == =  enConstraintType.LOCK) {

let e = constraintUtil.getPointByGNodeKey(this.getDoc(), n[0]);
e  ||  (e = c[0].geo.getMidPt()), d(e, "🔒")
} else if (this._db.constraintType   == =  enConstraintType.PERPENDICULAR) {

if (1  ! ==   c.length  ||  1  ! ==   l.length) return !1;
const e = c[0].geo,
t = l[0].geo;
if (e instanceof s.math.Line3d  &&  t instanceof s.math.Line3d) {

    const n = s.math.MathAlg.CalculateIntersect.curve3ds(e.toInfiniteLine(), t.toInfiniteLine());
    if (n[0]) {

        let calculators = n[0].point;
        e.containsPoint(calculators)  ||  t.containsPoint(calculators)  ||  (calculators = [e.getStartPt(), e.getEndPt(), t.getStartPt(), t.getEndPt()].sort((e => e.distanceTo(calculators)))[0]), d(calculators, "⊥")
    }
}
} else if (this._db.constraintType   == =  enConstraintType.SYSMMETRY) {

const e = constraintUtil.getPointByGNodeKey(this.getDoc(), n[0]),
t = constraintUtil.getPointByGNodeKey(this.getDoc(), n[1]);
e  &&  t  &&  d(e.add(t).multiply(.5), "⇈")
} else if (this._db.constraintType   == =  enConstraintType.ARC_LINE_TANGENT) {

const e = this._db.gnodeKeys[0].getElement(this._db.getDoc()),
t = this._db.gnodeKeys[1].getElement(this._db.getDoc());
if (e instanceof sketchCurve2d  &&  t instanceof sketchCurve2d) {

    const n = e.getCurve3d(),
    calculators = t.getCurve3d();
    d(n.getCenter().distanceTo(calculators.getStartPt()) < n.getCenter().distanceTo(calculators.getEndPt()) ? calculators.getStartPt() : calculators.getEndPt(), "º")
}
} else if (this._db.constraintType   == =  enConstraintType.PT_ON_CURVE  ||  this._db.constraintType   == =  enConstraintType.PT_ON_FACE  ||  this._db.constraintType   == =  enConstraintType.L_ON_FACE  ||  this._db.constraintType   == =  enConstraintType.C_C_COINCIDENT) {

let e = constraintUtil.getPointByGNodeKey(this.getDoc(), n[0]);
if (!e  &&  c[0] instanceof s.GCurve3d  &&  (e = c[0].geo.getMidPt()), e) {

    d(e, this._db.constraintType.startsWith("p_") ? "⋌" : "⇥")
}
} else {

const e = "" + this._db.constraintType,
t = this._db.gnodeKeys.find((e => !e.type))  ||  this._db.gnodeKeys[0],
n = t.getGNode(this._db.getDoc());
if ((null  ==  n ? void 0 : n.getType())   == =  s.GNODE_TYPE.GCurve3d) {

    d(n.geo.getMidPt(), e)
}
console.error("请处理该类型", this._db.constraintType)
}
return calculators.children.forEach((e => {

    e.canSnap = !1
})), this.setGRep(calculators), !0
}
};

function deleteSketchCurves(e) {

    if (!e.length) return;
    const t = e[0].getParent(),
    n = [];
    e.forEach((e => {

        var t, calculators;
        return n.push(...((null   == =  (calculators = (t = e).getRelatedConstraints)  ||  void 0   == =  calculators ? void 0 : calculators.call(t))  ||  []).map((e => e.id)))
    }));
const calculators = e.map((e => e.id));
calculators.push(...n), t  &&  t.deleteSketchObjects(calculators), e[0].getDoc().deleteElementsById(...calculators)
}

function Yo(e, t, n, calculators = 1, profileFamily, expr) {

    const metaManager = n.getDimension() * (1 - calculators) + calculators * t;
    return Object(s.syncTransact)(e, "修改尺寸值" + expr, (() => {

        n.setDimension(metaManager);
        const t = n.getSketch();
        t.isEditing() ? new solveSketchRequest(e, t.id).solve(profileFamily) : t.markPolygonDirty()
    }), {

    dontConsoleError: !0,
    dontUpdateView: !0
})
}

function interpolateEditDimension(e, t, n, calculators = 1e3) {

    let profileFamily = 1;
    const expr = new s.TransactionGroup(e, "分步解算事务组"),
    metaManager = Date.now();
    for (;;) {

        if (Yo(e, n, t, 1, !1, profileFamily++)) return e.updateView(), expr.assimilate(), !0;
        const s = [.5, 1 / 4, 1 / 8, 1 / 16, 1 / 32, 1 / 64].find((calculators => !1  ! ==   Yo(e, n, t, calculators, !0, profileFamily++)));
        if (!s) return expr.rollBack(), !1;
        if (Date.now() - metaManager > calculators) return console.error("超时", Date.now() - metaManager), expr.rollBack(), !1
    }
}
geoConstraint = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("27396d60-dade-44de-b009-65ab79d3ae02", class extends Ie {

    constructor() {

        super(...arguments), this.sign = 0, this.fixCv = [s.MathCommonObj]
    }
})], geoConstraint);
class dBReferencePlane extends s.DBElement {

    constructor() {

        super(...arguments), this.plane = s.math.Plane.XOY(), this.cornerPtLeft = s.math.Vector2.iFaceDecorator(), this.cornerPtRight = s.math.Vector2.iFaceDecorator(), this.canBeDeleted = !1
    }
}
let referencePlane = class extends s.Element {

    init(e, t, n, calculators = !1) {

        return this._db.plane = e, this._db.cornerPtLeft = t, this._db.cornerPtRight = n, this._db.canBeDeleted = calculators, this.regenerateGRep(), this
    }
canBeDeleted() {

    return this._db.canBeDeleted
}
isVisibleAsInstance() {

    return !1
}
regenerateGRep() {

    const e = new s.GRep,
    t = s.brep.Face.createByBoundary2d(this._db.plane, [s.math.Loop.createByRectangle(this._db.cornerPtLeft, this._db.cornerPtRight).getAllCurves()], !0),
    n = new s.GCurves(t.getEdges().map((e => e.getCurve()))).setStyle({

        line: {

            color: (e => {

                let t = 0;
                return t = 12303291, 12303291
            })(this._db.plane.getCoord().getDz())
    }
}),
calculators = new s.GFace(t);
return calculators.id = void 0, calculators.canGpuPick = !1, calculators.setStyle({

    face: {

        color: 16120058,
        opacity: .08
    }
}), e.addNode(calculators), e.addNode(n), this.setGRep(e), this
}
get category() {

    return categoryReferencePlane
}
onLoad() {

    this.regenerateGRep()
}
};

function castIMaterialElement(e) {

    const t = e;
    if (t  &&  t.setDecoratorId) return t
}
referencePlane = function(e, t, n, calculators) {

    var profileFamily, expr = arguments.length,
    metaManager = expr < 3 ? t : null   == =  calculators ? calculators = Object.getOwnPropertyDescriptor(t, n) : calculators;
    if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) metaManager = Reflect.decorate(e, t, n, calculators);
    else
    for (var s = e.length - 1; s  >=  0; s--)(profileFamily = e[s])  &&  (metaManager = (expr < 3 ? profileFamily(metaManager) : expr > 3 ? profileFamily(t, n, metaManager) : profileFamily(t, n))  ||  metaManager);
    return expr > 3  &&  metaManager  &&  Object.defineProperty(t, n, metaManager), metaManager
}([Object(s.elementMeta)("cbb3d8b2-5db3-46b6-84e7-0d1a76870392", dBReferencePlane)], referencePlane);
var Zo = function(e, t, n, calculators) {

    function profileFamily(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, expr) {

    function metaManager(e) {

        try {

            c(calculators.next(e))
        } catch (e) {

        expr(e)
    }
}

function s(e) {

    try {

        c(calculators.throw(e))
    } catch (e) {

    expr(e)
}
}

function c(e) {

    e.done ? n(e.value) : profileFamily(e.value).then(metaManager, s)
}
c((calculators = calculators.apply(e, t  ||  [])).next())
}))
};

function loadMaterial(e) {

    return Zo(this, void 0, void 0, (function*() {

        const t = e.getAllElementsByCtor(diyMaterilFaceDecorator);
        yield Promise.all(t.map((e => e.loadDecoratorResource()))), Object(s.syncTransact)(e, "打开文件加载材质", (() => t.forEach((e => e.markGRepDirty()))), {

            cantUndo: !0
        })
}))
}
class decoratedGRepCalculator extends s.BaseCalculator {

    getOutputProperty() {

        return Object(s.keyOf)("CALC_GRep")
    }
getInputPropertyIds() {

    const e = [...this._db.decoratorIds.values()].map((e => this._db.getDoc().getElementById(e))).filter((e => e instanceof iFaceDecorator));
    return [this._db.genPropertyId("decoratorIds"), this._db.genPropertyId("CALC_WhiteGRep"), ...e.map((e => [e.db.genPropertyId("CALC_GRep"), e.db.genPropertyId("textureRotation")]))].flat()
}
execute() {

    const e = this._db.CALC_WhiteGRep.clone(!1);
    let t;
    const n = this._db.decoratorIds.get("");
    return n  &&  (t = this._db.getDoc().getElementById(n)), e.traverse((e => {

        var n, calculators, profileFamily;
        if (e.getType()  ! ==   s.GNODE_TYPE.GFace) return;
        let expr;
        const metaManager = this._db.decoratorIds.get(e.id);
        if (metaManager  &&  (expr = this._db.getDoc().getElementById(metaManager)), expr instanceof diyPaveFaceDecorator) {

            const t = expr.getMixPave(),
            n = paveInfoUtil.getFacePaveInfo([e.geo]);
            t  &&  paveInfoUtil.updateMixPaveBackground(t, n)
        }
    const c = null   == =  (n = e.getStyle().face)  ||  void 0   == =  n ? void 0 : n.opacity;
    null   == =  (calculators = expr  ||  t)  ||  void 0   == =  calculators  ||  calculators.decorate([e.geo], e);
    const l = e.getStyle();
    c  &&  !(null   == =  (profileFamily = l.face)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.opacity)  &&  (l.face ? l.face.opacity = c : l.face = {

        opacity: c
    })
})), this._db.CALC_GRep = e, !0
}
}
s.CalculatorMgr.getInstance().registerElementCalculator(featuredForm, new decoratedGRepCalculator), s.CalculatorMgr.getInstance().registerElementCalculator(ngLightXX, new decoratedGRepCalculator);
class diyFaceDecoratorMgr {

    static compressDecorators(e) {

        const t = new Set,
        n = [];
        e.filterElements((e => {

            if (e instanceof iFaceDecorator) n.push(e);
            else if (e.getDecoratorIds) {

                [...e.getDecoratorIds().values()].forEach((e => {

                    s.DebugWarn.warn(!t.has(e.asInt()), "多个面引用同一个材质", "jinxun", "2022-02-10"), t.add(e.asInt())
                }))
        }
    return !1
}));
for (const calculators of n) t.has(calculators.id.asInt())  ||  e.deleteElementsById(calculators.id)
}
}

function $calculators(e, t, n) {

    let calculators, profileFamily, expr;
    if (t.getType()   == =  s.GNODE_TYPE.GNodeRef) {

        const metaManager = t,
        s = metaManager.getOriginGNode(),
        c = s.elementId,
        l = s.id,
        d = e.getElementById(c),
        u = castIMaterialElement(d);
        if (u) {

            const e = u.getDecoratorId(l);
            if (e instanceof diyPaveFaceDecorator) {

                calculators = e;
                const t = s.geo;
                if (t  &&  n) {

                    const e = metaManager.getMatrix() ? n.transformed(metaManager.getMatrix().inversed()) : n;
                    expr = calculators.getPavePt2d([t], e)
                }
        }
} else profileFamily = d
} else profileFamily = e.getElementById(t.elementId);
if (!calculators  &&  profileFamily  &&  castIMaterialElement(profileFamily)  &&  t instanceof s.GFace) {

    const metaManager = e.getElementById(profileFamily.getDecoratorId(t.id));
    metaManager instanceof diyPaveFaceDecorator  &&  (calculators = metaManager, n  &&  (expr = calculators.getPavePt2d([t.geo], n)))
}
if (calculators  &&  calculators.getMixPave()) return {

    paveDecorator: calculators,
    mixPave: calculators.getMixPave(),
    pos: expr  ||  calculators.getMixPave().BBox.getCenter().toXY()
}
}
var Qo = function(e, t, n, calculators) {

    function profileFamily(e) {

        return e instanceof n ? e : new n((function(t) {

            t(e)
        }))
}
return new(n  ||  (n = Promise))((function(n, expr) {

    function metaManager(e) {

        try {

            c(calculators.next(e))
        } catch (e) {

        expr(e)
    }
}

function s(e) {

    try {

        c(calculators.throw(e))
    } catch (e) {

    expr(e)
}
}

function c(e) {

    e.done ? n(e.value) : profileFamily(e.value).then(metaManager, s)
}
c((calculators = calculators.apply(e, t  ||  [])).next())
}))
};

function er(e, t) {

    var n, calculators, profileFamily;
    if (t) {

        (null   == =  (n = t.dependentSeekIds)  ||  void 0   == =  n ? void 0 : n.length)  &&  t.dependentSeekIds.forEach((t => t  &&  e.add(t))), (null   == =  (calculators = t.subpartSeekIds)  ||  void 0   == =  calculators ? void 0 : calculators.length)  &&  t.subpartSeekIds.forEach((t => t  &&  e.add(t)));
        {

            const n = Object(s.unzipDocFile)(t),
            calculators = new Set(n.doc.filter((e => "Instance"   == =  e._ctor_)).map((e => e.seekId))),
            expr = n.doc.find((e => "FamilyService"   == =  e._ctor_));
            if (null   == =  (profileFamily = null  ==  expr ? void 0 : expr.nestedDocUUIDToDocFiles)  ||  void 0   == =  profileFamily ? void 0 : profileFamily.length) {

                const t = expr.nestedDocUUIDToDocFiles.filter((e => calculators.has(e[0]))).map((e => e[1])).filter((e => !!e)).map((e => s.FileUtil.parse(e))).filter((e => e));
                if (!t.length) return;
                t.map((t => er(e, t)))
            }
    }
}
}

function loadMetaRecursively(e, t = !1, n = !1, calculators) {

    return Qo(this, void 0, void 0, (function*() {

        const profileFamily = new Set;
        yield function(e, t, n) {

            return Qo(this, void 0, void 0, (function*() {

                const calculators = Array.isArray(t) ? t : [t],
                profileFamily = calculators.filter((e => "string"  ==  typeof e));
                yield s.PmMetaMgr.getProductsBySeekIds(profileFamily, {

                    dontLoadContent: !n
                });
            for (const t of calculators) {

                let n;
                n = "string"  ==  typeof t ? Object(s.getPmFileBySeekIdSync)(t) : t, n  &&  er(e, n)
            }
    }))
}(profileFamily, e, t), calculators  &&  profileFamily.delete(calculators), yield s.PmMetaMgr.getProductsBySeekIds([...profileFamily], {

dontLoadContent: !t,
dontLoadOssFile: n
}).catch((e => console.error(e)))
}))
}
s.globalModelConfig.instanceReplace = !0
},
0: function(e, t, n) {

    e.exports = n("/7QA")
},
Ctxw: function(e, t) {

    e.exports = n(379314)
},
KJDk: function(e, t) {

    e.exports = n(857121)
},
Xjow: function(e, t) {

    e.exports = n(223720)
},
sa1H: function(e, t) {

    e.exports = n(786736)
},
uUtj: function(e, t) {

    e.exports = n(104553)
},
wElP: function(e, t) {

    e.exports = n(969029)
}
}))
}
