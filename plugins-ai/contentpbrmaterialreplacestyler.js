/**
 * Module: ContentPBRMaterialReplaceStyler
 * Original ID: 881551
 * Exports: ContentPBRMaterialReplaceStyler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContentPBRMaterialReplaceStyler = void 0,
t.yUp = function() {

    for (var e, t, n, a = arguments.length, i = new Array(a), r = 0; r < a; r++) i[r] = arguments[r];
    if (3   == =  i.length) e = i[0],
    t = i[1],
    n = i[2];
    else if (Array.isArray(i[0])) {

        var l = (0, o.default)(i[0], 3);
        e = l[0],
        t = l[1],
        n = l[2]
    } else {

    var s = i[0];
    e = s.x,
    t = s.y,
    n = s.z
}
return new THREE.Vector3(e, n, -t)
};
var o = a(n(416996)),
i = a(n(420799)),
r = a(n(684190)),
l = a(n(999944)),
s = n(635589);
t.ContentPBRMaterialReplaceStyler = function() {

    return (0, l.default)((function e() {

        var t = this;
        (0, r.default)(this, e), this.iframe = void 0, this.restoreTask = [], this.signalHook = void 0, this.materialPartMap = new Map, this.app = HSApp.App.getApp(), this.entity = void 0, this.messageHandler = function(e) {

            if ("loaded"   == =  e.data.msgId  &&  "scene"   == =  e.data.type) {

                HSApp.UI.FullScreenLoading.hide();
                var n = s.HSCore.Util.Layer.getEntityBaseHeight(t.entity);
                t.postMessage({

                    type: "model",
                    msgId: "transform",
                    data: {

                        position: [t.entity.x, t.entity.z + n, -t.entity.y],
                        rotation: [t.entity.XRotation, -t.entity.ZRotation, t.entity.YRotation],
                        scale: [t.entity.XScale, t.entity.ZScale, t.entity.YScale]
                    }
            }), t.updateCamera(), t.entity.materialsMap.forEach((function(e) {

            t.updateMaterial(t.entity, e)
        })), t.signalHook.listen(t.app.signalNewAnimationFrame, (function() {

        t.app.getActive3DView().renderingMgr.context.needsRendering  &&  t.iframe.contentWindow  &&  (t.app.getActive3DView().renderingMgr.context.needsRendering = !1, t.updateCamera(), t.iframe.contentWindow.viewer.cameraControls.update(), t.iframe.contentWindow.viewer.render())
    }))
}
}, this.signalHook = new s.HSCore.Util.SignalHook(this)
}), [{

    key: "init",
    value: function(e) {

        var t = this;
        HSApp.UI.FullScreenLoading.show(ResourceManager.getString("load_product_start"));
        var n = this.app.appSettings.renderingMode;
        this.app.appSettings.renderingMode = "", this.restoreTask.push((function() {

            t.app.appSettings.renderingMode = n
        })), this.entity = e, this.initIframe(e), this.changeEntityMaterial(e), this.selectChange(e), this.changeCamera()
}
}, {

key: "destroy",
value: function() {

    var e;
    this.signalHook.unlistenAll(), null   == =  (e = this.iframe)  ||  void 0   == =  e  ||  e.remove(), this.restoreTask.forEach((function(e) {

        return e()
    })), this.restoreTask.length = 0, window.removeEventListener("message", this.messageHandler)
}
}, {

key: "initIframe",
value: function(e) {

    var t = document.createElement("iframe");
    t.src = "/view3dpbr/index.html?model=".concat(e.seekId), t.style.cssText = "\n width: 100%;
    \n height: 100%;
    \n position: absolute;
    \n left: 0;
    \n top: 0;
    \n pointer-events: none;
    \n ", document.querySelector("#editor3d").appendChild(t), this.iframe = t, window.addEventListener("message", this.messageHandler)
}
}, {

key: "changeEntityMaterial",
value: function(e) {

    var t = this,
    n = function(n) {

        t.updateMaterial(e, n.target)
    };
e.materialsMap.forEach((function(e) {

    t.signalHook.listen(e.signalDirty, n)
})), this.signalHook.listen(e.signalMaterialChanged, (function(a) {

a.data.newMaterial ? (t.updateMaterial(e, a.data.newMaterial), t.signalHook.listen(a.data.newMaterial.signalDirty, n)) : t.postMessage({

    type: "material",
    msgId: "set_material",
    data: {

        part: a.data.component
    }
}), a.data.oldMaterial  &&  t.signalHook.unlisten(a.data.oldMaterial.signalDirty, n)
}))
}
}, {

key: "selectChange",
value: function(e) {

    var t = this;
    this.signalHook.listen(this.app.selectionManager.signalSelectionChanged, (function() {

        var e, n = null   == =  (e = t.app.selectionManager.selected(!1)[0])  ||  void 0   == =  e ? void 0 : e.meshName;
        t.postMessage({

            type: "model",
            msgId: "selected",
            data: n
        })
}));
var n = this.app.getActive3DView().displayList[e.id];
this.signalHook.listen(null  ==  n ? void 0 : n.signalContentMeshHover, (function(e) {

    t.postMessage({

        type: "model",
        msgId: "hover",
        data: "onMouseOver"   == =  (null  ==  e ? void 0 : e.data.type) ? null  ==  e ? void 0 : e.data.param.meshName : ""
    })
}))
}
}, {

key: "changeCamera",
value: function() {

    var e = this,
    t = HSApp.App.getApp().environmentManager.activeEnvironment._camera.signalFieldChanged;
    this.signalHook.listen(t, (function() {

        e.updateCamera()
    }))
}
}, {

key: "getPlugin",
value: function(e) {

    return this.app.pluginManager.getPlugin(e)
}
}, {

key: "updateCamera",
value: function() {

    var e = this.getPlugin("hsw.plugin.render.Plugin").getHandler(),
    t = e.getViewportOption(),
    n = e._getCamera(t),
    a = this.app.getActive3DView().camera,
    o = a.getAspect(),
    i = a.getFov(),
    r = 180 / Math.PI * (2 * Math.atan(Math.tan(i * Math.PI / 180 * .5) * o));
    n.fov = r, this.postMessage({

        type: "camera",
        msgId: "set_camera",
        data: n
    })
}
}, {

key: "updateMaterial",
value: function(e, t) {

    var n = this;
    [].concat((0, i.default)(e.meshMaterials.entries()), (0, i.default)(e.materialsMap.entries())).filter((function(e) {

        return e[1]   == =  t
    })).map((function(e) {

    return e[0]
})).forEach((function(e) {

var a, o = t.saveToJSON().data[0];
o.offsetX = t.offsetX, o.offsetY = t.offsetY, o.rotation = t.rotation, o.initTileSize_x = t.initTileSize_x, o.initTileSize_y = t.initTileSize_y;
var i = "update_material";
(null   == =  (a = n.materialPartMap.get(e))  ||  void 0   == =  a ? void 0 : a.seekId)  ! ==   o.seekId  &&  (i = "set_material"), n.materialPartMap.set(e, o), n.postMessage({

    type: "material",
    msgId: i,
    data: {

        part: e,
        material: o
    }
})
}))
}
}, {

key: "postMessage",
value: function(e) {

    var t;
    null   == =  (t = this.iframe)  ||  void 0   == =  t  ||  t.contentWindow.syncScene(e)
}
}])
}()
}
