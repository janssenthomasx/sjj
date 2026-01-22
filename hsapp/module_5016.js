/**
 * Module: module_5016
 * Original ID: 5016
 */

(__unused_webpack_module, __nested_webpack_exports__, __nested_webpack_require_87798__) => {

    "use strict";
    __nested_webpack_require_87798__.d(__nested_webpack_exports__, {

        M: () => isCabinetDecoPanel,
        h: () => Handler
    });
var _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__ = __nested_webpack_require_87798__(5309),
_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0___default = __nested_webpack_require_87798__.n(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__ = __nested_webpack_require_87798__(9859),
_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1___default = __nested_webpack_require_87798__.n(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__),
three__WEBPACK_IMPORTED_MODULE_2__ = __nested_webpack_require_87798__(9604),
three__WEBPACK_IMPORTED_MODULE_2___default = __nested_webpack_require_87798__.n(three__WEBPACK_IMPORTED_MODULE_2__);

function isCabinetDecoPanel(e) {

    return e.contentType  &&  e.contentType.isTypeOf(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCatalog.ContentTypeEnum.CabinetDecoPanel)
}
class Handler {

    constructor(e) {

        this.updateVirtualContent = e => {

            if (!isCabinetDecoPanel(this.content)) return;
            const t = "virtualcontent_mesh",
            i = "virtualcontent_line",
            n = 10411214,
            s = this.content;
            let o = _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSConstants.Constants.CABINET_VIRTUAL_PATH_DEFAULT_DEPTH,
            r = e.node.findNode(t, !0),
            a = e.node.findNode(i, !0);
            if (r) r.setScale(new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.Vector3(1, s.ZScale, 1)),
            a.setScale(new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.Vector3(1, s.ZScale, 1));
            else {

                const l = new three__WEBPACK_IMPORTED_MODULE_2__.BoxBufferGeometry(s.XLength, s.ZLength, o),
                c = new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshBasicMaterial({

                    color: n,
                    opacity: 0,
                    transparent: !0
                });
            r = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertBufferGeometryToStreamingMesh(l), c, !1),
            r.setName(t),
            r.setTranslation(new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.Vector3(0, s.ZLength / 2, -s.YLength / 2 - o / 2)),
            e.node.addChild(r);
            const h = new three__WEBPACK_IMPORTED_MODULE_2__.EdgesGeometry(l, 1);
            a = T3Dx.Three2T3d.createMeshNode(T3Dx.Three2T3d.convertLineBufferGeometryToStreamingMesh(h), new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.LineBasicMaterial({

                color: n,
                opacity: 0,
                transparent: !0
            })),
        a.setName(i),
        a.setTranslation(r.getTranslation()),
        e.node.addChild(a)
    }
s.isFlagOn(_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.EntityFlagEnum.selected)  ||  e.mouseOver ? (r.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getMaterial().setOpacity(.5), a.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getMaterial().setOpacity(.5)) : (r.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getMaterial().setOpacity(0), a.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getMaterial().setOpacity(0))
},
this.getSelfLocateMeshResults = e => {

    var t = e.filter((e => this.scaleRule.meshes[e.getName()]  &&  this.scaleRule.meshes[e.getName()].self_locate)),
    i = new Map;
    t.forEach((e => i.set(e.getName(), new Array))),
    t.forEach((e => {

        this.scaleRule.meshes[e.getName()].dependencies  &&  this.scaleRule.meshes[e.getName()].dependencies.forEach((t => {

            i.get(e.getName()).push(t)
        }))
}));
for (var n = new Array; i.size > 0;) {

    var s = !1;
    if (i.forEach(((e, t) => {

        0   == =  e.length  &&  (s = !0, n.push(t), i.delete(t), i.forEach((e => {

            e.find((e => e   == =  t))  &&  e.xRemove(t)
        })))
})), !s) break
}
var o = new Map;
return n.forEach((e => {

    var t = new Array;
    this.scaleRule.meshes[e].dependencies  &&  this.scaleRule.meshes[e].dependencies.forEach((e => t.push(o.get(e))));
    var i = this.getSelfLocateMeshResult(this.meshesMap.get(e), t);
    o.set(e, i)
})),
o
},
this.content = e,
this.scaleRule = e.metadata.scaleRule  &&  e.metadata.scaleRule.data,
this.meshesMap = new Map
}
getObjectNames() {

    let e = [];
    return [_ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Model.CustomizedCabinetComponentEnum.Body,
        "cbnt_glass"].forEach((t => {

        for (let i in this.this.scaleRule.meshes)
        if (i.ovrd_mtl   == =  t) {

            e.push(t);
            break
        }
})),
e
}
setDirty(e) {

    e  &&  isCabinetDecoPanel(this.content)  &&  (e.dirty = !0)
}
_isBodyMesh(e) {

    const t = this.scaleRule.meshes[e.getName()];
    return t  &&  "cbnt_body"   == =  t.ovrd_mtl
}
updateMaterialData() {
}
toGraphicsData() {
}
updateGraphicsData() {

    var e = HSApp.App.getApp().getActive3DView().displayList[this.content.ID];
    0  ==  this.meshesMap.size  &&  e.meshes  &&  e.meshes.all.length > 0  &&  (1   == =  e.meshes.all.length  &&  1   == =  Object.keys(this.scaleRule.meshes).length  &&  e.meshes.all[0].setName(Object.keys(this.scaleRule.meshes)[0]), this.boundingSize = this.getMeshesBounding(e.meshes.all).getSize(), e.meshes.all.forEach((e => this.meshesMap.set(e.getName(), e))))
}
getMeshesBounding(e) {

    let t = new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.BoundingBox;
    return e.forEach((e => {

        let i = this.getMeshBounding(e);
        t.merge(i)
    })),
t
}
getMeshBounding(e) {

    let t = this.content.seekId + "_" + e.getName();
    return Handler.BoundingBoxData.has(t)  ||  Handler.BoundingBoxData.set(t, e.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getBoundingBox().clone()),
    Handler.BoundingBoxData.get(t)
}
getBoundingSize(e) {

    const t = e.getComponent(_ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.MeshComponent).getBoundingBox();
    var i = t.getSize();
    return _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(i.x, 0)  &&  (i.x = 2 * t.max.x),
    _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(i.y, 0)  &&  (i.y = 2 * t.max.y),
    _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.nearlyEquals(i.z, 0)  &&  (i.z = 2 * t.max.z),
    i
}
getSelfLocateMeshResult(mesh, dependencies) {

    var meshName = mesh.getName(),
    bounding = this.getMeshBounding(mesh),
    property = this.scaleRule.meshes[mesh.getName()],
    size = bounding.getSize(),
    leftOffset = bounding.min.x - -this.boundingSize.x / 2,
    rightOffset = this.boundingSize.x / 2 - bounding.max.x,
    bottomOffset = bounding.min.y - -this.boundingSize.y / 2,
    topOffset = this.boundingSize.y / 2 - bounding.max.y,
    v_dependency = "";
    dependencies  &&  dependencies.length > 0  &&  dependencies.forEach((e => {

        v_dependency  +=  "var " + e.name + " = {
            width:" + e.width + ", height:" + e.height + ", x:" + e.x + ", y:" + e.y + ", z:" + e.z + "
        };"
}));
var variables0 = "var mesh= {
    width:" + size.x + ", height:" + size.y + "
};
var model = {
    width: " + this.boundingSize.x + ", height:" + this.boundingSize.y + "
};
",
variables1 = "var leftOffset =" + leftOffset + ", rightOffset = " + rightOffset + ", bottomOffset =" + bottomOffset + ", topOffset=" + topOffset + ";
",
variables2 = "var content = {

    width :" + this.content.XSize + ", height:" + this.content.ZSize + "
};
",
widthEquation = v_dependency + variables0 + variables1 + variables2 + property.width,
width = eval(widthEquation),
heightEquation = v_dependency + variables0 + variables1 + variables2 + property.height,
height = eval(heightEquation),
variables3 = "var width=" + width + ", height=" + height + ";
",
x = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.x),
y = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.y),
z = eval(v_dependency + variables0 + variables1 + variables2 + variables3 + property.z);
return {

    name: meshName,
    width,
    height,
    x,
    y,
    z
}
}
updateSelfLocateMeshes(e) {

    this.getSelfLocateMeshResults(e).forEach((e => {

        var t = this.meshesMap.get(e.name),
        i = this.getMeshBounding(t).getSize();
        t.setScale(new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.Vector3(e.width / i.x, e.height / i.y, 1));
        var n = {

            x: e.x,
            y: e.y,
            z: e.z
        },
    s = HSApp.View.T3d.Util.ModelSpaceToViewSpace(n);
    t.setTranslation(new _ali_t3d_js__WEBPACK_IMPORTED_MODULE_0__.Vector3(s.x, s.y, s.z))
}))
}
computeScaleFactor(e, t) {

    let i = 1;
    return isCabinetDecoPanel(e) ? _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.isZero(t.x)  ||  (i = e.XLength / t.x) : _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.isZero(t.y) ? _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.isZero(t.x) ? _ali_homestyler_tools_core__WEBPACK_IMPORTED_MODULE_1__.HSCore.Util.Math.isZero(t.z)  ||  (i = e.YLength / t.z) : i = e.XLength / t.x : i = e.ZLength / t.y,
    i
}
}
Handler.BoundingBoxData = new Map
}
