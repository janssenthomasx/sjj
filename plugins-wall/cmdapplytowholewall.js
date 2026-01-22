/**
 * Module: CmdApplyToWholeWall
 * Original ID: 221938
 * Exports: CmdApplyToWholeWall
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdApplyToWholeWall = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(635589);

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = n(741826);
t.CmdApplyToWholeWall = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = u(this, t))._app = e.app,
        n._curContents = e.curContents,
        n._transManager = e.transManager,
        n._rmContents = [],
        n._rmCntHostsMap = new Map,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_generateContents",
        value: function(e, t, n) {

            var i = this._transManager.createRequest(HSFPConstants.RequestType.ApplyWallBoard, [{

                    positions: e,
                    dumpContext: t,
                    app: this._app,
                    basicContent: n,
                    rmContents: this._rmContents,
                    rmCntHostsMap: this._rmCntHostsMap
                }]);
        this._transManager.commit(i)
    }
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "canSuspend",
value: function() {

    return !1
}
}, {

key: "onExecute",
value: function() {

    var e = this._curContents[0],
    t = this._curContents[0].getHost();
    if (t instanceof c.HSCore.Model.Face  &&  t.surfaceObj.surface.isPlane()) {

        var n = t.getMaster();
        if (n instanceof c.HSCore.Model.Wall  ||  n instanceof c.HSCore.Model.NCustomizedStructure) {

            var i = this._getFaceFloorPath(t),
            a = {

                data: {
                },
            materialsData: new Map,
            statesData: {
            },
        constraintsData: new Map,
        productsMap: new Map
    },
o = e.dump(void 0, !0, a);
a.basicContentData = o;
var r = e.XSize,
l = e.YLength * e.YScale,
s = [{

        point: i.end,
        isWallBoardPoint: !1
    }, {

    point: i.start,
    isWallBoardPoint: !1
}],
u = (new THREE.Vector3).subVectors(s[1].point, s[0].point).normalize();
p.clearOtherWallBoards(t.contents, e.ID, s, u, this._rmContents, this._rmCntHostsMap);
var d = t.surfaceObj.getNormal().normalize(),
g = (new THREE.Vector3).copy(d).multiplyScalar(l / 2),
h = e.ZLength * e.ZScale + e.z,
f = p.getOpeningPaths(t, l, h, s),
m = p.getWallBoardPaths(o, u, r),
v = [{

        point: (new THREE.Vector3).addVectors(s[0].point, g  ||  new THREE.Vector3),
        isWallBoardPoint: !1,
        isWallPoint: !0
    }, {

    point: (new THREE.Vector3).addVectors(s[1].point, g  ||  new THREE.Vector3),
    isWallBoardPoint: !1,
    isWallPoint: !0
}],
y = p.createPathSegments({

    innerPaths: v,
    contentPaths: m,
    openingPaths: f,
    customizedModelPaths: []
}, g  ||  new THREE.Vector3, e.ZRotation, u)  ||  [];
y = p.segmentsFliter(y);
var A = p.creatContentPositions(y, r, u, t);
A  &&  (A.forEach((function(t) {

    t.position.z = e.z
})), A = p.duplicatePositionRm(A, new THREE.Vector3(e.x, e.y, e.z), v, r), this._generateContents(A, a, e), e.dirtyGeometry())
}
}
}
}, {

key: "_getFaceFloorPath",
value: function(e) {

    var t = e.wirePath.outer.filter((function(e) {

        return HSMath.Plane.XOY().containsPoint(e.getStartPt())  &&  HSMath.Plane.XOY().containsPoint(e.getEndPt())
    }));
if (0  ! ==   t.length) {

    var n = t[0].getStartPt(),
    i = t[t.length - 1].getEndPt(),
    a = n.distanceTo(i);
    return {

        start: n,
        end: i,
        faceWidth: a
    }
}
}
}])
}(HSApp.Cmd.Command)
}
