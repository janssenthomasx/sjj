/**
 * Module: module_722111
 * Original ID: 722111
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
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = u(this, t)).newContent = e,
        a.oldContent = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i, r = this.oldContent;
            return this.oldContent ? (this.append(this.mgr.createRequest(HSFPConstants.RequestType.DeleteProduct, [r])), this.oldContentInfo = this._getOldContentInfo(this.oldContent), this._restoreProperty(this.oldContentInfo), (e = t, n = "onCommit", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(a, e)
            } : i)([]), this.newContent instanceof HSCore.Model.ParametricOpening  &&  this.newContent.signalValidityChanged.dispatch(!1), HSApp.App.getApp().signalPropertyBarRefresh.dispatch(), HSApp.App.getApp().selectionManager.select(this.newContent), this.newContent) : this.newContent
    }
}, {

key: "_getOldContentInfo",
value: function(e) {

    var t = {
    };
if (t.position = {

    x: e.x,
    y: e.y,
    z: e.z
}, this.oldContent.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  this.oldContent.parameters ? (t.width = this.oldContent.parameters.sideB, t.height = this.oldContent.parameters.height) : (t.width = this.oldContent.XSize, t.height = this.oldContent.ZSize), t.host = e.getHost(), t.parent = e.getUniqueParent(), t.rotation = e.rotation, t.swing = e.swing, t.anchor = e.anchor, t.anchorAxis = e.anchorAxis, t.angle = e.angle, t.isOpened = e.isOpened, e.instanceOf(HSConstants.ModelClass.NgOpening)) {

var n = {

    isDoorStoneMaterialEnabled: e.isDoorStoneMaterialEnabled(),
    doorstoneMaterial: e.getBottomFaceMaterial()
};
t.doorstoneMaterialInfo = n
}
return t
}
}, {

key: "_restoreProperty",
value: function(e) {

    var t = this,
    n = this.newContent,
    a = e.host;
    if (n.x = e.position.x, n.y = e.position.y, n.z = e.position.z, n instanceof HSCore.Model.ParametricOpening) {

        if (this.oldContent instanceof HSCore.Model.ParametricOpening) {

            var o = {
            };
        this.oldContent.storeProperty.forEach((function(e, a) {

            if (!a.includes("#")) {

                o[a] = e;
                var i = t.oldContent.metaInfo.dependentMetaDates.find((function(t) {

                    return t.id   == =  e
                }));
            i  &&  n.metaInfo.dependentMetaDates.push(i)
        }
})), n.setParams(o)
}
new HSCore.Util.OpeningSnapHelper(n, n.getUniqueParent(), !0).snapToWall()
} else {

if (n.instanceOf(HSConstants.ModelClass.NgCornerWindow)) {

    if (n.parameters) {

        var i = _.cloneDeep(n.parameters);
        n.parameters.sideB = e.width, n.parameters.height = e.height, n.parameters.elevation = e.position.z, n.parameters = i
    }
} else n.resize  &&  n.resize(e.width, n.YSize, e.height);
if (a  &&  a.instanceOf(HSConstants.ModelClass.NgWall)  &&  ((this._getDefAutofit(n)  ||  n.instanceOf(HSConstants.ModelClass.NgOpening))  &&  (a.instanceOf(HSConstants.ModelClass.NgWall), HSCore.Util.Content.autoFitToWall(a, n)), n.assignTo(a), n.refreshBoundInternal(), !n.instanceOf(HSConstants.ModelClass.NgOpening)  &&  !n.instanceOf(HSConstants.ModelClass.DOpening)  &&  HSApp.Snapping  &&  void 0  ! ==   HSApp.Snapping.Helper)) {

    var r = this._getMinMoveVecToWall(n, a);
    n.x  +=  r.x, n.y  +=  r.y;
    var l = new HSApp.Snapping.Helper(n),
    s = this._getSnappingStrategies(l, n);
    l.strategies = s, l.doSnapping({

        snapOffset: .1,
        autoFitEnable: this._getDefAutofit(n)
    })
}
n.angle = e.angle, n.instanceOf(HSConstants.ModelClass.NgOpening)  &&  (n.isOpened = e.isOpened, e.swing  &&  (n.swing = e.swing), e.doorstoneMaterialInfo  &&  (n.setDoorStoneMaterialStatus(e.doorstoneMaterialInfo.isDoorStoneMaterialEnabled), n.setBottomFaceMaterial(e.doorstoneMaterialInfo.doorstoneMaterial)))
}
}
}, {

key: "_getMinMoveVecToWall",
value: function(e, t) {

    var n, a, o = function(e) {

        var n = HSCore.Util.Math.getClosestSegmentPoint(e, t.from, t.to);
        return new HSCore.Util.Math.Vec2(n.x - e.x, n.y - e.y)
    },
i = o(e);
if (HSCore.Util.Math.isZero(i.magnitude())) return {

    x: 0,
    y: 0
};
e.outline.forEach((function(e) {

    var t = o(e),
    r = HSCore.Util.Math.Vec2.dot(t, i);
    n ? r < a  &&  (a = r, n = t) : (a = Number.MAX_VALUE, n = t)
}));
var r = i.normalize().scale(t.width / 2);
return n.subtract(r)
}
}, {

key: "_getDefAutofit",
value: function(e) {

    if (e.instanceOf(HSConstants.ModelClass.NgCustomizedModel)) return !0;
    var t = e.contentType;
    return t  &&  t.isTypeOf(HSCatalog.ContentTypeEnum.ext_AutoRotate)
}
}, {

key: "_getSnappingStrategies",
value: function(e, t) {

    var n = {
    };
return HSApp.Snapping.getContentSnappingStrategies(t).map((function(a) {

    var o = n[a.ClassName] ? n[a.ClassName].doSnappingCallback : void 0,
    i = n[a.ClassName] ? n[a.ClassName].vialidatorCallback : void 0;
    return new a(t, e, o, i)
}))
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
