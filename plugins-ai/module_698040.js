/**
 * Module: module_698040
 * Original ID: 698040
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}

function d(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var g = function(e, t) {

    return e.reduce((function(e, t) {

        return e  &&  e[t] ? e[t] : null
    }), t)
};
t.default = function(e) {

    function t(e, n, a, i, r, l) {

        var s;
        return (0, o.default)(this, t),
        (s = u(this, t))._meta = e,
        s._schema = e.userSchema  ||  JSON.parse(JSON.stringify(e.userFreeData)),
        delete s._meta.userSchema,
        1   == =  s._meta.pAssemblyVersion ? (s._meta.userFreeData  &&  s._meta.userFreeData.assemblies  &&  s._meta.userFreeData.assemblies[0].peerSnappingObjects  &&  (s._meta.userFreeData.peerSnappingObjects = s._meta.userFreeData.assemblies[0].peerSnappingObjects, delete s._meta.userFreeData.assemblies[0].peerSnappingObjects), s._snappedObjects = g(["userFreeData", "peerSnappingObjects"], e)) : s._snappedObjects = g(["userFreeData", "assemblies", "0", "peerSnappingObjects"], e),
        s._position = n  ||  {

            x: 0,
            y: 0,
            z: void 0
        },
    s._rotation = a  ||  0,
    s._host = r,
    s._scale = i,
    s._flip = l  ||  0,
    s.prevProcessors = HSCore.Model.PAssemblyProcessor.getPrevProcessorsForNewDataModel(),
    s.postProcessors = HSCore.Model.PAssemblyProcessor.getPostProcessorsForNewDataModel(),
    s
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "_addPAssembly",
        value: function(e) {

            HSCore.Util.Content.addPAssembly(e)
        }
}, {

key: "onCommit",
value: function() {

    var e = this,
    t = HSApp.App.getApp(),
    n = t.floorplan;
    this.prevProcessors.forEach((function(t) {

        t(e._meta, e._schema)
    }));
var a = this._schema.type,
o = this.getPAssemblyClass(a).create(this._meta, this._schema);
this.postProcessors.forEach((function(n) {

    try {

        n(e._meta, o)
    } catch (e) {

    console.error("".concat(n.name, " error: ").concat(e));
    var a = "[Plugin contentedit]: oncommit error";
    t.errorLogger.push(a, {

        errorStack: new Error(a),
        description: a,
        errorInfo: {

            info: e,
            path: {

                file: "homestyler-tools-web/web/plugin/contentedit/request/addpassemblyrequest.js",
                functionName: "onCommit()"
            }
    }
})
}
}));
var i = n.scene.activeLayer;
return this._spec = HSCore.Util.Content.getPAssemblySpec(o), this._spec.host = this._host, this._spec.parent = i, this._addPAssembly(this._spec), o.x = this._position.x, o.y = this._position.y, this._scale  &&  (o.XScale = this._scale.XScale, o.YScale = this._scale.YScale, o.ZScale = this._scale.ZScale), void 0  ! ==   this._position.z  &&  (o.z = this._position.z), "number"  ==  typeof this._rotation ? o.ZRotation = this._rotation : (o.XRotation = this._rotation.x, o.YRotation = this._rotation.y, o.ZRotation = this._rotation.z), this._createSnappedObject(o), o
}
}, {

key: "getPAssemblyClass",
value: function(e) {

    var t = {
    };
return t[HSCore.Model.PModelTypes.ePAssembly] = HSConstants.ModelClass.NgPAssembly, t[HSCore.Model.PModelTypes.ePSlidingDoor] = HSConstants.ModelClass.NgPSlidingDoor, t[HSCore.Model.PModelTypes.ePSlidingDoorLeaf] = HSConstants.ModelClass.NgPSlidingDoorLeaf, HSCore.Model.Entity.getClass(t[e])
}
}, {

key: "_createSnappedObject",
value: function(e) {

    var t = this;
    this._snappedObjects  &&  (this._addSnappedContentRequsts = [], this._snappedObjects.forEach((function(n) {

        var a = t._createSnappedObjectRequest(n, e);
        a  &&  t._addSnappedContentRequsts.push(a)
    })), this._addSnappedContentRequsts.forEach((function(e) {

    e.onCommit()
})))
}
}, {

key: "_createSnappedObjectRequest",
value: function(e, t) {

    var n = e.seekId,
    a = e.childId;
    if (n) {

        var o = HSApp.App.getApp().catalogManager.getBuildingProductMeta(n);
        if (o) {

            var i = null;
            e.offset  &&  (i = Object.assign({
            }, e.offset));
        var r = {

            x: 0,
            y: 0,
            z: 0
        },
    l = t,
    s = l.z + l.ZLength * l.ZScale;
    if (a) {

        var c = t.getChild(a);
        c  &&  (l = c, c instanceof HSCore.Model.PExtruding  &&  (s = HSCore.Util.PAssembly.getPExtrudingHeight(c)))
    }
r = {

    x: t.x,
    y: t.y,
    z: s
};
var u = o.contentType,
p = g(["metadata", "extension", "objInfo", "planes", "cbnt_snap_plane", "points", "0", "z"], o);
if (p ? r.z  -=  p : u.isTypeOf([HSCatalog.ContentTypeEnum.Cabinet, HSCatalog.ContentTypeEnum.Sink]) ? r.z  -=  .194 : u.isTypeOf([HSCatalog.ContentTypeEnum.VentilationWallAttached, HSCatalog.ContentTypeEnum.VentilationCeilingAttached])  &&  (r.z = l.z), i) {

    if (!HSCore.Util.Math.nearlyEquals(0, this._rotation)) {

        var d = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, i, this._rotation);
    i.x = d.x, i.y = d.y
}
r.x  +=  i.x, r.y  +=  i.y, r.z  +=  i.z
}
var f = this._rotation;
return e.rotation  &&  (f = this._rotation + e.rotation.z), e.force  &&  (Number.isNaN(e.force.z)  ||  (r.z = e.force.z)), HSApp.App.getApp().transManager.createRequest(HSFPConstants.RequestType.AddContent, [o, r, f, null, t])
}
}
}
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Content.removePAssembly(this._spec.pAssembly), this._addSnappedContentRequsts  &&  this._addSnappedContentRequsts.forEach((function(e) {

        e.onUndo()
    })), d(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    d(t, "onRedo", this, 3)([]), this._addSnappedContentRequsts  &&  this._addSnappedContentRequsts.forEach((function(e) {

        e.onRedo()
    })), this._addPAssembly(this._spec)
}
}, {

key: "createPAssembly",
value: function(e, t) {

    var n = HSApp.App.getApp().transManager,
    a = n.createRequest(HSFPConstants.RequestType.AddPAssembly, [e, t]);
    n.commit(a)
}
}])
}(HSCore.Transaction.Request)
}
