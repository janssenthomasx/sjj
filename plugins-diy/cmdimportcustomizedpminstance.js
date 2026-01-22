/**
 * Module: CmdImportCustomizedPMInstance
 * Original ID: 176860
 * Exports: CmdImportCustomizedPMInstance
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdImportCustomizedPMInstance = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
d = a(n(713688)),
u = a(n(690294)),
p = n(635589);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.CmdImportCustomizedPMInstance = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = g(this, t))._getLastMousePosition = function() {

            var e = n._userInputPlugin.getMousePosition();
            return n._app.activeView.pick(e)
        },
    n._app = HSApp.App.getApp(),
    n._session,
    n._meta = e,
    n._userInputPlugin = n._app.pluginManager.getPlugin(HSFPConstants.PluginType.UserInput),
    n._fp = p.HSCore.Doc.getDocManager().activeDocument,
    n._originMousePos = {

        x: 0,
        y: 0,
        z: 0
    },
n.snapScreenOffset = 15,
n.defaultSnapOffset = .1,
n.snapOffset = n.defaultSnapOffset,
n
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager;
            this._session = e.startSession()
        }
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "mousemove":
        this._onMove(n);
        break;
        case "click":
        this._onComplete();
        break;
        case "keydown":
        n  &&  n.keyCode  &&  27   == =  n.keyCode  &&  this._onCancel()
    }
return !!(a = t, o = "onReceive", i = this, r = 3, l = (0, d.default)((0, c.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

    return l.apply(i, e)
} : l)([e, n]);
var a, o, i, r, l
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = this,
    n = [];
    return this._app.is3DViewActive() ? (n.push(HSApp.Snapping.SnapToFloor3D), n.push(HSApp.Snapping.SnapToWall3D), n.push(HSApp.Snapping.SnapToCeiling3D)) : n.push(HSApp.Snapping.SnapToWall2D), n.map((function(n) {

        return new n(t._previewEntity, e, void 0, void 0)
    }))
}
}, {

key: "_onMove",
value: (s = (0, i.default)(o.default.mark((function e(t) {

    var n, a, i, r;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this.mgr.freezeProcess(), this._previewCreate) {

                e.next = 1;
                break
            }
        return e.next = 1, this._makePreview();
        case 1:
        if (this._previewEntity) {

            e.next = 2;
            break
        }
    return this.mgr.unfreezeProcess(), e.abrupt("return");
    case 2:
    n = {
    }, this._preMousePos ? t.position  &&  (n = {

    x: t.position[0],
    y: t.position[1],
    z: t.position.length > 2 ? t.position[2] : void 0
}) : (n = this._getLastMousePosition(), this._preMousePos = this._originMousePos), n.x = void 0  ! ==   n.x ? n.x : this._preMousePos.x, n.y = void 0  ! ==   n.y ? n.y : this._preMousePos.y, n.z = void 0  ! ==   n.z ? n.z : this._preMousePos.z, a = {

x: n.x - this._preMousePos.x,
y: n.y - this._preMousePos.y,
z: n.z - this._preMousePos.z
}, i = this._previewEntity.z, this._previewEntity.x = this._previewEntity.x + a.x, this._previewEntity.y = this._previewEntity.y + a.y, this._previewEntity.z = this._previewEntity.z + a.z, r = {

ctrlKey: t.event.ctrlKey,
shiftKey: t.event.shiftKey,
altKey: t.event.altKey,
vectors: t.vectors,
linearMove: t.linearMove,
mousePosition: {

    x: t.position[0],
    y: t.position[1],
    z: t.position.length > 2 ? t.position[2] : this._previewEntity.z
},
pickedLayer: t.pickedLayer ? t.pickedLayer : this._app.floorplan.scene.activeLayer,
pickResults: t.mouseOver
}, t.modelToScreen  &&  (this.snapOffset = this.snapScreenOffset / t.modelToScreen), this.snapOffset > this.defaultSnapOffset  &&  (this.snapOffset = this.defaultSnapOffset), this._doSnapping(i, !1, r), this._preMousePos = {

x: this._previewEntity.x,
y: this._previewEntity.y,
z: this._previewEntity.z
}, this.mgr.unfreezeProcess();
case 3:
case "end":
return e.stop()
}
}), e, this)
}))), function(e) {

return s.apply(this, arguments)
})
}, {

key: "_doSnapping",
value: function(e, t, n) {

    if (this.snappingHelper) {

        this.snappingHelper.activateLayer(n.pickedLayer);
        var a = this._app.primaryViewMode  ! ==   HSApp.View.ViewModeEnum.FirstPerson,
        o = this.snappingHelper.doSnapping({

            snapOffset: this.snapOffset,
            autoFitEnable: !1,
            ignoreSnapOffset: !1,
            vectors: n.vectors,
            notZ: t,
            fixedZValue: t ? e : void 0,
            freeMove: n.ctrlKey,
            stretchInSpace: n.altKey,
            constraintInRoom: !1,
            constraintInPolygon: !1,
            polygon: undefined,
            room: void 0,
            trySnapToAllContents: a,
            defaultGround: n.defaultGround,
            freeMoveSnap: n.freeMoveSnap,
            pickResults: n.pickResults,
            linearMove: n.linearMove,
            mousePosition: n.mousePosition
        });
    this.snappingResult = o
}
}
}, {

key: "_onCancel",
value: function() {

    this._clearPreview(), this._session  &&  this._session.end(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

        e.clean()
    })), this.context.app.cmdManager.cancel(this)
}
}, {

key: "_onComplete",
value: (a = (0, i.default)(o.default.mark((function e() {

    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (this._previewEntity) {

                e.next = 1;
                break
            }
        return e.abrupt("return");
        case 1:
        this.mgr.complete(this), this._session  &&  this._session.commit(), this.snappingHelper  &&  this.snappingHelper.strategies.forEach((function(e) {

            e.clean()
        }));
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "_makePreview",
value: (n = (0, i.default)(o.default.mark((function e() {

    var t, n, a, i, r, l = this;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = this.context.transManager, n = this._meta.userFreeData, !(a = this._meta.attributes.find((function(e) {

                return "attr-personal-custom-model-url"   == =  e.id
            })))  ||  !a.free[0]) {

            e.next = 2;
            break
        }
    return e.next = 1, fetch(a.free[0]).then((function(e) {

        return e.json()
    }));
case 1:
n = e.sent;
case 2:
if (n) {

    e.next = 3;
    break
}
return this._onCancel(), e.abrupt("return");
case 3:
i = n.modelInfo.scale, r = n.modelInfo.rotation, this._request = t.createRequest(HSFPConstants.RequestType.ImportCustomizedPMInstanceModel, [this._fp, n.model3d, this._meta.contentType, n.modelInfo.pos, n.modelInfo.XLength, n.modelInfo.YLength, n.modelInfo.ZLength, i, r]), this.context.transManager.commitAsync(this._request).then((function(e) {

    if (e) {

        l._previewEntity = e;
        var t = HSApp.Selection.Manager;
        t.unselectAll(), t.select(l._previewEntity), l._originMousePos.x = l._previewEntity.x, l._originMousePos.y = l._previewEntity.y, l._originMousePos.z = l._previewEntity.z, e  &&  e.refreshBoundInternal  &&  e.refreshBoundInternal(), l.snappingHelper = new HSApp.Snapping.Helper(l._previewEntity);
        var n = l._getSnappingStrategies(l.snappingHelper);
        l.snappingHelper.strategies = n
    }
})), this._previewCreate = !0;
case 4:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "_clearPreview",
value: function() {

    this._previewEntity  &&  HSApp.Util.CustomizedPMModel.removeCustomizedPMInstance(this._previewEntity)
}
}]);
var n,
a,
s
}(HSApp.Cmd.Command)
}
