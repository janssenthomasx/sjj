/**
 * Module: module_88730
 * Original ID: 88730
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.refreshThumbnail = function(e) {

    t = function(e, t, n) {

        var i = new Blob([t], {

            type: "text/plain;
            charset=".concat(document.characterSet)
        }),
    r = JSON.stringify(n),
    l = a.fromUUID(e),
    s = [];
    s.push(o(i, {

        key: "thumb",
        resName: "".concat(l, ".obj"),
        contentType: "text/plain"
    })),
s.push(o(r, {

    key: "thumb",
    resName: "".concat(l, ".json"),
    contentType: "application/json"
})),
Promise.all(s).then((function(t) {

    if (t  &&  t.length > 0) {

        var n = [{

                meta: "obj",
                url: t[0]
            }];
    t.length > 1  &&  n.push({

        meta: "cabinet",
        url: t[1]
    }),
function(e, t) {

    var n = "".concat(e, "/mw/product/shareModel/iso/ezhome?channel=cabinet");
    return NWTK.ajax.post(n, t, {

        headers: {

            "X-SID": "Bearer " + adskUser.sid,
            "Content-Type": "application/json"
        }
}).then((function(e) {

return e
})).catch((function(e) {
}))
}("http://123.56.5.77:30001", {

id: e,
files: n,
productType: "3D"
}).then((function(e) {
}))
}
}))
},
n = function(e, t) {

    e.forEachChild((function(e) {

        var a = i.find((function(t) {

            return t.entity   == =  e
        }));
    if (a) {

        var o = a.node;
        o.updateMatrixWorld(!0), o.traverse((function(e) {

            if (e instanceof THREE.Mesh) {

                var n = e.clone();
                n.geometry = e.geometry.clone(), n.material = e.material.clone(), t.addMesh(n, o.matrix)
            }
    }))
}
n(e, t)
}))
},
i = HSApp.App.getApp().getActive3DView().displayLayers.content.getAllChildren(),
i.forEach((function(e) {

    var a = e.entity,
    o = HSCatalog.ContentTypeEnum.ext_CustomizedFurniture,
    i = a instanceof HSCore.Model.PAssembly  &&  o.find((function(e) {

        return a.contentType.isTypeOf(e)
    }))  &&  !(Object.values(a.parents)[0] instanceof HSCore.Model.PContent);
if (i) {

    var r = a.getUniqueParent();
    i = r  &&  r instanceof HSCore.Model.Floorplan
}
if (i) {

    var l, s = new HSApp.Ext.Threejs.OBJExport;
    n(a, s), a.contents  &&  (l = Object.values(a.contents).map((function(e) {

        return {

            seekId: e.seekId,
            x: e.x,
            y: e.y,
            z: e.z
        }
}))), s.export((function(e) {

return t(a.seekId, e, l)
}))
}
}));
var t,
n,
i
};
var a = n(325289)();

function o(e, t) {

    return new Promise((function(n, a) {

        adskUser.sid ? HSApp.Io.Request.Render.uploadFile(e, t).then((function(e) {

            n(e)
        })).catch((function(e) {

        a(e)
    })) : a()
}))
}
}
